/*
 * Cozy Spin-a-Yarn — Service Worker
 * Official App: The cozy fun holiday visual spin-a-yarn game by Subin Khullar 🤔
 * ©️ Copyright 2026 Subin Khullar. All rights reserved.
 */

'use strict';

const CACHE_PREFIX = 'cozy-spin-a-yarn-';
const CACHE_VERSION = 'v1.0.0';
const CACHE_NAME = `${CACHE_PREFIX}${CACHE_VERSION}`;

const CORE_ASSETS = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './stories.js',
  './manifest.webmanifest',
  './icon.svg'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      // Cache each core asset reliably with cache-busting reload on install
      await Promise.all(
        CORE_ASSETS.map(async (assetUrl) => {
          try {
            const request = new Request(assetUrl, { cache: 'reload' });
            const response = await fetch(request);
            if (response && response.ok) {
              await cache.put(assetUrl, response);
            }
          } catch (err) {
            // If './' fails on a server that only serves './index.html', ignore non-fatal root alias error
            if (assetUrl !== './') {
              throw err;
            }
          }
        })
      );
    })
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((oldKey) => caches.delete(oldKey))
      );
      await self.clients.claim();
    })()
  );
});

self.addEventListener('fetch', (event) => {
  const { request } = event;

  // Only handle GET requests
  if (request.method !== 'GET') {
    return;
  }

  let requestUrl;
  try {
    requestUrl = new URL(request.url);
  } catch {
    return;
  }

  // Never intercept cross-origin requests (e.g., optional external AI/API calls)
  if (requestUrl.origin !== self.location.origin) {
    return;
  }

  // Navigation requests: Cache-first / Network-fallback / Offline index.html fallback
  if (request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const networkResponse = await fetch(request);
          if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
            cache.put('./index.html', networkResponse.clone());
          }
          return networkResponse;
        } catch {
          const cachedIndex = await cache.match('./index.html');
          if (cachedIndex) {
            return cachedIndex;
          }
          const cachedRoot = await cache.match('./');
          if (cachedRoot) {
            return cachedRoot;
          }
          return new Response(
            '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Cozy Spin-a-Yarn Offline</title></head><body style="font-family:sans-serif;padding:2rem;background:#FDF8F0;color:#4A3228;"><h1>Cozy Spin-a-Yarn is Offline</h1><p>Please reconnect briefly so the application shell can finish caching.</p></body></html>',
            { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
          );
        }
      })()
    );
    return;
  }

  // Static app shell assets: Cache-first with network fallback & background cache fill
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cachedResponse = await cache.match(request, { ignoreSearch: true });
      if (cachedResponse) {
        return cachedResponse;
      }

      try {
        const networkResponse = await fetch(request);
        if (networkResponse && networkResponse.ok && networkResponse.type === 'basic') {
          cache.put(request, networkResponse.clone());
        }
        return networkResponse;
      } catch {
        return new Response('Offline resource unavailable.', {
          status: 504,
          statusText: 'Gateway Timeout'
        });
      }
    })()
  );
});

self.addEventListener('message', (event) => {
  if (!event.data || typeof event.data !== 'object') {
    return;
  }

  if (event.data.type === 'SKIP_WAITING') {
    self.skipWaiting();
  }

  if (event.data.type === 'GET_CACHE_STATUS' && event.ports && event.ports[0]) {
    caches.open(CACHE_NAME).then(async (cache) => {
      const keys = await cache.keys();
      event.ports[0].postMessage({
        cacheName: CACHE_NAME,
        version: CACHE_VERSION,
        cachedCount: keys.length
      });
    });
  }
});
