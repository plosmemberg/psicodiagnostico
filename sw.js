/* Entrenamiento normativo · funciona sin conexión. Primero pide a la red (así llegan las versiones nuevas) y, si no hay
   conexión, usa lo guardado. Al instalarse guarda todo lo que la app necesita. */
const CACHE = 'entrenamiento-normativo-v5';
const ARCHIVOS = ['./', 'index.html', 'banco.json', 'retratos.json', 'manifest.webmanifest',
  'fuentes/terminal.woff2', 'fuentes/plex.woff2', 'fuentes/plex-600.woff2',
  'iconos/icono-192.png', 'iconos/icono-512.png', 'iconos/apple-touch-icon.png', 'iconos/icono-recortable-512.png', 'qr.js'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(ARCHIVOS)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copia)); return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || caches.match('index.html'))));
});
