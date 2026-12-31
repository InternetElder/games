// Offline support. Uses the network first, so new versions show up when online,
// and falls back to the saved copy when offline or when the network is very slow.
importScripts('games.js');
const CACHE = 'game-shelf-v1';
const WAIT = 10000; // time in ms to wait for a new version before the saved copy opens
const FILES = ['./', 'games.js', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png']
  .concat(...self.GAMES.map(g => [g.folder + '/', g.folder + '/cover.svg']));

async function saveAll(strict) {
  const cache = await caches.open(CACHE), list = FILES.slice();
  // 6 downloads at a time, so an older tablet stays quick.
  await Promise.all([1, 2, 3, 4, 5, 6].map(async () => {
   for (let f; (f = list.shift());) {
    try {
      const res = await fetch(f, { cache: 'no-cache' });
      if (!res.ok) throw new Error(f + ' ' + res.status);
      await cache.put(new URL(f, self.registration.scope).href, res);
    } catch (e) { if (strict) throw e; }
   }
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
  // The update button asks for an answer: true when every file is saved again.
  if (e.data === 'update') e.waitUntil(saveAll(true).then(() => true, () => false).then(ok => e.ports[0].postMessage(ok)));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || !url.href.startsWith(self.registration.scope)) return;
  const key = url.origin + url.pathname.replace(/index\.html$/, '');
  const opened = caches.open(CACHE);
  const network = fetch(url.href, { cache: 'no-cache' });
  // Finish the save even if the page already shows the saved copy.
  e.waitUntil(network.then(async res => {
    if (res.ok) { const copy = res.clone(); await (await opened).put(key, copy); }
  }).catch(() => {}));
  e.respondWith((async () => {
    const saved = await (await opened).match(key);
    if (!saved) return network;
    network.catch(() => {});
    const slow = new Promise(done => setTimeout(done, WAIT, saved.clone()));
    try {
      const res = await Promise.race([network, slow]);
      return res.ok ? res : saved;
    } catch (err) { return saved; }
  })());
});
