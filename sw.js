// SW SEMPRE NOVO - Nunca precisa mudar versão!
self.addEventListener("install", (e) => {
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  // Para o index.html - SEMPRE busca o novo na internet!
  if (e.request.url.includes("index.html") || e.request.url.endsWith("/")) {
    e.respondWith(
      fetch(e.request).then((res) => {
        let clone = res.clone();
        caches.open("paz-novo").then((c) => c.put(e.request, clone));
        return res;
      }).catch(() => caches.match(e.request))
    );
    return;
  }
  // Para o resto - tenta internet, se não der usa guardado
  e.respondWith(
    fetch(e.request).catch(() => caches.match(e.request))
  );
});
