// Giocogonia English version (based on 3.61) – offline support.
// - The app page is always requested from the network first (after an update the new version shows at once);
//   the saved copy is used only without a connection.
// - If a file is missing offline, the answer is 503 (never the app page in place of another file).
// - This service worker only touches caches whose name starts with "giocogonia-en": the Italian app
//   in the parent folder keeps its own caches (and its service worker leaves /en/ alone).
const CACHE = 'giocogonia-en-v1';
const FILES = ['./', './index.html', './manifest.webmanifest', './icon.svg'];
const fresh = u => new Request(u, { cache: 'reload' });

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(fresh))));
  self.skipWaiting();
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k
    .filter(x => x.startsWith('giocogonia-en') && x !== CACHE)
    .map(x => caches.delete(x)))));
  self.clients.claim();
});

function isPage(req, url) { return req.mode === 'navigate' || url.pathname.endsWith('/') || url.pathname.endsWith('/index.html'); }
const offline = () => new Response('Offline: this file is not saved on the device yet.',
  { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin) return;
  if (isPage(e.request, url)) {
    e.respondWith(fetch(new Request(url.href, { cache: 'no-cache', credentials: 'same-origin' })).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
      return res;
    }).catch(() => caches.match(e.request).then(r => r || caches.match('./index.html')).then(r => r || offline())));
    return;
  }
  e.respondWith(caches.match(e.request).then(r => r || fetch(e.request).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
    return res;
  }).catch(offline)));
});
