// Cache only the fallback and its font. Never store briefs or API responses.
const cacheName = "aksara-offline-v4";
const font = "/fonts/geist.woff2";
self.addEventListener("install", event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([
    new Request("/offline.html", {cache:"reload"}), font
  ])));
});
self.addEventListener("activate", event => {
  event.waitUntil(Promise.all([
    caches.delete("aksara-offline-v1"),
    caches.delete("aksara-offline-v2"),
    caches.delete("aksara-offline-v3"),
    self.clients.claim()
  ]));
});
self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (request.destination === "font" && url.pathname === font) {
    event.respondWith(fetch(request).catch(() => caches.match(font, {cacheName})));
    return;
  }
  if (request.mode !== "navigate") return;
  event.respondWith(fetch(request).catch(async () =>
    (await caches.match("/offline.html", {cacheName})) || Response.error()
  ));
});
