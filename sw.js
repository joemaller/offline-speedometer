"use strict";
const CACHE_PREFIX = "speedometer-";
const CACHE = CACHE_PREFIX + "v5";
const ASSETS = [
  "./",
  "./manifest.json",
  "./apple-touch-icon.png",
  "./icon-192.png",
  "./icon-512.png",
  "./vendor/number-flow/index.js",
  "./vendor/number-flow/csp.js",
  "./vendor/number-flow/lite.js",
  "./vendor/number-flow/plugins.js",
  "./vendor/number-flow/ssr-DvIINv8w.js",
  "./vendor/number-flow/esm-env/index.js",
  "./vendor/number-flow/LICENSE.md",
  "./vendor/number-flow/esm-env/LICENSE"
];

self.addEventListener("install", function (event) {
  event.waitUntil(
    caches.open(CACHE)
      .then(function (cache) {
        return cache.addAll(ASSETS.map(function (url) {
          return new Request(new URL(url, self.registration.scope), { cache: "reload" });
        }));
      })
      .then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener("activate", function (event) {
  event.waitUntil(
    caches.keys()
      .then(function (keys) {
        return Promise.all(keys
          .filter(function (key) { return key.startsWith(CACHE_PREFIX) && key !== CACHE; })
          .map(function (key) { return caches.delete(key); }));
      })
      .then(function () { return self.clients.claim(); })
  );
});

self.addEventListener("fetch", function (event) {
  const request = event.request;
  if (request.method !== "GET") return;
  const url = new URL(request.url);
  const scope = new URL(self.registration.scope);
  if (url.origin !== scope.origin || !url.pathname.startsWith(scope.pathname)) return;

  const known = ASSETS.some(function (asset) {
    return new URL(asset, scope).pathname === url.pathname;
  });
  if (!known && request.mode !== "navigate") return;
  const key = known ? new URL(url.pathname, scope.origin).href : scope.href;

  event.respondWith(
    caches.open(CACHE)
      .then(function (cache) { return cache.match(key); })
      .then(function (cached) { return cached || fetch(request); })
  );
});
