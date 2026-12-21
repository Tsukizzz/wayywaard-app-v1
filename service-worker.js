const CACHE_NAME = 'wayward-pwa-v35-scroll-handoff';
const APP_FILES = ['./', './index.html', './manifest.webmanifest', './wayward-background.mp3', './icons/icon-192-compass-v3.png', './icons/icon-512-compass-v3.png', './icons/icon-512-maskable-compass-v3.png', './icons/apple-touch-icon-compass-v3.png'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.addAll(APP_FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(Promise.all([caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith('wayward-pwa-') && key !== CACHE_NAME).map(key => caches.delete(key)))), self.clients.claim()]));
});
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(new URL(self.registration.scope).pathname)) return;
  const scopePath = new URL(self.registration.scope).pathname;
  const appNavigation = url.pathname === scopePath || url.pathname === scopePath + 'index.html';
  if (req.mode === 'navigate' && appNavigation) {
    event.respondWith((async () => {
      try {
        const res = await fetch(req);
        if (res.status >= 500) throw Error('App temporarily unavailable');
        if (res.ok && (res.headers.get('content-type') || '').includes('text/html')) {
          try { await (await caches.open(CACHE_NAME)).put('./index.html', res.clone()); } catch (_) {}
        }
        return res;
      } catch (_) {
        return (await (await caches.open(CACHE_NAME)).match('./index.html')) || Response.error();
      }
    })());
    return;
  }
  if (req.mode === 'navigate') return;
  event.respondWith((async () => {
    const cached = await caches.match(req);
    if (cached) return cached;
    const res = await fetch(req);
    if (res.ok) { try { await (await caches.open(CACHE_NAME)).put(req, res.clone()); } catch (_) {} }
    return res;
  })());
});
