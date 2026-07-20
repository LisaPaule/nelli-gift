/**
 * Service Worker — for Nelli
 * --------------------------
 * Caches every page and asset on first visit so the app works
 * offline forever. Bump CACHE_VERSION whenever you push an update
 * to force browsers to re-download fresh content.
 */
const CACHE_VERSION = "nelli-v3";

const ASSETS = [
  "./",
  "./index.html",
  "./styles.css",
  "./manifest.json",
  "./icon-180.png",
  "./icon-512.png",
  "./pages/hannah.html",
  "./pages/ira.html",
  "./pages/lisa.html",
  "./pages/morgan.html",
  "./pages/pranav.html",
  "./pages/playlist.html",
  "./assets/audio/hannah.m4a",
  "./assets/audio/ira.mp3",
  "./assets/audio/morgan.mp3",
  "./assets/audio/pranav.m4a",
  "./assets/audio/song-lisa.mp3",
  "./assets/audio/song-hannah.mp3",
  "./assets/audio/song-ira.mp3",
  "./assets/audio/song-morgan.mp3",
  "./assets/audio/song-pranav.mp3",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION).then((cache) => cache.addAll(ASSETS))
  );
  self.skipWaiting();
});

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

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;

  if (event.request.url.match(/\.(mp3|m4a|ogg)$/)) {
    event.respondWith(
      caches.open(CACHE_VERSION).then((cache) =>
        cache.match(event.request).then((cached) => {
          if (cached) return cached;
          return fetch(event.request).then((response) => {
            cache.put(event.request, response.clone());
            return response;
          });
        })
      )
    );
    return;
  }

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
