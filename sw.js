/**
 * Service Worker — for Nelli
 * --------------------------
 * Caches every page and asset on first visit so the app works
 * offline forever. Bump CACHE_VERSION whenever you push an update
 * to force browsers to re-download fresh content.
 */

const CACHE_VERSION = "nelli-v1";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./icon-180.png",
  "./icon-512.png",

  // Friend pages — add each new page here as you create it
  "./pages/anna.html",
  "./pages/ben.html",
  "./pages/morgan.html",
  // "./pages/sophie.html",
  // "./pages/[name].html",
];

// Install: pre-cache everything
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

// Activate: clear old caches
self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))
        )
      )
  );
  self.clients.claim();
});

// Fetch: cache-first, fall back to network
// Audio and photos are cached on first play/view automatically
self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request)
        .then((response) => {
          if (
            response &&
            response.status === 200 &&
            response.type === "basic"
          ) {
            const copy = response.clone();
            caches
              .open(CACHE_VERSION)
              .then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
    })
  );
});
