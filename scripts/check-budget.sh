#!/usr/bin/env bash
set -euo pipefail

ROOT="${1:-.}"

python3 - "$ROOT" <<'PY'
import gzip, os, subprocess, sys

IW10 = 14600
HEADERS_EST = 900
root = sys.argv[1]
index_path = os.path.join(root, "index.html")
canvas_path = os.path.join(root, "js", "canvas.js")
app_path = os.path.join(root, "js", "app.js")
notes_path = os.path.join(root, "notes", "index.html")

raw = open(index_path, "rb").read()
gz = gzip.compress(raw, 9)
br = subprocess.check_output(["brotli", "-c", "-q", "11", index_path])
hero_end = raw.index(b"</section>") + len(b"</section>")

js_canvas = open(canvas_path, "rb").read()
js_app = open(app_path, "rb").read()

print("── 14kB TCP Initial Window (IW10 = 14,600 B) Budget Report ──")
print(f"index.html raw          : {len(raw):>7,} B ({len(raw)/1024:.2f} KiB)")
print(f"index.html thru hero    : {hero_end:>7,} B ({hero_end/1024:.2f} KiB) [uncompressed]")
print(f"index.html gzip -9      : {len(gz):>7,} B ({len(gz)/1024:.2f} KiB)")
print(f"index.html brotli -11   : {len(br):>7,} B ({len(br)/1024:.2f} KiB)")
print(f"gzip + ~{HEADERS_EST}B headers   : {len(gz)+HEADERS_EST:>7,} B / {IW10:,} B ({(len(gz)+HEADERS_EST)/IW10*100:.1f}% of IW10)")
print("── Deferred progressive-enhancement scripts (non-blocking) ──")
print(f"js/canvas.js gzip -9    : {len(gzip.compress(js_canvas,9)):>7,} B (raw {len(js_canvas):,} B)")
print(f"js/app.js    gzip -9    : {len(gzip.compress(js_app,9)):>7,} B (raw {len(js_app):,} B)")
if os.path.exists(notes_path):
    n_idx = open(notes_path, "rb").read()
    print(f"notes/index.html gzip -9: {len(gzip.compress(n_idx,9)):>7,} B (raw {len(n_idx):,} B)")

if len(gz) + HEADERS_EST > IW10:
    print("FAIL: index.html + headers exceeds 14,600 B TCP IW10 budget!", file=sys.stderr)
    sys.exit(1)
print("PASS: Entire HTML + inline CSS fits inside a single TCP IW10 round-trip!")
PY
