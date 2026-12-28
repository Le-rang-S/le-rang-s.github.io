# Fusionne les petits fichiers de kanji en une seule police woff2.
import sys, glob
from fontTools.merge import Merger
from fontTools.ttLib import TTFont
import tempfile, os
pref, out = sys.argv[1], sys.argv[2]
files = sorted(glob.glob(pref + '-*.woff2'))
tmp = []
for f in files:
    t = TTFont(f); t.flavor = None
    p = tempfile.mktemp(suffix='.ttf'); t.save(p); tmp.append(p)
m = Merger().merge(tmp)
m.flavor = 'woff2'
m.save(out)
for p in tmp: os.remove(p)
f = TTFont(out)
print(out, os.path.getsize(out), 'octets', ''.join(chr(c) for c in sorted(f.getBestCmap())))
