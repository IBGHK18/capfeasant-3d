self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open('capfeasant-v1').then((cache) => {
      return cache.addAll([
        './',
        './index.html',
        './manifest.json',
        './player.png',
        './cop.png',
        './flour.png',
        './car.png',
        './meadow.jpg'
      ]);
    })
  );
});

self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((r) => r || fetch(e.request))
  );
});
