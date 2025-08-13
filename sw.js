const CACHE_NAME = 'agrovale-epi-cache-v1';
const OFFLINE_URL = 'offline.html';
const ASSETS = [
  './',
  './index.html',
  './styles.css',
  './app.js',
  './manifest.json',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './offline.html'
];

self.addEventListener('install', (ev) => {
  ev.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener('activate', (ev) => {
  ev.waitUntil(
    caches.keys().then(keys => Promise.all(
      keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k))
    ))
  );
  self.clients.claim();
});

// Estratégia: network-first para navegação; cache-first para assets
self.addEventListener('fetch', (ev) => {
  const req = ev.request;

  const isHTML = req.mode === 'navigate' ||
    (req.method === 'GET' && req.headers.get('accept')?.includes('text/html'));

  if (isHTML) {
    ev.respondWith(
      fetch(req).then(res => {
        const copy = res.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, copy));
        return res;
      }).catch(() =>
        caches.match(req).then(res => res || caches.match(OFFLINE_URL))
      )
    );
    return;
  }

  // assets: cache primeiro, depois rede
  ev.respondWith(
    caches.match(req).then(res => res || fetch(req).then(netRes => {
      if (req.url.startsWith(self.location.origin)) {
        const clone = netRes.clone();
        caches.open(CACHE_NAME).then(c => c.put(req, clone));
      }
      return netRes;
    }))
  );
});
