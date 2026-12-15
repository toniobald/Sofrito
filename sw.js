/* Service worker: guarda la app (código, fuentes e iconos) para que funcione sin conexión. Nunca guarda tus datos.
   Sube VERSION cuando cambie cualquier archivo. */
var VERSION = "lar-42";
var CACHE = "sofrito-" + VERSION;
var SHELL = ["./", "index.html", "css/app.css", "css/lar.css", "js/data.js", "js/recetas.js", "js/engine.js", "js/feedback.js", "js/nube.js", "js/ia.js", "js/sueno.js", "js/brasa.js", "js/compa.js", "js/app.js", "manifest.webmanifest",
  "icon-180.png", "icon-192.png", "icon-512.png", "fonts/instrument-serif-latin.woff2", "fonts/instrument-serif-italic-latin.woff2", "fonts/dm-sans-latin.woff2", "fonts/geist-mono-latin.woff2", "fonts/bodoni-moda.woff2", "fonts/bodoni-moda-italic.woff2", "fonts/hanken-grotesk.woff2", "fonts/dm-mono.woff2"];

self.addEventListener("install", function (e) {
  e.waitUntil(caches.open(CACHE).then(function (c) { return c.addAll(SHELL.map(function (u) { return new Request(u, { cache: "reload" }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (keys) {
    return Promise.all(keys.filter(function (k) { return k !== CACHE; }).map(function (k) { return caches.delete(k); }));
  }).then(function () { return self.clients.claim(); }));
});
/* Red primero (así ves siempre la última versión) y caché si no hay conexión.
   cache "no-cache": pregunta siempre a GitHub si hay algo nuevo en vez de fiarse de la caché del navegador (hasta 10 min en Pages) */
self.addEventListener("fetch", function (e) {
  var req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  var fresca = req.mode === "navigate" ? new Request(req.url, { cache: "no-cache", credentials: "same-origin" }) : new Request(req, { cache: "no-cache" });
  e.respondWith(fetch(fresca).then(function (r) {
    if (r && r.ok) { var copy = r.clone(); caches.open(CACHE).then(function (c) { c.put(req, copy); }); }
    return r;
  }).catch(function () {
    return caches.match(req).then(function (hit) { return hit || (req.mode === "navigate" ? caches.match("index.html") : undefined); });
  }));
});
self.addEventListener("message", function (e) { if (e.data === "version") e.source.postMessage({ version: VERSION }); });

/* Avisos push (los manda avisos.yml desde tu repo privado) */
self.addEventListener("push", function (e) {
  var d = {}; try { d = e.data ? e.data.json() : {}; } catch (x) { d = { body: e.data && e.data.text() }; }
  e.waitUntil(self.registration.showNotification(d.title || "Sofrito", {
    body: d.body || "", icon: "icon-192.png", badge: "icon-192.png", tag: d.key || undefined, data: { tab: d.tab || "hoy" }
  }));
});
self.addEventListener("notificationclick", function (e) {
  e.notification.close();
  var tab = (e.notification.data && e.notification.data.tab) || "hoy", url = new URL("./?tab=" + tab, self.registration.scope).href;
  e.waitUntil(self.clients.matchAll({ type: "window", includeUncontrolled: true }).then(function (cs) {
    for (var i = 0; i < cs.length; i++) if ("focus" in cs[i]) { cs[i].postMessage({ tab: tab }); return cs[i].focus(); }
    return self.clients.openWindow(url);
  }));
});
