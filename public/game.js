'use strict';

/* ============================================================
   Rescata tu Zapato · Rescue Your Shoe — cliente
   ============================================================ */

/* ---------- Textos (ES / EN) ---------- */
const STR = {
  es: {
    title1: 'RESCATA TU', title2: 'ZAPATO',
    subtitle: 'Dos jugadores, dos recorridos, dos zapatos… y una carrera que puede cambiar en un segundo.',
    nameLabel: 'Tu nombre', namePh: 'Jugador',
    create: 'Crear sala', join: 'Entrar', codePh: 'CÓDIGO',
    quick: '🎲 Buscar rival al azar', quickSearch: 'Buscando rival… {s}s · Cancelar',
    practice: '🤖 Practicar con un bot',
    howto: 'Crea una sala y comparte el enlace o el código con un amigo. Cada uno elige su personaje y corre por la jungla para rescatar su zapato antes que el otro. Si estás solo, pulsa «Practicar con un bot». Salta con W o ↑ (puedes saltar dos veces: una en el suelo y otra en el aire), mantén pulsada S o ↓ para deslizarte y usa tus objetos con Q, E y R. El escudo te protege de todo mientras dura. También funciona con mando (A saltar dos veces, mantener B para deslizarte, X Y RB objetos). En el celular usa los botones en pantalla: ⬆️ saltar, ⬇️ deslizarte y los objetos de la derecha.',
    invited: 'Te invitaron a la sala {c}. Escribe tu nombre y pulsa Entrar.',
    lobbyTitle: 'Sala de espera', copyLink: 'Copiar enlace', copied: '¡Enlace copiado!',
    waitingPlayer: 'Esperando al rival…', you: 'Tú',
    pickChar: 'Elige tu personaje', dog: 'Perro', unicorn: 'Unicornio', cat: 'Gatito loco', drilo: 'DriloCoco',
    volMusic: 'Música', volPower: 'Poderes', volSfx: 'Efectos', volVoice: 'Voz',
    micEnable: 'Activar micrófono', micAsking: 'Pidiendo permiso…', micActive: 'Micrófono activo', micMuted: 'Micrófono silenciado',
    micDenied: 'Sin permiso de micrófono', micUnavailable: 'Micrófono no disponible',
    voiceSolo: 'Activa tu micrófono para hablar con tu rival', voicePeerOff: 'Tu rival aún no activa su micrófono',
    voiceConnecting: 'Conectando voz…', voiceConnected: 'Voz conectada', voiceReconnecting: 'Se perdió la voz. Reconectando…',
    worldLabel: 'Mundo', worlds: { jungle: 'Jungla', ice: 'Hielo', city: 'Ciudad', sky: 'En las nubes' },
    worldHost: 'Tú eliges el mundo', worldGuest: 'El anfitrión elige el mundo',
    ready: '¡Listo!', readyDone: '✓ Listo',
    choosing: 'Eligiendo personaje…',
    waitingRival: 'Comparte el enlace o el código con tu rival.',
    pickOne: 'Elige un personaje para continuar.',
    conflictChar: 'Los dos eligieron el mismo personaje. Cambien uno para poder empezar.',
    waitingReady: 'Esperando a que el rival esté listo…',
    countdown: '¡Prepárate!', howtoBtn: '❓ Cómo jugar',
    leave: 'Salir', rematch: 'Revancha',
    winnerIs: '¡Gana {n}!', youWin: '¡Ganaste!', youLose: '¡Sigue intentando!',
    youWinSub: 'Rescataste tu zapato. ¡Buen trabajo!',
    youLoseSub: 'Tu rival rescató su zapato primero.',
    rematchSub: 'Cuando vuelvas a la sala, elige personaje y pulsa Listo.',
    goal: 'Meta', goalNear: '¡META!',
    hint: 'W/↑ saltar (2 veces: doble salto) · Mantén S/↓ para deslizarte · Q E R objetos · Escudo: inmune a todo',
    hintTouch: '⬆️ saltar · ⬇️ deslizarse',
    incoming: { fist: '¡Puño sorpresa!', bubble: '¡Burbuja de jabón!', freeze: '¡Congelamiento!', banana: '¡Banana!', rock: '¡Roca!', blocked: '' },
    launched: { fist: '¡Puño sorpresa lanzado!', bubble: '¡Burbuja lanzada!', freeze: '¡Congelamiento lanzado!', banana: '¡Banana lanzada!', shield: '¡Escudo activado!' },
    ouch: '¡Ay!', frozen: '¡Congelado!', trapped: '¡Atrapado!',
    pops: { fist: '¡PUM!', bubble: '¡POP!', slip: '¡ZAS!', freeze: '¡CRAC!', block: '¡CLINC!' },
    notfound: 'No existe esa sala. Revisa el código.',
    full: 'La sala ya está llena (2 jugadores).',
    connLost: 'Se perdió la conexión con el servidor.',
    serverStart: 'Conectando con el servidor…',
    waitingRivalShort: 'Esperando al rival…',
    items: { fist: 'Puño sorpresa', bubble: 'Burbuja de jabón', freeze: 'Congelamiento', shield: 'Escudo', banana: 'Banana' },
    meters: 'Meta {n} m', timer: 'Tiempo',
    turbo: '⚡ TURBO',
    rewardBtn: 'Ver anuncio: empezar con escudo', rewardWait: 'Cargando anuncio…', rewardedNo: 'No hay anuncio disponible. Intenta de nuevo.',
    adText: 'Publicidad en curso…', busy: 'El servidor está lleno. Intenta de nuevo en un momento.',
  },
  en: {
    title1: 'RESCUE YOUR', title2: 'SHOE',
    subtitle: 'Two players, two tracks, two shoes… and a race that can change in one second.',
    nameLabel: 'Your name', namePh: 'Player',
    create: 'Create room', join: 'Join', codePh: 'CODE',
    quick: '🎲 Find a random rival', quickSearch: 'Looking for a rival… {s}s · Cancel',
    practice: '🤖 Practice vs bot',
    howto: 'Create a room and share the link or the code with a friend. Each player picks a character and runs through the jungle to rescue their shoe before the other. If you are alone, press “Practice vs bot”. Jump with W or ↑ (you can jump twice: once on the ground and once in the air), hold S or ↓ to slide and use your items with Q, E and R. The shield protects you from everything while it lasts. Gamepads work too (A jumps twice, hold B to slide, X Y RB items). On a phone, use the buttons on the screen: ⬆️ jump, ⬇️ slide and the items on the right.',
    invited: 'You were invited to room {c}. Type your name and press Join.',
    lobbyTitle: 'Waiting room', copyLink: 'Copy link', copied: 'Link copied!',
    waitingPlayer: 'Waiting for the rival…', you: 'You',
    pickChar: 'Pick your character', dog: 'Dog', unicorn: 'Unicorn', cat: 'Crazy Cat', drilo: 'DriloCoco',
    volMusic: 'Music', volPower: 'Powers', volSfx: 'Effects', volVoice: 'Voice',
    micEnable: 'Turn on microphone', micAsking: 'Asking for permission…', micActive: 'Microphone on', micMuted: 'Microphone muted',
    micDenied: 'No microphone permission', micUnavailable: 'Microphone not available',
    voiceSolo: 'Turn on your microphone to talk to your rival', voicePeerOff: 'Your rival has not turned on their microphone yet',
    voiceConnecting: 'Connecting voice…', voiceConnected: 'Voice connected', voiceReconnecting: 'Voice lost. Reconnecting…',
    worldLabel: 'World', worlds: { jungle: 'Jungle', ice: 'Ice', city: 'City', sky: 'In the clouds' },
    worldHost: 'You pick the world', worldGuest: 'The host picks the world',
    ready: 'Ready!', readyDone: '✓ Ready',
    choosing: 'Choosing character…',
    waitingRival: 'Share the link or the code with your rival.',
    pickOne: 'Pick a character to continue.',
    conflictChar: 'Both players picked the same character. One of you must change it to start.',
    waitingReady: 'Waiting for the rival to get ready…',
    countdown: 'Get ready!', howtoBtn: '❓ How to play',
    leave: 'Leave', rematch: 'Rematch',
    winnerIs: '{n} wins!', youWin: 'You win!', youLose: 'Try again!',
    youWinSub: 'You rescued your shoe. Great job!',
    youLoseSub: 'Your rival rescued their shoe first.',
    rematchSub: 'Back in the room, pick a character and press Ready.',
    goal: 'Goal', goalNear: 'GOAL!',
    hint: 'W/↑ jump (twice: double jump) · Hold S/↓ to slide · Q E R items · Shield: immune to all',
    hintTouch: '⬆️ jump · ⬇️ slide',
    incoming: { fist: "Rival's surprise fist!", bubble: "Rival's soap bubble!", freeze: "Rival's freeze!", banana: "Rival's banana!", rock: 'Rock!', blocked: '' },
    launched: { fist: 'Surprise fist launched!', bubble: 'Bubble launched!', freeze: 'Freeze launched!', banana: 'Banana launched!', shield: 'Shield on!' },
    ouch: 'Ouch!', frozen: 'Frozen!', trapped: 'Trapped!',
    pops: { fist: 'POW!', bubble: 'POP!', slip: 'WHOOPS!', freeze: 'CRACK!', block: 'CLINK!' },
    notfound: 'That room does not exist. Check the code.',
    full: 'The room is full (2 players).',
    connLost: 'Lost the connection to the server.',
    serverStart: 'Connecting to the server…',
    waitingRivalShort: 'Waiting for the rival…',
    items: { fist: 'Surprise fist', bubble: 'Soap bubble', freeze: 'Freeze', shield: 'Shield', banana: 'Banana' },
    meters: 'Goal {n} m', timer: 'Time',
    turbo: '⚡ TURBO',
    rewardBtn: 'Watch ad: start with a shield', rewardWait: 'Loading ad…', rewardedNo: 'No ad available. Try again.',
    adText: 'Ad playing…', busy: 'The server is full. Try again in a moment.',
  },
};

let lang = localStorage.getItem('rys_lang') || (navigator.language.toLowerCase().startsWith('es') ? 'es' : 'en');
if (!STR[lang]) lang = 'es';

function t(key, vars) {
  let s = STR[lang][key];
  if (s === undefined) s = STR.es[key] !== undefined ? STR.es[key] : key;
  if (typeof s === 'string' && vars) for (const k in vars) s = s.replace('{' + k + '}', vars[k]);
  return s;
}
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const $ = (id) => document.getElementById(id);

function applyTexts() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-i18n]').forEach((el) => { el.textContent = t(el.dataset.i18n); });
  document.querySelectorAll('[data-i18n-ph]').forEach((el) => { el.placeholder = t(el.dataset.i18nPh); });
  $('lang-es').classList.toggle('active', lang === 'es');
  $('lang-en').classList.toggle('active', lang === 'en');
  if (room) renderLobby();
  if (searching) setSearching(true);
}

/* ---------- Imágenes ---------- */
const Assets = { bg: null, chars: {}, portraits: {} };
let assetsReady = false;

function loadKeyed(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas');
      c.width = img.width; c.height = img.height;
      const x = c.getContext('2d');
      x.drawImage(img, 0, 0);
      const data = x.getImageData(0, 0, c.width, c.height);
      const p = data.data;
      let minX = c.width, minY = c.height, maxX = 0, maxY = 0;
      for (let i = 0; i < p.length; i += 4) {
        const r = p[i], g = p[i + 1], b = p[i + 2];
        // Fondo magenta generado por la IA
        const magenta = r > 150 && b > 140 && g < 125 && Math.abs(r - b) < 85;
        const near = Math.abs(r - 255) < 55 && g < 90 && Math.abs(b - 255) < 55;
        if (magenta || near) {
          p[i + 3] = 0;
        } else if (r > 120 && b > 110 && g < 150 && Math.abs(r - b) < 90) {
          // borde suave
          p[i] = 255; p[i + 1] = 0; p[i + 2] = 255; p[i + 3] = 40;
        }
        if (p[i + 3] > 30) {
          const px = (i / 4) % c.width, py = Math.floor(i / 4 / c.width);
          if (px < minX) minX = px; if (px > maxX) maxX = px;
          if (py < minY) minY = py; if (py > maxY) maxY = py;
        }
      }
      x.putImageData(data, 0, 0);
      if (maxX <= minX || maxY <= minY) { resolve(null); return; }
      const pad = 6;
      minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad);
      maxX = Math.min(c.width - 1, maxX + pad); maxY = Math.min(c.height - 1, maxY + pad);
      const out = document.createElement('canvas');
      out.width = maxX - minX + 1; out.height = maxY - minY + 1;
      out.getContext('2d').drawImage(c, minX, minY, out.width, out.height, 0, 0, out.width, out.height);
      resolve(out);
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Hoja de sprites para correr: la divide en una cuadrícula, quita el fondo blanco
// (solo el que toca el borde de cada recuadro) y normaliza el tamaño de cada fotograma.
function loadRunSheet(src, cols, rows, uniform) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const cw = Math.floor(img.width / cols), chh = Math.floor(img.height / rows);
        const raw = [];
        for (let r = 0; r < rows; r++) {
          for (let c = 0; c < cols; c++) {
            const tmp = document.createElement('canvas');
            tmp.width = cw; tmp.height = chh;
            const tx = tmp.getContext('2d');
            tx.drawImage(img, c * cw, r * chh, cw, chh, 0, 0, cw, chh);
            const id = tx.getImageData(0, 0, cw, chh);
            const p = id.data;
            const stack = [];
            const seen = new Uint8Array(cw * chh);
            const isBg = (i) => p[i * 4] > 222 && p[i * 4 + 1] > 222 && p[i * 4 + 2] > 222 && p[i * 4 + 3] > 0;
            const push = (x, y) => {
              if (x < 0 || y < 0 || x >= cw || y >= chh) return;
              const i = y * cw + x;
              if (seen[i] || !isBg(i)) return;
              seen[i] = 1; stack.push(i);
            };
            for (let x = 0; x < cw; x++) { push(x, 0); push(x, chh - 1); }
            for (let y = 0; y < chh; y++) { push(0, y); push(cw - 1, y); }
            while (stack.length) {
              const i = stack.pop();
              p[i * 4 + 3] = 0;
              const x = i % cw, y = (i - x) / cw;
              push(x + 1, y); push(x - 1, y); push(x, y + 1); push(x, y - 1);
            }
            // Suavizar el borde que quedó junto al fondo
            for (let i = 0; i < cw * chh; i++) {
              if (p[i * 4 + 3] === 0 || p[i * 4] < 200 || p[i * 4 + 1] < 200 || p[i * 4 + 2] < 200) continue;
              const x = i % cw, y = (i - x) / cw;
              const near = (x > 0 && p[(i - 1) * 4 + 3] === 0) || (x < cw - 1 && p[(i + 1) * 4 + 3] === 0) ||
                (y > 0 && p[(i - cw) * 4 + 3] === 0) || (y < chh - 1 && p[(i + cw) * 4 + 3] === 0);
              if (near) p[i * 4 + 3] = 110;
            }
            tx.putImageData(id, 0, 0);
            let minX = cw, minY = chh, maxX = 0, maxY = 0;
            for (let y = 0; y < chh; y++) {
              for (let x = 0; x < cw; x++) {
                if (p[(y * cw + x) * 4 + 3] > 40) {
                  if (x < minX) minX = x;
                  if (x > maxX) maxX = x;
                  if (y < minY) minY = y;
                  if (y > maxY) maxY = y;
                }
              }
            }
            if (maxX <= minX || maxY <= minY) continue;
            const pad = 2;
            minX = Math.max(0, minX - pad); minY = Math.max(0, minY - pad);
            maxX = Math.min(cw - 1, maxX + pad); maxY = Math.min(chh - 1, maxY + pad);
            raw.push({ tmp, minX, minY, bw: maxX - minX + 1, bh: maxY - minY + 1 });
          }
        }
        if (raw.length < 4) { resolve(null); return; }
        const TH = 220;
        const maxBh = Math.max(...raw.map((x) => x.bh));
        const frames = raw.map((x) => {
          // uniform: conserva el tamaño relativo entre poses (para caídas y giros)
          const scale = uniform ? TH / maxBh : TH / x.bh;
          const out = document.createElement('canvas');
          out.width = Math.max(1, Math.round(x.bw * scale));
          out.height = Math.max(1, Math.round(x.bh * scale));
          out.getContext('2d').drawImage(x.tmp, x.minX, x.minY, x.bw, x.bh, 0, 0, out.width, out.height);
          return out;
        });
        resolve(frames);
      } catch { resolve(null); }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

async function loadAssets() {
  CG.loadingStart();
  const jobs = [];
  // Fondos de los tres mundos: selva, hielo y ciudad
  Assets.bgs = {};
  for (const [w, src] of [['jungle', 'assets/bg.jpg'], ['ice', 'assets/bg_ice.png'], ['city', 'assets/bg_city.png'], ['sky', 'assets/bg_sky.png']]) {
    jobs.push(new Promise((resolve) => {
      const img = new Image();
      img.onload = () => { Assets.bgs[w] = img; if (w === 'jungle') Assets.bg = img; resolve(); };
      img.onerror = () => resolve();
      img.src = src;
    }));
  }
  // Solo se usan las hojas de sprites .webp (los JPG viejos se quitaron para bajar la descarga inicial)
  // Hojas de sprites hechas a mano: fondo blanco, cuadrículas 4x3 (12 fotogramas) o 4x4 (16)
  // [personaje, pose, columnas, filas, escala uniforme]
  const sheets = [
    ['dog', 'run', 4, 3, false], ['dog', 'jump', 4, 3, false], ['dog', 'slide', 4, 3, false], ['dog', 'down', 4, 4, true], ['dog', 'win', 4, 3, true],
    ['unicorn', 'run', 4, 3, false], ['unicorn', 'jump', 4, 3, false], ['unicorn', 'slide', 4, 3, false], ['unicorn', 'down', 4, 4, true], ['unicorn', 'win', 4, 3, true],
    ['cat', 'run', 4, 3, false], ['cat', 'jump', 4, 3, false], ['cat', 'slide', 4, 3, false], ['cat', 'down', 4, 4, true], ['cat', 'win', 4, 3, true],
    ['drilo', 'run', 4, 3, false], ['drilo', 'jump', 4, 3, false], ['drilo', 'slide', 4, 3, false], ['drilo', 'down', 4, 4, true], ['drilo', 'win', 4, 3, true],
  ];
  for (const ch of ['dog', 'unicorn', 'cat', 'drilo']) { Assets.chars[ch] = Assets.chars[ch] || {}; Assets.portraits[ch] = Assets.portraits[ch] || {}; }
  sheets.forEach(([ch, pose, cols, rows, uniform]) => {
    jobs.push(loadRunSheet('assets/' + ch + '_' + pose + '_sheet.webp', cols, rows, uniform).then((frames) => {
      if (!frames) return;
      Assets.chars[ch][pose + 'Frames'] = frames;
      // Sin imagen suelta: usa el primer fotograma como pose fija y como retrato
      if (!Assets.chars[ch][pose]) Assets.chars[ch][pose] = frames[0];
      if (!Assets.portraits[ch][pose]) {
        try { Assets.portraits[ch][pose] = frames[0].toDataURL('image/png'); } catch { /* ignorar */ }
      }
    }));
  });
  // Fotogramas de la hoja de salto: agachado en el suelo y brazos arriba en el aire
  Assets.chars.dog.jumpCfg = { ground: 1, air: [2, 5, 6, 3] };
  Assets.chars.unicorn.jumpCfg = { ground: 10, air: [2, 5, 6, 3] };
  Assets.chars.cat.jumpCfg = { ground: 1, air: [2, 4, 5, 6] };
  Assets.chars.drilo.jumpCfg = { ground: 1, air: [2, 4, 5, 6] };
  await Promise.all(jobs);
  assetsReady = true;
  CG.loadingStop();
  if (room) renderLobby();
}

/* ---------- Red y estado general ---------- */
let ws = null, connected = false, outQueue = [];
let mySlot = null, room = null, lastState = null;
let currentScreen = 'home';
let race = null;
let resultsShown = false;
let lobbyCountdownAt = 0;
let homeMsgKey = null;
let searching = false, searchAt = 0, searchTimer = null;

function send(obj) {
  if (ws && ws.readyState === 1) ws.send(JSON.stringify(obj));
  else outQueue.push(obj);
}

function connect() {
  if (ws && (ws.readyState === 0 || ws.readyState === 1)) return;
  const proto = location.protocol === 'https:' ? 'wss:' : 'ws:';
  // En CrazyGames el cliente se aloja en su dominio pero el multijugador vive en nuestro servidor.
  // En dominio propio (Render) o en local se usa el mismo servidor que sirve el juego.
  const isLocal = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  const ownBackend = isLocal || /onrender\.com$/i.test(location.hostname);
  const backend = (CG.isPortal() && !ownBackend) ? 'wss://rescue-your-shoe.onrender.com/ws' : (proto + '//' + location.host + '/ws');
  ws = new WebSocket(window.RYS_WS_URL || backend);
  ws.onopen = () => { connected = true; while (outQueue.length) ws.send(JSON.stringify(outQueue.shift())); };
  ws.onmessage = (e) => { let m; try { m = JSON.parse(e.data); } catch { return; } handleMessage(m); };
  ws.onclose = () => {
    connected = false;
    if (mySlot !== null || searching) {
      resetToHome(t('connLost'));
    }
    setTimeout(connect, 1500);
  };
  ws.onerror = () => { /* onclose se encarga */ };
}

function resetToHome(msg) {
  setGameplay(false);
  CG.leftRoom();
  mySlot = null; room = null; lastState = null; race = null; resultsShown = false; lobbyCountdownAt = 0;
  slideKeyHeld = false;
  slideTouchHeld = false;
  setSearching(false);
  Music.stop();
  Voice.reset();
  $('results').classList.add('hidden');
  showScreen('home');
  if (msg) { homeMsgKey = null; $('home-msg').textContent = msg; }
}

function handleMessage(msg) {
  if (msg.type === 'voice') { Voice.onSignal(msg.from, msg.data); return; }
  if (msg.type === 'welcome') {
    mySlot = msg.slot;
    Voice.setSlot(msg.slot);
    return;
  }
  if (msg.type === 'queued') { setSearching(true); return; }
  if (msg.type === 'error') {
    setSearching(false);
    $('home-msg').textContent = t(msg.code === 'full' ? 'full' : msg.code === 'busy' ? 'busy' : 'notfound');
    showScreen('home');
    return;
  }
  if (msg.type === 'room') {
    const wasGame = currentScreen === 'game';
    room = msg;
    if (searching) setSearching(false);
    Voice.onRoom(msg);
    // Informar la sala al SDK de CrazyGames (invitaciones y unión desde su interfaz)
    if (!msg.practice) {
      const full = !!(msg.players[0] && msg.players[1]);
      CG.updateRoom({ roomId: msg.code, isJoinable: msg.phase === 'lobby' && !full, inviteParams: { code: msg.code } });
    }
    if (msg.phase === 'lobby' || msg.phase === 'countdown') {
      if (msg.phase === 'countdown') {
        if (!lobbyCountdownAt) lobbyCountdownAt = performance.now() + msg.startIn;
        Music.stop();
      } else lobbyCountdownAt = 0;
      resultsShown = false;
      $('results').classList.add('hidden');
      showScreen('lobby');
      renderLobby();
    } else if (msg.phase === 'race') {
      if (!wasGame) {
        showScreen('game');
        resizeCanvas();
      }
      $('results').classList.add('hidden');
      resultsShown = false;
    }
    return;
  }
  if (msg.type === 'track') {
    race = {
      track: msg,
      world: msg.world || 'jungle',
      length: msg.length,
      disp: [{ x: 60, y: 0 }, { x: 60, y: 0 }],
      parts: [[], []],
      toasts: [],
      pops: [[], []],
      lastT: performance.now(),
    };
    resultsShown = false;
    Music.setWorld(msg.world || 'jungle');
    Music.start();
    setGameplay(true);
    return;
  }
  if (msg.type === 'state') {
    lastState = msg;
    if (race) processEvents(msg.ev);
    if (msg.phase === 'finished' && race) {
      Music.stop();
      setGameplay(false);
      if (!resultsShown) { resultsShown = true; showResults(msg.winner); maybeShowInterstitial(); }
    }
  }
}

/* ---------- Pantallas ---------- */
function showScreen(name) {
  currentScreen = name;
  for (const id of ['home', 'lobby', 'game']) {
    $('screen-' + id).classList.toggle('active', id === name);
  }
}

/* ---------- Sala de espera ---------- */
function renderLobby() {
  if (!room) return;
  $('room-code').textContent = room.code;
  if (room.phase !== 'countdown') lobbyCountdownAt = 0;
  const cont = $('lobby-players');
  const a = room.players[0], b = room.players[1];
  const conflict = !!(a && b && a.character && a.character === b.character);
  const other = room.players[1 - (mySlot ?? 0)];
  let html = '';
  for (let slot = 0; slot < 2; slot++) {
    const p = room.players[slot];
    const me = slot === mySlot;
    if (!p) {
      html += '<div class="pcard p' + (slot + 1) + ' empty"><div class="pcard-head"><span class="badge">P' + (slot + 1) + '</span></div>' +
        '<div class="empty-msg">' + esc(t('waitingPlayer')) + '</div></div>';
      continue;
    }
    const badge = p.isBot ? 'BOT' : 'P' + (slot + 1);
    const canPick = me && room.phase === 'lobby';
    const chars = ['dog', 'unicorn', 'cat', 'drilo'].map((ch) => {
      const sel = p.character === ch ? ' sel' : '';
      const src = (Assets.portraits[ch] && Assets.portraits[ch].run) || '';
      const img = src ? '<img src="' + src + '" alt="">' : '<div class="ph"></div>';
      return '<button class="charcard' + sel + '" data-char="' + ch + '"' + (canPick ? '' : ' disabled') + '>' + img + '<span>' + esc(t(ch)) + '</span></button>';
    }).join('');
    let status = '', cls = 'pstatus';
    if (conflict) { status = t('conflictChar'); }
    else if (!p.character) status = t('pickOne');
    else if (p.ready) { status = t('readyDone'); cls += ' ok'; }
    else status = me ? '' : t('choosing');
    html += '<div class="pcard p' + (slot + 1) + (me ? ' me' : '') + '">' +
      '<div class="pcard-head"><span class="badge">' + badge + '</span><span class="pname">' + esc(p.name) + '</span>' + (me ? '<span class="you-tag">' + esc(t('you')) + '</span>' : '') + (Voice.isTalking(slot) ? '<span class="vtalk" title="' + esc(t('micActive')) + '">🎙️</span>' : '') + '</div>' +
      '<div class="chars">' + chars + '</div>' +
      '<div class="' + cls + '">' + esc(status) + '</div></div>';
  }
  cont.innerHTML = html;
  $('btn-copy').classList.toggle('hidden', !!room.practice);
  updateRewardUI();

  // Selector de mundo: el anfitrión (P1) elige entre selva, hielo y ciudad
  const wb = $('world-btns');
  if (wb) {
    const host = (mySlot ?? 0) === 0;
    const curWorld = room.world || 'jungle';
    const bgs = { jungle: 'assets/bg.jpg', ice: 'assets/bg_ice.png', city: 'assets/bg_city.png', sky: 'assets/bg_sky.png' };
    wb.innerHTML = ['jungle', 'ice', 'city', 'sky'].map((w) =>
      '<button class="world-btn' + (w === curWorld ? ' sel' : '') + '" data-world="' + w + '"' + (host && room.phase === 'lobby' ? '' : ' disabled') + ' style="background-image:url(' + bgs[w] + ')"><span>' + esc(t('worlds')[w]) + '</span></button>'
    ).join('');
    const wn = $('world-note');
    if (wn) wn.textContent = host ? t('worldHost') : t('worldGuest');
  }

  const me = room.players[mySlot ?? 0];
  const btn = $('btn-ready');
  if (me) {
    btn.textContent = me.ready ? t('readyDone') : t('ready');
    btn.disabled = !(room.phase === 'lobby' && me.character && other && other.connected && !conflict);
  } else btn.disabled = true;

  let lobbyMsg = '';
  if (room.phase === 'countdown') lobbyMsg = t('countdown');
  else if (!a || !b) lobbyMsg = t('waitingRival');
  else if (conflict) lobbyMsg = t('conflictChar');
  else if (!me || !me.character) lobbyMsg = t('pickOne');
  else if (me.ready && other && !other.ready) lobbyMsg = t('waitingReady');
  $('lobby-msg').textContent = lobbyMsg;
  updateVoiceUI();
}

function updateCountdown() {
  const el = $('countdown');
  if (currentScreen === 'lobby' && room && room.phase === 'countdown' && lobbyCountdownAt) {
    const left = Math.ceil((lobbyCountdownAt - performance.now()) / 1000);
    el.textContent = String(Math.max(1, Math.min(3, left)));
    el.classList.remove('hidden');
  } else {
    el.classList.add('hidden');
  }
}

let resultsAnim = 0;
function stopResultsAnim() {
  if (resultsAnim) { cancelAnimationFrame(resultsAnim); resultsAnim = 0; }
}

// Animación de celebración del ganador en la pantalla de resultados (hoja "win")
function startResultsAnim(ch) {
  stopResultsAnim();
  const cv = $('results-char');
  if (!cv) return;
  const c = cv.getContext('2d');
  const set = Assets.chars[ch] || {};
  const frames = (set.winFrames && set.winFrames.length) ? set.winFrames : null;
  const still = set.win || set.run || null;
  const seq = [3, 2, 4, 6, 10, 7, 11, 5];
  const t0 = performance.now();
  const draw = (now) => {
    if (currentScreen !== 'game' || $('results').classList.contains('hidden')) { resultsAnim = 0; return; }
    const W = cv.width, H = cv.height;
    c.clearRect(0, 0, W, H);
    // sombra en el suelo
    c.fillStyle = 'rgba(0,0,0,0.28)';
    c.beginPath(); c.ellipse(W / 2, H - 14, 82, 13, 0, 0, Math.PI * 2); c.fill();
    const el = now - t0;
    const pop = el < 340 ? 0.55 + 0.45 * (1 - Math.pow(1 - el / 340, 3)) : 1; // aparece con un rebote
    const bob = Math.abs(Math.sin(now / 150)) * 12;
    const img = frames ? frames[seq[Math.floor(now / 150) % seq.length] % frames.length] : still;
    if (img) {
      let dh = 290 * pop;
      let dw = dh * (img.width / img.height);
      const maxW = W * 0.94;
      if (dw > maxW) { dw = maxW; dh = dw * (img.height / img.width); }
      c.drawImage(img, (W - dw) / 2, H - 14 - dh - bob * pop, dw, dh);
    }
    resultsAnim = requestAnimationFrame(draw);
  };
  resultsAnim = requestAnimationFrame(draw);
}

function showResults(winnerSlot) {
  const w = winnerSlot == null ? 0 : winnerSlot;
  const wName = 'P' + (w + 1);
  $('results-title').textContent = w === mySlot ? t('youWin') : t('winnerIs', { n: wName });
  $('results-sub').textContent = (w === mySlot ? t('youWinSub') : t('youLoseSub')) + ' ' + t('rematchSub');
  const ch = (room && room.players[w] && room.players[w].character) || (w === 0 ? 'dog' : 'unicorn');
  $('results').classList.remove('hidden');
  startResultsAnim(ch);
}

/* ---------- Eventos de juego y anuncios (CrazyGames SDK) ---------- */
let gameplayOn = false;
function setGameplay(on) {
  on = !!on;
  if (on === gameplayOn) return;
  gameplayOn = on;
  if (on) CG.gameplayStart(); else CG.gameplayStop();
}

let adBusy = false;
function showAdOverlay(on) {
  const el = $('ad-overlay');
  if (el) el.classList.toggle('hidden', !on);
}
function endAd() {
  adBusy = false;
  Sound.setAdMuted(false);
  showAdOverlay(false);
}
// Anuncio intersticial: solo entre partidas (pantalla de resultados), nunca a mitad de la carrera
function maybeShowInterstitial() {
  if (!CG.available() || adBusy) return;
  adBusy = true;
  CG.requestAd('midgame', {
    started: () => { Sound.setAdMuted(true); showAdOverlay(true); },
    finished: () => endAd(),
    error: () => endAd(),
  });
}

// Anuncio recompensado (solo en práctica contra el bot, antes de empezar)
// Tras un anuncio no disponible, el botón se oculta 45 segundos y luego se puede reintentar.
let rewardRetryAt = 0;
function updateRewardUI() {
  const b = $('btn-reward');
  if (!b) return;
  const me = room && room.players ? room.players[mySlot ?? 0] : null;
  // Oculto si no hay SDK, si CrazyGames tiene los anuncios desactivados o bloqueados, o tras un fallo de anuncio
  const show = !!(CG.available() && !CG.adsDisabled() && performance.now() >= rewardRetryAt && room && room.practice && room.phase === 'lobby' && mySlot === 0 && me && !me.bonus && !me.ready);
  b.classList.toggle('hidden', !show);
  b.disabled = adBusy;
  const lab = $('reward-label');
  if (lab) lab.textContent = adBusy ? t('rewardWait') : t('rewardBtn');
}

$('btn-reward').addEventListener('click', () => {
  if (!CG.available() || adBusy) return;
  Sound.init(); sfx.tap();
  adBusy = true; updateRewardUI();
  let started = false;
  CG.requestAd('rewarded', {
    started: () => { started = true; Sound.setAdMuted(true); showAdOverlay(true); },
    finished: () => {
      if (started) Sound.setAdMuted(false);
      adBusy = false; showAdOverlay(false);
      send({ type: 'bonus' });
      updateRewardUI();
    },
    error: (e) => {
      if (started) Sound.setAdMuted(false);
      adBusy = false; showAdOverlay(false);
      $('lobby-msg').textContent = t('rewardedNo');
      // El SDK avisa con el código adsDisabled o adblock: CG.adsDisabled() queda activo y el botón no vuelve a salir.
      // Con otros errores (unfilled, other) se oculta un rato para no ofrecer un anuncio que no está disponible.
      if (!CG.adsDisabled()) {
        rewardRetryAt = performance.now() + 45000;
        setTimeout(() => updateRewardUI(), 45500);
      }
      updateRewardUI();
    },
  });
});

/* ---------- Eventos de la carrera y partículas ---------- */
function spawnParts(slot, x, h, n, colors, big = false) {
  if (!race) return;
  const list = race.parts[slot];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2;
    const sp = 60 + Math.random() * (big ? 340 : 200);
    list.push({
      x, h: h + Math.random() * 30,
      vx: Math.cos(a) * sp, vh: Math.sin(a) * sp + 120,
      life: 0.45 + Math.random() * 0.45, max: 0.9,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: (big ? 7 : 4.5) + Math.random() * 4,
      star: Math.random() < 0.35,
    });
  }
  if (list.length > 150) list.splice(0, list.length - 150);
}

function pushToast(slot, item) {
  if (!race || !race.toasts) return;
  const map = STR[lang].launched || {};
  const text = map[item];
  if (text) race.toasts.push({ slot, text, until: performance.now() + 1500 });
}

// Texto cómico de impacto (¡PUM!, ¡POP!, ¡ZAS!…) anclado al mundo
function pushPop(slot, x, h, text, color, life = 750, big = false) {
  if (!race || !race.pops || !text) return;
  const list = race.pops[slot];
  list.push({ x, h, text, color, t0: performance.now(), life, big });
  if (list.length > 12) list.splice(0, list.length - 12);
}

function processEvents(ev) {
  if (!ev || !ev.length || !race) return;
  for (const e of ev) {
    const ps = lastState && lastState.players && lastState.players[e.slot];
    const local = e.slot === mySlot;
    const px = ps ? ps.x : 0;
    const py = ps ? ps.y : 0;
    switch (e.kind) {
      case 'pickup':
        spawnParts(e.slot, px, py + 90, 16, ['#ffe066', '#ffffff', '#ffb703', '#ff8fab']);
        sfx.pickup();
        break;
      case 'djump':
        // doble salto: sonido más agudo y pequeño impulso de aire
        spawnParts(e.slot, px, py, 8, ['#ffffff', '#e0f2fe']);
        if (local) sfx.djump();
        break;
      case 'launch':
        spawnParts(e.slot, px + 40, py + 100, 10, ['#ffffff', '#ffd166', '#ff8fab']);
        sfx.launch(e.extra);
        pushToast(e.slot, e.extra);
        break;
      case 'incoming':
        if (local) sfx.warn();
        break;
      case 'use':
        sfx.use(e.extra);
        if (e.extra === 'shield') spawnParts(e.slot, px, py + 80, 16, ['#93c5fd', '#ffffff', '#3b82f6'], true);
        pushToast(e.slot, e.extra);
        break;
      case 'hit':
        if (e.extra === 'fist') {
          spawnParts(e.slot, px, py + 105, 30, ['#ffe066', '#ffffff', '#ff6b35', '#ff4d4d'], true);
          sfx.punch(local ? 1 : 0.78);
          pushPop(e.slot, px, py + 120, t('pops').fist, '#ffe066', 800, true);
        } else {
          spawnParts(e.slot, px, py + 95, 22, ['#ffe066', '#ffffff', '#ff6b35', '#ffd166'], true);
          sfx.hit(local ? 1 : 0.65);
        }
        break;
      case 'trip':
        spawnParts(e.slot, px, py + 70, 12, ['#cbd5e1', '#ffffff', '#a16207']);
        sfx.trip(local ? 1 : 0.6);
        break;
      case 'slip':
        spawnParts(e.slot, px, py + 70, 20, ['#fde047', '#ffffff', '#facc15'], true);
        sfx.slip(local ? 1 : 0.7);
        pushPop(e.slot, px, py + 110, t('pops').slip, '#fde047');
        break;
      case 'trapped':
        spawnParts(e.slot, px, py + 110, 16, ['#e0f2fe', '#7dd3fc', '#f0abfc', '#fde68a'], true);
        sfx.bubbled(local ? 1 : 0.7);
        break;
      case 'pop':
        spawnParts(e.slot, px, py + 130, 34, ['#e0f2fe', '#7dd3fc', '#f0abfc', '#fde68a', '#ffffff'], true);
        sfx.bubblePop(local ? 1 : 0.75);
        pushPop(e.slot, px, py + 150, t('pops').bubble, '#f0abfc', 800, true);
        break;
      case 'frozen':
        spawnParts(e.slot, px, py + 85, 18, ['#e0f2fe', '#7dd3fc', '#38bdf8'], true);
        sfx.frozen(local ? 1 : 0.55);
        pushPop(e.slot, px, py + 120, t('pops').freeze, '#bae6fd');
        break;
      case 'thaw':
        spawnParts(e.slot, px, py + 90, 30, ['#e0f2fe', '#7dd3fc', '#38bdf8', '#ffffff'], true);
        sfx.thaw(local ? 1 : 0.65);
        break;
      case 'blocked':
        spawnParts(e.slot, px, py + 95, 18, ['#93c5fd', '#ffffff', '#3b82f6'], true);
        sfx.block();
        pushPop(e.slot, px, py + 130, t('pops').block, '#bfdbfe');
        break;
      case 'pit':
        sfx.pit(local ? 1 : 0.5);
        break;
      case 'fallwarn':
        sfx.whistle(local ? 1 : 0.35);
        break;
      case 'roll':
        sfx.roll(local ? 0.8 : 0.35);
        break;
      case 'gusthit':
        // Mini tornado del cielo: empuja al jugador con una ráfaga de aire
        spawnParts(e.slot, px, py + 60, 16, ['#ffffff', '#bae6fd', '#e0e7ff'], true);
        sfx.gust(local ? 1 : 0.7);
        break;
      case 'turbo':
        // Turbo de alcance: chispas y ráfaga de aire
        spawnParts(e.slot, px, py + 80, 26, ['#fde047', '#ffffff', '#fb923c', '#38bdf8'], true);
        sfx.gust(local ? 1 : 0.6);
        break;
      case 'win':
        // Se corta la música de carrera y suena la fanfarria de victoria
        Music.stop(0.22);
        Music.victory();
        break;
    }
  }
}

/* ---------- Entrada: teclado y mando ---------- */
const JUMP_KEYS = new Set(['KeyW', 'ArrowUp', 'Space']);
const SLIDE_KEYS = new Set(['KeyS', 'ArrowDown']);
const USE_KEYS = { KeyQ: 0, KeyE: 1, KeyR: 2, Digit1: 0, Digit2: 1, Digit3: 2 };

function canControl() {
  return currentScreen === 'game' && room && room.phase === 'race' && mySlot !== null && lastState && lastState.players[mySlot] && !lastState.players[mySlot].finished;
}

let slideKeyHeld = false;
window.addEventListener('keyup', (e) => {
  if (!SLIDE_KEYS.has(e.code) || !slideKeyHeld) return;
  slideKeyHeld = false;
  if (room && room.phase === 'race') send({ type: 'slideEnd' });
});

window.addEventListener('keydown', (e) => {
  const tag = (document.activeElement && document.activeElement.tagName) || '';
  if (tag === 'INPUT') {
    if (e.code === 'Enter' && currentScreen === 'home') {
      if ($('code-input').value.trim()) $('btn-join').click(); else $('btn-create').click();
    }
    return;
  }
  if (!canControl()) return;
  if (JUMP_KEYS.has(e.code)) {
    e.preventDefault();
    if (!e.repeat) { send({ type: 'jump' }); sfx.jump(); }
  } else if (SLIDE_KEYS.has(e.code)) {
    e.preventDefault();
    if (!e.repeat) { slideKeyHeld = true; send({ type: 'slide' }); sfx.slide(); }
  } else if (e.code in USE_KEYS) {
    e.preventDefault();
    if (!e.repeat) send({ type: 'use', slot: USE_KEYS[e.code] });
  }
});

const padPrev = {};
function pollGamepad() {
  if (!canControl() || typeof navigator.getGamepads !== 'function') return;
  let pad = null;
  for (const p of navigator.getGamepads()) { if (p && p.connected) { pad = p; break; } }
  if (!pad) return;
  const edge = (id, fn) => {
    const now = !!(pad.buttons[id] && pad.buttons[id].pressed);
    if (now && !padPrev[id]) fn();
    padPrev[id] = now;
  };
  edge(0, () => { send({ type: 'jump' }); sfx.jump(); });
  const slideNow = !!(pad.buttons[1] && pad.buttons[1].pressed);
  if (slideNow && !padPrev[1]) { send({ type: 'slide' }); sfx.slide(); }
  if (!slideNow && padPrev[1]) send({ type: 'slideEnd' });
  padPrev[1] = slideNow;
  edge(2, () => send({ type: 'use', slot: 0 }));
  edge(3, () => send({ type: 'use', slot: 1 }));
  edge(5, () => send({ type: 'use', slot: 2 }));
}

/* ---------- Turbo de alcance (mismo valor que el servidor: 50 px = 1 m) ---------- */
const TURBO_GAP = 750; // 15 metros
let turboHideUntil = 0;

function updateTurboUI() {
  const b = $('btn-turbo');
  if (!b) return;
  const players = lastState && lastState.players;
  const me = players && mySlot != null ? players[mySlot] : null;
  const foe = players && mySlot != null ? players[1 - mySlot] : null;
  // El turbo solo se puede usar una vez por carrera: si ya se usó, el botón no vuelve a aparecer
  const show = !!(currentScreen === 'game' && room && room.phase === 'race' && me && foe
    && !me.finished && !foe.finished && !me.turboUsed && (foe.x - me.x) >= TURBO_GAP
    && performance.now() >= turboHideUntil);
  b.classList.toggle('hidden', !show);
  b.textContent = t('turbo');
}

function bindTurbo() {
  const b = $('btn-turbo');
  if (!b) return;
  b.addEventListener('click', () => {
    Sound.init();
    if (!room || room.phase !== 'race') return;
    turboHideUntil = performance.now() + 1500;
    b.classList.add('hidden');
    send({ type: 'turbo' });
  });
}

/* ---------- Entrada táctil: botones en pantalla para celular ---------- */
const TOUCH_UI = typeof matchMedia === 'function' && (matchMedia('(any-pointer: coarse)').matches || matchMedia('(max-width: 700px)').matches);
const TOUCH_ITEMS = { fist: '👊', bubble: '🫧', shield: '🛡️', banana: '🍌', freeze: '❄️' };
let slideTouchHeld = false;
let touchItemsKey = '';

function touchUI() {
  const wrap = $('touch-controls');
  if (!wrap) return;
  const show = canControl();
  wrap.classList.toggle('hidden', !show);
  if (!show) {
    if (slideTouchHeld) { slideTouchHeld = false; if (room && room.phase === 'race') send({ type: 'slideEnd' }); }
    touchItemsKey = '';
    return;
  }
  const ps = lastState.players[mySlot];
  if (!ps || !ps.items) return;
  const key = ps.items.map((it) => it || '').join(',');
  if (key === touchItemsKey) return;
  touchItemsKey = key;
  wrap.querySelectorAll('.touch-item').forEach((b, i) => {
    const it = ps.items[i];
    b.textContent = it ? (TOUCH_ITEMS[it] || '❔') : '·';
    b.classList.toggle('empty', !it);
  });
}

function bindTouchControls() {
  const wrap = $('touch-controls');
  if (!wrap) return;
  const jump = $('touch-jump'), slide = $('touch-slide');
  jump.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (!canControl()) return;
    send({ type: 'jump' }); sfx.jump();
  });
  slide.addEventListener('pointerdown', (e) => {
    e.preventDefault();
    if (!canControl()) return;
    slideTouchHeld = true;
    send({ type: 'slide' }); sfx.slide();
    try { slide.setPointerCapture(e.pointerId); } catch (_) { /* sin captura */ }
  });
  const endSlide = () => {
    if (!slideTouchHeld) return;
    slideTouchHeld = false;
    if (room && room.phase === 'race') send({ type: 'slideEnd' });
  };
  slide.addEventListener('pointerup', endSlide);
  slide.addEventListener('pointercancel', endSlide);
  wrap.querySelectorAll('.touch-item').forEach((b) => {
    b.addEventListener('pointerdown', (e) => {
      e.preventDefault();
      if (!canControl()) return;
      send({ type: 'use', slot: Number(b.dataset.slot) });
    });
  });
  wrap.addEventListener('contextmenu', (e) => e.preventDefault());
}

/* ---------- Utilidades de dibujo ---------- */
function roundRect(ctx, x, y, w, h, r) {
  r = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

function drawStar(ctx, cx, cy, r, color, rot = 0) {
  ctx.save();
  ctx.translate(cx, cy); ctx.rotate(rot);
  ctx.fillStyle = color;
  ctx.beginPath();
  for (let i = 0; i < 10; i++) {
    const rr = i % 2 ? r * 0.45 : r;
    const a = -Math.PI / 2 + i * Math.PI / 5;
    if (i) ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); else ctx.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  ctx.closePath(); ctx.fill();
  ctx.restore();
}

function drawSneaker(ctx, cx, cy, s, color) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round';
  ctx.lineWidth = s * 0.13; ctx.strokeStyle = '#161616';
  // suela
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(-s * 1.0, s * 0.62); ctx.lineTo(s * 1.12, s * 0.62);
  ctx.quadraticCurveTo(s * 1.32, s * 0.62, s * 1.26, s * 0.34);
  ctx.lineTo(s * 0.95, s * 0.26); ctx.lineTo(-s * 1.0, s * 0.34);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // cuerpo
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(-s * 0.96, s * 0.32); ctx.lineTo(-s * 0.92, -s * 0.46);
  ctx.quadraticCurveTo(-s * 0.42, -s * 1.02, s * 0.2, -s * 0.36);
  ctx.quadraticCurveTo(s * 0.8, -s * 0.05, s * 1.0, s * 0.28);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // puntera blanca
  ctx.fillStyle = '#ffffff';
  ctx.beginPath();
  ctx.moveTo(s * 0.55, s * 0.27); ctx.quadraticCurveTo(s * 0.86, -s * 0.03, s * 1.0, s * 0.28);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  // cordones
  ctx.strokeStyle = '#ffffff'; ctx.lineWidth = s * 0.1;
  for (let i = 0; i < 3; i++) {
    ctx.beginPath();
    ctx.moveTo(-s * 0.48 + i * s * 0.3, -s * 0.46 + i * s * 0.06);
    ctx.lineTo(-s * 0.32 + i * s * 0.3, -s * 0.26 + i * s * 0.06);
    ctx.stroke();
  }
  ctx.restore();
}

function drawItemIcon(ctx, item, cx, cy, s) {
  ctx.save();
  ctx.translate(cx, cy);
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';
  const u = s / 20;
  ctx.lineWidth = 2 * u;
  ctx.strokeStyle = '#1e293b';
  if (item === 'fist') {
    // Guante de boxeo rojo
    ctx.fillStyle = '#ef4444'; ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 2.2 * u;
    ctx.beginPath(); ctx.ellipse(-1 * u, -4 * u, 12 * u, 11 * u, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(8 * u, 3 * u, 6.5 * u, 5 * u, 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 2 * u;
    roundRect(ctx, -8 * u, 8 * u, 16 * u, 9 * u, 3 * u); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#fca5a5';
    ctx.beginPath(); ctx.ellipse(-5 * u, -8 * u, 4 * u, 2.4 * u, -0.3, 0, Math.PI * 2); ctx.fill();
  } else if (item === 'bubble') {
    // Burbuja de jabón transparente con reflejos de colores
    const bg = ctx.createRadialGradient(-5 * u, -6 * u, 2 * u, 0, 0, 15 * u);
    bg.addColorStop(0, 'rgba(255,255,255,0.95)'); bg.addColorStop(0.35, 'rgba(186,230,253,0.62)'); bg.addColorStop(1, 'rgba(125,211,252,0.28)');
    ctx.fillStyle = bg; ctx.strokeStyle = 'rgba(56,189,248,0.95)'; ctx.lineWidth = 2.2 * u;
    ctx.beginPath(); ctx.arc(0, 0, 15 * u, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = 'rgba(244,114,182,0.9)'; ctx.lineWidth = 2 * u;
    ctx.beginPath(); ctx.arc(0, 0, 12.5 * u, -0.4, 0.7); ctx.stroke();
    ctx.strokeStyle = 'rgba(250,204,21,0.95)';
    ctx.beginPath(); ctx.arc(0, 0, 12.5 * u, 1.3, 2.1); ctx.stroke();
    ctx.fillStyle = 'rgba(255,255,255,0.95)';
    ctx.beginPath(); ctx.ellipse(-6 * u, -7 * u, 4 * u, 2.6 * u, -0.6, 0, Math.PI * 2); ctx.fill();
  } else if (item === 'freeze') {
    ctx.strokeStyle = '#7dd3fc'; ctx.lineWidth = 3 * u;
    for (let i = 0; i < 6; i++) {
      const a = i * Math.PI / 3;
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * 17 * u, Math.sin(a) * 17 * u); ctx.stroke();
      const bx = Math.cos(a) * 10 * u, by = Math.sin(a) * 10 * u;
      for (const sg of [-1, 1]) {
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + Math.cos(a + sg * 0.95) * 6 * u, by + Math.sin(a + sg * 0.95) * 6 * u);
        ctx.stroke();
      }
    }
    ctx.fillStyle = '#e0f2fe';
    ctx.beginPath(); ctx.arc(0, 0, 3.6 * u, 0, Math.PI * 2); ctx.fill();
  } else if (item === 'shield') {
    ctx.fillStyle = '#3b82f6'; ctx.strokeStyle = '#1e3a8a';
    ctx.beginPath(); ctx.moveTo(0, -17 * u); ctx.lineTo(15 * u, -11 * u);
    ctx.quadraticCurveTo(15 * u, 9 * u, 0, 18 * u);
    ctx.quadraticCurveTo(-15 * u, 9 * u, -15 * u, -11 * u);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#93c5fd';
    ctx.beginPath(); ctx.moveTo(0, -11 * u); ctx.lineTo(9 * u, -7 * u);
    ctx.quadraticCurveTo(9 * u, 5 * u, 0, 11 * u);
    ctx.quadraticCurveTo(-9 * u, 5 * u, -9 * u, -7 * u);
    ctx.closePath(); ctx.fill();
  } else if (item === 'banana') {
    // Banana curva con puntas oscuras
    ctx.save(); ctx.rotate(-0.5);
    ctx.fillStyle = '#fde047'; ctx.strokeStyle = '#a16207'; ctx.lineWidth = 2.2 * u;
    ctx.beginPath();
    ctx.moveTo(-13 * u, 4 * u);
    ctx.quadraticCurveTo(-4 * u, -17 * u, 13 * u, -10 * u);
    ctx.quadraticCurveTo(2 * u, -8 * u, -4 * u, 8 * u);
    ctx.quadraticCurveTo(-8 * u, 13 * u, -13 * u, 10 * u);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#7c4a03';
    ctx.beginPath(); ctx.arc(-13 * u, 7 * u, 2.4 * u, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.arc(13.5 * u, -10 * u, 2 * u, 0, Math.PI * 2); ctx.fill();
    ctx.restore();
  } else {
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.arc(0, 0, 6 * u, 0, Math.PI * 2); ctx.fill();
  }
  ctx.restore();
}

/* ---------- Canvas ---------- */
const canvas = $('game-canvas');
const ctx = canvas.getContext('2d');
let cssW = 0, cssH = 0, dpr = 1;

function resizeCanvas() {
  dpr = Math.min(2, window.devicePixelRatio || 1);
  cssW = window.innerWidth; cssH = window.innerHeight;
  canvas.width = Math.round(cssW * dpr);
  canvas.height = Math.round(cssH * dpr);
}
window.addEventListener('resize', () => { if (currentScreen === 'game') resizeCanvas(); });

const COLORS = { 0: '#ef4444', 1: '#3b82f6' };
const CH_COLOR = { dog: '#ef4444', unicorn: '#3b82f6', cat: '#f59e0b', drilo: '#22c55e' };
const CH_EMOJI = { dog: '🐶', unicorn: '🦄', cat: '🐱', drilo: '🐊' };
const SHOE_COLOR = { 0: '#ef4444', 1: '#3b82f6' };
const HAZARD_LABEL = { fist: 'fist', bubble: 'bubble', freeze: 'freeze', banana: 'banana', rock: 'rock' };

/* ---------- Dibujo de una mitad (cámara propia) ---------- */
function renderHalf(slot, y0, W, halfH, now, dt) {
  // Clip de la mitad
  ctx.save();
  ctx.beginPath(); ctx.rect(0, y0, W, halfH); ctx.clip();

  const ps = (lastState && lastState.players && lastState.players[slot]) || null;
  const pInfo = (room && room.players && room.players[slot]) || null;
  const ch = (pInfo && pInfo.character) || (slot === 0 ? 'dog' : 'unicorn');
  const col = COLORS[slot];
  const local = slot === mySlot;

  // Fondo base
  if (!ps || !race || !race.track) {
    const g = ctx.createLinearGradient(0, y0, 0, y0 + halfH);
    g.addColorStop(0, '#3fa9f5'); g.addColorStop(1, '#1d6fa5');
    ctx.fillStyle = g; ctx.fillRect(0, y0, W, halfH);
    ctx.fillStyle = '#fff'; ctx.font = '700 ' + Math.round(22 * Math.min(1, halfH / 300)) + 'px Segoe UI, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(t('waitingRivalShort'), W / 2, y0 + halfH / 2);
    ctx.restore();
    return;
  }

  const track = race.track.tracks[slot];
  const dyn = lastState.dyn[slot];
  const d = race.disp[slot];

  // Suavizado de posición
  const snap = Math.abs(ps.x - d.x) > 420;
  const lerp = snap ? 1 : Math.min(1, dt * 32);
  d.x += (ps.x - d.x) * lerp;
  d.y += (ps.y - d.y) * lerp;

  // px de pantalla por px de mundo: en pantallas anchas y bajas (computadora) se aleja
  // la cámara para que el personaje no se vea gigante; en celular queda igual.
  const k = Math.min(W / 1150, halfH / 560);
  const worldW = W / k;
  const camX = d.x - worldW * 0.30;
  const groundY = y0 + halfH * 0.78 + Math.min(80, Math.max(0, d.y) * 0.5);
  const bottom = y0 + halfH;
  const sx = (wx) => (wx - camX) * k;
  const sy = (h) => groundY - h * k;

  // Fondo con parallax (según el mundo: selva, hielo o ciudad)
  const world = race.world || 'jungle';
  const iceWorld = world === 'ice';
  const skyWorld = world === 'sky';
  const bgImg = (Assets.bgs && Assets.bgs[world]) || Assets.bg;
  if (bgImg) {
    const tileH = halfH * 1.06;
    const tileW = tileH * (bgImg.width / bgImg.height);
    let ox = -(((camX * 0.25 * k) % tileW) + tileW) % tileW;
    ctx.save();
    ctx.beginPath(); ctx.rect(0, y0, W, halfH); ctx.clip();
    ctx.globalAlpha = 0.96;
    for (let x = ox; x < W + 2; x += tileW) ctx.drawImage(bgImg, x, y0 - halfH * 0.03, tileW, tileH);
    ctx.restore();
    // velo suave para separar el escenario del fondo
    const vg = ctx.createLinearGradient(0, groundY - halfH * 0.5, 0, groundY);
    const veil = iceWorld ? 'rgba(18,58,102,' : world === 'city' ? 'rgba(40,30,10,' : skyWorld ? 'rgba(30,64,175,' : 'rgba(4,28,20,';
    vg.addColorStop(0, veil + '0)'); vg.addColorStop(1, veil + (iceWorld ? '0.18)' : '0.28)'));
    ctx.fillStyle = vg; ctx.fillRect(0, y0, W, halfH);
    // Nieve cayendo en el mundo de hielo
    if (iceWorld) {
      ctx.save();
      ctx.beginPath(); ctx.rect(0, y0, W, halfH); ctx.clip();
      ctx.fillStyle = '#ffffff';
      for (let i = 0; i < 46; i++) {
        const sp = 14 + (i % 5) * 9;
        const fx = ((i * 197.3 + (now / 1000) * sp * 1.6 - camX * 0.08) % (W + 40) + (W + 40)) % (W + 40) - 20;
        const fy = y0 + ((i * 123.7 + (now / 1000) * sp * 2.2) % (halfH * 0.92));
        ctx.globalAlpha = 0.45 + 0.4 * Math.sin(now / 500 + i * 1.3);
        ctx.beginPath(); ctx.arc(fx, fy, (1.3 + (i % 3) * 0.7) * Math.max(0.8, k), 0, Math.PI * 2); ctx.fill();
      }
      ctx.restore();
    }
    // Mundo cielo: nubes a la deriva, globos, islas flotantes, arcoíris y destellos
    if (skyWorld && typeof SkyArt !== 'undefined') SkyArt.background(ctx, { W, y0, halfH, groundY, camX, k, now });
  } else {
    const g = ctx.createLinearGradient(0, y0, 0, y0 + halfH);
    if (iceWorld) { g.addColorStop(0, '#6cc4f5'); g.addColorStop(0.6, '#bfe6fb'); g.addColorStop(1, '#7fa8d6'); }
    else if (skyWorld) { g.addColorStop(0, '#3b82f6'); g.addColorStop(0.6, '#93c5fd'); g.addColorStop(1, '#e0f2fe'); }
    else if (world === 'city') { g.addColorStop(0, '#56b6f7'); g.addColorStop(0.6, '#cfe8f7'); g.addColorStop(1, '#8fbf7a'); }
    else { g.addColorStop(0, '#4fb3f7'); g.addColorStop(0.6, '#9be3c0'); g.addColorStop(1, '#2e7d4f'); }
    ctx.fillStyle = g; ctx.fillRect(0, y0, W, halfH);
  }

  /* ----- Suelo ----- */
  const groundH = bottom - groundY;
  // tierra (en el mundo de hielo: roca congelada azul oscuro bajo la nieve)
  const dg = ctx.createLinearGradient(0, groundY, 0, bottom);
  if (iceWorld) { dg.addColorStop(0, '#6b7fa8'); dg.addColorStop(0.35, '#465678'); dg.addColorStop(1, '#27314d'); }
  else if (skyWorld) { dg.addColorStop(0, '#dbeafe'); dg.addColorStop(0.4, '#bfdbfe'); dg.addColorStop(1, '#93c5fd'); }
  else { dg.addColorStop(0, '#8a5a2b'); dg.addColorStop(0.35, '#71461f'); dg.addColorStop(1, '#4a2c12'); }
  ctx.fillStyle = dg; ctx.fillRect(0, groundY, W, groundH + 2);
  // textura de la tierra
  ctx.fillStyle = iceWorld ? 'rgba(255,255,255,0.10)' : skyWorld ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.12)';
  const firstTile = Math.floor(camX / 90) - 1;
  for (let i = 0; i < Math.ceil(worldW / 90) + 3; i++) {
    const wx = (firstTile + i) * 90;
    const rnd = Math.abs(Math.sin(wx * 12.9898) * 43758.5453) % 1;
    const px = sx(wx + rnd * 50);
    const py = groundY + 26 + rnd * Math.max(10, groundH - 50);
    ctx.beginPath(); ctx.ellipse(px, py, 14 * k, 8 * k, rnd, 0, Math.PI * 2); ctx.fill();
  }
  // capa superior: nieve (mundo de hielo) o césped (selva y ciudad), misma altura y forma
  ctx.fillStyle = iceWorld ? '#bfe0f7' : skyWorld ? '#e0f2fe' : '#3f9e3b';
  ctx.fillRect(0, groundY - 5 * k, W, 20 * k);
  ctx.fillStyle = (iceWorld || skyWorld) ? '#ffffff' : '#63c74d';
  ctx.beginPath();
  const step = 26;
  for (let i = 0; i < Math.ceil(worldW / step) + 3; i++) {
    const wx = (Math.floor(camX / step) + i) * step;
    const px = sx(wx);
    ctx.moveTo(px, groundY - 4 * k);
    ctx.quadraticCurveTo(px + step * k * 0.5, groundY - 15 * k, px + step * k, groundY - 4 * k);
  }
  ctx.fill();
  if (skyWorld && typeof SkyArt !== 'undefined') {
    // Nube esponjosa en el borde de la isla, copos, destellos y aterrizaje con copitos
    SkyArt.ground(ctx, { W, groundY, bottom, camX, k, now });
    SkyArt.land(race, slot, ps);
  }
  if (iceWorld) {
    // borde azulado de la nieve y destellos de escarcha
    ctx.strokeStyle = 'rgba(96,165,250,0.55)'; ctx.lineWidth = 2.5 * k;
    ctx.beginPath();
    for (let i = 0; i < Math.ceil(worldW / step) + 3; i++) {
      const wx = (Math.floor(camX / step) + i) * step;
      const px = sx(wx);
      ctx.moveTo(px, groundY + 6 * k);
      ctx.quadraticCurveTo(px + step * k * 0.5, groundY + 12 * k, px + step * k, groundY + 6 * k);
    }
    ctx.stroke();
  } else if (!skyWorld) {
    // flores y matitas decorativas (selva y ciudad)
    for (let i = 0; i < Math.ceil(worldW / 180) + 3; i++) {
      const wx = (Math.floor(camX / 180) + i) * 180;
      const rnd = Math.abs(Math.sin(wx * 7.13) * 9173.17) % 1;
      if (rnd > 0.55) {
        const px = sx(wx + rnd * 90);
        ctx.fillStyle = rnd > 0.78 ? '#ff8fab' : '#ffe066';
        ctx.beginPath(); ctx.arc(px, groundY - 12 * k, 4.5 * k, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.beginPath(); ctx.arc(px, groundY - 12 * k, 1.8 * k, 0, Math.PI * 2); ctx.fill();
      }
    }
  }
  if (iceWorld) {
    for (let i = 0; i < Math.ceil(worldW / 150) + 3; i++) {
      const wx = (Math.floor(camX / 150) + i) * 150;
      const rnd = Math.abs(Math.sin(wx * 5.71 + 1.3) * 4373.17) % 1;
      if (rnd > 0.5) {
        const px = sx(wx + rnd * 80);
        const tw = 0.5 + 0.5 * Math.sin(now / 350 + wx);
        ctx.save(); ctx.globalAlpha = 0.5 + 0.4 * tw;
        drawStar(ctx, px, groundY - (8 + rnd * 6) * k, (4 + rnd * 2.5) * k, '#ffffff', now / 900 + wx);
        ctx.restore();
      }
    }
  }

  // Pozos
  for (const g of track.pits) {
    const px1 = sx(g.x), px2 = sx(g.x2);
    if (px2 < -20 || px1 > W + 20) continue;
    const pg = ctx.createLinearGradient(0, groundY, 0, bottom);
    if (skyWorld) { pg.addColorStop(0, '#38bdf8'); pg.addColorStop(0.55, '#bae6fd'); pg.addColorStop(1, '#f0f9ff'); }
    else { pg.addColorStop(0, '#2b1a12'); pg.addColorStop(1, '#0b0604'); }
    ctx.fillStyle = pg;
    ctx.fillRect(px1, groundY - 4 * k, px2 - px1, groundH + 6);
    if (skyWorld && typeof SkyArt !== 'undefined') {
      // hueco entre islas flotantes: se ve el cielo y nubes abajo
      SkyArt.cloud(ctx, px1 + 8 * k, bottom - 12 * k, 14 * k, 'rgba(255,255,255,0.95)');
      SkyArt.cloud(ctx, px2 - 8 * k, bottom - 12 * k, 14 * k, 'rgba(255,255,255,0.95)');
      SkyArt.cloud(ctx, (px1 + px2) / 2, bottom - 4 * k, 20 * k, 'rgba(255,255,255,0.9)');
    }
    // bordes del barranco
    ctx.strokeStyle = 'rgba(255,255,255,0.14)'; ctx.lineWidth = 3 * k;
    ctx.beginPath(); ctx.moveTo(px1 + 4 * k, groundY); ctx.lineTo(px1 + 10 * k, bottom); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px2 - 4 * k, groundY); ctx.lineTo(px2 - 10 * k, bottom); ctx.stroke();
    // lianas colgando (solo en la selva)
    if (!skyWorld) {
    ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = 4 * k;
    ctx.beginPath(); ctx.moveTo(px1 + 12 * k, groundY); ctx.quadraticCurveTo(px1 + 4 * k, groundY + 40 * k, px1 + 16 * k, groundY + 70 * k); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(px2 - 12 * k, groundY); ctx.quadraticCurveTo(px2 - 4 * k, groundY + 40 * k, px2 - 16 * k, groundY + 70 * k); ctx.stroke();
    }
  }

  // Barro resbaladizo (zona lenta)
  for (const m of track.mud) {
    const px1 = sx(m.x), px2 = sx(m.x2);
    if (px2 < -20 || px1 > W + 20) continue;
    ctx.fillStyle = '#6b4423';
    ctx.beginPath(); ctx.ellipse((px1 + px2) / 2, groundY + 2 * k, (px2 - px1) / 2, 11 * k, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#4a2c12'; ctx.lineWidth = 3 * k; ctx.stroke();
    ctx.fillStyle = 'rgba(210,170,120,0.75)';
    for (let i = 0; i < 4; i++) {
      const bx = px1 + (px2 - px1) * (0.15 + i * 0.22), br = (4 + 2 * Math.sin(now / 240 + i)) * k;
      ctx.beginPath(); ctx.arc(bx, groundY - 4 * k, Math.max(1, br), 0, Math.PI * 2); ctx.fill();
    }
  }

  // Fuegos artificiales en el cielo cuando alguien ya ganó en este mundo
  if (skyWorld && ps && ps.finished && typeof SkyArt !== 'undefined') {
    SkyArt.fireworks(ctx, { W, y0, halfH, now, groundY, k, raceLen: race.length });
  }

  /* ----- Meta: el zapato ----- */
  {
    const gx = sx(race.length - 20);
    if (gx > -260 * k && gx < W + 320 * k) {
      ctx.save();
      // rayos de luz
      const glow = ctx.createRadialGradient(gx, groundY - 130 * k, 0, gx, groundY - 130 * k, 190 * k);
      glow.addColorStop(0, 'rgba(255,240,160,0.75)'); glow.addColorStop(1, 'rgba(255,240,160,0)');
      ctx.fillStyle = glow;
      ctx.beginPath(); ctx.arc(gx, groundY - 130 * k, 190 * k, 0, Math.PI * 2); ctx.fill();
      for (let i = 0; i < 9; i++) {
        const a = now / 1300 + i * (Math.PI * 2 / 9);
        ctx.fillStyle = 'rgba(255,240,150,0.26)';
        ctx.beginPath();
        ctx.moveTo(gx + Math.cos(a) * 24 * k, groundY - 130 * k + Math.sin(a) * 24 * k);
        ctx.lineTo(gx + Math.cos(a + 0.16) * 175 * k, groundY - 130 * k + Math.sin(a + 0.16) * 175 * k);
        ctx.lineTo(gx + Math.cos(a - 0.16) * 175 * k, groundY - 130 * k + Math.sin(a - 0.16) * 175 * k);
        ctx.closePath(); ctx.fill();
      }
      // Mundo cielo: arcoíris, nubes doradas y estrellas alrededor del pedestal
      if (skyWorld && typeof SkyArt !== 'undefined') SkyArt.goal(ctx, { gx, groundY, k, now });
      // pedestal
      ctx.fillStyle = '#c98a3a'; ctx.strokeStyle = '#6b4212'; ctx.lineWidth = 4 * k; ctx.lineJoin = 'round';
      roundRect(ctx, gx - 115 * k, groundY - 26 * k, 230 * k, 30 * k, 10 * k); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#e8b25a';
      roundRect(ctx, gx - 115 * k, groundY - 32 * k, 230 * k, 14 * k, 7 * k); ctx.fill(); ctx.stroke();
      // zapato flotando
      const bob = Math.sin(now / 320) * 9 * k;
      drawSneaker(ctx, gx, groundY - 132 * k + bob, 46 * k, SHOE_COLOR[slot]);
      // astilla de brillo
      drawStar(ctx, gx + 78 * k, groundY - 178 * k + bob, 13 * k, '#fff7c2', now / 600);
      drawStar(ctx, gx - 82 * k, groundY - 96 * k - bob, 9 * k, '#fff7c2', -now / 500);
      // bandera
      const fx = gx + 118 * k, fy = groundY - 30 * k;
      ctx.strokeStyle = '#e5e7eb'; ctx.lineWidth = 7 * k;
      ctx.beginPath(); ctx.moveTo(fx, fy); ctx.lineTo(fx, fy - 190 * k); ctx.stroke();
      ctx.fillStyle = col; ctx.strokeStyle = '#1f2937'; ctx.lineWidth = 3.5 * k;
      ctx.beginPath();
      const wave = Math.sin(now / 200) * 8 * k;
      ctx.moveTo(fx, fy - 190 * k);
      ctx.quadraticCurveTo(fx + 46 * k, fy - 196 * k + wave, fx + 88 * k, fy - 178 * k - wave);
      ctx.lineTo(fx + 88 * k, fy - 128 * k - wave);
      ctx.quadraticCurveTo(fx + 46 * k, fy - 146 * k + wave, fx, fy - 136 * k);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.restore();
    }
  }

  /* ----- Cajas misteriosas ----- */
  for (const b of track.boxes) {
    if (dyn.boxesTaken.includes(b.id)) continue;
    const bx = sx(b.x);
    if (bx < -80 || bx > W + 80) continue;
    const by = sy(b.by + Math.sin(now / 300 + b.id * 1.7) * 7);
    const s = 35 * k;
    const gg = ctx.createRadialGradient(bx, by, 0, bx, by, s * 1.7);
    gg.addColorStop(0, 'rgba(255,225,100,0.55)'); gg.addColorStop(1, 'rgba(255,225,100,0)');
    ctx.fillStyle = gg; ctx.beginPath(); ctx.arc(bx, by, s * 1.7, 0, Math.PI * 2); ctx.fill();
    const w = s * 1.3, h = s * 1.3;
    ctx.lineJoin = 'round';
    ctx.fillStyle = '#b06a1f'; ctx.strokeStyle = '#5b3410'; ctx.lineWidth = 3.5 * k;
    roundRect(ctx, bx - w / 2, by - h / 2, w, h, s * 0.22); ctx.fill(); ctx.stroke();
    ctx.fillStyle = '#e8a13c';
    roundRect(ctx, bx - w / 2 + s * 0.15, by - h / 2 + s * 0.15, w - s * 0.3, h - s * 0.3, s * 0.14); ctx.fill();
    ctx.fillStyle = '#8a4e16';
    for (const sgn of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
      ctx.beginPath(); ctx.arc(bx + sgn[0] * (w / 2 - s * 0.18), by + sgn[1] * (h / 2 - s * 0.18), s * 0.11, 0, Math.PI * 2); ctx.fill();
    }
    ctx.fillStyle = '#fff7d6'; ctx.strokeStyle = '#7a3f0d'; ctx.lineWidth = 3 * k;
    ctx.font = '900 ' + Math.round(s * 1.05) + 'px Segoe UI, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.strokeText('?', bx, by + s * 0.05); ctx.fillText('?', bx, by + s * 0.05);
  }

  /* ----- Obstáculos ----- */
  ctx.lineJoin = 'round';
  for (const o of track.obstacles) {
    if (dyn.broken.includes(o.id)) continue;
    const cx1 = sx(o.x), cx2 = sx(o.x2);
    if (cx2 < -120 || cx1 > W + 120) continue;
    const cx = (cx1 + cx2) / 2;
    if (o.kind === 'rock') {
      ctx.save(); ctx.translate(cx, groundY); ctx.scale(k, k);
      ctx.fillStyle = '#8d99ae'; ctx.strokeStyle = '#2b2d42'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.moveTo(-36, 0); ctx.quadraticCurveTo(-42, -38, -14, -60);
      ctx.quadraticCurveTo(8, -72, 26, -54); ctx.quadraticCurveTo(42, -36, 36, 0); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#4caf50';
      ctx.beginPath(); ctx.ellipse(-8, -58, 22, 8, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#aab4c4';
      ctx.beginPath(); ctx.ellipse(-12, -28, 10, 14, 0.4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (o.kind === 'log') {
      ctx.save(); ctx.translate(cx, groundY); ctx.scale(k, k);
      ctx.fillStyle = '#a0522d'; ctx.strokeStyle = '#4a2410'; ctx.lineWidth = 4;
      roundRect(ctx, -36, -58, 72, 58, 16); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#d2a679';
      ctx.beginPath(); ctx.ellipse(30, -29, 10, 26, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.strokeStyle = '#8a5a2b'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.ellipse(30, -29, 5, 14, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = '#6b4212'; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.moveTo(-20, -46); ctx.lineTo(8, -46); ctx.moveTo(-16, -32); ctx.lineTo(14, -32); ctx.stroke();
      // brote
      ctx.fillStyle = '#4caf50'; ctx.strokeStyle = '#1b5e20';
      ctx.beginPath(); ctx.ellipse(-14, -64, 14, 7, -0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.restore();
    } else if (o.kind === 'plant') {
      ctx.save(); ctx.translate(cx, groundY); ctx.scale(k, k);
      const open = 0.32 + 0.3 * Math.sin(now / 150 + o.variant);
      ctx.fillStyle = '#2e7d32'; ctx.strokeStyle = '#14421a'; ctx.lineWidth = 4;
      ctx.beginPath(); ctx.ellipse(0, -8, 30, 12, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#43a047';
      ctx.beginPath(); ctx.rect(-12, -44, 24, 38); ctx.fill(); ctx.stroke();
      // mandíbula inferior
      ctx.fillStyle = '#66bb6a';
      ctx.beginPath(); ctx.ellipse(0, -44, 30, 14, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      // mandíbula superior (se abre)
      ctx.save(); ctx.translate(-30, -44); ctx.rotate(-open); ctx.translate(30, 44);
      ctx.fillStyle = '#43a047';
      ctx.beginPath(); ctx.ellipse(0, -56, 32, 20, 0, Math.PI, Math.PI * 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      // dientes
      ctx.fillStyle = '#fff';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.moveTo(i * 10 - 5, -56); ctx.lineTo(i * 10, -44); ctx.lineTo(i * 10 + 5, -56); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
      ctx.fillStyle = '#fff';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.moveTo(i * 10 - 5, -48); ctx.lineTo(i * 10, -58); ctx.lineTo(i * 10 + 5, -48); ctx.closePath(); ctx.fill();
      }
      ctx.restore();
    } else if (o.kind === 'stormcloud' || o.kind === 'cloudfall' || o.kind === 'balloon') {
      // Obstáculos propios del mundo cielo
      if (skyWorld && typeof SkyArt !== 'undefined') SkyArt.obstacle(ctx, o, { ctx, now, k, groundY, dyn, camX });
    } else if (o.kind === 'branch' || o.kind === 'bar') {
      ctx.save(); ctx.translate(cx, groundY); ctx.scale(k, k);
      ctx.strokeStyle = '#2e7d32'; ctx.lineWidth = 8;
      ctx.beginPath(); ctx.moveTo(0, -330); ctx.quadraticCurveTo(6, -270, 0, -212); ctx.stroke();
      if (o.kind === 'branch') {
        ctx.fillStyle = '#8b5a2b'; ctx.strokeStyle = '#3e2410'; ctx.lineWidth = 4;
        roundRect(ctx, -48, -216, 96, 34, 16); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d9c7a3';
        for (let i = 0; i < 5; i++) {
          const tx = -40 + i * 20;
          ctx.beginPath(); ctx.moveTo(tx - 8, -184); ctx.lineTo(tx, -104); ctx.lineTo(tx + 8, -184); ctx.closePath(); ctx.fill(); ctx.stroke();
        }
        ctx.fillStyle = '#4caf50';
        for (const lx of [-42, 40]) {
          ctx.beginPath(); ctx.ellipse(lx, -200, 22, 10, lx < 0 ? -0.5 : 0.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        }
      } else {
        ctx.save(); ctx.translate(0, -152); ctx.rotate(Math.sin(now / 240 + o.variant) * 0.32);
        ctx.fillStyle = '#64748b'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 4;
        roundRect(ctx, -48, -17, 96, 34, 17); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#ef4444';
        ctx.fillRect(-20, -17, 12, 34); ctx.fillRect(8, -17, 12, 34);
        ctx.fillStyle = '#cbd5e1';
        for (const sgn of [-1, 1]) {
          for (const dy of [-12, 12]) {
            ctx.beginPath(); ctx.moveTo(sgn * 46, dy - 7); ctx.lineTo(sgn * 66, dy); ctx.lineTo(sgn * 46, dy + 7); ctx.closePath(); ctx.fill(); ctx.stroke();
          }
        }
        ctx.restore();
      }
      ctx.restore();
    } else if (o.kind === 'falling') {
      const fa = dyn.fall[o.id];
      // sombra de aviso
      if (fa != null) {
        const pr = Math.min(1, Math.max(0, (now - fa) / 380));
        ctx.fillStyle = 'rgba(0,0,0,' + (0.2 + 0.25 * pr) + ')';
        ctx.beginPath(); ctx.ellipse(cx, groundY - 2 * k, (26 + 22 * pr) * k, 8 * k, 0, 0, Math.PI * 2); ctx.fill();
        const hWorld = 35 + (1 - pr * pr) * 420;
        ctx.save(); ctx.translate(cx, groundY - hWorld * k); ctx.scale(k, k);
        ctx.fillStyle = '#a0522d'; ctx.strokeStyle = '#4a2410'; ctx.lineWidth = 4;
        roundRect(ctx, -39, -35, 78, 70, 16); ctx.fill(); ctx.stroke();
        ctx.fillStyle = '#d2a679';
        ctx.beginPath(); ctx.ellipse(-31, 0, 9, 30, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = '#6b4212'; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.moveTo(-14, -20); ctx.lineTo(22, -20); ctx.moveTo(-10, 0); ctx.lineTo(24, 0); ctx.moveTo(-14, 20); ctx.lineTo(20, 20); ctx.stroke();
        ctx.restore();
        if (pr < 1) {
          ctx.fillStyle = '#ffe066'; ctx.strokeStyle = '#7a3f0d'; ctx.lineWidth = 3 * k;
          ctx.beginPath(); ctx.arc(cx, groundY - 190 * k, 18 * k, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
          ctx.fillStyle = '#7a3f0d'; ctx.font = '900 ' + Math.round(24 * k) + 'px Segoe UI, sans-serif';
          ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText('!', cx, groundY - 188 * k);
        }
      }
    }
  }

  /* ----- Ataques y peligros en movimiento ----- */
  for (const h of lastState.hazards[slot]) {
    const hx = sx(h.x);
    if (hx < -260 || hx > W + 260) continue;
    const hk = k;
    if (h.kind === 'fist') {
      // Guante de boxeo gigante con resorte que sale disparado
      const wob = Math.sin(now / 45) * 0.07;
      const cy = groundY - 132 * hk;
      ctx.save(); ctx.translate(hx, cy); ctx.rotate(wob);
      // resorte detrás del guante
      const springL = 170 * hk;
      const coil = () => {
        ctx.beginPath();
        ctx.moveTo(-60 * hk, 0);
        for (let i = 0; i < 7; i++) {
          const sx2 = -60 * hk - (i + 0.5) * (springL / 7);
          const sy2 = (i % 2 ? 1 : -1) * 26 * hk;
          ctx.lineTo(sx2, sy2);
        }
        ctx.lineTo(-60 * hk - springL, 0);
      };
      ctx.lineJoin = 'round'; ctx.lineCap = 'round';
      ctx.strokeStyle = '#7f8ea3'; ctx.lineWidth = 9 * hk; coil(); ctx.stroke();
      ctx.strokeStyle = '#cbd5e1'; ctx.lineWidth = 4 * hk; coil(); ctx.stroke();
      // líneas de velocidad
      ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 4 * hk;
      for (let i = 0; i < 3; i++) {
        const yy = (-36 + i * 36) * hk;
        const off = ((now / 22 + i * 17) % 46) * hk;
        ctx.beginPath(); ctx.moveTo(-236 * hk - off, yy); ctx.lineTo(-320 * hk - off, yy); ctx.stroke();
      }
      // puño del guante
      ctx.lineWidth = 5 * hk; ctx.strokeStyle = '#7f1d1d';
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.ellipse(0, 0, 68 * hk, 58 * hk, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(-38 * hk, 14 * hk, 26 * hk, 36 * hk, -0.35, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.42)';
      ctx.beginPath(); ctx.ellipse(-14 * hk, -30 * hk, 26 * hk, 11 * hk, -0.4, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#fca5a5'; ctx.lineWidth = 4.5 * hk;
      ctx.beginPath(); ctx.arc(12 * hk, 0, 48 * hk, -0.9, 0.55); ctx.stroke();
      ctx.strokeStyle = '#7f1d1d'; ctx.lineWidth = 4 * hk;
      ctx.beginPath(); ctx.moveTo(-30 * hk, -44 * hk); ctx.quadraticCurveTo(-52 * hk, -20 * hk, -52 * hk, 4 * hk); ctx.stroke();
      // puño blanco con resorte
      ctx.fillStyle = '#f8fafc'; ctx.strokeStyle = '#1e293b'; ctx.lineWidth = 4.5 * hk;
      roundRect(ctx, -104 * hk, -36 * hk, 46 * hk, 72 * hk, 13 * hk); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#ef4444';
      ctx.fillRect(-92 * hk, -35 * hk, 11 * hk, 70 * hk);
      ctx.restore();
    } else if (h.kind === 'freeze') {
      const hh = 80 * hk;
      ctx.save(); ctx.translate(hx, groundY);
      const fg = ctx.createLinearGradient(0, 0, 0, -hh);
      fg.addColorStop(0, 'rgba(56,189,248,0.9)'); fg.addColorStop(1, 'rgba(224,242,254,0.92)');
      ctx.fillStyle = fg; ctx.strokeStyle = '#0369a1'; ctx.lineWidth = 3.5 * hk; ctx.lineJoin = 'round';
      ctx.beginPath();
      ctx.moveTo(-34 * hk, 0);
      ctx.quadraticCurveTo(-48 * hk, -hh * 0.6, -16 * hk, -hh * 0.97);
      ctx.quadraticCurveTo(0, -hh * 0.74, 16 * hk, -hh * 0.97);
      ctx.quadraticCurveTo(48 * hk, -hh * 0.6, 34 * hk, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      // carámbanos
      ctx.fillStyle = '#e0f2fe';
      for (let i = -2; i <= 2; i++) {
        ctx.beginPath(); ctx.moveTo(i * 13 * hk - 6 * hk, 0); ctx.lineTo(i * 13 * hk, -12 * hk); ctx.lineTo(i * 13 * hk + 6 * hk, 0); ctx.closePath(); ctx.fill();
      }
      // copos delante
      ctx.strokeStyle = '#f0f9ff'; ctx.lineWidth = 3 * hk; ctx.lineCap = 'round';
      for (let i = 0; i < 4; i++) {
        const sx2 = (-66 - i * 22) * hk;
        const sy2 = -hh * (0.3 + 0.55 * Math.abs(Math.sin(now / 180 + i * 1.3)));
        ctx.beginPath(); ctx.moveTo(sx2 - 7 * hk, sy2); ctx.lineTo(sx2 + 7 * hk, sy2); ctx.moveTo(sx2, sy2 - 7 * hk); ctx.lineTo(sx2, sy2 + 7 * hk); ctx.stroke();
      }
      ctx.restore();
    } else if (h.kind === 'bubble') {
      // Burbuja grande, transparente y con reflejos de colores
      const R = 62 * hk;
      const cy = groundY - 122 * hk + Math.sin(now / 120) * 8 * hk;
      ctx.save(); ctx.translate(hx, cy);
      const bg = ctx.createRadialGradient(-R * 0.3, -R * 0.35, R * 0.1, 0, 0, R);
      bg.addColorStop(0, 'rgba(255,255,255,0.5)'); bg.addColorStop(0.45, 'rgba(186,230,253,0.2)'); bg.addColorStop(0.85, 'rgba(125,211,252,0.32)'); bg.addColorStop(1, 'rgba(56,189,248,0.62)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(224,242,254,0.92)'; ctx.lineWidth = 4 * hk;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
      const hues = ['rgba(244,114,182,0.9)', 'rgba(250,204,21,0.9)', 'rgba(74,222,128,0.85)', 'rgba(167,139,250,0.9)'];
      hues.forEach((cc, i) => {
        ctx.strokeStyle = cc; ctx.lineWidth = 4.5 * hk; ctx.lineCap = 'round';
        const a0 = now / 420 + i * 1.57;
        ctx.beginPath(); ctx.arc(0, 0, R * 0.86, a0, a0 + 0.8); ctx.stroke();
      });
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath(); ctx.ellipse(-R * 0.42, -R * 0.45, R * 0.28, R * 0.16, -0.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.7)';
      ctx.beginPath(); ctx.arc(-R * 0.62, -R * 0.14, R * 0.07, 0, Math.PI * 2); ctx.fill();
      drawStar(ctx, R * 0.5, -R * 0.55, R * 0.16, 'rgba(255,255,255,0.9)', now / 500);
      ctx.restore();
    } else if (h.kind === 'banana') {
      // Cáscara de banana en el suelo como trampa: grande, con zona de peligro y aviso
      const pulse = 0.5 + 0.5 * Math.sin(now / 160);
      // zona de peligro en el suelo
      ctx.save();
      ctx.globalAlpha = 0.3 + 0.3 * pulse;
      ctx.fillStyle = '#fde047';
      ctx.beginPath(); ctx.ellipse(hx, groundY + 2 * hk, 62 * hk, 15 * hk, 0, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.9;
      ctx.strokeStyle = '#f59e0b'; ctx.lineWidth = 4 * hk; ctx.setLineDash([10 * hk, 8 * hk]);
      ctx.beginPath(); ctx.ellipse(hx, groundY + 2 * hk, 62 * hk, 15 * hk, 0, 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
      // cáscara (1.6 veces más grande)
      const wob = Math.sin(now / 90) * 0.1;
      ctx.save(); ctx.translate(hx, groundY - 6 * hk); ctx.scale(hk * 1.6, hk * 1.6); ctx.rotate(wob);
      ctx.lineJoin = 'round'; ctx.lineWidth = 3.5; ctx.strokeStyle = '#713f12';
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.moveTo(0, -2); ctx.quadraticCurveTo(-4, -16, 2, -24); ctx.quadraticCurveTo(8, -12, 6, -2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.quadraticCurveTo(-30, -8, -40, 0); ctx.quadraticCurveTo(-26, 6, 0, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(4, 0); ctx.quadraticCurveTo(32, -10, 42, -2); ctx.quadraticCurveTo(26, 6, 4, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(2, 2); ctx.quadraticCurveTo(-8, 12, -4, 16); ctx.quadraticCurveTo(8, 12, 6, 2); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath(); ctx.ellipse(-16, -4, 7, 2.4, -0.2, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#713f12';
      ctx.beginPath(); ctx.arc(2, -24, 2.8, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      // aviso flotante: triángulo con signo de exclamación
      const wy = groundY - (96 + Math.sin(now / 220) * 7) * hk;
      ctx.save();
      ctx.translate(hx, wy);
      const ts = 17 * hk;
      ctx.fillStyle = '#facc15'; ctx.strokeStyle = '#7a3f0d'; ctx.lineWidth = 3.5 * hk; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.moveTo(0, -ts); ctx.lineTo(ts * 1.05, ts * 0.8); ctx.lineTo(-ts * 1.05, ts * 0.8); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#7a3f0d'; ctx.font = '900 ' + Math.round(ts * 1.25) + 'px Segoe UI, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText('!', 0, ts * 0.2);
      ctx.restore();
    } else if (h.kind === 'tornado') {
      // Mini tornado del cielo: remolino que empuja y levanta
      if (typeof SkyArt !== 'undefined') SkyArt.tornado(ctx, hx, groundY, hk, now, h);
    } else if (h.kind === 'rock') {
      const rad = 36 * hk;
      ctx.save(); ctx.translate(hx, groundY - rad); ctx.rotate(-now / 70);
      ctx.fillStyle = '#8d99ae'; ctx.strokeStyle = '#2b2d42'; ctx.lineWidth = 4 * hk; ctx.lineJoin = 'round';
      ctx.beginPath(); ctx.arc(0, 0, rad, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#6b7280';
      for (let i = 0; i < 10; i++) {
        const a = i * Math.PI / 5;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * rad * 0.82, Math.sin(a) * rad * 0.82);
        ctx.lineTo(Math.cos(a + 0.22) * rad * 1.3, Math.sin(a + 0.22) * rad * 1.3);
        ctx.lineTo(Math.cos(a + 0.44) * rad * 0.82, Math.sin(a + 0.44) * rad * 0.82);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath(); ctx.arc(-rad * 0.3, -rad * 0.3, rad * 0.22, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (h.kind === 'blocked') {
      drawStar(ctx, hx, groundY - 90 * hk, 26 * hk, '#fff7c2', now / 120);
      drawStar(ctx, hx, groundY - 90 * hk, 14 * hk, '#93c5fd', -now / 100);
    }
  }

  // Mundo cielo: ráfagas de viento visibles y tormenta final (lluvia, nubes oscuras y relámpagos)
  if (skyWorld && typeof SkyArt !== 'undefined') {
    const inWind = !!(ps && (track.winds || []).some((w) => ps.x + 15 > w.x && ps.x - 15 < w.x2));
    SkyArt.wind(ctx, { track, camX, k, groundY, now, W, inWind, px: sx(d.x) });
    SkyArt.weather(ctx, { W, y0, halfH, groundY, k, now, camX, raceLen: race.length });
  }

  /* ----- Rival visible cuando está cerca (misma pista, misma cámara) ----- */
  {
    const foeSlot = 1 - slot;
    const fp = lastState.players[foeSlot];
    const foe = fp && fp.x;
    if (fp && foe != null) {
      const ddx = fp.x - d.x;
      if (Math.abs(ddx) < 620) {
        // Si van casi pegados, el rival se dibuja un poco detrás para no taparte
        const shift = Math.abs(ddx) < 34 ? (ddx >= 0 ? -34 : 34) : 0;
        const fade = Math.min(1, (620 - Math.abs(ddx)) / 120) * 0.92;
        const fInfo = room.players[foeSlot];
        const fch = (fInfo && fInfo.character) || (foeSlot === 0 ? 'dog' : 'unicorn');
        const fs = Assets.chars[fch] || {};
        let fimg = fs.run || null, fh = 164, frot = 0, fbob = 0;
        const fdown = fp.downMs > 0, ffrozen = fp.frozenMs > 0, fbubbled = (fp.bubbleMs || 0) > 0;
        if (fp.finished) {
          if (fs.winFrames && fs.winFrames.length) {
            const seq = [3, 2, 4, 6, 10, 7, 11, 5];
            fimg = fs.winFrames[seq[Math.floor(now / 150) % seq.length] % fs.winFrames.length] || fimg;
            fh = 168 * (fimg.height / 220);
          } else { fimg = fs.win || fimg; fh = 176; }
          fbob = -Math.abs(Math.sin(now / 210)) * 22 * k;
        } else if (fdown) {
          const total = fp.downKind === 'trip' ? 1200 : fp.downKind === 'banana' ? 1800 : fp.downKind === 'bubble' ? 900 : 2000;
          const el = Math.max(0, total - fp.downMs);
          if (fs.downFrames && fs.downFrames.length) {
            const tumble = [2, 3, 4, 5, 6, 7, 8, 9];
            fimg = el < 560 ? (fs.downFrames[tumble[Math.min(tumble.length - 1, Math.floor(el / 70))] % fs.downFrames.length] || fimg) : (fs.downFrames[12] || fimg);
            fh = 166 * (fimg.height / 220);
          } else { fimg = fs.down || fimg; fh = 118; }
          if (fp.downKind === 'fist' && el < 640 && fs.downFrames && fs.downFrames[3]) {
            const pr = el / 640;
            fbob = -Math.sin(pr * Math.PI) * 95 * k; frot = -pr * Math.PI * 2.1; fimg = fs.downFrames[3]; fh = 166 * (fimg.height / 220);
          }
        } else if (fbubbled) {
          if (fs.runFrames && fs.runFrames.length) fimg = fs.runFrames[3] || fimg;
          fbob = Math.sin(now / 230) * 6 * k; frot = Math.sin(now / 310) * 0.14;
        } else if (ffrozen) {
          if (fs.runFrames && fs.runFrames.length) fimg = fs.runFrames[3] || fimg;
        } else if (fp.slideMs > 0 && fp.y <= 0.001) {
          if (fs.slideFrames && fs.slideFrames.length) {
            fimg = fs.slideFrames[(3 + Math.floor(now / 100) % 6) % fs.slideFrames.length] || fimg;
            fh = 100;
          } else { fimg = fs.slide || fimg; fh = 96; }
        } else if (fp.y > 1) {
          if (fs.jumpFrames && fs.jumpFrames.length) {
            const jc = fs.jumpCfg || { ground: 1, air: [2, 5, 6, 3] };
            fimg = fp.y < 45 ? (fs.jumpFrames[jc.ground] || fimg) : (fs.jumpFrames[jc.air[Math.floor(now / 110 + 1) % jc.air.length] % fs.jumpFrames.length] || fimg);
            fh = 172;
          } else { fimg = fs.jump || fimg; fh = 164; }
        } else if (fs.runFrames && fs.runFrames.length) {
          fimg = fs.runFrames[Math.floor(now / 68 + 1.7) % fs.runFrames.length] || fs.runFrames[0] || fimg;
          fbob = -Math.abs(Math.sin(now / 92 + 1.3)) * 4 * k;
        }
        const fpx = sx(fp.x + shift);
        const ffy = groundY - Math.max(-60, fp.y) * k;
        if (fpx > -160 && fpx < W + 160 && fimg) {
          ctx.save();
          ctx.globalAlpha = fade;
          // sombra
          if (!fdown) {
            ctx.fillStyle = 'rgba(0,0,0,0.2)';
            ctx.beginPath(); ctx.ellipse(fpx, groundY + 3 * k, 46 * k, 10 * k, 0, 0, Math.PI * 2); ctx.fill();
          }
          ctx.translate(fpx, ffy + fbob); ctx.rotate(frot);
          let fdh = fh * k;
          let fdw = fdh * (fimg.width / fimg.height);
          const fmaxW = (fp.slideMs > 0 && fp.y <= 0.001 ? 200 : 190) * k;
          if (fdw > fmaxW) { fdw = fmaxW; fdh = fdw * (fimg.height / fimg.width); }
          ctx.drawImage(fimg, -fdw / 2, -fdh, fdw, fdh);
          ctx.restore();
          // hielo y burbuja del rival, simplificados
          if (ffrozen) {
            ctx.save(); ctx.globalAlpha = fade;
            ctx.translate(fpx, ffy);
            ctx.fillStyle = 'rgba(125,211,252,0.42)'; ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 4 * k; ctx.lineJoin = 'round';
            roundRect(ctx, -68 * k, -180 * k, 136 * k, 180 * k, 16 * k); ctx.fill(); ctx.stroke();
            ctx.restore();
          } else if (fbubbled) {
            ctx.save(); ctx.globalAlpha = fade;
            ctx.translate(fpx, ffy - 74 * k);
            const R = 104 * k;
            const bg2 = ctx.createRadialGradient(-R * 0.3, -R * 0.35, R * 0.12, 0, 0, R);
            bg2.addColorStop(0, 'rgba(255,255,255,0.25)'); bg2.addColorStop(0.8, 'rgba(125,211,252,0.16)'); bg2.addColorStop(1, 'rgba(56,189,248,0.5)');
            ctx.fillStyle = bg2; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(224,242,254,0.9)'; ctx.lineWidth = 4.5 * k; ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
            ctx.strokeStyle = 'rgba(244,114,182,0.85)'; ctx.lineWidth = 5 * k; ctx.beginPath(); ctx.arc(0, 0, R * 0.88, now / 380, now / 380 + 0.8); ctx.stroke();
            ctx.strokeStyle = 'rgba(250,204,21,0.85)'; ctx.beginPath(); ctx.arc(0, 0, R * 0.88, now / 380 + 1.6, now / 380 + 2.4); ctx.stroke();
            ctx.restore();
          }
          // etiqueta con el nombre del rival
          ctx.save();
          ctx.globalAlpha = Math.min(1, fade + 0.08);
          const label = (fInfo && fInfo.name) || ('P' + (foeSlot + 1));
          ctx.font = '800 ' + Math.round(13 * k) + 'px Segoe UI, sans-serif';
          const lw = ctx.measureText(label).width + 22 * k;
          const ly = Math.min(groundY - 40 * k, ffy - 205 * k + fbob);
          ctx.fillStyle = 'rgba(0,0,0,0.55)';
          roundRect(ctx, fpx - lw / 2, ly - 12 * k, lw, 24 * k, 9 * k); ctx.fill();
          ctx.fillStyle = COLORS[foeSlot];
          ctx.beginPath(); ctx.arc(fpx - lw / 2 + 10 * k, ly, 4.5 * k, 0, Math.PI * 2); ctx.fill();
          ctx.fillStyle = '#fff'; ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
          ctx.fillText(label, fpx + 5 * k, ly + 1);
          ctx.restore();
        }
      }
    }
  }

  /* ----- Personaje ----- */
  {
    const px = sx(d.x);
    const jumpY = Math.max(-60, d.y);
    const feetY = groundY - jumpY * k;
    const set = Assets.chars[ch] || {};
    const sliding = ps.slideMs > 0 && ps.y <= 0.001 && ps.downMs <= 0 && ps.frozenMs <= 0 && ps.bubbleMs <= 0 && ps.pitMs <= 0;
    const down = ps.downMs > 0;
    const frozen = ps.frozenMs > 0;
    const bubbled = (ps.bubbleMs || 0) > 0;
    const pit = ps.pitMs > 0;
    const turboing = (ps.turboMs || 0) > 0;
    let pose = 'run', drawH = 164, bob = 0, rot = 0, alpha = 1;

    if (ps.finished) {
      pose = 'win'; drawH = 176;
      bob = -Math.abs(Math.sin(now / 210)) * 22 * k;
    } else if (pit) {
      pose = 'run'; rot = Math.min(1.2, (800 - ps.pitMs) / 500) * 0.9;
    } else if (down) {
      pose = 'down'; drawH = 118;
    } else if (bubbled) {
      pose = 'run';
    } else if (frozen) {
      pose = 'run';
    } else if (sliding) {
      pose = 'slide'; drawH = 96;
    } else if (ps.y > 1) {
      pose = 'jump'; drawH = 164; rot = Math.max(-0.18, Math.min(0.18, -ps.y * 0.0006));
    } else {
      pose = 'run';
      const ph = now / 92 + slot * 1.3;
      const real = !!(set.runFrames && set.runFrames.length);
      bob = -Math.abs(Math.sin(ph)) * (real ? 4 : 12) * k;
      rot = Math.sin(ph) * (real ? 0.02 : 0.075);
    }

    // El viento mueve al personaje cuando cruza una ráfaga
    if (skyWorld && !down && !pit && (track.winds || []).some((w) => ps.x + 15 > w.x && ps.x - 15 < w.x2)) {
      rot += Math.sin(now / 90 + slot) * 0.05;
    }

    // sombra en el suelo
    if (!pit && ps.y > -5) {
      const shW = (80 - Math.min(40, Math.max(0, d.y) * 0.25)) * k;
      ctx.fillStyle = 'rgba(0,0,0,' + (0.28 - Math.min(0.18, Math.max(0, d.y) * 0.0012)) + ')';
      ctx.beginPath(); ctx.ellipse(px, groundY + 3 * k, Math.max(18 * k, shW), 13 * k, 0, 0, Math.PI * 2); ctx.fill();
    }

    // Polvo en los pies: marca cada pisada mientras corre
    if (pose === 'run' && !down && !frozen && !pit && !ps.finished) {
      const dust = (now / 95 + slot * 0.37) % 1;
      ctx.save();
      ctx.fillStyle = '#fff3d6';
      for (let i = 0; i < 3; i++) {
        ctx.globalAlpha = 0.55 * (1 - dust) * (1 - i * 0.25);
        const rr = (6 + i * 4 + dust * 11) * k;
        ctx.beginPath();
        ctx.arc(px - (58 + i * 16 + dust * 30) * k, groundY - rr * 0.75, rr, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }

    // Turbo de alcance: inclina el cuerpo hacia adelante, estela de fuego y chispas
    if (turboing) {
      rot = 0.16;
      ctx.save();
      ctx.lineCap = 'round';
      for (let i = 0; i < 7; i++) {
        const yy = feetY - (24 + i * 20) * k + Math.sin(now / 40 + i * 1.7) * 5 * k;
        const ll = (70 + ((i * 53 + Math.floor(now / 24) * 37) % 90)) * k;
        ctx.globalAlpha = 0.35 + 0.3 * Math.sin(now / 55 + i);
        ctx.strokeStyle = i % 2 ? '#fde047' : '#fb923c';
        ctx.lineWidth = (5 + (i % 3) * 2) * k;
        ctx.beginPath();
        ctx.moveTo(px - (50 + i * 6) * k, yy);
        ctx.lineTo(px - (50 + i * 6) * k - ll, yy);
        ctx.stroke();
      }
      ctx.restore();
      if (Math.random() < 0.7) spawnParts(slot, ps.x, ps.y + 20, 2, ['#fde047', '#fb923c', '#ffffff']);
    }

    let img = set[pose] || set.run || null;
    if (pose === 'run' && set.runFrames && set.runFrames.length) {
      // Animación real con los fotogramas de la hoja de sprites (más rápida durante el turbo)
      const frames = set.runFrames;
      img = frames[Math.floor(now / (turboing ? 40 : 68) + slot * 3.1) % frames.length];
    } else if (pose === 'run' && set.run2 && Math.floor(now / 95 + slot * 1.7) % 2 === 0) img = set.run2;
    else if (pose === 'jump' && set.jumpFrames && set.jumpFrames.length) {
      // Salto con la hoja de sprites: agachado al despegar/aterrizar y brazos arriba en el aire
      const jf = set.jumpFrames;
      const jc = set.jumpCfg || { ground: 1, air: [2, 5, 6, 3] };
      const air = jc.air;
      img = ps.y < 45 ? (jf[jc.ground] || jf[0]) : (jf[air[Math.floor(now / 110) % air.length] % jf.length] || jf[0]);
      drawH = 172;
    } else if (pose === 'slide' && set.slideFrames && set.slideFrames.length) {
      // Deslizarse con la hoja de sprites: fotogramas 4 a 9 de la hoja
      const sf = set.slideFrames;
      img = sf[(3 + Math.floor(now / 100) % 6) % sf.length] || sf[0];
      drawH = 100;
    } else if (pose === 'down' && set.downFrames && set.downFrames.length) {
      // Caída o golpe: impacto, vueltas en el aire y tendido mareado
      const df = set.downFrames;
      const total = ps.downKind === 'trip' ? 1200 : 2000;
      const el = Math.max(0, total - ps.downMs);
      const tumble = [2, 3, 4, 5, 6, 7, 8, 9];
      img = el < 560 ? (df[tumble[Math.min(tumble.length - 1, Math.floor(el / 70))] % df.length] || df[0]) : (df[12] || df[0] || img);
      drawH = 166 * (img.height / 220);
    } else if (pose === 'win' && set.winFrames && set.winFrames.length) {
      // Celebración con la hoja de sprites: brazos arriba, saltos y saludos
      const wf = set.winFrames;
      const seq = [3, 2, 4, 6, 10, 7, 11, 5];
      img = wf[seq[Math.floor(now / 150) % seq.length] % wf.length] || wf[0];
      drawH = 168 * (img.height / 220);
    }
    // Congelado o dentro de la burbuja: el personaje queda quieto pero visible
    if ((frozen || bubbled) && set.runFrames && set.runFrames.length) img = set.runFrames[3];
    if (bubbled) { bob = Math.sin(now / 230) * 6 * k; rot = Math.sin(now / 310) * 0.14; }
    // Vuelo y giro exagerados al recibir el puño sorpresa o al resbalar con la banana
    if (down && ps.downKind === 'fist') {
      const el = Math.max(0, 2000 - ps.downMs);
      if (el < 640) {
        const pr = el / 640;
        bob = -Math.sin(pr * Math.PI) * 95 * k;
        rot = -pr * Math.PI * 2.1;
        if (set.downFrames && set.downFrames[3]) { img = set.downFrames[3]; drawH = 166 * (img.height / 220); }
      }
    } else if (down && ps.downKind === 'banana') {
      const el = Math.max(0, 1800 - ps.downMs);
      if (el < 440) {
        const pr = el / 440;
        bob = -Math.sin(pr * Math.PI) * 58 * k;
        rot = pr * Math.PI * 1.5;
        if (set.downFrames && set.downFrames[2]) { img = set.downFrames[2]; drawH = 166 * (img.height / 220); }
      }
    }
    ctx.save();
    ctx.translate(px, feetY + bob);
    ctx.rotate(rot);
    ctx.globalAlpha = alpha;
    if (img) {
      let dh = drawH * k;
      let dw = dh * (img.width / img.height);
      const maxW = (sliding ? 200 : 190) * k;
      if (dw > maxW) { dw = maxW; dh = dw * (img.height / img.width); }
      ctx.drawImage(img, -dw / 2, -dh, dw, dh);
    } else {
      // Respaldo si falta la imagen
      ctx.fillStyle = CH_COLOR[ch] || '#ef4444';
      ctx.strokeStyle = '#161616'; ctx.lineWidth = 4 * k;
      roundRect(ctx, -34 * k, -120 * k, 68 * k, 120 * k, 22 * k); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff'; ctx.beginPath(); ctx.arc(14 * k, -112 * k, 24 * k, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Estrellas de mareo si está caído
    if (down) {
      ctx.save();
      ctx.translate(px, groundY - 128 * k);
      for (let i = 0; i < 3; i++) {
        const a = now / 170 + i * (Math.PI * 2 / 3);
        drawStar(ctx, Math.cos(a) * 34 * k, Math.sin(a) * 11 * k, 10 * k, '#ffe066', now / 200);
      }
      ctx.restore();
      drawTag(px, groundY - 168 * k, t('ouch'), col, k);
    }
    // Burbuja de jabón: el personaje flota visible dentro de la burbuja
    if (bubbled) {
      const R = 108 * k;
      const bcy = feetY - 74 * k;
      ctx.save();
      ctx.translate(px, bcy);
      const bg = ctx.createRadialGradient(-R * 0.3, -R * 0.35, R * 0.12, 0, 0, R);
      bg.addColorStop(0, 'rgba(255,255,255,0.2)'); bg.addColorStop(0.5, 'rgba(186,230,253,0.08)'); bg.addColorStop(0.86, 'rgba(125,211,252,0.2)'); bg.addColorStop(1, 'rgba(56,189,248,0.5)');
      ctx.fillStyle = bg;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = 'rgba(224,242,254,0.92)'; ctx.lineWidth = 5 * k;
      ctx.beginPath(); ctx.arc(0, 0, R, 0, Math.PI * 2); ctx.stroke();
      const hues = ['rgba(244,114,182,0.9)', 'rgba(250,204,21,0.9)', 'rgba(74,222,128,0.85)', 'rgba(167,139,250,0.9)'];
      hues.forEach((cc, i) => {
        ctx.strokeStyle = cc; ctx.lineWidth = 5.5 * k; ctx.lineCap = 'round';
        const a0 = now / 380 + i * 1.57;
        ctx.beginPath(); ctx.arc(0, 0, R * 0.9, a0, a0 + 0.85); ctx.stroke();
      });
      ctx.fillStyle = 'rgba(255,255,255,0.92)';
      ctx.beginPath(); ctx.ellipse(-R * 0.42, -R * 0.46, R * 0.26, R * 0.14, -0.6, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(255,255,255,0.75)';
      ctx.beginPath(); ctx.arc(-R * 0.62, -R * 0.12, R * 0.06, 0, Math.PI * 2); ctx.fill();
      drawStar(ctx, R * 0.52, -R * 0.5, R * 0.15, 'rgba(255,255,255,0.95)', now / 450);
      drawStar(ctx, -R * 0.55, R * 0.42, R * 0.11, 'rgba(255,255,255,0.85)', -now / 380);
      ctx.restore();
      drawTag(px, feetY - 200 * k, t('trapped'), '#38bdf8', k);
    }
    // Bloque de hielo translúcido si está congelado: el personaje se ve dentro
    if (frozen) {
      ctx.save();
      ctx.translate(px, feetY);
      const bw = 156 * k, bh = 188 * k;
      // nieve y escarcha en la base
      ctx.fillStyle = 'rgba(224,242,254,0.9)';
      ctx.beginPath(); ctx.ellipse(0, 4 * k, bw * 0.6, 13 * k, 0, 0, Math.PI * 2); ctx.fill();
      // bloque de hielo con puntas de cristal
      const ig = ctx.createLinearGradient(0, -bh, 0, 0);
      ig.addColorStop(0, 'rgba(186,230,253,0.56)'); ig.addColorStop(0.45, 'rgba(125,211,252,0.3)'); ig.addColorStop(1, 'rgba(56,189,248,0.5)');
      ctx.fillStyle = ig;
      ctx.beginPath();
      ctx.moveTo(-bw * 0.46, 0);
      ctx.lineTo(-bw * 0.5, -bh * 0.2);
      ctx.lineTo(-bw * 0.42, -bh * 0.86);
      ctx.lineTo(-bw * 0.24, -bh);
      ctx.lineTo(-bw * 0.12, -bh - 12 * k);
      ctx.lineTo(bw * 0.1, -bh - 12 * k);
      ctx.lineTo(bw * 0.24, -bh);
      ctx.lineTo(bw * 0.42, -bh * 0.86);
      ctx.lineTo(bw * 0.5, -bh * 0.2);
      ctx.lineTo(bw * 0.46, 0);
      ctx.closePath();
      ctx.fill();
      ctx.strokeStyle = '#e0f2fe'; ctx.lineWidth = 5 * k; ctx.lineJoin = 'round'; ctx.stroke();
      // cristales y grietas
      ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 3.5 * k; ctx.lineCap = 'round';
      ctx.beginPath(); ctx.moveTo(-bw * 0.34, -bh * 0.82); ctx.lineTo(-bw * 0.14, -bh * 0.64); ctx.lineTo(-bw * 0.2, -bh * 0.44); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(bw * 0.3, -bh * 0.5); ctx.lineTo(bw * 0.12, -bh * 0.32); ctx.lineTo(bw * 0.2, -bh * 0.14); ctx.stroke();
      // destellos de cristal
      const tw = 0.5 + 0.5 * Math.sin(now / 200);
      ctx.globalAlpha = 0.55 + 0.45 * tw;
      drawStar(ctx, -bw * 0.3, -bh * 0.7, 11 * k, '#ffffff', now / 600);
      drawStar(ctx, bw * 0.33, -bh * 0.28, 8 * k, '#ffffff', -now / 500);
      ctx.globalAlpha = 1;
      // carámbanos colgando
      ctx.fillStyle = '#e0f2fe';
      for (let i = 0; i < 5; i++) {
        const ix = (-bw * 0.4 + i * bw * 0.2);
        const ih = (10 + (i % 2) * 8 + (i === 2 ? 6 : 0)) * k;
        ctx.beginPath(); ctx.moveTo(ix - 7 * k, 0); ctx.lineTo(ix, ih); ctx.lineTo(ix + 7 * k, 0); ctx.closePath(); ctx.fill();
      }
      // copos y frío alrededor
      ctx.strokeStyle = 'rgba(240,249,255,0.9)'; ctx.lineWidth = 3 * k; ctx.lineCap = 'round';
      for (let i = 0; i < 5; i++) {
        const fx = (i % 2 ? 1 : -1) * (bw * 0.62 + i * 6 * k);
        const fy = -bh * (0.3 + 0.6 * Math.abs(Math.sin(now / 260 + i * 1.4)));
        ctx.beginPath(); ctx.moveTo(fx - 6 * k, fy); ctx.lineTo(fx + 6 * k, fy); ctx.moveTo(fx, fy - 6 * k); ctx.lineTo(fx, fy + 6 * k); ctx.stroke();
      }
      // vaho frío en la base
      ctx.fillStyle = 'rgba(224,242,254,0.35)';
      ctx.beginPath(); ctx.ellipse(0, 2 * k, bw * 0.72 + Math.sin(now / 300) * 8 * k, 18 * k, 0, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
      drawTag(px, groundY - 220 * k, t('frozen'), '#38bdf8', k);
    }
    // Escudo: cúpula azul con brillo y chispas girando
    if (ps.shieldMs > 0) {
      const fade = Math.min(1, ps.shieldMs / 800);
      const scy = feetY - 85 * k;
      ctx.save();
      ctx.globalAlpha = 0.35 + 0.15 * Math.sin(now / 120);
      const sg = ctx.createRadialGradient(px, scy, 20 * k, px, scy, 118 * k);
      sg.addColorStop(0, 'rgba(191,219,254,0.05)'); sg.addColorStop(0.75, 'rgba(96,165,250,0.5)'); sg.addColorStop(1, 'rgba(59,130,246,0.15)');
      ctx.fillStyle = sg; ctx.globalAlpha *= fade;
      ctx.beginPath(); ctx.arc(px, scy, 112 * k, 0, Math.PI * 2); ctx.fill();
      ctx.globalAlpha = 0.85 * fade;
      ctx.strokeStyle = '#bfdbfe'; ctx.lineWidth = 4 * k;
      ctx.beginPath(); ctx.arc(px, scy, 112 * k, 0, Math.PI * 2); ctx.stroke();
      // arcos girando y chispas
      ctx.strokeStyle = 'rgba(224,242,254,0.9)'; ctx.lineWidth = 3.5 * k; ctx.lineCap = 'round';
      for (let i = 0; i < 3; i++) {
        const a0 = now / 300 + i * (Math.PI * 2 / 3);
        ctx.beginPath(); ctx.arc(px, scy, 104 * k, a0, a0 + 0.7); ctx.stroke();
      }
      for (let i = 0; i < 3; i++) {
        const a0 = -now / 420 + i * (Math.PI * 2 / 3);
        drawStar(ctx, px + Math.cos(a0) * 108 * k, scy + Math.sin(a0) * 108 * k, 8 * k, '#e0f2fe', now / 400);
      }
      ctx.restore();
    }
  }

  /* ----- Partículas ----- */
  {
    const list = race.parts[slot];
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      p.x += p.vx * dt; p.h += p.vh * dt; p.vh -= 900 * dt; p.life -= dt;
      if (p.life <= 0) { list.splice(i, 1); continue; }
      const a = Math.max(0, Math.min(1, p.life / 0.4));
      ctx.globalAlpha = a;
      const ppx = sx(p.x), ppy = sy(p.h);
      if (p.star) drawStar(ctx, ppx, ppy, p.size * k, p.color, now / 150 + i);
      else { ctx.fillStyle = p.color; ctx.beginPath(); ctx.arc(ppx, ppy, p.size * k, 0, Math.PI * 2); ctx.fill(); }
    }
    ctx.globalAlpha = 1;
  }

  /* ----- Textos cómicos de impacto (¡PUM!, ¡POP!, ¡ZAS!…) ----- */
  if (race.pops && race.pops[slot] && race.pops[slot].length) {
    const list = race.pops[slot];
    for (let i = list.length - 1; i >= 0; i--) {
      const p = list[i];
      const age = (now - p.t0) / p.life;
      if (age >= 1) { list.splice(i, 1); continue; }
      const px2 = sx(p.x), py2 = sy(p.h) - age * 38 * k;
      const sc = age < 0.2 ? 0.5 + (age / 0.2) * 0.75 : 1.25 - (age - 0.2) * 0.22;
      const fade = age > 0.72 ? Math.max(0, (1 - age) / 0.28) : 1;
      const size = (p.big ? 34 : 26) * k * sc;
      ctx.save();
      ctx.globalAlpha = Math.min(1, fade);
      ctx.translate(px2, py2);
      drawStar(ctx, 0, 0, size * 1.9, p.color, age * 1.8);
      drawStar(ctx, 0, 0, size * 1.35, '#ffffff', -age * 2.2);
      ctx.font = '900 ' + Math.round(size) + 'px Segoe UI, sans-serif';
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.lineJoin = 'round'; ctx.lineWidth = Math.max(3, size * 0.18); ctx.strokeStyle = '#ffffff';
      ctx.strokeText(p.text, 0, 1);
      ctx.fillStyle = '#1e293b';
      ctx.fillText(p.text, 0, 1);
      ctx.restore();
    }
  }

  /* ----- Avisos de ataques que llegan ----- */
  {
    const u = Math.max(0.72, Math.min(1.25, halfH / 380));
    for (const h of lastState.hazards[slot]) {
      if (h.kind === 'blocked' || h.kind === 'rock') continue;
      const hx = sx(h.x);
      const fromLeft = h.kind === 'fist' || h.kind === 'freeze' || h.kind === 'bubble';
      const off = fromLeft ? hx < 8 : hx > W - 8;
      if (!off) continue;
      const label = t('incoming')[HAZARD_LABEL[h.kind] || h.kind] || '';
      const pulse = 0.75 + 0.25 * Math.sin(now / 90);
      const ey = groundY - 120 * (halfH / 380);
      ctx.save();
      ctx.globalAlpha = pulse;
      ctx.font = '800 ' + Math.round(15 * u) + 'px Segoe UI, sans-serif';
      const boxW = 100 * u + ctx.measureText(label).width + 16 * u;
      ctx.fillStyle = 'rgba(0,0,0,0.55)';
      if (fromLeft) roundRect(ctx, 0, ey - 30 * u, boxW, 60 * u, 0); else roundRect(ctx, W - boxW, ey - 30 * u, boxW, 60 * u, 0);
      ctx.fill();
      // flecha
      ctx.fillStyle = '#ff5a5a';
      const ax = fromLeft ? 16 * u : W - 16 * u;
      const dir = fromLeft ? 1 : -1;
      ctx.beginPath();
      ctx.moveTo(ax - dir * 4 * u, ey);
      ctx.lineTo(ax + dir * 20 * u, ey - 22 * u);
      ctx.lineTo(ax + dir * 20 * u, ey - 8 * u);
      ctx.lineTo(ax + dir * 40 * u, ey - 8 * u);
      ctx.lineTo(ax + dir * 40 * u, ey + 8 * u);
      ctx.lineTo(ax + dir * 20 * u, ey + 8 * u);
      ctx.lineTo(ax + dir * 20 * u, ey + 22 * u);
      ctx.closePath(); ctx.fill();
      drawItemIcon(ctx, h.kind, fromLeft ? 74 * u : W - 74 * u, ey, 17 * u);
      ctx.fillStyle = '#fff';
      ctx.font = '800 ' + Math.round(15 * u) + 'px Segoe UI, sans-serif';
      ctx.textAlign = fromLeft ? 'left' : 'right'; ctx.textBaseline = 'middle';
      ctx.fillText(label, fromLeft ? 100 * u : W - 100 * u, ey + 1);
      ctx.restore();
    }
    // Aviso de meta cercana
    const rem = race.length - d.x;
    if (rem < 1500 && rem > 0) {
      const dirx = 1, ax = W - 46 * u, ey = groundY - 150 * u;
      const pulse = 0.7 + 0.3 * Math.sin(now / 130);
      ctx.save(); ctx.globalAlpha = pulse;
      ctx.fillStyle = '#ffe066'; ctx.strokeStyle = '#7a3f0d'; ctx.lineWidth = 3 * u;
      ctx.beginPath(); ctx.moveTo(ax - 4 * u, ey); ctx.lineTo(ax - 30 * u, ey - 22 * u); ctx.lineTo(ax - 30 * u, ey - 8 * u); ctx.lineTo(ax - 54 * u, ey - 8 * u);
      ctx.lineTo(ax - 54 * u, ey + 8 * u); ctx.lineTo(ax - 30 * u, ey + 8 * u); ctx.lineTo(ax - 30 * u, ey + 22 * u); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = '#fff6d8'; ctx.font = '900 ' + Math.round(18 * u) + 'px Segoe UI, sans-serif';
      ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
      ctx.strokeStyle = '#5b3410'; ctx.lineWidth = 4 * u;
      ctx.strokeText(t('goalNear'), ax - 62 * u, ey); ctx.fillText(t('goalNear'), ax - 62 * u, ey);
      ctx.restore();
    }
  }

  /* ----- Aviso de objeto propio usado ----- */
  {
    const nowMs = performance.now();
    if (race.toasts && race.toasts.length) {
      race.toasts = race.toasts.filter((tt) => tt.until > nowMs);
      for (const tt of race.toasts) {
        if (tt.slot !== slot) continue;
        const left = tt.until - nowMs;
        const a = Math.min(1, left / 350);
        const tu = Math.max(0.72, Math.min(1.3, halfH / 380));
        ctx.save();
        ctx.globalAlpha = a;
        ctx.font = '900 ' + Math.round(19 * tu) + 'px Segoe UI, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        const ttW = ctx.measureText(tt.text).width;
        const ty = y0 + halfH * 0.36 - Math.max(0, 1 - (1500 - left) / 250) * -14 * tu;
        ctx.fillStyle = 'rgba(0,0,0,0.62)';
        roundRect(ctx, W / 2 - ttW / 2 - 16 * tu, ty - 19 * tu, ttW + 32 * tu, 38 * tu, 14 * tu); ctx.fill();
        ctx.strokeStyle = col; ctx.lineWidth = 3 * tu; ctx.stroke();
        ctx.fillStyle = '#fff7d6';
        ctx.fillText(tt.text, W / 2, ty + 1 * tu);
        ctx.restore();
      }
    }
  }

  drawHUD(slot, y0, W, halfH, ps, local, now);

  // borde superior del color del jugador
  ctx.fillStyle = col;
  ctx.fillRect(0, y0, W, 5 * Math.max(1, halfH / 380));
  ctx.restore();
}

function drawTag(cx, cy, text, color, k) {
  ctx.save();
  ctx.font = '900 ' + Math.round(20 * k) + 'px Segoe UI, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  const w = ctx.measureText(text).width + 26 * k;
  ctx.fillStyle = 'rgba(0,0,0,0.6)';
  roundRect(ctx, cx - w / 2, cy - 17 * k, w, 34 * k, 14 * k); ctx.fill();
  ctx.strokeStyle = color; ctx.lineWidth = 3 * k; ctx.stroke();
  ctx.fillStyle = '#fff';
  ctx.fillText(text, cx, cy + 1 * k);
  ctx.restore();
}

/* ---------- HUD de cada jugador ---------- */
function drawHUD(slot, y0, W, halfH, ps, local, now) {
  const col = COLORS[slot];
  const pInfo = room.players[slot];
  const ch = (pInfo && pInfo.character) || (slot === 0 ? 'dog' : 'unicorn');
  // Mínimo 0.9: mantiene los textos del HUD en 11 px o más aunque la ventana sea pequeña (800x450)
  const u = Math.max(0.9, Math.min(1.3, halfH / 380));
  const pad = 14 * u;

  // ---- Avatar + nombre ----
  const r = 27 * u;
  const ax = pad + r, ay = y0 + pad + r;
  ctx.save();
  ctx.beginPath(); ctx.arc(ax, ay, r, 0, Math.PI * 2);
  ctx.fillStyle = slot === 0 ? 'rgba(127,29,29,0.85)' : 'rgba(30,58,138,0.85)';
  ctx.fill();
  const set = Assets.chars[ch] || {};
  const portrait = set.run || null;
  if (portrait) {
    ctx.save(); ctx.clip();
    const srcH = portrait.height * 0.52;
    ctx.drawImage(portrait, portrait.width * 0.12, 0, portrait.width * 0.76, srcH, ax - r * 0.95, ay - r * 0.9, r * 1.9, r * 1.9 * (srcH / (portrait.width * 0.76)));
    ctx.restore();
  } else {
    ctx.fillStyle = '#fff'; ctx.font = '900 ' + Math.round(r * 0.9) + 'px Segoe UI, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(CH_EMOJI[ch] || '🐶', ax, ay + 2 * u);
  }
  ctx.lineWidth = 4 * u; ctx.strokeStyle = col;
  ctx.beginPath(); ctx.arc(ax, ay, r, 0, Math.PI * 2); ctx.stroke();
  ctx.restore();

  // etiqueta P1 / P2
  const bx = ax + r + 8 * u, by = y0 + pad + 4 * u;
  ctx.save();
  ctx.fillStyle = col;
  roundRect(ctx, bx, by, 46 * u, 24 * u, 9 * u); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = '900 ' + Math.round(15 * u) + 'px Segoe UI, sans-serif';
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
  ctx.fillText('P' + (slot + 1), bx + 23 * u, by + 12.5 * u);
  ctx.fillStyle = 'rgba(0,0,0,0.45)';
  const nameW = Math.max(64 * u, Math.min(150 * u, W - (bx + 52 * u) - 190 * u, ctx.measureText(pInfo ? pInfo.name : '').width + 48 * u));
  roundRect(ctx, bx + 52 * u, by, nameW, 24 * u, 9 * u); ctx.fill();
  ctx.fillStyle = '#fff'; ctx.font = '800 ' + Math.round(14 * u) + 'px Segoe UI, sans-serif';
  ctx.textAlign = 'left';
  let nm = (pInfo ? pInfo.name : '') + (local ? ' · ' + t('you') : '');
  while (ctx.measureText(nm).width > nameW - 12 * u && nm.length > 1) nm = nm.slice(0, -2);
  ctx.fillText(nm, bx + 59 * u, by + 12.5 * u);
  ctx.restore();

  // Indicador de voz: micrófono verde cuando ese jugador está hablando
  if (typeof Voice !== 'undefined' && Voice.isTalking(slot)) {
    const vx = bx + 52 * u + nameW + 10 * u, vy = by + 12 * u;
    ctx.save();
    ctx.fillStyle = 'rgba(22,163,74,0.92)';
    roundRect(ctx, vx - 13 * u, vy - 12 * u, 42 * u, 24 * u, 9 * u); ctx.fill();
    ctx.fillStyle = '#fff'; ctx.font = Math.round(14 * u) + 'px Segoe UI, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText('🎙', vx + 8 * u, vy + 1 * u);
    ctx.restore();
  }

  // ---- Barra de carrera (debajo de la fila superior) ----
  {
    const bw = Math.min(W * 0.5, 430 * u);
    const bx0 = (W - bw) / 2, by0 = y0 + pad + 62 * u, bh = 11 * u;
    ctx.save();
    // tiempo arriba
    const el = Math.max(0, lastState.elapsed || 0);
    const secs = Math.floor(el / 1000);
    const tstr = String(Math.floor(secs / 60)).padStart(2, '0') + ':' + String(secs % 60).padStart(2, '0');
    ctx.font = '900 ' + Math.round(19 * u) + 'px Segoe UI, sans-serif';
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    roundRect(ctx, W / 2 - 44 * u, y0 + 6 * u, 88 * u, 27 * u, 10 * u); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillText(tstr, W / 2, y0 + 20 * u);
    // barra
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    roundRect(ctx, bx0, by0, bw, bh, bh / 2); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.2)';
    roundRect(ctx, bx0 + 2, by0 + 2, (bw - 4) * Math.min(1, Math.max(0, ps.x / race.length)), bh - 4, (bh - 4) / 2); ctx.fill();
    // zapato al final
    drawSneaker(ctx, bx0 + bw + 22 * u, by0 + bh / 2, 9 * u, SHOE_COLOR[slot]);
    // marcadores
    for (const s2 of [0, 1]) {
      const other = lastState.players[s2];
      if (!other) continue;
      const pr = Math.min(1, Math.max(0, other.x / race.length));
      const mx = bx0 + bw * pr, my = by0 + bh / 2;
      ctx.fillStyle = COLORS[s2];
      ctx.strokeStyle = '#fff'; ctx.lineWidth = 2.5 * u;
      ctx.beginPath(); ctx.arc(mx, my, (s2 === slot ? 10 : 8) * u, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      if (s2 === slot) {
        ctx.fillStyle = '#fff'; ctx.font = '900 ' + Math.round(9 * u) + 'px Segoe UI, sans-serif';
        ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
        ctx.fillText('P' + (s2 + 1), mx, my + 0.5 * u);
      }
    }
    ctx.restore();
  }

  // ---- Distancia a la meta ----
  {
    const rem = Math.max(0, Math.round((race.length - ps.x) / 50));
    ctx.save();
    ctx.font = '900 ' + Math.round(17 * u) + 'px Segoe UI, sans-serif';
    ctx.textAlign = 'right'; ctx.textBaseline = 'middle';
    const txt = t('meters', { n: rem });
    const tw = ctx.measureText(txt).width + 26 * u;
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    roundRect(ctx, W - pad - tw, y0 + pad + 4 * u, tw, 30 * u, 11 * u); ctx.fill();
    ctx.fillStyle = rem < 30 ? '#ffe066' : '#fff';
    ctx.fillText(txt, W - pad - 13 * u, y0 + pad + 19 * u);
    ctx.restore();
  }

  // ---- Inventario (3 espacios) ----
  {
    const s = 50 * u, gap = 10 * u;
    const x0 = pad + 8 * u, iy = y0 + halfH - pad - s - 4 * u;
    const keys = local ? ['Q', 'E', 'R'] : ['', '', ''];
    for (let i = 0; i < 3; i++) {
      const x = x0 + i * (s + gap);
      ctx.save();
      ctx.fillStyle = 'rgba(0,0,0,0.5)';
      roundRect(ctx, x, iy, s, s, 12 * u); ctx.fill();
      const item = ps.items[i];
      if (item) {
        ctx.strokeStyle = col; ctx.lineWidth = 3 * u;
        roundRect(ctx, x, iy, s, s, 12 * u); ctx.stroke();
        drawItemIcon(ctx, item, x + s / 2, iy + s / 2 + 1 * u, 16 * u);
        if (keys[i]) {
          ctx.fillStyle = '#ffe066'; ctx.font = '900 ' + Math.round(12 * u) + 'px Segoe UI, sans-serif';
          ctx.textAlign = 'left'; ctx.textBaseline = 'top';
          ctx.fillText(keys[i], x + 5 * u, iy + 3 * u);
        }
      } else {
        ctx.strokeStyle = 'rgba(255,255,255,0.22)'; ctx.lineWidth = 2 * u;
        ctx.setLineDash([5 * u, 4 * u]);
        roundRect(ctx, x, iy, s, s, 12 * u); ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }
  }

  // ---- Pista de controles (solo el jugador local; en celular sobran los botones en pantalla) ----
  if (local && !TOUCH_UI) {
    ctx.save();
    ctx.font = '700 ' + Math.round(12.5 * u) + 'px Segoe UI, sans-serif';
    ctx.textAlign = 'right'; ctx.textBaseline = 'bottom';
    ctx.fillStyle = 'rgba(0,0,0,0.5)';
    const txt = t(TOUCH_UI ? 'hintTouch' : 'hint');
    const tw = ctx.measureText(txt).width + 18 * u;
    roundRect(ctx, W - pad - tw, y0 + halfH - pad - 22 * u, tw, 24 * u, 9 * u); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,0.92)';
    ctx.fillText(txt, W - pad - 9 * u, y0 + halfH - pad - 3 * u);
    ctx.restore();
  }
}

/* ---------- Bucle de dibujo ---------- */
let lastFrame = performance.now();

function frame(now) {
  const dt = Math.min(0.05, (now - lastFrame) / 1000);
  lastFrame = now;
  pollGamepad();
  syncSdkAudio();
  touchUI();
  updateTurboUI();
  updateCountdown();
  Voice.tick(now);

  if (currentScreen === 'game') {
    if (cssW !== window.innerWidth || cssH !== window.innerHeight) resizeCanvas();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, cssW, cssH);
    const W = cssW, H = cssH, halfH = H / 2;
    // fondo de espera
    ctx.fillStyle = '#0a2a21';
    ctx.fillRect(0, 0, W, H);

    try {
      // Tu personaje siempre se ve abajo (junto a los botones táctiles) y el rival arriba.
      const bottomSlot = mySlot === 1 ? 1 : 0;
      const topSlot = 1 - bottomSlot;
      renderHalf(topSlot, 0, W, halfH, now, dt);
      renderHalf(bottomSlot, halfH, W, halfH, now, dt);

      // línea divisoria
      ctx.fillStyle = 'rgba(0,0,0,0.75)';
      ctx.fillRect(0, halfH - 2, W, 4);
      ctx.fillStyle = '#ffd166';
      ctx.fillRect(0, halfH - 1, W, 2);
    } catch (err) {
      // Un error de dibujo no debe detener el juego.
      console.error(err);
      ctx.restore();
    }
    // Música dinámica y sonidos de estado (burbuja, hielo, escudo)
    updateMusicIntensity();
    AudioLive.frame(now);
  }
  requestAnimationFrame(frame);
}

/* ---------- Eventos de la interfaz ---------- */
function ensureName() {
  let name = $('name-input').value.trim().slice(0, 14);
  if (!name) name = t('namePh') + ' ' + (Math.floor(Math.random() * 90) + 10);
  localStorage.setItem('rys_name', $('name-input').value.trim().slice(0, 14));
  return name;
}

// Emparejamiento aleatorio: busca al siguiente jugador que también esté buscando
function setSearching(on) {
  searching = !!on;
  const b = $('btn-quick');
  if (!b) return;
  clearInterval(searchTimer); searchTimer = null;
  b.classList.toggle('searching', searching);
  if (!searching) { b.textContent = t('quick'); return; }
  searchAt = performance.now();
  const upd = () => {
    if (!searching) return;
    const s = Math.floor((performance.now() - searchAt) / 1000);
    b.textContent = t('quickSearch', { s });
  };
  upd();
  searchTimer = setInterval(upd, 250);
}

$('btn-quick').addEventListener('click', () => {
  Sound.init(); sfx.tap();
  if (searching) {
    setSearching(false);
    $('home-msg').textContent = '';
    send({ type: 'cancel' });
    return;
  }
  if (mySlot !== null) return;
  $('home-msg').textContent = '';
  outQueue = outQueue.filter((m) => m.type !== 'join' && m.type !== 'create' && m.type !== 'quick');
  setSearching(true);
  send({ type: 'quick', name: ensureName() });
});

$('btn-create').addEventListener('click', () => {
  Sound.init(); sfx.tap();
  if (mySlot !== null) return;
  $('home-msg').textContent = '';
  outQueue = outQueue.filter((m) => m.type !== 'join' && m.type !== 'create' && m.type !== 'quick');
  send({ type: 'create', name: ensureName() });
});

$('btn-practice').addEventListener('click', () => {
  Sound.init(); sfx.tap();
  if (mySlot !== null) return;
  $('home-msg').textContent = '';
  outQueue = outQueue.filter((m) => m.type !== 'join' && m.type !== 'create' && m.type !== 'quick');
  send({ type: 'create', name: ensureName(), practice: true });
});

$('btn-join').addEventListener('click', () => {
  Sound.init(); sfx.tap();
  if (mySlot !== null) return;
  const code = $('code-input').value.trim().toUpperCase();
  if (code.length < 4) { $('home-msg').textContent = t('notfound'); return; }
  $('home-msg').textContent = '';
  outQueue = outQueue.filter((m) => m.type !== 'join' && m.type !== 'create' && m.type !== 'quick');
  send({ type: 'join', code, name: ensureName() });
});

$('code-input').addEventListener('input', (e) => { e.target.value = e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''); });

$('lang-es').addEventListener('click', () => { lang = 'es'; localStorage.setItem('rys_lang', lang); applyTexts(); });
$('lang-en').addEventListener('click', () => { lang = 'en'; localStorage.setItem('rys_lang', lang); applyTexts(); });

$('lobby-players').addEventListener('click', (e) => {
  const btn = e.target.closest('.charcard');
  if (!btn || btn.disabled) return;
  Sound.init(); sfx.tap();
  send({ type: 'choose', character: btn.dataset.char });
});

$('world-btns').addEventListener('click', (e) => {
  const btn = e.target.closest('.world-btn');
  if (!btn || btn.disabled || !room) return;
  Sound.init(); sfx.tap();
  send({ type: 'world', world: btn.dataset.world });
});

$('btn-ready').addEventListener('click', () => {
  Sound.init(); sfx.tap();
  if (!room || room.phase !== 'lobby') return;
  const me = room.players[mySlot ?? 0];
  if (!me) return;
  send({ type: 'ready', value: !me.ready });
});

$('btn-copy').addEventListener('click', async () => {
  if (!room) return;
  let url = location.origin + location.pathname + '?sala=' + room.code;
  // Dentro de CrazyGames se usa su enlace de invitación oficial
  try {
    const link = await Promise.resolve(CG.inviteLink({ code: room.code }));
    if (typeof link === 'string' && link) url = link;
  } catch { /* usar enlace normal */ }
  try {
    await navigator.clipboard.writeText(url);
    $('lobby-msg').textContent = t('copied');
    setTimeout(() => { if (room) renderLobby(); }, 1600);
  } catch {
    window.prompt('URL', url);
  }
});

function doLeave() {
  send({ type: 'leave' });
  resetToHome('');
}

$('btn-leave').addEventListener('click', doLeave);
$('btn-home').addEventListener('click', doLeave);

$('btn-rematch').addEventListener('click', () => {
  Sound.init(); sfx.tap();
  send({ type: 'rematch' });
});

$('btn-mute').addEventListener('click', () => {
  Sound.muted = !Sound.muted;
  localStorage.setItem('rys_muted', Sound.muted ? '1' : '0');
  $('btn-mute').textContent = (Sound.muted || Sound.sdkMuted) ? '🔇' : '🔊';
  Sound.init();
  Sound.applyMix();
  if (Sound.muted) Music.stop();
  else if (currentScreen === 'game' && race && room && room.phase === 'race') Music.start();
});

// Panel de volumen: música, poderes, efectos generales y voz
$('btn-vol').addEventListener('click', () => {
  Sound.init();
  $('vol-panel').classList.toggle('hidden');
});
[['music', 'vol-music'], ['power', 'vol-power'], ['sfx', 'vol-sfx'], ['voice', 'vol-voice']].forEach(([key, id]) => {
  const el = $(id);
  if (!el) return;
  el.value = String(Math.round(AudioMix.vols[key] * 100));
  el.addEventListener('input', () => {
    AudioMix.vols[key] = Number(el.value) / 100;
    AudioMix.save();
    Sound.applyMix();
  });
});

// Chat de voz: botón del lobby y botón durante la carrera
// La voz usa micrófono y contenido de usuarios: dentro de CrazyGames queda desactivada
function voiceAllowed() { return !CG.isPortal() && !CG.chatDisabled(); }
$('btn-mic').addEventListener('click', () => { Sound.init(); if (voiceAllowed()) Voice.toggleMic(); });
$('btn-mic-game').addEventListener('click', () => { Sound.init(); if (voiceAllowed()) Voice.toggleMic(); });

function voiceStatusText() {
  if (Voice.state !== 'ready') return '';
  if (!Voice.canVoice) return t('voiceSolo');
  if (!Voice.peerReady) return t('voicePeerOff');
  if (Voice.link === 'connected') return t('voiceConnected');
  if (Voice.link === 'failed' || Voice.retrying()) return t('voiceReconnecting');
  return t('voiceConnecting');
}

function updateVoiceUI() {
  const lobbyBtn = $('btn-mic'), label = $('mic-label'), status = $('mic-status'), gbtn = $('btn-mic-game'), toast = $('voice-toast');
  const st = Voice.state;
  if (lobbyBtn) {
    const row = $('voice-row');
    const show = !!(room && !room.practice && voiceAllowed());
    if (row) row.classList.toggle('hidden', !show);
    lobbyBtn.disabled = st === 'requesting';
    lobbyBtn.classList.toggle('on', st === 'ready' && !Voice.mutedMic);
    lobbyBtn.classList.toggle('muted', st === 'ready' && Voice.mutedMic);
    lobbyBtn.classList.toggle('denied', st === 'denied' || st === 'unavailable' || st === 'error');
    const ico = lobbyBtn.querySelector('.mic-ico');
    if (ico) ico.textContent = (st === 'ready' && !Voice.mutedMic) ? '🎙️' : (st === 'requesting' ? '⏳' : '🔇');
    if (label) label.textContent = t(st === 'off' ? 'micEnable' : st === 'requesting' ? 'micAsking' : st === 'denied' ? 'micDenied' : (st === 'unavailable' || st === 'error') ? 'micUnavailable' : Voice.mutedMic ? 'micMuted' : 'micActive');
    if (status) status.textContent = voiceStatusText();
  }
  if (gbtn) {
    gbtn.classList.toggle('hidden', !(room && !room.practice && voiceAllowed()));
    gbtn.classList.toggle('muted', st !== 'ready' || Voice.mutedMic);
    gbtn.textContent = (st === 'ready' && !Voice.mutedMic) ? '🎙️' : '🔇';
    gbtn.title = st === 'ready' ? (Voice.mutedMic ? t('micMuted') : t('micActive')) : t(st === 'denied' ? 'micDenied' : 'micEnable');
  }
  if (toast) {
    let msg = '';
    if (st === 'denied') msg = t('micDenied');
    else if (st === 'unavailable' || st === 'error') msg = t('micUnavailable');
    else if (st === 'ready' && Voice.canVoice && Voice.peerReady && (Voice.link === 'failed' || Voice.retrying())) msg = t('voiceReconnecting');
    toast.textContent = msg;
    toast.classList.toggle('hidden', !msg);
  }
}
Voice.onChange = () => { updateVoiceUI(); if (currentScreen === 'lobby' && room) renderLobby(); };

/* ---------- Inicio ---------- */
// Ajuste muteAudio del SDK de CrazyGames (prioridad sobre el botón del juego)
function syncSdkAudio() {
  const m = CG.muted();
  if (Sound.sdkMuted === m) return;
  Sound.setSdkMuted(m);
  const tgl = $('btn-mute');
  if (tgl) tgl.textContent = (Sound.muted || m) ? '🔇' : '🔊';
  if (!m && currentScreen === 'game' && race && room && room.phase === 'race' && !Music.playing && $('results').classList.contains('hidden')) {
    Music.start();
  }
}

function joinByCode(code) {
  code = String(code || '').trim().toUpperCase().slice(0, 4);
  if (!code || mySlot !== null) return;
  $('code-input').value = code;
  const ni = $('name-input');
  if (ni && !ni.value.trim()) ni.value = t('namePh') + ' ' + (Math.floor(Math.random() * 90) + 10);
  const b = $('btn-join');
  if (b) b.click();
}

(async function init() {
  // SDK de CrazyGames: si no estamos en su plataforma, CG.init() termina sin hacer nada
  await CG.init();
  // Idioma: primero el que guardó el jugador; si no, el locale de CrazyGames; si no, el navegador
  if (!localStorage.getItem('rys_lang') && CG.getLocale()) {
    lang = CG.getLocale().toLowerCase().startsWith('es') ? 'es' : 'en';
    if (!STR[lang]) lang = 'es';
  }
  CG.onUser((u) => {
    const ni = $('name-input');
    if (ni && u && u.username && !localStorage.getItem('rys_name') && !ni.value.trim()) ni.value = String(u.username).slice(0, 14);
  });
  if (CG.muted()) Sound.setSdkMuted(true);
  // Si CrazyGames detecta bloqueador de anuncios, los anuncios recompensados no están disponibles
  if (CG.available()) CG.checkAdblock().then(() => updateRewardUI());
  CG.onSettingsChange((s) => {
    Sound.setSdkMuted(!!(s && s.muteAudio));
    const tgl = $('btn-mute');
    if (tgl) tgl.textContent = (Sound.muted || Sound.sdkMuted) ? '🔇' : '🔊';
    updateVoiceUI();
  });
  $('name-input').value = localStorage.getItem('rys_name') || '';
  $('btn-mute').textContent = (Sound.muted || Sound.sdkMuted) ? '🔇' : '🔊';
  bindTouchControls();
  bindTurbo();
  // PWA: solo se registra en el dominio propio (no dentro de CrazyGames)
  if ('serviceWorker' in navigator && !CG.isPortal()) navigator.serviceWorker.register('sw.js').catch(() => {});
  // Reanudar el audio en un gesto del usuario (necesario en iOS)
  const resumeAudio = () => { if (Sound.ctx && Sound.ctx.state === 'suspended') Sound.ctx.resume().catch(() => {}); };
  document.addEventListener('touchend', resumeAudio, { passive: true });
  document.addEventListener('click', resumeAudio, { passive: true });
  applyTexts();
  const params = new URLSearchParams(location.search);
  const invited = (params.get('sala') || params.get('code') || '').toUpperCase();
  if (invited) {
    $('code-input').value = invited;
    $('home-msg').textContent = t('invited', { c: invited });
    const ni = $('name-input');
    ni.focus();
  }
  // Invitaciones de CrazyGames: si llega una invitación mientras el juego está abierto, entrar a esa sala
  CG.onJoinRoom((p) => { if (p) joinByCode(p.code || p.room); });
  loadAssets();
  connect();
  requestAnimationFrame(frame);
  // Enlace de invitación de CrazyGames o "multijugador instantáneo": entrar directo
  setTimeout(() => {
    const inv = CG.inviteParams();
    if (inv && (inv.code || inv.room)) { joinByCode(inv.code || inv.room); return; }
    if (CG.instantMultiplayer() && mySlot === null && !searching) {
      const b = $('btn-create');
      if (b) b.click();
    }
  }, 150);
})();
