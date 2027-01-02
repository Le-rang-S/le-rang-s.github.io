/* Rang S : fonctionnement hors ligne.
   Le socle de l'appli est gardé en cache à l'installation ; le reste des fichiers du site l'est à la première utilisation.
   Les appels à l'API de Claude ne passent jamais par ici : ils vont directement du téléphone à Anthropic. */
const CACHE = 'rang-s-eae82c08';
const SOCLE = ["./","index.html","app.js","manifest.webmanifest","icons/icone3-192.png","icons/badge-96.png","fonts/archivo.woff2","fonts/archivo-italique.woff2","fonts/kanji.woff2"];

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

/* La fiche de l'appli (nom, icônes) se lit sur le réseau d'abord. Chrome la relit à l'ouverture pour tenir à jour l'icône de l'écran d'accueil :
   servie depuis le cache, elle aurait une version de retard à la première ouverture qui suit une mise à jour, et Chrome conclurait que rien n'a changé.
   Hors ligne, ou si le réseau traîne plus de quatre secondes, c'est la copie du cache qui répond. */
const FICHE = 'manifest.webmanifest';
function ficheFraiche(c) {
  const gardee = () => c.match(FICHE).then(r => r || Response.error());
  return new Promise(ok => {
    const t = setTimeout(() => ok(gardee()), 4000);
    fetch(FICHE, { cache: 'no-cache' }).then(r => { if (!r || !r.ok) throw new Error('fiche'); clearTimeout(t); c.put(FICHE, r.clone()); ok(r); }).catch(() => { clearTimeout(t); ok(gardee()); });
  });
}

self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin) return;
  e.respondWith(caches.open(CACHE).then(async c => {
    if (e.request.destination === 'manifest' || u.pathname.endsWith('/' + FICHE)) return ficheFraiche(c);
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

/* ---------- Rappels ----------
   Un envoi programmé (GitHub) réveille ce fichier aux heures prévues, sans rien lui dire. Le message est choisi ici, sur le téléphone,
   d'après le dernier état noté par l'appli : eau qu'il reste à boire, série du jour en jeu le soir, série de sport le vendredi.
   Rien n'est envoyé nulle part : tout se lit et s'écrit dans un petit cache local, à part de celui des fichiers de l'appli. */
const ETAT = 'etat-rang-s', adr = n => 'https://rang-s.invalid/' + n + '.json';
const lire = async n => { try { const r = await (await caches.open(ETAT)).match(adr(n)); return r ? await r.json() : null; } catch (e) { return null; } };
const ecrire = async (n, v) => { try { await (await caches.open(ETAT)).put(adr(n), new Response(JSON.stringify(v), { headers: { 'content-type': 'application/json' } })); } catch (e) { /* stockage indisponible */ } };
const iso = d => d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
const jourDe = s => { const a = s.split('-').map(Number); return new Date(a[0], a[1] - 1, a[2], 12); };
const plus = (s, n) => { const d = jourDe(s); d.setDate(d.getDate() + n); return iso(d); };
const lundiDe = s => plus(s, -((jourDe(s).getDay() + 6) % 7));
const pl = (n, un, des) => n + ' ' + (n > 1 ? des : un);

/* Où en est-on à cet instant ? L'état noté par l'appli peut dater d'hier ou de la semaine dernière : on en déduit ce qui tient encore. */
async function situation(now) {
  const e = await lire('etat'); if (!e || !e.jour) return null;
  const v = (await lire('verres')) || {}, auj = iso(now), hier = plus(auj, -1), lun = lundiDe(auj);
  const cible = (e.cibles && e.cibles[auj]) || e.base || 2500, bu = (e.jour === auj ? e.bu || 0 : 0) + (v[auj] || 0) * 250;
  const ea = e.eau || {}, n0 = e.jour === auj ? (ea.auj ? Math.max(0, (ea.n || 0) - 1) : ea.n || 0) : e.jour === hier && ea.auj ? ea.n || 0 : 0;      // jours acquis avant aujourd'hui
  const valide = bu > 0 && bu >= cible;
  const sp = e.sport || {}, m0 = e.sem === lun ? (sp.auj ? Math.max(0, (sp.n || 0) - 1) : sp.n || 0) : e.sem === plus(lun, -7) && sp.auj ? sp.n || 0 : 0;      // semaines acquises avant celle-ci
  const prevues = Math.max(1, e.prevues || 2), faites = e.sem === lun ? Math.min(e.faites || 0, prevues) : 0;
  return { auj, lun, cible, bu, valide, n0, n: valide ? n0 + 1 : n0, verres: Math.max(0, Math.ceil((cible - bu) / 250)), m0, semOk: faites >= prevues, reste: prevues - faites };
}
function montrer(tag, titre, texte, o) {
  o = o || {};
  return self.registration.showNotification(titre, {
    body: texte, tag, renotify: !o.discret, silent: !!o.discret, icon: 'icons/icone3-192.png', badge: 'icons/badge-96.png', lang: 'fr', data: Object.assign({ tag }, o.id ? { id: o.id } : {}),
    actions: o.verre ? [{ action: 'verre', title: 'J’ai bu un verre' }] : [], ...(o.discret ? {} : { vibrate: o.vib || [80, 60, 80] }),
  });
}
const lEau = s => (s.valide ? ['Cible d’eau atteinte', 'Série : ' + pl(s.n, 'jour', 'jours') + ' de suite.'] : ['Pense à boire', 'Encore ' + pl(s.verres, 'verre', 'verres') + ' aujourd’hui' + (s.n0 ? ' pour garder ta série de ' + pl(s.n0, 'jour', 'jours') + '.' : ' pour lancer ta série.')]);

/* Un réveil : au plus un message sur l'eau et, le vendredi, un sur le sport. essai : aperçu demandé depuis les réglages, qui ne compte pas comme un envoi. */
async function rappel(essai) {
  const now = new Date(), s = await situation(now), h = now.getHours() + now.getMinutes() / 60, env = (await lire('envois')) || {};
  if (!essai) await ecrire('recu', { t: Date.now() });
  if (!s) return secours();
  const suite = [];
  // le vendredi, une fois : la série de sport, s'il manque une séance
  if ((essai === 'sport' || (now.getDay() === 5 && h >= 9 && env.sem !== s.lun)) && !s.semOk) {
    suite.push(montrer('sport', s.m0 ? 'Série de ' + pl(s.m0, 'semaine', 'semaines') + ' en jeu' : 'Semaine de sport à finir', 'Encore ' + pl(s.reste, 'séance', 'séances') + ' avant dimanche soir pour ' + (s.m0 ? 'ne pas la casser.' : 'lancer ta série.')));
    if (!essai) env.sem = s.lun;
  }
  if (essai === 'sport') return Promise.all(suite);
  if (s.valide) {
    // cible atteinte : le message passe en discret (ni son ni vibration) et reste affiché jusqu'à ce qu'on le balaie ou qu'on ouvre l'appli.
    // Il ne faut pas le retirer ici : Chrome vérifie après chaque réveil qu'une notification est visible, sinon il affiche la sienne
    // (« Ce site a été mis à jour en arrière-plan »).
    suite.push(montrer('eau', ...lEau(s), { discret: true }));
  } else if ((essai === 'serie' || (h >= 18.5 && env.jour !== s.auj)) && s.n0 > 0) {
    // le soir, une fois : la série du jour est en jeu
    suite.push(montrer('eau', 'Série de ' + pl(s.n0, 'jour', 'jours') + ' en jeu', 'Encore ' + pl(s.verres, 'verre', 'verres') + ' avant minuit pour ne pas la casser.', { verre: true }));
    if (!essai) env.jour = s.auj;
  } else suite.push(montrer('eau', ...lEau(s), { verre: true }));
  if (!essai) await ecrire('envois', env);
  return Promise.all(suite);
}
// Quoi qu'il arrive (état illisible, stockage en panne), un réveil se termine par une notification visible.
const secours = () => montrer('eau', 'Pense à boire', 'Ouvre Rang S pour suivre tes séries.');
self.addEventListener('push', e => e.waitUntil(rappel(false).catch(secours)));
self.addEventListener('message', e => { const d = e.data || {}; if (d.rappels === 'essai') e.waitUntil(rappel(d.quoi || true)); else if (d.pause) pauseDemandee(e, d.pause); });

/* ---------- Fin du repos entre deux séries ----------
   Pendant une séance, l'appli donne ici l'heure de fin du décompte. Ce fichier compte de son côté et affiche « Repos terminé » à l'heure dite,
   même si l'appli est passée à l'arrière-plan. Tant qu'un décompte est en cours, la promesse confiée à waitUntil le garde éveillé (cinq minutes
   au plus par message : l'appli redit l'heure de fin toutes les 20 s). Rien n'est envoyé nulle part.
   Limite connue : écran verrouillé, le téléphone peut s'endormir et l'annonce partir en retard ; elle dit alors depuis combien de temps. */
let pause = null, pauseDite = null;
const oublierPause = () => { if (pause) { clearTimeout(pause.t); pause.fini(); pause = null; } };
const fermerPauses = async garde => { for (const n of await self.registration.getNotifications({ tag: 'pause' })) if (garde((n.data && n.data.id) || '')) n.close(); };
async function direPause(d) {
  if (pauseDite === d.id) return;                                      // une seule annonce par repos : l'appli et ce fichier arrivent tous deux au bout du décompte
  pauseDite = d.id;
  if ((await self.registration.getNotifications({ tag: 'pause' })).some(n => n.data && n.data.id === d.id)) return;
  const retard = Date.now() - d.fin, depuis = retard >= 30000 ? 'Depuis ' + (retard < 90000 ? Math.round(retard / 1000) + ' s' : Math.round(retard / 60000) + ' min') + '. ' : '';
  await montrer('pause', d.titre, depuis + d.texte, { id: d.id, vib: [220, 110, 220, 110, 420] });
}
function pauseDemandee(e, d) {
  const id = typeof d.id === 'string' ? d.id.slice(0, 40) : '';
  if (d.stop) {                                                        // repos passé, ou retour dans l'appli : plus rien à annoncer
    if (pause && (!id || pause.id === id)) oublierPause();
    if (id) pauseDite = id;
    return e.waitUntil(fermerPauses(x => !id || x === id).catch(() => {}));
  }
  const fin = +d.fin; if (!id || !isFinite(fin)) return;
  const m = { id, fin, titre: String(d.titre || 'Repos terminé').slice(0, 60), texte: String(d.texte || '').slice(0, 200) };
  oublierPause();
  const reste = fin - Date.now();
  if (reste <= 0) return e.waitUntil(direPause(m).catch(() => {}));
  e.waitUntil(Promise.all([
    fermerPauses(x => x !== id).catch(() => {}),                       // l'annonce du repos d'avant n'a plus cours
    new Promise(fini => { pause = { id, fini, t: setTimeout(() => { pause = null; direPause(m).then(fini, fini); }, Math.min(reste, 3600000)) }; }),
  ]));
}
self.addEventListener('notificationclick', e => {
  const n = e.notification, tag = (n.data && n.data.tag) || n.tag; n.close();
  e.waitUntil((async () => {
    const fenetres = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
    if (e.action === 'verre') {
      // un verre déclaré depuis la notification : gardé ici, l'appli l'ajoute au journal dès qu'elle s'ouvre
      const now = new Date(), v = (await lire('verres')) || {}, auj = iso(now); v[auj] = Math.min(40, (v[auj] || 0) + 1); await ecrire('verres', v);
      for (const c of fenetres) c.postMessage({ rappels: 'verres' });
      const s = await situation(now);
      if (s) await (s.valide ? montrer('eau', 'Cible d’eau atteinte', 'Série : ' + pl(s.n, 'jour', 'jours') + ' de suite. Bien joué.', { discret: true }) : montrer('eau', 'Verre noté', 'Encore ' + pl(s.verres, 'verre', 'verres') + ' aujourd’hui.', { discret: true, verre: true }));
      return;
    }
    for (const c of fenetres) if ('focus' in c) { c.postMessage({ rappels: 'ouvrir', tag }); return c.focus(); }
    return self.clients.openWindow('./#' + (tag === 'sport' || tag === 'pause' ? 'sport' : 'accueil'));
  })());
});
