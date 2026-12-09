/* Service worker: guarda la app (código, fuentes e iconos) para que funcione sin conexión. Nunca guarda tus datos.
   Sube VERSION cuando cambie cualquier archivo. */
var VERSION = "fuego-5";
var CACHE = "sofrito-" + VERSION;
var SHELL = ["./", "index.html", "css/app.css", "js/data.js", "js/engine.js", "js/feedback.js", "js/nube.js", "js/app.js", "manifest.webmanifest",
  "icon-180.png", "icon-192.png", "icon-512.png", "fonts/instrument-serif-latin.woff2", "fonts/instrument-serif-italic-latin.woff2", "fonts/dm-sans-latin.woff2", "fonts/geist-mono-latin.woff2"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* Red primero (así ves siempre la última versión) y caché si no hay conexión */
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(function (r) {
    if (r && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
    return r;
  }).catch(function () {
    return caches.match(req).then(function (hit) { return hit || (req.mode === "navigate" ? caches.match("index.html") : undefined); });
  }));
});
