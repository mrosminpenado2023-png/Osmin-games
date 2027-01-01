// Rescata tu Zapato — chat de voz entre los dos jugadores (WebRTC directo)
// El servidor solo intercambia los mensajes de conexión; la voz viaja de un navegador a otro.
// No se graba ni se guarda nada. Si falla o no hay permiso, el juego sigue funcionando igual.

const RTC_CFG = { iceServers: [{ urls: 'stun:stun.l.google.com:19302' }, { urls: 'stun:stun1.l.google.com:19302' }] };

const Voice = {
  mySlot: null, state: 'off',       // off | requesting | ready | denied | unavailable | error
  mutedMic: false, ready: false, canVoice: false,
  peerReady: false, otherPid: null, link: 'idle', retries: 0,
  stream: null, pc: null, pendingIce: [], retryTimer: 0, tickAt: 0,
  speaking: { local: false, remote: false }, talkUntil: { local: 0, remote: 0 },
  tx: null, rx: null, anLocal: null, anRemote: null, meter: null, remoteMeter: null,
  onChange: null,

  notify() { if (this.onChange) this.onChange(); },
  send(data) { if (typeof send === 'function') send({ type: 'voice', data }); },
  setSlot(slot) { if (this.mySlot === slot) return; this.mySlot = slot; this.notify(); },

  // La sala cambió: nuevo rival, práctica o jugador que se fue
  onRoom(room) {
    if (!room || !room.players) return;
    const other = room.players[1 - (this.mySlot ?? 0)];
    const otherId = other && !other.isBot ? other.id : null;
    this.canVoice = !!otherId && !room.practice;
    if (otherId !== this.otherPid) {
      this.otherPid = otherId;
      this.peerReady = false;
      this.closePeer();
      this.link = 'idle';
      if (otherId && this.ready) this.send({ kind: 'hello', ready: true });
      this.notify();
    }
  },

  // Pide permiso y enciende el micrófono
  async enable() {
    if (this.state === 'ready' || this.state === 'requesting') return;
    if (typeof navigator === 'undefined' || !navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || typeof RTCPeerConnection === 'undefined') {
      this.state = 'unavailable'; this.notify(); return;
    }
    this.state = 'requesting'; this.notify();
    try {
      if (typeof Sound !== 'undefined') Sound.init();
      const stream = await navigator.mediaDevices.getUserMedia({
        video: false,
        audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true },
      });
      this.stream = stream;
      this.ready = true; this.state = 'ready'; this.mutedMic = false; this.retries = 0;
      this.setupMeter();
      this.send({ kind: 'hello', ready: true });
      this.notify();
    } catch (err) {
      this.ready = false; this.stream = null;
      const name = err && err.name;
      if (name === 'NotAllowedError' || name === 'SecurityError' || name === 'PermissionDeniedError') this.state = 'denied';
      else if (name === 'NotFoundError' || name === 'DevicesNotFoundError') this.state = 'unavailable';
      else this.state = 'error';
      this.notify();
    }
  },

  setupMeter() {
    try {
      const c = Sound.ctx;
      if (!c || !this.stream) return;
      this.tx = c.createMediaStreamSource(this.stream);
      this.anLocal = c.createAnalyser(); this.anLocal.fftSize = 512; this.anLocal.smoothingTimeConstant = 0.4;
      this.tx.connect(this.anLocal); // solo al medidor: el micro nunca va a los altavoces (sin eco)
      this.meter = new Float32Array(this.anLocal.fftSize);
    } catch { this.anLocal = null; }
  },

  // Un clic: enciende el micro o silencia / activa el micrófono
  toggleMic() {
    if (this.state === 'ready') { this.setMicOn(this.mutedMic); return; }
    this.enable();
  },
  setMicOn(on) {
    this.mutedMic = !on;
    if (this.stream) for (const t of this.stream.getAudioTracks()) t.enabled = on;
    if (!on) this.speaking.local = false;
    this.notify();
  },

  closePeer() {
    if (this.pc) {
      try { this.pc.onicecandidate = null; this.pc.ontrack = null; this.pc.onconnectionstatechange = null; this.pc.close(); } catch { /* ignorar */ }
    }
    this.pc = null; this.pendingIce = []; this.rx = null; this.anRemote = null; this.remoteMeter = null;
    this.speaking.remote = false;
  },

  // Apaga todo (al salir de la sala o al cerrar la conexión)
  reset() {
    clearTimeout(this.retryTimer); this.retryTimer = 0;
    this.ready = false; this.peerReady = false; this.state = 'off'; this.mutedMic = false;
    this.canVoice = false; this.otherPid = null; this.link = 'idle'; this.retries = 0;
    this.closePeer();
    if (this.stream) for (const t of this.stream.getTracks()) { try { t.stop(); } catch { /* ignorar */ } }
    this.stream = null; this.tx = null; this.anLocal = null; this.meter = null;
    this.speaking.local = false; this.speaking.remote = false;
    if (typeof Sound !== 'undefined' && Sound.setVoiceActive) Sound.setVoiceActive(false);
    this.notify();
  },

  // ----- Señales del otro jugador (llegan por el WebSocket del juego) -----
  onSignal(from, d) {
    if (!d || typeof d !== 'object') return;
    if (d.kind === 'hello') { this.onHello(d); return; }
    if (!this.ready) return;
    if (d.kind === 'offer') this.onOffer(d);
    else if (d.kind === 'answer') this.onAnswer(d);
    else if (d.kind === 'ice') this.onIce(d);
    else if (d.kind === 'bye') { this.peerReady = false; this.link = 'idle'; this.closePeer(); this.notify(); }
  },
  onHello(d) {
    this.peerReady = !!d.ready;
    if (!this.peerReady) { this.link = 'idle'; this.closePeer(); this.notify(); return; }
    // El jugador 1 (P1) siempre inicia la conexión para que no se crucen las ofertas
    if (this.ready && this.mySlot === 0) this.offer();
    this.notify();
  },
  makePeer() {
    const pc = new RTCPeerConnection(RTC_CFG);
    this.pc = pc; this.pendingIce = [];
    if (this.stream) for (const t of this.stream.getAudioTracks()) pc.addTrack(t, this.stream);
    pc.onicecandidate = (e) => { if (e.candidate) this.send({ kind: 'ice', candidate: e.candidate }); };
    pc.ontrack = (e) => {
      const stream = (e.streams && e.streams[0]) || new MediaStream([e.track]);
      this.attachRemote(stream);
    };
    pc.onconnectionstatechange = () => {
      this.link = pc.connectionState;
      if (pc.connectionState === 'failed') this.scheduleRetry(1200);
      else if (pc.connectionState === 'disconnected') this.scheduleRetry(2200);
      else if (pc.connectionState === 'connected') { this.retries = 0; clearTimeout(this.retryTimer); this.retryTimer = 0; }
      this.notify();
    };
    return pc;
  },
  attachRemote(stream) {
    try {
      const c = Sound.ctx;
      if (this.rx) { try { this.rx.disconnect(); } catch { /* ignorar */ } }
      if (c && Sound.buses && Sound.buses.voice) {
        // La voz del rival entra por el canal "Voz" del mezclador (volumen y silencio general)
        this.rx = c.createMediaStreamSource(stream);
        this.anRemote = c.createAnalyser(); this.anRemote.fftSize = 512; this.anRemote.smoothingTimeConstant = 0.4;
        this.rx.connect(Sound.buses.voice);
        this.rx.connect(this.anRemote);
        this.remoteMeter = new Float32Array(this.anRemote.fftSize);
      }
    } catch { /* sin medidor de voz, pero la conexión sigue */ }
    this.notify();
  },
  async offer() {
    if (!this.ready || !this.peerReady || this.mySlot !== 0) return;
    try {
      this.closePeer();
      const pc = this.makePeer();
      const off = await pc.createOffer();
      await pc.setLocalDescription(off);
      this.send({ kind: 'offer', sdp: pc.localDescription });
      this.notify();
    } catch { this.scheduleRetry(); }
  },
  async onOffer(d) {
    try {
      this.closePeer();
      const pc = this.makePeer();
      await pc.setRemoteDescription(d.sdp);
      await this.flushIce();
      const ans = await pc.createAnswer();
      await pc.setLocalDescription(ans);
      this.send({ kind: 'answer', sdp: pc.localDescription });
      this.peerReady = true;
      this.notify();
    } catch { this.notify(); }
  },
  async onAnswer(d) {
    if (!this.pc) return;
    try { await this.pc.setRemoteDescription(d.sdp); await this.flushIce(); this.notify(); } catch { /* ignorar */ }
  },
  async onIce(d) {
    if (!d.candidate) return;
    if (!this.pc || !this.pc.remoteDescription || !this.pc.remoteDescription.type) { this.pendingIce.push(d.candidate); return; }
    try { await this.pc.addIceCandidate(d.candidate); } catch { /* ignorar */ }
  },
  async flushIce() {
    const list = this.pendingIce.splice(0);
    for (const c of list) { try { await this.pc.addIceCandidate(c); } catch { /* ignorar */ } }
  },

  // Si la conexión se cae, prueba otra vez unas cuantas veces y avisa en pantalla
  scheduleRetry(delay = 1400) {
    clearTimeout(this.retryTimer);
    this.retryTimer = setTimeout(() => {
      this.retryTimer = 0;
      if (!this.ready || !this.peerReady || !this.canVoice) { this.notify(); return; }
      this.retries++;
      if (this.retries > 6) { this.link = 'failed'; this.notify(); return; }
      if (this.mySlot === 0) this.offer();
      else this.send({ kind: 'hello', ready: true });
      this.notify();
    }, delay);
    this.notify();
  },
  retrying() { return !!this.retryTimer; },

  // Detecta cuándo habla cada uno para el indicador y para bajar la música
  tick(now) {
    if (!this.ready || now - this.tickAt < 60) return;
    this.tickAt = now;
    const rms = (an, buf) => {
      if (!an || !buf) return 0;
      an.getFloatTimeDomainData(buf);
      let s = 0;
      for (let i = 0; i < buf.length; i++) s += buf[i] * buf[i];
      return Math.sqrt(s / buf.length);
    };
    const lr = this.mutedMic ? 0 : rms(this.anLocal, this.meter);
    const rr = this.link === 'connected' ? rms(this.anRemote, this.remoteMeter) : 0;
    if (lr > 0.025) this.talkUntil.local = now + 280;
    if (rr > 0.02) this.talkUntil.remote = now + 300;
    const wasL = this.speaking.local, wasR = this.speaking.remote;
    this.speaking.local = now < this.talkUntil.local;
    this.speaking.remote = now < this.talkUntil.remote;
    if (this.speaking.local || this.speaking.remote) Sound.setVoiceActive(true);
    else if (wasL || wasR) Sound.setVoiceActive(false);
    if ((this.speaking.local !== wasL || this.speaking.remote !== wasR) && typeof currentScreen !== 'undefined' && currentScreen === 'lobby' && this.onChange) this.onChange();
  },

  // ¿Está hablando el jugador de ese puesto? (para el HUD y el lobby)
  isTalking(slot) {
    if (this.mySlot == null) return false;
    return slot === this.mySlot ? this.speaking.local : (this.speaking.remote && this.link === 'connected');
  },
};
