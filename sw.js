var CACHE = 'fakeos-v1';
var ASSETS = ['./', './index.html', './manifest.webmanifest', './icon-192.png', './icon-512.png'];

self.addEventListener('install', function (e) {
  e.waitUntil(
    caches.open(CACHE).then(function (c) { return c.addAll(ASSETS); }).catch(function () {})
  );
  self.skipWaiting();
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (namen) {
      return Promise.all(namen.filter(function (n) { return n !== CACHE; }).map(function (n) { return caches.delete(n); }));
    })
  );
  self.clients.claim();
});

self.addEventListener('fetch', function (e) {
  if (e.request.method !== 'GET') { return; }
  e.respondWith(
    caches.match(e.request).then(function (getroffen) {
      if (getroffen) { return getroffen; }
      return fetch(e.request).then(function (antwort) {
        var kopie = antwort.clone();
        caches.open(CACHE).then(function (c) { c.put(e.request, kopie); }).catch(function () {});
        return antwort;
      }).catch(function () { return caches.match('./index.html'); });
    })
  );
});