/* Southern Rose service worker — installable PWA + fast repeat visits.
   Strategy: hashed build assets & images = cache-first; pages = network-first with offline fallback;
   the API (other origin) and every non-GET request are NEVER touched, so prices, carts, orders and payments are always live.
   Bump VERSION to force every client to refresh its caches. */
const VERSION = "sr-v1";
const SHELL = `${VERSION}-shell`;
const ASSETS = `${VERSION}-assets`;
const PRECACHE = ["/offline.html", "/manifest.webmanifest", "/icons/icon-192.png", "/images/brand/badge-64.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(SHELL).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k)))).then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (e) => { if (e.data === "SKIP_WAITING") self.skipWaiting(); });

const isStatic = (url) => /^\/(assets|images|icons)\//.test(url.pathname) || /\.(?:woff2|webp|jpg|jpeg|png|svg|ico)$/.test(url.pathname);

self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // API, Paystack, fonts CDN: straight to the network

  if (req.mode === "navigate") {                      // pages: fresh when online, shell/offline page when not
    e.respondWith(
      fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(SHELL).then((c) => c.put("/", copy)); }
        return res;
      }).catch(async () => (await caches.match("/")) || (await caches.match("/offline.html")) || Response.error()),
    );
    return;
  }

  if (isStatic(url)) {                                // cache-first, filled on demand (hashed files are immutable)
    e.respondWith(
      caches.match(req).then((hit) => hit || fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(ASSETS).then((c) => c.put(req, copy)); }
        return res;
      })),
    );
  }
});
