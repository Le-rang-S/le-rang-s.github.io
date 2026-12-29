# Cherche dans la table Ciqual réduite. Usage : python3 -I cherche.py <ciqual.json> [-n N] motif [motif...]
# Un motif : mots séparés par des espaces (tous doivent être présents, sans accents) ; « !mot » exclut ; « g:texte » limite au groupe ou sous-groupe.
import json, sys, unicodedata
def plat(s): return ''.join(c for c in unicodedata.normalize('NFD', s.lower().replace('œ', 'oe')) if unicodedata.category(c) != 'Mn')
d = json.load(open(sys.argv[1])); args = sys.argv[2:]; n = 6
if args and args[0] == '-n': n = int(args[1]); args = args[2:]
import re
def mots_de(s): return [re.sub(r'(s|x|e|es)$', '', w) if len(w) > 4 else w for w in re.split(r'[^a-z0-9%]+', plat(s)) if w]
for x in d: x['_m'] = mots_de(x['nom'])
for motif in args:
    bruts = plat(motif).split(); oui = mots_de(' '.join(m for m in bruts if m[0] != '!' and not m.startswith('g:'))); non = mots_de(' '.join(m[1:] for m in bruts if m[0] == '!')); grp = [m[2:] for m in bruts if m.startswith('g:')]
    r = [x for x in d if all(m in x['_m'] for m in oui) and not any(m in x['_m'] for m in non) and all(g in plat(x['grp'] + ' ' + x['ssgrp']) for g in grp)]
    r.sort(key=lambda x: (x['k'] is None, 0 if x['_m'] and x['_m'][0] == oui[0] else 1, len(x['nom'])))
    print('## ' + motif + ' (' + str(len(r)) + ')')
    for x in r[:n]:
        f = lambda v: '-' if v is None else ('%g' % round(v, 1))
        print('  %s | %s | %s kcal p%s g%s l%s' % (x['code'], x['nom'], f(x['k']), f(x['p']), f(x['g']), f(x['l'])))
