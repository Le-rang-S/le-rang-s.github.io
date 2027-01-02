/* =====================================================================
   INTERFACE (1/3) : état, sauvegarde, rendu, graphiques, accueil
   ===================================================================== */
/* Apparence : automatique (comme le téléphone), claire ou sombre. Le choix est gardé sur cet appareil, et posé avant le premier affichage. */
const THEME = {
  lire() { try { const t = localStorage.getItem('fj1:theme'); return t === 'dark' || t === 'light' ? t : ''; } catch (e) { return ''; } },
  appliquer(t) { const r = document.documentElement; if (t === 'dark' || t === 'light') r.setAttribute('data-theme', t); else r.removeAttribute('data-theme'); },
  choisir(t) {
    t = t === 'dark' || t === 'light' ? t : '';
    try { if (t) localStorage.setItem('fj1:theme', t); else localStorage.removeItem('fj1:theme'); } catch (e) { /* stockage indisponible : le choix vaut jusqu'à la fermeture */ }
    THEME.appliquer(t);
  },
};
THEME.appliquer(THEME.lire());
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const clone = o => (o == null ? o : JSON.parse(JSON.stringify(o)));
const newId = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const num = v => { const x = parseFloat(String(v == null ? '' : v).replace(',', '.').replace(/[^\d.\-]/g, '')); return isFinite(x) ? x : null; };
const fv = v => (v == null ? '' : String(v).replace('.', ','));
const ic = (n, c) => '<svg class="ic' + (c ? ' ' + c : '') + '" viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[n] || '') + '</svg>';
/* Icône de l'onglet Corps, dessinée pour l'appli : une silhouette dans son aura. */
ICONS.aura = '<path d="M4.5 21C3.2 18.8 2.6 16.4 3 14c.3-1.8 1-3.2 2-4.5.2 1.1.8 1.8 1.8 2.2C7.2 8 9 4.8 12 2.2c3 2.6 4.8 5.8 5.2 9.5 1-.4 1.6-1.1 1.8-2.2 1 1.3 1.7 2.7 2 4.5.4 2.4-.2 4.8-1.5 7"/><circle cx="12" cy="13" r="2.3"/><path d="M8 21c0-2.6 1.8-4.2 4-4.2s4 1.6 4 4.2"/>';
/* ---------- Le ciel de l'appli ----------
   Dessiné pour elle : nuages traditionnels à volutes, tous en rondeurs, et pics rocheux. Chaque forme est une réunion de lobes ronds ; son contour vient
   d'un trait épais passé sous l'aplat, et chaque volute prolonge le bord d'un lobe vers l'intérieur, en demi-cercles de plus en plus petits. */
const NU = (() => {
  const r1 = x => Math.round(x * 10) / 10, rad = d => d * Math.PI / 180;
  const volute = (cx, cy, R0, a0, a1, s, k2, k3) => {
    const R = R0 + 1.25, P = a => [cx + R * Math.cos(rad(a)), cy + R * Math.sin(rad(a))], p0 = P(a0), p1 = P(a1);
    const u = [(cx - p1[0]) / R, (cy - p1[1]) / R], r2 = R * k2, p2 = [p1[0] + 2 * r2 * u[0], p1[1] + 2 * r2 * u[1]], r3 = r2 * k3, p3 = [p2[0] - 2 * r3 * u[0], p2[1] - 2 * r3 * u[1]];
    return '<path d="M' + r1(p0[0]) + ' ' + r1(p0[1]) + 'A' + R + ' ' + R + ' 0 ' + (Math.abs(a1 - a0) > 180 ? 1 : 0) + ' ' + s + ' ' + r1(p1[0]) + ' ' + r1(p1[1]) + 'A' + r1(r2) + ' ' + r1(r2) + ' 0 0 ' + s + ' ' + r1(p2[0]) + ' ' + r1(p2[1]) + 'A' + r1(r3) + ' ' + r1(r3) + ' 0 0 ' + s + ' ' + r1(p3[0]) + ' ' + r1(p3[1]) + '"/>';
  };
  /* lobes : [cx, cy, rayon] ; plus : queue ou roche ; vol : [lobe, angle de départ, angle d'entrée, sens, rapports des demi-cercles] ; fils : traits intérieurs */
  const D = {
    a: { w: 150, h: 76, lobes: [[42, 45, 12], [66, 35, 19], [100, 32, 24], [62, 53, 10], [88, 55, 11], [114, 51, 11]], plus: '<path d="M38 37C26 39 14 46 2 47C16 54 36 61 56 59Z"/>', vol: [[2, 250, 450, 1, 0.62, 0.5], [1, 215, 385, 1, 0.6, 0.5]] },
    b: { w: 118, h: 62, lobes: [[30, 30, 19], [58, 24, 21], [82, 36, 14], [44, 44, 10], [66, 46, 10]], plus: '<path d="M84 28C94 31 104 37 116 38C104 44 92 50 76 48Z"/>', vol: [[1, 290, 110, 0, 0.62, 0.5], [0, 300, 140, 0, 0.6, 0.5]] },
    c: { w: 74, h: 40, lobes: [[24, 22, 13], [44, 18, 15], [36, 28, 9]], plus: '<path d="M50 16C58 19 64 24 72 25C64 29 56 33 44 31Z"/>', vol: [[1, 300, 120, 0, 0.6, 0.5]] },
    d: { w: 196, h: 70, lobes: [[30, 44, 13], [52, 35, 17], [82, 29, 22], [114, 33, 19], [142, 41, 15], [164, 47, 10], [64, 50, 12], [98, 52, 13], [128, 53, 11]], plus: '<path d="M26 36C16 39 8 45 1 47C12 53 28 59 56 57Z"/><path d="M162 40C172 42 182 47 195 48C182 54 166 60 136 58Z"/>', vol: [[2, 240, 440, 1, 0.62, 0.5], [1, 300, 130, 0, 0.6, 0.5], [3, 235, 400, 1, 0.58, 0.5]] },
    pic1: { w: 46, h: 100, lobes: [], plus: '<path d="M2 100L8 52C10 36 14 20 19 9C21 3 27 3 29 9C34 22 37 38 38 54L43 100Z"/>', vol: [], fils: '<path d="M15 40l-2 20M27 30l2 18M33 62l2 22M11 74l-1 16"/>' },
    pic2: { w: 66, h: 80, lobes: [], plus: '<path d="M2 80L8 44C10 30 15 18 21 12C24 8 29 9 31 14L34 24C36 16 41 6 46 4C50 2 54 6 55 12C58 26 60 42 61 56L63 80Z"/>', vol: [], fils: '<path d="M17 34l-2 18M44 22l2 18M52 48l2 18M27 50l1 16"/>' },
  }, out = {};
  for (const k in D) { const n = D[k]; out[k] = { w: n.w, h: n.h, f: n.lobes.map(l => '<circle cx="' + l[0] + '" cy="' + l[1] + '" r="' + l[2] + '"/>').join('') + n.plus, s: n.vol.map(v => volute(n.lobes[v[0]][0], n.lobes[v[0]][1], n.lobes[v[0]][2], v[1], v[2], v[3], v[4], v[5])).join('') + (n.fils || '') }; }
  return out;
})();
const nuCorps = (u, ombre) => (ombre ? '<g class="nu-d">' + u.f + '</g>' : '') + '<g class="nu-o">' + u.f + '</g><g class="nu-f">' + u.f + '</g><g class="nu-s">' + u.s + '</g>';
const nuage = (n, cls) => '<svg class="nu' + (cls ? ' ' + cls : '') + '" viewBox="0 0 ' + NU[n].w + ' ' + NU[n].h + '" aria-hidden="true">' + nuCorps(NU[n], true) + '</svg>';
/* Fin de page : une mer de nuages ronds d'où sortent quelques pics, devant le soleil. Décor seulement. */
const FIN = (() => {
  const pose = (n, x, y, s, miroir, c) => '<g class="' + c + '" transform="translate(' + (miroir ? x + NU[n].w * s : x) + ' ' + y + ') scale(' + (miroir ? -s : s) + ' ' + s + ')">' + nuCorps(NU[n]) + '</g>';
  return '<svg class="fin" viewBox="0 0 412 132" aria-hidden="true"><circle class="fin-a" cx="300" cy="78" r="36"/>'
    + pose('pic1', 56, 30, 1, 0, 'roc loin') + pose('pic2', 84, 56, 1, 0, 'roc') + pose('pic1', 350, 42, 0.9, 1, 'roc') + pose('pic2', 232, 74, 0.8, 1, 'roc loin')
    + pose('d', 118, 76, 0.95, 1, 'nua') + pose('b', 296, 80, 1.05, 0, 'nua') + pose('a', -22, 74, 1.02, 0, 'nua')
    + pose('d', 196, 98, 1.15, 0, 'nua') + pose('c', 150, 100, 1.1, 1, 'nua') + pose('d', -70, 104, 1.1, 1, 'nua') + pose('b', 92, 112, 0.9, 1, 'nua') + '</svg>';
})();
/* Un état vide : un petit nuage et la phrase qui dit quoi faire. */
const vide = (txt, id) => '<div class="rien"' + (id ? ' id="' + id + '"' : '') + '>' + nuage('c') + '<p>' + txt + '</p></div>';
const fmtJ = (iso, o) => dateOf(iso).toLocaleDateString('fr-FR', o || { day: 'numeric', month: 'short' });
const fmtLong = iso => dateOf(iso).toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const pl = (n, un, des) => n + ' ' + (n > 1 ? des : un);
const VIEWS = {}, ACTIONS = {}, CHANGES = {}, INPUTS = {}, FORMS = {}, SHEETS = {};
const VERSION = '@@VERSION@@';

/* ---------- État ---------- */
const S = { profile: null, plan: null, program: null, body: null, foods: null, coach: null, rang: null, days: {}, workouts: {} };
const TOP = ['profile', 'plan', 'program', 'body', 'foods', 'coach', 'rang'];
const UI = { tab: 'accueil', repas: 'journal', sport: 'seance', corps: 'suivi', jour: null, menuJour: null, plage: '3m', exo: null, cmpA: null, cmpB: null, top: false };
let SHEET = null, TODAY = isoOf(new Date()), TG = null, RANG = null, SERIES = null;
/* Hors de Claude, la page tourne comme une appli installée : données sur le téléphone, assistant par clé API personnelle. */
const AUTONOME = !(window.claude && typeof window.claude.use === 'function');
const Sync = { mode: 'boot', db: null, uid: null, key: 'local', synced: false, got: {}, late: false, err: null, saveErr: null, dirty: new Set(), hasMirror: false, timer: 0 };
const DEFAUT = {
  plan: () => ({ v: 1 }), program: () => ({ v: 1, push: [], pull: [], cardio: { type: 'Vélo', min: 20 } }),
  body: () => ({ v: 1, m: {}, b: {} }), foods: () => ({ v: 1, list: [] }), coach: () => ({ v: 1, chat: [] }), profile: () => ({ v: 1 }), rang: () => ({ v: 1, w: {} }),
};

/* ---------- Copie locale (affichage immédiat, saisies hors connexion) ---------- */
const LS = {
  get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); return true; } catch (e) { return false; /* stockage indisponible ou plein */ } },
};
function resetState() { for (const k of TOP) S[k] = null; S.days = {}; S.workouts = {}; Sync.dirty = new Set(); }
function loadMirror(key) {
  const m = LS.get('fj1:' + key); if (!m || !m.S) return false;
  for (const k of TOP) S[k] = m.S[k] || null;
  S.days = m.S.days || {}; S.workouts = m.S.workouts || {}; Sync.dirty = new Set(m.dirty || []);
  return true;
}
let mirrorT = 0;
function saveMirror() {
  clearTimeout(mirrorT);
  mirrorT = setTimeout(() => {
    /* En ligne, la copie locale ne garde que les 70 derniers jours (le reste est dans la sauvegarde). Sur le téléphone seul, elle garde tout. */
    const local = Sync.mode === 'local', lim = addDays(TODAY, -70), days = {}, m = { days, workouts: S.workouts };
    for (const d of Object.keys(S.days)) if (local || d >= lim || Sync.dirty.has('days/' + d)) days[d] = S.days[d];
    for (const k of TOP) m[k] = S[k];
    const ok = LS.set('fj1:' + Sync.key, { S: m, dirty: [...Sync.dirty], t: Date.now() });
    LS.set('fj1:last', Sync.key);
    if (local && !ok !== (Sync.saveErr === 'plein')) { Sync.saveErr = ok ? null : 'plein'; banner(); }
  }, 250);
}

/* ---------- Sauvegarde en ligne : un espace privé par personne ---------- */
function getDoc(key) { return key.startsWith('days/') ? S.days[key.slice(5)] : key.startsWith('workouts/') ? S.workouts[key.slice(9)] : S[key]; }
function putDoc(key, v) {
  if (key.startsWith('days/')) { if (v == null) delete S.days[key.slice(5)]; else S.days[key.slice(5)] = v; }
  else if (key.startsWith('workouts/')) { if (v == null) delete S.workouts[key.slice(9)]; else S.workouts[key.slice(9)] = v; }
  else S[key] = v;
}
function refOf(key) {
  const base = 'data/users/' + Sync.uid;
  if (key.startsWith('days/')) return Sync.db.doc(base + '/journal').collection('days').doc(key.slice(5));
  if (key.startsWith('workouts/')) return Sync.db.doc(base + '/sport').collection('workouts').doc(key.slice(9));
  return Sync.db.collection(base).doc(key);
}

async function initSync() {
  const cl = window.claude;
  if (!cl || typeof cl.use !== 'function') { Sync.mode = 'local'; Sync.key = 'local'; Sync.hasMirror = loadMirror('local'); Sync.synced = true; afterSync(); return; }
  const last = LS.get('fj1:last');
  if (last && last !== 'local') { Sync.key = last; Sync.hasMirror = loadMirror(last); render(); }
  let db = null, user = null, id = null;
  try { [db, user] = await Promise.all([cl.use('db'), cl.use('user')]); } catch (e) { /* vue sans stockage */ }
  try { id = user ? await user.id() : null; } catch (e) { id = null; }
  if (!db || !id) {
    if (Sync.hasMirror && Sync.key !== 'local') { Sync.mode = 'miroir'; afterSync(); return; }
    Sync.mode = 'local'; Sync.key = 'local'; resetState(); Sync.hasMirror = loadMirror('local'); Sync.synced = true; afterSync(); return;
  }
  if (Sync.key !== id) { resetState(); Sync.key = id; Sync.hasMirror = loadMirror(id); }
  Sync.mode = 'cloud'; Sync.db = db; Sync.uid = id;
  try { subscribe(); } catch (e) { Sync.err = 'unavailable'; }
  banner(); render();
}

function subscribe() {
  const base = 'data/users/' + Sync.uid, db = Sync.db;
  Sync.timer = setTimeout(() => { if (!Sync.synced) { Sync.late = true; banner(); render(); } }, 10000);
  const fail = e => { Sync.err = (e && e.code) || 'unavailable'; clearTimeout(Sync.timer); banner(); render(); };
  db.collection(base).onSnapshot(snap => {
    const vus = new Set();
    for (const d of snap.docs) { vus.add(d.id); if (TOP.includes(d.id) && !Sync.dirty.has(d.id)) S[d.id] = clone(d.data()); }
    if (!snap.metadata.fromCache) { for (const k of TOP) if (!vus.has(k) && !Sync.dirty.has(k)) S[k] = null; got('root'); }
    changed();
  }, fail);
  db.doc(base + '/journal').collection('days').orderBy('date', 'desc').limit(70).onSnapshot(snap => {
    for (const d of snap.docs) if (!Sync.dirty.has('days/' + d.id)) S.days[d.id] = clone(d.data());
    if (!snap.metadata.fromCache) got('days');
    changed();
  }, fail);
  db.doc(base + '/sport').collection('workouts').orderBy('date', 'desc').limit(300).onSnapshot(snap => {
    const vus = new Set();
    for (const d of snap.docs) { vus.add(d.id); if (!Sync.dirty.has('workouts/' + d.id)) S.workouts[d.id] = clone(d.data()); }
    if (!snap.metadata.fromCache) { for (const id of Object.keys(S.workouts)) if (!vus.has(id) && !Sync.dirty.has('workouts/' + id)) delete S.workouts[id]; got('wk'); }
    changed();
  }, fail);
}
function got(k) {
  Sync.got[k] = true;
  if (Sync.got.root && Sync.got.days && Sync.got.wk && !Sync.synced) {
    Sync.synced = true; Sync.late = false; clearTimeout(Sync.timer);
    for (const key of Sync.dirty) planifier(key, 60);          // saisies faites hors connexion
    afterSync();
  }
}
function changed() { saveMirror(); scheduleRender(30); }
function afterSync() { banner(); saveMirror(); render(); }

/* Une écriture à la fois par document, regroupée après une courte pause. */
const WQ = {};
function planifier(key, delai) { const w = WQ[key] || (WQ[key] = { t: 0, busy: false, again: false, tries: 0 }); clearTimeout(w.t); w.t = setTimeout(() => envoyer(key), delai == null ? 500 : delai); }
async function envoyer(key) {
  const w = WQ[key]; if (!w || Sync.mode !== 'cloud' || !Sync.synced) return;
  if (w.busy) { w.again = true; return; }
  w.busy = true; w.again = false;
  try {
    const data = getDoc(key), ref = refOf(key);
    if (data == null) await ref.delete(); else await ref.set(clone(data));
    w.tries = 0;
    if (!w.again) { Sync.dirty.delete(key); saveMirror(); }
    if (Sync.saveErr && !Sync.dirty.size) { Sync.saveErr = null; banner(); }
  } catch (e) {
    const code = e && e.code;
    if (code === 'quota_exceeded') Sync.saveErr = 'quota';
    else if (code === 'revoked' || code === 'not_granted') Sync.err = code;
    else if (code === 'invalid_argument' || code === 'transform_error') Sync.saveErr = 'refus';
    else { w.tries++; if (w.tries <= 3) w.again = true; else Sync.saveErr = 'offline'; }
    banner();
  } finally {
    w.busy = false;
    if (w.again) planifier(key, w.tries ? [4000, 20000, 60000][w.tries - 1] + Math.random() * 1500 : 300);
  }
}
window.addEventListener('online', () => { if (Sync.mode !== 'cloud' || !Sync.synced) return; for (const k of Sync.dirty) { if (WQ[k]) WQ[k].tries = 0; planifier(k, 200); } });

function canWrite() { return Sync.mode === 'local' || (Sync.mode === 'cloud' && (Sync.synced || Sync.hasMirror)); }
/* Toute modification passe par ici : mise à jour immédiate à l'écran, puis sauvegarde. */
function mutate(key, fn, o) {
  if (!canWrite()) { toast(Sync.mode === 'miroir' ? 'Lecture seule : connexion à tes données impossible ici.' : 'Tes données se chargent. Réessaie dans un instant.'); return false; }
  let cur = getDoc(key);
  cur = cur ? clone(cur) : key.startsWith('days/') ? { date: key.slice(5), meals: {} } : key.startsWith('workouts/') ? { id: key.slice(9) } : DEFAUT[key]();
  const r = fn(cur);
  putDoc(key, r === null ? null : cur);
  if (Sync.mode === 'cloud') { Sync.dirty.add(key); if (Sync.synced) planifier(key); }
  saveMirror();
  if (key !== 'rang' && (key === 'body' || key === 'profile' || key.startsWith('days/') || key.startsWith('workouts/'))) majRang();
  if (!o || !o.quiet) scheduleRender(o && o.wait ? 90 : 0);
  return true;
}
/* Barème changé : les XP déjà gagnés sont figés une fois dans le registre, sans attendre, pour que la saisie suivante compte déjà au nouveau barème. */
function figerXp() {
  if (!RANG || RANG.aJour || !S.profile || !canWrite() || (Sync.mode === 'cloud' && !Sync.synced)) return;
  const et = RANG;
  if (mutate('rang', r => { r.v = 1; r.w = et.w; r.b = et.acquis; r.r = REGLES_XP; }, { quiet: true })) RANG = rangEtat(S, TODAY);
}
/* Registre du rang : mis à jour après une saisie, jamais au simple chargement (sauf pour figer les XP acquis, ci-dessus). */
let rangT = 0;
function majRang() {
  clearTimeout(rangT);
  rangT = setTimeout(() => {
    if (!S.profile || !canWrite() || (Sync.mode === 'cloud' && !Sync.synced)) return;
    const jr = S.days && S.days[TODAY], cp = TG && jr && totalJour(jr).n > 0 ? cibleJour(TG, typeOf(TODAY)).p : null;
    if (cp && jr.pc !== cp) mutate('days/' + TODAY, day => { day.pc = cp; }, { quiet: true });      // la cible de protéines du jour reste notée avec lui : les XP d'un jour passé ne bougent plus
    const et = rangEtat(S, TODAY), w = et.w, e0 = (S.rang && S.rang.e) || null, e = TG ? registreEau(serieEau(S.days, TODAY, cibleEau, e0, tousLesJours()), e0) : e0;
    // barème changé : les XP déjà gagnés sont figés une fois (r.b), puis tout se compte au nouveau barème
    if (!et.aJour || JSON.stringify(w) !== JSON.stringify((S.rang && S.rang.w) || {}) || JSON.stringify(e) !== JSON.stringify(e0)) mutate('rang', r => { r.v = 1; r.w = w; if (e) r.e = e; if (r.r !== REGLES_XP) { r.b = et.acquis; r.r = REGLES_XP; } }, { quiet: true });
  }, 1200);
}

function banner() {
  let t = '';
  if (Sync.mode === 'miroir') t = 'Connexion à tes données impossible dans cette vue. Tu vois la dernière copie gardée sur cet appareil, en lecture seule.';
  else if (Sync.err) t = 'La sauvegarde en ligne s’est interrompue. Tes dernières saisies restent sur cet appareil : rouvre l’application pour reprendre.';
  else if (Sync.saveErr === 'quota') t = 'Espace de sauvegarde plein : les nouvelles saisies ne s’enregistrent plus en ligne.';
  else if (Sync.saveErr === 'refus') t = 'Cette vue ne peut pas enregistrer tes saisies en ligne.';
  else if (Sync.saveErr === 'offline') t = 'Hors connexion : tes saisies sont gardées sur cet appareil et partiront au retour du réseau.';
  else if (Sync.saveErr === 'plein') t = 'Le stockage de ce téléphone est plein ou bloqué : tes dernières saisies risquent de ne pas être gardées. Exporte tes données depuis les réglages.';
  else if (Sync.late && !Sync.synced) t = Sync.hasMirror ? 'Tes données mettent du temps à arriver. Ce que tu vois date peut-être de ta dernière visite.' : 'Tes données mettent du temps à arriver. Vérifie ta connexion.';
  const b = $('#banner'); b.textContent = t; b.hidden = !t;
}

/* ---------- Claude dans la page (lecture de photos, coach) ---------- */
const AI = { fn: null, lim: null, off: false };
async function initAI() {
  if (AUTONOME) { AI.fn = Cle.get() ? clientApi() : null; AI.lim = AI.fn ? { images: { maxCount: 4 } } : null; AI.off = false; if (AI.fn) majModeles(false); scheduleRender(); return; }
  try { const s = window.claude && window.claude.use ? await window.claude.use('sample') : null; if (!s) return; AI.fn = s; try { AI.lim = await s.limits(); } catch (e) { AI.lim = null; } scheduleRender(); }
  catch (e) { /* pas d'assistant dans cette vue */ }
}
const aiOk = () => !!AI.fn && !AI.off;
const aiImg = () => aiOk() && !!(AI.lim && AI.lim.images);
/* Lecture d'images et estimations : même appel dans Claude et sur le téléphone. `cote` réduit la photo avant l'envoi. */
async function aiJson(prompt, o) {
  o = o || {}; const p = { signal: o.signal };
  if (o.images && o.images.length) { const c = o.cote || (AUTONOME ? 1568 : 0); p.images = c ? await Promise.all(o.images.map(b => reduire(b, c))) : o.images; }
  return AI.fn.json(prompt, p);
}
async function reduire(blob, cote) {
  let bmp;
  try { bmp = await createImageBitmap(blob, { imageOrientation: 'from-image' }); } catch (e) { try { bmp = await createImageBitmap(blob); } catch (e2) { throw { code: 'image_rejected' }; } }
  const k = Math.min(1, cote / Math.max(bmp.width, bmp.height)), w = Math.max(1, Math.round(bmp.width * k)), h = Math.max(1, Math.round(bmp.height * k));
  const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
  const cx = cv.getContext('2d'); cx.fillStyle = '#fff'; cx.fillRect(0, 0, w, h); cx.drawImage(bmp, 0, 0, w, h); if (bmp.close) bmp.close();
  return await new Promise((ok, ko) => cv.toBlob(b => (b ? ok(b) : ko({ code: 'image_rejected' })), 'image/jpeg', 0.86));
}

/* ---------- Sur le téléphone : appels directs à l'API de Claude, avec la clé de la personne ----------
   La clé n'est écrite que dans le stockage de cet appareil. Elle n'apparaît ni dans le code ni dans le dépôt. */
const API = { url: 'https://api.anthropic.com/v1/', version: '2026-10-21', secours: { precis: ['claude-sonnet-5-6', 'Claude Sonnet'], eco: ['claude-haiku-5-5', 'Claude Haiku'] } };
const Cle = {
  get() { try { return localStorage.getItem('fj1:cle') || ''; } catch (e) { return ''; } },
  set(v) { try { if (v) localStorage.setItem('fj1:cle', v); else localStorage.removeItem('fj1:cle'); return true; } catch (e) { return false; } },
};
const apiEntetes = cle => ({ 'content-type': 'application/json', 'x-api-key': cle, 'anthropic-version': API.version, 'anthropic-dangerous-direct-browser-access': 'true' });
async function apiErreur(r) {
  let m = ''; try { const j = await r.json(); m = String((j && j.error && j.error.message) || ''); } catch (e) { /* corps illisible */ }
  const d = m.replace(/\s+/g, ' ').trim().slice(0, 200), avec = code => (d ? { code, detail: d } : { code });      // la réponse de l'API, pour que la personne sache à quoi s'en tenir
  if (r.status === 401) return { code: /^CORS requests are not allowed/i.test(m) ? 'navigateur_bloque' : 'cle_invalide' };
  if (r.status === 400 && /credit balance/i.test(m)) return avec('credit');                    // solde de crédits prépayés à zéro
  if (r.status === 402) return avec('facturation');                                            // paiement ou facturation à régler
  if (r.status === 400 && /spend limit|usage limit/i.test(m)) return avec('plafond');           // limite de dépense réglée dans la console
  if (r.status === 400 && /credit|billing/i.test(m)) return avec('credit');
  if (r.status === 403) return avec('cle_refusee');
  if (r.status === 404) return { code: 'modele' };
  if (r.status === 413 || (r.status === 400 && /image/i.test(m))) return { code: 'image_rejected' };
  if (r.status === 429) return avec('rate_limited');
  return avec('service');
}
const reseau = e => (e && e.code ? e : e && e.name === 'AbortError' ? { code: 'cancelled' } : { code: 'hors_ligne' });
/* Les modèles changent avec le temps : on demande la liste à l'API et on garde le plus récent de chaque gamme. */
async function listerModeles(cle) {
  let r; try { r = await fetch(API.url + 'models?limit=100', { headers: apiEntetes(cle) }); } catch (e) { throw reseau(e); }
  if (!r.ok) throw await apiErreur(r);
  const j = await r.json(), out = { t: Date.now() };
  for (const m of (j && j.data) || []) {
    if (!m || (m.lifecycle && m.lifecycle !== 'active')) continue;
    const cap = m.capabilities || {}, niveau = m.line === 'sonnet' ? 'precis' : m.line === 'haiku' ? 'eco' : null;
    if (!niveau || out[niveau] || (cap.image_input && cap.image_input.supported === false)) continue;
    out[niveau] = { id: String(m.id), nom: String(m.display_name || m.id).slice(0, 40), effort: !!(cap.effort && cap.effort.low && cap.effort.low.supported) };
  }
  return out;
}
async function majModeles(force) {
  const vu = LS.get('fj1:modeles');
  if (!force && vu && Date.now() - (vu.t || 0) < 7 * 864e5) return vu;
  try { const m = await listerModeles(Cle.get()); LS.set('fj1:modeles', m); return m; } catch (e) { if (force) throw e; return vu; }
}
function niveauIA() { return (LS.get('fj1:ia') || {}).niveau === 'eco' ? 'eco' : 'precis'; }
function modeleCourant() { const n = niveauIA(), m = (LS.get('fj1:modeles') || {})[n]; return m && m.id ? m : { id: API.secours[n][0], nom: API.secours[n][1], effort: true }; }
async function apiMessage(corps, o, retente) {
  const cle = Cle.get(); if (!cle) throw { code: 'cle_invalide' };
  const m = modeleCourant(), body = Object.assign({ model: m.id, max_tokens: 6000 }, corps);
  delete body.effort;
  if (m.effort && corps.effort) body.output_config = { effort: corps.effort };     // la réflexion compte dans max_tokens et se paie comme la réponse
  let r; try { r = await fetch(API.url + 'messages', { method: 'POST', headers: apiEntetes(cle), body: JSON.stringify(body), signal: o && o.signal }); } catch (e) { throw reseau(e); }
  if (r.ok) return r;
  const err = await apiErreur(r);
  if (err.code === 'modele' && !retente) { try { await majModeles(true); } catch (e) { throw err; } return apiMessage(corps, o, true); }
  throw err;
}
async function lireFlux(r, onText) {
  const rd = r.body.getReader(), dec = new TextDecoder(); let buf = '', text = '', stop = null;
  for (;;) {
    const { done, value } = await rd.read(); if (done) break;
    buf = (buf + dec.decode(value, { stream: true })).replace(/\r\n/g, '\n');
    let i;
    while ((i = buf.indexOf('\n\n')) >= 0) {
      const bloc = buf.slice(0, i); buf = buf.slice(i + 2);
      for (const ligne of bloc.split('\n')) {
        if (!ligne.startsWith('data:')) continue;
        let ev; try { ev = JSON.parse(ligne.slice(5).trim()); } catch (e) { continue; }
        if (ev.type === 'content_block_delta' && ev.delta && ev.delta.type === 'text_delta') { text += ev.delta.text; if (onText) onText({ text }); }
        else if (ev.type === 'message_delta' && ev.delta && ev.delta.stop_reason) stop = ev.delta.stop_reason;
        else if (ev.type === 'error') throw { code: 'service', text };
      }
    }
  }
  return { text, stop };
}
const base64De = blob => new Promise((ok, ko) => { const f = new FileReader(); f.onload = () => ok(String(f.result).split(',')[1] || ''); f.onerror = () => ko({ code: 'image_rejected' }); f.readAsDataURL(blob); });
function clientApi() {
  /* Même forme que l'assistant fourni par Claude : fn(tours, {onText, signal}) et fn.json(consigne, {images, signal}). */
  const fn = async (input, o) => {
    o = o || {}; const tours = [];
    for (const t of typeof input === 'string' ? [{ role: 'user', content: input }] : input) {     // deux tours de suite du même côté sont réunis
      const d = tours[tours.length - 1]; if (d && d.role === t.role) d.content += '\n\n' + t.content; else tours.push({ role: t.role, content: String(t.content) });
    }
    const r = await apiMessage({ messages: tours, stream: true, max_tokens: 3000, effort: 'low' }, o);    // conversation courte : effort bas, réponse rapide
    let res; try { res = await lireFlux(r, o.onText); } catch (e) { throw reseau(e); }
    if (res.stop === 'refusal') throw { code: 'refused', text: res.text };
    return { text: res.text, truncated: res.stop === 'max_tokens' };
  };
  fn.json = async (prompt, o) => {
    o = o || {}; const content = [];
    for (const b of o.images || []) content.push({ type: 'image', source: { type: 'base64', media_type: /^image\/(png|gif|webp)$/.test(b.type) ? b.type : 'image/jpeg', data: await base64De(b) } });
    content.push({ type: 'text', text: prompt });
    const r = await apiMessage({ messages: [{ role: 'user', content }] }, o);
    let j; try { j = await r.json(); } catch (e) { throw reseau(e); }
    if (j.stop_reason === 'refusal') throw { code: 'refused' };
    const txt = (j.content || []).filter(b => b.type === 'text').map(b => b.text).join(''), a = txt.indexOf('{'), z = txt.lastIndexOf('}');
    if (a < 0 || z <= a) throw { code: 'invalid_json' };
    try { return JSON.parse(txt.slice(a, z + 1)); } catch (e) { throw { code: 'invalid_json' }; }
  };
  return fn;
}

function aiErr(e) {
  const c = e && e.code, det = e && e.detail ? ' Réponse de l’API : « ' + e.detail + ' »' : '';
  if (c === 'cle_invalide') return 'Ta clé API n’est pas acceptée. Vérifie-la dans les réglages.';
  if (c === 'cle_refusee') return 'Cette clé API n’a pas le droit d’utiliser ce modèle. Vérifie-la dans la console Claude.' + det;
  if (c === 'navigateur_bloque') return 'Ton compte API refuse les appels faits depuis un navigateur. Ce réglage se change dans la console Claude.';
  if (c === 'credit') return 'L’API de Claude refuse la demande : le solde de crédits du compte de ta clé est à zéro. Ce solde est à part de ton abonnement Claude. Il se consulte et se recharge dans la console Claude, page Billing.' + det;
  if (c === 'facturation') return 'L’API de Claude signale un problème de paiement sur le compte de ta clé. Vérifie la page Billing de la console Claude.' + det;
  if (c === 'plafond') return 'Le compte de ta clé a atteint la limite de dépense réglée dans la console Claude.' + det;
  if (c === 'hors_ligne') return 'Pas de connexion. Réessaie quand le réseau revient.';
  if (c === 'modele') return 'Ce modèle n’est plus proposé. Ouvre les réglages pour actualiser la liste.';
  if (c === 'service') return 'Le service ne répond pas. Réessaie dans un instant.' + det;
  if (['not_granted', 'sampling_disabled', 'not_declared', 'capability_disabled', 'capability_removed'].includes(c)) { AI.off = true; scheduleRender(); return 'L’assistant n’est pas disponible dans cette vue.'; }
  if (c === 'images_unavailable') { if (AI.lim) AI.lim.images = null; return 'La lecture d’images n’est pas disponible ici. Saisis les valeurs à la main.'; }
  if (c === 'rate_limited') return (e.reason === 'usage_limit' ? 'Tu as atteint ta limite d’utilisation de Claude. Réessaie plus tard.' : 'Trop de demandes à la fois, ou plafond mensuel du compte atteint. Réessaie dans un instant.') + det;
  if (c === 'session_expired') return 'Ta session a expiré. Reconnecte-toi à Claude puis réessaie.';
  if (c === 'image_rejected') return 'Cette image n’est pas lisible. Essaie une photo plus nette ou une capture d’écran.';
  if (c === 'refused') return 'Claude n’a pas pu traiter cette demande. Reformule-la.';
  if (c === 'invalid_json') return 'La lecture n’a pas abouti. Réessaie, ou saisis les valeurs à la main.';
  if (c === 'cancelled') return '';
  return 'Le service ne répond pas. Réessaie dans un instant.';
}

/* ---------- Rendu ---------- */
const TABS = [['accueil', 'Accueil', 'house'], ['repas', 'Repas', 'utensils'], ['sport', 'Sport', 'dumbbell'], ['corps', 'Corps', 'aura'], ['coach', 'Coach', 'message-circle']];
/* Un caractère japonais en filigrane par rubrique : maintenant, manger, s'entraîner, corps, maître. Décor seulement. */
const KANJI = { accueil: '今', repas: '食', sport: '鍛', corps: '体', coach: '師' };
let rT = 0, rPending = false;
function scheduleRender(ms) { clearTimeout(rT); rT = setTimeout(render, ms || 0); }
function typing() { const a = document.activeElement; return !!a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== 'checkbox' && $('#view').contains(a); }
document.addEventListener('focusout', () => { if (rPending) scheduleRender(140); });
/* Règle de la maison : rien ne bouge à l'écran entre l'appui et le relâché d'un doigt. Après une saisie, le rendu attend donc la fin du geste. */

function chrome(on) {
  $('#tabs').hidden = !on; $('#gear').hidden = !on;
  const rb = $('#rangbtn'), kj = $('#kanji'), ci = $('#ciel');
  if (ci && !ci.firstChild) { ci.innerHTML = nuage('b') + nuage('c'); $('#fin').innerHTML = FIN; }          // le ciel de l'en-tête et la fin de page, posés une fois
  $('.bar').classList.toggle('nu', !on);
  if (!on) { $('#title').textContent = 'Rang S'; $('#subtitle').textContent = ''; rb.hidden = true; kj.textContent = '力'; return; }
  const t = TABS.find(x => x[0] === UI.tab) || TABS[0];
  $('#title').textContent = UI.tab === 'accueil' && S.profile.prenom ? 'Bonjour ' + S.profile.prenom : t[1];
  $('#subtitle').textContent = UI.tab === 'accueil' ? cap(fmtLong(TODAY)) : '';
  kj.textContent = KANJI[UI.tab] || '';
  rb.hidden = !RANG;
  if (RANG) { rb.className = 'rkb r-' + RANG.lettre; rb.innerHTML = xpJauge(RANG); rb.setAttribute('aria-label', xpLabel(RANG) + '. Voir le détail'); }
  for (const b of $$('#tabs button')) { if (b.dataset.tab === UI.tab) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current'); }
}
/* Passage de rang : un message et le tampon qui claque, sans rien ouvrir sous le doigt. */
let NIVEAU = null;      // passage de rang à fêter dès qu'aucune feuille n'occupe l'écran
function suiviRang() {
  if (!RANG || Sync.mode === 'miroir' || (Sync.mode === 'cloud' && !Sync.synced)) return;
  const k = 'fj1:rangvu:' + Sync.key, vu = LS.get(k);
  if (vu == null || RANG.idx < vu) { LS.set(k, RANG.idx); return; }
  if (RANG.idx > vu) { LS.set(k, RANG.idx); NIVEAU = { de: vu, a: RANG.idx }; }
}
/* Un rang gagné s'annonce par sa scène, avec trois petites vibrations puis une longue au moment où le nouveau tampon tombe (téléphones qui vibrent). */
/* Séries : jours d'eau et semaines de sport à la suite. La cible d'eau d'un jour passé est celle notée ce jour-là, sinon celle de son type de journée.
   Dans Claude, seuls les 70 derniers jours du journal sont chargés : au-delà, le registre gardé avec le rang prend le relais. */
const cibleEau = d => cibleJour(TG, typeOf(d)).eau;
const tousLesJours = () => Sync.mode !== 'cloud' || Object.keys(S.days).length < 70;
/* Une série qui grandit s'annonce une fois : son compteur saute et un message passe. Rien au chargement, rien quand elle baisse. */
const serieFete = {};
function suiviSeries() {
  if (!SERIES || Sync.mode === 'miroir' || (Sync.mode === 'cloud' && !Sync.synced)) return;
  const k = 'fj1:serievu:' + Sync.key, vu = LS.get(k), a = [SERIES.eau.n, SERIES.sport.n];
  if (!Array.isArray(vu)) { LS.set(k, a); return; }
  if (a[0] > vu[0]) { serieFete.eau = true; toast(a[0] === 1 ? 'Série d’eau lancée' : 'Série d’eau : ' + a[0] + ' jours de suite'); }
  if (a[1] > vu[1]) { serieFete.sport = true; toast(a[1] === 1 ? 'Série de sport lancée' : 'Série de sport : ' + a[1] + ' semaines de suite'); }
  if (a[0] !== vu[0] || a[1] !== vu[1]) LS.set(k, a);
}
function feterRang() {
  if (!NIVEAU || SHEET || !RANG) return;
  if (retourEnCours) { setTimeout(feterRang, 120); return; }          // la feuille d'avant remonte encore l'historique : ouvrir la scène maintenant pourrait la refermer aussitôt
  const n = NIVEAU; NIVEAU = null;
  clearTimeout(toastT); $('#toast').classList.remove('on');          // un message en cours (« Ajouté au journal ») ne doit pas couvrir la scène
  openSheet('niveau', n);
  try { if (navigator.vibrate && !matchMedia('(prefers-reduced-motion: reduce)').matches) navigator.vibrate([25, 150, 25, 150, 25, 325, 110 + 30 * n.a]); } catch (e) { /* pas de vibreur */ }
}

function render() {
  if (typing()) { rPending = true; return; }
  rPending = false; TODAY = isoOf(new Date());
  const v = $('#view'), sc = $('#scroll');
  if (!S.profile) {
    chrome(false);
    const attente = Sync.mode === 'boot' || (Sync.mode === 'cloud' && !Sync.synced && !Sync.err);
    v.innerHTML = attente ? '<div class="load"><i></i><p>Chargement de tes données…</p></div>' : Sync.mode === 'miroir' || Sync.err ? '<p class="empty">Impossible de charger tes données pour l’instant. Rouvre l’application depuis Claude.</p>' : viewBienvenue();
    return;
  }
  TG = computeTargets(S.profile, S.body, TODAY);
  RANG = TG ? rangEtat(S, TODAY) : null; figerXp(); suiviRang(); suiviXp();
  SERIES = RANG ? { eau: serieEau(S.days, TODAY, cibleEau, (S.rang || {}).e, tousLesJours()), sport: serieSport(RANG.w, TODAY) } : null; suiviSeries();
  chrome(true);
  const y = sc.scrollTop;
  v.innerHTML = TG ? VIEWS[UI.tab]() : '<p class="empty">Il manque une pesée pour calculer tes cibles.</p><button class="btn" data-a="mesure">Noter une pesée</button>';
  mount(v);
  if (!ecVu) { ecVu = true; setTimeout(ecAJour, 0); }
  heureVu = heureSigne();
  sc.scrollTop = UI.top ? 0 : y; UI.top = false;
  renderRest();
  feterRang();
  if (AUTONOME) RAPPELS.noter();
}
function mount(root) {
  for (const el of $$('[data-tape]', root)) mountTape(el);
  for (const el of $$('[data-chart]', root)) { const f = CHARTS[el.dataset.chart]; if (f) f(el); }
}
let rsT = 0;
window.addEventListener('resize', () => { clearTimeout(rsT); rsT = setTimeout(() => { if (!typing()) mount($('#view')); }, 200); });

function go(tab) {
  UI.top = true;
  if (AUTONOME) { try { history.replaceState(history.state, '', '#' + tab); } catch (e) { /* adresse non modifiable */ } UI.tab = tab; render(); return; }      // appli installée : les rubriques n'empilent pas d'historique
  if (location.hash.replace('#', '') === tab) { UI.tab = tab; render(); return; }
  try { location.hash = tab; } catch (e) { UI.tab = tab; render(); }
  setTimeout(() => { if (UI.tab !== tab) { UI.tab = tab; render(); } }, 80);      // si la vue ne transmet pas le changement d'ancre
}
window.addEventListener('hashchange', () => { const h = location.hash.replace('#', ''); if (TABS.some(t => t[0] === h) && h !== UI.tab) { UI.tab = h; UI.top = true; if (SHEET) closeSheet(true, true); render(); } });
ACTIONS.go = el => { if (el.dataset.sub) UI[el.dataset.tab] = el.dataset.sub; go(el.dataset.tab); };
ACTIONS.sub = el => { UI[el.dataset.k] = el.dataset.v; render(); };

/* ---------- Feuilles, messages ---------- */
/* Appli installée : le bouton Retour du téléphone ferme la feuille ouverte au lieu de quitter l'appli. */
let retourFeuille = false, retourEnCours = false;      // retourEnCours : l'appli vient de demander un retour d'historique, qui n'est pas encore arrivé
function openSheet(name, p) {
  SHEET = Object.assign({ name }, p || {}); renderSheet();
  if (AUTONOME && !retourFeuille) { try { history.pushState({ feuille: 1 }, ''); retourFeuille = true; } catch (e) { /* historique indisponible */ } }
}
function closeSheet(silent, parRetour) {
  if (!SHEET) return;
  if (SHEET.url) { try { URL.revokeObjectURL(SHEET.url); } catch (e) { /* rien */ } }
  if (SHEET.ctl) { try { SHEET.ctl.abort(); } catch (e) { /* rien */ } }
  SHEET = null; renderSheet(); if (!silent) scheduleRender();
  if (!retourFeuille) return;
  if (parRetour) retourFeuille = false;
  else setTimeout(() => { if (!SHEET && retourFeuille) { retourFeuille = false; retourEnCours = true; setTimeout(() => { retourEnCours = false; }, 600); try { history.back(); } catch (e) { retourEnCours = false; } } }, 0);    // sauf si une autre feuille s'est ouverte entre-temps
}
window.addEventListener('popstate', () => { retourEnCours = false; if (retourFeuille && SHEET) closeSheet(false, true); else if (!SHEET) retourFeuille = false; });
function renderSheet() {
  const root = $('#sheets'), old = $('.sheet-b', root), y = old && root.dataset.n === (SHEET && SHEET.name + (SHEET.etape || '')) ? old.scrollTop : 0;
  if (!SHEET || !SHEETS[SHEET.name]) { root.innerHTML = ''; root.dataset.n = ''; return; }
  const c = SHEETS[SHEET.name](SHEET);
  root.dataset.n = SHEET.name + (SHEET.etape || '');
  root.innerHTML = '<div class="scrim" data-a="close"></div><section class="sheet" role="dialog" aria-modal="true" aria-label="' + esc(c.t) + '"><header class="sheet-h">'
    + (c.back ? '<button class="ibtn" data-a="' + c.back + '" aria-label="Retour">' + ic('chevron-left') + '</button>' : '')
    + '<h2>' + esc(c.t) + '</h2><button class="ibtn" data-a="close" aria-label="Fermer">' + ic('x') + '</button></header><div class="sheet-b">' + c.h + '</div>'
    + (c.f ? '<footer class="sheet-f">' + c.f + '</footer>' : '') + '</section>';
  mount(root);
  const nb = $('.sheet-b', root); if (nb) nb.scrollTop = y;
}
ACTIONS.close = () => closeSheet();
let toastT = 0;
/* Éclat d'impact au centre d'un bouton qu'on vient de valider. La position est lue tout de suite : le bouton peut être redessiné ensuite. */
function eclat(el, couleur) {
  try {
    if (!el || !el.getBoundingClientRect) return;
    const r = el.getBoundingClientRect(); if (!r.width) return;
    const e = document.createElement('i'); e.className = 'eclat'; e.setAttribute('aria-hidden', 'true');
    e.style.left = (r.left + r.width / 2) + 'px'; e.style.top = (r.top + r.height / 2) + 'px'; if (couleur) e.style.setProperty('--ec', couleur);
    document.body.appendChild(e); setTimeout(() => e.remove(), 700);
  } catch (e) { /* décor seulement */ }
}
function toast(t) { const el = $('#toast'); el.textContent = t; el.classList.add('on'); clearTimeout(toastT); toastT = setTimeout(() => el.classList.remove('on'), clamp(1200 + String(t).length * 50, 2600, 6000)); }      // un message plus long reste plus longtemps
/* Horaires des repas : l'heure qu'il est, où en sont les repas d'aujourd'hui, et la ligne à afficher sous un repas prévu. */
const nowMin = () => { const n = new Date(); return n.getHours() * 60 + n.getMinutes(); };
const etatDuJour = d => (d === TODAY && S.profile ? etatRepas(S.days[d], planJour(d), heuresDe(S.profile), nowMin()) : null);
const quandLigne = e => { const q = e ? quandRepas(e, nowMin()) : null; return q ? '<span class="quand q-' + q.ton + '" data-s="' + e.s + '">' + ic('clock', 's') + '<span>' + esc(q.t) + '</span></span>' : ''; };
/* La cible d'eau gardée avec la journée en cours (pour la série, une fois le jour passé) suit le réglage et le type de journée du moment. */
let ecVu = false;
function ecAJour() { const j = S.days && S.days[TODAY]; if (S.profile && TG && j && j.eau > 0 && j.ec !== cibleEau(TODAY) && canWrite()) mutate('days/' + TODAY, day => { day.ec = cibleEau(TODAY); }, { quiet: true }); }
/* Journée décalée par un repas tardif : la suite prévue, en une note. */
const NOMS_REPAS = { pdj: 'petit-déjeuner', dej: 'déjeuner', col: 'collation', din: 'dîner' };
const decaleNote = er => { const t = planTexte(er, NOMS_REPAS); return t ? '<p class="decale">' + ic('clock', 's') + '<span>' + esc(t) + '</span></p>' : ''; };
/* L'heure avance : chaque minute, les lignes d'horaire se mettent à jour sur place. L'écran n'est redessiné que si un repas change d'état
   (le délai est écoulé, l'heure limite est passée), et jamais pendant un geste : rien ne bouge sous le doigt. */
const heureSigne = () => { const er = etatDuJour(TODAY); return er ? SLOTS.map(s => (er.slots[s] || {}).etat).join() + '>' + er.prochain + '>' + planTexte(er, NOMS_REPAS) : ''; };
const heureVue = () => !SHEET && !!S.profile && !!TG && (UI.tab === 'accueil' || (UI.tab === 'repas' && UI.repas === 'journal' && !UI.jour));
let heureVu = '', doigt = false, defile = 0, heureT = 0;
function heureTic() {
  clearTimeout(heureT);
  if (document.hidden || !heureVue()) return;
  const er = etatDuJour(TODAY); if (!er) return;
  if (heureSigne() !== heureVu) { if (doigt || typing() || Date.now() - defile < 600) heureT = setTimeout(heureTic, 1500); else scheduleRender(); return; }
  const now = nowMin();
  for (const el of document.querySelectorAll('#view .quand[data-s]')) { const q = quandRepas(er.slots[el.dataset.s], now); if (q && el.lastChild) el.lastChild.textContent = q.t; }
}
/* Demande de confirmation, dans la page. */
function confirmer(t, texte, oui, cb) { openSheet('confirm', { t, texte, oui, cb }); }
SHEETS.confirm = s => ({ t: s.t, h: '<p style="padding:10px 0">' + esc(s.texte) + '</p>', f: '<button class="btn line" data-a="close">Annuler</button><button class="btn" data-a="confirm-oui">' + esc(s.oui) + '</button>' });
ACTIONS['confirm-oui'] = () => { const cb = SHEET && SHEET.cb; closeSheet(true); if (cb) cb(); scheduleRender(); };

/* ---------- Petits composants ---------- */
const fld = (id, label, val, o) => { o = o || {}; return '<div class="f"><label for="' + id + '">' + label + '</label><input class="in" id="' + id + '" name="' + id + '" type="' + (o.type || 'text') + '"' + (o.mode ? ' inputmode="' + o.mode + '"' : '') + ' value="' + esc(val == null ? '' : val) + '"' + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.max ? ' max="' + o.max + '"' : '') + (o.min ? ' min="' + o.min + '"' : '') + (o.list ? ' list="' + o.list + '"' : '') + (o.c ? ' data-c="' + o.c + '"' : '') + (o.i ? ' data-i="' + o.i + '"' : '') + ' autocomplete="off">' + (o.hint ? '<span class="hint">' + o.hint + '</span>' : '') + '</div>'; };
const sel = (id, label, val, opts, c) => '<div class="f"><label for="' + id + '">' + label + '</label><select class="in" id="' + id + '" name="' + id + '"' + (c ? ' data-c="' + c + '"' : '') + '>' + opts.map(o => '<option value="' + esc(o[0]) + '"' + (String(o[0]) === String(val) ? ' selected' : '') + '>' + esc(o[1]) + '</option>').join('') + '</select></div>';
const seg = (k, opts) => '<div class="seg" role="group">' + opts.map(o => '<button data-a="sub" data-k="' + k + '" data-v="' + o[0] + '" aria-pressed="' + (UI[k] === o[0]) + '">' + o[1] + '</button>').join('') + '</div>';
const TON = { ok: ['circle-check', 't-ok'], info: ['info', 't-info'], warn: ['triangle-alert', 't-warn'], crit: ['circle-alert', 't-crit'] };
const pill = (ton, txt) => '<span class="pill ' + TON[ton][1] + '">' + ic(TON[ton][0]) + esc(txt) + '</span>';
/* Exemples affichés entre parenthèses sous chaque famille de nutriments, pour savoir de quoi on parle. */
const EX_MACRO = { 'Protéines': 'viande, œufs, yaourt, whey', 'Glucides': 'pain, riz, pâtes, fruits', 'Lipides': 'huile, beurre, fromage, noix' };
function meterRow(label, val, cible, unit, color) {
  const pct = cible ? clamp(val / cible * 100, 0, 100) : 0;
  return '<div class="mrow"><div class="mrow-h"><span><i class="sw" style="background:' + color + '"></i>' + label + (EX_MACRO[label] ? '<small class="ex">(' + EX_MACRO[label] + ')</small>' : '') + '</span><span class="num"><b>' + nf(Math.round(val)) + '</b> sur ' + nf(cible) + ' ' + unit + '</span></div>'
    + '<span class="meter" style="--c:' + color + ';--v:' + pct.toFixed(1) + '" role="img" aria-label="' + label + ' : ' + nf(Math.round(val)) + ' sur ' + nf(cible) + ' ' + unit + '"><i></i></span></div>';
}
function typeOf(d) { const dd = S.days[d]; return (dd && dd.type) || (S.profile.jours || {})[jourKey(d)] || 'repos'; }
function planJour(d) { const t = typeOf(d), day = S.days[d] || {}; return appliquerAj(buildDay(S.plan, jourKey(d), t, t === 'repos' ? TG.repos : TG.sport, day.sans), day.aj); }
function brouillon() { return Object.values(S.workouts).find(w => w && !w.done) || null; }

/* Résumé des apports : énergie restante, répartition, puis une jauge par macronutriment. */
function apports(tot, cj) {
  const reste = Math.round(cj.k - tot.k), pct = clamp(tot.k / cj.k * 100, 0, 100), haut = tot.k > cj.k * 1.1;
  let h = '<div class="energy"><p class="energy-n">';
  h += reste >= 0 ? '<b class="big num">' + nf(reste) + '</b><span>kcal restantes</span>' : '<b class="big num">' + nf(-reste) + '</b><span>kcal au-dessus de la cible</span>';
  h += '</p><p class="sub num">' + nf(Math.round(tot.k)) + ' mangées sur ' + nf(cj.k) + (haut ? ' ' + pill('warn', 'au-dessus de la cible') : '') + '</p>';
  h += '<span class="meter thick" style="--v:' + pct.toFixed(1) + (haut ? ';--c:var(--serious)' : '') + '" role="img" aria-label="Énergie : ' + nf(Math.round(tot.k)) + ' sur ' + nf(cj.k) + ' kcal"><i></i></span></div>';
  const kp = tot.p * 4, kg = tot.g * 4, kl = tot.l * 9, kt = kp + kg + kl;
  if (kt > 20) h += '<div class="split" role="img" aria-label="Répartition de l’énergie : protéines ' + Math.round(kp / kt * 100) + ' %, glucides ' + Math.round(kg / kt * 100) + ' %, lipides ' + Math.round(kl / kt * 100) + ' %">'
    + '<i style="flex:' + kp.toFixed(0) + ';background:var(--s1)"></i><i style="flex:' + kg.toFixed(0) + ';background:var(--s2)"></i><i style="flex:' + kl.toFixed(0) + ';background:var(--s3)"></i></div>';
  h += '<div class="mlist">' + meterRow('Protéines', tot.p, cj.p, 'g', 'var(--s1)') + meterRow('Glucides', tot.g, cj.g, 'g', 'var(--s2)') + meterRow('Lipides', tot.l, cj.l, 'g', 'var(--s3)') + '</div>';
  return h;
}
const litres = v => nf(v / 1000, 2).replace(/,?0+$/, '');
/* Les verres du jour. Avec une fourchette : les verres jusqu'au minimum, puis ceux qui mènent au plafond, en pointillé. Rien au-delà. */
function eauBloc(d, day, cj) {
  const ml = (day && day.eau) || 0, nMin = Math.round(cj.eau / 250), n = Math.round((cj.eauMax || cj.eau) / 250);
  let h = '<div class="water"><div class="mrow-h"><span>Eau</span><span class="num"><b>' + litres(ml) + ' L</b> sur ' + (cj.eauMax ? litres(cj.eau) + ' à ' + litres(cj.eauMax) : nf(cj.eau / 1000, 1)) + ' L</span></div><div class="glasses" role="group" aria-label="Verres d’eau de 25 cl">';
  for (let i = 1; i <= n; i++) h += '<button class="glass' + (i > nMin ? ' plus' : '') + '" data-a="eau" data-d="' + d + '" data-n="' + i + '" aria-pressed="' + (ml >= i * 250) + '" aria-label="' + i + ' verre' + (i > 1 ? 's' : '') + (i > nMin ? ', au-delà du minimum' : '') + '"></button>';
  return h + '</div><span class="hint">Un verre vaut 25 cl. Touche le dernier verre plein pour le retirer.' + (cj.eauMax ? ' Objectif atteint dès ' + litres(cj.eau) + ' L ; les verres en pointillé mènent à ' + litres(cj.eauMax) + ' L, ton plafond.' + (cj.sport ? ' Jour de séance : vise plutôt le haut de la fourchette.' : '') : '') + '</span></div>';
}
function suppBloc(d, day, tot) {
  const sv = S.profile.suivi || {}; if (!sv.whey && !sv.crea) return '';
  let h = '<div class="supp">';
  if (sv.crea) h += '<button class="chip" data-a="crea" data-d="' + d + '" aria-pressed="' + !!(day && day.crea) + '">' + (day && day.crea ? ic('check', 's') : '') + 'Créatine prise</button>';
  if (sv.whey) h += '<button class="chip" data-a="whey" data-d="' + d + '">' + ic('plus', 's') + 'Whey' + (tot.whey ? ' (' + nf(tot.whey, tot.whey % 1 ? 1 : 0) + ' aujourd’hui)' : '') + '</button>';
  return h + '</div>';
}
ACTIONS.eau = el => { const d = el.dataset.d, n = +el.dataset.n; let plus = false; mutate('days/' + d, day => { const cur = day.eau || 0; day.eau = cur === n * 250 ? (n - 1) * 250 : n * 250; plus = day.eau > cur; day.ec = cibleEau(d); }); if (plus) eclat(el, 'var(--blue)'); };      // ec : la cible de ce jour-là, gardée pour la série
ACTIONS.crea = el => mutate('days/' + el.dataset.d, day => { day.crea = !day.crea; });
ACTIONS.whey = el => { const f = F.whey; mutate('days/' + el.dataset.d, day => { day.meals = day.meals || {}; (day.meals.extra = day.meals.extra || []).push({ id: newId(), n: 'Whey (1 dose)', k: Math.round(f.k * 0.3), p: +(f.p * 0.3).toFixed(1), g: +(f.g * 0.3).toFixed(1), l: +(f.l * 0.3).toFixed(1), x: 1, w: 1 }); }); toast('Dose de whey ajoutée au journal'); };

/* ---------- Jauge d'aura : la règle graduée du poids et du tour de taille ----------
   Une bande sombre et penchée, cernée d'encre comme les titres, avec son ombre franche. Graduations claires, repères jaunes,
   étoile sur l'objectif. Le chemin parcouru se remplit d'énergie, de l'orange au jaune ; un recul se lit en hachures, sans éclat. */
let tapeVu = false, tapeN = 0;
const etoile = (cx, cy, R, r) => { let d = ''; for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + i * Math.PI / 5, q = i % 2 ? r : R; d += (i ? 'L' : 'M') + (cx + q * Math.cos(a)).toFixed(1) + ',' + (cy + q * Math.sin(a)).toFixed(1); } return d + 'Z'; };
function drawTape(el, o) {
  const id = 'tp' + (++tapeN), Wt = Math.max(240, el.clientWidth || 328), W = Wt - 5, top = 20, th = 44, bas = top + th, H = bas + 26, dx = 10, f = v => v.toFixed(1);
  const vals = [o.start, o.cur, o.goal].filter(v => v != null);
  let lo = Math.min(...vals), hi = Math.max(...vals); const span = Math.max(hi - lo, o.min || 2); const c = (lo + hi) / 2; lo = Math.min(lo, c - span / 2) - span * 0.1; hi = Math.max(hi, c + span / 2) + span * 0.1;
  const rev = o.goal != null && o.start != null ? o.goal < o.start : true;
  const X = v => (rev ? hi - v : v - lo) / (hi - lo) * W, px = W / (hi - lo);
  const pas = [0.1, 0.2, 0.5, 1, 2, 5, 10].find(p => p * px >= 5) || 10, gros = [1, 2, 5, 10, 20, 50].find(p => p * px >= 36) || 50;
  const xs = o.start != null ? X(o.start) : null, xc = o.cur != null ? X(o.cur) : null, xg = o.goal != null ? X(o.goal) : null;
  const forme = dx + ',' + top + ' ' + W + ',' + top + ' ' + (W - dx) + ',' + bas + ' 0,' + bas;
  const defs = '<clipPath id="' + id + 'c"><polygon points="' + forme + '"/></clipPath>'
    + '<linearGradient id="' + id + 'o" x1="0" x2="1"><stop offset="0" stop-color="#1f6ef2" stop-opacity="0"/><stop offset="1" stop-color="#1f6ef2" stop-opacity=".55"/></linearGradient>'
    + '<pattern id="' + id + 'd" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(30)"><circle cx="3.5" cy="3.5" r="1.1" fill="#fff" opacity=".13"/></pattern>'
    + '<linearGradient id="' + id + 'f" x1="0" x2="1"><stop offset="0" stop-color="#ff6b1a"/><stop offset="1" stop-color="#ffd31a"/></linearGradient>'
    + '<pattern id="' + id + 's" width="16" height="16" patternUnits="userSpaceOnUse" patternTransform="skewX(-28)"><rect width="5" height="16" fill="#fff" opacity=".28"/></pattern>'
    + '<pattern id="' + id + 'h" width="7" height="7" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="2.4" height="7" fill="#fff" opacity=".3"/></pattern>';
  let g = '<polygon class="omb" points="' + forme + '" transform="translate(4,4)"/><polygon class="body" points="' + forme + '"/>', dans = '<rect x="0" y="' + top + '" width="' + W + '" height="' + th + '" fill="url(#' + id + 'o)"/><rect x="0" y="' + top + '" width="' + W + '" height="' + th + '" fill="url(#' + id + 'd)"/>';
  // le chemin parcouru : de l'énergie s'il rapproche de l'objectif, des hachures sinon
  const ecart = xs != null && xc != null && Math.abs(xs - xc) > 1, vers = ecart && xg != null && Math.sign(xc - xs) === Math.sign(xg - xs), anime = vers && !tapeVu;
  if (ecart) {
    const x1 = Math.min(xs, xc), l = Math.abs(xc - xs), y = bas - 15;
    dans += vers ? '<g class="fait" style="transform-origin:' + f(xs) + 'px 0;transform:scaleX(' + (anime ? 0 : 1) + ')"><rect x="' + f(x1) + '" y="' + y + '" width="' + f(l) + '" height="15" fill="url(#' + id + 'f)"/><rect x="' + f(x1) + '" y="' + y + '" width="' + f(l) + '" height="15" fill="url(#' + id + 's)"/><rect x="' + f(xc - 1.5) + '" y="' + (y - 3) + '" width="3" height="18" fill="#fff"/></g>'
      : '<rect x="' + f(x1) + '" y="' + y + '" width="' + f(l) + '" height="15" fill="url(#' + id + 'h)"/>';
  }
  g += '<g clip-path="url(#' + id + 'c)">' + dans + '</g>';
  for (let i = Math.ceil(lo / pas); i * pas <= hi; i++) {
    const v = +(i * pas).toFixed(2), x = X(v); if (x < dx + 2 || x > W - 3) continue;
    const maj = Math.abs(v / gros - Math.round(v / gros)) < 1e-6, mid = !maj && Math.abs(v * 2 / gros - Math.round(v * 2 / gros)) < 1e-6;
    g += '<line class="tk' + (maj ? ' M' : mid ? ' m' : '') + '" x1="' + f(x) + '" x2="' + f(x) + '" y1="' + (top + 1) + '" y2="' + (top + (maj ? 16 : mid ? 10 : 6)) + '"/>';
    if (maj && x > 16 && x < W - 16) g += '<text class="tn" x="' + f(x) + '" y="' + (top + 30) + '" text-anchor="middle">' + nf(v) + '</text>';
  }
  const nom = (x, t) => '<text class="ml" x="' + f(x) + '" y="' + (H - 3) + '" text-anchor="' + (x < 70 ? 'start' : x > W - 70 ? 'end' : 'middle') + '">' + t + '</text>';
  const loin = xs != null && xg != null ? Math.abs(xs - xg) > 150 : true;
  if (xs != null && (loin || xg == null)) g += '<line class="mk" x1="' + f(xs) + '" x2="' + f(xs) + '" y1="' + (bas - 9) + '" y2="' + (bas + 6) + '"/><line class="mk in" x1="' + f(xs) + '" x2="' + f(xs) + '" y1="' + (bas - 9) + '" y2="' + (bas - 1.5) + '"/>' + nom(xs, 'Départ ' + nf(o.start, 1));
  if (xg != null) g += '<path class="star" d="' + etoile(xg, bas + 1, 9.5, 4.2) + '"/>' + nom(xg, 'Objectif ' + nf(o.goal, 1));
  const x0 = xs != null && !tapeVu ? xs : xc;
  if (xc != null) g += '<g class="ptr" style="transform:translate(' + f(x0) + 'px,0)"><path class="lz" d="M0,' + (top + 1) + ' L-9,' + (top - 9) + ' L0,' + (top - 19) + ' L9,' + (top - 9) + ' Z"/><path class="co" d="M0,' + (top - 4.5) + ' L-4,' + (top - 9) + ' L0,' + (top - 13.5) + ' L4,' + (top - 9) + ' Z"/></g>';
  el.innerHTML = '<svg viewBox="0 0 ' + Wt + ' ' + H + '" role="img" aria-label="' + esc(o.label) + '"><defs>' + defs + '</defs>' + g + '</svg>';
  if (xc != null && (x0 !== xc || anime)) requestAnimationFrame(() => requestAnimationFrame(() => { const p = $('.ptr', el), z = $('.fait', el); if (p) p.style.transform = 'translate(' + f(xc) + 'px,0)'; if (z) z.style.transform = 'scaleX(1)'; }));
  tapeVu = true;
}
function depart(champ) { const a = serie(S.body, champ); if (!a.length) return null; const d0 = S.profile.depart; return (d0 && a.find(x => x.d >= d0)) || a[0]; }
function mountTape(el) {
  const k = el.dataset.tape, champ = k === 'taille' ? 't' : 'p', a = serie(S.body, champ); if (!a.length) return;
  const st = depart(champ), cur = a[a.length - 1], obj = (S.profile.obj || {})[k === 'taille' ? 'taille' : 'poids'];
  const u = k === 'taille' ? 'cm' : 'kg';
  drawTape(el, { start: st.v, cur: cur.v, goal: obj || null, min: k === 'taille' ? 4 : 2, label: (k === 'taille' ? 'Tour de taille' : 'Poids') + ' : départ ' + nf(st.v, 1) + ' ' + u + ', actuel ' + nf(cur.v, 1) + ' ' + u + (obj ? ', objectif ' + nf(obj, 1) + ' ' + u : '') });
}

/* ---------- Graphiques ---------- */
const CHARTS = {};
function ticksY(lo, hi, n) {
  const brut = (hi - lo) / n, p = Math.pow(10, Math.floor(Math.log10(brut))), f = brut / p, st = (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p, a = [];
  for (let v = Math.ceil(lo / st - 1e-9) * st; v <= hi + 1e-9; v += st) a.push(+v.toFixed(6));
  return a;
}
const fmtTick = v => (v < 0 ? '−' : '') + nf(Math.abs(v), Math.abs(v % 1) > 1e-6 ? 1 : 0);
function tableVue(el, tetes, lignes) {
  const d = document.createElement('details'); d.className = 'tbl';
  const s = document.createElement('summary'); s.textContent = 'Voir les valeurs'; d.appendChild(s);
  const w = document.createElement('div'); w.className = 'tscroll'; const t = document.createElement('table');
  const tr = t.insertRow(); for (const x of tetes) { const th = document.createElement('th'); th.textContent = x; tr.appendChild(th); }
  for (const l of lignes) { const r = t.insertRow(); for (const x of l) r.insertCell().textContent = x; }
  w.appendChild(t); d.appendChild(w); el.appendChild(d);
}
function infobulle(el, x, lignes, titre) {
  let t = $('.tip', el); if (!t) { t = document.createElement('div'); t.className = 'tip'; el.appendChild(t); }
  t.textContent = '';
  const h = document.createElement('div'); h.textContent = titre; t.appendChild(h);
  for (const l of lignes) { const r = document.createElement('div'); if (l.c) { const k = document.createElement('i'); k.style.background = l.c; r.appendChild(k); } const b = document.createElement('b'); b.textContent = l.v; r.appendChild(b); r.appendChild(document.createTextNode(' ' + l.n)); t.appendChild(r); }
  const w = el.clientWidth, half = t.offsetWidth / 2; t.style.left = clamp(x, half + 2, w - half - 2) + 'px';
}
/* Courbe dans le temps. series : [{name, color, pts:[{x: numéro de jour, y}], line, faint}] */
function lineChart(el, cfg) {
  el.textContent = '';
  const ser = cfg.series.filter(s => s.pts.length); if (!ser.length) return;
  const W = Math.max(240, el.clientWidth || 328), H = cfg.h || 200, fmt = cfg.fmt || (v => nf(v, 1));
  const traces = ser.filter(s => s.line !== false);
  const m = { l: 40, r: 14 + Math.max(0, ...traces.map(s => fmt(s.pts[s.pts.length - 1].y).length)) * 7.4, t: 14, b: 24 };
  const xs = [...new Set(ser.flatMap(s => s.pts.map(p => p.x)))].sort((a, b) => a - b);
  let x0 = xs[0], x1 = xs[xs.length - 1]; if (x1 === x0) { x0 -= 3; x1 += 3; }
  const yv = ser.flatMap(s => s.pts.map(p => p.y)).concat((cfg.refs || []).map(r => r.y)); if (cfg.band) yv.push(cfg.band.lo, cfg.band.hi);
  let y0 = Math.min(...yv), y1 = Math.max(...yv); const pad = (y1 - y0) * 0.16 || Math.max(0.5, Math.abs(y1) * 0.01); y0 -= pad; y1 += pad;
  const X = x => m.l + (x - x0) / (x1 - x0) * (W - m.l - m.r), Y = y => m.t + (y1 - y) / (y1 - y0) * (H - m.t - m.b);
  let g = '';
  for (const t of ticksY(y0, y1, 4)) g += '<line class="gr" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/><text x="' + (m.l - 7) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + fmtTick(t) + '</text>';
  if (cfg.band) g += '<rect x="' + m.l + '" y="' + Y(cfg.band.hi).toFixed(1) + '" width="' + (W - m.l - m.r) + '" height="' + (Y(cfg.band.lo) - Y(cfg.band.hi)).toFixed(1) + '" fill="var(--ink2)" opacity=".13"/><text x="' + (m.l + 5) + '" y="' + (Y(cfg.band.hi) + 13).toFixed(1) + '">' + esc(cfg.band.label) + '</text>';
  /* Dates sous l'axe : la première, la dernière, et celle du milieu seulement si elle a la place. Deux dates trop proches s'écriraient l'une sur l'autre
     (une pesée une semaine après le départ, sur un plan de six mois) : on garde alors les deux extrêmes. */
  const xt = [...new Set(xs.length > 2 ? [xs[0], xs[Math.floor(xs.length / 2)], xs[xs.length - 1]] : xs)].map((x, i, a) => {
    const t = fmtJ(isoOf(new Date(x * 864e5))), l = t.length * 6.9 + 4, px = X(x), anc = i === 0 ? 'start' : i === a.length - 1 ? 'end' : 'middle';
    return { t, px, anc, g: anc === 'start' ? px : anc === 'end' ? px - l : px - l / 2, d: anc === 'start' ? px + l : anc === 'end' ? px : px + l / 2 };
  });
  xt.filter((c, i, a) => i === 0 || (i === a.length - 1 ? c.g >= a[0].d + 6 : c.g >= a[0].d + 8 && c.d <= a[a.length - 1].g - 8)).forEach(c => { g += '<text class="xd" x="' + c.px.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="' + c.anc + '">' + esc(c.t) + '</text>'; });
  g += '<line class="ax" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + (H - m.b) + '" y2="' + (H - m.b) + '"/>';
  for (const r of cfg.refs || []) g += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(r.y).toFixed(1) + '" y2="' + Y(r.y).toFixed(1) + '"/><text x="' + (W - m.r) + '" y="' + (Y(r.y) - 5).toFixed(1) + '" text-anchor="end">' + esc(r.label) + '</text>';
  for (const s of ser) {
    const P = s.pts.map(p => [X(p.x), Y(p.y)]);
    if (s.line === false) { for (const q of P) g += '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="2.5" fill="var(--base)"/>'; continue; }
    const dpath = P.map((q, i) => (i ? 'L' : 'M') + q[0].toFixed(1) + ',' + q[1].toFixed(1)).join('');
    if (s.dash) {                                       // ligne de repère (le plan) : tirets neutres, sans points
      if (P.length > 1) g += '<path d="' + dpath + '" fill="none" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="6 5" stroke-linecap="round"/>';
      const f = P[P.length - 1]; g += '<text class="end" x="' + (f[0] + 7).toFixed(1) + '" y="' + (f[1] + 4).toFixed(1) + '">' + fmt(s.pts[s.pts.length - 1].y) + '</text>';
      continue;
    }
    if (cfg.area && traces.filter(t => !t.dash).length === 1 && P.length > 1) g += '<path d="' + dpath + 'L' + P[P.length - 1][0].toFixed(1) + ',' + (H - m.b) + 'L' + P[0][0].toFixed(1) + ',' + (H - m.b) + 'Z" fill="' + s.color + '" opacity=".1"/>';
    if (P.length > 1) g += '<path d="' + dpath + '" fill="none" stroke="' + s.color + '" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"/>';
    if (P.length <= 16) for (const q of P.slice(0, -1)) g += '<circle class="dot" cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="3.5" fill="' + s.color + '"/>';
    const e = P[P.length - 1];
    g += '<circle class="dot" cx="' + e[0].toFixed(1) + '" cy="' + e[1].toFixed(1) + '" r="5" fill="' + s.color + '"/><text class="end" x="' + (e[0] + 9).toFixed(1) + '" y="' + (e[1] + 4).toFixed(1) + '">' + fmt(s.pts[s.pts.length - 1].y) + '</text>';
  }
  g += '<line class="cross" y1="' + m.t + '" y2="' + (H - m.b) + '" visibility="hidden"/><rect class="hit" x="' + m.l + '" y="0" width="' + (W - m.l - m.r) + '" height="' + H + '" fill="transparent"/>';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('tabindex', '0'); svg.setAttribute('aria-label', cfg.label || 'Graphique');
  svg.innerHTML = g; el.appendChild(svg);
  if (ser.length > 1) { const lg = document.createElement('div'); lg.className = 'legend'; for (const s of ser) { const sp = document.createElement('span'); const k = document.createElement('i'); if (s.dash) k.className = 'tir'; else k.style.background = s.line === false ? 'var(--base)' : s.color; sp.appendChild(k); sp.appendChild(document.createTextNode(s.name)); lg.appendChild(sp); } el.appendChild(lg); }
  let idx = -1; const cross = $('.cross', svg);
  const montrer = i => {
    idx = clamp(i, 0, xs.length - 1); const x = xs[idx], px = X(x);
    cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('visibility', 'visible');
    infobulle(el, px / W * el.clientWidth, ser.map(s => { const p = s.pts.find(q => q.x === x); return p ? { c: s.dash ? 'var(--ink2)' : s.line === false ? 'var(--base)' : s.color, v: fmt(p.y) + (cfg.unit ? ' ' + cfg.unit : ''), n: s.name } : null; }).filter(Boolean), fmtJ(isoOf(new Date(x * 864e5)), { weekday: 'short', day: 'numeric', month: 'short' }));
  };
  const cacher = () => { cross.setAttribute('visibility', 'hidden'); const t = $('.tip', el); if (t) t.remove(); idx = -1; };
  const proche = ev => { const r = svg.getBoundingClientRect(), vx = (ev.clientX - r.left) / r.width * W; let b = 0, bd = 1e9; xs.forEach((x, i) => { const d = Math.abs(X(x) - vx); if (d < bd) { bd = d; b = i; } }); montrer(b); };
  svg.addEventListener('pointermove', proche); svg.addEventListener('pointerdown', proche); svg.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') cacher(); });
  svg.addEventListener('blur', cacher);
  svg.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { montrer(idx < 0 ? xs.length - 1 : idx + 1); ev.preventDefault(); } else if (ev.key === 'ArrowLeft') { montrer(idx < 0 ? xs.length - 1 : idx - 1); ev.preventDefault(); } else if (ev.key === 'Escape') cacher(); });
  tableVue(el, ['Date'].concat(ser.map(s => s.name + (cfg.unit ? ' (' + cfg.unit + ')' : ''))), xs.slice().reverse().map(x => [fmtJ(isoOf(new Date(x * 864e5)), { day: 'numeric', month: 'short', year: 'numeric' })].concat(ser.map(s => { const p = s.pts.find(q => q.x === x); return p ? fmt(p.y) : ''; }))));
}
/* Barres par jour, avec une ligne de repère (la cible). items : [{label, v, long}] */
function barChart(el, cfg) {
  el.textContent = '';
  const it = cfg.items, W = Math.max(240, el.clientWidth || 328), H = cfg.h || 170, m = { l: 40, r: 14, t: 16, b: 24 };
  const max = Math.max(...it.map(i => i.v || 0), cfg.ref ? cfg.ref.y : 0) * 1.14 || 1;
  const Y = v => m.t + (1 - v / max) * (H - m.t - m.b), pas = (W - m.l - m.r) / it.length, bw = Math.min(24, pas - 6);
  let g = '';
  for (const t of ticksY(0, max, 3)) g += '<line class="gr" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(t).toFixed(1) + '" y2="' + Y(t).toFixed(1) + '"/><text x="' + (m.l - 7) + '" y="' + (Y(t) + 4).toFixed(1) + '" text-anchor="end">' + nf(t) + '</text>';
  it.forEach((i, n) => {
    const cx = m.l + pas * (n + 0.5), y = Y(i.v || 0), b = H - m.b;
    if (i.v > 0) { const r = Math.min(4, (b - y) / 2); g += '<path d="M' + (cx - bw / 2).toFixed(1) + ',' + b + 'V' + (y + r).toFixed(1) + 'q0,-' + r + ' ' + r + ',-' + r + 'h' + (bw - 2 * r).toFixed(1) + 'q' + r + ',0 ' + r + ',' + r + 'V' + b + 'Z" fill="' + cfg.color + '"/>'; }
    g += '<text x="' + cx.toFixed(1) + '" y="' + (H - 6) + '" text-anchor="middle">' + esc(i.label) + '</text><rect class="hit" data-n="' + n + '" x="' + (cx - pas / 2).toFixed(1) + '" y="0" width="' + pas.toFixed(1) + '" height="' + (H - m.b) + '" fill="transparent"/>';
  });
  g += '<line class="ax" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + (H - m.b) + '" y2="' + (H - m.b) + '"/>';
  if (cfg.ref) g += '<line class="ref" x1="' + m.l + '" x2="' + (W - m.r) + '" y1="' + Y(cfg.ref.y).toFixed(1) + '" y2="' + Y(cfg.ref.y).toFixed(1) + '"/><text x="' + (W - m.r) + '" y="' + (Y(cfg.ref.y) - 5).toFixed(1) + '" text-anchor="end">' + esc(cfg.ref.label) + '</text>';
  const svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  svg.setAttribute('viewBox', '0 0 ' + W + ' ' + H); svg.setAttribute('role', 'img'); svg.setAttribute('tabindex', '0'); svg.setAttribute('aria-label', cfg.label || 'Graphique');
  svg.innerHTML = g; el.appendChild(svg);
  let idx = -1;
  const montrer = n => { idx = clamp(n, 0, it.length - 1); const i = it[idx]; infobulle(el, (m.l + pas * (idx + 0.5)) / W * el.clientWidth, [{ v: i.v ? nf(Math.round(i.v)) + ' ' + cfg.unit : 'rien de noté', n: '' }], i.long); };
  const cacher = () => { const t = $('.tip', el); if (t) t.remove(); idx = -1; };
  const sur = ev => { const r = ev.target.closest('.hit'); if (r) montrer(+r.dataset.n); };
  svg.addEventListener('pointermove', sur); svg.addEventListener('pointerdown', sur); svg.addEventListener('pointerleave', ev => { if (ev.pointerType === 'mouse') cacher(); }); svg.addEventListener('blur', cacher);
  svg.addEventListener('keydown', ev => { if (ev.key === 'ArrowRight') { montrer(idx + 1); ev.preventDefault(); } else if (ev.key === 'ArrowLeft') { montrer(idx < 0 ? it.length - 1 : idx - 1); ev.preventDefault(); } else if (ev.key === 'Escape') cacher(); });
  tableVue(el, ['Jour', cfg.name + ' (' + cfg.unit + ')'], it.slice().reverse().map(i => [i.long, i.v ? nf(Math.round(i.v)) : 'rien de noté']));
}

/* =====================================================================
   Première ouverture
   ===================================================================== */
function viewBienvenue() {
  const an = new Date().getFullYear();
  return '<section class="welcome"><h2>Bienvenue</h2><p class="sub" style="margin-top:6px;max-width:60ch">Quelques repères pour calculer tes cibles. Tout reste modifiable ensuite, et tes données ' + (AUTONOME ? 'restent sur ce téléphone.' : 'ne sont visibles que par toi.') + '</p>'
    + '<form data-f="bienvenue">' + fld('prenom', 'Prénom (facultatif)', '') + '<div class="grid2">' + sel('sexe', 'Sexe', 'h', [['h', 'Homme'], ['f', 'Femme']]) + fld('naissance', 'Année de naissance', '', { mode: 'numeric', ph: String(an - 30) }) + '</div>'
    + '<div class="grid2">' + fld('taille', 'Taille (cm)', '', { mode: 'numeric', ph: '170' }) + fld('poids', 'Poids actuel (kg)', '', { mode: 'decimal', ph: '80,0' }) + '</div>'
    + fld('obj', 'Poids visé (kg, facultatif)', '', { mode: 'decimal' })
    + '<h3 style="margin-top:20px">À quelles heures manges-tu d’habitude ?</h3><div class="grid2">' + SLOTS.map(s => fld('h-' + s, SLOTS_L[s], hhmm(HEURES_DEF.h[s]), { type: 'time' })).join('') + '</div>'
    + fld('coucher', 'Vers quelle heure te couches-tu en général ?', hhmm(HEURES_DEF.coucher), { type: 'time' })
    + '<p class="hint" style="max-width:60ch">Ces repères servent à espacer tes repas et à te conseiller une heure pour le dîner. Rien n’est bloqué : un repas en retard se note quand même.</p>'
    + '<button class="btn wide" style="margin-top:10px">Créer mon carnet</button></form>'
    + (Sync.mode === 'local' ? '<p class="hint" style="margin-top:22px">Tu as déjà un carnet ailleurs ?</p><div class="acts" style="margin-top:8px"><button class="btn line" data-a="importer">Importer une sauvegarde</button></div>' : '') + '</section>';
}
FORMS.bienvenue = f => {
  const v = { prenom: f.prenom.value.trim().slice(0, 30), sexe: f.sexe.value, naissance: num(f.naissance.value), taille: num(f.taille.value), poids: num(f.poids.value), obj: num(f.obj.value) };
  const an = new Date().getFullYear();
  if (!v.naissance || v.naissance < an - 100 || v.naissance > an - 14) return toast('Indique une année de naissance valide.');
  if (!v.taille || v.taille < 120 || v.taille > 230) return toast('Indique ta taille en centimètres.');
  if (!v.poids || v.poids < 35 || v.poids > 300) return toast('Indique ton poids en kilos.');
  const heures = { on: true, h: {}, coucher: minDe(f.coucher.value), ecart: HEURES_DEF.ecart };
  for (const s of SLOTS) { const m = minDe(f['h-' + s].value); heures.h[s] = m == null ? HEURES_DEF.h[s] : m; }
  if (heures.coucher == null) heures.coucher = HEURES_DEF.coucher;
  if (SLOTS.some((s, i) => i && heures.h[s] <= heures.h[SLOTS[i - 1]])) return toast('Indique tes heures de repas dans l’ordre de la journée.');
  if (!canWrite()) return toast('Tes données se chargent. Réessaie dans un instant.');
  mutate('body', b => { b.m = b.m || {}; b.m[TODAY] = { p: v.poids }; }, { quiet: true });
  mutate('profile', p => Object.assign(p, { v: 1, prenom: v.prenom, sexe: v.sexe, naissance: v.naissance, taille: v.taille, activite: 'assis', jours: {}, rythme: 'progressif', adj: 0, adjLog: [], obj: { poids: v.obj || null }, prefs: '', eau: EAU_DEF.min, eauMax: EAU_DEF.max, suivi: { whey: true, crea: true }, famille: 1, marges: {}, repos: 90, depart: TODAY, heures }));
};

/* =====================================================================
   Accueil
   ===================================================================== */
function deltaTxt(d, dec, unite, bonSens, marge) {
  if (d == null) return '';
  const nul = Math.abs(d) < Math.pow(10, -dec) / 2, bon = nul || !bonSens || Math.abs(d) <= (marge || 0) + 1e-9 ? null : (d < 0) === (bonSens === 'bas');
  return '<span class="pill ' + (bon == null ? 't-info' : bon ? 't-ok' : 't-warn') + '">' + ic(nul ? 'equal' : d < 0 ? 'trending-down' : 'trending-up') + '<span class="num">' + sgn(d, dec) + ' ' + unite + '</span></span>';
}
const liste = a => (a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a[0] || '');

/* La case du jour : ce qu'il reste à manger, en grand, puis les trois jauges. */
/* L'avatar du rang, debout dans la case du jour, là d'où partent les rayons : détouré, sans cadre. Il ouvre la fiche du rang. */
function avatarCase() {
  const i = RANG ? AVATARS.pour(RANG.idx) : -1; if (i < 0) return '';
  return '<button class="ava" data-a="rang" aria-label="Ton avatar du rang ' + RANGS[i][0] + '. Voir ton rang"><img src="' + AVATARS.url(i) + '" alt=""></button>';
}
/* Son mot du jour, dans une bulle sous la case : la pointe remonte vers lui. */
function avatarMot(d, type) {
  if (!RANG || S.profile.avatarMot === false) return '';
  const m = motDuJour(d, { type, prenom: S.profile.prenom, manque: RANG.suivant ? RANG.suivant.manque : 0, suivant: RANG.suivant ? RANG.suivant.lettre : '', eau: SERIES ? SERIES.eau.n : 0, sport: SERIES ? SERIES.sport.n : 0 });
  return '<div class="today-m"><p class="bulle haut"><span>' + esc(m) + '</span></p></div>';
}
function caseDuJour(d, type, tot, cj) {
  const reste = Math.round(cj.k - tot.k), pct = clamp(tot.k / cj.k * 100, 0, 100), av = avatarCase();
  return '<section class="today"><div class="today-a' + (av ? ' av r-' + RANG.lettre : '') + '"><i class="today-fx" aria-hidden="true"></i><span class="ciel" aria-hidden="true">' + nuage('c') + nuage('d') + '</span>' + av + '<div class="today-h"><span class="plate">' + (type === 'repos' ? 'Jour de repos' : 'Jour de séance ' + TYPES_L[type]) + '</span><button class="chip" data-a="type" data-d="' + d + '">Changer' + ic('chevron-down', 's') + '</button></div>'
    + '<p class="today-n"><b class="fig num">' + nf(Math.abs(reste)) + '</b><span class="plate">' + (reste >= 0 ? 'kcal restantes' : 'kcal au-dessus de la cible') + '</span></p>'
    + '<span class="meter thick" style="--c:var(--yellow);--v:' + pct.toFixed(1) + '" role="img" aria-label="Énergie : ' + nf(Math.round(tot.k)) + ' sur ' + nf(cj.k) + ' kcal"><i></i></span>'
    + '<p class="today-s"><span class="plate num" style="font-size:13px;font-weight:700">' + nf(Math.round(tot.k)) + ' mangées sur ' + nf(cj.k) + '</span></p></div>' + (av ? avatarMot(d, type) : '')
    + '<div class="today-b">' + meterRow('Protéines', tot.p, cj.p, 'g', 'var(--s1)') + meterRow('Glucides', tot.g, cj.g, 'g', 'var(--s2)') + meterRow('Lipides', tot.l, cj.l, 'g', 'var(--s3)') + '</div>' + resteBloc(d) + '</section>';
}

/* Après ce qui a été noté aujourd'hui : ce qu'il reste, et les repas à venir adaptés si besoin. */
function resteBloc(d) {
  if (d !== TODAY || !TG) return '';
  const day = S.days[d], cj = cibleJour(TG, typeOf(d)), pj = planJour(d), r = resteDuJour(day, pj, cj);
  if (r.cas === 'debut') return '';
  const noms = liste(r.aVenir.map(s => SLOTS_L[s].toLowerCase())), plusieurs = r.aVenir.length > 1, adapte = !!(day && day.aj && pj.aj);
  let t, p, corps = '';
  const nomSaute = r.sautes.length > 1 ? 'les repas sautés' : r.sautes.length ? 'le ' + SLOTS_L[r.sautes[0]].toLowerCase() + ' sauté' : '', marge = r.cas === 'marge' && r.sautes.length > 0, sauteP = r.sautes.length > 0 && r.protManque > 15;
  if (r.cas === 'fini') {
    if (r.reste >= -60) { t = 'Journée bouclée'; p = r.reste > 150 ? 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal. Si tu as encore faim, un fruit ou un skyr passent sans problème.' : 'Tu termines dans ta cible.'; }
    else { t = 'Journée au-dessus de la cible'; p = 'Tu dépasses de ' + nf(r.depasse) + ' kcal. Rien à rattraper : un jour au-dessus ne change pas la tendance. Reprends simplement ton plan demain.'; }
  } else if (r.cas === 'ok' || r.cas === 'marge') {
    t = 'Pour finir la journée';
    p = 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal et ' + (plusieurs ? 'tes repas à venir (' + noms + ') en comptent ' : 'ton ' + noms + ' en compte ') + nf(Math.round(r.prevu)) + '. '
      + (r.cas === 'marge' && r.sautes.length ? 'Avec ' + nomSaute + ', il te manquera environ ' + nf(Math.round(r.reste - r.prevu)) + ' kcal' + (r.protManque > 15 ? ' et ' + nf(Math.round(r.protManque)) + ' g de protéines' : '') + ' ce soir : ajoute des œufs, un skyr ou du blanc de poulet à un repas.'
        : r.cas === 'marge' ? 'Tu gardes environ ' + nf(Math.round(r.reste - r.prevu)) + ' kcal de marge : un fruit ou un skyr en plus si tu as faim.' : r.prevu - r.reste > 20 ? 'Tu termines dans ta cible, à ' + nf(Math.round(r.prevu - r.reste)) + ' kcal près.' : 'Tu termines dans ta cible.');
  } else {
    t = r.cas === 'ajuste' ? 'Ce que tu peux encore manger' : 'Journée un peu au-dessus';
    p = (r.reste > 0 ? 'Il te reste ' + nf(Math.round(r.reste)) + ' kcal pour ' + (plusieurs ? 'tes repas à venir (' + noms + '), qui en comptent ' : 'ton ' + noms + ', qui en compte ') + nf(Math.round(r.prevu)) + '. ' : 'Ta cible du jour est atteinte, et il reste ' + (plusieurs ? 'des repas prévus (' + noms + '). ' : 'ton ' + noms + '. '))
      + (r.cas === 'ajuste' ? 'Avec des féculents allégés, tu termines dans ta cible' + (r.depasse > 20 ? ', à ' + nf(r.depasse) + ' kcal près' : '') + ', sans toucher aux protéines ni aux légumes.' : (r.aj ? 'Même avec des féculents allégés, la' : 'La') + ' journée finira environ ' + nf(r.depasse) + ' kcal au-dessus. Ce n’est pas grave : garde tes repas, sans en sauter, et reprends ton plan demain.');
    if (r.lignes.length) corps += '<ul>' + r.lignes.map(l => '<li>' + SLOTS_L[l.s] + ' : ' + (l.apres > 0 ? esc(F[l.f].n.toLowerCase()) + ', ' + esc(qtyText(l.f, l.apres)) + ' au lieu de ' + esc(qtyText(l.f, l.avant)) : 'sans ' + esc(F[l.f].n.toLowerCase()) + ' cette fois (' + esc(qtyText(l.f, l.avant)) + ' prévu)') + '</li>').join('') + '</ul>';
    if (r.aj) corps += '<div class="acts"><button class="btn sm" data-a="aj-ok">Adapter mes repas</button></div>';
  }
  if (r.aVenir.length && r.protReste > 25 && !marge && !sauteP) p += ' Il te manque encore ' + nf(Math.round(r.protReste)) + ' g de protéines : garde la viande, les œufs ou le skyr de tes repas.';
  if (sauteP && !marge && r.cas !== 'fini') p += ' Avec ' + nomSaute + ', il te manquera environ ' + nf(Math.round(r.protManque)) + ' g de protéines ce soir : ajoute des œufs, un skyr ou du blanc de poulet à un repas.';
  if (adapte) corps += '<p>' + pill('ok', 'Portions adaptées à ce que tu as noté') + ' <button class="link" data-a="aj-raz">Revenir aux portions prévues</button></p>';
  return '<div class="today-c"><h3>' + t + '</h3><p>' + p + '</p>' + corps + '</div>';
}
ACTIONS['aj-ok'] = () => {
  const d = TODAY, r = resteDuJour(S.days[d], planJour(d), cibleJour(TG, typeOf(d))); if (!r.aj) return;
  if (mutate('days/' + d, day => { day.aj = Object.assign({}, day.aj, r.aj); })) toast('Repas adaptés');
};
ACTIONS['aj-raz'] = () => { if (mutate('days/' + TODAY, day => { delete day.aj; })) toast('Portions prévues rétablies'); };

/* Rang de régularité */
/* ---------- XP : la jauge du rang, et les missions du jour et de la semaine ---------- */
/* La jauge va du rang actuel au suivant : pleine, elle fait passer de rang. Au rang S, elle reste pleine. */
function xpJauge(r) {
  const s = r.suivant ? r.suivant.lettre : 'S';
  return '<span class="xpj" aria-hidden="true"><b class="xpj-r r-' + r.lettre + '">' + r.lettre + '</b><span class="xpj-b r-' + s + '" style="--v:' + r.pct.toFixed(1) + '"><i></i>' + (r.suivant && r.pct >= 2 ? '<em class="xpj-e"></em>' : '') + '</span><b class="xpj-r suiv r-' + s + '">' + (r.suivant ? s : ic('star', 's')) + '</b></span>';
}
const xpTexte = r => '<b>' + nf(r.total) + '</b>' + (r.suivant ? ' / ' + nf(r.suivant.seuil) : '') + ' XP';
const xpSuite = r => (r.suivant ? 'Encore ' + nf(r.suivant.manque) + ' XP avant le rang ' + r.suivant.lettre + ' et ' + GAIN[r.suivant.lettre][0] : 'Le plus haut rang. Tu peux être fier de ta régularité.');
const xpLabel = r => 'Rang ' + r.lettre + ', ' + nf(r.total) + ' XP' + (r.suivant ? ' sur ' + nf(r.suivant.seuil) + ' pour passer au rang ' + r.suivant.lettre : '');
/* Une mission : une case, ce qu'il faut faire, où on en est, et les XP qu'elle rapporte. Celles qui mènent quelque part se touchent. */
function mission(fait, titre, detail, xp, o) {
  o = o || {}; const tag = o.a ? 'button' : 'div', vers = o.a ? ' data-a="' + o.a + '"' + (o.tab ? ' data-tab="' + o.tab + '"' : '') + (o.sub ? ' data-sub="' + o.sub + '"' : '') : '';
  return '<' + tag + ' class="mis' + (fait ? ' fait' : o.part ? ' part' : '') + '"' + vers + ' aria-label="' + titre + ' : ' + detail + ', ' + xp + (fait ? ', fait' : ', à faire') + '"><i class="mis-c" aria-hidden="true">' + (fait ? ic('check', 's') : '') + '</i>'
    + '<span class="mis-m"><span class="mis-t">' + titre + '</span><span class="sub num">' + detail + '</span></span><b class="mis-x num">' + xp + '</b></' + tag + '>';
}
/* Les sept jours de la semaine : ce que chacun a rapporté, sur 10 XP. */
function semainier(s) {
  return '<div class="sem7" role="img" aria-label="XP gagnés chaque jour de la semaine : ' + s.jours.filter(x => x.xp != null).map(x => JOURS_L[jourKey(x.d)] + ' ' + x.xp).join(', ') + '">'
    + s.jours.map(x => { const v = x.xp || 0; return '<span class="' + (x.xp == null ? 'avenir' : v >= XP_JOUR ? 'plein' : v ? 'part' : 'vide') + (x.d === TODAY ? ' auj' : '') + '"><small>' + JOURS_L[jourKey(x.d)][0] + '</small><i style="--v:' + Math.round(v / XP_JOUR * 100) + '"></i><b class="num">' + (x.xp == null ? '' : v) + '</b></span>'; }).join('') + '</div>';
}
function missionsHtml(r) {
  const j = r.jour, s = r.semaine, parSeance = Math.round(XP.seances / s.n), gagne = Math.round(XP.seances * Math.min(s.s, s.n) / s.n), encours = s.s > 0 && s.s < s.n;
  return '<div class="mis-g"><h3 class="mis-h">Aujourd’hui<small class="num"><b>' + j.xp + '</b> XP sur ' + j.max + '</small></h3>'
    + (j.actif ? mission(j.eauOk, 'Boire ' + litres(j.eauCible) + ' L d’eau', litres(j.eau) + ' L sur ' + litres(j.eauCible) + ' L', '+' + XP.eau + ' XP') : '')          // l'eau d'abord : c'est la mission qui rapporte le plus
    + mission(j.repasOk, 'Noter au moins 2 repas', j.repas ? pl(j.repas, 'repas noté', 'repas notés') : 'aucun pour l’instant', '+' + XP.repas + ' XP', { a: 'go', tab: 'repas', sub: 'journal' })
    + (j.actif ? mission(j.protOk, 'Atteindre ' + nf(j.protSeuil) + ' g de protéines', nf(Math.round(j.prot)) + ' g' + (j.protOk ? '' : ' pour l’instant'), '+' + XP.prot + ' XP', { a: 'go', tab: 'repas', sub: 'journal' }) : '') + '</div>'
    + '<div class="mis-g"><h3 class="mis-h">Cette semaine<small class="num"><b>' + s.pts + '</b> XP sur ' + s.max + '</small></h3>' + semainier(s)
    + mission(s.s >= s.n, s.n > 1 ? 'Faire tes ' + s.n + ' séances' : 'Faire ta séance', s.s + ' sur ' + s.n + (s.n > 1 ? ', ' + parSeance + ' XP par séance' : ''), encours ? gagne + ' / ' + XP.seances + ' XP' : '+' + XP.seances + ' XP', { a: 'go', tab: 'sport', part: encours })
    + mission(!!s.p, 'Te peser une fois', s.p ? 'fait' : 'un bilan compte aussi', '+' + XP.pesee + ' XP', s.p ? {} : { a: 'mesure' }) + '</div>';
}
/* Le barème, en clair. */
function reglesXp(n) {
  const kv = (t, x) => '<div class="kv"><span>' + t + '</span><b class="num">' + x + ' XP</b></div>';
  return '<p style="margin-top:6px;max-width:62ch">Chaque objectif atteint remplit la jauge. Quand elle est pleine, tu passes au rang suivant.</p>'
    + '<h4 class="xp-h">Chaque jour</h4><div class="rows">' + kv('Ta cible d’eau atteinte', XP.eau) + kv('Au moins 2 repas notés', XP.repas) + kv('Tes protéines à 85 % de la cible, ou plus', XP.prot) + '</div>'
    + '<h4 class="xp-h">Chaque semaine</h4><div class="rows">' + kv(n > 1 ? 'Chaque séance prévue (' + n + ' par semaine)' : 'Ta séance de la semaine', Math.round(XP.seances / n)) + kv('Une pesée ou un bilan', XP.pesee) + '</div>'
    + '<p class="hint num" style="margin-top:10px">Soit ' + XP_JOUR + ' XP par jour au plus, et ' + XP_SEMAINE + ' XP pour une semaine complète. Les XP s’additionnent d’une semaine à l’autre.</p>'
    + '<p style="margin-top:10px;max-width:62ch">Le rang récompense la régularité, jamais la vitesse. Un écart noté compte autant qu’un repas du plan, et noter quelque chose en plus ne fait jamais perdre d’XP. Manger moins ou perdre plus vite ne rapporte rien : c’est voulu.</p>';
}
/* Un gain d'XP s'annonce près de l'écusson du rang. Rien au chargement ni après un import : seulement ce qui vient d'être gagné. */
let XP_VU = null;
function xpPop(n) {
  try {
    const rb = $('#rangbtn'); if (!rb || rb.hidden) return;
    const r = rb.getBoundingClientRect(); if (!r.width) return;
    const e = document.createElement('b'); e.className = 'xp-pop num'; e.textContent = '+' + n + ' XP'; e.setAttribute('role', 'status');
    e.style.left = (r.left + r.width / 2) + 'px'; e.style.top = (r.bottom + 8) + 'px';
    document.body.appendChild(e); eclat(rb, 'var(--yellow)'); setTimeout(() => e.remove(), 1700);
  } catch (err) { /* un gain non annoncé ne doit rien casser */ }
}
function suiviXp() {
  if (!RANG || Sync.mode === 'miroir' || (Sync.mode === 'cloud' && !Sync.synced)) { XP_VU = null; return; }
  const t = RANG.total, gain = XP_VU == null ? 0 : t - XP_VU; XP_VU = t;
  if (gain > 0 && gain <= 60) setTimeout(() => xpPop(gain), 120);
}
/* Tampon du rang. Au-dessus du rang E, une aura à la couleur du rang peut l'entourer ; « eveil » la fait jaillir au passage de rang. */
/* Tampon d'un rang. Avec son aura, il gagne un effet à chaque rang : étincelles à partir de B (3, 5, puis 7), rayons au rang S. */
const ETINCELLES = [[12, 52, 1.9, -.3], [84, 48, 2.1, -1.1], [30, 30, 1.7, -.7], [68, 26, 2.2, -1.6], [6, 30, 2, -.2], [90, 26, 1.8, -1.3], [48, 14, 2.3, -.9]];      // x %, y %, durée et retard en secondes
/* Ornements dessinés autour du tampon (repère : le tampon fait 100 de côté, centre en 0,0). Chaque rang en gagne un et garde les précédents :
   D le galon et sa première étoile, C les ailes, B les éclairs et des ailes plus grandes, A la couronne, S le tout en or. Dessin original. */
const polaire = (r, a) => (r * Math.cos(a * Math.PI / 180)).toFixed(1) + ',' + (-r * Math.sin(a * Math.PI / 180)).toFixed(1);
const plume = ([a, R]) => '<polygon points="' + [[34, a - 17], [R * .72, a - 9], [R, a + 5], [R * .66, a + 13], [34, a + 15]].map(p => polaire(p[0], p[1])).join(' ') + '"/>';
const PLUMES = [null, null, [[8, 90], [-15, 78]], [[24, 99], [3, 96], [-18, 80]], [[36, 104], [17, 106], [-2, 98], [-20, 84]], [[36, 104], [17, 106], [-2, 98], [-20, 84]]];      // par rang : angle et longueur de chaque plume
const ECLAIRS = [null, null, null, [[-62, -74, -20], [66, -68, 24]], [[-90, -86, -24], [92, -80, 26], [-102, 38, -34], [104, 30, 32]], [[-90, -86, -24], [92, -80, 26], [-102, 38, -34], [104, 30, 32]]];      // par rang : x, y, inclinaison
const etoile5 = (x, y, r) => Array.from({ length: 10 }, (_, i) => { const q = i % 2 ? r * .44 : r, t = (-90 + i * 36) * Math.PI / 180; return (x + q * Math.cos(t)).toFixed(1) + ',' + (y + q * Math.sin(t)).toFixed(1); }).join(' ');
function ornements(n, court) {
  if (n < 1) return '';
  const pl = court ? null : PLUMES[n], pas = court ? 14.5 : 17, w = court ? 9 + 7.4 * n : 12 + 9 * n;          // sur l'accueil, le galon se resserre pour tenir sous le petit tampon
  let h = '<svg class="orn" viewBox="-130 -130 260 260" aria-hidden="true" focusable="false">';
  if (pl) h += '<g class="ailes"><g>' + pl.map(plume).join('') + '</g><g transform="scale(-1,1)">' + pl.map(plume).join('') + '</g></g>';
  if (!court && ECLAIRS[n]) h += '<g class="eclairs">' + ECLAIRS[n].map((e, i) => '<polygon class="ec" style="--d:' + (-.63 * i).toFixed(2) + 's" transform="translate(' + e[0] + ',' + e[1] + ') rotate(' + e[2] + ') scale(1.25)" points="5,-16 -7,1 0,1 -5,16 9,-4 1,-4"/>').join('') + '</g>';
  if (!court && n >= 4) h += '<g class="couronne"><polygon points="-26,-52 -31,-84 -14,-68 0,-92 14,-68 31,-84 26,-52"/><circle cx="-31" cy="-86" r="4.6"/><circle cx="0" cy="-94" r="4.6"/><circle cx="31" cy="-86" r="4.6"/></g>';
  h += '<g class="galon"><polygon points="' + [-w, 58, w, 58, w + 9, 68, w, 78, -w, 78, -w - 9, 68].join(',') + '"/>' + Array.from({ length: n }, (_, i) => '<polygon class="pip" style="--i:' + i + '" points="' + etoile5((i - (n - 1) / 2) * pas, 68, court ? 6.4 : 7.2) + '"/>').join('') + '</g>';
  return h + '</svg>';
}
/* Ce que chaque rang apporte : [annonce avant de l'atteindre, annonce au moment du passage] */
const GAIN = { D: ['sa première flamme', 'ta première flamme et ta première étoile'], C: ['ses ailes', 'les ailes'], B: ['ses éclairs', 'les éclairs et des ailes plus grandes'], A: ['sa couronne', 'la couronne'], S: ['son or', 'l’or et les rayons'] };
function tampon(lettre, o) {
  o = o || {}; const n = RANGS.findIndex(x => x[0] === lettre), aura = !!o.aura && n > 0, vif = aura && !o.avant, ne = !vif ? 0 : n >= 5 ? 7 : n === 4 ? 5 : n === 3 ? 3 : 0, galon = !aura && !!o.galon && n > 0;
  return '<span class="stamp r-' + lettre + (o.xl ? ' xl' : '') + (aura ? ' av' : '') + (galon ? ' gl' : '') + (o.avant ? ' avant' : '') + (o.pop ? ' pop' : '') + (aura && o.eveil ? ' eveil' : '') + '" aria-hidden="true">'
    + (aura ? (vif && n >= 5 ? '<i class="rais"></i>' : '') + '<i class="onde"></i><i class="aura"></i>'
      + (ne ? '<i class="ets">' + ETINCELLES.slice(0, ne).map(e => '<i style="--x:' + e[0] + '%;--y:' + e[1] + '%;--t:' + e[2] + 's;--d:' + e[3] + 's"></i>').join('') + '</i>' : '')
      + ornements(n, false) + (lettre === 'S' ? '<i class="ombre"></i>' : '') : galon ? ornements(n, true) : '')
    + '<b>' + lettre + '</b></span>';
}
/* ---------- Séries : deux compteurs en feu ----------
   La flamme monte d'un cran à chaque palier, pâlit tant que le jour ou la semaine reste à valider, et s'éteint à zéro. */
const SERIE_L = { eau: ['jour', 'jours', 'Série d’eau', 'Eau', 'droplet'], sport: ['semaine', 'semaines', 'Série de sport', 'Sport', 'dumbbell'] };
const serieTon = s => (s.auj ? 'ok' : s.n ? 'jeu' : 'zero');
function serieEtat(k) {
  const s = SERIES[k];
  if (k === 'eau') return s.auj ? 'Cible atteinte aujourd’hui' : 'Encore ' + pl(s.verres, 'verre', 'verres') + (s.n ? ' pour la garder' : ' pour la lancer');
  return s.auj ? 'Semaine validée' : 'Encore ' + pl(s.reste, 'séance', 'séances') + ' cette semaine' + (s.n ? ' pour la garder' : ' pour la lancer');
}
const feu = (s, taille) => '<span class="feu' + (taille ? ' ' + taille : '') + '" aria-hidden="true"><i></i><b class="num">' + s.n + '</b></span>';
function serieTuile(k) {
  const s = SERIES[k], L = SERIE_L[k], pop = !!serieFete[k]; serieFete[k] = false;
  return '<button class="serie s-' + k + ' sr' + s.cran + ' ' + serieTon(s) + (pop ? ' pop' : '') + '" data-a="serie" data-k="' + k + '" aria-label="' + L[2] + ' : ' + pl(s.n, L[0], L[1]) + ' de suite. ' + serieEtat(k) + '. Record : ' + s.record + '. Voir le détail">'
    + '<span class="serie-e">' + (s.auj ? ic('check', 's') + 'Validé' : s.n ? 'En jeu' : 'À lancer') + '</span><span class="serie-t">' + ic(L[4], 's') + L[3] + '</span>' + feu(s)
    + '<span class="serie-l">' + (s.n > 1 ? L[1] : L[0]) + '<small>de suite</small></span><span class="serie-s">' + serieEtat(k) + '</span><span class="serie-r num">' + (s.record ? 'Record : ' + s.record : 'Pas encore de record') + '</span></button>';
}
/* Rappels activés puis perdus (abonnement expiré, ou code changé) : sans ce mot, les notifications s'arrêteraient sans que personne le sache. */
function rappelsAvis() {
  if (!AUTONOME) return '';
  const c = RAPPELS.conf(); if (!c || !c.change) return '';
  return '<p class="hint" id="rappels-avis" style="margin:14px 5px 0 3px">' + (c.e ? 'Le code des rappels a changé : ' : 'Les rappels ne passent plus sur ce téléphone : ')
    + '<button class="link" data-a="reglages" style="padding:0">' + (c.e ? 'recopie-le depuis les réglages' : 'réactive-les dans les réglages') + '</button>.</p>';
}
function seriesBloc() { return SERIES ? '<section class="sec"><div class="sec-h"><h2>Séries</h2></div><div class="series">' + serieTuile('eau') + serieTuile('sport') + '</div>' + rappelsAvis() + '</section>' : ''; }
/* Version sur une ligne, pour l'onglet Sport */
function serieLigne(k) {
  const s = SERIES && SERIES[k]; if (!s) return ''; const L = SERIE_L[k];
  return '<button class="serie-m s-' + k + ' sr' + s.cran + ' ' + serieTon(s) + '" data-a="serie" data-k="' + k + '">' + feu(s, 'sm') + '<span class="row-m"><span class="row-t">' + pl(s.n, L[0], L[1]) + ' de sport de suite</span><span class="sub">' + serieEtat(k) + '</span></span>' + ic('chevron-right') + '</button>';
}
SHEETS.serie = sh => {
  const k = sh.k === 'sport' ? 'sport' : 'eau', s = SERIES[k], L = SERIE_L[k];
  let h = '<div class="serie-g s-' + k + ' sr' + s.cran + ' ' + serieTon(s) + '">' + feu(s, 'xl') + '<p class="serie-gl">' + (s.n > 1 ? L[1] : L[0]) + (k === 'eau' ? ' d’eau' : ' de sport') + ' de suite</p><p class="sub">' + serieEtat(k) + '</p></div>';
  if (k === 'eau') {
    h += '<h3 style="margin-top:18px">Les 14 derniers jours</h3><div class="hist h14" role="img" aria-label="Cible d’eau atteinte ou non sur les 14 derniers jours">';
    for (let i = 13; i >= 0; i--) { const d = addDays(TODAY, -i), j = S.days[d], bu = (j && j.eau) || 0, okj = bu > 0 && bu >= ((j && j.ec) || cibleEau(d)); h += '<span class="' + (okj ? 'ok' : bu ? 'part' : 'vide') + (i ? '' : ' auj') + '"><small>' + JOURS_L[jourKey(d)][0] + '</small><i></i></span>'; }
    h += '</div><p class="hint" style="margin-top:8px">Verre plein : cible atteinte. Demi-verre : de l’eau notée, mais pas assez.</p>';
  } else {
    h += '<h3 style="margin-top:18px">Les 8 dernières semaines</h3><div class="hist h8" role="img" aria-label="Séances faites sur les 8 dernières semaines">';
    for (let i = 7; i >= 0; i--) { const l = addDays(mondayOf(TODAY), -7 * i), e = RANG.w[l] || [0, 0, 0, 0], n = Math.max(1, e[3] || s.prevues), f = Math.min(e[1] || 0, n); h += '<span class="' + (f >= n ? 'ok' : f ? 'part' : 'vide') + (i ? '' : ' auj') + '"><small>' + l.slice(8) + '/' + l.slice(5, 7) + '</small><b class="num">' + f + '/' + n + '</b></span>'; }
    h += '</div><p class="hint" style="margin-top:8px">Chaque case est une semaine, datée de son lundi.</p>';
  }
  const P = k === 'eau' ? PALIERS_EAU : PALIERS_SPORT, un = k === 'eau' ? ['jour', 'jours'] : ['semaine', 'semaines'];
  h += '<div class="rows" style="margin-top:10px"><div class="kv"><span>Record</span><b class="num">' + (s.record ? pl(s.record, un[0], un[1]) : 'à établir') + '</b></div>'
    + (s.palier ? '<div class="kv"><span>Prochain palier</span><b class="num">' + pl(s.palier, un[0], un[1]) + '</b></div>' : '')
    + (s.dern ? '<div class="kv"><span>Dernière série</span><b class="num">' + pl(s.dern.n, un[0], un[1]) + '</b></div>' : '') + '</div>';
  h += '<h3 style="margin-top:18px">La règle</h3><p style="margin-top:6px;max-width:62ch">' + (k === 'eau'
    ? (TG.eauMax ? 'Un jour compte dès que tu bois ' + litres(TG.eau) + ' L, le bas de ta fourchette. Elle s’arrête à ' + litres(TG.eauMax) + ' L : l’appli ne compte pas de verre au-delà.' : 'Un jour compte quand tu atteins ta cible d’eau : ' + nf(TG.eau / 1000, 1).replace(/,0$/, '') + ' L, et ' + nf((TG.eau + 500) / 1000, 1).replace(/,0$/, '') + ' L les jours de séance.') + ' Un jour manqué, et la série repart de zéro. La journée en cours reste en jeu jusqu’à minuit.'
    : 'Une semaine compte quand tu fais tes ' + pl(s.prevues, 'séance prévue', 'séances prévues') + ', du lundi au dimanche. Une semaine manquée, et la série repart de zéro. La semaine en cours reste en jeu jusqu’à dimanche soir.') + '</p>'
    + '<p style="margin-top:8px;max-width:62ch">La flamme grandit à chaque palier : ' + P.slice(0, 4).join(', ') + ' ' + un[1] + ', puis au-delà.</p>';
  return { t: L[2], h, f: '<button class="btn" data-a="close">Fermer</button>' };
};
ACTIONS.serie = el => openSheet('serie', { k: el.dataset.k });
function rangBloc() {
  const r = RANG;
  return '<section class="sec" id="xp"><div class="sec-h"><h2>Rang et XP</h2><button class="link" data-a="rang" data-vers="regles">Gagner des XP</button></div>'
    + '<button class="rank r-' + r.lettre + '" data-a="rang" aria-label="' + xpLabel(r) + '. Voir le détail"><span class="ciel">' + nuage('b') + nuage('c') + nuage('d') + '</span>' + tampon(r.lettre, { galon: true })
    + '<span class="rank-m"><span class="xp-l"><span class="row-t">Rang ' + r.lettre + '</span><span class="xp-n num">' + xpTexte(r) + '</span></span>' + xpJauge(r) + '<span class="sub num">' + xpSuite(r) + '</span></span></button>'
    + missionsHtml(r) + '</section>';
}
ACTIONS.rang = el => { openSheet('rang'); if (el && el.dataset && el.dataset.vers === 'regles') setTimeout(() => { const x = $('#xp-regles'); if (x && x.scrollIntoView) x.scrollIntoView({ block: 'start' }); }, 90); };
/* Passage de rang : l'ancien tampon se charge et disparaît, le nouveau tombe avec son aura. La même scène sert d'aperçu depuis l'échelle. */
SHEETS.niveau = sh => {
  const a = RANGS[sh.a] || RANGS[0], de = sh.a > 0 ? RANGS[Math.max(0, Math.min(sh.de, sh.a - 1))] : null, suiv = RANGS[sh.a + 1], r = RANG || rangEtat(S, TODAY);
  const texte = !sh.apercu ? 'Tu gagnes ' + GAIN[a[0]][1] + '. ' + (suiv ? 'Prochain palier : le rang ' + suiv[0] + ', à ' + nf(suiv[1]) + ' XP.' : 'C’est le plus haut rang : tu peux être fier de ta régularité.')
    : !sh.a ? 'Le rang de départ : le tampon nu. La flamme arrive au rang D.'
    : sh.a <= r.idx ? 'Rang atteint, à ' + nf(a[1]) + ' XP. Tu y as gagné ' + GAIN[a[0]][1] + '.'
    : 'À ' + nf(a[1]) + ' XP, tu gagnes ' + GAIN[a[0]][1] + '. Il t’en manque ' + nf(a[1] - r.total) + '.';
  const h = '<div class="lvl r-' + a[0] + ' n' + sh.a + '"><i class="lvl-r"></i><div class="scn"><span class="ciel">' + nuage('a') + nuage('b') + '</span>' + (de ? tampon(de[0], { xl: true, aura: true, avant: true }) : '') + tampon(a[0], { xl: true, pop: true, aura: true, eveil: true }) + '</div>'
    + '<p class="lvl-k">' + (sh.apercu ? 'Aperçu' : 'Niveau supérieur') + '</p><p class="lvl-t">Rang ' + a[0] + '</p>'
    + (AVATARS.url(sh.a) ? '<p class="lvl-a"><img src="' + AVATARS.url(sh.a) + '" alt="Ton avatar du rang ' + a[0] + '"></p>' : '') + '<p class="lvl-p num">' + texte + '</p></div>';
  return { t: sh.apercu ? 'Aperçu du rang ' + a[0] : 'Nouveau rang', back: sh.apercu ? 'rang' : null, h,
    f: '<button class="btn line" data-a="niveau-rejoue">Revoir</button><button class="btn" data-a="' + (sh.apercu ? 'rang' : 'close') + '">' + (sh.apercu ? 'Retour aux rangs' : 'Continuer') + '</button>' };
};
ACTIONS['rang-apercu'] = el => openSheet('niveau', { a: +el.dataset.i, de: +el.dataset.i - 1, apercu: true });
ACTIONS['niveau-rejoue'] = () => renderSheet();
SHEETS.rang = sh => {
  const r = RANG || rangEtat(S, TODAY), s = r.semaine, sem = r.suivant ? Math.ceil(r.suivant.manque / XP_SEMAINE) : 0;
  let h = '<div class="scn r-' + r.lettre + '"><span class="ciel">' + nuage('a') + nuage('b') + '</span>' + tampon(r.lettre, { xl: true, pop: true, aura: true }) + '</div><p class="xp-grand num">' + xpTexte(r) + '</p><div class="xp-large">' + xpJauge(r) + '</div>'
    + '<p class="sub num" style="text-align:center;margin-top:8px">' + xpSuite(r) + (r.suivant ? '. ' + (sem <= 1 ? 'Une semaine complète suffit.' : 'Compte au moins ' + sem + ' semaines complètes.') : '') + '</p>';
  if (AVATARS.nb()) h += '<div class="ava-rangs" aria-hidden="true">' + RANGS.map((x, i) => '<span class="r-' + x[0] + (AVATARS.url(i) ? '' : ' vide') + (i <= r.idx ? ' fait' : '') + (i === r.idx ? ' ici' : '') + '">' + (AVATARS.url(i) ? '<img src="' + AVATARS.url(i) + '" alt="">' : '') + '</span>').join('') + '</div>';
  h += '<div class="ladder" role="group" aria-label="Échelle des rangs">' + RANGS.map((x, i) => '<button class="r-' + x[0] + (i <= r.idx ? ' fait' : '') + (i === r.idx ? ' ici' : '') + '" data-a="rang-apercu" data-i="' + i + '" aria-label="Rang ' + x[0] + ', ' + nf(x[1]) + ' XP' + (i === r.idx ? ', ton rang actuel' : i < r.idx ? ', atteint' : '') + '. Voir son passage">'
    + (x[0] === 'S' ? '<i class="stamp mini r-S"><b>S</b></i>' : '<b>' + x[0] + '</b>') + nf(x[1]) + '</button>').join('') + '</div><p class="hint" style="text-align:center;margin-top:10px">Touche un rang pour voir son passage.' + (PHOTOS.ok ? ' <button class="link" data-a="avatars" data-de="rang">' + (AVATARS.nb() ? 'Mes avatars' : 'Ajouter un avatar par rang') + '</button>' : '') + '</p>';
  h += '<h3 style="margin-top:22px">Tes missions</h3>' + missionsHtml(r);
  h += '<h3 id="xp-regles" style="margin-top:24px;scroll-margin-top:12px">Comment gagner des XP</h3>' + reglesXp(s.n);
  return { t: 'Rang et XP', h, f: '<button class="btn" data-a="close">Fermer</button>' };
};

VIEWS.accueil = () => {
  const d = TODAY, type = typeOf(d), cj = cibleJour(TG, type), day = S.days[d], tot = totalJour(day);
  const lw = latestWeight(S.body), st = depart('p'), obj = (S.profile.obj || {}).poids, tr = tendance(serie(S.body, 'p'), d, 21), plan = TG.plan;
  let h = caseDuJour(d, type, tot, cj);
  h += '<section class="sec" style="margin-top:26px"><div class="sec-h"><h2>Eau et compléments</h2></div>' + eauBloc(d, day, cj) + suppBloc(d, day, tot) + '</section>';
  h += rangBloc() + seriesBloc();          // le rang et ses missions juste sous l'eau : ce qu'il reste à faire aujourd'hui pour remplir la jauge

  /* À suivre : prochain repas prévu et séance du jour */
  const pj = planJour(d), meals = (day && day.meals) || {};
  const hh = new Date().getHours() + new Date().getMinutes() / 60, rang = hh < 10.5 ? 0 : hh < 15 ? 1 : hh < 18.5 ? 2 : 3, er = etatDuJour(d);
  const prochain = er ? er.prochain : SLOTS.slice(rang).concat(SLOTS.slice(0, rang)).find(s => !(meals[s] && meals[s].length));          // avec des horaires : le repas du moment ; sans : celui de la tranche de la journée
  const eq = er && prochain ? er.slots[prochain] : null, toutNote = SLOTS.every(s => (meals[s] && meals[s].length) || !pj.slots[s]);
  h += '<section class="sec"><div class="sec-h"><h2>À suivre</h2><button class="link" data-a="go" data-tab="repas" data-sub="journal">Ouvrir le journal</button></div>' + decaleNote(er) + '<div class="rows">';
  if (prochain && pj.slots[prochain]) {
    const sl = pj.slots[prochain];
    h += '<div class="plan"><button class="plan-n" data-a="recette" data-j="' + jourKey(d) + '" data-s="' + prochain + '" data-d="' + d + '"><span class="sub">' + SLOTS_L[prochain] + ' prévu' + (sl.aj ? ', portions adaptées' : '') + (versionTexte(sl.sans, sl.tous) ? ', ' + esc(versionTexte(sl.sans, sl.tous)) : '') + '</span><span class="row-t">' + esc(sl.meal.n) + '</span><span class="sub num">' + nf(Math.round(sl.tot.k)) + ' kcal, ' + nf(Math.round(sl.tot.p)) + ' g de protéines</span>' + quandLigne(eq) + '</button><button class="btn sm" data-a="mange" data-d="' + d + '" data-s="' + prochain + '">Mangé</button></div>'
      + '<div class="plan"><div class="row-m"><span class="sub">Tu as mangé autre chose ? Photo, étiquette ou calories.</span></div><button class="btn sm line" data-a="ajout" data-d="' + d + '" data-s="' + prochain + '">' + ic(aiImg() ? 'camera' : 'pencil', 's') + 'Noter un écart</button></div>'
      + (eq && eq.etat === 'retard' && !eq.din ? '<div class="plan"><div class="row-m"><span class="sub">Tu ne le prendras pas ? Les repas suivants gardent leurs horaires.</span></div><button class="btn sm line" data-a="sauter" data-d="' + d + '" data-s="' + prochain + '">Sauter</button></div>' : '');
  } else h += '<div class="row"><div class="row-m"><span class="row-t">' + (toutNote ? 'Les quatre repas du jour sont notés' : 'Plus de repas à venir aujourd’hui') + '</span><span class="sub">Ajoute un extra depuis le journal si besoin.</span></div></div>';
  const br = brouillon(), faite = Object.values(S.workouts).some(w => w.done && w.date === d);
  if (br) h += '<div class="plan"><div class="row-m"><span class="sub">Séance en cours</span><span class="row-t">' + TYPES_L[br.type] + '</span></div><button class="btn sm" data-a="go" data-tab="sport" data-sub="seance">Reprendre</button></div>';
  else if (type !== 'repos' && !faite) h += '<div class="plan"><div class="row-m"><span class="sub">Séance du jour</span><span class="row-t">' + TYPES_L[type] + '</span><span class="sub">' + pl(((S.program && S.program[type]) || []).length, 'exercice', 'exercices') + ' au programme</span></div><button class="btn sm" data-a="seance-go" data-t="' + type + '">Démarrer</button></div>';
  else if (faite) h += '<div class="row"><div class="row-m"><span class="row-t">Séance du jour faite</span></div>' + pill('ok', 'notée') + '</div>';
  h += '</div></section>';


  /* Objectif : poids, plan daté, mètre ruban */
  h += '<section class="sec"><div class="sec-h"><h2>Objectif</h2><button class="link" data-a="objectifs">' + (obj ? 'Modifier' : 'Fixer un objectif') + '</button></div>';
  h += '<div class="goal-n"><div><span class="lbl">Poids</span><div class="big num">' + nf(lw.v, 1) + '<small>kg</small></div><span class="sub">pesée du ' + fmtJ(lw.d) + '</span></div><dl class="hero-k">';
  h += '<div><dt>Depuis le ' + fmtJ(st.d) + '</dt><dd class="num">' + (lw.d === st.d ? 'point de départ' : sgn(lw.v - st.v, 1) + ' kg') + '</dd></div>';
  if (obj) h += '<div><dt>Jusqu’à l’objectif</dt><dd class="num">' + (Math.abs(lw.v - obj) < 0.05 ? 'atteint' : nf(Math.abs(lw.v - obj), 1) + ' kg') + '</dd></div>';
  h += '<div><dt>Tendance</dt><dd class="num">' + (tr ? sgn(tr.semaine, 1) + ' kg par semaine' : 'lisible dès 4 pesées') + '</dd></div></dl></div>';
  h += '<div class="tape" data-tape="poids"></div>';
  if (plan && !plan.atteint && !plan.passe) h += '<p class="sub num" style="margin-top:4px">Plan : ' + nf(plan.cible, 1) + ' kg le ' + fmtJ(plan.fin, { day: 'numeric', month: 'long', year: 'numeric' }) + ', soit ' + nf(TG.parSemaine, 2) + ' kg par semaine' + (plan.limite ? ' (rythme plafonné)' : '') + '.</p>';
  if (serie(S.body, 'p').length > 1 || (plan && !plan.passe)) h += '<div class="chart" data-chart="poids-accueil" style="margin-top:10px"></div>';
  h += '<div class="acts"><button class="btn" data-a="mesure">Noter une pesée</button></div></section>';

  /* Composition */
  const bl = bilans(S.body), b = bl[bl.length - 1], bp = bl[bl.length - 2], ta = serie(S.body, 't'), tl = ta[ta.length - 1], tp = ta[ta.length - 2], MG = Object.assign({}, MARGES, S.profile.marges || {});
  const flou = !!bp && fiabiliteBilans(bp, b, S.profile.marges).rapide;          // bilans trop rapprochés : les écarts de graisse et de muscle restent neutres
  h += '<section class="sec"><div class="sec-h"><h2>Composition</h2><button class="link" data-a="go" data-tab="corps" data-sub="suivi">Voir le suivi</button></div>';
  if (b) {
    const quand = bp ? 'depuis le ' + fmtJ(bp.d) : 'bilan du ' + fmtJ(b.d);
    h += '<div class="tiles"><button class="tile" data-a="go" data-tab="corps" data-sub="bilans"><span class="lbl">Masse grasse</span><b class="num">' + nf(b.mg, 1) + '<small> kg</small></b><span class="sub num">' + (b.tg != null ? nf(b.tg, 1) + ' %' : '') + '</span>' + (bp ? deltaTxt(b.mg - bp.mg, 1, 'kg', flou ? null : 'bas', MG.mg) : '') + '</button>'
      + '<button class="tile" data-a="go" data-tab="corps" data-sub="bilans"><span class="lbl">Muscle</span><b class="num">' + nf(b.mm, 1) + '<small> kg</small></b><span class="sub">' + quand + '</span>' + (bp ? deltaTxt(b.mm - bp.mm, 1, 'kg', flou ? null : 'haut', MG.mm) : '') + '</button>'
      + '<button class="tile" data-a="' + (tl ? 'go' : 'mesure') + '" data-tab="corps"><span class="lbl">Tour de taille</span>' + (tl ? '<b class="num">' + nf(tl.v, 1) + '<small> cm</small></b><span class="sub">le ' + fmtJ(tl.d) + '</span>' + (tp ? deltaTxt(tl.v - tp.v, 1, 'cm', 'bas') : '') : '<b>à mesurer</b><span class="sub">au niveau du nombril</span>') + '</button></div>'
      + (flou ? '<p class="hint" id="compo-flou" style="margin-top:8px">Bilans trop rapprochés : ces écarts de graisse et de muscle viennent surtout de la mesure. À confirmer au prochain bilan.</p>' : '');
  } else h += vide('Ajoute ton premier bilan de composition corporelle pour suivre la graisse et le muscle séparément.') + '<div class="acts"><button class="btn line" data-a="go" data-tab="corps" data-sub="bilans">Ajouter un bilan</button></div>';
  h += '</section>';

  const an = analyse(S, d), c = an.cartes[0];
  h += '<section class="sec"><div class="sec-h"><h2>Coach</h2></div><div class="bulle"><button class="note" data-a="go" data-tab="coach"><span class="' + TON[c.ton][1] + '">' + ic(TON[c.ton][0]) + '</span><b>' + esc(c.titre) + '</b><p>' + esc(c.texte) + '</p></button></div></section>';
  return h;
};

/* Type de jour (repos, Push, Pull) pour une date */
ACTIONS.type = el => openSheet('type', { d: el.dataset.d });
SHEETS.type = s => {
  const cur = typeOf(s.d);
  return { t: 'Quel jour est-ce ?', h: '<p class="sub" style="padding:8px 0">Les jours de séance, la cible monte de 200 kcal et la collation se place autour de l’entraînement.</p>'
    + ['repos', 'push', 'pull'].map(t => '<button class="opt" data-a="type-set" data-t="' + t + '" aria-pressed="' + (cur === t) + '"><span class="row-m"><span class="row-t">' + (t === 'repos' ? 'Jour de repos' : 'Séance ' + TYPES_L[t]) + '</span><span class="sub num">' + nf(cibleJour(TG, t).k) + ' kcal</span></span>' + (cur === t ? ic('check') : '') + '</button>').join('') };
};
ACTIONS['type-set'] = el => { const d = SHEET.d, t = el.dataset.t; closeSheet(true); mutate('days/' + d, day => { day.type = t; if (day.eau) day.ec = cibleJour(TG, t).eau; }); };      // la cible d'eau du jour suit le type de journée
