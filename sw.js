/* Service worker de « Mon Budget » — rend l'app utilisable hors ligne.

   Stratégie « cache d'abord, réseau ensuite » :
   - à l'installation, les fichiers essentiels sont mis en cache ;
   - à chaque requête, la version en cache est servie immédiatement,
     pendant que la réponse réseau (si disponible) met le cache à jour ;
   - hors connexion, c'est la copie en cache qui répond.

   ⚠ Incrémenter CACHE (v2 → v3…) à chaque modification des fichiers :
   l'ancien cache est alors purgé à l'activation. */
const CACHE = 'mon-budget-v3';
const ASSETS = ['./', './index.html', './manifest.json', './icons/icon.svg'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(
    caches.match(e.request).then(cached => {
      const fetched = fetch(e.request).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CACHE).then(c => c.put(e.request, copy));
        }
        return res;
      }).catch(() => cached);
      return cached || fetched;
    })
  );
});
