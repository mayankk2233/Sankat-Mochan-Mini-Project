self.addEventListener("install", e => {
  e.waitUntil(
    caches.open("sankat-mochan-cache").then(cache =>
      cache.addAll(["/", "/index.html", "/assets/userpic.png"])
    )
  );
});

self.addEventListener("fetch", e => {
  e.respondWith(
    caches.match(e.request).then(response => response || fetch(e.request))
  );
});
