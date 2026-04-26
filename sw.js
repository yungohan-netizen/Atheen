const CACHE_NAME = 'atheen-cache-v3';

// Fichiers vitaux à garder en cache (Application, et Langues)
const ASSETS_TO_CACHE = [
    './',
    './index.html',
    './locales.json' 
];

self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME).then(cache => {
            return cache.addAll(ASSETS_TO_CACHE);
        })
    );
    self.skipWaiting(); // Force l'activation immédiate
});

self.addEventListener('activate', event => {
    event.waitUntil(clients.claim());
});

self.addEventListener('fetch', event => {
    // Intercepte uniquement les requêtes de données (exclut les POST, vidéos YT, etc.)
    if (event.request.method !== 'GET') return;

    event.respondWith(
        fetch(event.request).then(response => {
            // Sauvegarde les données API fraîchement récupérées dans le cache
            const resClone = response.clone();
            caches.open(CACHE_NAME).then(cache => {
                cache.put(event.request, resClone);
            });
            return response;
        }).catch(() => {
            // Si pas de réseau (Mode Hors Ligne), on retourne la donnée du cache
            return caches.match(event.request);
        })
    );
});