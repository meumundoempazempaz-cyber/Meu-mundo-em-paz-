const CACHE = 'mmp-v1';
http://self.addEventListener('install', e => {
http://e.waitUntil(caches.open(CACHE).then(c => http://c.addAll(['/', '/index.html', '/manifest.json'])).catch(() => {}));
http://self.skipWaiting();
});
http://self.addEventListener('activate', e => http://e.waitUntil(clients.claim()));
http://self.addEventListener('fetch', e => {
http://e.respondWith(fetch(e.request).catch(() => http://caches.match(e.request)));
});
