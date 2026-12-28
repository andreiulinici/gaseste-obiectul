const CACHE_NAME = "gaseste-obiectul-app-shell-v45";
const PIPER_CACHE_NAME = "gaseste-obiectul-piper-assets-v4";
const APP_FILES = ["./", "./index.html", "./style.css", "./car-game.css", "./maze-game.css", "./drone-game.css", "./script.js", "./riddles.js", "./car-game.js", "./maze-game.js", "./drone-game.js", "./assets/share-qr.svg"];

function shouldCachePiperAsset(url) {
  if (url.hostname === "cdn.jsdelivr.net") {
    return url.pathname.startsWith("/npm/@mintplex-labs/piper-tts-web@1.0.5/")
      || url.pathname.startsWith("/npm/@diffusionstudio/piper-wasm@1.0.0/")
      || url.pathname.startsWith("/npm/onnxruntime-web@1.18.0/");
  }
  if (url.hostname === "cdnjs.cloudflare.com") {
    return url.pathname.startsWith("/ajax/libs/onnxruntime-web/1.18.0/");
  }
  if (url.hostname === "huggingface.co") {
    return url.pathname.startsWith("/diffusionstudio/piper-voices/resolve/main/ro/ro_RO/mihai/medium/")
      && !url.pathname.endsWith(".onnx");
  }
  return false;
}

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(APP_FILES)),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((cacheNames) => Promise.all(
      cacheNames
        .filter((cacheName) => (
          (cacheName.startsWith("gaseste-obiectul-app-shell-")
            || cacheName.startsWith("gaseste-obiectul-piper-assets-"))
          && cacheName !== CACHE_NAME
          && cacheName !== PIPER_CACHE_NAME
        ) || cacheName === "gaseste-obiectul-ro-voice-v1")
        .map((cacheName) => caches.delete(cacheName)),
    )).then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data?.type === "CLAIM_CLIENTS") {
    event.waitUntil(self.clients.claim());
  }
});

self.addEventListener("fetch", (event) => {
  const requestUrl = new URL(event.request.url);
  if (event.request.method !== "GET") return;

  if (shouldCachePiperAsset(requestUrl)) {
    event.respondWith(
      caches.open(PIPER_CACHE_NAME).then(async (cache) => {
        const cachedResponse = await cache.match(event.request);
        if (cachedResponse) return cachedResponse;

        const response = await fetch(event.request);
        if (response.ok) {
          await cache.put(event.request, response.clone());
        }
        return response;
      }),
    );
    return;
  }

  if (requestUrl.origin !== self.location.origin) return;

  if (event.request.mode === "navigate") {
    event.respondWith(
      fetch(event.request).catch(() => caches.match(new URL("./index.html", self.registration.scope))),
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cachedResponse) => cachedResponse || fetch(event.request).then((response) => {
      if (response.ok) {
        const responseToCache = response.clone();
        event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.put(event.request, responseToCache)));
      }
      return response;
    })),
  );
});
