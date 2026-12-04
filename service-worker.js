const CACHE_NAME = "freechat-v1";

const FILES = [
  "/FreeChat/",
  "/FreeChat/index.html",
  "/FreeChat/manifest.json"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(FILES))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});