"""Generate the portfolio QR codes (PNG + SVG) from site.config.json.

Usage:  python tools/make_qr.py
Writes: qr/qr-<page>.png, qr/qr-<page>.svg and qr/links.json
Error correction H, 4-module quiet zone, black on white (best for projectors).
"""
import json
from pathlib import Path

import segno

ROOT = Path(__file__).resolve().parents[1]
cfg = json.loads((ROOT / "site.config.json").read_text(encoding="utf-8"))
base = cfg["baseUrl"].rstrip("/") + "/"
pages = {"portfolio-home": "", "cam": "cam/", "bdr": "bdr/", "aquat": "aquat/", "office-5s": "office-5s/", "sap": "sap/"}

out = ROOT / "qr"
out.mkdir(exist_ok=True)
links = {}
for name, path in pages.items():
    url = base + path
    qr = segno.make(url, error="h")
    qr.save(out / f"qr-{name}.png", scale=24, border=4, dark="#000000", light="#ffffff")
    qr.save(out / f"qr-{name}.svg", scale=24, border=4, dark="#000000", light="#ffffff")
    links[name] = url
(out / "links.json").write_text(json.dumps(links, indent=2), encoding="utf-8")
print(json.dumps(links, indent=2))
