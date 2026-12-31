const CACHE_NAME = "ph53-dashboard-v166";

const FILES_TO_CACHE = [
  "./",
  "./index.html",
  "./PH53_Railway_Dashboard_Firebase.html",
  "./ph53-header-banner.webp",
  "./manifest.webmanifest",
  "./icon.svg",
  "./file_00000000e75c81faa868716fbd2795e0.png",
  "./ph%2053%20logo%20png.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache =>
      cache.addAll(FILES_TO_CACHE)
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  event.respondWith(
    fetch(event.request).catch(() =>
      caches.match(event.request)
    )
  );
});
