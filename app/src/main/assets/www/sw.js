// Girounivers · service worker: primero la red (siempre la última versión) y, sin conexión, lo guardado.
// Ya no hace falta cambiar el número de versión al publicar.
const V = 'girounivers-auto';
const FILES = ['./', 'index.html', 'manifest.webmanifest', 'css/app.css', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/apple-touch-icon.png',
  'js/i18n.js', 'js/astro.js', 'js/data.js', 'js/messier.js', 'js/groups.js', 'js/texts.js', 'js/extra.js', 'js/theory-data.js', 'js/theory-data2.js', 'js/theory.js', 'js/polish.js', 'js/util.js', 'js/store.js', 'js/photoui.js', 'js/sky.js', 'js/solar.js', 'js/catalog.js', 'js/challenges.js', 'js/agenda.js', 'js/weather.js', 'js/luz.js', 'js/notify.js', 'js/main.js'];
self.addEventListener('install', e => e.waitUntil(
  caches.open(V).then(c => Promise.allSettled(FILES.map(f => fetch(new Request(f, { cache: 'reload' })).then(r => { if (r.ok) return c.put(f, r); })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== V).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request, { cache: 'no-cache' })
    .then(r => { if (r.ok) { const c = r.clone(); caches.open(V).then(x => x.put(e.request, c)); } return r; })
    .catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('index.html') : Response.error()))));
});
