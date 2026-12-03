/* 0n0 WorkLog – service worker: lets the installed app start without network.
   Network first (always the newest version when online), cache as fallback.
   Only the app's own files; nothing is ever sent anywhere. */
const CACHE = '0n0-worklog-v1';
const FILES = ['0n0-worklog.html', 'lang/pl.js', 'lang/en.js', 'lang/de.js', 'lang/it.js', 'lang/es.js', 'lang/fr.js', 'kb/kb-core.js',
  'manifest.webmanifest', 'icons/icon.svg', 'icons/icon-192.png', 'icons/icon-512.png', 'favicon.ico'];
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok && r.type === 'basic') { const c = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, c)); }
    return r;
  }).catch(() => caches.match(e.request, { ignoreSearch: true }).then(r => r || (e.request.mode === 'navigate' ? caches.match('0n0-worklog.html') : Response.error()))));
});
