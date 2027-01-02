// Assemble le carnet à partir des sources, sans rien minifier :
//   dist/index.html  page unique pour Claude (polices incluses dans la page)
//   site/            appli installable pour GitHub Pages (index.html, app.js, sw.js, manifeste, polices, icônes)
import fs from 'node:fs';
import crypto from 'node:crypto';

const lire = f => fs.readFileSync(f, 'utf8');
const dir = 'node_modules/lucide-static/icons/';
const noms = 'house utensils dumbbell ruler message-circle settings plus minus check x chevron-left chevron-right chevron-down arrow-left-right pencil send info circle-check circle-alert triangle-alert trending-down trending-up equal camera droplet bell clock image star refresh-cw'.split(' ');
const icons = {};
for (const n of noms) {
  const svg = lire(dir + n + '.svg');
  icons[n] = svg.replace(/<!--[\s\S]*?-->/g, '').replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s*\n\s*/g, '').trim();
}
const ic = '/* Icônes Lucide (licence ISC), tracés repris tels quels. */\nconst ICONS = ' + JSON.stringify(icons, null, 1) + ';\n';
const sansExport = t => t.replace(/\nif \(typeof module !== 'undefined'\)[^\n]*\n?$/, '\n');
const core = sansExport(lire('src/aliments.js')) + sansExport(lire('src/core.js'));      // les aliments du quotidien d'abord : le cœur les range dans sa table
const ui = ['src/ui-1.js', 'src/ui-2.js', 'src/ui-3.js'].map(lire).join('\n');
const brut = ic + core + ui;
// l'empreinte couvre aussi le fichier de fond (hors ligne, rappels) : une correction qui ne touche que lui change donc la version affichée
const empreinte = crypto.createHash('sha256').update(brut + lire('src/index.src.html') + lire('src/sw.src.js')).digest('hex').slice(0, 8);
const jour = new Date().toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'Europe/Brussels' });
const js = brut.split('@@VERSION@@').join(jour + ' (' + empreinte + ')');

/* Polices : Archivo (licence OFL), droite et italique, à largeur et graisse variables ; quelques kanji de Dela Gothic One (licence OFL). */
const POLICES = [
  ['Archivo', 'normal', '100 900', '62% 125%', 'node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-normal.woff2', 'archivo.woff2'],
  ['Archivo', 'italic', '100 900', '62% 125%', 'node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-italic.woff2', 'archivo-italique.woff2'],
  ['Kanji Carnet', 'normal', '400', null, 'fonts/kanji-dela.woff2', 'kanji.woff2'],
];
const faces = url => POLICES.map(p => '@font-face{font-family:"' + p[0] + '";font-style:' + p[1] + ';font-weight:' + p[2] + ';' + (p[3] ? 'font-stretch:' + p[3] + ';' : '') + 'font-display:swap;src:url(' + url(p) + ') format("woff2")}').join('\n');

const gabarit = lire('src/index.src.html');
function page(tete, polices, script) {
  let h = gabarit;
  for (const [k, v] of [['<!--@@HEAD@@-->', tete], ['/*@@FONTS@@*/', polices], ['<!--@@SCRIPT@@-->', script]]) { if (!h.includes(k)) throw new Error('repère absent ' + k); h = h.split(k).join(v); }
  return h;
}

/* ---------- 1. Page pour Claude ---------- */
const recherche = 'Rang S est une application personnelle de nutrition, de musculation et de suivi de la composition corporelle, en français. On y note ses repas, à la main ou d’après une photo, on y suit ses calories du jour, son poids, sa masse grasse et son tour de taille, avec des menus de la semaine, une liste de courses, un carnet de séances Push et Pull, un coach et un rang de régularité de E à S. Interface pour téléphone aux couleurs d’un manga : contours à l’encre, bandes diagonales, titres penchés, orange et bleu. Proche d’un compteur de calories et d’un carnet d’entraînement réunis.';
const claude = page('<meta name="claude:search" content="' + recherche + '">',
  faces(p => 'data:font/woff2;base64,' + fs.readFileSync(p[4]).toString('base64')),
  '<script>\n' + js.replace(/<\/script/gi, '<\\/script') + '</script>');
fs.mkdirSync('dist', { recursive: true });
fs.writeFileSync('dist/index.html', claude);
fs.writeFileSync('dist/app.check.js', js);

/* ---------- 2. Appli installable ---------- */
const S = process.env.SITE || 'site/';          // dans le dépôt GitHub, le site est à la racine : SITE=../ node build.mjs
for (const d of ['', 'fonts', 'icons', 'vendor']) fs.mkdirSync(S + d, { recursive: true });
const csp = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; font-src 'self'; connect-src 'self' https://api.anthropic.com; worker-src 'self' blob:; manifest-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'";
const tete = [
  '<meta http-equiv="Content-Security-Policy" content="' + csp + '">',
  '<meta name="description" content="Nutrition, musculation et suivi de composition corporelle. Les données restent sur le téléphone.">',
  '<meta name="theme-color" content="#0e1024">',
  '<meta name="referrer" content="no-referrer">',
  '<link rel="manifest" href="manifest.webmanifest">',
  '<link rel="icon" type="image/png" sizes="192x192" href="icons/icone3-192.png">',
  '<link rel="apple-touch-icon" href="icons/icone3-180.png">',
].join('\n');
fs.writeFileSync(S + 'index.html', page(tete, faces(p => 'fonts/' + p[5]), '<script src="app.js"></script>'));
fs.writeFileSync(S + 'app.js', js);
for (const p of POLICES) fs.copyFileSync(p[4], S + 'fonts/' + p[5]);
for (const f of ['pdf.min.js', 'pdf.worker.min.js']) fs.copyFileSync('node_modules/pdfjs-dist/build/' + f, S + 'vendor/' + f);
fs.writeFileSync(S + 'manifest.webmanifest', JSON.stringify({
  name: 'Rang S', short_name: 'Rang S', lang: 'fr', dir: 'ltr', start_url: './', scope: './', display: 'standalone', orientation: 'portrait',
  background_color: '#0e1024', theme_color: '#0e1024', description: 'Nutrition, musculation et suivi de composition corporelle. Les données restent sur le téléphone.',
  // Le nom des fichiers d'icône porte un numéro : pour qu'un téléphone remplace l'icône déjà posée sur l'écran d'accueil, il faut une nouvelle adresse (voir tools/icones.mjs).
  icons: [{ src: 'icons/icone3-192.png', sizes: '192x192', type: 'image/png' }, { src: 'icons/icone3-512.png', sizes: '512x512', type: 'image/png' }, { src: 'icons/icone3-masque-512.png', sizes: '512x512', type: 'image/png', purpose: 'maskable' }],
}, null, 1) + '\n');
const socle = ['./', 'index.html', 'app.js', 'manifest.webmanifest', 'icons/icone3-192.png', 'icons/badge-96.png'].concat(POLICES.map(p => 'fonts/' + p[5]));
fs.writeFileSync(S + 'sw.js', lire('src/sw.src.js').split('@@EMPREINTE@@').join(empreinte).split('"@@SOCLE@@"').join(JSON.stringify(socle)));
fs.writeFileSync(S + '.nojekyll', '');

console.log('dist/index.html', (claude.length / 1024).toFixed(0) + ' Ko,', claude.split('\n').length, 'lignes ; site/app.js', (js.length / 1024).toFixed(0) + ' Ko ; version', jour, empreinte);
