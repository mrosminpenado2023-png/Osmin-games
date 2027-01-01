// Rescata tu Zapato · Rescue Your Shoe — servidor (Bun + WebSocket)
// Carrera 2D de plataformas 1 contra 1, en línea, con salas por código.
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = path.join(__dirname, 'public');

// ---------- Reglas del juego ----------
const SPEED = 300;            // px del mundo por segundo
const GRAVITY = 2000;
const JUMP_V = 740;           // salto: ~137 px de alto, 0.74 s en el aire, ~222 px de avance
const TRACK_LENGTH = 19000;   // ~63 s corriendo sin fallos
const PLAYER_H = 150;
const SLIDE_H = 65;
const SLIDE_MS = 600;         // duración mínima de un deslizamiento; se mantiene mientras se pulse
const TICK_MS = 16;
const BROADCAST_TICKS = 2;
const DOWN_MS = 2000;         // caído 2 segundos (genérico)
const FIST_DOWN_MS = 2000;    // puño sorpresa: vuela, gira y queda caído 2 segundos
const BANANA_DOWN_MS = 1800;  // resbalón con banana: caído 1.8 segundos
const BUBBLE_MS = 1600;       // atrapado flotando en la burbuja
const BUBBLE_DOWN_MS = 900;   // tras reventar la burbuja, caída corta
const FREEZE_MS = 2000;       // congelado 2 segundos
const SHIELD_MS = 6000;
const TURBO_GAP = 750;         // 15 metros (50 px = 1 m): si el rival se aleja más, aparece el turbo
const TURBO_BEHIND = 110;      // el turbo te deja justo detrás del rival
const TURBO_SHIELD_MS = 4000;  // escudo que se activa junto con el turbo
const TURBO_SPEED = 1500;      // velocidad del turbo (5 veces la velocidad normal)
const TURBO_MAX_MS = 4000;     // tope de seguridad; el turbo termina al alcanzar al rival
const TRAP_LIFE_MS = 8000;    // la banana queda en el suelo como trampa
const START_X = 60;
const MAX_ITEMS = 3;
const COUNTDOWN_MS = 3000;
// Los 5 poderes del juego (definitivos): puño sorpresa, burbuja, escudo, banana y congelamiento
const POWER_LIST = ['fist', 'bubble', 'shield', 'banana', 'freeze'];
// Mundos disponibles (fondos): selva, hielo, ciudad y cielo ("En las nubes")
const WORLD_LIST = ['jungle', 'ice', 'city', 'sky'];
// Zona de la tormenta final del mundo cielo (cerca de la meta)
const SKY_STORM_START = TRACK_LENGTH - 3600;
const SKY_STORM_END = TRACK_LENGTH - 900;
// Personajes disponibles: perro, unicornio, gato y DriloCoco
const CHAR_LIST = ['dog', 'unicorn', 'cat', 'drilo'];

const MAX_ROOMS = 300;          // tope de salas simultáneas
const MAX_WS = 400;             // tope de conexiones simultáneas
const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
const r2 = (v) => Math.round(v * 100) / 100;

// ---------- Generador aleatorio con semilla ----------
function mulberry32(a) {
  return function () {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// ---------- Pistas ----------
// Los dos recorridos salen del mismo plan (mismos obstáculos, mismas cajas), pero con
// posiciones ligeramente distintas. Así la dificultad es equivalente sin ser idéntica.
function buildTracks(seed, world = 'jungle') {
  const sky = world === 'sky';
  const pr = mulberry32(seed);
  const types = ['low', 'high', 'gap', 'low', 'moving', 'high', 'gap', 'falling', 'low', 'mud', 'high', 'gap', 'low', 'high'];
  const plan = [];
  let cursor = 950;
  let i = 0;
  while (cursor < TRACK_LENGTH - 900) {
    const type = types[i % types.length];
    const len = type === 'gap' ? 160 : type === 'high' ? 92 : type === 'mud' ? 280 : type === 'low' || type === 'falling' ? 72 : 0;
    const spacing = (type === 'gap' ? 300 : 330) + pr() * 190;
    plan.push({
      type, x: cursor, len,
      variant: Math.floor(pr() * 3),
      // Menos cajas misteriosas: ~1 de cada 3 obstáculos, para que el rival no se aleje tanto
      box: pr() < 0.32 && i > 0,
      boxHigh: pr() < 0.5,
      boxOff: pr(),
    });
    cursor += len + spacing;
    i++;
  }

  return [0, 1].map((slot) => {
    const rng = mulberry32((seed ^ Math.imul(slot + 1, 0x9e3779b9)) >>> 0);
    const jit = () => (rng() - 0.5) * 44;
    const tr = { obstacles: [], pits: [], mud: [], boxes: [], rocks: [], winds: [] };
    let oid = 0, bid = 0, rid = 0;
    for (const p of plan) {
      const x = Math.round(p.x + jit());
      if (sky) {
        // Mundo cielo: nubes eléctricas, globos gigantes, nubes inestables, tornados,
        // ráfagas de viento y huecos entre islas flotantes
        if (p.type === 'low') tr.obstacles.push({ id: oid++, kind: 'stormcloud', type: 'low', x, x2: x + 80, top: 68, variant: p.variant });
        else if (p.type === 'falling') tr.obstacles.push({ id: oid++, kind: 'cloudfall', type: 'low', x, x2: x + 78, top: 70, variant: p.variant, falling: true });
        else if (p.type === 'high') tr.obstacles.push({ id: oid++, kind: 'balloon', type: 'high', x, x2: x + 92, low: 95, high: 215, variant: p.variant });
        // Sin huecos en el cielo: al caer, el juego se quedaba trabado
        else if (p.type === 'mud') tr.winds.push({ x, x2: x + 280 });
        else if (p.type === 'moving') tr.rocks.push({ id: rid++, x });
      } else if (p.type === 'low') {
        tr.obstacles.push({ id: oid++, kind: ['rock', 'log', 'plant'][p.variant % 3], type: 'low', x, x2: x + 72, top: 68, variant: p.variant });
      } else if (p.type === 'falling') {
        tr.obstacles.push({ id: oid++, kind: 'falling', type: 'low', x, x2: x + 78, top: 70, variant: p.variant, falling: true });
      } else if (p.type === 'high') {
        tr.obstacles.push({ id: oid++, kind: ['branch', 'bar'][p.variant % 2], type: 'high', x, x2: x + 92, low: 95, high: 215, variant: p.variant });
      } else if (p.type === 'gap') {
        // Pozos quitados: al caer, el jugador quedaba trabado y no podía salir
      } else if (p.type === 'mud') {
        tr.mud.push({ x, x2: x + 280 });
      } else if (p.type === 'moving') {
        tr.rocks.push({ id: rid++, x });
      }
      if (p.box) {
        const bx = Math.round(p.x + p.len + 150 + p.boxOff * 110 + jit() * 0.4);
        if (bx > 300 && bx < TRACK_LENGTH - 700) tr.boxes.push({ id: bid++, x: bx, by: p.boxHigh ? 235 : 60 });
      }
    }
    if (sky) {
      // La tormenta final: más nubes eléctricas e inestables y dos tornados extra
      const near = (x, w) => tr.obstacles.some((o) => x > o.x - w && x < o.x2 + w);
      for (let x0 = SKY_STORM_START + 120, k = 0; x0 < SKY_STORM_END; x0 += 470 + rng() * 130, k++) {
        const x = Math.round(x0 + (rng() - 0.5) * 60);
        if (near(x, 170) || tr.pits.some((g) => x > g.x - 160 && x < g.x2 + 170)) continue;
        if (k % 2 === 0) tr.obstacles.push({ id: oid++, kind: 'cloudfall', type: 'low', x, x2: x + 78, top: 70, variant: k % 3, falling: true });
        else tr.obstacles.push({ id: oid++, kind: 'stormcloud', type: 'low', x, x2: x + 80, top: 68, variant: k % 3 });
      }
      tr.rocks.push({ id: rid++, x: SKY_STORM_START + 620 + Math.round(rng() * 140) }, { id: rid++, x: SKY_STORM_START + 1580 + Math.round(rng() * 160) });
      tr.winds.push({ x: SKY_STORM_START + 300, x2: SKY_STORM_START + 1900 });
      tr.storm = { x: SKY_STORM_START, x2: SKY_STORM_END };
      // Ninguna caja misteriosa debe quedar encima de un obstáculo de la tormenta
      tr.boxes = tr.boxes.filter((b) => !tr.obstacles.some((o) => b.x > o.x - 120 && b.x < o.x2 + 120));
    }
    // Caja extra de poder: justo después del último obstáculo y antes del zapato (meta),
    // para que quien va segundo tenga una última oportunidad de ganar.
    {
      const ends = [
        ...tr.obstacles.map((o) => o.x2), ...tr.pits.map((g) => g.x2), ...tr.mud.map((m) => m.x2),
        ...tr.winds.map((w) => w.x2), ...tr.rocks.map((r) => r.x + 320), tr.storm ? tr.storm.x2 : 0,
      ];
      const lastEnd = ends.reduce((a, b) => Math.max(a, b), 0);
      const bx = Math.min(TRACK_LENGTH - 260, Math.max(lastEnd + 240, TRACK_LENGTH - 700));
      tr.boxes.push({ id: bid++, x: Math.round(bx), by: 60 });
    }
    return tr;
  });
}

function safeX(tr, x) {
  for (let d = 0; d <= 600; d += 20) {
    for (const sgn of d === 0 ? [1] : [1, -1]) {
      const t = x + d * sgn;
      if (t < 120 || t > TRACK_LENGTH - 90) continue;
      let ok = true;
      for (const g of tr.pits) if (t > g.x - 60 && t < g.x2 + 140) ok = false;
      for (const o of tr.obstacles) if (!o.falling && t > o.x - 70 && t < o.x2 + 70) ok = false;
      if (ok) return t;
    }
  }
  return x;
}

// ---------- Salas ----------
const rooms = new Map();
const CODE_CHARS = 'ABCDEFGHJKMNPQRSTUVWXYZ23456789';
let nextPid = 1;

function makeCode() {
  let code;
  do {
    code = '';
    for (let i = 0; i < 4; i++) code += CODE_CHARS[Math.floor(Math.random() * CODE_CHARS.length)];
  } while (rooms.has(code));
  return code;
}

function newState() {
  return {
    x: START_X, y: 0, vy: 0,
    slideUntil: 0, slideStart: 0, slideHold: false, downUntil: 0, downKind: null,
    frozenUntil: 0, shieldUntil: 0, invulnUntil: 0, turboUntil: 0, turboUsed: false,
    bubbleUntil: 0, popped: false, thawDone: false,
    pushUntil: 0, pushVx: 0,
    pitUntil: 0, pitStartX: 0,
    airJumps: 1,                  // doble salto: un salto extra mientras está en el aire
    items: [], finished: false,
    queuedJump: false, queuedSlide: false,
  };
}

function newRoom(code) {
  return {
    code, phase: 'lobby', players: [null, null],
    startAt: 0, seed: 0, tracks: null, hazards: [[], []],
    dyn: [newDyn(), newDyn()], winner: null, finishedAt: 0,
    raceStartAt: 0, ev: [], hid: 1, lastInfo: 0, lastBroadcast: 0,
    practice: false, world: 'jungle',
  };
}

function newDyn() {
  return { broken: [], boxesTaken: [], fall: {}, rocks: [] };
}

function addEv(room, slot, kind, extra) {
  room.ev.push(extra === undefined ? { slot, kind } : { slot, kind, extra });
}

function sendTo(ws, obj) {
  try { ws.send(JSON.stringify(obj)); } catch { /* ignorar */ }
}

function broadcast(room, msg) {
  const raw = JSON.stringify(msg);
  for (const p of room.players) {
    if (p && p.ws) { try { p.ws.send(raw); } catch { /* ignorar */ } }
  }
}

function roomInfo(room, now) {
  return {
    type: 'room',
    code: room.code,
    phase: room.phase,
    winner: room.winner,
    startIn: room.phase === 'countdown' ? Math.max(0, room.startAt - now) : 0,
    practice: !!room.practice,
    world: room.world || 'jungle',
    players: room.players.map((p) => p ? {
      slot: p.slot, id: p.id, name: p.name, character: p.character, ready: p.ready, connected: p.connected, isBot: !!p.isBot, bonus: !!p.bonus,
    } : null),
  };
}

function bothReady(room) {
  const [a, b] = room.players;
  return !!(a && b && a.connected && b.connected && a.ready && b.ready && a.character && b.character && a.character !== b.character);
}

function checkCountdown(room, now) {
  if (room.phase === 'lobby' && bothReady(room)) {
    room.phase = 'countdown';
    room.startAt = now + COUNTDOWN_MS;
    broadcast(room, roomInfo(room, now));
  }
}

function toLobby(room, now) {
  room.phase = 'lobby';
  room.winner = null;
  room.tracks = null;
  room.startAt = 0;
  room.hazards = [[], []];
  room.dyn = [newDyn(), newDyn()];
  room.ev = [];
  for (const p of room.players) {
    if (!p) continue;
    p.ready = false;
    p.bonus = false;
    p.st = newState();
  }
  syncPracticeBot(room);
  broadcast(room, roomInfo(room, now));
}

function startRace(room, now) {
  room.phase = 'race';
  room.seed = Math.floor(Math.random() * 1e9);
  room.tracks = buildTracks(room.seed, room.world || 'jungle');
  room.hazards = [[], []];
  room.dyn = [newDyn(), newDyn()];
  room.winner = null;
  room.finishedAt = 0;
  room.raceStartAt = now;
  room.ev = [];
  room.hid = 1;
  for (const p of room.players) {
    if (!p) continue;
    p.ready = false;
    p.st = newState();
    // Premio de anuncio recompensado (solo práctica): empieza con un escudo en el inventario
    if (p.bonus) { p.st.items.push('shield'); p.bonus = false; }
    if (p.isBot) p.bot = { decisions: new Map(), nextUse: now + 1500 + Math.random() * 2000 };
  }
  broadcast(room, roomInfo(room, now));
  broadcast(room, {
    type: 'track', length: TRACK_LENGTH, world: room.world || 'jungle',
    tracks: room.tracks.map((t) => ({ obstacles: t.obstacles, pits: t.pits, mud: t.mud, boxes: t.boxes, rocks: t.rocks, winds: t.winds })),
  });
}

function finishRace(room, slot, now) {
  if (room.phase !== 'race') return;
  const p = room.players[slot];
  room.phase = 'finished';
  room.winner = slot;
  room.finishedAt = now;
  p.st.finished = true;
  p.st.x = TRACK_LENGTH - 40;
  room.hazards = [[], []];
  addEv(room, slot, 'win');
  broadcast(room, roomInfo(room, now));
}

// ---------- Simulación ----------
function triggerTrackEvents(room, slot, now) {
  const p = room.players[slot];
  const tr = room.tracks[slot];
  const dyn = room.dyn[slot];
  const s = p.st;
  for (const o of tr.obstacles) {
    if (!o.falling) continue;
    if (dyn.broken.includes(o.id) || dyn.fall[o.id] != null) continue;
    if (s.x > o.x - 540) {
      dyn.fall[o.id] = now;
      addEv(room, slot, 'fallwarn');
    }
  }
  for (const rk of tr.rocks) {
    if (dyn.rocks.includes(rk.id)) continue;
    if (s.x > rk.x - 450) {
      dyn.rocks.push(rk.id);
      const sky = room.world === 'sky';
      room.hazards[slot].push({ id: room.hid++, kind: sky ? 'tornado' : 'rock', x: rk.x + 650, vx: sky ? -(SPEED + 180) : -(SPEED + 400), life: sky ? 6500 : 5000 });
      addEv(room, slot, 'roll');
    }
  }
}

function stepPlayer(room, slot, now, dt) {
  const p = room.players[slot];
  const s = p.st;
  if (s.finished) return;
  const tr = room.tracks[slot];
  const dyn = room.dyn[slot];
  const down = now < s.downUntil;
  const frozen = now < s.frozenUntil;
  const pit = now < s.pitUntil;
  const bubbled = now < s.bubbleUntil;

  // El hielo se rompe justo al terminar la congelación
  if (s.frozenUntil && !s.thawDone && now >= s.frozenUntil) {
    s.thawDone = true;
    addEv(room, slot, 'thaw');
  }
  // La burbuja explota y el personaje cae al suelo
  if (s.bubbleUntil && !s.popped && now >= s.bubbleUntil) {
    s.popped = true;
    s.bubbleUntil = 0;
    s.vy = 0;
    s.downUntil = now + BUBBLE_DOWN_MS;
    s.downKind = 'bubble';
    s.invulnUntil = now + BUBBLE_DOWN_MS + 600;
    addEv(room, slot, 'pop');
    return;
  }
  // Atrapado dentro de la burbuja: flota suavemente y no avanza
  if (bubbled) {
    s.y = 90 + Math.sin(now / 260) * 22;
    s.vy = 0;
    return;
  }

  // Turbo de alcance: el personaje corre súper rápido hasta quedar justo detrás del rival,
  // con escudo activo y sin que los obstáculos le afecten.
  if (now < s.turboUntil) {
    const foeP = room.players[1 - slot];
    const f = foeP && foeP.st;
    if (!f || f.finished) {
      s.turboUntil = 0;
    } else {
      const target = Math.max(20, Math.min(TRACK_LENGTH - 80, f.x - TURBO_BEHIND));
      s.x = Math.min(target, s.x + TURBO_SPEED * dt);
      s.y = 0; s.vy = 0;
      s.downUntil = 0; s.downKind = null;
      s.frozenUntil = 0; s.bubbleUntil = 0; s.popped = true;
      s.slideUntil = 0; s.slideHold = false;
      s.pushUntil = 0; s.pitUntil = 0;
      s.invulnUntil = now + 300;
      s.shieldUntil = Math.max(s.shieldUntil, now + 600);
      if (s.x >= target - 0.01) s.turboUntil = 0;
      if (s.x >= TRACK_LENGTH - 40) finishRace(room, slot, now);
      return;
    }
  }

  // Entradas: saltar y deslizarse
  if (s.queuedJump) {
    s.queuedJump = false;
    if (!down && !frozen && !pit && !bubbled) {
      if (s.y <= 0.001) {
        // Salto desde el suelo
        s.vy = JUMP_V; s.y = 0.01; s.slideUntil = 0; s.slideHold = false; s.airJumps = 1;
      } else if (s.airJumps > 0) {
        // Doble salto en el aire
        s.airJumps--;
        s.vy = JUMP_V * 0.95; s.slideUntil = 0; s.slideHold = false;
        addEv(room, slot, 'djump');
      }
    }
  }
  if (s.queuedSlide) {
    s.queuedSlide = false;
    if (!down && !frozen && !pit && !bubbled && s.y <= 0.001) {
      if (now >= s.slideUntil) s.slideStart = now;
      s.slideUntil = Math.max(s.slideUntil, now + SLIDE_MS);
      s.slideHold = true;
    }
  }
  const sliding = !down && !frozen && !pit && !bubbled && now < s.slideUntil && s.y <= 0.001;
  if (sliding && s.slideHold) s.slideUntil = now + 120; // sigue agachado mientras se mantenga pulsado

  // Caída en un pozo
  if (pit) {
    s.y = Math.max(-320, s.y - 700 * dt);
    if (now >= s.pitUntil) {
      s.x = s.pitStartX - 40;
      s.y = 0;
      s.vy = JUMP_V * 1.05;    // salto automático desde el borde para superar el pozo
      s.downUntil = 0; s.downKind = null; s.frozenUntil = 0; s.slideUntil = 0;
      s.invulnUntil = now + 500;
    }
    return;
  }

  // Avance horizontal automático
  let sp = SPEED;
  // Con escudo activo nada le afecta: ni el lodo ni los obstáculos
  const shielded = now < s.shieldUntil;
  if (!shielded) {
    for (const m of tr.mud) {
      if (s.x + 15 > m.x && s.x - 15 < m.x2) { sp *= 0.62; break; }
    }
    // Ráfagas de viento (mundo cielo): frenan al jugador mientras las cruza
    for (const w of (tr.winds || [])) {
      if (s.x + 15 > w.x && s.x - 15 < w.x2) { sp *= 0.78; break; }
    }
  }
  // Retroceso por golpe (puño sorpresa o resbalón con banana)
  if (now < s.pushUntil) s.x = Math.max(20, s.x + s.pushVx * dt);
  if (!down && !frozen) s.x += sp * dt;

  // Gravedad
  if (s.y > 0 || s.vy > 0) {
    s.vy -= GRAVITY * dt;
    s.y += s.vy * dt;
    if (s.y <= 0) { s.y = 0; s.vy = 0; s.airJumps = 1; }
  }

  // Pozos
  if (s.y <= 0.001) {
    for (const g of tr.pits) {
      if (s.x > g.x + 10 && s.x < g.x2 - 10) {
        s.pitUntil = now + 800;
        s.pitStartX = g.x;
        s.y = -2; s.vy = 0; s.slideUntil = 0; s.slideHold = false;
        addEv(room, slot, 'pit');
        return;
      }
    }
  }

  // Obstáculos del recorrido (el escudo los ignora por completo)
  const bodyH = sliding ? SLIDE_H : PLAYER_H;
  if (!down && !frozen && !shielded) {
    for (const o of tr.obstacles) {
      if (dyn.broken.includes(o.id)) continue;
      if (o.falling) {
        const fa = dyn.fall[o.id];
        if (fa == null || now - fa < 380) continue;
      }
      if (s.x + 16 < o.x || s.x - 16 > o.x2) continue;
      const hit = o.type === 'low' ? s.y < o.top : (s.y + bodyH) > o.low && s.y < o.high;
      if (hit) {
        dyn.broken.push(o.id);
        s.downUntil = now + 1200;
        s.downKind = 'trip';
        s.slideUntil = 0; s.slideHold = false;
        addEv(room, slot, 'trip');
      }
    }
  }

  // Meta
  if (s.x >= TRACK_LENGTH - 40) finishRace(room, slot, now);
}

// Cajas misteriosas: se pueden tomar aunque el jugador tenga escudo, esté en burbuja,
// caído o congelado. Dentro de la burbuja se toman sin importar la altura de la caja.
function collectBoxes(room, slot, now) {
  const p = room.players[slot];
  const s = p ? p.st : null;
  if (!s || s.finished) return;
  const tr = room.tracks[slot];
  const dyn = room.dyn[slot];
  const bubbled = now < s.bubbleUntil;
  if (now < s.turboUntil) return; // durante el turbo no se toman cajas del camino
  const sliding = now < s.slideUntil && s.y <= 0.001;
  const bodyH = sliding ? SLIDE_H : PLAYER_H;
  for (const b of tr.boxes) {
    if (dyn.boxesTaken.includes(b.id)) continue;
    if (s.items.length >= MAX_ITEMS) continue;
    if (Math.abs(s.x - b.x) > 38) continue;
    const reach = bubbled || (s.y + bodyH > b.by - 30 && s.y < b.by + 30);
    if (!reach) continue;
    dyn.boxesTaken.push(b.id);
    const item = POWER_LIST[Math.floor(Math.random() * POWER_LIST.length)];
    s.items.push(item);
    addEv(room, slot, 'pickup', item);
  }
}

function stepHazards(room, slot, now, dt) {
  const p = room.players[slot];
  const s = p ? p.st : null;
  const list = room.hazards[slot];
  for (let i = list.length - 1; i >= 0; i--) {
    const h = list[i];
    h.x += h.vx * dt;
    // La banana se desliza rápido y se frena hasta quedar quieta como trampa
    if (h.kind === 'banana' && h.vx) {
      h.vx *= Math.max(0, 1 - 5.5 * dt);
      if (Math.abs(h.vx) < 25) h.vx = 0;
    }
    h.life -= dt * 1000;
    let remove = h.life <= 0;
    let passed = false;
    if (s) {
      if (h.kind === 'rock') passed = h.x < s.x - 420;
      else if (h.kind === 'banana' || h.kind === 'tornado') passed = h.x < s.x - 220;
      else passed = h.x > s.x + 95; // fist, freeze y bubble vienen de la izquierda
    }
    if (s && !remove && h.kind !== 'blocked' && !passed && Math.abs(h.x - s.x) < 46) {
      const sliding = now < s.slideUntil && s.y <= 0.001;
      const H = sliding ? SLIDE_H : PLAYER_H;
      let hit = false;
      if (h.kind === 'rock') hit = s.y < 68;
      else if (h.kind === 'tornado') hit = s.y < 150;
      else if (h.kind === 'banana') hit = s.y < 40 && Math.abs(h.x - s.x) < 40; // saltar (con margen)
      else if (h.kind === 'bubble') hit = s.y < 100;                    // saltar
      else if (h.kind === 'freeze') hit = s.y < 80;                     // saltar
      else if (h.kind === 'fist') hit = (s.y + H) > 100 && s.y < 200;   // deslizarse por debajo
      const immune = now < s.downUntil || now < s.frozenUntil || now < s.bubbleUntil || now < s.invulnUntil || s.finished;
      if (hit && !immune) {
        if (now < s.shieldUntil) {
          addEv(room, slot, 'blocked', h.kind);
          h.kind = 'blocked'; h.life = 300; h.vx = 0;
        } else if (h.kind === 'tornado') {
          // El mini tornado no tumba: empuja hacia atrás y levanta un poco al jugador
          s.pushUntil = now + 380; s.pushVx = -300;
          if (s.y <= 0.001) { s.y = 0.01; s.vy = 430; }
          s.slideUntil = 0; s.slideHold = false;
          s.invulnUntil = now + 600;
          addEv(room, slot, 'gusthit');
        } else if (h.kind === 'freeze') {
          s.frozenUntil = now + FREEZE_MS;
          s.thawDone = false;
          s.downUntil = 0;
          s.slideUntil = 0; s.slideHold = false;
          s.invulnUntil = now + FREEZE_MS + 900;
          addEv(room, slot, 'frozen');
          remove = true;
        } else if (h.kind === 'bubble') {
          s.bubbleUntil = now + BUBBLE_MS;
          s.popped = false;
          s.vy = 0;
          s.downUntil = 0; s.downKind = null;
          s.slideUntil = 0; s.slideHold = false;
          s.invulnUntil = now + BUBBLE_MS + BUBBLE_DOWN_MS + 600;
          addEv(room, slot, 'trapped');
          remove = true;
        } else if (h.kind === 'fist') {
          s.downUntil = now + FIST_DOWN_MS;
          s.downKind = 'fist';
          s.pushUntil = now + 460; s.pushVx = -560;
          s.slideUntil = 0; s.slideHold = false;
          s.invulnUntil = now + FIST_DOWN_MS + 900;
          addEv(room, slot, 'hit', 'fist');
          remove = true;
        } else if (h.kind === 'banana') {
          s.downUntil = now + BANANA_DOWN_MS;
          s.downKind = 'banana';
          s.pushUntil = now + 420; s.pushVx = -440;
          s.slideUntil = 0; s.slideHold = false;
          s.invulnUntil = now + BANANA_DOWN_MS + 900;
          addEv(room, slot, 'slip', 'banana');
          remove = true;
        } else {
          s.downUntil = now + DOWN_MS;
          s.downKind = h.kind;
          s.slideUntil = 0; s.slideHold = false;
          s.invulnUntil = now + DOWN_MS + 900;
          addEv(room, slot, 'hit', h.kind);
          remove = true;
        }
      }
    }
    if (passed || remove) list.splice(i, 1);
  }
}

function stepSlot(room, slot, now, dt) {
  triggerTrackEvents(room, slot, now);
  stepPlayer(room, slot, now, dt);
  collectBoxes(room, slot, now);
  stepHazards(room, slot, now, dt);
}

// ---------- Bot de práctica ----------
// Mira su propio recorrido y sus peligros, y decide cuándo saltar, deslizarse y usar objetos.
// Falla de vez en cuando para que se pueda ganar.
function botControl(room, p, now) {
  const s = p.st;
  const slot = p.slot;
  if (!s || s.finished || room.phase !== 'race') return;
  if (!p.bot) p.bot = { decisions: new Map(), nextUse: 0 };
  const bot = p.bot;
  const tr = room.tracks[slot];
  const dyn = room.dyn[slot];
  const grounded = s.y <= 0.01 && s.vy <= 0.01;
  const canAct = grounded && now >= s.downUntil && now >= s.frozenUntil && now >= s.pitUntil;
  const decide = (key, chance) => {
    if (!bot.decisions.has(key)) bot.decisions.set(key, Math.random() < chance);
    return bot.decisions.get(key);
  };

  // Deslizarse y mantener mientras haya una rama o un puño sorpresa cerca por delante
  if (canAct) {
    let want = false;
    for (const o of tr.obstacles) {
      if (o.type !== 'high' || dyn.broken.includes(o.id)) continue;
      const d = o.x - s.x;
      if (d >= 26 && d <= 46 && decide('o' + o.id, 0.86)) { want = true; break; }
    }
    if (!want) {
      for (const h of room.hazards[slot]) {
        if (h.kind !== 'fist') continue;
        const d = h.x - s.x;
        if (d >= -150 && d <= -70 && decide('h' + h.id, 0.8)) { want = true; break; }
      }
    }
    if (want) { s.queuedSlide = true; s.slideHold = true; }
  }
  if (s.slideHold) {
    let keep = false;
    for (const o of tr.obstacles) {
      if (o.type !== 'high' || dyn.broken.includes(o.id)) continue;
      const d = o.x - s.x;
      if (d >= -130 && d <= 60) { keep = true; break; }
    }
    if (!keep) {
      for (const h of room.hazards[slot]) {
        if (h.kind !== 'fist') continue;
        const d = h.x - s.x;
        if (d >= -170 && d <= 150) { keep = true; break; }
      }
    }
    if (!keep) s.slideHold = false;
  }

  if (canAct) {
    let jumped = false;
    for (const g of tr.pits) {
      const d = g.x - s.x;
      if (d >= 8 && d <= 46 && decide('pit' + g.x, 0.9)) { s.queuedJump = true; jumped = true; break; }
    }
    if (!jumped) {
      for (const o of tr.obstacles) {
        if (o.type === 'high' || dyn.broken.includes(o.id)) continue;
        if (o.falling) {
          const fa = dyn.fall[o.id];
          if (fa == null || now - fa < 380) continue;
        }
        const d = o.x - s.x;
        if (d >= 55 && d <= 95 && decide('o' + o.id, 0.88)) { s.queuedJump = true; jumped = true; break; }
      }
    }
    if (!jumped) {
      for (const h of room.hazards[slot]) {
        if (h.kind === 'blocked' || h.kind === 'fist') continue;
        const d = h.x - s.x;
        if (h.kind === 'bubble') {
          if (d >= -230 && d <= -150 && decide('h' + h.id, 0.8)) { s.queuedJump = true; jumped = true; break; }
        } else if (h.kind === 'freeze') {
          if (d >= -230 && d <= -150 && decide('h' + h.id, 0.8)) { s.queuedJump = true; jumped = true; break; }
        } else if (h.kind === 'banana') {
          if (d >= 55 && d <= 105 && decide('h' + h.id, 0.85)) { s.queuedJump = true; jumped = true; break; }
        } else if (h.kind === 'rock') {
          if (d >= 130 && d <= 220 && decide('h' + h.id, 0.85)) { s.queuedJump = true; jumped = true; break; }
        }
      }
    }
  }

  const canUse = !s.finished && now >= s.frozenUntil && now >= s.pitUntil;
  if (canUse && s.items.length && now >= bot.nextUse) {
    const incoming = room.hazards[slot].some((h) => h.kind !== 'blocked' && h.kind !== 'rock');
    let idx = 0;
    const si = s.items.indexOf('shield');
    if (incoming && si >= 0) idx = si;
    useItem(room, p, idx, now);
    bot.nextUse = now + 1800 + Math.random() * 2400;
  }
  // Turbo de alcance: el bot también lo usa si el rival se aleja más de 15 metros
  const foeP = room.players[1 - slot];
  if (foeP && foeP.st && !foeP.st.finished && !s.turboUsed && now >= (bot.nextTurbo || 0) && foeP.st.x - s.x >= TURBO_GAP + 80) {
    useTurbo(room, p, now);
    bot.nextTurbo = now + 4000;
  }
}

// ---------- Objetos ----------
function useItem(room, p, idx, now) {
  if (room.phase !== 'race') return;
  const s = p.st;
  // Se puede usar un objeto aunque estés caído tras un golpe; solo bloquean el hielo y el pozo.
  if (s.finished || now < s.frozenUntil || now < s.pitUntil) return;
  if (!Number.isInteger(idx) || idx < 0 || idx >= s.items.length) return;
  const item = s.items[idx];

  if (item === 'shield') {
    s.items.splice(idx, 1);
    s.shieldUntil = now + SHIELD_MS;
    addEv(room, p.slot, 'use', 'shield');
    return;
  }
  // Ataques: necesitan un rival activo
  const foe = room.players[1 - p.slot];
  if (!foe || !foe.st || foe.st.finished) return;
  s.items.splice(idx, 1);
  const f = foe.st;
  const ts = 1 - p.slot;
  const id = room.hid++;
  // Proyectiles rápidos (llegan en medio segundo) y banana que se frena como trampa
  if (item === 'fist') room.hazards[ts].push({ id, kind: 'fist', x: f.x - 430, vx: SPEED + 900, life: 3000 });
  else if (item === 'bubble') room.hazards[ts].push({ id, kind: 'bubble', x: f.x - 430, vx: SPEED + 700, life: 3000 });
  else if (item === 'freeze') room.hazards[ts].push({ id, kind: 'freeze', x: f.x - 430, vx: SPEED + 700, life: 3000 });
  else if (item === 'banana') room.hazards[ts].push({ id, kind: 'banana', x: f.x + 520, vx: SPEED - 560, life: TRAP_LIFE_MS });
  addEv(room, p.slot, 'launch', item);
  addEv(room, ts, 'incoming', item);
}

// Turbo de alcance: el que va perdiendo por 15 metros o más salta justo detrás del rival,
// con escudo activo para que los obstáculos no le afecten.
function useTurbo(room, p, now) {
  if (room.phase !== 'race') return;
  const s = p.st;
  const foe = room.players[1 - p.slot];
  const f = foe && foe.st;
  if (!f || !s || s.finished || f.finished) return;
  if (f.x - s.x < TURBO_GAP) return;
  if (now < s.turboUntil) return;
  // El turbo solo se puede usar una vez por carrera
  if (s.turboUsed) return;
  // Empieza la carrera turbo: el avance rápido ocurre en stepPlayer hasta quedar detrás del rival.
  s.y = 0; s.vy = 0;
  s.downUntil = 0; s.downKind = null;
  s.frozenUntil = 0; s.bubbleUntil = 0; s.popped = true;
  s.slideUntil = 0; s.slideHold = false;
  s.pushUntil = 0; s.pitUntil = 0;
  s.invulnUntil = now + 800;
  s.shieldUntil = Math.max(s.shieldUntil, now + TURBO_SHIELD_MS);
  s.turboUntil = now + TURBO_MAX_MS;
  s.turboUsed = true;
  addEv(room, p.slot, 'turbo');
  addEv(room, p.slot, 'use', 'shield');
}

// ---------- Estado para los clientes ----------
function raceState(room, now) {
  return {
    type: 'state',
    t: now,
    elapsed: now - room.raceStartAt,
    phase: room.phase,
    winner: room.winner,
    players: [0, 1].map((slot) => {
      const p = room.players[slot];
      if (!p) return null;
      const s = p.st;
      return {
        slot, x: r2(s.x), y: r2(s.y),
        slideMs: Math.max(0, s.slideUntil - now),
        turboMs: Math.max(0, s.turboUntil - now),
        turboUsed: !!s.turboUsed,
        downMs: Math.max(0, s.downUntil - now),
        downKind: now < s.downUntil ? s.downKind : null,
        frozenMs: Math.max(0, s.frozenUntil - now),
        bubbleMs: Math.max(0, s.bubbleUntil - now),
        shieldMs: Math.max(0, s.shieldUntil - now),
        pitMs: Math.max(0, s.pitUntil - now),
        items: s.items.slice(),
        finished: s.finished,
      };
    }),
    dyn: [0, 1].map((slot) => ({
      broken: room.dyn[slot].broken,
      boxesTaken: room.dyn[slot].boxesTaken,
      fall: room.dyn[slot].fall,
      rocks: room.dyn[slot].rocks,
    })),
    hazards: [0, 1].map((slot) => room.hazards[slot].map((h) => ({ id: h.id, kind: h.kind, x: Math.round(h.x) }))),
    ev: room.ev,
  };
}

// ---------- Bucle principal ----------
setInterval(() => {
  const now = Date.now();
  const dt = TICK_MS / 1000;
  for (const room of rooms.values()) {
    if (room.phase === 'countdown' && now >= room.startAt) startRace(room, now);
    if (room.phase === 'race') {
      for (const slot of [0, 1]) {
        const p = room.players[slot];
        if (!p) continue;
        if (p.isBot) botControl(room, p, now);
        stepSlot(room, slot, now, dt);
        if (room.phase !== 'race') break;
      }
    }
    if (room.phase === 'race' || room.phase === 'finished') {
      room.ev = room.ev.slice(-40);
      room.tickN = (room.tickN || 0) + 1;
      if (room.tickN % BROADCAST_TICKS === 0) {
        broadcast(room, raceState(room, now));
        room.ev = [];
      }
    } else if (now - room.lastInfo > 400) {
      broadcast(room, roomInfo(room, now));
      room.lastInfo = now;
    }
  }
}, TICK_MS);

// ---------- Servidor HTTP + WebSocket ----------
const MIME = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.mjs': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.json': 'application/json; charset=utf-8',
  '.webmanifest': 'application/manifest+json; charset=utf-8',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.webp': 'image/webp',
  '.mp3': 'audio/mpeg',
  '.ico': 'image/x-icon',
};

function addBot(room) {
  if (room.players[1]) return;
  room.players[1] = {
    id: nextPid++, slot: 1, ws: null, name: 'Bot',
    character: null, ready: false, connected: true, st: newState(), isBot: true,
    bot: { decisions: new Map(), nextUse: 0 },
  };
}

// El bot de práctica siempre elige el personaje contrario al del jugador.
function syncPracticeBot(room) {
  if (!room.practice) return;
  const human = room.players[0], bot = room.players[1];
  if (!human || !bot || !bot.isBot) return;
  bot.connected = true;
  const ci = CHAR_LIST.indexOf(human.character);
  bot.character = CHAR_LIST[(ci + 1) % CHAR_LIST.length];
  bot.ready = !!human.character;
}

// Limpia el nombre del jugador y tapa palabras ofensivas (moderación básica de texto libre)
const BAD_WORDS = /\b(mierda\w*|puta\w*|puto\w*|pendej[oa]\w*|cabr[oó]n\w*|gilipollas|joder|co[ñn]o|verga\w*|chinga\w*|fuck\w*|shit\w*|bitch\w*|cunt|asshole|nigg\w*)\b/gi;
function cleanName(raw) {
  return String(raw ?? '').replace(/[\u0000-\u001f<>]/g, '').replace(BAD_WORDS, '***').replace(/\s+/g, ' ').trim().slice(0, 14);
}

function joinRoom(room, ws, name) {
  const slot = room.players[0] ? (room.players[1] ? -1 : 1) : 0;
  if (slot < 0) { sendTo(ws, { type: 'error', code: 'full' }); return; }
  const p = {
    id: nextPid++, slot, ws, name: cleanName(name) || `Jugador ${slot + 1}`,
    character: null, ready: false, connected: true, bonus: false, st: newState(),
  };
  room.players[slot] = p;
  ws.data.room = room.code;
  ws.data.slot = slot;
  sendTo(ws, { type: 'welcome', code: room.code, slot });
  broadcast(room, roomInfo(room, Date.now()));
}

function leaveRoom(ws) {
  removeFromQueue(ws);
  const code = ws.data.room;
  if (!code) return;
  const room = rooms.get(code);
  ws.data.room = null;
  if (!room) return;
  const slot = ws.data.slot;
  const p = room.players[slot];
  if (!p || p.ws !== ws) return;
  room.players[slot] = null;
  const other = room.players[1 - slot];
  if (!other || other.isBot) {
    rooms.delete(code);
    return;
  }
  other.ready = false;
  other.st = newState();
  room.phase = 'lobby';
  room.winner = null;
  room.tracks = null;
  room.startAt = 0;
  room.hazards = [[], []];
  room.dyn = [newDyn(), newDyn()];
  room.ev = [];
  broadcast(room, roomInfo(room, Date.now()));
}

// ---------- Emparejamiento aleatorio ----------
// Los jugadores que pulsan "Buscar rival al azar" esperan en esta cola.
// Cuando hay dos, se crea una sala con ellos: el primero es P1 y el segundo P2.
const matchQueue = [];
function removeFromQueue(ws) {
  const i = matchQueue.indexOf(ws);
  if (i >= 0) matchQueue.splice(i, 1);
  if (ws.data) ws.data.queued = false;
}
function tryMatch() {
  while (matchQueue.length >= 2) {
    const a = matchQueue.shift(), b = matchQueue.shift();
    a.data.queued = false; b.data.queued = false;
    const code = makeCode();
    const room = newRoom(code);
    // El mundo se sortea; el anfitrión lo puede cambiar en la sala
    room.world = WORLD_LIST[Math.floor(Math.random() * WORLD_LIST.length)];
    rooms.set(code, room);
    joinRoom(room, a, a.data.qname || '');
    joinRoom(room, b, b.data.qname || '');
  }
}

function onMessage(ws, raw) {
  const text = String(raw);
  if (text.length > 2048) return; // mensajes demasiado grandes: se ignoran
  const now = Date.now();
  // Límite de mensajes por conexión: 150 en 3 segundos
  if (!ws.data.rl) ws.data.rl = { t: now, n: 0 };
  if (now - ws.data.rl.t > 3000) { ws.data.rl.t = now; ws.data.rl.n = 0; }
  if (++ws.data.rl.n > 150) return;
  let msg;
  try { msg = JSON.parse(text); } catch { return; }
  if (!msg || typeof msg !== 'object') return;

  if (msg.type === 'quick') {
    // Entrar en la cola de emparejamiento aleatorio
    if (ws.data.room || ws.data.queued) return;
    if (matchQueue.length >= 100) { sendTo(ws, { type: 'error', code: 'busy' }); return; }
    ws.data.qname = cleanName(msg.name);
    ws.data.queued = true;
    matchQueue.push(ws);
    sendTo(ws, { type: 'queued' });
    tryMatch();
    return;
  }
  if (msg.type === 'cancel') {
    removeFromQueue(ws);
    return;
  }

  if (msg.type === 'create') {
    if (ws.data.room) return;
    removeFromQueue(ws);
    if (rooms.size >= MAX_ROOMS) { sendTo(ws, { type: 'error', code: 'busy' }); return; }
    const code = makeCode();
    const room = newRoom(code);
    if (WORLD_LIST.includes(msg.world)) room.world = msg.world;
    rooms.set(code, room);
    joinRoom(room, ws, msg.name);
    if (msg.practice && !room.players[1]) {
      room.practice = true;
      addBot(room);
      broadcast(room, roomInfo(room, now));
    }
    return;
  }
  if (msg.type === 'join') {
    if (ws.data.room) return;
    removeFromQueue(ws);
    const code = String(msg.code ?? '').trim().toUpperCase();
    const room = rooms.get(code);
    if (!room) { sendTo(ws, { type: 'error', code: 'notfound' }); return; }
    joinRoom(room, ws, msg.name);
    return;
  }

  const room = rooms.get(ws.data.room);
  if (!room) return;
  const p = room.players[ws.data.slot];
  if (!p || p.ws !== ws) return;

  if (msg.type === 'voice') {
    // Solo se reenvían los mensajes de conexión de voz (WebRTC) al otro jugador de la sala.
    const other = room.players[1 - p.slot];
    if (other && other.ws && other.connected) sendTo(other.ws, { type: 'voice', from: p.slot, data: msg.data });
    return;
  }

  if (msg.type === 'world') {
    // El anfitrión (primer jugador) elige el mundo de la carrera
    if (room.phase !== 'lobby' || p.slot !== 0) return;
    if (!WORLD_LIST.includes(msg.world)) return;
    room.world = msg.world;
    broadcast(room, roomInfo(room, now));
  } else if (msg.type === 'choose') {
    if (room.phase !== 'lobby') return;
    const ch = String(msg.character);
    if (!CHAR_LIST.includes(ch)) return;
    p.character = ch;
    syncPracticeBot(room);
    broadcast(room, roomInfo(room, now));
  } else if (msg.type === 'ready') {
    if (room.phase !== 'lobby') return;
    p.ready = !!msg.value;
    broadcast(room, roomInfo(room, now));
    checkCountdown(room, now);
  } else if (msg.type === 'rematch') {
    if (room.phase === 'finished') toLobby(room, now);
  } else if (msg.type === 'leave') {
    leaveRoom(ws);
  } else if (msg.type === 'jump') {
    if (room.phase === 'race') p.st.queuedJump = true;
  } else if (msg.type === 'slide') {
    if (room.phase === 'race') p.st.queuedSlide = true;
  } else if (msg.type === 'slideEnd') {
    if (room.phase === 'race') {
      const s = p.st;
      s.slideHold = false;
      const minEnd = (s.slideStart || 0) + SLIDE_MS;
      s.slideUntil = Math.min(s.slideUntil, Math.max(now + 60, minEnd));
    }
  } else if (msg.type === 'use') {
    useItem(room, p, Number(msg.slot), now);
  } else if (msg.type === 'turbo') {
    useTurbo(room, p, now);
  } else if (msg.type === 'bonus') {
    // Recompensa de anuncio: solo en práctica y antes de empezar la carrera
    if (room.practice && room.phase === 'lobby' && p.slot === 0 && !p.bonus) {
      p.bonus = true;
      broadcast(room, roomInfo(room, now));
    }
  }
}

let wsCount = 0;

function listen(port, hostname) {
  return Bun.serve({
    port,
    hostname,
    fetch(req, srv) {
      const url = new URL(req.url);
      if (url.pathname === '/ws') {
        if (srv.upgrade(req, { data: { room: null, slot: -1 } })) return undefined;
        return new Response('WebSocket upgrade failed', { status: 400 });
      }
      // Solo se permite incrustar el juego en CrazyGames (web y apps) o en el propio dominio
      const secHeaders = {
        'X-Content-Type-Options': 'nosniff',
        'Content-Security-Policy': "frame-ancestors 'self' https://*.crazygames.com capacitor://*.crazygames.com",
      };
      let pathname;
      try { pathname = decodeURIComponent(url.pathname); } catch { return new Response('Bad request', { status: 400 }); }
      if (pathname === '/') pathname = '/index.html';
      const filePath = path.normalize(path.join(PUBLIC_DIR, pathname));
      if (!filePath.startsWith(PUBLIC_DIR)) return new Response('Forbidden', { status: 403 });
      const file = Bun.file(filePath);
      return file.exists().then((ok) => {
        if (!ok) return new Response('Not found', { status: 404 });
        const ext = path.extname(filePath).toLowerCase();
        return new Response(file, { headers: { 'Content-Type': MIME[ext] || 'application/octet-stream', 'Cache-Control': 'no-cache', ...secHeaders } });
      });
    },
    websocket: {
      open(ws) {
        if (wsCount >= MAX_WS) { try { ws.close(); } catch { /* ignorar */ } return; }
        wsCount++;
        ws.data.room = null; ws.data.slot = -1; ws.data.queued = false; ws.data.rl = { t: Date.now(), n: 0 };
      },
      message(ws, raw) { onMessage(ws, raw); },
      close(ws) { wsCount = Math.max(0, wsCount - 1); removeFromQueue(ws); leaveRoom(ws); },
    },
  });
}

const port = Number(process.env.PORT) || 3000;
// En Render (o si se define HOST) escucha en todas las interfaces; en local, solo en 127.0.0.1
const hostname = process.env.HOST || (process.env.RENDER || process.env.RENDER_EXTERNAL_URL ? '0.0.0.0' : '127.0.0.1');
const server = listen(port, hostname);
console.log(`Rescata tu Zapato → http://${hostname === '0.0.0.0' ? 'localhost' : hostname}:${server.port}`);
