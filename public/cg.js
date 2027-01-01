// Capa del SDK de CrazyGames (v3).
// Fuera de CrazyGames todo funciona en modo local: las funciones no hacen nada y no dan errores.
const CG = (() => {
  const SDK_URL = 'https://sdk.crazygames.com/crazygames-sdk-v3.js';
  const params = new URLSearchParams(location.search);
  const host = location.hostname || '';
  let ancestors = '';
  try {
    ancestors = (location.ancestorOrigins && location.ancestorOrigins.length)
      ? Array.from(location.ancestorOrigins).join(' ')
      : (document.referrer || '');
  } catch { ancestors = ''; }
  // ¿Estamos dentro de CrazyGames? (dominio propio de CrazyGames, iframe suyo, o ?cg=1 para probar)
  const portal = /(^|\.)crazygames\.com$/i.test(host) || /crazygames\.com/i.test(ancestors) || params.has('cg');

  let sdk = null;
  let initPromise = null;
  const settings = { muteAudio: false, disableChat: false };
  let instantMultiplayer = false;
  let adsBlocked = false; // anuncios desactivados (Basic Launch, modo niños, sin conexión) o bloqueados por adblock
  let locale = '';
  let user = null;
  let inviteParams = null;
  const joinListeners = [];
  const settingsListeners = [];

  const loadScript = () => new Promise((resolve) => {
    if (window.CrazyGames) { resolve(true); return; }
    const s = document.createElement('script');
    s.src = SDK_URL;
    s.async = true;
    s.onload = () => resolve(true);
    s.onerror = () => resolve(false);
    document.head.appendChild(s);
    setTimeout(() => resolve(!!window.CrazyGames), 6000);
  });

  function applySettings(next) {
    if (next && typeof next === 'object') {
      if (typeof next.muteAudio === 'boolean') settings.muteAudio = next.muteAudio;
      if (typeof next.disableChat === 'boolean') settings.disableChat = next.disableChat;
    }
    for (const fn of settingsListeners) { try { fn(settings); } catch { /* ignorar */ } }
  }

  function init() {
    if (initPromise) return initPromise;
    initPromise = (async () => {
      if (!portal) return false;
      if (!window.CrazyGames) await loadScript();
      const api = window.CrazyGames && window.CrazyGames.SDK;
      if (!api) return false;
      try { await api.init(); } catch { /* seguir con lo que haya */ }
      sdk = api;
      try { if (api.game && api.game.settings) applySettings(api.game.settings); } catch { /* ignorar */ }
      try {
        if (api.game && typeof api.game.addSettingsChangeListener === 'function') {
          api.game.addSettingsChangeListener((s) => applySettings(s));
        }
      } catch { /* ignorar */ }
      try { instantMultiplayer = !!(api.game && api.game.isInstantMultiplayer); } catch { /* ignorar */ }
      try { locale = String((api.user && api.user.systemInfo && api.user.systemInfo.locale) || ''); } catch { /* ignorar */ }
      try { inviteParams = (api.game && api.game.inviteParams) || null; } catch { /* ignorar */ }
      try {
        if (api.game && typeof api.game.addJoinRoomListener === 'function') {
          api.game.addJoinRoomListener((p) => {
            inviteParams = p || inviteParams;
            for (const fn of joinListeners) { try { fn(p); } catch { /* ignorar */ } }
          });
        }
      } catch { /* ignorar */ }
      try {
        if (api.user && typeof api.user.getUser === 'function' && api.user.isUserAccountAvailable !== false) {
          Promise.resolve(api.user.getUser()).then((u) => { user = u || null; updateNameFromUser(); }).catch(() => {});
        }
      } catch { /* ignorar */ }
      return true;
    })();
    return initPromise;
  }

  let onUser = null;
  function updateNameFromUser() { if (onUser) { try { onUser(user); } catch { /* ignorar */ } } }

  const call = (fn) => { try { return fn(); } catch { return undefined; } };

  return {
    init,
    isPortal: () => portal,
    available: () => !!sdk,
    loadingStart: () => call(() => sdk && sdk.game.loadingStart()),
    loadingStop: () => call(() => sdk && sdk.game.loadingStop()),
    gameplayStart: () => call(() => sdk && sdk.game.gameplayStart()),
    gameplayStop: () => call(() => sdk && sdk.game.gameplayStop()),
    muted: () => !!settings.muteAudio,
    adsDisabled: () => adsBlocked,
    // Pregunta al SDK si hay un bloqueador de anuncios activo (los recompensados no se pueden mostrar)
    checkAdblock: async () => {
      if (!sdk || !sdk.ad || typeof sdk.ad.hasAdblock !== 'function') return false;
      try { if (await sdk.ad.hasAdblock()) adsBlocked = true; } catch { /* ignorar */ }
      return adsBlocked;
    },
    chatDisabled: () => !!settings.disableChat,
    getLocale: () => locale,
    getUser: () => user,
    onUser: (fn) => { if (typeof fn === 'function') onUser = fn; },
    inviteParams: () => inviteParams,
    onJoinRoom: (fn) => { if (typeof fn === 'function') joinListeners.push(fn); },
    onSettingsChange: (fn) => { if (typeof fn === 'function') settingsListeners.push(fn); },
    instantMultiplayer: () => instantMultiplayer,
    updateRoom: (info) => call(() => sdk && sdk.game.updateRoom(info)),
    leftRoom: () => call(() => sdk && sdk.game.leftRoom()),
    inviteLink: (info) => {
      try { return sdk && sdk.game && typeof sdk.game.inviteLink === 'function' ? sdk.game.inviteLink(info) : null; } catch { return null; }
    },
    // Anuncios: midgame (entre partidas) o rewarded (el jugador lo pide a cambio de un premio)
    requestAd(type, cb) {
      const c = cb || {};
      const fail = (e) => {
        const code = e && typeof e === 'object' ? e.code : e;
        if (code === 'adsDisabled' || code === 'adblock') adsBlocked = true;
        try { if (c.error) c.error(e || 'unavailable'); } catch { /* ignorar */ }
      };
      if (!sdk || !sdk.ad || typeof sdk.ad.requestAd !== 'function') { setTimeout(() => fail('unavailable'), 0); return; }
      try {
        sdk.ad.requestAd(type, {
          adStarted: () => { try { if (c.started) c.started(); } catch { /* ignorar */ } },
          adFinished: () => { try { if (c.finished) c.finished(); } catch { /* ignorar */ } },
          adError: (e) => fail(e),
        });
      } catch (e) { setTimeout(() => fail('error'), 0); }
    },
  };
})();
