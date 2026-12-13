import sys
from fontTools.ttLib import TTFont
from fontTools.varLib import instancer
from fontTools.ttLib.tables import otTables as ot

SX = float(sys.argv[1]) if len(sys.argv) > 1 else 0.78
OUT = sys.argv[2] if len(sys.argv) > 2 else "out.ttf"
SY = float(sys.argv[3]) if len(sys.argv) > 3 else 1.0
SRC = "/home/claude/store/node_modules/@fontsource-variable/cairo/files/cairo-arabic-wght-normal.woff2"

f = TTFont(SRC)
print("axes:", [(a.axisTag, a.minValue, a.maxValue) for a in f["fvar"].axes])
f = instancer.instantiateVariableFont(f, {"wght": 1000})
f.flavor = None

# --- outlines + metrics ---
glyf, hmtx = f["glyf"], f["hmtx"]
for name in f.getGlyphOrder():
    g = glyf[name]
    if g.isComposite():
        for c in g.components:
            c.x = round(c.x * SX); c.y = round(c.y * SY)
    elif g.numberOfContours > 0:
        g.coordinates.scale((SX, SY))
for name in f.getGlyphOrder():
    adv, lsb = hmtx[name]
    g = glyf[name]
    g.recalcBounds(glyf)
    hmtx[name] = (round(adv * SX), getattr(g, "xMin", 0) if g.numberOfContours else 0)

# --- GPOS / GDEF: scale every horizontal coordinate ---
def walk(o, seen):
    if id(o) in seen: return
    seen.add(id(o))
    if isinstance(o, (list, tuple)):
        for i in o: walk(i, seen)
        return
    if not hasattr(o, "__dict__"): return
    if isinstance(o, ot.Anchor):
        o.XCoordinate = round(o.XCoordinate * SX); o.YCoordinate = round(o.YCoordinate * SY)
    for k, m in (("XPlacement", SX), ("XAdvance", SX), ("YPlacement", SY), ("YAdvance", SY)):
        if hasattr(o, k) and isinstance(getattr(o, k), int):
            setattr(o, k, round(getattr(o, k) * m))
    if isinstance(o, ot.CaretValue) and getattr(o, "Format", 0) == 1:
        o.Coordinate = round(o.Coordinate * SX)
    for v in list(o.__dict__.values()):
        walk(v, seen)
for tag in ("GPOS", "GDEF"):
    if tag in f: walk(f[tag].table, set())

# --- drop what no longer matches ---
for t in ("STAT", "MVAR", "HVAR", "avar", "fvar", "gvar", "cvar", "kern"):
    if t in f: del f[t]
if "hdmx" in f: del f["hdmx"]
if "LTSH" in f: del f["LTSH"]
if "VDMX" in f: del f["VDMX"]
f["OS/2"].usWeightClass = 900
for tbl, attrs in (("hhea", ("ascent", "descent", "lineGap")), ("OS/2", ("sTypoAscender", "sTypoDescender", "sTypoLineGap", "usWinAscent", "usWinDescent", "sxHeight", "sCapHeight", "ySubscriptYSize", "ySuperscriptYSize"))):
    for a in attrs:
        if hasattr(f[tbl], a): setattr(f[tbl], a, round(getattr(f[tbl], a) * SY))
f["OS/2"].xAvgCharWidth = round(f["OS/2"].xAvgCharWidth * SX)

# --- name ---
fam = "ASport Arabic Display"
for rec in list(f["name"].names):
    if rec.nameID in (1, 16): rec.string = fam
    elif rec.nameID in (2, 17): rec.string = "Regular"
    elif rec.nameID == 3: rec.string = "ASport Arabic Display 1.0"
    elif rec.nameID == 4: rec.string = fam
    elif rec.nameID == 6: rec.string = "ASportArabicDisplay-Regular"
f["head"].fontRevision = 1.0
f.save(OUT)
print("saved", OUT)
