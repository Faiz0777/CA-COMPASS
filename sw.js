const CACHE_NAME = 'ca-tracker-v6';
const CORE_ASSETS = [
  './index.html',
  './manifest.json',
  './assets/icons/favicon-64.png',
  './assets/icons/apple-touch-icon.png',
  './assets/images/og-preview.png',
  './css/main.css',
  './css/navigation.css',
  './css/dashboard.css',
  './css/settings.css',
  './css/welcome.css',
  './css/interactive-tour.css',
  './js/syllabus-data.js',
  './js/storage.js',
  './js/navigation.js',
  './js/dashboard.js',
  './js/todo.js',
  './js/subject-tracker.js',
  './js/progress-analytics.js',
  './js/study-calendar.js',
  './js/study-tools.js',
  './js/settings.js',
  './js/welcome.js',
  './js/interactive-tour.js',
  './js/main.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(CORE_ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((response) => {
        if (response && response.status === 200) {
          const clone = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
        }
        return response;
      }).catch(() => cached);
    })
  );
});
