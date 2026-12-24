/**
 * 南理工 C++ 期末刷题工作台 · 离线 Service Worker
 * 策略：同源静态资源 Network-First with Cache Fallback（联网即拿新版，离线照常刷 111 题）
 * 严格放行：非 GET 请求、/api/* 代理接口、以及所有跨站请求（Gemini/DeepSeek/Google Fonts）
 */
const CACHE_NAME = 'zhs-cpp-pwa-v1';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './styles.css',
  './manifest.json',
  './icons/icon-180.png',
  './icons/icon-192.png',
  './js/data-registry.js',
  './data/ppt-review.js',
  './data/exam-2023.js',
  './data/exam-2024.js',
  './data/exam-2025.js',
  './data/cheatsheet.js',
  './js/highlighter.js',
  './js/grader.js',
  './js/storage.js',
  './js/delight.js',
  './js/app.js',
  './js/ai-tutor.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(PRECACHE_ASSETS).catch(() => Promise.resolve());
    }).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys
          .filter((k) => k !== CACHE_NAME)
          .map((k) => caches.delete(k))
      );
    }).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  let url;
  try {
    url = new URL(req.url);
  } catch (e) {
    return;
  }

  // 严格放行跨站请求与本地 /api/* 代理请求
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith('/api/')) return;

  event.respondWith(
    fetch(req)
      .then((res) => {
        if (res && res.ok && res.type === 'basic') {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(req, clone)).catch(() => {});
        }
        return res;
      })
      .catch(() => {
        return caches.match(req).then((cached) => {
          if (cached) return cached;
          if (req.mode === 'navigate') {
            return caches.match('./index.html');
          }
          return new Response('Offline', { status: 503, statusText: 'Offline' });
        });
      })
  );
});
