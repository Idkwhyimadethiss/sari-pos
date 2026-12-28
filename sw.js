const C='sari-gh-v1';
const A=['./','./index.html','./manifest.json','./icon.svg','https://jsdelivr.net'];
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>c.addAll(A)));});
self.addEventListener('fetch',e=>e.respondWith(caches.match(e.request).then(r=>r||fetch(e.request))));
