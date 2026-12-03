// Service worker app Kantin KVKS
// Tukar nombor versi setiap kali anda ubah mana-mana fail app
const NAMA_CACHE = 'kantin-v1';

// Senarai fail yang perlu disimpan untuk kegunaan offline
const FAIL_APP = [
  './',
  './index.html',
  './css/style.css',
  './js/app.js',
  './img/logo.png',
  './img/icon-192.png',
  './img/icon-512.png',
  './manifest.json',
];

// 1. install: simpan salinan semua fail ke dalam cache
self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(NAMA_CACHE).then((cache) => cache.addAll(FAIL_APP))
  );
  self.skipWaiting();
});

// 2. activate: buang cache versi lama
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((senaraiNama) =>
      Promise.all(
        senaraiNama
          .filter((nama) => nama !== NAMA_CACHE)
          .map((nama) => caches.delete(nama))
      )
    )
  );
  self.clients.claim();
});

// 3. fetch: cari dalam cache dahulu, kalau tiada baru ambil dari internet
self.addEventListener('fetch', (event) => {
  event.respondWith(
    caches.match(event.request).then((jawapan) => jawapan || fetch(event.request))
  );
});
