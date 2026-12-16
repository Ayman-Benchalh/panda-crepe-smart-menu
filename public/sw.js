const cacheName = 'panda-menu-dev';
const assets = [];
const assetPaths = new Set(assets);

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache =>
    cache.addAll(assets.map(url => new Request(url, { cache: 'reload' }))),
  ));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const names = await caches.keys();
    await Promise.all(names.filter(name => name.startsWith('panda-menu-') && name !== cacheName).map(name => caches.delete(name)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data?.type === 'activate-update') event.waitUntil(self.skipWaiting());
});

self.addEventListener('fetch', event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (request.mode === 'navigate') {
    event.respondWith((async () => {
      try {
        const response = await fetch(request, { cache: 'no-store' });
        if (response.status < 500) return response;
      } catch { /* Use the complete offline build. */ }
      return (await caches.open(cacheName)).match('/index.html').then(page => page ?? Response.error());
    })());
  } else if (assetPaths.has(url.pathname)) {
    event.respondWith(caches.open(cacheName).then(cache =>
      cache.match(url.pathname).then(response => response ?? fetch(request)),
    ));
  }
});
