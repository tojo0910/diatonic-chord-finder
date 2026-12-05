const prefix = 'diatonic-chord-finder-v';
const cacheName = prefix + '3';
const files = ['./', './index.html', './style.css', './app.mjs?v=3', './theory.mjs?v=3',
  './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(files.map(file => new Request(file, {cache: 'reload'})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const obsolete = (await caches.keys()).filter(name => name.startsWith(prefix) && name !== cacheName);
    await self.clients.claim();
    if (obsolete.length) {
      const windows = await self.clients.matchAll({type: 'window'});
      for (const client of windows) client.navigate(client.url).catch(() => {});
      await Promise.all(obsolete.map(name => caches.delete(name)));
    }
  })());
});

self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(cacheName);
    const cached = await cache.match(event.request, {ignoreSearch: event.request.mode === 'navigate'});
    return cached || fetch(event.request);
  })());
});
