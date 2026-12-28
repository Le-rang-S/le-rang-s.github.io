/* Rang S : fonctionnement hors ligne.
   Le socle de l'appli est gardé en cache à l'installation ; le reste des fichiers du site l'est à la première utilisation.
   Les appels à l'API de Claude ne passent jamais par ici : ils vont directement du téléphone à Anthropic. */
const CACHE = 'rang-s-eeb8ec9f';
const SOCLE = ["./","index.html","app.js","manifest.webmanifest","icons/icone-192.png","fonts/archivo.woff2","fonts/archivo-italique.woff2","fonts/kanji.woff2"];

self.addEventListener('install', e => {
  // « reload » : les fichiers du socle sont repris sur le réseau, pas dans le cache HTTP du navigateur.
  // Sans cela, une mise à jour publiée quelques minutes après une visite pourrait garder d'anciens fichiers.
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(SOCLE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(ks => Promise.all(ks.filter(k => k.startsWith('rang-s-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    const vu = await c.match(e.request, { ignoreSearch: true });
    if (vu) return vu;
    try {
      const r = await fetch(e.request);
      if (r && r.ok && r.type === 'basic') c.put(e.request, r.clone());
      return r;
    } catch (err) {
      if (e.request.mode === 'navigate') { const p = await c.match('index.html'); if (p) return p; }
      throw err;
    }
  }));
});
