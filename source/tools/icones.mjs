// Dessine les icônes de « Rang S » et les enregistre en PNG dans site/icons.
// Motif original, dans le vocabulaire de l'interface : le ciel orange et ses rayons, le soleil rouge, l'étoile du rang S cernée d'encre,
// et la mer de nuages jaunes à volutes (les mêmes formes que dans l'appli, lues dans src/ui-1.js). Peu de détails : l'icône doit se lire
// à 36 px sur un écran d'accueil.
// Le nom des fichiers porte un numéro (icone3-…) : depuis Chrome 144, une icône dont l'adresse ne change pas est tenue pour inchangée,
// et l'écran d'accueil garde l'ancienne. Nouveau dessin, nouveau numéro, ici et dans build.mjs et src/sw.src.js.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const sharp = require('sharp');
const N = 'icone3';
const police = fs.readFileSync('node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-italic.woff2').toString('base64');
const ETOILE = 'polygon(50.0% 0.0%,60.5% 10.9%,75.0% 6.7%,78.6% 21.4%,93.3% 25.0%,89.1% 39.5%,100.0% 50.0%,89.1% 60.5%,93.3% 75.0%,78.6% 78.6%,75.0% 93.3%,60.5% 89.1%,50.0% 100.0%,39.5% 89.1%,25.0% 93.3%,21.4% 78.6%,6.7% 75.0%,10.9% 60.5%,0.0% 50.0%,10.9% 39.5%,6.7% 25.0%,21.4% 21.4%,25.0% 6.7%,39.5% 10.9%)';
// les nuages de l'appli : on reprend leur dessin tel qu'il est écrit dans l'interface
const src = fs.readFileSync('src/ui-1.js', 'utf8'), i0 = src.indexOf('const NU = (() => {'), i1 = src.indexOf('const nuCorps');
const NU = new Function(src.slice(i0, i1) + '; return NU;')();
const nuage = (n, x, y, l, miroir) => { const u = NU[n], s = l / u.w; return '<g transform="translate(' + (miroir ? x + l : x) + ' ' + y + ') scale(' + (miroir ? -s : s) + ' ' + s + ')"><g class="o">' + u.f + '</g><g class="f">' + u.f + '</g><g class="s">' + u.s + '</g></g>'; };
// k : échelle du motif central. 1 pour l'icône pleine ; 0.8 pour la version « masque », dont Android rogne le pourtour
// (tout le motif tient alors dans le cercle central de 80 %, la zone toujours visible).
const page = k => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:A;font-style:italic;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${police}) format("woff2")}
html,body{margin:0;width:512px;height:512px;overflow:hidden}
.i{position:relative;width:512px;height:512px;background:#ff6b1a;overflow:hidden;isolation:isolate}
.fx{position:absolute;inset:-60px;z-index:-1;background:repeating-conic-gradient(from 3deg at 50% 48%,transparent 0 9deg,rgb(255 211 26/.62) 9deg 14deg)}
.c{position:absolute;inset:0;transform:scale(${k})}
.so{position:absolute;left:56px;top:34px;width:400px;height:400px;border-radius:50%;background:#dc1432;border:14px solid #0e1024;box-sizing:border-box}
.e{position:absolute;left:96px;top:74px;width:320px;height:320px;transform:rotate(-9deg);filter:drop-shadow(12px 12px 0 #0e1024)}
.e i{position:absolute;inset:0;background:#0e1024;clip-path:${ETOILE}}
.e i+i{inset:20px;background:#ffd31a}
.e u{position:absolute;inset:20px;clip-path:${ETOILE};background:linear-gradient(135deg,#ffe866 0 46%,transparent 46%)}
.e b{position:absolute;inset:0;display:grid;place-items:center;font:italic 900 188px/1 A;font-stretch:118%;color:#0e1024;transform:translate(-5px,2px) rotate(9deg)}
svg{position:absolute;left:0;top:0;width:512px;height:512px;overflow:visible}
svg .o{fill:#0e1024;stroke:#0e1024;stroke-width:9;stroke-linejoin:round}
svg .f{fill:#ffd31a}
svg .s{fill:none;stroke:#0e1024;stroke-width:4.5;stroke-linecap:round;stroke-linejoin:round}
</style></head><body><div class="i"><i class="fx"></i><div class="c"><div class="so"></div>
<div class="e"><i></i><i></i><u></u><b>S</b></div>
<svg viewBox="0 0 512 512">${nuage('b', 236, 344, 330, false)}${nuage('a', -64, 336, 360, false)}</svg></div></div></body></html>`;
fs.mkdirSync('site/icons', { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
for (const [nom, k] of [[N + '-512', 1], [N + '-masque-512', 0.8]]) {
  await p.setContent(page(k)); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
  await p.screenshot({ path: 'site/icons/' + nom + '.png' });
}
// Petite icône de notification : Android n'en garde que la silhouette, d'où l'étoile blanche sur fond transparent, le S évidé.
const pts = ETOILE.slice(8, -1).split(',').map(q => q.trim().split(' ').map(v => (parseFloat(v) * 0.96).toFixed(1)).join(',')).join(' ');
await p.setViewportSize({ width: 96, height: 96 });
await p.setContent(`<!DOCTYPE html><html><head><meta charset="utf-8"><style>@font-face{font-family:A;font-style:italic;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${police}) format("woff2")}html,body{margin:0;background:transparent}</style></head>
<body><svg width="96" height="96" viewBox="0 0 96 96"><mask id="m"><rect width="96" height="96" fill="#fff"/><text x="46" y="67" text-anchor="middle" style="font:italic 900 56px A;font-stretch:118%" fill="#000" transform="rotate(0)">S</text></mask><g transform="rotate(-9 48 48)"><polygon points="${pts}" fill="#fff" mask="url(#m)"/></g></svg></body></html>`);
await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(150);
await p.screenshot({ path: 'site/icons/badge-96.png', omitBackground: true });
await b.close();
for (const n of [192, 180]) await sharp('site/icons/' + N + '-512.png').resize(n, n).png().toFile('site/icons/' + N + '-' + n + '.png');
console.log(fs.readdirSync('site/icons').map(f => f + ' ' + fs.statSync('site/icons/' + f).size).join(', '));
