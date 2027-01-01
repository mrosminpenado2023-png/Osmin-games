// Service worker de Rescata tu Zapato: hace el juego instalable (PWA).
// El código y las páginas van primero a la red (para tener siempre la última versión).
// Las imágenes y la música se guardan en el teléfono para cargar más rápido.
// Solo se registra cuando el juego se abre en su propio dominio (no dentro de CrazyGames).
const CACHE = 'rys-v7';
const BASE = new URL('./', self.location.href); // carpeta donde vive sw.js (rutas relativas)
const SHELL = [
  './', 'index.html', 'style.css', 'cg.js', 'audio.js', 'sky.js', 'voice.js', 'game.js',
  'manifest.webmanifest',
  'assets/icons/icon-192.png', 'assets/icons/icon-512.png', 'assets/icons/apple-touch-icon.png',
];

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE).then((c) => c.addAll(SHELL)).catch(() => { /* si algo falla, sigue */ })
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return; // voz (WebRTC) y otros: sin caché
  if (url.pathname === '/ws') return;              // WebSocket: sin caché
  if (!url.pathname.startsWith(BASE.pathname)) return;
  const rel = url.pathname.slice(BASE.pathname.length);
  if (rel === 'sw.js') return;                     // el propio service worker: siempre de la red

  if (rel.startsWith('assets/')) {
    // Imágenes y música: caché primero; si no está, red y se guarda (solo respuestas completas)
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res && res.status === 200) {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
        }
        return res;
      }))
    );
    return;
  }

  // Código, estilos y páginas: red primero; si no hay internet, lo guardado
  e.respondWith(
    fetch(req).then((res) => {
      if (res && res.status === 200) {
        const copy = res.clone();
        caches.open(CACHE).then((c) => c.put(req, copy)).catch(() => {});
      }
      return res;
    }).catch(() =>
      caches.match(req).then((hit) => hit || (req.mode === 'navigate' ? caches.match('index.html') : null))
        .then((r) => r || new Response('Sin conexion', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } }))
    )
  );
});
