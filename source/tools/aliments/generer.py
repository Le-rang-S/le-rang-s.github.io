# Produit src/aliments.js à partir de tools/aliments/liste.txt et de la table Ciqual réduite (lire-ciqual.py).
# Usage : python3 -I generer.py <ciqual.json> <liste.txt> <sortie.js> [--revue]
import json, sys, unicodedata, re

def plat(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower().replace('œ', 'oe')) if unicodedata.category(c) != 'Mn')
table = json.load(open(sys.argv[1], encoding='utf-8')); par_code = {x['code']: x for x in table}
revue = '--revue' in sys.argv
def mots_de(s): return [re.sub(r'(s|x|e|es)$', '', w) if len(w) > 4 else w for w in re.split(r'[^a-z0-9%]+', plat(s)) if w]
for x in table: x['_m'] = mots_de(x['nom'])
def chercher(motif):
    # mots entiers (au pluriel et au féminin près) : « poire » ne trouve pas « poireau » ; à égalité, le nom qui commence par le premier mot, puis le plus court
    bruts = plat(motif).split(); oui = mots_de(' '.join(m for m in bruts if m[0] != '!' and not m.startswith('g:'))); non = mots_de(' '.join(m[1:] for m in bruts if m[0] == '!')); grp = [m[2:] for m in bruts if m.startswith('g:')]
    r = [x for x in table if all(m in x['_m'] for m in oui) and not any(m in x['_m'] for m in non) and all(g in plat(x['grp'] + ' ' + x['ssgrp']) for g in grp)]
    r.sort(key=lambda x: (None in (x['k'], x['p'], x['g'], x['l']), 0 if x['_m'] and x['_m'][0] == oui[0] else 1, len(x['nom'])))
    return r
lignes, ids, noms, soucis, rayon, notes = [], set(), set(), [], '', []
RAYONS = {'Œufs': 'fr', 'Pains': 'fe', 'Viennoiseries, gâteaux, biscuits': 'ep', 'Céréales du matin': 'ep', 'Sur les tartines': 'ep', 'Lait, yaourts, crèmes': 'fr', 'Fromages': 'fr',
          'Viandes, volailles': 'vi', 'Charcuteries': 'vi', 'Poissons et fruits de mer': 'fr', 'Féculents cuits': 'fe', 'Légumineuses': 'ep', 'Légumes': 'fl', 'Fruits': 'fl',
          'Noix et graines': 'ep', 'Matières grasses, sauces': 'ep', 'Plats': 'ep', 'Sucreries et apéritif': 'ep', 'Boissons': 'ep'}
for brut in open(sys.argv[2], encoding='utf-8'):
    brut = brut.rstrip('\n')
    if brut.startswith('## '): rayon = brut[3:].strip(); continue
    if not brut.strip() or brut.startswith('#'): continue
    c = [x.strip() for x in brut.split('|')]
    if len(c) < 6: soucis.append('ligne incomplète : ' + brut); continue
    src, nom, u1, uN, ug, opts = c[:6]; alias = c[6] if len(c) > 6 else ''
    est = False; origine = ''
    if src.startswith('e:'):
        k, p, g, l = [float(v) for v in src[2:].split('/')]; est = True; ident = 'e%d' % (1 + sum(1 for i in ids if i.startswith('e'))); origine = 'estimation'
    else:
        if src.startswith('='):
            x = par_code.get(src[1:]); autres = 0
            if not x: soucis.append('code inconnu ' + src + ' pour ' + nom); continue
        else:
            r = chercher(src)
            if not r: soucis.append('RIEN pour « ' + src + ' » (' + nom + ')'); continue
            x = r[0]; autres = len(r) - 1
        if x['k'] is None and None not in (x['p'], x['g'], x['l']): x = dict(x, k=4 * x['p'] + 4 * x['g'] + 9 * x['l'] + 7 * (x['alc'] or 0)); notes.append('énergie calculée d’après protéines, glucides et lipides : ' + nom)
        if None in (x['k'], x['p'], x['g'], x['l']): soucis.append('valeur manquante : %s %s (%s) k=%s p=%s g=%s l=%s' % (x['code'], x['nom'], nom, x['k'], x['p'], x['g'], x['l'])); continue
        k, p, g, l = x['k'], x['p'], x['g'], x['l']; ident = 'c' + x['code']; n = 2
        while ident in ids: ident = 'c' + x['code'] + '_' + str(n); n += 1
        origine = '%s | %s%s' % (x['code'], x['nom'], (' (+%d autres)' % autres) if autres else '')
    if plat(nom) in noms: soucis.append('nom en double : ' + nom)
    ids.add(ident); noms.add(plat(nom))
    arr = lambda v: round(v, 1) if v < 100 else round(v)
    if rayon not in RAYONS: soucis.append('rayon inconnu « ' + rayon + ' » pour ' + nom); continue
    lignes.append([ident, nom, arr(k), arr(p), arr(g), arr(l), u1, uN, float(ug) if '.' in ug else int(ug), opts, RAYONS[rayon]] + ([alias, 1] if est else [alias] if alias else []))
    if revue: print('%-38s %4d kcal/100 g, %s = %d kcal  <- %s' % (nom[:38], round(k), (u1 or 'pièce'), round(k * float(ug) / 100), origine[:95]))
js = "/* Aliments et plats du quotidien, pour le journal. Fichier produit par tools/aliments/generer.py à partir de tools/aliments/liste.txt :\n   ne pas le modifier à la main.\n   Valeurs pour 100 g : Anses, table de composition nutritionnelle des aliments Ciqual 2025, https://ciqual.anses.fr/ ; les lignes qui se terminent\n   par 1 sont des estimations, hors table. Portions : mesures ménagères courantes, estimées.\n   Une ligne : identifiant, nom, kcal, protéines, glucides, lipides (pour 100 g), unité au singulier, au pluriel, grammes par unité,\n   options (n pièces, d demi-pièces, f fractions, c cuillères, l liquide, s poids affiché), rayon du magasin, mots pour la recherche. */\nconst BASE = [\n"
js += ''.join(' ' + json.dumps(l, ensure_ascii=False, separators=(',', ':')) + ',\n' for l in lignes) + '];\n'
js += "if (typeof module !== 'undefined') module.exports = BASE;\n"
open(sys.argv[3], 'w', encoding='utf-8').write(js)
print('\n%d aliments écrits (%d estimations), %d octets' % (len(lignes), sum(1 for l in lignes if len(l) > 12), len(js.encode('utf-8'))))
for s in notes: print('note : ' + s)
for s in soucis: print('!! ' + s)
