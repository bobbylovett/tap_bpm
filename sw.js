const CACHE_NAME = "tap-bpm-v4";
const BASE = "/tap_bpm";
const ASSETS = [
  BASE + "/",
  BASE + "/index.html",
  BASE + "/manifest.webmanifest?v=4",
  BASE + "/icon-192-v4.png",
  BASE + "/icon-512-v4.png",
  BASE + "/apple-touch-icon-180-v4.png",
  BASE + "/apple-touch-icon-167-v4.png",
  BASE + "/apple-touch-icon-152-v4.png",
  BASE + "/apple-touch-icon-120-v4.png"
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
