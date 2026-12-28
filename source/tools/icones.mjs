// Dessine les icônes de « Rang S » et les enregistre en PNG dans site/icons.
// Motif original, dans le vocabulaire de l'interface : aplat bleu, bande orange, trame, lignes de vitesse,
// et au centre l'étoile du rang avec la lettre S, cernée d'encre.
import { createRequire } from 'node:module';
import fs from 'node:fs';
const require = createRequire('/opt/npm-tools/node_modules/');
const { chromium } = require('playwright');
const sharp = require('sharp');
const police = fs.readFileSync('node_modules/@fontsource-variable/archivo/files/archivo-latin-standard-italic.woff2').toString('base64');
const ETOILE = 'polygon(50.0% 0.0%,60.5% 10.9%,75.0% 6.7%,78.6% 21.4%,93.3% 25.0%,89.1% 39.5%,100.0% 50.0%,89.1% 60.5%,93.3% 75.0%,78.6% 78.6%,75.0% 93.3%,60.5% 89.1%,50.0% 100.0%,39.5% 89.1%,25.0% 93.3%,21.4% 78.6%,6.7% 75.0%,10.9% 60.5%,0.0% 50.0%,10.9% 39.5%,6.7% 25.0%,21.4% 21.4%,25.0% 6.7%,39.5% 10.9%)';
// k : échelle du motif central. 1 pour l'icône pleine ; 0.7 pour la version « masque », dont Android rogne le pourtour.
const page = k => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
@font-face{font-family:A;font-style:italic;font-weight:100 900;font-stretch:62% 125%;src:url(data:font/woff2;base64,${police}) format("woff2")}
html,body{margin:0;width:512px;height:512px;overflow:hidden}
.i{position:relative;width:512px;height:512px;background:#1f6ef2;overflow:hidden;isolation:isolate;display:grid;place-items:center}
.i::before{content:"";position:absolute;inset:0;z-index:-3;background:linear-gradient(112deg,transparent 0 61%,#0e1024 61% 64%,#ff6b1a 64%)}
.i::after{content:"";position:absolute;inset:0;z-index:-2;background:radial-gradient(circle,rgb(255 255 255/.5) 5px,transparent 6px) 0 0/30px 30px;-webkit-mask-image:linear-gradient(112deg,#000 0,transparent 44%)}
.fx{position:absolute;inset:0;z-index:-1;background:repeating-conic-gradient(from 3deg at 50% 47%,transparent 0 7.5deg,rgb(255 255 255/.22) 7.5deg 10deg);-webkit-mask-image:radial-gradient(circle at 50% 47%,transparent 0 130px,#000 340px)}
.c{display:grid;place-items:center;transform:scale(${k})}
.e{position:relative;width:404px;height:404px;transform:translate(-8px,-8px) rotate(-9deg);filter:drop-shadow(16px 16px 0 #0e1024)}
.e i{position:absolute;inset:0;background:#0e1024;clip-path:${ETOILE}}
.e i+i{inset:22px;background:#ffd31a}
.e b{position:absolute;inset:0;display:grid;place-items:center;font:italic 900 236px/1 A;font-stretch:118%;color:#0e1024;transform:translate(-6px,2px) rotate(9deg)}
</style></head><body><div class="i"><i class="fx"></i><div class="c"><div class="e"><i></i><i></i><b>S</b></div></div></div></body></html>`;
fs.mkdirSync('site/icons', { recursive: true });
const b = await chromium.launch({ executablePath: '/usr/bin/google-chrome', args: ['--no-sandbox'] });
const p = await b.newPage({ viewport: { width: 512, height: 512 }, deviceScaleFactor: 1 });
for (const [nom, k] of [['icone-512', 1], ['icone-masque-512', 0.7]]) {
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
for (const n of [192, 180]) await sharp('site/icons/icone-512.png').resize(n, n).png().toFile('site/icons/icone-' + n + '.png');
console.log(fs.readdirSync('site/icons').map(f => f + ' ' + fs.statSync('site/icons/' + f).size).join(', '));
