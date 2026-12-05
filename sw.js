const cacheName='diatonic-chord-finder-v1';
self.addEventListener('install',event=>event.waitUntil(caches.open(cacheName).then(cache=>cache.addAll(['./','./index.html','./style.css','./app.mjs','./theory.mjs','./manifest.webmanifest','./icon-192.png','./icon-512.png']))));
self.addEventListener('activate',event=>event.waitUntil(self.clients.claim()));
self.addEventListener('fetch',event=>{if(event.request.method==='GET')event.respondWith(caches.open(cacheName).then(async cache=>await cache.match(event.request)||fetch(event.request)))});
