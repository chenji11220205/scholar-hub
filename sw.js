const scope = new URL(self.registration.scope);
const prefix = 'scholar-hub:' + scope.pathname + ':';
const cacheName = prefix + '0be2b0abd65bbab9';
const files = [
  'index.html', 'style.css', 'concepts.js', 'politics.js', 'weight.js', 'ielts.js', 'plans.js', 'app.js', 'updates.js', 'pwa.js',
  'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'reading-monkey.webp'
];
const assets = new Set(files.map(file => new URL(file, scope).href));
const entry = new URL('index.html', scope).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll([...assets])));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== cacheName)
      .map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  const isHome = request.mode === 'navigate' &&
    url.origin === scope.origin &&
    (url.pathname === scope.pathname || url.pathname === new URL(entry).pathname);

  if (isHome || assets.has(url.href)) {
    event.respondWith(caches.open(cacheName).then(async cache =>
      (await cache.match(isHome ? entry : request)) || fetch(request)
    ));
  }
});
