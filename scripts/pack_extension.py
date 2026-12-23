#!/usr/bin/env python3
"""Packs extension/ into the zip that the app offers for download.

The zip lives inside app/index.html as base64, so the app has no extra file to load.
Run this after any change in extension/.
"""
import base64, io, pathlib, re, zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent
buffer = io.BytesIO()
with zipfile.ZipFile(buffer, "w", zipfile.ZIP_DEFLATED) as z:
    for path in sorted((ROOT / "extension").iterdir()):
        info = zipfile.ZipInfo("argos-save-page/" + path.name, (2026, 1, 1, 0, 0, 0))
        info.compress_type = zipfile.ZIP_DEFLATED
        z.writestr(info, path.read_bytes())

page = ROOT / "app" / "index.html"
html, count = re.subn(
    r'const EXT_ZIP="[^"]*"',
    'const EXT_ZIP="' + base64.b64encode(buffer.getvalue()).decode() + '"',
    page.read_text(encoding="utf8"),
)
assert count == 1, "EXT_ZIP not found in app/index.html"
page.write_text(html, encoding="utf8")
print(f"packed {len(buffer.getvalue())} bytes")
