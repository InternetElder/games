// Offline support. Uses the network first, so new versions show up when online,
// and falls back to the saved copy when offline or when the network is slow.
importScripts('games.js');
const CACHE = 'game-shelf-v1';
const FILES = ['./', 'games.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png']
  .concat(...self.GAMES.map(g => [g.folder + '/', g.folder + '/cover.svg']));

async function saveAll(strict) {
  const cache = await caches.open(CACHE);
  await Promise.all(FILES.map(async f => {
    try {
      const res = await fetch(f, { cache: 'no-cache' });
      if (!res.ok) throw new Error(f + ' ' + res.status);
      await cache.put(new URL(f, self.registration.scope).href, res);
    } catch (e) { if (strict) throw e; }
  }));
}

self.addEventListener('install', e => {
  self.skipWaiting();
  e.waitUntil(saveAll(true));
});

self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) {
    if (k.startsWith('game-shelf-') && k !== CACHE) await caches.delete(k);
  }
  await self.clients.claim();
})()));

self.addEventListener('message', e => {
  if (e.data === 'refresh') e.waitUntil(saveAll(false));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  const key = url.origin + url.pathname.replace(/index\.html$/, '');
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(key);
    const network = fetch(url.href, { cache: 'no-cache' }).then(res => {
      if (res.ok) cache.put(key, res.clone());
      return res;
    });
    if (!saved) return network;
    network.catch(() => {});
    const slow = new Promise(done => setTimeout(done, 2500, saved.clone()));
    try {
      const res = await Promise.race([network, slow]);
      return res.ok ? res : saved;
    } catch (err) { return saved; }
  })());
});
