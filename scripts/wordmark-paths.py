"""Convierte la palabra «piola» (Inter Tight 700) en trazos SVG para los logos.
Uso: python3 scripts/wordmark-paths.py   (requiere fonttools y brotli)
Imprime las constantes que se pegan en src/brand/logo-defs.ts (ya están pegadas)."""
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen

SRC = "node_modules/@fontsource-variable/inter-tight/files/inter-tight-latin-wght-normal.woff2"
TRACK = -0.035  # em
f = instancer.instantiateVariableFont(TTFont(SRC), {"wght": 700})
gs, cmap, upm = f.getGlyphSet(), f.getBestCmap(), f["head"].unitsPerEm
S = 100 / upm  # escala: 1 em = 100 u
x = 0.0
paths = []
for ch in "piola":
    n = cmap[ord(ch)]
    pen = SVGPathPen(gs, ntos=lambda v: ("%.2f" % v).rstrip("0").rstrip("."))
    gs[n].draw(TransformPen(pen, (S, 0, 0, -S, x, 0)))
    paths.append(pen.getCommands())
    x += gs[n].width * S + TRACK * 100
x -= TRACK * 100
asc = f["OS/2"].sCapHeight * S
xh = f["OS/2"].sxHeight * S
print("ANCHO", round(x, 2), "CAP", round(asc, 2), "XH", round(xh, 2))
print("D", " ".join(paths))
