'use strict';
/* =====================================================================
   CŒUR : données (aliments, repas, exercices) et calculs.
   Aucun accès à la page ici : tout se teste séparément.
   ===================================================================== */

const JOURS = ['lun', 'mar', 'mer', 'jeu', 'ven', 'sam', 'dim'];
const JOURS_L = { lun: 'Lundi', mar: 'Mardi', mer: 'Mercredi', jeu: 'Jeudi', ven: 'Vendredi', sam: 'Samedi', dim: 'Dimanche' };
const SLOTS = ['pdj', 'dej', 'col', 'din'];
const SLOTS_L = { pdj: 'Petit-déjeuner', dej: 'Déjeuner', col: 'Collation', din: 'Dîner', extra: 'En plus' };
const TYPES_L = { repos: 'Repos', push: 'Push', pull: 'Pull' };
const RAYONS = [['fl', 'Fruits et légumes'], ['vi', 'Viandes et volailles'], ['fr', 'Frais et œufs'], ['fe', 'Féculents et pain'],
  ['ep', 'Épicerie et conserves'], ['su', 'Surgelés'], ['co', 'Compléments'], ['pl', 'Placard à vérifier']];

/* ---------- Outils ---------- */
const r5 = x => Math.round(x / 5) * 5;
const r10 = x => Math.round(x / 10) * 10;
const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
const norm = s => String(s || '').trim().toLowerCase();
function nf(x, d) { d = d || 0; return Number(x).toLocaleString('fr-FR', { minimumFractionDigits: d, maximumFractionDigits: d }); }
function sgn(x, d) { const v = +(+x).toFixed(d || 0); return (v > 0 ? '+' : v < 0 ? '−' : '') + nf(Math.abs(v), d || 0); }
function isoOf(dt) { return dt.getFullYear() + '-' + String(dt.getMonth() + 1).padStart(2, '0') + '-' + String(dt.getDate()).padStart(2, '0'); }
function dateOf(iso) { const a = String(iso).split('-').map(Number); return new Date(a[0], a[1] - 1, a[2], 12); }
function addDays(iso, n) { const d = dateOf(iso); d.setDate(d.getDate() + n); return isoOf(d); }
function dayNum(iso) { const a = String(iso).split('-').map(Number); return Math.round(Date.UTC(a[0], a[1] - 1, a[2]) / 864e5); }
function jourKey(iso) { return JOURS[(dateOf(iso).getDay() + 6) % 7]; }
function mondayOf(iso) { return addDays(iso, -((dateOf(iso).getDay() + 6) % 7)); }

/* =====================================================================
   1. Aliments
   Valeurs pour 100 g (ou 100 ml), moyennes de tables de composition.
   u1 / uN : mesure ménagère (singulier, pluriel) ; ug : grammes par mesure.
   m : 'f' fractions de mesure, 'n' pièces, 'c' cuillères.
   liq : quantités en ml. sg : afficher aussi les grammes. half : demi-pièces admises.
   pk : conditionnement courant [taille, singulier, pluriel]. pl : produit de placard.
   ===================================================================== */
const F = {};
function al(id, n, r, k, p, g, l, u1, uN, ug, m, o) { F[id] = Object.assign({ id, n, r, k, p, g, l, u1, uN, ug, m }, o || {}); }

al('poulet', 'Blanc de poulet', 'vi', 110, 23, 0, 1.8, 'blanc', 'blancs', 150, 'n', { sg: 1, half: 1 });
al('dinde', 'Escalope de dinde', 'vi', 105, 23.5, 0, 1.2, 'escalope', 'escalopes', 150, 'n', { sg: 1, half: 1 });
al('boeuf', 'Bœuf haché 5 % MG', 'vi', 125, 21, 0, 5, 'steak haché', 'steaks hachés', 125, 'n', { sg: 1, half: 1 });
al('porc', 'Filet mignon de porc', 'vi', 120, 22, 0, 3.5, 'part', 'parts', 175, 'n', { sg: 1, half: 1 });
al('jambon', 'Jambon blanc dégraissé', 'vi', 110, 20, 1, 3, 'tranche', 'tranches', 40, 'n');
al('blancdinde', 'Blanc de dinde en tranches', 'vi', 105, 21, 1.5, 1.5, 'tranche', 'tranches', 30, 'n');

al('oeuf', 'Œufs', 'fr', 143, 12.6, 0.7, 9.9, '', '', 55, 'n');
al('skyr', 'Skyr nature', 'fr', 60, 10.5, 4, 0.2, 'pot', 'pots', 150, 'f', { sg: 1, pk: [150, 'pot', 'pots'] });
al('lait', 'Lait demi-écrémé sans lactose', 'fr', 46, 3.3, 4.8, 1.5, 'verre', 'verres', 250, 'f', { liq: 1, pk: [1000, 'brique d’un litre', 'briques d’un litre'] });
al('emmental', 'Emmental râpé', 'fr', 370, 27, 0, 29, 'poignée', 'poignées', 30, 'f', { sg: 1, pk: [200, 'sachet', 'sachets'] });
al('mozza', 'Mozzarella', 'fr', 250, 18, 2, 19, 'boule', 'boules', 125, 'f', { pk: [125, 'boule', 'boules'] });
al('feta', 'Feta', 'fr', 265, 14, 1, 22, 'bloc', 'blocs', 200, 'f', { sg: 1, pk: [200, 'bloc', 'blocs'] });
al('parmesan', 'Parmesan râpé', 'fr', 400, 36, 0, 28, 'c. à soupe', 'c. à soupe', 7, 'c', { pl: 1 });
al('creme', 'Crème légère 15 %', 'fr', 160, 2.5, 4, 15, 'c. à soupe', 'c. à soupe', 15, 'c', { pk: [200, 'briquette', 'briquettes'] });

al('avoine', 'Flocons d’avoine', 'fe', 370, 13, 59, 7, 'c. à soupe', 'c. à soupe', 10, 'c', { sg: 1 });
al('pain', 'Pain complet', 'fe', 250, 9, 44, 3, 'tranche', 'tranches', 40, 'n');
al('riz', 'Riz basmati (cru)', 'fe', 350, 7.5, 77, 0.8, 'verre', 'verres', 180, 'f', { sg: 1 });
al('pates', 'Pâtes complètes (crues)', 'fe', 350, 13, 66, 2.5, 'verre', 'verres', 80, 'f', { sg: 1 });
al('semoule', 'Semoule de couscous (crue)', 'fe', 360, 12.5, 72, 1.5, 'verre', 'verres', 170, 'f', { sg: 1 });
al('wrap', 'Tortillas de blé', 'fe', 300, 8, 50, 7, '', '', 60, 'n');
al('painburger', 'Pain burger complet', 'fe', 270, 9.5, 46, 4.5, '', '', 75, 'n');
al('galette', 'Galettes de riz', 'fe', 385, 8, 81, 3, '', '', 9, 'n', { pk: [120, 'paquet', 'paquets'] });

al('lentilles', 'Lentilles corail (sèches)', 'ep', 340, 25, 50, 1.5, 'verre', 'verres', 180, 'f', { sg: 1 });
al('haricotsr', 'Haricots rouges en boîte', 'ep', 110, 8, 15, 0.6, 'boîte', 'boîtes', 250, 'f', { sg: 1, pk: [250, 'boîte', 'boîtes'] });
al('poischiches', 'Pois chiches en boîte', 'ep', 130, 7, 17, 2.5, 'boîte', 'boîtes', 240, 'f', { sg: 1, pk: [240, 'boîte', 'boîtes'] });
al('tomconc', 'Tomates concassées', 'ep', 22, 1.1, 3.5, 0.2, 'boîte', 'boîtes', 400, 'f', { pk: [400, 'boîte', 'boîtes'] });
al('coulis', 'Coulis de tomate', 'ep', 35, 1.5, 6, 0.3, 'verre', 'verres', 200, 'f', { sg: 1, pk: [500, 'brique', 'briques'] });
al('coco', 'Lait de coco léger', 'ep', 75, 0.8, 2, 7, 'briquette', 'briquettes', 200, 'f', { liq: 1, pk: [200, 'briquette', 'briquettes'] });
al('mais', 'Maïs doux', 'ep', 90, 3, 16, 1.5, 'petite boîte', 'petites boîtes', 140, 'f', { pk: [140, 'petite boîte', 'petites boîtes'] });
al('huile', 'Huile d’olive', 'ep', 900, 0, 0, 100, 'c. à soupe', 'c. à soupe', 10, 'c', { pl: 1 });
al('bcac', 'Beurre de cacahuète', 'ep', 625, 25, 13, 52, 'c. à soupe', 'c. à soupe', 15, 'c', { pl: 1 });
al('amandes', 'Amandes ou noix', 'ep', 610, 20, 8, 54, 'poignée', 'poignées', 25, 'f', { sg: 1 });
al('miel', 'Miel', 'ep', 304, 0.3, 82, 0, 'c. à café', 'c. à café', 7, 'c', { pl: 1 });
al('choco', 'Chocolat noir 70 %', 'ep', 580, 9, 35, 43, 'carré', 'carrés', 10, 'n');
al('pesto', 'Pesto', 'ep', 470, 5, 5, 47, 'c. à soupe', 'c. à soupe', 15, 'c', { pl: 1 });
al('whey', 'Whey', 'co', 390, 78, 7, 6, 'dose', 'doses', 30, 'n', { sg: 1, pl: 1 });

al('banane', 'Bananes', 'fl', 89, 1.1, 20, 0.3, '', '', 120, 'n');
al('pomme', 'Pommes', 'fl', 52, 0.3, 12, 0.2, '', '', 150, 'n');
al('clementine', 'Clémentines', 'fl', 47, 0.8, 10.5, 0.2, '', '', 70, 'n');
al('brocoli', 'Brocoli', 'fl', 30, 3, 3, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('courgette', 'Courgettes', 'fl', 17, 1.2, 2.2, 0.3, '', '', 200, 'n', { half: 1 });
al('poivron', 'Poivrons', 'fl', 27, 1, 5, 0.3, '', '', 150, 'n', { half: 1 });
al('tomate', 'Tomates', 'fl', 18, 0.9, 3, 0.2, '', '', 120, 'n', { half: 1 });
al('carotte', 'Carottes', 'fl', 36, 0.8, 7, 0.2, '', '', 80, 'n');
al('oignon', 'Oignons', 'fl', 40, 1.1, 8, 0.1, '', '', 100, 'n', { half: 1 });
al('salade', 'Salade verte', 'fl', 15, 1.3, 1.5, 0.2, 'poignée', 'poignées', 30, 'f', { pk: [200, 'sachet ou une salade', 'sachets ou salades'] });
al('concombre', 'Concombre', 'fl', 12, 0.6, 2, 0.1, '', '', 300, 'n', { half: 1 });
al('champignons', 'Champignons de Paris', 'fl', 22, 3, 1.5, 0.3, 'barquette', 'barquettes', 250, 'f', { sg: 1, pk: [250, 'barquette', 'barquettes'] });
al('pdt', 'Pommes de terre', 'fl', 80, 2, 17, 0.1, '', '', 150, 'n', { sg: 1, half: 1 });

al('fruitsrouges', 'Fruits rouges surgelés', 'su', 45, 1, 8, 0.4, 'poignée', 'poignées', 80, 'f', { sg: 1 });
al('haricotsv', 'Haricots verts surgelés', 'su', 30, 2, 4, 0.2, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('epinards', 'Épinards surgelés', 'su', 23, 2.9, 1.5, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });
al('wok', 'Légumes pour wok surgelés', 'su', 35, 2, 5, 0.4, 'poignée', 'poignées', 100, 'f', { sg: 1 });

/* ---------- Recherche d'un aliment ----------
   Sans accents ni majuscules, « oe » pour « œ », pluriels confondus, mots dans n'importe quel ordre, petits mots ignorés,
   et une faute de frappe tolérée sur les mots d'au moins cinq lettres. */
const VIDES = new Set(['a', 'au', 'aux', 'd', 'de', 'des', 'du', 'en', 'et', 'l', 'la', 'le', 'les', 'un', 'une']);
const platTexte = s => String(s || '').toLowerCase().replace(/œ/g, 'oe').replace(/æ/g, 'ae').normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9%]+/g, ' ').trim();
const racineMot = w => (w.length > 3 ? w.replace(/[sx]$/, '') : w);
function motsCles(texte, tous) { return platTexte(texte).split(' ').filter(w => w && (tous || !VIDES.has(w))).map(racineMot); }
function fautes(a, b) {                                    // nombre de lettres à changer, ajouter ou enlever pour passer de a à b
  let prev = Array.from({ length: b.length + 1 }, (_, j) => j);
  for (let i = 1; i <= a.length; i++) {
    const cur = [i];
    for (let j = 1; j <= b.length; j++) cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    prev = cur;
  }
  return prev[b.length];
}
/* Une faute admise à partir de cinq lettres, deux à partir de sept ; le mot cherché peut n'être que le début du mot trouvé. */
function presque(w, m) {
  const max = m.length >= 7 ? 2 : m.length >= 5 ? 1 : 0; if (!max || w[0] !== m[0]) return false;
  return [w, w.slice(0, m.length), w.slice(0, m.length + 1)].some(x => Math.abs(x.length - m.length) <= max && fautes(x, m) <= max);
}
/* Note d'un libellé pour les mots cherchés : 0 si l'un d'eux ne s'y retrouve pas ; plus c'est haut, mieux ça colle. */
function noteRecherche(mots, nom, alias) {
  const n = motsCles(nom, true), a = alias ? motsCles(alias, true) : [];
  let note = 0;
  for (const m of mots) {
    let s = 0;
    n.forEach((w, i) => {
      const v = w === m ? (i === 0 ? 100 : 80) : w.startsWith(m) ? (i === 0 ? 72 : 56) : presque(w, m) ? 22 : 0;      // pas de recherche au milieu des mots : « oeuf » ne doit pas ramener le bœuf
      if (v > s) s = v;
    });
    if (s < 50) for (const w of a) { const v = w === m ? 50 : w.startsWith(m) ? 40 : 0; if (v > s) s = v; }
    if (!s) return 0;
    note += s;
  }
  return note / mots.length - Math.min(12, n.length);        // à égalité, le libellé le plus court passe devant
}

/* Aliments et plats du quotidien (src/aliments.js, d'après la table Ciqual de l'Anses) : ils rejoignent la même table, marqués b.
   Ils servent au journal ; les recettes et les courses n'utilisent que les aliments ci-dessus, qui gardent la priorité à nom égal.
   src : produit d'une enseigne (m McDonald's, q Quick, o O'Tacos), aux valeurs publiées pour une unité, ou estimées (est) quand l'enseigne
   ne publie rien ; n0 : nombre de pièces proposé d'abord, pour ce qui se vend par boîte. */
if (typeof BASE !== 'undefined') {
  const cle = n => motsCles(n, true).join(' '), quotidien = new Set(BASE.map(b => cle(b[1])));
  for (const id of Object.keys(F)) if (quotidien.has(cle(F[id].n))) F[id].dbl = 1;      // même aliment des deux côtés : le journal montre celui du quotidien
  for (const [ord, b] of BASE.entries()) {
    const o = b[9], f = { ord, id: b[0], n: b[1], r: b[10], k: b[2], p: b[3], g: b[4], l: b[5], u1: b[6], uN: b[7], ug: b[8], m: o.includes('c') ? 'c' : o.includes('f') ? 'f' : 'n', b: 1, al: b[11] || '' };
    if (o.includes('d')) f.half = 1; if (o.includes('s')) f.sg = 1; if (o.includes('l')) f.liq = 1; if (b[12]) f.est = 1;
    if (b[13]) f.src = b[13]; const n0 = +(o.match(/\d+/) || [0])[0]; if (n0 > 1) f.n0 = n0;
    F[f.id] = f;
  }
}
/* Aliments correspondant à une recherche, du meilleur au moins bon. À note égale : les aliments courants par ordre alphabétique, puis les produits
   d'enseigne dans l'ordre de leur carte (petite, moyenne, grande). Quand tout vient d'une même enseigne, c'est l'ordre de sa carte qui est suivi. */
const rangAliment = (a, b) => ((a.src || '') === (b.src || '') ? (a.src ? a.ord - b.ord : a.n.localeCompare(b.n, 'fr')) : (a.src || '') < (b.src || '') ? -1 : 1);
function chercherAliments(q, max, sansEnseigne) {            // sansEnseigne : pour compléter un plat, où un produit de fast-food n'a pas sa place (ni dans les courses)
  const mots = motsCles(q); if (!mots.length) return [];
  const out = [];
  for (const id of Object.keys(F)) { const f = F[id]; if (f.dbl || (sansEnseigne && f.src)) continue; const s = noteRecherche(mots, f.n, f.al); if (s > 0) out.push([s + (f.b ? 1.5 : 0), f]); }
  out.sort((x, y) => y[0] - x[0] || rangAliment(x[1], y[1]));
  const net = out.filter(x => x[0] >= 40);                    // dès qu'un libellé colle vraiment, les « à une faute près » ne s'affichent plus
  const r = (net.length ? net : out).map(x => x[1]);
  if (r.length > 1 && r[0].src && r.every(f => f.src === r[0].src)) r.sort((a, b) => a.ord - b.ord);
  return r.slice(0, max || 30);
}

/* =====================================================================
   2. Repas
   s : créneaux possibles (pdj, dej, col, cols = collation des jours de séance, din).
   ing : [aliment, grammes, 1 si c'est le féculent qui s'ajuste à la cible du jour].
   ===================================================================== */
const MEALS = [];
function repas(id, s, n, t, tags, ing, st, steps, tip) { MEALS.push({ id, s, n, t, tags, ing, st: st || [], steps, tip: tip || '' }); }

/* Petits-déjeuners */
repas('b1', ['pdj'], 'Porridge protéiné à la banane', 5, ['rapide'],
  [['avoine', 40, 1], ['lait', 200], ['whey', 30], ['banane', 120], ['amandes', 12.5]], ['cannelle'],
  ['Chauffe les flocons avec le lait 2 min au micro-ondes (ou 4 min à la casserole) en remuant.',
    'Hors du feu, ajoute la whey et mélange bien. Un trait de lait si c’est trop épais.',
    'Ajoute la banane en rondelles, les amandes et une pincée de cannelle.'],
  'Sans whey : mange un pot de skyr à côté.');
repas('b2', ['pdj'], 'Tartines aux œufs brouillés', 8, ['rapide'],
  [['pain', 80, 1], ['oeuf', 110], ['jambon', 80], ['tomate', 120]], [],
  ['Fais griller le pain.', 'Bats les œufs et cuis-les 2 min à feu doux dans une poêle antiadhésive, en remuant.',
    'Sers sur les tartines avec le jambon et la tomate en tranches.']);
repas('b3', ['pdj'], 'Bol de skyr, flocons et fruits rouges', 3, ['rapide'],
  [['skyr', 300], ['avoine', 40, 1], ['fruitsrouges', 80], ['amandes', 12.5], ['miel', 7]], [],
  ['Verse le skyr dans un bol.', 'Ajoute les flocons, les fruits rouges (décongelés la veille ou 30 s au micro-ondes) et les amandes.',
    'Termine par le miel.']);
repas('b4', ['pdj'], 'Pancakes banane-avoine', 10, ['famille'],
  [['banane', 120], ['oeuf', 110], ['avoine', 40, 1], ['skyr', 150], ['miel', 7]], [],
  ['Écrase la banane, mélange avec les œufs et les flocons (mixés si tu veux une pâte lisse).',
    'Cuis 4 petits pancakes, 1 à 2 min par face, dans une poêle antiadhésive.', 'Sers avec le skyr et le miel.'],
  'La pâte se double facilement pour toute la famille.');
repas('b5', ['pdj'], 'Shake whey-banane et tartine', 2, ['rapide', 'à emporter'],
  [['lait', 300], ['whey', 30], ['banane', 120], ['pain', 40, 1]], [],
  ['Mixe le lait, la whey et la banane.', 'Mange la tartine grillée à côté.']);
repas('b6', ['pdj'], 'Omelette jambon-fromage', 8, ['rapide'],
  [['oeuf', 110], ['jambon', 80], ['emmental', 15], ['pain', 80, 1]], [],
  ['Bats les œufs et verse-les dans une poêle chaude.', 'Ajoute le jambon en lanières et le fromage, replie quand l’omelette est prise.',
    'Sers avec le pain grillé.']);
repas('b7', ['pdj'], 'Overnight oats chocolat-cacahuète', 3, ['à préparer la veille', 'à emporter'],
  [['avoine', 40, 1], ['lait', 200], ['whey', 30], ['bcac', 15]], ['cacao non sucré'],
  ['La veille, mélange dans un bocal les flocons, le lait, la whey et une cuillère à café de cacao non sucré.',
    'Laisse au frigo toute la nuit.', 'Le matin, ajoute le beurre de cacahuète. Ça se mange froid, même en route.']);

/* Déjeuners */
repas('l1', ['dej', 'din'], 'Bowl poulet, riz et brocoli', 15, ['se garde 2 jours', 'à emporter'],
  [['poulet', 150], ['riz', 90, 1], ['brocoli', 200], ['huile', 10]], ['sauce soja'],
  ['Lance le riz (10 min dans l’eau bouillante).', 'Coupe le poulet en dés et fais-le dorer 6 à 8 min dans l’huile.',
    'Cuis le brocoli 5 min à la vapeur ou au micro-ondes.', 'Assemble et arrose d’un trait de sauce soja.'],
  'Double les quantités : le bowl se garde 2 jours au frigo.');
repas('l2', ['dej'], 'Wraps poulet-crudités', 10, ['rapide', 'à emporter'],
  [['wrap', 120], ['poulet', 120], ['salade', 30], ['tomate', 120], ['skyr', 50], ['emmental', 20]], ['paprika'],
  ['Fais dorer le poulet en lanières 6 min, ou utilise un reste de poulet cuit.',
    'Tartine les tortillas de skyr assaisonné (sel, poivre, paprika).', 'Garnis de poulet, salade, tomate et fromage, puis roule.'],
  'Pour le bureau : prépare-les le matin, emballés serrés dans du papier.');
repas('l3', ['dej'], 'Salade poulet, feta et pois chiches', 10, ['rapide', 'à emporter'],
  [['poulet', 120], ['feta', 40], ['poischiches', 120], ['salade', 60], ['tomate', 120], ['concombre', 150], ['huile', 10], ['pain', 40, 1]], ['vinaigre', 'moutarde'],
  ['Fais dorer le poulet en dés 6 min, ou utilise un reste.', 'Rince les pois chiches, coupe la tomate et le concombre.',
    'Mélange le tout avec la salade et la feta émiettée.', 'Assaisonne : huile d’olive, vinaigre, moutarde. Sers avec le pain.']);
repas('l4', ['dej'], 'Sandwichs jambon-œuf et skyr', 5, ['rapide', 'à emporter'],
  [['pain', 120, 1], ['jambon', 80], ['oeuf', 110], ['tomate', 120], ['salade', 30], ['skyr', 150]], ['moutarde'],
  ['Cuis les œufs durs 9 min (ça se fait la veille).', 'Monte les sandwichs : pain, jambon, œuf en rondelles, tomate, salade, un peu de moutarde.',
    'Skyr en dessert.']);
repas('l5', ['dej', 'din'], 'Pâtes au poulet et pesto', 15, ['famille'],
  [['pates', 80, 1], ['poulet', 130], ['pesto', 15], ['courgette', 200], ['parmesan', 7], ['tomate', 120], ['huile', 5]], [],
  ['Cuis les pâtes.', 'Pendant ce temps, fais revenir le poulet en dés et la courgette en demi-rondelles 8 min dans l’huile.',
    'Mélange avec les pâtes égouttées, le pesto et la tomate en dés. Parmesan au-dessus.']);
repas('l6', ['dej', 'din'], 'Omelette aux champignons, pommes de terre et salade', 15, ['sans viande rouge'],
  [['oeuf', 165], ['jambon', 40], ['champignons', 125], ['pdt', 300, 1], ['salade', 60], ['huile', 5]], [],
  ['Cuis les pommes de terre en cubes 8 min au micro-ondes avec un fond d’eau (ou 15 min à l’eau).',
    'Fais revenir les champignons émincés, ajoute les œufs battus et le jambon en dés.', 'Sers avec les pommes de terre et la salade.']);
repas('l8', ['dej', 'din'], 'Burrito bowl bœuf et haricots rouges', 15, ['se garde 2 jours'],
  [['boeuf', 125], ['riz', 60, 1], ['haricotsr', 125], ['mais', 70], ['tomate', 120], ['skyr', 50], ['huile', 5]], ['paprika', 'cumin'],
  ['Lance le riz.', 'Fais revenir le bœuf dans l’huile avec paprika et cumin, ajoute les haricots rincés et le maïs 3 min.',
    'Sers sur le riz avec la tomate en dés et une cuillère de skyr.']);
repas('l9', ['dej', 'din'], 'Couscous express poulet et légumes', 12, ['rapide', 'famille'],
  [['semoule', 57, 1], ['poulet', 130], ['courgette', 200], ['carotte', 80], ['poischiches', 80], ['huile', 10]], ['ras el hanout ou cumin', 'bouillon'],
  ['Fais revenir le poulet en dés, la carotte et la courgette en petits cubes 8 min dans l’huile avec les épices.',
    'Ajoute les pois chiches et un demi-verre de bouillon, laisse 3 min.',
    'Verse la même hauteur d’eau bouillante sur la semoule, couvre 5 min, égrène.']);
repas('l10', ['dej'], 'Croque-madame, salade et skyr', 10, ['famille'],
  [['pain', 80, 1], ['jambon', 80], ['emmental', 30], ['oeuf', 55], ['salade', 60], ['tomate', 120], ['skyr', 150], ['pomme', 150]], [],
  ['Monte le croque : pain, jambon, fromage, pain. Fais-le dorer à la poêle ou à l’appareil à croques.',
    'Cuis l’œuf au plat et pose-le dessus.', 'Sers avec la salade et la tomate. Skyr et pomme en dessert.']);

/* Dîners */
repas('d1', ['din', 'dej'], 'Chili con carne et riz', 25, ['famille', 'se congèle'],
  [['boeuf', 125], ['haricotsr', 125], ['tomconc', 200], ['oignon', 50], ['poivron', 75], ['riz', 60, 1], ['huile', 10]], ['paprika', 'cumin'],
  ['Fais revenir l’oignon et le poivron émincés dans l’huile, ajoute le bœuf et les épices.',
    'Verse les tomates concassées et les haricots rincés, laisse mijoter 15 min.', 'Sers avec le riz.'],
  'Prévois une portion de plus : elle fait le déjeuner du lendemain.');
repas('d2', ['din', 'dej'], 'Poulet curry coco, riz et haricots verts', 20, ['famille'],
  [['poulet', 150], ['coco', 100], ['oignon', 50], ['haricotsv', 200], ['riz', 90, 1], ['huile', 5]], ['curry'],
  ['Lance le riz.', 'Fais revenir l’oignon puis le poulet en dés dans l’huile, ajoute une cuillère à soupe de curry.',
    'Verse le lait de coco et laisse 8 min à feu doux.', 'Cuis les haricots verts 6 min à l’eau ou à la vapeur.']);
repas('d3', ['din', 'dej'], 'Pâtes bolognaise maison', 20, ['famille', 'se congèle'],
  [['pates', 80, 1], ['boeuf', 125], ['coulis', 150], ['oignon', 50], ['carotte', 80], ['parmesan', 14], ['huile', 5], ['salade', 60]], ['herbes de Provence'],
  ['Fais revenir l’oignon et la carotte râpée dans l’huile, ajoute le bœuf.', 'Verse le coulis et les herbes, laisse mijoter 10 min.',
    'Cuis les pâtes, mélange avec la sauce, parmesan au-dessus. Salade à côté.']);
repas('d4', ['din'], 'Fajitas de poulet', 20, ['famille'],
  [['wrap', 120], ['poulet', 150], ['poivron', 150], ['oignon', 100], ['skyr', 50], ['emmental', 20], ['huile', 5], ['salade', 30]], ['paprika', 'cumin'],
  ['Fais revenir l’oignon et le poivron en lanières 5 min dans l’huile.', 'Ajoute le poulet en lanières et les épices, 7 min.',
    'Réchauffe les tortillas, garnis, ajoute skyr, fromage et salade.'],
  'Chacun garnit la sienne à table.');
repas('d5', ['din'], 'Burger maison et potatoes au four', 30, ['famille', 'plaisir'],
  [['painburger', 75], ['boeuf', 125], ['emmental', 20], ['tomate', 60], ['salade', 30], ['pdt', 225, 1], ['huile', 5], ['oignon', 30]], ['paprika'],
  ['Coupe les pommes de terre en quartiers, mélange avec l’huile et le paprika, enfourne 25 min à 210 °C.',
    'Cuis le steak 3 min par face et pose le fromage dessus en fin de cuisson.',
    'Monte le burger : pain grillé, salade, tomate, oignon, steak.']);
repas('d6', ['din'], 'Filet mignon à la moutarde, pommes de terre et haricots verts', 25, ['famille'],
  [['porc', 175], ['creme', 30], ['pdt', 300, 1], ['haricotsv', 200], ['huile', 5], ['oignon', 50]], ['moutarde'],
  ['Cuis les pommes de terre à l’eau 15 min et les haricots verts 6 min.',
    'Fais dorer le filet mignon en médaillons 3 min par face dans l’huile avec l’oignon.',
    'Ajoute la crème et une cuillère à soupe de moutarde, laisse 2 min.']);
repas('d7', ['din', 'dej'], 'Wok de dinde aux légumes et riz', 15, ['rapide'],
  [['dinde', 150], ['wok', 300], ['riz', 90, 1], ['huile', 10], ['amandes', 12.5]], ['sauce soja', 'ail'],
  ['Lance le riz.', 'Saisis la dinde en lanières 4 min dans l’huile bien chaude.',
    'Ajoute les légumes surgelés, 6 min à feu vif, puis la sauce soja. Parsème d’amandes ou de noix concassées.']);
repas('d8', ['din', 'dej'], 'Dahl de lentilles corail et riz', 25, ['sans viande', 'économique', 'se congèle'],
  [['lentilles', 90], ['coco', 100], ['tomconc', 200], ['oignon', 50], ['epinards', 100], ['riz', 45, 1], ['huile', 10], ['skyr', 150]], ['curry', 'ail'],
  ['Fais revenir l’oignon dans l’huile avec le curry.',
    'Ajoute les lentilles rincées, les tomates, le lait de coco et un verre d’eau. Laisse 15 min.',
    'Ajoute les épinards 3 min avant la fin. Sers avec le riz, skyr en dessert.']);
repas('d9', ['din', 'dej'], 'Gratin de pâtes poulet-brocoli', 25, ['famille'],
  [['pates', 80, 1], ['poulet', 130], ['brocoli', 200], ['creme', 45], ['emmental', 30]], [],
  ['Cuis les pâtes et ajoute le brocoli dans la casserole 4 min avant la fin.', 'Fais dorer le poulet en dés.',
    'Mélange le tout avec la crème dans un plat, fromage au-dessus, 10 min sous le gril.']);
repas('d10', ['din'], 'Pizzas tortilla jambon-champignons', 12, ['rapide', 'famille', 'plaisir'],
  [['wrap', 120], ['coulis', 80], ['mozza', 62.5], ['jambon', 120], ['champignons', 125], ['salade', 60], ['huile', 5]], ['origan'],
  ['Étale le coulis sur les tortillas, ajoute jambon, champignons émincés, mozzarella et origan.', 'Enfourne 8 min à 220 °C.',
    'Sers avec la salade assaisonnée.']);
repas('d11', ['din', 'dej'], 'Poulet rôti, pommes de terre et carottes au four', 40, ['famille', 'une seule plaque'],
  [['poulet', 160], ['pdt', 300, 1], ['carotte', 160], ['oignon', 100], ['huile', 10]], ['herbes de Provence', 'paprika'],
  ['Coupe pommes de terre, carottes et oignon en morceaux, mélange avec l’huile et les herbes sur une plaque.',
    'Pose le poulet assaisonné au milieu.', 'Enfourne 30 min à 200 °C, en retournant à mi-cuisson.'],
  '10 min de préparation, le four fait le reste. Avec un poulet entier pour la famille, garde le blanc pour toi.');
repas('d14', ['din', 'dej'], 'Boulettes de bœuf à la tomate, semoule et courgettes', 25, ['famille'],
  [['boeuf', 150], ['coulis', 150], ['semoule', 85, 1], ['courgette', 200], ['oignon', 50], ['huile', 5], ['parmesan', 7]], ['herbes de Provence'],
  ['Forme des boulettes avec le bœuf, l’oignon haché, du sel et du poivre.',
    'Fais-les dorer dans l’huile, ajoute le coulis et la courgette en dés, couvre 12 min.',
    'Prépare la semoule : même hauteur d’eau bouillante, 5 min à couvert.']);

/* Collations des jours de repos */
repas('s1', ['col'], 'Skyr, fruits rouges et amandes', 2, ['rapide'], [['skyr', 150], ['fruitsrouges', 80], ['amandes', 25]], [],
  ['Mélange le tout dans un bol.']);
repas('s2', ['col'], 'Shake whey au lait', 1, ['rapide', 'à emporter'], [['whey', 30], ['lait', 250]], [],
  ['Secoue la whey avec le lait bien froid.']);
repas('s3', ['col'], 'Pomme, beurre de cacahuète et skyr', 2, ['rapide'], [['pomme', 150], ['bcac', 15], ['skyr', 150]], [],
  ['Coupe la pomme en quartiers et trempe-les dans le beurre de cacahuète. Skyr à côté.']);
repas('s4', ['col'], 'Galettes de riz, blanc de dinde et amandes', 3, ['rapide', 'à emporter'], [['galette', 27], ['blancdinde', 90], ['tomate', 120], ['amandes', 12.5]], [],
  ['Pose une tranche de dinde et une rondelle de tomate sur chaque galette. Les amandes à côté.']);
repas('s5', ['col'], 'Œufs durs et clémentines', 2, ['à emporter'], [['oeuf', 110], ['clementine', 140]], [],
  ['Cuis les œufs 9 min (plusieurs à la fois, ils se gardent 4 jours au frigo).']);
repas('s6', ['col'], 'Skyr et chocolat noir', 1, ['rapide', 'plaisir'], [['skyr', 150], ['choco', 20], ['clementine', 70]], [],
  ['Deux carrés de chocolat noir avec le skyr, une clémentine pour finir.']);

/* Collations des jours de séance : une partie avant (glucides), le reste après (protéines) */
repas('x1', ['cols'], 'Banane avant, shake whey-avoine après', 3, ['autour de la séance'],
  [['banane', 120], ['whey', 30], ['lait', 300], ['avoine', 30, 1]], [],
  ['Banane 30 à 45 min avant la séance.', 'Après : mixe la whey, le lait et les flocons.']);
repas('x2', ['cols'], 'Tartines miel-cacahuète avant, whey après', 3, ['autour de la séance'],
  [['pain', 80, 1], ['bcac', 15], ['miel', 7], ['whey', 30]], [],
  ['Tartines 45 min avant la séance.', 'Après : whey dans un grand verre d’eau.']);
repas('x3', ['cols'], 'Bol de skyr, banane et flocons', 2, ['autour de la séance'],
  [['skyr', 300], ['banane', 120], ['avoine', 30, 1], ['miel', 7]], [],
  ['Une moitié 45 min avant la séance, l’autre dans l’heure qui suit. Ou tout après si tu t’entraînes à jeun.']);

const MEAL = {};
for (const m of MEALS) MEAL[m.id] = m;

/* Semaine type : les déjeuners du mardi, du jeudi et du vendredi sont les restes du dîner de la veille. */
const SEMAINE = {
  lun: { pdj: 'b1', dej: 'l1', col: 's1', cols: 'x1', din: 'd1' },
  mar: { pdj: 'b2', dej: 'd1', col: 's3', cols: 'x2', din: 'd7' },
  mer: { pdj: 'b3', dej: 'l4', col: 's4', cols: 'x3', din: 'd3' },
  jeu: { pdj: 'b5', dej: 'd3', col: 's5', cols: 'x1', din: 'd2' },
  ven: { pdj: 'b7', dej: 'd2', col: 's2', cols: 'x2', din: 'd4' },
  sam: { pdj: 'b4', dej: 'l10', col: 's6', cols: 'x1', din: 'd5' },
  dim: { pdj: 'b6', dej: 'd11', col: 's1', cols: 'x3', din: 'd8' },
};

/* =====================================================================
   3. Quantités ménagères
   ===================================================================== */
const FRACS = (() => { const s = new Set(); for (let k = 1; k <= 24; k++) { s.add(+(k / 4).toFixed(2)); s.add(+(k / 3).toFixed(2)); } return [...s].sort((a, b) => a - b); })();
const GLYPH = { 25: '¼', 33: '⅓', 50: '½', 67: '⅔', 75: '¾' };

/* Fraction lisible la plus proche de n (¼, ⅓, ½, ⅔, ¾ et entiers), ou null si rien n'est assez proche. */
function fracText(n, tol) {
  let best = null, bd = 9;
  for (const f of FRACS) { const d = Math.abs(f - n); if (d < bd) { bd = d; best = f; } }
  if (best == null || bd > (tol == null ? 0.09 : tol)) return null;
  const w = Math.floor(best + 0.001), rest = Math.round((best - w) * 100);
  const g = GLYPH[rest] || '';
  return { v: best, t: (w ? String(w) : '') + (w && g ? ' ' : '') + g || '0' };
}
function grText(q) { const g = q >= 30 ? r5(q) : Math.round(q); return g >= 1000 ? nf(g / 1000, 1) + ' kg' : nf(g) + ' g'; }
function clText(q) { return q >= 1000 ? nf(q / 1000, 1) + ' L' : nf(Math.round(q / 10)) + ' cl'; }

/* « ½ verre (90 g) », « 2 tranches », « 1 c. à soupe », « 130 g » */
function qtyText(id, q) {
  const f = F[id];
  const poids = f.liq ? clText(q) : grText(q);
  const fr = fracText(q / f.ug);
  if (!fr) return poids;
  const unite = f.u1 ? ' ' + (fr.v >= 2 ? f.uN : f.u1) : '';
  return fr.t + unite + (f.sg || f.liq ? ' (' + poids + ')' : '');
}

/* Crans possibles pour un aliment qui s'ajuste (en grammes). */
function crans(id) {
  const f = F[id];
  if (f.m === 'f') return FRACS.map(x => x * f.ug);
  const pas = f.half ? 0.5 : 1;
  return Array.from({ length: 24 }, (_, i) => (i + 1) * pas * f.ug);
}
function cranProche(id, q, lo, hi) {
  let best = null, bd = 1e9;
  for (const c of crans(id)) { if (c < lo - 0.5 || c > hi + 0.5) continue; const d = Math.abs(c - q); if (d < bd) { bd = d; best = c; } }
  return best == null ? q : best;
}

function macros(ings) {
  const t = { k: 0, p: 0, g: 0, l: 0 };
  for (const i of ings) {
    if (i.v) { const x = i.x || 1; t.k += i.v.k * x; t.p += i.v.p * x; t.g += i.v.g * x; t.l += i.v.l * x; continue; }      // aliment à soi : valeurs par portion, x portions
    const f = F[i.f || i[0]], q = (i.q != null ? i.q : i[1]) / 100; t.k += f.k * q; t.p += f.p * q; t.g += f.g * q; t.l += f.l * q;
  }
  return t;
}
function macrosRepas(id) { return macros(MEAL[id].ing); }

/* =====================================================================
   4. Menus du jour, ajustés à la cible
   ===================================================================== */
function idsDuJour(plan, jour, type) {
  const d = Object.assign({}, SEMAINE[jour], plan && plan.sem && plan.sem[jour]);
  return { pdj: d.pdj, dej: d.dej, col: type && type !== 'repos' ? d.cols : d.col, din: d.din };
}

/* Ingrédients retirés d'un repas.
   plan.sans[repas] = [aliments] : ta version habituelle du plat, chaque fois qu'il revient.
   sansJour[créneau] = { id: repas, f: [aliments] } : pour un jour précis ; elle prime, même vide (« aujourd'hui, la recette complète »),
   tant que le repas prévu à ce créneau n'a pas changé. Un plat garde toujours au moins un ingrédient. */
/* Ingrédients ajoutés à un repas, au plus huit. Un ajout : [aliment, grammes] pour un aliment de la table, ou, pour un aliment à soi,
   une copie de sa fiche { n, k, p, g, l, u, x } (valeurs par portion, x portions) : elle ne dépend plus de « Mes aliments ».
   plan.plus[repas] : ajouts habituels ; sansJour[créneau].plus : ceux d'un jour précis. */
const MAX_PLUS = 8;
function plusPropre(a) {
  const out = [], nb = (v, lo, hi) => (typeof v === 'number' && isFinite(v) && v >= lo && v <= hi ? v : null);
  for (const e of Array.isArray(a) ? a : []) {
    if (out.length >= MAX_PLUS) break;
    if (Array.isArray(e)) { if (typeof e[0] === 'string' && F[e[0]] && nb(e[1], 0.5, 3000) != null) out.push([e[0], e[1]]); }
    else if (e && typeof e === 'object' && typeof e.n === 'string' && e.n.trim() && nb(e.k, 0, 5000) != null)
      out.push({ n: e.n.trim().slice(0, 80), k: e.k, p: nb(e.p, 0, 500) || 0, g: nb(e.g, 0, 1000) || 0, l: nb(e.l, 0, 500) || 0, u: typeof e.u === 'string' ? e.u.slice(0, 30) : '', x: nb(e.x, 0.1, 10) || 1 });
  }
  return out;
}
function sansDe(plan, m, s, sansJour) {
  const j = sansJour && sansJour[s], tous = m.ing.map(x => x[0]);
  const propre = a => (Array.isArray(a) ? tous.filter(f => a.includes(f)) : []);
  const hab = propre(plan && plan.sans && plan.sans[m.id]), parJour = !!(j && j.id === m.id && Array.isArray(j.f));
  let f = parJour ? propre(j.f) : hab;
  if (f.length >= tous.length) f = [];
  const habPlus = plusPropre(plan && plan.plus && plan.plus[m.id]);
  return { f, hab: hab.length >= tous.length ? [] : hab, jour: parJour, plus: parJour ? plusPropre(j.plus) : habPlus, habPlus };
}
/* Valeurs d'un repas noté au journal, d'après ses ingrédients : [aliment, grammes] pour ceux de la recette (moins ceux qui ont été
   retirés), [aliment, grammes, 1] pour un ajout, ou la fiche d'un aliment à soi. */
function macrosItem(ing, sans) {
  const s = sans || [];
  return macros((ing || []).map(i => (Array.isArray(i) ? (F[i[0]] && (i[2] || !s.includes(i[0])) ? i : null) : i && typeof i === 'object' && typeof i.k === 'number' ? { v: i, x: i.x } : null)).filter(Boolean));
}
/* Nom et quantité d'un ingrédient, qu'il vienne de la table ou d'une fiche à soi. */
function nomIng(i) { const v = i.v || (!Array.isArray(i) && !i.f ? i : null); return v ? v.n : F[i.f || i[0]].n; }
function qteIng(i, mult) {
  const v = i.v || (!Array.isArray(i) && !i.f ? i : null), m = mult || 1;
  if (!v) return qtyText(i.f || i[0], (i.q != null ? i.q : i[1]) * m);
  const x = (i.x || v.x || 1) * m, fr = fracText(x, 0.02), n = fr ? fr.t : nf(x, 1);
  return v.u ? (x === 1 ? v.u : n + ' × ' + v.u) : n + (x >= 2 ? ' portions' : ' portion');
}
/* « gouda et mayonnaise » : pour dire ce qui a été ajouté. */
function nomsPlus(liste) {
  const a = (liste || []).filter(i => (Array.isArray(i) ? i[2] && F[i[0]] : i && (i.plus || (!i.f && i.n)))).map(i => { const n = nomIng(i); return i.v || (!Array.isArray(i) && !i.f) ? n : n.charAt(0).toLowerCase() + n.slice(1); });
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a.join('');
}
/* « sans jambon et tomates, avec gouda » */
function versionTexte(sans, plus) { const s = nomsSans(sans), p = nomsPlus(plus); return (s ? 'sans ' + s : '') + (s && p ? ', ' : '') + (p ? 'avec ' + p : ''); }
/* « jambon blanc dégraissé et tomates » : pour dire ce qui a été retiré. */
function nomsSans(sans) {
  const a = (sans || []).filter(f => F[f]).map(f => F[f].n.charAt(0).toLowerCase() + F[f].n.slice(1));
  return a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a.join('');
}

/* Construit les 4 repas d'un jour. Les féculents marqués s'ajustent par crans ménagers
   (¼ de verre, une tranche, une demi-pomme de terre) pour approcher la cible en kcal.
   Ils sont calculés sur la recette complète : retirer un ingrédient ne fait donc pas grossir une autre portion,
   l'énergie du repas baisse, simplement. */
function buildDay(plan, jour, type, cible, sansJour) {
  const ids = idsDuJour(plan, jour, type), slots = {}, leviers = [];
  let fixe = 0;
  for (const s of SLOTS) {
    const m = MEAL[ids[s]]; if (!m) continue;
    const ing = m.ing.map(x => ({ f: x[0], q: x[1], base: x[1], lv: !!x[2] }));
    slots[s] = { id: m.id, meal: m, ing };
    for (const i of ing) { if (i.lv) leviers.push(i); else fixe += F[i.f].k * i.q / 100; }
  }
  const kcalLev = () => leviers.reduce((a, i) => a + F[i.f].k * i.q / 100, 0);
  if (cible && leviers.length) {
    const base = kcalLev();
    const ech = clamp((cible - fixe) / base, 0.5, 1.8);
    for (const i of leviers) i.q = cranProche(i.f, i.base * ech, i.base * 0.5, i.base * 1.8);
    for (let n = 0; n < 10; n++) {                       // affinage : un cran à la fois tant que l'écart diminue
      const ecart = cible - fixe - kcalLev();
      if (Math.abs(ecart) < 25) break;
      let mieux = null;
      for (const i of leviers) {
        const cs = crans(i.f); let idx = 0, bd = 1e9;
        cs.forEach((c, j) => { const d = Math.abs(c - i.q); if (d < bd) { bd = d; idx = j; } });
        const j = idx + (ecart > 0 ? 1 : -1); if (j < 0 || j >= cs.length) continue;
        const q2 = cs[j]; if (q2 < i.base * 0.5 - 0.5 || q2 > i.base * 1.8 + 0.5) continue;
        const reste = Math.abs(ecart - F[i.f].k * (q2 - i.q) / 100);
        if (reste < Math.abs(ecart) - 5 && (!mieux || reste < mieux.reste)) mieux = { i, q2, reste };
      }
      if (!mieux) break;
      mieux.i.q = mieux.q2;
    }
  }
  const tot = { k: 0, p: 0, g: 0, l: 0 };
  for (const s of SLOTS) {
    const sl = slots[s]; if (!sl) continue;
    const r = sansDe(plan, sl.meal, s, sansJour);
    sl.tous = sl.ing; for (const i of sl.tous) i.off = r.f.includes(i.f);                 // tous : la recette entière, dans l'ordre, puis les ajouts ; ing : ce qui se mange
    for (const e of r.plus) sl.tous.push(Array.isArray(e) ? { f: e[0], q: e[1], base: e[1], lv: false, plus: true } : { f: null, v: e, x: e.x, q: 0, base: 0, lv: false, plus: true });
    sl.ing = sl.tous.filter(i => !i.off); sl.sans = r.f; sl.hab = r.hab; sl.plus = r.plus; sl.habPlus = r.habPlus; sl.sansJour = r.jour;
    const t = macros(sl.ing); sl.tot = t; for (const x in tot) tot[x] += t[x];
  }
  return { jour, type: type || 'repos', slots, tot, cible };
}

/* Repas équivalents pour un créneau, du plus proche au plus éloigné (énergie et protéines). */
function alternatives(creneau, idActuel) {
  const ref = idActuel && MEAL[idActuel] ? macrosRepas(idActuel) : null;
  return MEALS.filter(m => m.s.includes(creneau)).map(m => { const t = macrosRepas(m.id); return { m, t, ecart: ref ? Math.abs(t.k - ref.k) + 6 * Math.abs(t.p - ref.p) : 0 }; })
    .sort((a, b) => a.ecart - b.ecart);
}

/* Tire une nouvelle semaine : pas deux fois le même plat, des restes au déjeuner un jour sur deux environ. */
function nouvelleSemaine(rnd) {
  rnd = rnd || Math.random;
  const pick = (pool, deja) => { const libres = pool.filter(m => !deja.has(m.id)); const src = libres.length ? libres : pool; return src[Math.floor(rnd() * src.length)]; };
  const par = c => MEALS.filter(m => m.s[0] === c || (c === 'dej' && m.s[0] === 'dej'));
  const pdj = par('pdj'), dej = par('dej'), col = par('col'), cols = par('cols'), din = MEALS.filter(m => m.s[0] === 'din');
  const sem = {}, vu = { pdj: new Set(), dej: new Set(), col: new Set(), cols: new Set(), din: new Set() };
  let hier = null;
  JOURS.forEach((j, n) => {
    const d = {};
    let m = pick(pdj, vu.pdj); vu.pdj.add(m.id); if (vu.pdj.size >= pdj.length) vu.pdj.clear(); d.pdj = m.id;
    if (hier && MEAL[hier].s.includes('dej') && n % 2 === 1) d.dej = hier;
    else { m = pick(dej, vu.dej); vu.dej.add(m.id); d.dej = m.id; }
    m = pick(col, vu.col); vu.col.add(m.id); if (vu.col.size >= col.length) vu.col.clear(); d.col = m.id;
    m = pick(cols, vu.cols); vu.cols.add(m.id); if (vu.cols.size >= cols.length) vu.cols.clear(); d.cols = m.id;
    m = pick(din, vu.din); vu.din.add(m.id); d.din = m.id; hier = m.id;
    sem[j] = d;
  });
  return sem;
}

/* =====================================================================
   5. Liste de courses
   ===================================================================== */
function achatText(id, q) {
  const f = F[id], arr = v => (f.b && v < 100 ? Math.ceil(v / 5) * 5 : Math.ceil(v / 50) * 50);            // un ajout pèse souvent peu : arrondi à 5 g sous 100 g
  if (f.pl) { const n = Math.max(1, Math.ceil(q / f.ug)); return n + ' ' + (n >= 2 ? f.uN : f.u1); }
  if (f.pk) { const n = Math.max(1, Math.ceil(q / f.pk[0] - 0.05)); return n + ' ' + (n >= 2 ? f.pk[2] : f.pk[1]); }
  if (f.liq) return clText(arr(q));
  if (f.m === 'n') {
    const n = Math.max(1, Math.ceil(q / f.ug - 0.05));
    return n + (f.u1 ? ' ' + (n >= 2 ? f.uN : f.u1) : '') + (f.sg ? ' (environ ' + grText(arr(q)) + ')' : '');
  }
  return 'environ ' + grText(arr(q));
}

function courses(plan, profile, T) {
  const sommes = {}, placard = new Set();
  const fam = Math.max(1, (profile && profile.famille) || 1);
  for (const j of JOURS) {
    const type = (profile && profile.jours && profile.jours[j]) || 'repos';
    const jour = buildDay(plan, j, type, T ? (type === 'repos' ? T.repos : T.sport) : null);
    for (const s of SLOTS) {
      const sl = jour.slots[s]; if (!sl) continue;
      const mult = s === 'din' ? fam : 1;
      for (const i of sl.ing) if (i.f) sommes[i.f] = (sommes[i.f] || 0) + i.q * mult;          // un aliment à soi, ajouté à un plat, n'a ni poids ni rayon : il reste hors de la liste
      for (const x of sl.meal.st) placard.add(x);
    }
  }
  const rayons = RAYONS.map(r => ({ id: r[0], nom: r[1], items: [] }));
  const par = {}; rayons.forEach(r => { par[r.id] = r; });
  for (const id of Object.keys(sommes)) { const f = F[id]; (par[f.pl ? 'pl' : f.r] || par.ep).items.push({ id, n: f.n, q: achatText(id, sommes[id]), g: sommes[id] }); }
  for (const x of [...placard].sort()) par.pl.items.push({ id: 'st:' + x, n: x.charAt(0).toUpperCase() + x.slice(1), q: '' });
  rayons.forEach(r => r.items.sort((a, b) => a.n.localeCompare(b.n, 'fr')));
  return rayons.filter(r => r.items.length);
}

/* =====================================================================
   6. Corps : mesures, bilans, cibles
   ===================================================================== */
function mesures(body) { return Object.keys((body && body.m) || {}).sort().map(d => Object.assign({ d }, body.m[d])); }
function bilans(body) { return Object.keys((body && body.b) || {}).sort().map(d => Object.assign({ d }, body.b[d])); }
function serie(body, champ) { return mesures(body).filter(x => x[champ] != null).map(x => ({ d: x.d, v: x[champ] })); }
function latestWeight(body) { const a = serie(body, 'p'); return a.length ? a[a.length - 1] : null; }
function latestBilan(body) { const a = bilans(body); return a.length ? a[a.length - 1] : null; }

const RYTHMES = { maintien: [0, 'Maintien'], doux: [0.10, 'Doux'], progressif: [0.17, 'Progressif'], soutenu: [0.22, 'Soutenu'], date: [null, 'Selon ma date d’objectif'] };
const ACTIVITES = { assis: [1.25, 'Surtout assis'], debout: [1.4, 'Souvent debout ou en déplacement'], physique: [1.55, 'Travail physique'] };
const MARGES = { poids: 0.5, mg: 1.0, tg: 1.0, mm: 1.0, tronc: 1.0, bras: 0.3, jambes: 0.6, visc: 1, taille: 1.0 };

/* Plan daté : une ligne droite du point de départ (date, poids) jusqu'à l'objectif (date, poids).
   Le point de départ est fixé quand l'objectif est enregistré, pour que les cibles ne bougent pas chaque jour. */
function planObjectif(profile, body) {
  const o = (profile && profile.obj) || {};
  if (!o.poids || !/^\d{4}-\d{2}-\d{2}$/.test(o.date || '')) return null;
  const a = serie(body, 'p');
  const de = o.de && o.de.d && o.de.v ? o.de : ((profile.depart && a.find(x => x.d >= profile.depart)) || a[0]);
  if (!de) return null;
  const jours = dayNum(o.date) - dayNum(de.d);
  if (jours < 7) return null;
  const kg = de.v - o.poids;
  return { de: { d: de.d, v: de.v }, fin: o.date, cible: o.poids, jours, kg, parSemaine: kg / (jours / 7) };
}
/* Poids prévu par le plan un jour donné. */
function poidsPlan(plan, iso) { return plan.de.v - plan.kg * clamp((dayNum(iso) - dayNum(plan.de.d)) / plan.jours, 0, 1); }
/* Rythme le plus rapide que l'application accepte : 25 % de déficit et 1 % du poids par semaine, en kcal par jour. */
function deficitMax(tdee, poids) { return Math.min(tdee * 0.25, 0.01 * poids * 7700 / 7); }

/* Cibles du moment. Garde-fous : jamais sous le métabolisme de base (formule de Mifflin-St Jeor),
   jamais plus de 25 % de déficit, pas de déficit si l'IMC est déjà bas. */
function computeTargets(profile, body, today) {
  const p = profile || {};
  const lw = latestWeight(body), lb = latestBilan(body);
  const poids = lw ? lw.v : (lb ? lb.poids : null);
  if (!poids || !p.taille) return null;
  const age = clamp(dateOf(today).getFullYear() - (p.naissance || 1990), 14, 100);
  const bmrM = 10 * poids + 6.25 * p.taille - 5 * age + (p.sexe === 'f' ? -161 : 5);
  const lbm = lb && lb.mg != null && lb.poids ? lb.poids - lb.mg : null;
  let bmr = bmrM, src = 'formule de Mifflin-St Jeor';
  if (lb && lb.bmr) { bmr = (bmrM + lb.bmr) / 2; src = 'moyenne entre la formule de Mifflin-St Jeor et la mesure Tanita'; }
  else if (lbm) { bmr = (bmrM + 370 + 21.6 * lbm) / 2; src = 'moyenne des formules de Mifflin-St Jeor et de Katch-McArdle'; }
  const seances = Object.values(p.jours || {}).filter(t => t && t !== 'repos').length;
  const fact = Math.min(1.9, (ACTIVITES[p.activite] || ACTIVITES.assis)[0] + 0.0625 * seances);
  const tdee = bmr * fact;
  const imc = poids / Math.pow(p.taille / 100, 2);
  const enPause = !!(p.pause && today <= p.pause);
  const bas = imc < 20;
  const rythme = RYTHMES[p.rythme] ? p.rythme : 'progressif';
  let def = RYTHMES[rythme][0], plan = null;
  if (rythme === 'date') {
    plan = planObjectif(p, body);
    if (!plan) def = RYTHMES.progressif[0];                               // pas de date valable : rythme progressif
    else if (plan.kg <= 0 || poids <= plan.cible + 0.2) { def = 0; plan.atteint = true; }
    else if (today >= plan.fin) { def = RYTHMES.progressif[0]; plan.passe = true; }
    else {
      const besoin = plan.parSemaine * 7700 / 7, max = deficitMax(tdee, poids);
      def = Math.min(besoin, max) / tdee;
      if (besoin > max + 1) plan.limite = 'rythme';
    }
  }
  if (bas || enPause) def = 0;
  const plancher = r10(Math.max(bmrM, tdee * 0.75));
  const adj = clamp(p.adj || 0, -300, 400);
  let moyenne = r10(tdee * (1 - def)) + (def > 0 ? adj : Math.max(0, adj));
  if (def > 0 && moyenne < plancher) { moyenne = plancher; if (plan && !plan.limite) plan.limite = 'plancher'; }
  const bonus = 200;
  const repos = Math.max(r10(moyenne - seances * bonus / 7), r10(bmrM));
  const sport = repos + bonus;
  const prot = clamp(r5(lbm ? 2.3 * lbm : 1.8 * poids), r5(1.4 * poids), r5(2.2 * poids));
  const lip = Math.max(50, r5(0.75 * poids));
  const gl = k => Math.max(0, Math.round((k - prot * 4 - lip * 9) / 4));
  const deficit = Math.round(tdee - moyenne);
  if (plan && plan.limite && deficit > 0) plan.arrivee = addDays(plan.de.d, Math.ceil(plan.kg / (deficit * 7 / 7700) * 7));   // date réaliste au rythme plafonné
  return {
    poids, age, imc, lbm, bmrM: Math.round(bmrM), bmrT: (lb && lb.bmr) || null, bmr: Math.round(bmr), src, fact, seances,
    tdee: r10(tdee), rythme, def, plancher, adj, moyenne, repos, sport, prot, lip, glRepos: gl(repos), glSport: gl(sport),
    deficit, parSemaine: deficit * 7 / 7700, enPause, bas, auPlancher: def > 0 && moyenne <= plancher, eau: eauDe(p).min, eauMax: eauDe(p).max, plan,
  };
}
/* Eau du jour. Avec une fourchette, « eau » est le minimum à atteindre et « eauMax » le plafond, les mêmes tous les jours.
   Avec une cible unique, un demi-litre s'ajoute les jours de séance. */
function cibleJour(T, type) {
  const sp = !!type && type !== 'repos';
  return { k: sp ? T.sport : T.repos, p: T.prot, l: T.lip, g: sp ? T.glSport : T.glRepos, eau: T.eauMax ? T.eau : T.eau + (sp ? 500 : 0), eauMax: T.eauMax || null, sport: sp };
}
/* L'objectif d'eau du profil : { min, max } en millilitres, par verres de 25 cl. max nul : cible unique.
   profile.eau : le minimum ; profile.eauMax : le plafond, 0 pour une cible unique. Réglage d'origine : de 1,5 à 2 L.
   Un profil créé avant la fourchette et resté sur l'ancien réglage d'origine (2,5 L) suit le nouveau. */
const EAU_DEF = { min: 1500, max: 2000 };
function eauDe(p) {
  p = p || {};
  const v = x => (typeof x === 'number' && isFinite(x) && x >= 1000 && x <= 6000 ? Math.round(x / 250) * 250 : null), min = v(p.eau);
  if (!('eauMax' in p)) return min == null || min === 2500 ? { min: EAU_DEF.min, max: EAU_DEF.max } : { min, max: null };
  const m = min == null ? EAU_DEF.min : min, max = v(p.eauMax);
  return { min: m, max: max != null && max > m ? max : null };
}

/* Tendance du poids : droite de régression sur les `fen` derniers jours.
   Il faut au moins 4 pesées étalées sur 10 jours pour conclure. */
function tendance(points, today, fen) {
  fen = fen || 21;
  const t0 = dayNum(today) - fen;
  const pts = points.filter(s => dayNum(s.d) > t0).map(s => ({ x: dayNum(s.d), y: s.v }));
  if (pts.length < 4 || pts[pts.length - 1].x - pts[0].x < 10) return null;
  const n = pts.length, mx = pts.reduce((a, q) => a + q.x, 0) / n, my = pts.reduce((a, q) => a + q.y, 0) / n;
  let num = 0, den = 0;
  for (const q of pts) { num += (q.x - mx) * (q.y - my); den += (q.x - mx) * (q.x - mx); }
  const pente = den ? num / den : 0, dernier = pts[n - 1].y;
  return { semaine: pente * 7, pct: -pente * 7 / dernier * 100, n, jours: pts[n - 1].x - pts[0].x, dernier };
}

/* Moyenne glissante sur 7 jours, pour lisser les variations d'eau. */
function lissage(points) {
  return points.map((s, i) => {
    const x = dayNum(s.d); let a = 0, c = 0;
    for (let j = i; j >= 0 && x - dayNum(points[j].d) < 7; j--) { a += points[j].v; c++; }
    return { d: s.d, v: a / c };
  });
}

/* Lecture d'un écart entre deux bilans, en tenant compte de la marge d'erreur de la mesure. */
function lecture(delta, marge) { return Math.abs(delta) <= marge + 1e-9 ? 'marge' : delta < 0 ? 'baisse' : 'hausse'; }
/* Deux bilans trop rapprochés pour juger le muscle. Au-delà de la marge d'erreur, le corps ne gagne ni ne perd guère plus de 0,3 kg de muscle par semaine :
   un écart plus rapide vient de la mesure (eau du corps, repas, séance, heure). La balance déduit le muscle de l'eau qu'elle lit, et la graisse du reste :
   quand cet écart-là est trop rapide, la répartition entre graisse et muscle n'est pas fiable entre ces deux bilans. Seul le poids l'est. */
const VITESSE_MUSCLE = 0.3;
function fiabiliteBilans(a, b, marges) {
  const M = Object.assign({}, MARGES, marges || {}), jours = a && b && a.d && b.d ? Math.max(0, dayNum(b.d) - dayNum(a.d)) : null;
  const maigre = x => (x.mm != null ? x.mm : x.poids != null && x.mg != null ? x.poids - x.mg : null), ma = a ? maigre(a) : null, mb = b ? maigre(b) : null;
  if (jours == null || ma == null || mb == null) return { jours, rapide: false, d: null, max: null, eau: null };
  const d = +(mb - ma).toFixed(2), max = +(M.mm + VITESSE_MUSCLE * jours / 7).toFixed(2);
  const eau = x => (x.poids != null && x.eau != null ? x.poids * x.eau / 100 : null), ea = eau(a), eb = eau(b);
  return { jours, rapide: Math.abs(d) > max + 1e-9, d, max, eau: ea != null && eb != null ? +(eb - ea).toFixed(1) : null };
}
function segSomme(v) { return Array.isArray(v) ? v.reduce((a, x) => a + (x || 0), 0) : v; }
function comparer(a, b, marges) {
  const M = Object.assign({}, MARGES, marges || {}), rapide = fiabiliteBilans(a, b, marges).rapide, compo = ['mg', 'tg', 'mm', 'tronc', 'bras', 'jambes'];
  const lignes = [
    ['poids', 'Poids', 'kg', 1, a.poids, b.poids, null],
    ['mg', 'Masse grasse', 'kg', 1, a.mg, b.mg, 'bas'],
    ['tg', 'Taux de masse grasse', '%', 1, a.tg, b.tg, 'bas'],
    ['mm', 'Masse musculaire', 'kg', 1, a.mm, b.mm, 'haut'],
    ['tronc', 'Muscle du tronc', 'kg', 1, a.seg && a.seg.mt, b.seg && b.seg.mt, 'haut'],
    ['bras', 'Muscle des bras', 'kg', 1, a.seg && segSomme(a.seg.mb), b.seg && segSomme(b.seg.mb), 'haut'],
    ['jambes', 'Muscle des jambes', 'kg', 1, a.seg && segSomme(a.seg.mj), b.seg && segSomme(b.seg.mj), 'haut'],
    ['visc', 'Graisse viscérale', '', 1, a.visc, b.visc, 'bas'],
  ];
  return lignes.filter(l => l[4] != null && l[5] != null).map(l => {
    const d = +(l[5] - l[4]).toFixed(2), l0 = lecture(d, M[l[0]]), lec = rapide && l0 !== 'marge' && compo.includes(l[0]) ? 'eau' : l0;      // « eau » : écart trop rapide pour être réel
    const bon = lec === 'marge' || lec === 'eau' || !l[6] ? null : (lec === 'baisse') === (l[6] === 'bas');
    return { id: l[0], nom: l[1], unite: l[2], dec: l[3], a: l[4], b: l[5], d, marge: M[l[0]], lec, bon };
  });
}

/* Date imprimée sur une feuille : « 2/01/2027 » se lit jour/mois ou mois/jour selon la balance. On garde les lectures qui existent et ne tombent pas
   dans le futur ; s'il en reste deux, la date du fichier tranche, sinon l'ordre habituel de la feuille (moisDabord), et la date est à faire vérifier. */
function dateFeuille(imprime, o) {
  o = o || {}; const t = String(imprime || ''), today = o.today || null;
  const iso = (y, m, d) => { if (y < 100) y += 2000; if (!(y >= 2000 && y <= 2100 && m >= 1 && m <= 12 && d >= 1 && d <= 31)) return null; const x = new Date(Date.UTC(y, m - 1, d)); return x.getUTCMonth() === m - 1 ? y + '-' + String(m).padStart(2, '0') + '-' + String(d).padStart(2, '0') : null; };
  const ok = d => !!d && (!today || d <= today);
  let m = /(\d{4})-(\d{1,2})-(\d{1,2})/.exec(t);
  if (m) { const d = iso(+m[1], +m[2], +m[3]); return { date: ok(d) ? d : null, doute: false }; }
  m = /(\d{1,2})\s*[\/.\-]\s*(\d{1,2})\s*[\/.\-]\s*(\d{4}|\d{2})(?!\d)/.exec(t);
  if (!m) return { date: null, doute: false };
  const jm = iso(+m[3], +m[2], +m[1]), mj = iso(+m[3], +m[1], +m[2]), c = [jm, mj].filter((d, i, a) => ok(d) && a.indexOf(d) === i);
  if (c.length < 2) return { date: c[0] || null, doute: false };
  if (o.modif && c.includes(o.modif)) return { date: o.modif, doute: false };
  return { date: o.moisDabord ? mj : jm, doute: true };
}
/* Feuille Tanita « Body Composition Analyzer » en PDF : les valeurs sont écrites dans le fichier, chacune à une place fixe (les libellés, eux, sont dessinés).
   morceaux : [{ s, x, y, w }], positions en fraction de la page, origine en haut à gauche (x : bord gauche du texte, y : sa ligne de base, w : sa largeur).
   Rend { v, date } quand la feuille est reconnue et que ses chiffres se recoupent (poids × taux = masse grasse, eau en kg et en %, IMC, kJ et kcal) ;
   sinon null, et la lecture par image prend le relais. Aucune valeur n'est estimée : une case vide reste vide. */
function lireTanitaTexte(morceaux) {
  const its = (morceaux || []).map(m => ({ s: String((m && m.s) || '').trim(), x: +m.x, y: +m.y, w: +m.w || 0 })).filter(m => m.s && isFinite(m.x) && isFinite(m.y));
  if (!its.some(m => /body\s+composition\s+analy[sz]er/i.test(m.s))) return null;
  const nb = s => (/^\d+(?:[.,]\d+)?$/.test(s) ? parseFloat(s.replace(',', '.')) : null);
  // la valeur dont le bord droit (« d ») ou le centre tombe entre x0 et x1, à la hauteur y (± t) ; la plus proche de y s'il y en a plusieurs
  const lis = (x0, x1, y, t, bord) => {
    let best = null;
    for (const m of its) { const v = nb(m.s); if (v == null) continue; const px = bord === 'd' ? m.x + m.w : m.x + m.w / 2, e = Math.abs(m.y - y); if (px < x0 || px > x1 || e > t) continue; if (!best || e < best.e) best = { v, e }; }
    return best ? best.v : null;
  };
  const col = y => lis(0.19, 0.27, y, 0.011, 'd'), seg = (x, y) => lis(x - 0.055, x + 0.055, y, 0.012);
  const v = { poids: col(0.261), tg: col(0.286), mg: col(0.311), mm: col(0.336), os: col(0.361), imc: col(0.386), agem: col(0.411), eau: lis(0.15, 0.24, 0.479, 0.008), visc: lis(0.62, 0.71, 0.515, 0.01) };
  const taille = lis(0.6, 0.66, 0.161, 0.01, 'd'), eauKg = lis(0.15, 0.24, 0.461, 0.008); let kj = lis(0.62, 0.71, 0.464, 0.006), bmr = lis(0.62, 0.71, 0.478, 0.006);
  if (bmr != null && bmr < 20) bmr *= 1000;          // « 1.850 kcal » : le point sépare les milliers
  if (kj != null && kj < 100) kj *= 1000;
  v.bmr = bmr != null ? Math.round(bmr) : null;
  const sg = { mt: seg(0.275, 0.61), mb: [seg(0.137, 0.656), seg(0.421, 0.656)], mj: [seg(0.129, 0.756), seg(0.413, 0.756)], gt: seg(0.741, 0.61), gb: [seg(0.6, 0.656), seg(0.882, 0.656)], gj: [seg(0.6, 0.756), seg(0.882, 0.756)] };
  v.seg = {}; for (const k of Object.keys(sg)) { const x = sg[k]; if (Array.isArray(x) ? x[0] != null && x[1] != null : x != null) v.seg[k] = x; }
  if (!Object.keys(v.seg).length) delete v.seg;
  for (const k of Object.keys(v)) if (v[k] == null) delete v[k];
  // recoupements : chacun doit tomber juste, et il en faut au moins deux
  const tests = [];
  if (v.poids != null && v.tg != null && v.mg != null) tests.push(Math.abs(v.poids * v.tg / 100 - v.mg) <= 0.5);
  if (v.poids != null && v.eau != null && eauKg != null) tests.push(Math.abs(eauKg / v.poids * 100 - v.eau) <= 0.5);
  if (v.poids != null && v.imc != null && taille > 100) tests.push(Math.abs(v.poids / Math.pow(taille / 100, 2) - v.imc) <= 0.5);
  if (v.bmr != null && kj != null) tests.push(Math.abs(kj / 4.184 - v.bmr) <= 25);
  if (v.poids == null || tests.length < 2 || tests.includes(false)) return null;
  const dt = its.find(m => m.y < 0.22 && /^\d{1,2}\s*[\/.\-]\s*\d{1,2}\s*[\/.\-]\s*\d{2,4}(\s+\d{1,2}:\d{2}(:\d{2})?)?$/.test(m.s));
  return { v, date: dt ? dt.s : null };
}

/* =====================================================================
   7. Journal et séances
   ===================================================================== */
function totalJour(day) {
  const t = { k: 0, p: 0, g: 0, l: 0, n: 0, whey: 0 };
  if (!day || !day.meals) return t;
  for (const s of Object.keys(day.meals)) for (const it of day.meals[s] || []) {
    const x = it.x || 1; t.k += (it.k || 0) * x; t.p += (it.p || 0) * x; t.g += (it.g || 0) * x; t.l += (it.l || 0) * x; t.n++; t.whey += (it.w || 0) * x;
  }
  return t;
}

/* Moyennes des journées bien renseignées (au moins 900 kcal notées) sur les n jours précédents. */
function statsJournal(days, today, n) {
  let k = 0, p = 0, c = 0, eau = 0, ce = 0; const faim = [], ener = [], recup = [];
  for (let i = 0; i <= n; i++) {
    const d = days[addDays(today, -i)]; if (!d) continue;
    if (d.ci) { if (d.ci.f) faim.push(d.ci.f); if (d.ci.e) ener.push(d.ci.e); if (d.ci.r) recup.push(d.ci.r); }
    if (i === 0) continue;
    const t = totalJour(d);
    if (t.k >= 900) { k += t.k; p += t.p; c++; }
    if (d.eau) { eau += d.eau; ce++; }
  }
  const moy = a => a.length ? a.reduce((x, y) => x + y, 0) / a.length : null;
  return { n: c, k: c ? k / c : null, p: c ? p / c : null, eau: ce ? eau / ce : null, faim: moy(faim), ener: moy(ener), recup: moy(recup), nci: faim.length };
}

/* Après un écart : ce qu'il reste pour la journée, et les repas à venir allégés par crans ménagers.
   Règles : on ne touche qu'aux féculents marqués (un féculent peut être laissé de côté pour un repas), jamais aux protéines
   ni aux légumes, aucun repas n'est supprimé, et l'allègement s'arrête dès que la journée revient à la cible : il ne creuse
   jamais le déficit. Si cela ne suffit pas, la journée finit au-dessus de la cible, sans rattrapage le lendemain. */
/* ---------- Horaires des repas ----------
   Des repères, jamais des interdits : chaque repas a son heure habituelle et une heure à ne pas dépasser, un délai sépare deux repas,
   et le dîner se termine avant une heure conseillée, calculée d'après l'heure du coucher. Un repas en retard reste notable.
   Les heures sont en minutes depuis minuit. profile.heures = { on, h: { pdj, dej, col, din }, fin: { pdj, dej, col }, coucher, ecart }. */
const HEURES_DEF = { h: { pdj: 480, dej: 750, col: 990, din: 1170 }, marge: { pdj: 90, dej: 90, col: 60 }, coucher: 0, ecart: 180, avantCoucher: 150 };
const ECARTS = [120, 150, 180, 210, 240];
const minDe = t => { const m = /^(\d{1,2}):(\d{2})$/.exec(typeof t === 'string' ? t.trim() : ''); if (!m) return null; const v = +m[1] * 60 + +m[2]; return +m[1] < 24 && +m[2] < 60 ? v : null; };
const hhmm = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return String(Math.floor(m / 60)).padStart(2, '0') + ':' + String(m % 60).padStart(2, '0'); };
/* « 8 h », « 12 h 30 » ; « 45 min », « 2 h 40 ». Espaces insécables : une heure ne se coupe pas en fin de ligne. */
const hTexte = m => { m = ((Math.round(m) % 1440) + 1440) % 1440; return Math.floor(m / 60) + '\u00a0h' + (m % 60 ? '\u00a0' + String(m % 60).padStart(2, '0') : ''); };
const dureeTexte = m => { m = Math.max(1, Math.round(m)); const h = Math.floor(m / 60), r = m % 60; return h ? h + '\u00a0h' + (r ? '\u00a0' + String(r).padStart(2, '0') : '') : r + '\u00a0min'; };
/* Les horaires en vigueur : ceux du profil, complétés et remis d'aplomb. */
function heuresDe(profile) {
  const x = profile && profile.heures && typeof profile.heures === 'object' ? profile.heures : {}, D = HEURES_DEF;
  const min = v => (typeof v === 'number' && isFinite(v) && v >= 0 && v <= 1439 ? Math.round(v) : null);
  let c = min(x.coucher); if (c == null) c = D.coucher;
  const out = { on: x.on !== false, ecart: ECARTS.includes(x.ecart) ? x.ecart : D.ecart, coucher: c < 720 ? c + 1440 : c };          // un coucher après minuit termine la même soirée
  let avant = -60;
  SLOTS.forEach((s, i) => {
    let h = min(x.h && x.h[s]); if (h == null) h = D.h[s];
    if (h < avant + 30) h = Math.min(1380, avant + 60);                                      // les repas se suivent dans l'ordre de la journée
    let fin;
    if (i === SLOTS.length - 1) fin = Math.max(h + 30, Math.min(1410, out.coucher - D.avantCoucher));          // dîner : deux heures et demie avant le coucher
    else { fin = min(x.fin && x.fin[s]); if (fin == null || fin <= h) fin = Math.min(1439, h + D.marge[s]); }
    out[s] = { h, fin }; avant = h;
  });
  return out;
}
/* Ce qui s'enregistre dans le profil, d'après les horaires en vigueur. */
function heuresBrutes(profile) {
  const H = heuresDe(profile), o = { on: H.on, h: {}, fin: {}, coucher: H.coucher % 1440, ecart: H.ecart };
  SLOTS.forEach((s, i) => { o.h[s] = H[s].h; if (i < SLOTS.length - 1) o.fin[s] = H[s].fin; });
  return o;
}
/* Où en est chaque repas du jour, à l'heure qu'il est (minutes depuis minuit).
   note : noté au journal ; saute : sauté ; passe : pas noté alors qu'un repas plus tardif l'est ; attente : le délai depuis le dernier repas court encore ;
   ok : c'est le moment ; retard : l'heure limite est passée ; tard : son heure viendra ; trop : plus de place aujourd'hui (la collation, quand la journée est trop courte).
   Après un repas pris tard, la suite se décale : chaque repas garde son délai après le précédent. Si le dîner devait alors dépasser l'heure conseillée,
   les repas se rapprochent, jusqu'à deux heures d'écart ; si cela ne suffit pas, la collation cède sa place.
   prochain : le repas à mettre en avant. dernier : heure du dernier repas noté. vers : heure prévue de chaque repas à venir. */
const ECART_MIN = 120, COLLATION = 'col';
function etatRepas(day, pj, H, now) {
  if (!H || !H.on || !pj) return null;
  const meals = (day && day.meals) || {}, saute = (day && day.saute) || {}, out = { slots: {}, prochain: null, dernier: null, decale: false, serre: false, hors: null, ecart: H.ecart, limite: H[SLOTS[SLOTS.length - 1]].fin };
  let iNote = -1; SLOTS.forEach((s, i) => { if ((meals[s] || []).length) iNote = i; });
  for (const s of SLOTS) for (const it of meals[s] || []) if (typeof it.h === 'number' && isFinite(it.h) && (out.dernier == null || it.h > out.dernier)) out.dernier = it.h;
  const din = SLOTS[SLOTS.length - 1], Td = H[din].fin - 30;                                    // dîner commencé au plus tard une demi-heure avant l'heure conseillée
  let liste = SLOTS.filter((s, i) => i > iNote && pj.slots[s] && !saute[s]), g = H.ecart;
  const chaine = (l, x) => { let t = out.dernier; const c = {}; for (const s of l) { c[s] = t == null ? H[s].h : Math.max(H[s].h, t + x); t = c[s]; } return c; };
  const tient = (l, c) => !l.includes(din) || c[din] <= Td;
  let plan = chaine(liste, g);
  if (out.dernier != null && !tient(liste, plan)) {
    const essai = l => { for (let x = H.ecart; x >= ECART_MIN; x -= 5) { const c = chaine(l, x); if (tient(l, c)) return { g: x, c }; } return null; };
    let r = essai(liste);
    if (!r && liste.includes(COLLATION) && liste.length > 1) { out.hors = COLLATION; liste = liste.filter(s => s !== COLLATION); plan = chaine(liste, g); r = tient(liste, plan) ? { g, c: plan } : essai(liste); }
    if (r) { g = r.g; plan = r.c; } else { g = Math.min(H.ecart, ECART_MIN); plan = chaine(liste, g); for (const s of liste) plan[s] = Math.max(out.dernier, Math.min(plan[s], Td)); }
    out.serre = g < H.ecart; out.ecart = g;
  }
  let premier = true;
  SLOTS.forEach((s, i) => {
    const R = H[s], e = { s, h: R.h, vers: R.h, fin: R.fin, dispo: null, etat: null, din: s === din };
    if ((meals[s] || []).length) e.etat = 'note';
    else if (!pj.slots[s]) e.etat = null;
    else if (saute[s]) e.etat = 'saute';
    else if (i < iNote) e.etat = 'passe';
    else if (s === out.hors) e.etat = 'trop';
    else {
      e.vers = plan[s]; e.decale = e.vers > R.h + 10;
      if (premier && out.dernier != null) e.dispo = e.din ? Math.max(out.dernier, Math.min(out.dernier + g, Td)) : out.dernier + g;
      if (!e.din && e.decale) e.fin = Math.max(R.fin, e.vers + 45);                              // un repas décalé garde trois quarts d'heure pour être à l'heure
      e.etat = e.dispo != null && now < e.dispo ? 'attente' : now > e.fin ? 'retard' : premier || now >= e.vers - 30 ? 'ok' : 'tard';
      if (e.etat === 'attente') e.reste = e.dispo - now;
      if (e.decale) out.decale = true;
      premier = false;
    }
    out.slots[s] = e;
  });
  const de = (...t) => SLOTS.filter(s => t.includes(out.slots[s].etat)), retard = de('retard');
  out.prochain = de('attente', 'ok')[0] || retard[retard.length - 1] || de('tard')[0] || null;
  return out;
}
/* La ligne d'horaire d'un repas prévu : { ton, t }. */
function quandRepas(e, now) {
  if (!e) return null;
  if (e.etat === 'attente') return { ton: 'attente', t: 'Pas avant ' + hTexte(e.dispo) + ' : encore ' + dureeTexte(e.reste) };
  if (e.etat === 'retard') return { ton: 'retard', t: e.din ? 'Heure conseillée dépassée : ' + hTexte(e.fin) : 'En retard depuis ' + hTexte(e.fin) };
  if (e.etat === 'trop') return { ton: 'retard', t: 'Plus le temps avant le dîner : à sauter' };
  if (e.etat === 'ok') return { ton: 'ok', t: (now > e.vers ? 'C’est l’heure' : 'Vers ' + hTexte(e.vers)) + (e.din ? ', à finir avant ' : ', au plus tard ') + hTexte(e.fin) };
  if (e.etat === 'tard') return { ton: 'tard', t: 'Vers ' + hTexte(e.vers) };
  return null;
}
/* Quand la journée est décalée : la suite, en une phrase. noms : { pdj: 'petit-déjeuner', … } */
function planTexte(er, noms) {
  if (!er || (!er.decale && !er.hors)) return '';
  const a = SLOTS.filter(s => ['attente', 'ok', 'tard'].includes((er.slots[s] || {}).etat)).map(s => noms[s] + ' vers ' + hTexte(er.slots[s].vers));
  return (a.length ? 'Journée décalée : ' + (a.length > 1 ? a.slice(0, -1).join(', ') + ' et ' + a[a.length - 1] : a[0]) + '.' : 'Journée décalée.')
    + (er.serre ? ' Repas rapprochés, ' + dureeTexte(er.ecart) + ' d’écart, pour dîner avant ' + hTexte(er.limite) + '.' : '')
    + (er.hors ? ' Plus le temps pour la collation : saute-la, ou prends-la avec un repas.' : '');
}

function resteDuJour(day, pj, cj) {
  const tot = totalJour(day), meals = (day && day.meals) || {}, saute = (day && day.saute) || {};
  let dernier = -1; SLOTS.forEach((s, i) => { if ((meals[s] || []).length) dernier = i; });
  const aVenir = SLOTS.filter((s, i) => i > dernier && pj.slots[s] && !saute[s]);
  const sautes = SLOTS.filter(s => saute[s] && pj.slots[s] && !(meals[s] || []).length);          // sautés : ils ne sont plus à venir, et leurs protéines manquent
  const reste = cj.k - tot.k, prevu = aVenir.reduce((a, s) => a + pj.slots[s].tot.k, 0), protPrevu = aVenir.reduce((a, s) => a + pj.slots[s].tot.p, 0);
  const out = { tot, reste, protReste: Math.max(0, cj.p - tot.p), protManque: sautes.length ? Math.max(0, cj.p - tot.p - protPrevu) : 0, sautes, aVenir, prevu, fin: tot.k + prevu, cas: 'fini', aj: null, gain: 0, depasse: 0, lignes: [] };
  if (!aVenir.length) { out.depasse = Math.max(0, Math.round(-reste)); return out; }
  if (tot.n === 0 && !sautes.length) { out.cas = 'debut'; return out; }
  const ecart = prevu - reste;                                      // positif : les repas prévus dépassent ce qu'il reste
  if (ecart <= 100) { out.cas = ecart < -150 ? 'marge' : 'ok'; return out; }          // à 100 kcal près, la journée est dans la cible
  const lev = [];
  for (const s of aVenir) for (const i of pj.slots[s].ing) if (i.lv) lev.push({ s, i, q: i.q });
  let gagne = 0;
  for (let n = 0; n < 40; n++) {
    const besoin = ecart - gagne; if (besoin <= 40) break;
    let mieux = null;
    for (const l of lev) {
      if (l.q <= 0) continue;
      const plusBas = crans(l.i.f).filter(c => c < l.q - 0.5);
      const q2 = plusBas.length ? plusBas[plusBas.length - 1] : 0, g = F[l.i.f].k * (l.q - q2) / 100, apres = Math.abs(besoin - g);
      if (apres < besoin - 1 && (!mieux || apres < mieux.apres)) mieux = { l, q2, g, apres };
    }
    if (!mieux) break;
    mieux.l.q = mieux.q2; gagne += mieux.g;
  }
  if (gagne >= 60) {                                                  // en dessous, l'allègement ne vaut pas le dérangement
    out.aj = {}; out.gain = gagne;
    for (const l of lev) if (l.q < l.i.q - 0.5) {
      (out.aj[l.s] = out.aj[l.s] || { id: pj.slots[l.s].id, q: {} }).q[l.i.f] = l.q;
      out.lignes.push({ s: l.s, f: l.i.f, avant: l.i.q, apres: l.q });
    }
  }
  out.fin = tot.k + prevu - out.gain;
  out.depasse = Math.max(0, Math.round(out.fin - cj.k));
  out.cas = out.fin - cj.k <= 100 ? 'ajuste' : 'depasse';
  return out;
}
/* Applique au plan du jour les portions adaptées enregistrées (day.aj), si le repas prévu n'a pas changé depuis. */
function appliquerAj(pj, aj) {
  if (!aj) return pj;
  let touche = false;
  for (const s of Object.keys(aj)) {
    const sl = pj.slots[s], a = aj[s]; if (!sl || !a || a.id !== sl.id || !a.q) continue;
    for (const i of sl.ing) if (i.lv && typeof a.q[i.f] === 'number' && a.q[i.f] >= 0 && a.q[i.f] <= i.q) { i.q = a.q[i.f]; touche = true; }
    sl.aj = true; sl.tot = macros(sl.ing);
  }
  if (touche) { pj.tot = { k: 0, p: 0, g: 0, l: 0 }; for (const s of SLOTS) if (pj.slots[s]) for (const x in pj.tot) pj.tot[x] += pj.slots[s].tot[x]; pj.aj = true; }
  return pj;
}

function epley(kg, reps) { return reps > 1 ? kg * (1 + reps / 30) : kg; }
function seancesFaites(workouts) {
  return Object.values(workouts || {}).filter(w => w && w.done).sort((a, b) => a.date < b.date ? -1 : a.date > b.date ? 1 : (a.t0 || 0) - (b.t0 || 0));
}
function resumeSeance(w) {
  let series = 0, reps = 0, vol = 0, exos = 0;
  for (const e of (w && w.ex) || []) {
    const ok = (e.sets || []).filter(s => s.ok !== false && s.reps > 0);
    if (ok.length) exos++;
    for (const s of ok) { series++; reps += s.reps; vol += s.reps * (s.kg || 0); }
  }
  return { series, reps, vol, exos };
}
/* ---------- Planche d'images (avatars de rang) ----------
   Une image qui réunit n dessins sur un fond uni, rangés en grille. On y retrouve le fond, la grille, les séparations (qui ne tombent
   pas toujours au tiers ou à la moitié de l'image : chaque ligne a les siennes) et l'étendue de chaque dessin. Chaque dessin reçoit ensuite
   le même cadre, de proportion 2:3, à la même échelle : centré, posé sur la même ligne de sol.
   px : octets RGBA d'une image de w × h (comme ImageData.data). Les cases sont rendues dans l'ordre de lecture, en pixels de cette image ;
   dx et dy disent où poser le coin de la case dans le cadre commun. Sur un fond qui n'est pas uni (une photo), la grille est régulière et
   chaque case est recadrée au centre. */
const CADRE_AVATAR = 2 / 3;
function lirePlanche(px, w, h, n) {
  n = Math.max(1, n | 0); if (!px || w < 8 * n || h < 8 || px.length < w * h * 4) return null;
  // fond : couleur médiane du pourtour
  const t = Math.max(1, Math.round(Math.min(w, h) / 200)), bord = [[], [], []];
  const prend = (x, y) => { const i = (y * w + x) * 4; bord[0].push(px[i]); bord[1].push(px[i + 1]); bord[2].push(px[i + 2]); };
  for (let y = 0; y < h; y++) { if (y < t || y >= h - t) for (let x = 0; x < w; x++) prend(x, y); else for (let k = 0; k < t; k++) { prend(k, y); prend(w - 1 - k, y); } }
  const fond = bord.map(c => { const s = c.slice().sort((a, b) => a - b); return s[s.length >> 1]; });
  // contenu : tout ce qui s'écarte nettement du fond
  const occ = new Uint8Array(w * h); let horsFond = 0;
  for (let i = 0, j = 0; j < occ.length; i += 4, j++) if (Math.max(Math.abs(px[i] - fond[0]), Math.abs(px[i + 1] - fond[1]), Math.abs(px[i + 2] - fond[2])) > 26) occ[j] = 1;
  for (let k = 0; k < bord[0].length; k++) if (Math.max(Math.abs(bord[0][k] - fond[0]), Math.abs(bord[1][k] - fond[1]), Math.abs(bord[2][k] - fond[2])) > 26) horsFond++;
  const uni = horsFond / bord[0].length < 0.3;
  // grille : celle dont les cases sont les plus proches d'un portrait
  let cols = n, rows = 1, ecart = Infinity;
  for (let c = 1; c <= n; c++) if (n % c === 0) { const r = n / c, e = Math.abs(Math.log((w / c) / (h / r) / 0.68)); if (e < ecart) { ecart = e; cols = c; rows = r; } }
  /* Meilleure séparation près d'une position attendue : le milieu de la plus longue plage la plus vide.
     sale retient la séparation la moins nette : la part de dessin que traverse la pire des coupes. */
  let sale = 0;
  const coupe = (profil, attendu, fen) => {
    const lo = Math.max(1, Math.round(attendu - fen)), hi = Math.min(profil.length - 1, Math.round(attendu + fen)); if (hi <= lo) { sale = 1; return Math.round(attendu); }
    let m = Infinity; for (let i = lo; i < hi; i++) if (profil[i] < m) m = profil[i];
    let mieux = null;
    for (let i = lo; i < hi; i++) if (profil[i] <= m + 0.004) { let j = i; while (j + 1 < hi && profil[j + 1] <= m + 0.004) j++; const c = (i + j) / 2, cand = [-(j - i + 1), Math.abs(c - attendu), c]; if (!mieux || cand[0] < mieux[0] || (cand[0] === mieux[0] && cand[1] < mieux[1])) mieux = cand; i = j; }
    const c = Math.round(mieux[2]); if (profil[c] > sale) sale = profil[c];
    return c;
  };
  const ys = [0];
  if (uni && rows > 1) { const pr = new Float32Array(h); for (let y = 0; y < h; y++) { let s = 0; for (let x = 0; x < w; x++) s += occ[y * w + x]; pr[y] = s / w; } for (let r = 1; r < rows; r++) ys.push(coupe(pr, r * h / rows, 0.18 * h / rows)); }
  else for (let r = 1; r < rows; r++) ys.push(Math.round(r * h / rows));
  ys.push(h);
  const cases = [];
  for (let r = 0; r < rows; r++) {
    const y0 = ys[r], y1 = ys[r + 1], xs = [0];
    if (uni && cols > 1) { const pc = new Float32Array(w); for (let x = 0; x < w; x++) { let s = 0; for (let y = y0; y < y1; y++) s += occ[y * w + x]; pc[x] = s / Math.max(1, y1 - y0); } for (let c = 1; c < cols; c++) xs.push(coupe(pc, c * w / cols, 0.18 * w / cols)); }
    else for (let c = 1; c < cols; c++) xs.push(Math.round(c * w / cols));
    xs.push(w);
    for (let c = 0; c < cols; c++) {
      const x0 = xs[c], x1 = xs[c + 1], k = { x0, y0, x1, y1, bx0: x0, by0: y0, bx1: x1, by1: y1 };
      if (uni) {          // étendue du dessin : lignes et colonnes qui portent au moins deux points de contenu
        let a = -1, b = -1, g = -1, d = -1;
        let tout = 0;
        for (let y = y0; y < y1; y++) { let s = 0; for (let x = x0; x < x1; x++) s += occ[y * w + x]; tout += s; if (s >= 2) { if (a < 0) a = y; b = y; } }
        k.part = tout / Math.max(1, (x1 - x0) * (y1 - y0));          // part de la case qu'occupe son dessin
        for (let x = x0; x < x1; x++) { let s = 0; for (let y = y0; y < y1; y++) s += occ[y * w + x]; if (s >= 2) { if (g < 0) g = x; d = x; } }
        if (a >= 0 && g >= 0) { k.bx0 = g; k.bx1 = d + 1; k.by0 = a; k.by1 = b + 1; }
      }
      cases.push(k);
    }
  }
  let cw, ch;
  if (uni) {
    const BW = Math.max(...cases.map(k => k.bx1 - k.bx0)), BH = Math.max(...cases.map(k => k.by1 - k.by0));
    ch = Math.max(BH, BW / CADRE_AVATAR) * 1.03; cw = ch * CADRE_AVATAR;
    for (const k of cases) { k.dx = cw / 2 - ((k.bx0 + k.bx1) / 2 - k.x0); k.dy = ch - (ch - BH) / 2 - (k.by1 - k.y0); }
  } else {
    const mw = Math.min(...cases.map(k => k.x1 - k.x0)), mh = Math.min(...cases.map(k => k.y1 - k.y0));
    cw = Math.min(mw, mh * CADRE_AVATAR); ch = cw / CADRE_AVATAR;
    for (const k of cases) { k.dx = (cw - (k.x1 - k.x0)) / 2; k.dy = (ch - (k.y1 - k.y0)) / 2; }
  }
  // une vraie planche de n dessins : fond uni, des séparations qui ne traversent presque rien, et un dessin dans chaque case
  const net = uni && n > 1 && sale <= 0.02 && cases.every(k => k.part >= 0.03);
  return { fond, uni, cols, rows, cases, cadre: { w: cw, h: ch }, net };
}

/* ---------- Détourage d'un dessin sur fond uni ----------
   Le personnage reste plein ; le fond disparaît ; ce qui l'entoure (aura, lueurs, ombre au sol) devient translucide et s'éteint en ovale
   avant les bords, pour se fondre dans n'importe quel décor. Une ombre franche du seul personnage est glissée dessous.
   Principe : les contours sombres du dessin forment un réseau d'un seul tenant. Tout ce que ce réseau enferme est le personnage ;
   ce qu'on atteint depuis les bords sans le traverser est l'extérieur. À l'extérieur, chaque point est lu comme un mélange du fond et
   d'une couleur pure, et c'est la part de cette couleur qui donne sa transparence.
   Un contour n'est pas toujours noir : des cheveux blancs ou argentés peuvent être cernés d'un trait fin, coloré, trop pâle pour compter
   comme de l'encre. Les traits fins qui se rattachent au réseau en font donc partie, quelle que soit leur teinte. Sans eux, ces parties
   claires, proches du fond, seraient prises pour de l'extérieur et deviendraient translucides.
   px : octets RGBA d'une image de w × h, déjà posée sur son fond. Rend de nouveaux octets RGBA, ou null si le dessin ne s'y prête pas
   (fond sombre, pas de contours, résultat invraisemblable) : l'appelant garde alors l'image entière. */
function detourer(px, w, h, fond) {
  const N = w * h; if (!px || px.length < N * 4 || w < 24 || h < 24 || !fond) return null;
  if (0.299 * fond[0] + 0.587 * fond[1] + 0.114 * fond[2] < 150) return null;                       // il faut un fond clair, sur lequel les traits ressortent
  const u = h / 683, R = v => Math.max(1, Math.round(v * u));                                       // les rayons suivent la taille de l'image
  const voisins = (a, n, garde) => {                                                                // n passes en croix : garde = 1 étend, 0 rogne
    for (let k = 0; k < n; k++) {
      const b = new Uint8Array(N);
      for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) {
        const g = x > 0 ? a[i - 1] : 0, d = x < w - 1 ? a[i + 1] : 0, t = y > 0 ? a[i - w] : 0, s = y < h - 1 ? a[i + w] : 0;
        b[i] = garde ? (a[i] | g | d | t | s) : (a[i] & g & d & t & s);
      }
      a = b;
    }
    return a;
  };
  const etendre = (a, n) => voisins(a, n, 1), rogner = (a, n) => voisins(a, n, 0);
  /* Remplissage de proche en proche depuis des graines, à travers les points permis (4 voisins). */
  const gagner = (graines, permis) => {
    const vu = new Uint8Array(N), pile = new Int32Array(N); let n = 0;
    for (let i = 0; i < N; i++) if (graines[i] && permis[i]) { vu[i] = 1; pile[n++] = i; }
    while (n) {
      const i = pile[--n], x = i % w;
      if (x > 0 && permis[i - 1] && !vu[i - 1]) { vu[i - 1] = 1; pile[n++] = i - 1; }
      if (x < w - 1 && permis[i + 1] && !vu[i + 1]) { vu[i + 1] = 1; pile[n++] = i + 1; }
      if (i >= w && permis[i - w] && !vu[i - w]) { vu[i - w] = 1; pile[n++] = i - w; }
      if (i < N - w && permis[i + w] && !vu[i + w]) { vu[i + w] = 1; pile[n++] = i + w; }
    }
    return vu;
  };
  const D = new Float32Array(N), sombre = new Uint8Array(N), grise = new Uint8Array(N), lum = new Float32Array(N);
  for (let i = 0, j = 0; j < N; i += 4, j++) {
    const r = px[i], g = px[i + 1], b = px[i + 2], l = 0.299 * r + 0.587 * g + 0.114 * b, qr = r / fond[0], qg = g / fond[1], qb = b / fond[2];
    D[j] = Math.max(Math.abs(r - fond[0]), Math.abs(g - fond[1]), Math.abs(b - fond[2]));
    const neutre = Math.max(qr, qg, qb) - Math.min(qr, qg, qb) < 0.09 && l > 85;                    // le fond simplement assombri : une ombre douce
    grise[j] = l >= 55 && l < 175 && Math.max(r, g, b) - Math.min(r, g, b) <= 60 ? 1 : 0;
    sombre[j] = l < 135 && !neutre ? 1 : 0; lum[j] = l;
  }
  // l'ombre portée au sol est une tache grise, épaisse : ce n'est pas un contour
  const tache = etendre(rogner(grise, R(5)), R(8));
  const encre = new Uint8Array(N); for (let j = 0; j < N; j++) encre[j] = sombre[j] && !(tache[j] && grise[j]) ? 1 : 0;
  // le plus grand réseau de traits (8 voisins, traits épaissis d'un point)
  const gras = etendre(encre, 1), marque = new Int32Array(N), pile = new Int32Array(N); let nb = 0, gros = 0, taille = 0;
  for (let s = 0; s < N; s++) if (gras[s] && !marque[s]) {
    let n = 0, t = 0; nb++; marque[s] = nb; pile[n++] = s;
    while (n) {
      const i = pile[--n], x = i % w; t++;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { if (!dx && !dy) continue; const X = x + dx, k = i + dy * w + dx; if (X < 0 || X >= w || k < 0 || k >= N) continue; if (gras[k] && !marque[k]) { marque[k] = nb; pile[n++] = k; } }
    }
    if (t > taille) { taille = t; gros = nb; }
  }
  if (!gros) return null;
  const trait = new Uint8Array(N); for (let j = 0; j < N; j++) trait[j] = marque[j] === gros && encre[j] ? 1 : 0;
  // traits fins, clairs ou colorés : un point nettement plus sombre que ce qui se trouve de part et d'autre de lui, dans une direction au moins
  const dv = R(3), pas = dv * w, fin = new Uint8Array(N);
  for (let y = dv; y < h - dv; y++) for (let x = dv, j = y * w + dv; x < w - dv; x++, j++) {
    if (trait[j]) continue;
    const l = lum[j] + 40;
    if ((lum[j - dv] >= l && lum[j + dv] >= l) || (lum[j - pas] >= l && lum[j + pas] >= l) || (lum[j - pas - dv] >= l && lum[j + pas + dv] >= l) || (lum[j - pas + dv] >= l && lum[j + pas - dv] >= l)) fin[j] = 1;
  }
  // seuls comptent ceux qu'on rejoint depuis le réseau en suivant des traits fins : les filets d'une aura, plus loin, restent dehors
  const rattache = gagner(etendre(trait, 1), etendre(fin, 1));
  for (let j = 0; j < N; j++) if (rattache[j] && fin[j]) trait[j] = 1;
  const mur = etendre(trait, R(2)), libre = new Uint8Array(N), bords = new Uint8Array(N);          // murs épaissis : les petites brèches des contours sont fermées
  for (let j = 0; j < N; j++) libre[j] = mur[j] ? 0 : 1;
  for (let x = 0; x < w; x++) { bords[x] = 1; bords[N - w + x] = 1; }
  for (let y = 0; y < h; y++) { bords[y * w] = 1; bords[y * w + w - 1] = 1; }
  let dehors = etendre(gagner(bords, libre), R(2));                                                 // on regagne la marge prise par l'épaississement
  const dedans = new Uint8Array(N); let nDedans = 0;
  for (let j = 0; j < N; j++) { if (trait[j]) dehors[j] = 0; dedans[j] = dehors[j] ? 0 : 1; nDedans += dedans[j]; }
  if (nDedans < N * 0.03 || nDedans > N * 0.8) return null;
  // poches : du fond enfermé (entre les jambes, entre un bras et le corps), avec la lueur qui le teinte
  const pur = new Uint8Array(N), proche = new Uint8Array(N);
  for (let j = 0; j < N; j++) { pur[j] = dedans[j] && D[j] <= 10 ? 1 : 0; proche[j] = dedans[j] && D[j] <= 34 ? 1 : 0; }
  const poche = gagner(etendre(rogner(pur, 1), 1), proche);
  const plein = new Uint8Array(N), vide = new Uint8Array(N);
  for (let j = 0; j < N; j++) { plein[j] = dedans[j] && !poche[j] ? 1 : 0; vide[j] = plein[j] ? 0 : 1; }
  const frange = etendre(vide, 1);                                                                  // le bord extérieur du contour prend sa vraie part de fond : pas de liseré clair
  for (let j = 0; j < N; j++) if (frange[j]) plein[j] = 0;
  // ombre franche du personnage, décalée vers le bas à droite, à peine adoucie
  const ox = R(9), oy = R(10), ombre = new Float32Array(N);
  for (let y = oy; y < h; y++) for (let x = ox; x < w; x++) if (plein[(y - oy) * w + x - ox]) ombre[y * w + x] = 1;
  const flou = new Float32Array(N);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i++) { let s = 0, c = 0; for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X >= 0 && X < w && Y >= 0 && Y < h) { s += ombre[Y * w + X]; c++; } } flou[i] = s / c; }
  const out = new Uint8ClampedArray(N * 4), ENCRE = [14, 16, 36];
  for (let y = 0, j = 0; y < h; y++) for (let x = 0; x < w; x++, j++) {
    const i = j * 4;
    if (plein[j]) { out[i] = px[i]; out[i + 1] = px[i + 1]; out[i + 2] = px[i + 2]; out[i + 3] = 255; continue; }
    let part = 0; const c = [0, 0, 0];
    // part de couleur du point ; les tout petits écarts au fond (grain, compression) comptent pour rien
    for (let k = 0; k < 3; k++) { const e0 = px[i + k] - fond[k], e = e0 > 5 ? e0 - 5 : e0 < -5 ? e0 + 5 : 0, p = e > 0 ? e / Math.max(250 - fond[k], 1) : -e / Math.max(fond[k] - 5, 1); if (p > part) part = p; }
    const doux = Math.min(1, part / 0.72);                                                          // les couleurs franches restent pleines ; seules les lueurs et les ombres sont translucides
    for (let k = 0; k < 3; k++) c[k] = Math.min(255, Math.max(0, fond[k] + (px[i + k] - fond[k]) / Math.max(doux, 1e-4)));
    const rx = (x - (w - 1) / 2) / (w / 2), ry = (y - (h - 1) / 2) / (h / 2), t = Math.min(1, Math.max(0, (1 - Math.sqrt(rx * rx + ry * ry)) / 0.24));
    const a = doux * t * t * (3 - 2 * t), o = flou[j] * 0.5, tout = a + o * (1 - a);                // l'aura passe devant l'ombre
    if (tout <= 0.002) { out[i + 3] = 0; continue; }
    for (let k = 0; k < 3; k++) out[i + k] = (c[k] * a + ENCRE[k] * o * (1 - a)) / tout;
    out[i + 3] = Math.round(tout * 255);
  }
  return out;
}
/* ---------- Teinte d'un avatar détouré, accord avec les couleurs des rangs ----------
   La teinte de ce qui entoure le personnage (aura, lueurs) : un angle de 0 à 360, ou null s'il n'y a rien de net.
   On ne lit que les points translucides, clairs et colorés : ni le personnage (plein), ni les ombres (sombres), ni le blanc.
   px : octets RGBA rendus par detourer. */
function teinteAvatar(px, w, h) {
  const N = w * h; if (!px || px.length < N * 4) return null;
  let sx = 0, sy = 0, poids = 0, n = 0;
  for (let i = 0; i < N * 4; i += 4) {
    const a = px[i + 3]; if (a < 30 || a > 235) continue;
    const r = px[i], g = px[i + 1], b = px[i + 2], mx = Math.max(r, g, b), e = mx - Math.min(r, g, b);
    if (mx < 110 || e < mx * 0.28) continue;
    const t = (mx === r ? (g - b) / e : mx === g ? (b - r) / e + 2 : (r - g) / e + 4) * Math.PI / 3, p = (a / 255) * e / mx;
    sx += Math.cos(t) * p; sy += Math.sin(t) * p; poids += p; n++;
  }
  if (n < N * 0.015 || Math.hypot(sx, sy) < poids * 0.5) return null;          // trop peu de lueur, ou des teintes qui se contredisent
  return Math.round(Math.atan2(sy, sx) * 180 / Math.PI + 360) % 360;
}
/* Teinte de la couleur de chaque rang, de E à S, telle que la feuille de style la donne (le gris du rang E n'en a pas). */
const TEINTES_RANG = [null, 21, 168, 217, 351, 49];
const ecartTeinte = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; };
/* Deux avatars voisins portent chacun la couleur du rang de l'autre (un rouge au rang bleu, un bleu au rang rouge) : mieux vaut les échanger.
   Rend les paires [i, i + 1] à échanger ; un avatar ne bouge qu'une fois, et seulement si l'accord est net des deux côtés. */
function accordRangs(teintes, rangs) {
  rangs = rangs || TEINTES_RANG; const out = [];
  for (let i = 0; i + 1 < rangs.length; i++) {
    const a = teintes ? teintes[i] : null, b = teintes ? teintes[i + 1] : null, ra = rangs[i], rb = rangs[i + 1];
    if (a == null || b == null || ra == null || rb == null) continue;
    if (ecartTeinte(a, rb) <= 40 && ecartTeinte(b, ra) <= 40 && ecartTeinte(a, ra) >= 80 && ecartTeinte(b, rb) >= 80) { out.push([i, i + 1]); i++; }
  }
  return out;
}
/* Sans détourage possible : l'image entière, fondue en ovale vers ses bords (jamais de rectangle posé sur le décor). */
function fondreBords(px, w, h) {
  const out = new Uint8ClampedArray(px.length);
  for (let y = 0, i = 0; y < h; y++) for (let x = 0; x < w; x++, i += 4) {
    const rx = (x - (w - 1) / 2) / (w / 2), ry = (y - (h - 1) / 2) / (h / 2), t = Math.min(1, Math.max(0, (1 - Math.sqrt(rx * rx + ry * ry)) / 0.3));
    out[i] = px[i]; out[i + 1] = px[i + 1]; out[i + 2] = px[i + 2]; out[i + 3] = Math.round(px[i + 3] * t * t * (3 - 2 * t));
  }
  return out;
}

/* ---------- Le mot du jour de l'avatar ----------
   Une phrase d'encouragement par jour, la même du matin au soir. Elle suit le jour (séance ou repos) et, de temps en temps, un fait du
   moment : un rang tout proche, une série en cours. Jamais de reproche, jamais d'appel à manger moins : la régularité d'abord. */
const MOTS = {
  jour: [
    'Pas besoin d’être parfait. Juste d’être là aujourd’hui.',
    'Un repas noté, un verre d’eau : c’est comme ça qu’on monte de rang.',
    'Chaque jour noté compte, même les jours moyens.',
    'On avance pas à pas, et on ne s’arrête pas.',
    'Le plus dur, c’est de commencer. Tu as déjà ouvert l’appli.',
    'La régularité bat la motivation. Aujourd’hui encore.',
    'Un écart, ça se note et on continue. Rien n’est perdu.',
    'Petit effort, tous les jours : c’est ça, la vraie force.',
    'Tu n’es pas en retard. Tu es en route.',
    'Bois un verre d’eau, et on y va.',
    'Aujourd’hui, on fait simple et on le fait bien.',
    'La constance, c’est ta force cachée.',
    'Même une petite journée fait avancer le compteur.',
    'Un jour après l’autre. Celui-ci est à toi.',
    'Tu construis une habitude, pas un exploit.',
    'Mange à ta faim, note ce que tu manges, et laisse le temps faire.',
    'Fier de toi : tu es encore là.',
    'On ne lâche rien, et on ne se punit jamais.',
    'Le rang suivant se gagne aujourd’hui, pas demain.',
    'Dors bien ce soir : récupérer fait partie du plan.',
    'Ta meilleure série, c’est celle que tu continues.',
    'Un repas, un verre, une séance : dans l’ordre, sans se presser.',
    'Tu as déjà traversé plus dur que cette journée.',
    'Chaque pesée est une information, jamais une note.',
    'Ce n’est pas une course. C’est ton rythme.',
    'Le progrès se voit sur des semaines. Fais ta part d’aujourd’hui.',
    'Dans trois mois, tu te diras merci pour aujourd’hui.',
    'Reste dans ta cible sans te priver : c’est tout le plan.',
  ],
  seance: [
    'Jour de séance : on y va, même pour une séance courte.',
    'Aujourd’hui, on soulève. Ce soir, tu seras content de l’avoir fait.',
    'Séance au programme : une série après l’autre.',
    'Pas besoin de battre un record. Il suffit d’y aller.',
    'Échauffe-toi bien, et donne ce que tu as aujourd’hui.',
    'La salle t’attend. Moi aussi.',
  ],
  repos: [
    'Jour de repos : c’est là que le muscle se construit.',
    'Aujourd’hui, on récupère. Ça fait partie de l’entraînement.',
    'Repos mérité. Garde juste tes repas et ton eau.',
    'Pas de séance aujourd’hui : marche un peu, bois, dors.',
  ],
};
function motDuJour(d, c) {
  c = c || {}; const q = String(d || '').split('-').map(Number), n = Math.round(Date.UTC(q[0] || 2026, (q[1] || 1) - 1, q[2] || 1) / 86400000) - 20454;          // jours depuis le 1er janvier 2026
  const tour = (t, k) => t[((Math.floor(k) % t.length) + t.length) % t.length], seance = !!c.type && c.type !== 'repos', faits = [];
  if (c.manque > 0 && c.manque <= 40 && c.suivant) faits.push('Plus que ' + c.manque + ' XP avant le rang ' + c.suivant + '. On y est presque.');
  if (c.eau >= 3) faits.push(c.eau + ' jours d’eau de suite. On garde la série.');
  if (c.sport >= 2) faits.push(c.sport + ' semaines de sport de suite : continue comme ça.');
  let m;
  if (faits.length && n % 3 === 0) m = tour(faits, n / 3);
  else if (seance && n % 2 === 0) m = tour(MOTS.seance, n / 2);
  else if (!seance && n % 5 === 0) m = tour(MOTS.repos, n / 5);
  else m = tour(MOTS.jour, n);
  return c.prenom && ((n % 4) + 4) % 4 === 1 ? c.prenom + ', ' + m.charAt(0).toLowerCase() + m.slice(1) : m;
}

/* Ce qui attend après un repos : la prochaine série à valider, d'abord dans l'exercice qu'on vient de travailler, sinon dans les suivants
   (puis ceux d'avant, s'il en reste). null quand toutes les séries sont validées. */
function suiteSeance(w, ei) {
  const ex = (w && w.ex) || [], n = ex.length, de = Math.min(Math.max(0, ei | 0), Math.max(0, n - 1));
  for (let k = 0; k < n; k++) {
    const i = (de + k) % n, sets = (ex[i] && ex[i].sets) || [], si = sets.findIndex(s => !s.ok);
    if (si >= 0) return { ei: i, si, n: ex[i].n || '', total: sets.length, reps: sets[si].reps || 0, kg: sets[si].kg || 0, autre: k > 0 };
  }
  return null;
}
/* Rang de régularité, de E à S, en XP. Chaque jour rapporte jusqu'à 10 XP : 5 quand la cible d'eau est atteinte, 3 quand au moins deux repas sont notés,
   2 quand les protéines atteignent 85 % de leur cible. Chaque semaine ajoute 38 XP pour les séances prévues et 20 pour une pesée : 128 au plus.
   Les XP ne récompensent ni la vitesse de perte ni le fait de manger moins : un écart noté compte comme un repas noté, et noter plus ne fait jamais perdre d'XP
   (c'est pourquoi rester sous une cible de calories ne rapporte rien).
   Les semaines récentes sont recalculées d'après les données chargées, les plus anciennes viennent du registre (S.rang).
   Registre d'une semaine : [jours notés, séances, pesée, séances prévues, jours d'eau, jours de protéines].
   Changer le barème ne fait perdre d'XP à personne : tant que le registre ne porte pas le numéro du barème en cours (S.rang.r), le total vaut le plus haut
   des deux barèmes ; l'écart est ensuite figé une fois pour toutes dans S.rang.b (XP acquis), et tout ce qui suit se compte au nouveau barème. */
const RANGS = [['E', 0], ['D', 150], ['C', 400], ['B', 800], ['A', 1300], ['S', 1900]];
const XP = { repas: 3, eau: 5, prot: 2, seances: 38, pesee: 20 }, XP_JOUR = XP.repas + XP.eau + XP.prot, XP_SEMAINE = 7 * XP_JOUR + XP.seances + XP.pesee, PART_PROT = 0.85;
const REGLES_XP = 2, XP_AVANT = { repas: 6, eau: 2, prot: 2, seances: 38, pesee: 20 };          // barème 1, jusqu'au 2 janvier 2027 : les repas valaient 6, l'eau 2
function repasNotes(day) { if (!day || !day.meals) return 0; let n = 0; for (const s of Object.keys(day.meals)) if ((day.meals[s] || []).length) n++; return n; }
function jourNote(day) { return repasNotes(day) >= 2; }
function typeDuJour(S, d) { const j = (S.days || {})[d]; return (j && j.type) || ((S.profile || {}).jours || {})[jourKey(d)] || 'repos'; }
/* Les trois missions d'un jour : repas notés, eau, protéines. La cible d'un jour passé est celle notée ce jour-là (ec, pc), sinon celle de son type de journée. */
function missionsJour(S, d, today, T) {
  const day = (S.days || {})[d], cj = T ? cibleJour(T, typeDuJour(S, d)) : null, repas = repasNotes(day), prot = totalJour(day).p, bu = (day && day.eau) || 0;
  const ce = cj ? (d === today ? cj.eau : (day && day.ec) || cj.eau) : 0, cp = cj ? (d === today ? cj.p : (day && day.pc) || cj.p) : 0, seuil = Math.ceil(cp * PART_PROT);
  const r = { repas, repasOk: repas >= 2, eau: bu, eauCible: ce, eauOk: ce > 0 && bu > 0 && bu >= ce, prot, protCible: cp, protSeuil: seuil, protOk: seuil > 0 && prot > 0 && prot >= seuil };
  r.xp = (r.repasOk ? XP.repas : 0) + (r.eauOk ? XP.eau : 0) + (r.protOk ? XP.prot : 0);
  return r;
}
function ptsSemaine(e, X) { X = X || XP; const n = Math.max(1, e[3] || 2); return Math.round(Math.min(7, e[0] || 0) * X.repas + X.seances * Math.min(e[1] || 0, n) / n + (e[2] ? X.pesee : 0) + Math.min(7, e[4] || 0) * X.eau + Math.min(7, e[5] || 0) * X.prot); }
function semaineRang(lundi, S, prevues, T, today) {
  const fin = addDays(lundi, 6), m = (S.body && S.body.m) || {}, b = (S.body && S.body.b) || {};
  let j = 0, e = 0, pr = 0;
  for (let i = 0; i < 7; i++) { const d = addDays(lundi, i); if (!(S.days || {})[d]) continue; const mi = missionsJour(S, d, today, T); if (mi.repasOk) j++; if (mi.eauOk) e++; if (mi.protOk) pr++; }
  const s = Math.min(prevues, seancesFaites(S.workouts).filter(w => w.date >= lundi && w.date <= fin).length);
  const p = Object.keys(m).some(d => d >= lundi && d <= fin && m[d] && m[d].p != null) || Object.keys(b).some(d => d >= lundi && d <= fin) ? 1 : 0;
  return [j, s, p, prevues, e, pr];
}
function rangEtat(S, today) {
  const p = S.profile || {}, prevues = Math.max(1, Object.values(p.jours || {}).filter(t => t && t !== 'repos').length || 2), T = computeTargets(p, S.body, today);
  const w = {}, vieux = (S.rang && S.rang.w) || {};
  for (const k of Object.keys(vieux)) if (/^\d{4}-\d{2}-\d{2}$/.test(k) && Array.isArray(vieux[k])) w[k] = vieux[k].slice(0, 6).map(x => +x || 0);
  const cette = mondayOf(today), limite = addDays(cette, -56);          // neuf semaines : toujours couvertes par les données chargées
  for (let l = cette; l >= limite; l = addDays(l, -7)) {
    const e = semaineRang(l, S, l === cette ? prevues : ((w[l] && w[l][3]) || prevues), T, today);
    if (l !== cette && w[l]) { e[4] = Math.max(e[4], w[l][4] || 0); e[5] = Math.max(e[5], w[l][5] || 0); }      // eau et protéines d'une semaine passée : acquis, même si les cibles changent ensuite
    if (e[0] || e[1] || e[2] || e[4] || e[5]) w[l] = e; else delete w[l];
  }
  let total = 0, avant = 0; for (const k of Object.keys(w)) { total += ptsSemaine(w[k]); avant += ptsSemaine(w[k], XP_AVANT); }
  const aJour = !!S.rang && S.rang.r === REGLES_XP, acquis = aJour ? Math.max(0, Math.round(+S.rang.b || 0)) : Math.max(0, avant - total);
  total += acquis;
  let idx = 0; RANGS.forEach((r, i) => { if (total >= r[1]) idx = i; });
  const suiv = RANGS[idx + 1] || null, base = RANGS[idx][1], e = w[cette] || [0, 0, 0, prevues, 0, 0], jours = [];
  for (let i = 0; i < 7; i++) { const d = addDays(cette, i); jours.push({ d, xp: d > today ? null : missionsJour(S, d, today, T).xp }); }
  return {
    w, total, acquis, aJour, idx, lettre: RANGS[idx][0], base, suivant: suiv ? { lettre: suiv[0], seuil: suiv[1], manque: suiv[1] - total } : null,
    pct: suiv ? clamp((total - base) / (suiv[1] - base) * 100, 0, 100) : 100, etoiles: suiv ? 0 : Math.floor((total - base) / 500),
    semaine: { j: e[0], s: e[1], p: e[2], n: prevues, e: e[4] || 0, pr: e[5] || 0, pts: ptsSemaine([e[0], e[1], e[2], prevues, e[4], e[5]]), max: XP_SEMAINE, jours },
    jour: Object.assign(missionsJour(S, today, today, T), { max: XP_JOUR, actif: !!T }),
  };
}

/* Meilleure série d'un exercice : force estimée (formule d'Epley), ou répétitions si la charge est nulle. */
function forceExo(e) {
  let best = 0, top = null, vol = 0;
  for (const s of (e && e.sets) || []) {
    if (s.ok === false || !(s.reps > 0)) continue;
    const v = s.kg > 0 ? epley(s.kg, s.reps) : s.reps / 1000;
    vol += (s.kg || 0) * s.reps;
    if (v > best) { best = v; top = s; }
  }
  return top ? { v: best, kg: top.kg || 0, reps: top.reps, vol } : null;
}
function histoExo(workouts, nom) {
  const key = norm(nom), out = [];
  for (const w of seancesFaites(workouts)) for (const e of w.ex || []) if (norm(e.n) === key) { const f = forceExo(e); if (f) out.push(Object.assign({ d: w.date }, f)); }
  return out;
}
function dernierExo(workouts, nom, type) {
  const key = norm(nom), done = seancesFaites(workouts);
  for (let i = done.length - 1; i >= 0; i--) { if (type && done[i].type !== type) continue; const e = (done[i].ex || []).find(x => norm(x.n) === key); if (e) return { e, d: done[i].date }; }
  for (let i = done.length - 1; i >= 0; i--) { const e = (done[i].ex || []).find(x => norm(x.n) === key); if (e) return { e, d: done[i].date }; }
  return null;
}
/* Compare les deux dernières séances de chaque type, exercice par exercice. */
function tendancePerf(workouts) {
  const done = seancesFaites(workouts); let up = 0, down = 0, n = 0;
  for (const type of ['push', 'pull']) {
    const s = done.filter(w => w.type === type); if (s.length < 2) continue;
    const a = s[s.length - 2], b = s[s.length - 1];
    for (const e of b.ex || []) {
      const pa = (a.ex || []).find(x => norm(x.n) === norm(e.n)); if (!pa) continue;
      const fa = forceExo(pa), fb = forceExo(e); if (!fa || !fb) continue;
      n++; if (fb.v > fa.v * 1.01) up++; else if (fb.v < fa.v * 0.98) down++;
    }
  }
  return { up, down, n };
}

/* =====================================================================
   8. Coach : lecture de la progression et ajustements prudents
   ===================================================================== */
function peutBaisser(profile, T, today) {
  if (!T || T.def <= 0) return false;
  if (T.moyenne - 100 < T.plancher) return false;
  if ((profile.adj || 0) - 100 < -300) return false;
  const bas = (profile.adjLog || []).filter(a => a.delta < 0).map(a => a.d).sort().pop();
  return !bas || dayNum(today) - dayNum(bas) >= 14;
}
/* Une hausse à la fois : on laisse 7 jours à un ajustement avant d'en proposer un autre. */
function derniereHausse(profile) { return (profile.adjLog || []).filter(a => a.delta > 0).map(a => a.d).sort().pop() || null; }
function peutMonter(profile, today) {
  if ((profile.adj || 0) + 100 > 400) return false;
  const h = derniereHausse(profile);
  return !h || dayNum(today) - dayNum(h) >= 7;
}

function analyse(S, today) {
  const profile = S.profile || {}, T = computeTargets(profile, S.body, today);
  if (!T) return { T: null, cartes: [], titre: 'Profil incomplet', ton: 'info' };
  const tr = tendance(serie(S.body, 'p'), today, 21);
  const st = statsJournal(S.days || {}, today, 7);
  const perf = tendancePerf(S.workouts);
  const bl = bilans(S.body);
  const cartes = [];
  const monter = (delta, pourquoi) => peutMonter(profile, today) ? { type: 'adj', delta, label: 'Ajouter ' + delta + ' kcal par jour', pourquoi } : null;
  const perte = T.def > 0;

  if (T.bas) cartes.push({ id: 'imc', ton: 'warn', titre: 'Pas de déficit avec cet IMC', texte: 'Ton IMC est sous 20 : les cibles sont au maintien. Pour perdre du poids à partir de là, vois un médecin ou un diététicien.' });
  if (T.enPause) cartes.push({ id: 'pause', ton: 'info', titre: 'Semaine de maintenance en cours', texte: 'Jusqu’au ' + dateOf(profile.pause).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ', tu manges à ton niveau de maintien (' + nf(T.moyenne) + ' kcal en moyenne). Le déficit reprend ensuite tout seul.' });

  if (!tr) {
    const n = serie(S.body, 'p').length;
    cartes.push({ id: 'pesees', ton: 'info', titre: 'Pas encore assez de pesées', texte: 'Il me faut 4 pesées étalées sur au moins 10 jours pour lire une tendance fiable' + (n ? ' (' + n + ' pour l’instant)' : '') + '. Pèse-toi 2 à 3 fois par semaine, le matin à jeun.' });
  } else if (perte) {
    const kg = -tr.semaine, pct = tr.pct;
    if (pct > 1) cartes.push({ id: 'rapide', ton: 'warn', titre: 'Perte trop rapide', texte: 'Tu perds environ ' + nf(kg, 1) + ' kg par semaine, soit ' + nf(pct, 1) + ' % de ton poids. Au-delà de 1 % par semaine, le risque de perdre du muscle augmente.', action: monter(150, 'perte trop rapide') });
    else if (pct >= 0.25) cartes.push({ id: 'ok', ton: 'ok', titre: 'Rythme dans la cible', texte: 'Environ ' + nf(kg, 1) + ' kg par semaine sur les ' + tr.jours + ' derniers jours. On ne change rien.' });
    else {
      const sens = pct <= -0.15 ? 'Ton poids remonte légèrement' : 'Ton poids est stable';
      if (st.n < 4) cartes.push({ id: 'journal', ton: 'info', titre: sens + ', journal incomplet', texte: 'Avant de toucher aux calories, note tes repas au moins 5 jours cette semaine : je saurai si l’écart vient de l’assiette ou de la cible.' });
      else if (st.k > T.moyenne * 1.08) cartes.push({ id: 'audessus', ton: 'info', titre: sens + ' : apports au-dessus de la cible', texte: 'Moyenne de ' + nf(r10(st.k)) + ' kcal pour une cible de ' + nf(T.moyenne) + '. Reviens d’abord à la cible, sans la baisser.' });
      else if (peutBaisser(profile, T, today)) cartes.push({ id: 'plateau', ton: 'info', titre: sens + ' depuis ' + tr.jours + ' jours', texte: 'Tu suis bien la cible et la balance ne bouge plus. Deux options : retirer 100 kcal par jour (un cran de féculents en moins, les menus s’adaptent), ou ajouter 2 000 à 3 000 pas par jour sans rien changer à l’assiette.', action: { type: 'adj', delta: -100, label: 'Retirer 100 kcal par jour', pourquoi: 'poids stable' } });
      else cartes.push({ id: 'plancher', ton: 'info', titre: sens + ', sans marge pour baisser', texte: T.auPlancher ? 'Ta cible est déjà au plancher (' + nf(T.plancher) + ' kcal). Je ne descends pas plus bas : ajoute plutôt 2 000 à 3 000 pas par jour.' : 'Le dernier ajustement à la baisse date de moins de 14 jours. Laisse-lui le temps d’agir, et ajoute un peu de marche si tu veux accélérer.' });
    }
  }

  if (T.plan && T.plan.limite) cartes.push({ id: 'date', ton: 'warn', titre: 'Date trop proche pour un rythme sûr', texte: 'Atteindre ' + nf(T.plan.cible, 1) + ' kg le ' + dateOf(T.plan.fin).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ' demanderait ' + nf(T.plan.parSemaine, 1) + ' kg par semaine. Je plafonne à ' + nf(T.parSemaine, 1) + ' kg pour protéger ton muscle' + (T.plan.arrivee ? ' : arrivée vers le ' + dateOf(T.plan.arrivee).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' }) + '.' : '.') });
  if (T.plan && T.plan.passe) cartes.push({ id: 'datepassee', ton: 'info', titre: 'Date d’objectif passée', texte: 'Tu es à ' + nf(T.poids - T.plan.cible, 1) + ' kg de ton objectif. Choisis une nouvelle date dans tes objectifs : en attendant, le rythme progressif s’applique.' });
  if (T.plan && T.plan.atteint) cartes.push({ id: 'atteint', ton: 'ok', titre: 'Objectif de poids atteint', texte: 'Tes cibles sont passées au maintien. Fixe un nouvel objectif quand tu veux, ou reste à ce niveau quelques semaines pour le stabiliser.' });
  if (T.plan && perte && !T.plan.limite && !T.plan.passe && tr && dayNum(today) - dayNum(T.plan.de.d) >= 14) {
    const li = lissage(serie(S.body, 'p')), cur = li[li.length - 1], ecartPlan = cur.v - poidsPlan(T.plan, cur.d);
    if (ecartPlan > 1) cartes.push({ id: 'retard', ton: 'info', titre: 'Un peu au-dessus de la ligne du plan', texte: 'Ta moyenne est ' + nf(ecartPlan, 1) + ' kg au-dessus du poids prévu à cette date. Rien à rattraper d’un coup : la régularité des prochaines semaines compte plus qu’un jour parfait.' });
    else if (ecartPlan < -1) cartes.push({ id: 'avance', ton: 'ok', titre: 'En avance sur ton plan', texte: 'Ta moyenne est ' + nf(-ecartPlan, 1) + ' kg sous le poids prévu à cette date. Pas besoin d’aller plus vite : garde tes apports.' });
  }

  if (st.n >= 3 && st.p < T.prot * 0.85) cartes.push({ id: 'prot', ton: 'warn', titre: 'Protéines trop basses', texte: 'Moyenne de ' + nf(Math.round(st.p)) + ' g pour une cible de ' + nf(T.prot) + ' g. C’est le levier principal pour garder ton muscle : ajoute une collation protéinée (skyr ou whey).' });
  if (st.faim != null && st.faim >= 4) cartes.push({ id: 'faim', ton: 'info', titre: 'Faim élevée ces derniers jours', texte: 'Ajoute des légumes à volonté aux deux repas, garde la collation et bois un grand verre d’eau avant de manger.' + (tr && tr.pct >= 0.6 ? ' Comme la perte est déjà rapide, tu peux aussi remonter un peu.' : ''), action: tr && tr.pct >= 0.6 ? monter(100, 'faim élevée') : null });
  if ((st.ener != null && st.ener <= 2) || (st.recup != null && st.recup <= 2)) cartes.push({ id: 'recup', ton: 'warn', titre: 'Énergie ou récupération en baisse', texte: 'Signe classique d’un déficit trop marqué ou d’un sommeil trop court. Vise 7 heures de sommeil et remonte légèrement les apports.', action: perte ? monter(100, 'récupération en baisse') : null });
  if (perf.n >= 3 && perf.down >= 2 && perf.down > perf.up) cartes.push({ id: 'perfbas', ton: 'warn', titre: 'Charges en baisse sur ' + perf.down + ' exercices', texte: 'Une séance moins bonne arrive. Si cela se répète, le déficit pèse sur ta force.', action: perte && tr && tr.pct > 0.7 ? monter(150, 'performances en baisse') : null });
  else if (perf.n >= 3 && perf.up >= 2 && perf.up > perf.down) cartes.push({ id: 'perfhaut', ton: 'ok', titre: 'Performances en hausse', texte: 'Progression sur ' + perf.up + ' exercices par rapport à la séance précédente. Ton muscle est bien nourri.' });
  if (st.eau != null && st.eau < T.eau * 0.6) cartes.push({ id: 'eau', ton: 'info', titre: 'Hydratation basse', texte: 'Moyenne de ' + nf(st.eau / 1000, 1) + ' L par jour pour un objectif de ' + nf(T.eau / 1000, 1) + ' L. Garde une gourde à portée de main, surtout avec la créatine.' });

  if (bl.length >= 2) {
    const a = bl[bl.length - 2], b = bl[bl.length - 1], M = Object.assign({}, MARGES, profile.marges || {}), fb = fiabiliteBilans(a, b, profile.marges);
    if (fb.rapide) cartes.push({ id: 'bilanrapide', ton: 'info', titre: 'Bilans trop rapprochés pour juger le muscle', texte: sgn(fb.d, 1) + ' kg de muscle en ' + fb.jours + ' jour' + (fb.jours > 1 ? 's' : '') + ' : le corps ne change pas si vite. L’écart vient surtout de la mesure, qui suit l’eau du corps (hydratation, repas, séance, heure). Ne change rien à ton plan, et refais un bilan dans trois à quatre semaines, dans les mêmes conditions.' });
    else if (a.mm != null && b.mm != null && b.mm - a.mm < -M.mm) cartes.push({ id: 'muscle', ton: 'warn', titre: 'Masse musculaire en baisse au-delà de la marge', texte: nf(b.mm - a.mm, 1) + ' kg entre les deux derniers bilans, pour une marge de ±' + nf(M.mm, 1) + ' kg. Vérifie tes protéines et ralentis un peu la perte.', action: perte ? monter(150, 'masse musculaire en baisse') : null });
    if (!fb.rapide && a.mg != null && b.mg != null && b.mg - a.mg < -M.mg) cartes.push({ id: 'graisse', ton: 'ok', titre: 'Graisse en baisse nette', texte: nf(b.mg - a.mg, 1) + ' kg de masse grasse entre les deux derniers bilans : au-delà de la marge d’erreur, la perte est réelle.' });
  }
  if (perte && profile.depart && dayNum(today) - dayNum(profile.depart) >= 84 && !(profile.pauses || []).some(d => dayNum(today) - dayNum(d) < 84)) {
    cartes.push({ id: 'longue', ton: 'info', titre: '12 semaines de déficit', texte: 'Une semaine au niveau de maintien aide à tenir sur la durée, sans effacer les progrès.', action: { type: 'pause', jours: 7, label: 'Lancer une semaine de maintenance' } });
  }
  if (!cartes.length) cartes.push({ id: 'rien', ton: 'ok', titre: 'Tout est dans la cible', texte: 'Continue comme ça.' });
  const ordre = { warn: 0, info: 1, ok: 2 };
  cartes.sort((x, y) => ordre[x.ton] - ordre[y.ton]);
  /* Un seul ajustement proposé à la fois, et un rappel si une hausse vient d'être faite. */
  let vu = false;
  for (const c of cartes) if (c.action && c.action.type === 'adj') { if (vu) c.action = null; else vu = true; }
  const h = derniereHausse(profile);
  if (h && dayNum(today) - dayNum(h) < 7) { const c = cartes.find(x => ['rapide', 'recup', 'perfbas', 'muscle'].includes(x.id)); if (c) c.texte += ' Tu as déjà remonté tes apports le ' + dateOf(h).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long' }) + ' : laisse une semaine à ce changement avant de juger.'; }
  return { T, tr, st, perf, cartes, titre: cartes[0].titre, ton: cartes[0].ton };
}

/* Applique un ajustement du coach en respectant les garde-fous. */
function appliquerAdj(profile, delta, today, pourquoi) {
  const p = profile;
  p.adj = clamp((p.adj || 0) + delta, -300, 400);
  p.adjLog = (p.adjLog || []).concat([{ d: today, delta, why: pourquoi || '' }]).slice(-30);
  return p;
}

/* =====================================================================
   9. Exercices proposés à la saisie
   ===================================================================== */
const EXERCICES = ['Machine papillon', 'Presse pour les pectoraux', 'Développé couché', 'Développé couché avec haltères sur banc incliné', 'Écarté à la poulie',
  'Élévation latérale avec haltères', 'Seated shoulder press', 'Développé militaire', 'Machine à dips', 'Triceps barre de traction avec poulie',
  'Extensions des triceps avec poulie', 'Barre au front', 'Pompes', 'Cable Lat Pulldown', 'Tractions assistées', 'Seated cable row', 'Seated row wide grip',
  'Rowing haltère', 'Tirage buste penché', 'Face Pull - Cable - Rope', 'Oiseau à la machine', 'Bayesian Curls', 'Seated bicep curl', 'Curl marteau',
  'Curl à la barre', 'Shrugs', 'Extension lombaires', 'Presse à abdos', 'Gainage', 'Presse à cuisses', 'Leg extension', 'Leg curl'];
const CARDIOS = ['Vélo', 'Tapis de course', 'Elliptique', 'Rameur', 'Stepper', 'Marche inclinée'];

/* =====================================================================
   Séries : jours d'eau à la suite, semaines de sport à la suite
   ===================================================================== */
const PALIERS_EAU = [3, 7, 14, 30, 60, 100, 200, 365], PALIERS_SPORT = [2, 4, 8, 12, 26, 52, 104];
/* Hauteur de la flamme : 0 éteinte, puis un cran à chaque palier franchi (5 au plus). */
function cranSerie(n, paliers) { if (n < 1) return 0; let c = 1; for (const p of paliers) if (n >= p) c++; return Math.min(5, c); }
function ecartJours(a, b) { return Math.round((dateOf(b) - dateOf(a)) / 864e5); }
/* Série de jours où la cible d'eau est atteinte. Un jour manqué la remet à zéro ; la journée en cours reste « en jeu » jusqu'à minuit.
   cible(d) : cible du jour en ml. reg : registre gardé d'une fois à l'autre ({ d : dernier jour réussi, n : longueur ce jour-là, m : record }),
   qui prolonge la série quand les jours plus anciens ne sont plus chargés (complet = false). */
function serieEau(days, today, cible, reg, complet) {
  days = days || {};
  const ok = d => { const j = days[d]; return !!j && (j.eau || 0) > 0 && (j.eau || 0) >= (d === today ? cible(d) : j.ec || cible(d)); };
  const hier = addDays(today, -1), auj = ok(today), fin = auj ? today : ok(hier) ? hier : null;
  let n = 0, deb = null;
  if (fin) {
    deb = fin; n = 1;
    while (ok(addDays(deb, -1))) { deb = addDays(deb, -1); n++; }
    if (!complet && reg && reg.d && reg.n > 0) {
      const premier = Object.keys(days).sort()[0], deb0 = addDays(reg.d, 1 - reg.n);
      if (premier && deb <= premier && reg.d >= addDays(deb, -1) && deb0 < deb) { n += ecartJours(deb0, deb); deb = deb0; }
    }
  }
  // record : la plus longue suite connue
  let record = Math.max(n, (reg && reg.m) || 0), suite = 0, prec = null;
  for (const d of Object.keys(days).sort()) {
    if (!ok(d)) continue;
    suite = prec && addDays(prec, 1) === d ? suite + 1 : 1; prec = d; if (suite > record) record = suite;
  }
  const cj = cible(today), bu = (days[today] && days[today].eau) || 0;
  const dern = !n && reg && reg.n > 0 && reg.d ? { n: reg.n, d: reg.d } : null;          // dernière série, quand il n'y en a plus en cours
  return { n, deb, fin, auj, enJeu: !auj && n > 0, record, cible: cj, bu, verres: Math.max(0, Math.ceil((cj - bu) / 250)), cran: cranSerie(n, PALIERS_EAU), palier: PALIERS_EAU.find(p => p > n) || null, dern };
}
/* Registre à garder après un calcul : le dernier jour réussi, la longueur ce jour-là, le record. Rien ne change tant qu'aucune série ne court. */
function registreEau(se, reg) {
  const r = { d: (reg && reg.d) || null, n: (reg && reg.n) || 0, m: Math.max(se.record, (reg && reg.m) || 0) };
  if (se.fin) { r.d = se.fin; r.n = se.n; }
  return r;
}
/* Série de semaines (du lundi au dimanche) où les séances prévues sont faites, deux par défaut. La semaine en cours reste « en jeu » jusqu'à dimanche soir.
   w : registre des semaines du rang, { lundi : [jours notés, séances, pesée, séances prévues] }. */
function serieSport(w, today) {
  w = w || {};
  const ok = l => { const e = w[l]; return !!e && (e[1] || 0) >= Math.max(1, e[3] || 2); };
  const cette = mondayOf(today), avant = addDays(cette, -7), auj = ok(cette), fin = auj ? cette : ok(avant) ? avant : null;
  let n = 0; if (fin) for (let l = fin; ok(l); l = addDays(l, -7)) n++;
  let record = n, suite = 0, prec = null, dern = null;
  for (const l of Object.keys(w).sort()) {
    if (!ok(l)) continue;
    suite = prec && addDays(prec, 7) === l ? suite + 1 : 1; prec = l; if (suite > record) record = suite;
    if (!n) dern = { n: suite, d: l };
  }
  const e = w[cette] || [0, 0, 0, 0], prevues = Math.max(1, e[3] || 2);
  return { n, fin, auj, enJeu: !auj && n > 0, record, faites: Math.min(e[1] || 0, prevues), prevues, reste: Math.max(0, prevues - (e[1] || 0)), cran: cranSerie(n, PALIERS_SPORT), palier: PALIERS_SPORT.find(p => p > n) || null, dern };
}

if (typeof module !== 'undefined') module.exports = { HEURES_DEF, ECARTS, minDe, hhmm, hTexte, dureeTexte, heuresDe, heuresBrutes, etatRepas, quandRepas, planTexte, EAU_DEF, eauDe, RAYONS, serieEau, registreEau, serieSport, XP, XP_JOUR, XP_SEMAINE, REGLES_XP, XP_AVANT, missionsJour, cranSerie, PALIERS_EAU, PALIERS_SPORT, F, MEALS, MEAL, SEMAINE, JOURS, SLOTS, platTexte, motsCles, noteRecherche, chercherAliments, qtyText, achatText, macros, macrosRepas, macrosItem, nomsSans, nomsPlus, versionTexte, nomIng, qteIng, plusPropre, sansDe, buildDay, alternatives, nouvelleSemaine, courses, computeTargets, cibleJour, tendance, lissage, comparer, fiabiliteBilans, dateFeuille, lireTanitaTexte, totalJour, statsJournal, resumeSeance, suiteSeance, lirePlanche, CADRE_AVATAR, detourer, fondreBords, teinteAvatar, TEINTES_RANG, ecartTeinte, accordRangs, MOTS, motDuJour, forceExo, histoExo, dernierExo, tendancePerf, analyse, appliquerAdj, peutBaisser, fracText, addDays, jourKey, mondayOf, dayNum, nf, sgn, isoOf, dateOf, planObjectif, poidsPlan, resteDuJour, appliquerAj, rangEtat, ptsSemaine, jourNote, RANGS, crans };
