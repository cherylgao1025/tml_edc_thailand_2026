const scope = self.registration.scope;
const cachePrefix = `thailand-festival:${scope}:`;
const cacheName = `${cachePrefix}v2`;
const urls = [
  "index.html",
  "manifest.webmanifest",
  "app-icon.svg",
  "apple-touch-icon.png",
  "timetables/tomorrowland-11.jpeg",
  "timetables/tomorrowland-favorites-11.jpeg",
  "timetables/tomorrowland-12.jpeg",
  "timetables/tomorrowland-favorites-12.jpeg",
  "timetables/tomorrowland-13.jpeg",
  "timetables/tomorrowland-favorites-13.jpeg"
].map(path => new URL(path, scope).href);
const [appShell] = urls;

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(cacheName);
    await cache.addAll(urls.map(url => new Request(url, { cache: 'reload' })));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(key => key.startsWith(cachePrefix) && key !== cacheName)
      .map(key => caches.delete(key)));
    await self.clients.claim();
  })());
});

async function withOfflineCopy(request, key) {
  const cache = await caches.open(cacheName);
  try {
    const response = await fetch(request);
    if (response.ok && !response.redirected) await cache.put(key, response.clone());
    return response;
  } catch {
    return (await cache.match(key)) ?? Response.error();
  }
}

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  url.search = '';
  url.hash = '';
  if (request.mode === 'navigate' && (url.href === scope || url.href === appShell)) {
    event.respondWith(withOfflineCopy(request, appShell));
  } else if (urls.includes(url.href)) {
    event.respondWith(withOfflineCopy(request, url.href));
  }
});
