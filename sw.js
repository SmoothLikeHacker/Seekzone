/* SeekZone web service worker — offline-capable app shell. */
const CACHE = 'seekzone-web-v95-3';
const SHELL = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './manifest.webmanifest',
  './libs/leaflet.js',
  './libs/leaflet.css',
  './libs/mqtt.min.js',
  './kotlin_org_jetbrains_kotlin_kotlin_dom_api_compat.js',
  './kotlin-kotlin-stdlib.js',
  './SeekZone-webengine.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png',
];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const url = e.request.url;
  // never cache live game traffic or map tiles
  if (url.includes('wss://') || url.includes('ws://') || url.includes('tile.openstreetmap') || url.includes('arcgisonline')) return;
  e.respondWith(
    caches.match(e.request).then(hit => hit || fetch(e.request).then(res => {
      const copy = res.clone();
      if (res.ok && new URL(url).origin === self.location.origin) caches.open(CACHE).then(c => c.put(e.request, copy));
      return res;
    }).catch(() => caches.match('./index.html')))
  );
});