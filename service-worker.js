
const CACHE_NAME = 'coachbox-v1';
const ASSETS = [
  '/',
  '/index.html',
  '/styles.css',
  '/app.js',
  '/manifest.json'
];

self.addEventListener('install', (e)=> {
  e.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS)));
});

self.addEventListener('activate', (e)=> {
  e.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', (e)=> {
  e.respondWith(
    caches.match(e.request).then(resp => {
      return resp || fetch(e.request).catch(()=> {
        // fallback for navigations
        if (e.request.mode === 'navigate') return caches.match('/index.html');
      });
    })
  );
});
