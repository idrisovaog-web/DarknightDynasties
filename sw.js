const CACHE_NAME = 'dark-dynasties-v1';
const ASSETS = [
    './index_v10.html',
    'https://fonts.googleapis.com/css2?family=Philosopher:wght@400;700&display=swap'
];
self.addEventListener('install', e => {
    e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS)));
});
self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(r => r || fetch(e.request))
    );
});
