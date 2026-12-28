# Extrait quelques kanji d'une police japonaise (découpée en tranches par fontsource) vers un petit fichier woff2.
import sys, glob, os
from fontTools.ttLib import TTFont
from fontTools import subset

def build(pkg, chars, out):
    need = {ord(c) for c in chars}
    found = {}
    for f in sorted(glob.glob(f'node_modules/@fontsource/{pkg}/files/{pkg}-japanese-400-normal-*.woff2')):
        font = TTFont(f)
        cmap = font.getBestCmap()
        hit = need & set(cmap)
        if hit:
            found[f] = hit
            need -= hit
        if not need:
            break
    if need:
        print('absents', [chr(c) for c in need])
    outs = []
    for i, (f, hit) in enumerate(found.items()):
        opts = subset.Options(); opts.flavor = 'woff2'; opts.layout_features = []; opts.name_IDs = [1, 2]; opts.notdef_outline = False; opts.hinting = False
        font = subset.load_font(f, opts)
        s = subset.Subsetter(opts); s.populate(unicodes=hit); s.subset(font)
        o = f'{out}-{i}.woff2'
        subset.save_font(font, o, opts)
        outs.append((o, sorted(hit), os.path.getsize(o)))
    return outs

if __name__ == '__main__':
    chars = sys.argv[2]
    for o in build(sys.argv[1], chars, sys.argv[3]):
        print(o[0], ''.join(chr(c) for c in o[1]), o[2], 'octets')
