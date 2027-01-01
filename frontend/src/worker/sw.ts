// Lets the course open and play sound without internet.
// App files come from the network when there is one, so an update shows at once. Recordings, fonts and pictures never
// change under the same name, so they are kept. (After re-recording a text that didn't change, raise the number in MEDIA.)
const worker = self as unknown as ServiceWorkerGlobalScope;

const APP = "app-2"; // "app" held the files of the site before it was rebuilt in TypeScript
const MEDIA = "media-1";
const FILES = [
	"./",
	"index.html",
	"app.js",
	"english.js",
	"app.css",
	"manifest.webmanifest",
	"fonts/baloo-bn.woff2",
	"fonts/baloo-latin.woff2",
	"fonts/barlow.woff2",
	"icons/icon-192.png",
];

const keepAppFiles = async () => {
	const cache = await caches.open(APP);
	await cache.addAll(FILES);
};

const removeOldCaches = async () => {
	for (const name of await caches.keys()) {
		if (name !== APP && name !== MEDIA) {
			await caches.delete(name);
		}
	}
	await worker.clients.claim();
};

/** iPhones ask for sound in byte ranges and refuse a plain answer, so the range is cut out of the kept copy. */
const cutRange = async (response: Response, range: string) => {
	const [, from, to] = /bytes=(\d+)-(\d*)/.exec(range) ?? [];
	if (from === undefined || response.status !== 200) {
		return response;
	}
	const bytes = await response.arrayBuffer();
	const start = Number(from);
	const last = bytes.byteLength - 1;
	const end = to ? Math.min(Number(to), last) : last;
	return new Response(bytes.slice(start, end + 1), {
		status: 206,
		headers: {
			"Content-Type": "audio/mpeg",
			"Content-Length": String(end - start + 1),
			"Content-Range": `bytes ${start}-${end}/${bytes.byteLength}`,
		},
	});
};

/** From the kept copy, or once from the network. */
const getMedia = async (request: Request) => {
	const cache = await caches.open(MEDIA);
	let response = await cache.match(request.url);
	if (!response) {
		response = await fetch(request.url);
		if (response.ok) {
			await cache.put(request.url, response.clone());
		}
	}
	const range = request.headers.get("range");
	return range ? cutRange(response, range) : response;
};

/** From the network, or the kept copy without internet. */
const getAppFile = async (request: Request) => {
	const cache = await caches.open(APP);
	try {
		// Asks the site each time: browsers would reuse an old file for 10 minutes.
		const response = await fetch(request, { cache: "no-cache" });
		if (response.ok) {
			cache.put(request, response.clone());
		}
		return response;
	} catch (error) {
		const kept = await cache.match(request, { ignoreSearch: true });
		if (kept) {
			return kept;
		}
		throw error;
	}
};

worker.addEventListener("install", (event) => {
	worker.skipWaiting();
	event.waitUntil(keepAppFiles());
});

worker.addEventListener("activate", (event) => {
	event.waitUntil(removeOldCaches());
});

worker.addEventListener("fetch", (event) => {
	const { request } = event;
	const { origin, pathname } = new URL(request.url);
	if (request.method !== "GET" || origin !== location.origin) {
		return;
	}
	const isMedia = /\/(audio|fonts|icons)\//.test(pathname);
	event.respondWith(isMedia ? getMedia(request) : getAppFile(request));
});
