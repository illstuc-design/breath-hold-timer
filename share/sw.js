// 一度開いたら、ネットなしでも開けるようにする。中身を変えた時は CACHE の名前を変える。
const CACHE = 'bht-share-1.0';
const FILES = ['./', 'index.html'].concat(Array.from({ length: 30 }, (_, i) => 'audio/' + (i + 1) + '.m4a'));

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('bht-share-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.open(CACHE)
    .then(c => c.match(e.request, { ignoreSearch: true }))
    .then(hit => hit || fetch(e.request)));
});
