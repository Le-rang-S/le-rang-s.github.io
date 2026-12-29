# Lit la table Ciqual (Anses) et écrit un JSON réduit : code, nom, groupe, kcal, protéines, glucides, lipides, sucres, fibres, alcool pour 100 g.
# Usage : python3 -I lire-ciqual.py <CIQUAL_FR.csv> <sortie.json>
import csv, json, sys, re

def nombre(v):
    v = (v or '').strip().replace('\u00a0', ' ')
    if v in ('', '-'): return None
    if v.lower().startswith('trace'): return 0.0
    m = re.match(r'^<\s*([0-9]+(?:[.,][0-9]+)?)$', v)
    if m: return float(m.group(1).replace(',', '.')) / 2      # « < 0,5 » : on prend la moitié du seuil
    try: return float(v.replace(',', '.'))
    except ValueError: return None

src, dst = sys.argv[1], sys.argv[2]
with open(src, encoding='utf-8-sig', newline='') as f:
    rows = list(csv.reader(f, delimiter='\t', quotechar='"'))
tete = [re.sub(r'\s+', ' ', h).strip() for h in rows[0]]
def col(motif):
    c = [i for i, h in enumerate(tete) if re.search(motif, h, re.I)]
    if not c: raise SystemExit('colonne introuvable : ' + motif)
    return c[0]
I = dict(code=col(r'^alim_code$'), nom=col(r'^alim_nom_fr$'), grp=col(r'^alim_grp_nom_fr$'), ssgrp=col(r'^alim_ssgrp_nom_fr$'),
         kcal=col(r'Energie, Règlement.*kcal'), kcal2=col(r'Energie, N x facteur Jones.*kcal'), prot=col(r'Protéines, N x facteur de Jones'), prot2=col(r'Protéines, N x 6.25'),
         glu=col(r'^Glucides'), lip=col(r'^Lipides'), suc=col(r'^Sucres'), fib=col(r'^Fibres'), alc=col(r'^Alcool'), eau=col(r'^Eau'))
out = []
for r in rows[1:]:
    if len(r) <= I['lip']: continue
    g = lambda k: nombre(r[I[k]])
    kcal = g('kcal'); kcal = g('kcal2') if kcal is None else kcal
    prot = g('prot'); prot = g('prot2') if prot is None else prot
    out.append(dict(code=r[I['code']].strip(), nom=r[I['nom']].strip(), grp=r[I['grp']].strip(), ssgrp=r[I['ssgrp']].strip(),
                    k=kcal, p=prot, g=g('glu'), l=g('lip'), suc=g('suc'), fib=g('fib'), alc=g('alc'), eau=g('eau')))
json.dump(out, open(dst, 'w', encoding='utf-8'), ensure_ascii=False)
complets = [x for x in out if None not in (x['k'], x['p'], x['g'], x['l'])]
print(len(rows) - 1, 'lignes ;', len(out), 'aliments ;', len(complets), 'avec énergie, protéines, glucides et lipides')
print('colonnes :', {k: tete[v][:50] for k, v in I.items()})
