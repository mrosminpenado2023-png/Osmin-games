// Rescata tu Zapato — sistema de audio (Web Audio API)
// Mezclador con canales separados, síntesis de efectos y música.
// La música de carrera es el archivo assets/music.mp3 (en bucle). Los efectos y la
// fanfarria de victoria se generan en el navegador.

/* ---------- Volúmenes guardados en el navegador ---------- */
const AUDIO_KEY = 'rys_audio';
// Volumen del archivo de música (la mitad, para que se oigan los efectos)
const MUSIC_TRACK_GAIN = 0.5;
const AudioMix = {
  vols: { music: 0.65, power: 0.9, sfx: 0.75, voice: 0.85 },
  load() {
    try {
      const saved = JSON.parse(localStorage.getItem(AUDIO_KEY) || '{}');
      for (const k of Object.keys(this.vols)) {
        if (saved && typeof saved[k] === 'number') this.vols[k] = Math.max(0, Math.min(1, saved[k]));
      }
    } catch { /* ignorar */ }
  },
  save() { try { localStorage.setItem(AUDIO_KEY, JSON.stringify(this.vols)); } catch { /* ignorar */ } },
};
AudioMix.load();

/* ---------- Motor de sonido ---------- */
const Sound = {
  ctx: null, muted: localStorage.getItem('rys_muted') === '1',
  master: null, buses: {}, noiseBuf: null,
  musicDuck: 1, duckTimer: 0, voiceActive: false, adMuted: false, sdkMuted: false,
  init() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      // Compresor suave: evita distorsión cuando suenan muchos sonidos a la vez
      const comp = this.ctx.createDynamicsCompressor();
      comp.threshold.value = -10; comp.knee.value = 16; comp.ratio.value = 5;
      comp.attack.value = 0.004; comp.release.value = 0.16;
      this.master.connect(comp);
      comp.connect(this.ctx.destination);
      // Canales separados: música, poderes, efectos generales y voz
      for (const k of ['music', 'power', 'sfx', 'voice']) {
        const g = this.ctx.createGain();
        g.connect(this.master);
        this.buses[k] = g;
      }
      // Ruido blanco reutilizable (1 segundo)
      const len = Math.floor(this.ctx.sampleRate);
      this.noiseBuf = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const d = this.noiseBuf.getChannelData(0);
      for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
      Music.attach();
      this.applyMix();
    }
    if (this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  },
  applyMix() {
    if (!this.ctx) return;
    const t = this.ctx.currentTime, v = AudioMix.vols;
    // Silencio total si el jugador lo pidió, si hay un anuncio o si CrazyGames pidió silenciar
    const silent = this.muted || this.adMuted || this.sdkMuted;
    this.master.gain.setTargetAtTime(silent ? 0 : 0.9, t, 0.02);
    // La música baja un poco cuando hay un impacto importante o alguien habla
    const duck = this.musicDuck * (this.voiceActive ? 0.55 : 1);
    this.buses.music.gain.setTargetAtTime(v.music * duck, t, 0.05);
    // Poderes y efectos más fuertes para que destaquen sobre la música
    this.buses.power.gain.setTargetAtTime(v.power * 2.0, t, 0.03);
    this.buses.sfx.gain.setTargetAtTime(v.sfx * 1.5, t, 0.03);
    this.buses.voice.gain.setTargetAtTime(v.voice, t, 0.03);
  },
  // Baja la música un momento (impactos de poderes)
  duck(amount = 0.55, ms = 380) {
    if (!this.ctx) return;
    this.musicDuck = Math.min(this.musicDuck, amount);
    const t = this.ctx.currentTime;
    const duck = this.musicDuck * (this.voiceActive ? 0.55 : 1);
    this.buses.music.gain.setTargetAtTime(AudioMix.vols.music * duck, t, 0.035);
    clearTimeout(this.duckTimer);
    this.duckTimer = setTimeout(() => { this.musicDuck = 1; this.applyMix(); }, ms);
  },
  // Chat de voz (el juego aún no tiene chat): mientras alguien habla, la música baja
  setVoiceActive(on) { this.voiceActive = !!on; this.applyMix(); },
  // Silencio temporal mientras se muestra un anuncio (CrazyGames)
  setAdMuted(on) { this.adMuted = !!on; this.applyMix(); },
  // Ajuste muteAudio del SDK de CrazyGames (tiene prioridad sobre el botón del juego)
  setSdkMuted(on) { this.sdkMuted = !!on; if (this.sdkMuted) Music.stop(); this.applyMix(); },
  ok() { return !!(this.ctx && !this.muted && !this.adMuted && !this.sdkMuted); },

  // Tono con envolvente y filtro. t = tiempo absoluto del AudioContext (segundos).
  toneAt(t, o) {
    const c = this.ctx;
    if (!c) return;
    const dest = o.dest || this.buses[o.bus || 'sfx'] || this.buses.sfx;
    const dur = Math.max(0.02, o.dur);
    const osc = c.createOscillator();
    osc.type = o.type || 'sine';
    osc.frequency.setValueAtTime(Math.max(20, o.freq), t);
    if (o.to) osc.frequency.exponentialRampToValueAtTime(Math.max(20, o.to), t + (o.slideDur || dur));
    if (o.detune) osc.detune.setValueAtTime(o.detune, t);
    const g = c.createGain();
    const vol = Math.max(0.0002, o.vol == null ? 0.08 : o.vol);
    const att = o.attack == null ? 0.008 : Math.max(0.002, o.attack);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(vol, t + Math.min(att, dur * 0.6));
    if (o.hold && o.hold < dur) {
      g.gain.setValueAtTime(vol, t + o.hold);
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    } else {
      g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    }
    let node = osc;
    if (o.filter) {
      const fl = c.createBiquadFilter();
      fl.type = o.filter.type || 'lowpass';
      fl.Q.value = o.filter.q || 0.8;
      fl.frequency.setValueAtTime(o.filter.freq, t);
      if (o.filter.to) fl.frequency.exponentialRampToValueAtTime(Math.max(30, o.filter.to), t + (o.filter.dur || dur));
      node.connect(fl); node = fl;
    }
    node.connect(g); g.connect(dest);
    osc.start(t); osc.stop(t + dur + 0.05);
  },
  noiseAt(t, o) {
    const c = this.ctx;
    if (!c || !this.noiseBuf) return;
    const dest = o.dest || this.buses[o.bus || 'sfx'] || this.buses.sfx;
    const dur = Math.max(0.01, o.dur);
    const src = c.createBufferSource();
    src.buffer = this.noiseBuf; src.loop = true;
    const fl = c.createBiquadFilter();
    fl.type = o.type || 'bandpass';
    fl.Q.value = o.q == null ? 1 : o.q;
    fl.frequency.setValueAtTime(Math.max(30, o.freq || 1200), t);
    if (o.to) fl.frequency.exponentialRampToValueAtTime(Math.max(30, o.to), t + (o.slideDur || dur));
    const g = c.createGain();
    const vol = Math.max(0.0002, o.vol == null ? 0.08 : o.vol);
    const att = o.attack == null ? 0.004 : o.attack;
    g.gain.setValueAtTime(o.attack === 0 ? vol : 0.0001, t);
    if (o.attack !== 0) g.gain.exponentialRampToValueAtTime(vol, t + Math.min(Math.max(0.002, att), dur * 0.6));
    if (o.hold && o.hold < dur) g.gain.setValueAtTime(vol, t + o.hold);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    src.connect(fl); fl.connect(g); g.connect(dest);
    src.start(t, Math.random() * 0.9); src.stop(t + dur + 0.05);
  },
  // Atajos con tiempo relativo al momento actual
  tone(freq, dur, type = 'sine', vol = 0.08, slideTo = null, when = 0, bus = 'sfx') {
    if (!this.ok()) return;
    this.toneAt(this.ctx.currentTime + when, { freq, to: slideTo, dur, type, vol, bus });
  },
  noise(dur, vol = 0.08, freq = 1200, q = 0.8, slideTo = null, when = 0, bus = 'sfx', type = 'bandpass') {
    if (!this.ok()) return;
    this.noiseAt(this.ctx.currentTime + when, { dur, vol, freq, q, to: slideTo, bus, type });
  },
};

/* ---------- Control de repeticiones: un efecto no se dispara dos veces seguidas ---------- */
const _sfxLast = {};
function sfxOnce(key, ms) {
  const now = performance.now();
  if (_sfxLast[key] && now - _sfxLast[key] < ms) return false;
  _sfxLast[key] = now;
  return true;
}

/* ---------- Efectos de sonido ---------- */
const sfx = {
  // ===== Sonidos generales (canal "sfx") =====
  tap() { if (!sfxOnce('tap', 40)) return; Sound.tone(600, 0.06, 'triangle', 0.05); },
  jump() {
    if (!sfxOnce('jump', 55)) return;
    Sound.tone(380, 0.17, 'square', 0.05, 780);
    Sound.tone(190, 0.14, 'triangle', 0.05, 380);
    Sound.noise(0.08, 0.03, 1700, 1.5, 900, 0.02);
  },
  djump() {
    if (!sfxOnce('djump', 65)) return;
    Sound.tone(560, 0.15, 'square', 0.045, 1040);
    Sound.tone(840, 0.12, 'triangle', 0.04, 1360, 0.02);
    Sound.noise(0.11, 0.035, 2000, 1.4, 1100);
  },
  slide() { if (!sfxOnce('slide', 80)) return; Sound.noise(0.24, 0.06, 1000, 1, 300); },
  pickup() {
    if (!sfxOnce('pickup', 90)) return;
    Sound.tone(660, 0.1, 'triangle', 0.075);
    Sound.tone(880, 0.1, 'triangle', 0.075, null, 0.07);
    Sound.tone(1320, 0.18, 'triangle', 0.075, null, 0.14);
    Sound.noise(0.07, 0.025, 5200, 2, null, 0.14, 'sfx', 'highpass');
  },
  warn() {
    if (!sfxOnce('warn', 90)) return;
    Sound.tone(880, 0.08, 'square', 0.05);
    Sound.tone(1174.7, 0.08, 'square', 0.05, null, 0.11);
    Sound.tone(880, 0.09, 'square', 0.045, null, 0.22);
  },

  // ===== Activación y lanzamiento de cada poder =====
  launch(item) {
    if (item === 'fist') this.fistLaunch();
    else if (item === 'bubble') this.bubbleLaunch();
    else if (item === 'freeze') this.freezeLaunch();
    else if (item === 'banana') this.bananaLaunch();
  },
  use(item) { if (item === 'shield') this.shieldUse(); },

  // ===== PODER 1: PUÑO SORPRESA =====
  fistLaunch() {
    if (!sfxOnce('fistLaunch', 70)) return;
    const b = 'power';
    // resorte que se carga
    Sound.tone(110, 0.2, 'sawtooth', 0.085, 640, 0, b);
    Sound.tone(230, 0.18, 'triangle', 0.065, 1280, 0.02, b);
    Sound.tone(78, 0.15, 'sine', 0.08, 460, 0, b);
    Sound.noise(0.08, 0.04, 2600, 2.4, 5200, 0.02, b, 'highpass');
    // el guante sale disparado
    Sound.noise(0.3, 0.12, 700, 1.1, 3600, 0.12, b);
    Sound.noise(0.2, 0.06, 2800, 1.4, 520, 0.2, b);
  },
  punch(v = 1) {
    if (!sfxOnce('punch', 70)) return;
    const b = 'power';
    // golpe seco: graves + chasquido
    Sound.tone(165, 0.3, 'sine', 0.17 * v, 38, 0, b);
    Sound.tone(96, 0.24, 'square', 0.085 * v, 40, 0, b);
    Sound.noise(0.2, 0.14 * v, 520, 0.7, 80, 0, b, 'lowpass');
    // acento cómico
    Sound.tone(700, 0.1, 'triangle', 0.07 * v, 150, 0.03, b);
    Sound.noise(0.055, 0.08 * v, 2600, 2.2, 900, 0.02, b);
    // caída divertida y aterrizaje
    Sound.tone(900, 0.42, 'sine', 0.05 * v, 130, 0.34, b);
    Sound.tone(1300, 0.36, 'triangle', 0.025 * v, 200, 0.34, b);
    Sound.noise(0.14, 0.1 * v, 900, 0.8, 120, 0.8, b, 'lowpass');
    Sound.tone(150, 0.16, 'triangle', 0.07 * v, 60, 0.8, b);
    Sound.tone(210, 0.12, 'sine', 0.035 * v, 290, 0.94, b);
    Sound.duck(0.55, 480);
  },

  // ===== PODER 2: BURBUJA DE JABÓN =====
  bubbleLaunch() {
    if (!sfxOnce('bubbleLaunch', 70)) return;
    const b = 'power';
    // carga mágica burbujeante
    for (let i = 0; i < 5; i++) Sound.tone(240 + i * 55, 0.075, 'sine', 0.06, 500 + i * 80, i * 0.045, b);
    // soplo de aire
    Sound.noise(0.26, 0.075, 600, 1.2, 3000, 0.16, b);
    // destellos
    Sound.tone(2100, 0.1, 'sine', 0.035, 2700, 0.24, b);
    Sound.tone(2640, 0.12, 'sine', 0.03, 3300, 0.3, b);
  },
  bubbled(v = 1) {
    if (!sfxOnce('bubbled', 70)) return;
    const b = 'power';
    // ¡PLOP! burbujeante al quedar atrapado
    Sound.noise(0.1, 0.11 * v, 1900, 1.2, 320, 0, b);
    Sound.tone(280, 0.13, 'sine', 0.11 * v, 780, 0, b);
    for (let i = 0; i < 5; i++) Sound.tone(340 + i * 80, 0.07, 'sine', 0.055 * v, 560 + i * 95, 0.05 + i * 0.055, b);
    Sound.duck(0.65, 380);
  },
  // burbujeo suave mientras está atrapado (cada ~340 ms)
  bubbleLoop(v = 1) {
    const b = 'power';
    Sound.tone(190, 0.3, 'sine', 0.03 * v, 240, 0, b);
    Sound.tone(380 + Math.random() * 160, 0.07, 'sine', 0.035 * v, 620, 0.02, b);
    Sound.tone(440 + Math.random() * 180, 0.06, 'sine', 0.028 * v, 720, 0.16, b);
  },
  bubblePop(v = 1) {
    if (!sfxOnce('bubblePop', 70)) return;
    const b = 'power';
    // ¡POP! grande + salpicadura
    Sound.tone(1100, 0.14, 'sine', 0.14 * v, 120, 0, b);
    Sound.noise(0.16, 0.14 * v, 2400, 0.9, 300, 0, b);
    Sound.tone(1900, 0.08, 'triangle', 0.06 * v, 3200, 0.03, b);
    Sound.noise(0.22, 0.055 * v, 3200, 0.8, 900, 0.06, b, 'highpass');
    // cae al suelo (liberación)
    Sound.tone(620, 0.3, 'sine', 0.05 * v, 150, 0.18, b);
    Sound.noise(0.12, 0.07 * v, 800, 0.8, 150, 0.46, b, 'lowpass');
    Sound.tone(170, 0.12, 'triangle', 0.05 * v, 70, 0.46, b);
    Sound.duck(0.55, 460);
  },

  // ===== PODER 3: ESCUDO =====
  shieldUse() {
    if (!sfxOnce('shieldUse', 80)) return;
    const b = 'power';
    // carga de energía
    Sound.tone(170, 0.36, 'sawtooth', 0.08, 880, 0, b);
    Sound.tone(340, 0.3, 'sine', 0.055, 1320, 0.04, b);
    Sound.noise(0.3, 0.05, 400, 1.6, 3800, 0.05, b);
    // estallido brillante
    Sound.noise(0.26, 0.08, 1800, 1.1, 5200, 0.22, b, 'highpass');
    Sound.tone(1568, 0.22, 'triangle', 0.055, 2349, 0.24, b);
    Sound.tone(2093, 0.26, 'sine', 0.045, 3136, 0.28, b);
    Sound.tone(1046.5, 0.3, 'triangle', 0.05, null, 0.24, b);
  },
  // zumbido suave del escudo activo (cada ~520 ms)
  shieldLoop(v = 1) {
    const b = 'power';
    Sound.tone(196, 0.4, 'sine', 0.026 * v, 207, 0, b);
    Sound.tone(294, 0.36, 'triangle', 0.016 * v, 311, 0, b);
  },
  shieldExpire(v = 1) {
    if (!sfxOnce('shieldExpire', 200)) return;
    const b = 'power';
    Sound.tone(760, 0.42, 'triangle', 0.06 * v, 130, 0, b);
    Sound.tone(520, 0.36, 'sine', 0.05 * v, 90, 0.04, b);
    Sound.noise(0.35, 0.05 * v, 2600, 0.9, 300, 0.02, b, 'highpass');
    Sound.tone(1250, 0.1, 'sine', 0.03 * v, 420, 0.2, b);
    Sound.tone(900, 0.12, 'sine', 0.025 * v, 300, 0.32, b);
  },
  // ¡CLANC! metálico y potente al bloquear
  block(v = 1) {
    if (!sfxOnce('block', 70)) return;
    const b = 'power';
    const f0 = 392;
    [1, 1.76, 2.74, 4.02, 5.5, 7.3].forEach((r, i) => {
      Sound.tone(f0 * r, 0.42 - i * 0.045, i % 2 ? 'sine' : 'triangle', 0.075 * v / (1 + i * 0.45), null, i * 0.004, b);
    });
    // impacto grave
    Sound.tone(100, 0.26, 'sine', 0.14 * v, 42, 0, b);
    Sound.noise(0.1, 0.09 * v, 4000, 3.5, 1600, 0, b);
    Sound.noise(0.2, 0.06 * v, 600, 0.8, 140, 0.01, b, 'lowpass');
    // chispa brillante
    Sound.tone(2600, 0.16, 'sine', 0.035 * v, 3900, 0.02, b);
    Sound.duck(0.5, 430);
  },

  // ===== PODER 4: BANANA =====
  bananaLaunch() {
    if (!sfxOnce('bananaLaunch', 70)) return;
    const b = 'power';
    // ¡fiu! del lanzamiento
    Sound.noise(0.17, 0.09, 3200, 1.2, 900, 0, b);
    Sound.tone(300, 0.13, 'triangle', 0.07, 760, 0.01, b);
    Sound.tone(760, 0.16, 'sine', 0.045, 420, 0.1, b);
    Sound.noise(0.12, 0.04, 1400, 1.4, 2400, 0.13, b);
  },
  slip(v = 1) {
    if (!sfxOnce('slip', 70)) return;
    const b = 'power';
    // resbalón exagerado (sube y sube)
    Sound.tone(360, 0.34, 'sine', 0.08 * v, 1500, 0, b);
    Sound.tone(520, 0.3, 'triangle', 0.035 * v, 1900, 0.02, b);
    Sound.noise(0.3, 0.045 * v, 1200, 1.8, 2600, 0, b);
    // ¡pium! y caída
    Sound.tone(560, 0.3, 'sine', 0.06 * v, 120, 0.32, b);
    // aterrizaje y rebotes cómicos
    Sound.noise(0.13, 0.11 * v, 700, 0.8, 140, 0.6, b, 'lowpass');
    Sound.tone(170, 0.16, 'triangle', 0.085 * v, 62, 0.6, b);
    Sound.tone(240, 0.1, 'sine', 0.04 * v, 160, 0.76, b);
    Sound.tone(220, 0.09, 'sine', 0.028 * v, 150, 0.88, b);
    Sound.duck(0.6, 440);
  },

  // ===== PODER 5: CONGELAMIENTO =====
  freezeLaunch() {
    if (!sfxOnce('freezeLaunch', 70)) return;
    const b = 'power';
    // energía mágica de hielo
    Sound.tone(1500, 0.22, 'sine', 0.06, 2400, 0, b);
    Sound.tone(2400, 0.2, 'triangle', 0.035, 1200, 0.04, b);
    Sound.noise(0.2, 0.05, 5200, 2, 7200, 0, b, 'highpass');
    // proyectil helado
    Sound.noise(0.32, 0.085, 2000, 1.5, 4200, 0.1, b);
    Sound.tone(1200, 0.3, 'sine', 0.04, 2800, 0.12, b);
  },
  frozen(v = 1) {
    if (!sfxOnce('frozen', 70)) return;
    const b = 'power';
    // ráfaga helada
    Sound.noise(0.36, 0.13 * v, 5200, 1.1, 1100, 0, b, 'highpass');
    Sound.tone(240, 0.34, 'sine', 0.1 * v, 70, 0, b);
    // grieta potente
    Sound.noise(0.07, 0.12 * v, 3400, 5, 1800, 0.02, b);
    Sound.noise(0.09, 0.1 * v, 2800, 6, 1200, 0.1, b);
    // cristales
    [1900, 2550, 3350, 4100].forEach((f, i) => Sound.tone(f, 0.2 - i * 0.03, 'triangle', 0.05 * v / (1 + i * 0.5), f * 1.25, 0.03 + i * 0.045, b));
    Sound.duck(0.55, 460);
  },
  // crujido y viento helado mientras está congelado (cada ~380 ms)
  freezeLoop(v = 1) {
    const b = 'power';
    Sound.tone(520 + Math.random() * 100, 0.3, 'sine', 0.022 * v, 470, 0, b);
    Sound.noise(0.035, 0.035 * v, 3600 + Math.random() * 1500, 4, null, 0.04, b, 'highpass');
    if (Math.random() < 0.6) Sound.noise(0.03, 0.03 * v, 2600 + Math.random() * 1500, 5, null, 0.2, b, 'highpass');
  },
  thaw(v = 1) {
    if (!sfxOnce('thaw', 70)) return;
    const b = 'power';
    // ¡CRAC! grande al romperse el hielo
    Sound.noise(0.42, 0.15 * v, 4200, 0.9, 800, 0, b, 'highpass');
    Sound.noise(0.07, 0.13 * v, 3000, 5, 1400, 0.01, b);
    Sound.noise(0.08, 0.11 * v, 3800, 6, 1600, 0.07, b);
    Sound.tone(130, 0.26, 'sine', 0.11 * v, 45, 0, b);
    // trozos de hielo cayendo
    const frag = [3000, 2300, 3600, 1900, 2800, 4100, 2200, 1600];
    frag.forEach((f, i) => Sound.tone(f, 0.14 - i * 0.01, 'triangle', 0.045 * v / (1 + i * 0.35), f * 0.7, 0.1 + i * 0.065, b));
    Sound.noise(0.26, 0.05 * v, 1800, 1, 420, 0.2, b);
    Sound.duck(0.55, 480);
  },

  // ===== Peligros del escenario =====
  hit(v = 1) {
    if (!sfxOnce('hit', 70)) return;
    Sound.tone(140, 0.26, 'square', 0.1 * v, 50);
    Sound.noise(0.18, 0.09 * v, 420, 0.8, 110, 0, 'sfx', 'lowpass');
    Sound.tone(520, 0.1, 'triangle', 0.045 * v, 160, 0.03);
  },
  trip(v = 1) {
    if (!sfxOnce('trip', 70)) return;
    Sound.tone(260, 0.2, 'triangle', 0.085 * v, 85);
    Sound.noise(0.16, 0.07 * v, 700, 0.8, 160, 0, 'sfx', 'lowpass');
    // rebotito cómico
    Sound.tone(330, 0.12, 'sine', 0.04 * v, 220, 0.15);
    Sound.tone(300, 0.1, 'sine', 0.028 * v, 200, 0.26);
  },
  pit(v = 1) { Sound.tone(520, 0.5, 'sine', 0.08 * v, 110); },
  whistle(v = 1) { Sound.tone(1250, 0.3, 'sine', 0.045 * v, 600); Sound.tone(1250, 0.3, 'sine', 0.045 * v, 600, 0.32); },
  roll(v = 1) { Sound.noise(0.55, 0.045 * v, 180, 1.2); },

  // ===== Mundo "En las nubes": nubes, viento, campanillas y truenos =====
  puff(v = 1) {
    if (!sfxOnce('puff', 60)) return;
    Sound.noise(0.16, 0.09 * v, 700, 0.9, 240, 0, 'sfx', 'lowpass');
    Sound.tone(140, 0.12, 'sine', 0.05 * v, 70, 0, 'sfx');
  },
  gust(v = 1) {
    if (!sfxOnce('gust', 70)) return;
    const b = 'power';
    Sound.noise(0.5, 0.12 * v, 500, 1.3, 1600, 0, b);
    Sound.noise(0.4, 0.08 * v, 1800, 1.6, 380, 0.12, b);
    Sound.tone(260, 0.35, 'sine', 0.06 * v, 640, 0, b);
  },
  // viento suave de fondo (cada ~1,4 s)
  skyWind() {
    if (!Sound.ok()) return;
    const w = 0.7 + Math.random() * 0.6;
    Sound.noise(1.3, 0.022 * w, 520, 1.4, 760, 0, 'sfx');
    Sound.noise(0.9, 0.014 * w, 900, 1.8, 480, 0.25, 'sfx');
  },
  // campanillas mágicas
  skyChime() {
    if (!Sound.ok()) return;
    const notes = [1568, 1975.5, 2349.3, 2637, 3136, 3520];
    const f = notes[Math.floor(Math.random() * notes.length)];
    Sound.tone(f, 0.5, 'sine', 0.018, null, 0, 'sfx');
    Sound.tone(f * 1.5, 0.4, 'triangle', 0.01, null, 0.06, 'sfx');
  },
  // trueno lejano de la tormenta final
  thunder() {
    if (!Sound.ok()) return;
    Sound.noise(1.1, 0.06, 90, 0.7, 40, 0, 'sfx', 'lowpass');
    Sound.noise(0.5, 0.035, 200, 0.8, 60, 0.12, 'sfx', 'lowpass');
    Sound.tone(52, 0.9, 'sine', 0.07, 34, 0, 'sfx');
  },
};

/* ---------- Música original: "Carrera de zapatos" (150 BPM, 16 compases en bucle) ---------- */
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);
const CHORDS = {
  Am: { root: 45, tones: [57, 60, 64] },   // La menor
  F: { root: 41, tones: [53, 57, 60] },    // Fa mayor
  C: { root: 48, tones: [55, 60, 64] },    // Do mayor
  G: { root: 43, tones: [55, 59, 62] },    // Sol mayor
  Em: { root: 40, tones: [52, 55, 59] },   // Mi menor
  E: { root: 40, tones: [52, 56, 59] },    // Mi mayor (dominante para volver al inicio)
};
// Progresión: A (Am F C G) x2, B (F G Em Am), final (F G E E)
const SONG_PROG = ['Am', 'F', 'C', 'G', 'Am', 'F', 'C', 'G', 'F', 'G', 'Em', 'Am', 'F', 'G', 'E', 'E'];
// Melodía (nota MIDI por cada semicorchea; 0 = silencio)
const SONG_LEAD = [
  [76, 0, 0, 69, 72, 0, 76, 0, 74, 0, 72, 0, 69, 0, 72, 0],
  [77, 0, 0, 72, 69, 0, 72, 0, 74, 0, 72, 0, 69, 0, 0, 0],
  [76, 0, 79, 0, 76, 74, 72, 0, 76, 0, 79, 0, 76, 74, 72, 0],
  [74, 0, 79, 0, 77, 76, 74, 0, 71, 0, 74, 0, 79, 0, 0, 0],
  [76, 0, 0, 69, 72, 0, 76, 0, 74, 0, 72, 0, 76, 0, 79, 0],
  [81, 0, 79, 0, 77, 0, 74, 0, 72, 0, 74, 0, 77, 0, 0, 0],
  [79, 0, 0, 76, 72, 0, 76, 0, 79, 0, 81, 0, 79, 76, 72, 0],
  [74, 0, 76, 0, 79, 0, 83, 0, 81, 0, 79, 0, 74, 0, 71, 0],
  [72, 0, 77, 0, 81, 0, 77, 0, 76, 0, 74, 0, 72, 0, 74, 0],
  [74, 0, 79, 0, 83, 0, 79, 0, 77, 0, 76, 0, 74, 0, 76, 0],
  [76, 0, 79, 0, 83, 0, 79, 0, 76, 0, 74, 0, 76, 0, 79, 0],
  [81, 0, 76, 0, 72, 0, 76, 0, 69, 0, 72, 0, 76, 0, 0, 0],
  [77, 0, 72, 69, 72, 0, 74, 0, 72, 0, 69, 0, 72, 74, 77, 0],
  [74, 0, 79, 0, 83, 0, 79, 0, 81, 0, 79, 0, 74, 0, 79, 0],
  [76, 0, 80, 0, 83, 0, 80, 0, 76, 0, 80, 0, 83, 0, 0, 0],
  [83, 0, 80, 0, 76, 0, 80, 0, 83, 0, 85, 0, 88, 0, 0, 0],
];
// Bajo: 1 = fundamental, 2 = octava, 3 = quinta
const BASS_A = [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 0, 1, 2, 0];
const BASS_B = [1, 0, 1, 1, 0, 1, 1, 0, 1, 1, 1, 1, 0, 1, 2, 1];
const BASS_C = [1, 0, 1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 1, 1, 2, 0];
const ARP_SEQ = [0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 2, 1, 0, 1, 2, 1];

const Music = {
  playing: false, timer: null, step: 0, nextT: 0, intensity: 1, g: null, sky: false,
  // Mundo cielo: añade una capa de campanillas celestiales
  setWorld(world) {
    const s = world === 'sky';
    if (s === this.sky) return;
    this.sky = s;
    if (this.g && Sound.ctx && this.playing) this.layers(false);
  },
  attach() {
    const c = Sound.ctx;
    if (!c) return;
    const mk = () => { const g = c.createGain(); g.gain.value = 0.0001; g.connect(Sound.buses.music); return g; };
    // Capas: batería, bajo, melodía, arpegio, competición intensa y recta final
    // (la música de carrera usa "track": el archivo assets/music.mp3)
    this.g = { drums: mk(), bass: mk(), lead: mk(), arp: mk(), extra: mk(), final: mk(), sky: mk(), track: mk() };
    // Archivo de música en bucle, conectado al canal de música (volumen, silencio y ducking)
    if (!this.el) {
      try {
        const el = new window.Audio('assets/music.mp3');
        el.loop = true;
        el.preload = 'auto';
        // Por si el navegador no respeta el bucle: si la pista termina con la carrera en marcha, vuelve a empezar
        el.addEventListener('ended', () => {
          if (!Music.playing) return;
          try { el.currentTime = 0; } catch { /* ignorar */ }
          const p = el.play();
          if (p && p.catch) p.catch(() => {});
        });
        const src = c.createMediaElementSource(el);
        src.connect(this.g.track);
        this.el = el;
      } catch { this.el = null; }
    }
  },
  // Sube o baja capas según la intensidad de la carrera (1 normal, 2 intensa, 3 recta final)
  setIntensity(n) {
    n = Math.max(1, Math.min(3, n | 0));
    if (n === this.intensity) return;
    this.intensity = n;
    if (!this.g || !Sound.ctx || !this.playing) return;
    this.layers(false);
  },
  layers(instant) {
    if (!this.g || !Sound.ctx) return;
    const t = Sound.ctx.currentTime, lvl = this.intensity, tc = instant ? 0.015 : 0.22;
    const set = (node, v) => { node.gain.cancelScheduledValues(t); node.gain.setTargetAtTime(v, t, tc); };
    set(this.g.drums, 1);
    set(this.g.bass, lvl >= 3 ? 1.0 : 0.85);
    set(this.g.lead, lvl >= 3 ? 1.0 : 0.85);
    set(this.g.arp, lvl >= 3 ? 0.85 : 0.65);
    set(this.g.extra, lvl >= 2 ? 0.9 : 0.0001);
    set(this.g.final, lvl >= 3 ? 0.95 : 0.0001);
    set(this.g.sky, this.sky ? 0.85 : 0.0001);
    set(this.g.track, MUSIC_TRACK_GAIN);
  },
  start() {
    if (Sound.muted || Sound.adMuted || Sound.sdkMuted) return;
    Sound.init();
    if (!Sound.ctx || !this.g || this.playing) return;
    const c = Sound.ctx;
    this.playing = true; this.step = 0; this.intensity = 1;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    // Suena el archivo de música desde el principio, en bucle
    if (this.el) {
      this.el.loop = true;
      try { this.el.currentTime = 0; } catch { /* ignorar */ }
      const p = this.el.play();
      if (p && p.catch) p.catch(() => {});
    }
    this.g.track.gain.cancelScheduledValues(c.currentTime);
    this.g.track.gain.setTargetAtTime(MUSIC_TRACK_GAIN, c.currentTime, 0.02);
  },
  stop(fade = 0.14) {
    if (!this.playing) return;
    this.playing = false;
    if (this.timer) { clearInterval(this.timer); this.timer = null; }
    if (this.g && Sound.ctx) {
      const t = Sound.ctx.currentTime, tc = Math.max(0.02, fade / 3);
      for (const k of Object.keys(this.g)) { this.g[k].gain.cancelScheduledValues(t); this.g[k].gain.setTargetAtTime(0.0001, t, tc); }
    }
    // Pausa el archivo de música después del desvanecido
    if (this.el) {
      const el = this.el;
      setTimeout(() => { if (!this.playing) { try { el.pause(); } catch { /* ignorar */ } } }, Math.max(60, fade * 1000));
    }
  },
  // Planificador con adelanto: mantiene el ritmo estable aunque el dibujo tenga tirones
  tick() {
    if (!this.playing || !Sound.ctx) return;
    const c = Sound.ctx;
    while (this.nextT < c.currentTime + 0.2) {
      this.schedule(this.step, this.nextT);
      this.step++;
      this.nextT += 0.1; // semicorchea a 150 BPM
    }
  },
  schedule(step, t) {
    const intro = step < 64;                    // 4 compases de introducción
    const s = intro ? step : (step - 64) % 256; // bucle de 16 compases
    const bar = Math.floor(s / 16), st = s % 16;
    const chord = CHORDS[SONG_PROG[bar]];
    const lvl = this.intensity;

    // Batería base
    if (st === 0 || st === 4 || st === 8 || st === 12 || (!intro && lvl >= 2 && bar % 2 === 1 && st === 14)) {
      this.kick(t, st === 0 ? 1 : 0.88);
    }
    if (!intro) {
      if (st === 4 || st === 12) this.snare(t, 0.9);
      else if (st === 15 && bar % 2 === 0) this.snare(t, 0.3);
      if (st === 14 && bar % 4 === 3) this.snare(t, 0.5, 0.05);
    }
    if (st % 2 === 0) this.hat(t, st % 4 === 0 ? 0.095 : 0.08, 0.035);
    else if (!intro && lvl >= 2) this.hat(t, 0.05, 0.03);

    // Capa de competición intensa
    if (!intro && lvl >= 2) {
      if (st % 2 === 0) this.hat(t, 0.11, 0.15);
      if (st === 4 || st === 12) this.clap(t);
      this.arp(t, chord, st, 1, 0.032, this.g.extra);
    }
    // Capa de recta final
    if (!intro && lvl >= 3) {
      if (bar % 4 === 0 && st === 0) this.crash(t);
      if (st === 0 || st === 8) this.stab(t, chord);
      if (st === 2 || st === 10) this.tom(t, 150);
      if (st === 6 || st === 14) this.tom(t, 122);
    }
    // Subida de tensión antes de cambiar de sección
    if (!intro && (bar === 7 || bar === 15) && st === 0) this.riser(t, 0.8);

    // Bajo
    if (!intro || bar >= 2) {
      const pat = bar >= 12 ? BASS_B : (bar % 2 ? BASS_C : BASS_A);
      const tok = pat[st];
      if (tok) {
        const off = tok === 1 ? 0 : tok === 2 ? 12 : 7;
        this.bass(t, chord.root + off, tok === 2 ? 0.1 : 0.16, st % 4 === 0 ? 0.23 : 0.19);
      }
    }
    // Arpegio (siempre presente; más fuerte en la introducción)
    this.arp(t, chord, st, 0, intro ? 0.05 : 0.036);
    // Campanillas celestiales del mundo "En las nubes"
    if (this.sky) {
      if (st % 4 === 0) this.bell(t, chord.tones[st % 3] + 24, 0.055);
      else if (st % 4 === 2) this.bell(t, chord.tones[(st + 1) % 3] + 36, 0.032);
      if (bar >= 12 && st === 8) this.bell(t, chord.tones[0] + 36, 0.05);
    }
    // Melodía
    if (!intro) {
      const n = SONG_LEAD[bar][st];
      if (n) {
        this.lead(t, n, st % 4 === 0 ? 0.22 : 0.16);
        if (lvl >= 2) this.lead(t, n + 12, 0.1, 0.03);
      }
    }
  },
  // ----- Instrumentos -----
  kick(t, v = 1) {
    Sound.toneAt(t, { freq: 170, to: 46, dur: 0.24, type: 'sine', vol: 0.6 * v, attack: 0.004, dest: this.g.drums });
    Sound.toneAt(t, { freq: 90, to: 40, dur: 0.1, type: 'triangle', vol: 0.18 * v, attack: 0.002, dest: this.g.drums });
    Sound.noiseAt(t, { dur: 0.025, vol: 0.16 * v, type: 'highpass', freq: 2600, q: 0.7, attack: 0, dest: this.g.drums });
  },
  snare(t, v = 1, short = 0) {
    Sound.noiseAt(t, { dur: 0.14 - short, vol: 0.3 * v, type: 'bandpass', freq: 1900, q: 0.7, dest: this.g.drums });
    Sound.noiseAt(t, { dur: 0.05, vol: 0.14 * v, type: 'highpass', freq: 4200, q: 0.7, dest: this.g.drums });
    Sound.toneAt(t, { freq: 200, to: 150, dur: 0.09, type: 'triangle', vol: 0.2 * v, attack: 0.003, dest: this.g.drums });
  },
  hat(t, vol = 0.1, dur = 0.035) {
    Sound.noiseAt(t, { dur, vol, type: 'highpass', freq: 7600, q: 0.9, attack: 0.001, dest: this.g.drums });
  },
  clap(t) {
    for (let i = 0; i < 3; i++) Sound.noiseAt(t + i * 0.012, { dur: 0.02, vol: 0.13, type: 'bandpass', freq: 1400, q: 1.2, attack: 0, dest: this.g.extra });
    Sound.noiseAt(t + 0.036, { dur: 0.11, vol: 0.13, type: 'bandpass', freq: 1200, q: 1, dest: this.g.extra });
  },
  tom(t, freq) {
    Sound.toneAt(t, { freq, to: freq * 0.55, dur: 0.14, type: 'sine', vol: 0.26, attack: 0.004, dest: this.g.final });
  },
  crash(t) {
    Sound.noiseAt(t, { dur: 0.75, vol: 0.13, type: 'highpass', freq: 4800, q: 0.6, dest: this.g.final });
  },
  bass(t, midi, dur = 0.16, vol = 0.22) {
    const f = mtof(midi);
    Sound.toneAt(t, { freq: f, dur, type: 'sawtooth', vol, attack: 0.006, hold: dur * 0.35, filter: { type: 'lowpass', freq: 1500, to: 300, q: 6, dur }, dest: this.g.bass });
    Sound.toneAt(t, { freq: f / 2, dur: dur * 0.9, type: 'sine', vol: vol * 0.6, attack: 0.008, dest: this.g.bass });
  },
  lead(t, midi, dur = 0.16, vol = 0.075) {
    const f = mtof(midi);
    Sound.toneAt(t, { freq: f, dur, type: 'square', vol: vol * 0.55, attack: 0.006, hold: dur * 0.3, filter: { type: 'lowpass', freq: 2800, to: 1200, q: 2, dur }, dest: this.g.lead });
    Sound.toneAt(t, { freq: f, dur: dur * 1.1, type: 'triangle', vol, attack: 0.006, dest: this.g.lead });
    Sound.toneAt(t + 0.15, { freq: f, dur: dur * 0.8, type: 'triangle', vol: vol * 0.32, attack: 0.01, dest: this.g.lead });
  },
  bell(t, midi, vol = 0.05) {
    const f = mtof(midi);
    Sound.toneAt(t, { freq: f, dur: 0.5, type: 'sine', vol, attack: 0.004, hold: 0.03, dest: this.g.sky });
    Sound.toneAt(t, { freq: f * 2.76, dur: 0.22, type: 'triangle', vol: vol * 0.3, attack: 0.003, dest: this.g.sky });
  },
  arp(t, chord, idx, oct, vol, layer) {
    const note = chord.tones[ARP_SEQ[idx] % chord.tones.length] + 12 + oct * 12;
    Sound.toneAt(t, { freq: mtof(note), dur: 0.1, type: 'triangle', vol, attack: 0.004, hold: 0.03, dest: layer || this.g.arp });
  },
  stab(t, chord) {
    for (const n of chord.tones) {
      Sound.toneAt(t, { freq: mtof(n + 12), dur: 0.16, type: 'sawtooth', vol: 0.035, attack: 0.006, hold: 0.05, filter: { type: 'lowpass', freq: 2400, to: 900, q: 2, dur: 0.16 }, dest: this.g.final });
    }
  },
  riser(t, dur = 0.8) {
    Sound.noiseAt(t, { dur, vol: 0.09, type: 'bandpass', freq: 500, to: 5200, q: 1.6, attack: 0.2, dest: this.g.final });
    Sound.toneAt(t, { freq: 220, to: 880, dur, type: 'sawtooth', vol: 0.035, attack: 0.25, filter: { type: 'lowpass', freq: 600, to: 3000, q: 2, dur }, dest: this.g.final });
  },

  // Fanfarria original de victoria (suena por el canal de música)
  victory() {
    if (Sound.muted) return;
    Sound.init();
    if (!Sound.ctx) return;
    const c = Sound.ctx, t0 = c.currentTime + 0.06, bus = Sound.buses.music;
    const brass = (tt, midi, dur, vol = 0.15) => {
      const f = mtof(midi);
      Sound.toneAt(tt, { freq: f, dur, type: 'sawtooth', vol, attack: 0.012, hold: dur * 0.55, filter: { type: 'lowpass', freq: 2800, to: 1300, q: 1.2, dur }, dest: bus });
      Sound.toneAt(tt, { freq: f * 1.006, dur, type: 'square', vol: vol * 0.45, attack: 0.012, hold: dur * 0.55, filter: { type: 'lowpass', freq: 2200, q: 1, dur }, dest: bus });
      Sound.toneAt(tt, { freq: f / 2, dur, type: 'triangle', vol: vol * 0.5, attack: 0.015, dest: bus });
    };
    // do, mi, sol, do' (¡victoria!) y respuesta breve hasta la nota final
    const fan = [[0, 72, 0.11], [0.11, 76, 0.11], [0.22, 79, 0.11], [0.33, 84, 0.3], [0.68, 79, 0.12], [0.8, 84, 0.16], [0.98, 88, 0.55]];
    for (const [dt, n, dur] of fan) {
      brass(t0 + dt, n, dur);
      if (dt === 0.33 || dt === 0.98) { brass(t0 + dt, n - 4, dur, 0.08); brass(t0 + dt, n - 9, dur, 0.07); }
    }
    // Percusión de victoria
    Sound.toneAt(t0 + 0.33, { freq: 160, to: 46, dur: 0.26, type: 'sine', vol: 0.45, attack: 0.004, dest: bus });
    Sound.toneAt(t0 + 0.98, { freq: 170, to: 44, dur: 0.35, type: 'sine', vol: 0.5, attack: 0.004, dest: bus });
    Sound.noiseAt(t0 + 0.33, { dur: 0.16, vol: 0.2, type: 'bandpass', freq: 1900, q: 0.7, dest: bus });
    Sound.noiseAt(t0 + 0.98, { dur: 0.9, vol: 0.12, type: 'highpass', freq: 4600, q: 0.6, dest: bus });
    // Redoble de caja antes del acorde final + destellos
    for (let i = 0; i < 6; i++) Sound.noiseAt(t0 + 0.68 + i * 0.05, { dur: 0.05, vol: 0.07 + i * 0.02, type: 'bandpass', freq: 2000, q: 0.8, attack: 0.002, dest: bus });
    [96, 100, 103, 108].forEach((n, i) => Sound.toneAt(t0 + 1.0 + i * 0.07, { freq: mtof(n), dur: 0.3, type: 'triangle', vol: 0.045, dest: bus }));
  },
};

/* ---------- Audio en directo: bucles de estado, fin del escudo e intensidad de la música ---------- */
const AudioLive = {
  nextLoop: [0, 0], prevShield: [0, 0], skyWind: 0, skyChime: 0, skyThunder: 0,
  frame(now) {
    if (!Sound.ok() || !lastState || !room || room.phase !== 'race') return;
    const ps = lastState.players || [];
    for (let s = 0; s < 2; s++) {
      const p = ps[s];
      if (!p) { this.prevShield[s] = 0; continue; }
      const near = s === mySlot ? 1 : 0.7;
      // El escudo se acaba: sonido de energía que se apaga
      const sh = p.shieldMs || 0;
      if (this.prevShield[s] > 0 && sh <= 0 && !p.finished) sfx.shieldExpire(near);
      this.prevShield[s] = sh;
      if (p.bubbleMs > 0) {
        if (now >= this.nextLoop[s]) { sfx.bubbleLoop(near); this.nextLoop[s] = now + 340; }
      } else if (p.frozenMs > 0) {
        if (now >= this.nextLoop[s]) { sfx.freezeLoop(near); this.nextLoop[s] = now + 380; }
      } else if (p.shieldMs > 0) {
        if (now >= this.nextLoop[s]) { sfx.shieldLoop(near); this.nextLoop[s] = now + 520; }
      }
    }
    // Ambiente del mundo cielo: viento, campanillas y trueno en la tormenta final
    if (race && race.world === 'sky') {
      if (!this.skyWind || now >= this.skyWind) { sfx.skyWind(); this.skyWind = now + 1100 + Math.random() * 700; }
      if (!this.skyChime || now >= this.skyChime) { if (Math.random() < 0.75) sfx.skyChime(); this.skyChime = now + 1300 + Math.random() * 1100; }
      const leadX = Math.max(ps[0] ? ps[0].x : 0, ps[1] ? ps[1].x : 0);
      const len = race.length || 19000;
      if (leadX >= len - 3600 && (!this.skyThunder || now >= this.skyThunder)) { sfx.thunder(); this.skyThunder = now + 3800 + Math.random() * 3200; }
    }
  },
};

// Elige la intensidad musical según la carrera: 1 normal, 2 competencia cercana, 3 recta final
function updateMusicIntensity() {
  if (!race || !lastState || !room || room.phase !== 'race') return;
  const len = race.length || 19000;
  const a = lastState.players && lastState.players[0], b = lastState.players && lastState.players[1];
  let lead = 0, gap = 99999;
  if (a) lead = Math.max(lead, a.x / len);
  if (b) lead = Math.max(lead, b.x / len);
  if (a && b) gap = Math.abs(a.x - b.x);
  let lvl = 1;
  if (gap < 700) lvl = 2;
  if (lead >= 0.5) lvl = Math.max(lvl, 2);
  if (lead >= 0.8) lvl = 3;
  // La tormenta final del mundo cielo siempre suena al máximo
  if (race.world === 'sky') {
    const leadX = Math.max(a ? a.x : 0, b ? b.x : 0);
    if (leadX >= len - 3800) lvl = 3;
  }
  Music.setIntensity(lvl);
}
