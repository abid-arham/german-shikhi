// Lets the course open and play sound without internet.
// App files come from the network when there is one, so an update shows at once. Recordings, fonts and pictures never
// change under the same name, so they are kept. (After re-recording a text that didn't change, raise the number in MEDIA.)
const APP = 'app';
const MEDIA = 'media-1';
const FILES = ['./', 'index.html', 'style.css', 'app.js', 'audio.js', 'course.js', 'exam.js', 'grammar.js', 'mock.js', 'pay.js', 'skylines.js', 'sounds.js', 'srs.js', 'stories.js', 'words.js',
  'manifest.webmanifest', 'fonts/baloo-bn.woff2', 'fonts/baloo-latin.woff2', 'fonts/barlow.woff2', 'icons/icon-192.png'];

self.addEventListener('install', (e) => {
  self.skipWaiting();
  e.waitUntil(caches.open(APP).then((c) => c.addAll(FILES)));
});
self.addEventListener('activate', (e) => e.waitUntil((async () => {
  for (const name of await caches.keys()) if (![APP, MEDIA].includes(name)) await caches.delete(name);
  await clients.claim();
})()));

/** iPhones ask for sound in byte ranges and refuse a plain answer, so cut the range out of the kept copy. */
async function part(response, range) {
  const [, from, to] = /bytes=(\d+)-(\d*)/.exec(range) ?? [];
  if (from === undefined || response.status !== 200) return response;
  const all = await response.arrayBuffer();
  const end = to ? Math.min(Number(to), all.byteLength - 1) : all.byteLength - 1;
  return new Response(all.slice(Number(from), end + 1), { status: 206, headers: {
    'Content-Type': 'audio/mpeg', 'Content-Length': end - from + 1, 'Content-Range': `bytes ${from}-${end}/${all.byteLength}` } });
}

async function media(request) {
  const cache = await caches.open(MEDIA);
  let response = await cache.match(request.url);
  if (!response) {
    response = await fetch(request.url);
    if (response.ok) await cache.put(request.url, response.clone());
  }
  const range = request.headers.get('range');
  return range ? part(response, range) : response;
}

async function fresh(request) {
  const cache = await caches.open(APP);
  try {
    const response = await fetch(request, { cache: 'no-cache' }); // asks the site each time: browsers would reuse an old file for 10 minutes
    if (response.ok) cache.put(request, response.clone());
    return response;
  } catch (error) {
    const kept = await cache.match(request, { ignoreSearch: true });
    if (kept) return kept;
    throw error;
  }
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  e.respondWith(/\/(audio|fonts|icons)\//.test(url.pathname) ? media(e.request) : fresh(e.request));
});
