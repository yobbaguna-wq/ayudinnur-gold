// Utamakan versi terbaru dari internet; kalau tidak ada internet, pakai simpanan di HP.
const NAMA = 'ayudinnur-gold';
const ISI = ['./', 'index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];
self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(caches.open(NAMA).then(c => c.addAll(ISI)));
});
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const font = /^https:\/\/fonts\.(googleapis|gstatic)\.com\//.test(e.request.url);
  if (!font && !e.request.url.startsWith(self.registration.scope)) return;
  e.respondWith((async () => {
    const c = await caches.open(NAMA);
    const ada = await c.match(e.request, { ignoreSearch: !font });
    if (font && ada) return ada;
    try {
      const r = await fetch(e.request, font ? {} : { cache: 'no-cache' });
      if (r.ok || r.type === 'opaque') await c.put(e.request, r.clone());
      return r;
    } catch (err) {
      return ada || Response.error();
    }
  })());
});
