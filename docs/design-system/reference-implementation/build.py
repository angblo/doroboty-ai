"""Buduje komponenty-rozszerzone.html (z extended.src.html + assets/tokens.css + assets/components-extended.css), oferty-listing.html, oferta.html i panel-pracodawcy.html z src/.
Uruchom z tego folderu:  python build.py
Znacznik /*@DATA*/ w plikach *.src.html jest zastępowany treścią src/offers-data.js
(oferty, kategorie, siatki robotów). Znacznik /*@EDATA*/ (tylko panel pracodawcy) jest zastępowany
treścią src/employer-data.js (ogłoszenia pracodawcy i aplikacje kandydatów). Dane edytuj tylko w plikach *-data.js."""
from pathlib import Path
here = Path(__file__).parent
read = lambda n: (here / "src" / n).read_text(encoding="utf8")
data, edata = read("offers-data.js"), read("employer-data.js")
for src, out in [("listing.src.html", "oferty-listing.html"), ("oferta.src.html", "oferta.html"), ("panel.src.html", "panel-pracodawcy.html")]:
    t = read(src)
    assert "/*@DATA*/" in t, src
    t = t.replace("/*@DATA*/", data).replace("/*@EDATA*/", edata)
    (here / out).write_text(t, encoding="utf8")
    print("zbudowano", out)

assets = here.parent / "skill" / "doroboty-ui-ekrany" / "assets"
tokens = (assets / "tokens.css").read_text(encoding="utf8").replace(".doroboty-theme", ":root")
ext = (assets / "components-extended.css").read_text(encoding="utf8")
t = read("extended.src.html")
assert "/*@TOKENS*/" in t and "/*@EXT*/" in t
(here / "komponenty-rozszerzone.html").write_text(t.replace("/*@TOKENS*/", tokens).replace("/*@EXT*/", ext), encoding="utf8")
print("zbudowano komponenty-rozszerzone.html")
