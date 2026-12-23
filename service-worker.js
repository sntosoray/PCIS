const CACHE_NAME = 'pcis-pwa-v1';
const APP_SHELL = ['./', './index.html', './manifest.webmanifest', './icons/pcis-192.png', './icons/pcis-512.png', './icons/pcis-maskable-512.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key !== CACHE_NAME).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  // App shell: cache-first for same-origin static files; network fallback for navigation.
  if (url.origin === self.location.origin) {
    if (request.mode === 'navigate') {
      event.respondWith(fetch(request).then(response => {
        const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put('./index.html', copy)); return response;
      }).catch(() => caches.match('./index.html')));
    } else {
      event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
        if (response.ok) { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(request, copy)); }
        return response;
      })));
    }
    return;
  }
  // Cache the SheetJS CDN asset after a successful online load, so it may be reused offline later.
  if (url.hostname === 'cdn.jsdelivr.net' && url.pathname.includes('/xlsx/')) {
    event.respondWith(caches.match(request).then(cached => cached || fetch(request).then(response => {
      if (response.ok || response.type === 'opaque') { const copy = response.clone(); caches.open(CACHE_NAME).then(cache => cache.put(request, copy)); }
      return response;
    })));
  }
});
