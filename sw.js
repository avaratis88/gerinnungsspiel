const CACHE = 'gz-v4';
const FILES = ['./', './index.html', './manifest.json?v=2', './icon-180.png?v=2', './icon-192.png?v=2', './icon-512.png?v=2', './icon-maskable.png?v=2', './fonts/ibm-plex-sans-latin.woff2', './fonts/ibm-plex-sans-latin-ext.woff2', './fonts/ibm-plex-sans-greek.woff2'];
self.addEventListener('install', e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('gz-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(fetch(e.request).then(r => { if (r.ok) { const copy = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); } return r; }).catch(() => caches.match(e.request)));
});
