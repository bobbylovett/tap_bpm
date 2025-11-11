const CACHE_NAME = "tap-bpm-v3";
const ASSETS = [
  "./",
  "./index.html",
  "./manifest.webmanifest?v=3",
  "./icon-192-v3.png",
  "./icon-512-v3.png",
  "./apple-touch-icon-180-v3.png"
];
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))));
});
self.addEventListener("fetch", (e) => {
  e.respondWith(caches.match(e.request).then((res) => res || fetch(e.request)));
});
