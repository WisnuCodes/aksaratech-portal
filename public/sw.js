// Cache only the self-contained fallback. Never store briefs or API responses.
const cacheName = "aksara-offline-v1";
self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.add("/offline.html")));
});
self.addEventListener("activate", event => {
  event.waitUntil(self.clients.claim());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.mode !== "navigate" || new URL(request.url).origin !== self.location.origin) return;
  event.respondWith(fetch(request).catch(async () =>
    (await caches.match("/offline.html", {cacheName})) || Response.error()
  ));
});
