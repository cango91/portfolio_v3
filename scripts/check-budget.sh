#!/usr/bin/env bash
set -euo pipefail

ROOT="${1:-.}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

python3 - "$ROOT" "$SCRIPT_DIR" <<'PY'
import gzip, os, shutil, subprocess, sys, tempfile

IW10 = 14600
HEADERS_EST = 900        # conservative plain-text header block
HEADERS_MEASURED = 723   # `curl -D -` vs Pages/Fastly, 2026-12-21 (HTTP/2; HPACK is cheaper on the wire)

root = os.path.realpath(sys.argv[1])
script_dir = sys.argv[2]

# The budget gates what ships, so measure the ship form: minify + ship rules
# into a temp copy, then gzip/brotli that.
tmp = tempfile.mkdtemp(prefix="iw10-ship-")
ship = os.path.join(tmp, "site")
shutil.copytree(root, ship, ignore=shutil.ignore_patterns(".git", "__pycache__", ".DS_Store"))
subprocess.run(
    [sys.executable, os.path.join(script_dir, "minify-site.py"), ship],
    check=True, capture_output=True,
)

index_path = os.path.join(ship, "index.html")
canvas_path = os.path.join(ship, "js", "canvas.js")
app_path = os.path.join(ship, "js", "app.js")
notes_path = os.path.join(ship, "notes", "index.html")

raw = open(index_path, "rb").read()
gz = gzip.compress(raw, 9)
br = subprocess.check_output(["brotli", "-c", "-q", "11", index_path])
hero_end = raw.index(b"</section>") + len(b"</section>")

js_canvas = open(canvas_path, "rb").read()
js_app = open(app_path, "rb").read()

print("── 14kB TCP Initial Window (IW10 = 14,600 B) Budget Report (ship form) ──")
print(f"index.html raw          : {len(raw):>7,} B ({len(raw)/1024:.2f} KiB)")
print(f"index.html thru hero    : {hero_end:>7,} B ({hero_end/1024:.2f} KiB) [uncompressed]")
print(f"index.html gzip -9      : {len(gz):>7,} B ({len(gz)/1024:.2f} KiB)")
print(f"index.html brotli -11   : {len(br):>7,} B ({len(br)/1024:.2f} KiB)")
print(f"gzip + ~{HEADERS_EST}B headers   : {len(gz)+HEADERS_EST:>7,} B / {IW10:,} B ({(len(gz)+HEADERS_EST)/IW10*100:.1f}% of IW10)")
print(f"gzip + {HEADERS_MEASURED}B measured: {len(gz)+HEADERS_MEASURED:>7,} B / {IW10:,} B ({(len(gz)+HEADERS_MEASURED)/IW10*100:.1f}% of IW10)")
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
