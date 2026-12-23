#!/usr/bin/env python3
"""Builds a version of Argos that opens in any browser, with made-up data.

    python3 scripts/build_demo.py
    python3 -m http.server 8000 -d build/demo

Then open http://localhost:8000 . Nothing you do there is saved.
"""
import pathlib, shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
OUT = ROOT / "build" / "demo"

shutil.rmtree(OUT, ignore_errors=True)
shutil.copytree(ROOT / "app", OUT)
shutil.copytree(ROOT / "demo" / "img", OUT / "img", dirs_exist_ok=True)
shutil.copy(ROOT / "demo" / "demo.js", OUT / "demo.js")
page = OUT / "index.html"
html = page.read_text(encoding="utf8")
assert html.count("<head>") == 1
page.write_text(html.replace("<head>", '<head><script src="demo.js"></script>'), encoding="utf8")
print("built", OUT)
