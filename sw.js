'use strict';
/* Im-27 — funcionamento offline.
   Guarda os arquivos do aplicativo no aparelho para ele abrir sem internet.
   Os dados do planner ficam no armazenamento do navegador (localStorage),
   nunca neste cache. Ao publicar uma versão nova, aumente o número abaixo. */
const CACHE = 'im27-v2';
const ARQUIVOS = [
  './',
  './index.html',
  './style.css',
  './core.js',
  './pages.js',
  './depts.js',
  './bible.js',
  './manifest.json',
  './icon.png'
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE)
      .then(cache => cache.addAll(ARQUIVOS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);

  /* Fontes do Google: usa o cache se já tiver, senão busca e guarda. */
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.match(request).then(cached => cached || fetch(request).then(res => {
        const copia = res.clone();
        caches.open(CACHE).then(cache => cache.put(request, copia));
        return res;
      }).catch(() => cached))
    );
    return;
  }

  if (url.origin !== self.location.origin) return;

  /* Arquivos do app: rede primeiro (para receber atualizações),
     cache como reserva quando estiver offline. */
  event.respondWith(
    fetch(request)
      .then(res => {
        if (res.ok) {
          const copia = res.clone();
          caches.open(CACHE).then(cache => cache.put(request, copia));
        }
        return res;
      })
      .catch(() => caches.match(request, { ignoreSearch: true })
        .then(cached => cached || caches.match('./index.html')))
  );
});
