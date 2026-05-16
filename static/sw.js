const CACHE_NAME = 'pwa-chat-v2';
const urlsToCache = [
  '/',
  '/board',
  '/static/manifest.json',
  'https://www.gstatic.com/firebasejs/9.1.3/firebase-app-compat.js',
  'https://www.gstatic.com/firebasejs/9.1.3/firebase-database-compat.js'
];

// 安裝時快取資源
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      return cache.addAll(urlsToCache);
    })
  );
});

// 攔截請求，優先從快取讀取
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});

// 激活時清理舊快取
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(cacheNames => {
      return Promise.all(
        cacheNames.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))
      );
    })
  );
});