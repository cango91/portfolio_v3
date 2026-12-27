#!/usr/bin/env python3
"""Zero-dependency static site builder for Can Göloğlu's /notes/ lab write-ups.

Reads Markdown files with YAML frontmatter from notes-src/*.md and emits:
  - notes/index.html            (Lab Notes index, <14kB IW10)
  - notes/<slug>/index.html     (standalone article page, SEO + JSON-LD + theme sync)
  - notes/<slug>/index.md       (raw Markdown alternate for readers & LLM agents)
  - notes/manifest.json         (lightweight JSON catalog for lazy client features)
"""

from __future__ import annotations

import html
import json
import re
import shutil
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SRC_DIR = ROOT / "notes-src"
OUT_DIR = ROOT / "notes"
SITE_URL = "https://can.xn--glolu-jua30a.com"
FAVICON_HREF = (
    "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E"
    "%3Crect width='64' height='64' rx='14' fill='%23070b0e'/%3E"
    "%3Cpath d='M24 14L33 33L24 50M14 32L33 33' fill='none' stroke='%2338e8d4' stroke-opacity='.3' stroke-width='1.8'/%3E"
    "%3Cpath d='M46 19L24 14L14 32L24 50L46 46L46 33L33 33' fill='none' stroke='%2338e8d4' stroke-width='4.5' stroke-linecap='round' stroke-linejoin='round'/%3E"
    "%3Ccircle cx='46' cy='19' r='3.5' fill='%2338e8d4'/%3E"
    "%3Ccircle cx='24' cy='14' r='3.1' fill='%2338e8d4'/%3E"
    "%3Ccircle cx='14' cy='32' r='3.3' fill='%2338e8d4'/%3E"
    "%3Ccircle cx='24' cy='50' r='3.1' fill='%2338e8d4'/%3E"
    "%3Ccircle cx='46' cy='46' r='3.3' fill='%2338e8d4'/%3E"
    "%3Ccircle cx='33' cy='33' r='4.3' fill='%23ff2e54'/%3E%3C/svg%3E"
)

SHARED_CSS = """:root{--bg:#070b0e;--bg2:#0d151c;--surface:rgba(12,19,26,.82);--surface-hi:rgba(16,27,36,.92);--border:rgba(56,232,212,.17);--border-hi:rgba(56,232,212,.42);--text:#edf3f5;--muted:#8fa5af;--cyan:#38e8d4;--on-cyan:#041214;--crimson:#ff2e54;--amber:#f5b942;--cc:#6a9955;--sans:system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;--mono:ui-monospace,"SF Mono",SFMono-Regular,Menlo,Consolas,monospace;--rad:14px;--ease:cubic-bezier(.22,1,.36,1)}
[data-theme="light"]{--bg:#f2f6f7;--bg2:#e6eef0;--surface:rgba(255,255,255,.86);--surface-hi:rgba(255,255,255,.97);--border:rgba(0,115,105,.18);--border-hi:rgba(0,115,105,.45);--text:#0b151a;--muted:#47606b;--cyan:#007367;--on-cyan:#fff;--crimson:#d61f45;--amber:#b87800;--cc:#007000}
[data-dyslexia="1"]{--sans:"OpenDyslexic",system-ui,-apple-system,sans-serif;letter-spacing:.035em;word-spacing:.12em}
[data-dyslexia="1"] p,[data-dyslexia="1"] li{line-height:1.9;max-width:64ch}
*,*::before,*::after{box-sizing:border-box}
html{scroll-behavior:smooth;background:var(--bg);color:var(--text);font-family:var(--sans);line-height:1.65;-webkit-text-size-adjust:100%}
body{margin:0;min-height:100vh;background:radial-gradient(900px 540px at 10% -5%,rgba(56,232,212,.09),transparent 60%),radial-gradient(760px 460px at 92% 15%,rgba(255,46,84,.07),transparent 62%),var(--bg)}
[data-theme="light"] body{background:radial-gradient(900px 540px at 10% -5%,rgba(0,133,119,.08),transparent 60%),radial-gradient(760px 460px at 92% 15%,rgba(214,31,69,.06),transparent 62%),var(--bg)}
.skip{position:absolute;left:-9999px;top:0;background:var(--cyan);color:var(--on-cyan);padding:.6rem 1rem;font-weight:700;z-index:99}
.skip:focus{left:1rem;top:1rem;border-radius:8px}
a{color:var(--cyan);text-decoration:none}
a:hover{text-decoration:underline;text-underline-offset:3px}
:focus-visible{outline:2px solid var(--cyan);outline-offset:3px;border-radius:6px}
.wrap{max-width:860px;margin:0 auto;padding:0 clamp(1rem,3vw,2rem)}
header{position:sticky;top:0;z-index:20;backdrop-filter:blur(12px);-webkit-backdrop-filter:blur(12px);background:color-mix(in srgb,var(--bg) 82%,transparent);border-bottom:1px solid var(--border)}
.nav{display:flex;align-items:center;justify-content:space-between;gap:.6rem;min-height:56px;flex-wrap:wrap;padding:.45rem 0}
.brand{display:flex;align-items:center;gap:.5rem;font:700 .84rem/1 var(--mono);letter-spacing:.03em;color:var(--text)}
.cc{font:500 .92em/1.4 var(--mono);color:var(--cc)}
.dot{width:8px;height:8px;border-radius:50%;background:var(--cyan);box-shadow:0 0 10px var(--cyan);flex-shrink:0}
.links{display:flex;gap:1rem;align-items:center;font:500 .82rem/1 var(--mono)}
.links a{color:var(--muted)}
.links a:hover,.links a[aria-current="page"]{color:var(--cyan);text-decoration:none}
.ctrls{display:flex;gap:.35rem;align-items:center}
.ico-btn,.chip{font:600 .78rem/1 var(--mono);border-radius:9px;cursor:pointer;transition:border-color .16s,background .16s,color .16s}
.ico-btn{background:var(--surface);color:var(--text);border:1px solid var(--border);padding:.42rem .58rem;min-height:34px}
.ico-btn:hover,.ico-btn[aria-pressed="true"]{border-color:var(--cyan);color:var(--cyan)}
.chip{background:var(--surface);color:var(--muted);border:1px solid var(--border);padding:.42rem .72rem}
.chip:hover,.chip[aria-pressed="true"]{color:var(--on-cyan);background:var(--cyan);border-color:var(--cyan)}
.tag-row{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.75rem}
.tag{font:600 .7rem/1 var(--mono);padding:.3rem .5rem;border-radius:6px;background:rgba(56,232,212,.09);border:1px solid rgba(56,232,212,.22);color:var(--cyan)}
.tag.a{background:rgba(245,185,66,.1);border-color:rgba(245,185,66,.28);color:var(--amber)}
.tag.r{background:rgba(255,46,84,.1);border-color:rgba(255,46,84,.28);color:var(--crimson)}
footer{margin-top:3.5rem;padding:1.8rem 0 2.8rem;border-top:1px solid var(--border);color:var(--muted);font:500 .77rem/1.6 var(--mono)}
.foot{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:center}
@media(prefers-reduced-motion:reduce){*{animation:none!important;transition:none!important}html{scroll-behavior:auto}}"""

INDEX_EXTRA_CSS = """.hero{padding:clamp(2.2rem,6vh,3.8rem) 0 1.4rem}
.eyebrow{display:inline-flex;align-items:center;gap:.45rem;padding:.34rem .7rem;border-radius:999px;border:1px solid var(--border);background:var(--surface);font:600 .72rem/1.2 var(--mono);color:var(--cyan);margin-bottom:1rem}
h1{margin:0;font-size:clamp(1.9rem,4.8vw,3rem);line-height:1.08;letter-spacing:-.035em;font-weight:800}
.lead{margin:.9rem 0 0;max-width:62ch;color:var(--muted);font-size:1rem}
.filters{display:flex;flex-wrap:wrap;gap:.4rem;margin:1.5rem 0 1.2rem}
.nlist{display:flex;flex-direction:column;gap:1rem}
.ncard{background:var(--surface);border:1px solid var(--border);border-radius:var(--rad);padding:1.25rem;transition:border-color .2s}
.ncard:hover{border-color:var(--border-hi)}
.ncard.hide{display:none}
.nmeta{display:flex;flex-wrap:wrap;gap:.55rem;align-items:center;font:600 .74rem/1.3 var(--mono);color:var(--muted);margin-bottom:.5rem}
.ncard h2{margin:0 0 .5rem;font-size:clamp(1.15rem,2.4vw,1.38rem);line-height:1.25;letter-spacing:-.02em}
.ncard h2 a{color:var(--text)}
.ncard h2 a:hover{color:var(--cyan);text-decoration:none}
.ncard p{margin:0;color:var(--muted);font-size:.95rem}
.nlinks{display:flex;flex-wrap:wrap;gap:.9rem;margin-top:.95rem;font:600 .78rem/1 var(--mono);align-items:center}"""

ARTICLE_EXTRA_CSS = """.wrap{max-width:780px}
.crumbs{margin:1.6rem 0 .8rem;font:600 .76rem/1.4 var(--mono);color:var(--muted);display:flex;flex-wrap:wrap;gap:.5rem;align-items:center}
.art-head{padding-bottom:1.4rem;border-bottom:1px solid var(--border);margin-bottom:1.8rem}
.art-head h1{margin:0;font-size:clamp(1.7rem,4.2vw,2.45rem);line-height:1.14;letter-spacing:-.03em;font-weight:800}
.art-meta{display:flex;flex-wrap:wrap;gap:.65rem;align-items:center;margin-top:.95rem;font:600 .76rem/1.4 var(--mono);color:var(--muted)}
.toc{margin:0 0 1.8rem;padding:.9rem 1.1rem;border-radius:var(--rad);background:var(--surface);border:1px solid var(--border);font-size:.88rem}
.toc summary{cursor:pointer;font:600 .78rem/1.3 var(--mono);color:var(--cyan);text-transform:uppercase;letter-spacing:.06em}
.toc ol{margin:.65rem 0 0;padding-left:1.2rem;display:grid;gap:.3rem}
.prose{font-size:1.01rem;line-height:1.74}
.prose h2{margin:2.3rem 0 .8rem;font-size:clamp(1.25rem,2.6vw,1.55rem);line-height:1.25;letter-spacing:-.025em;padding-top:.3rem;border-top:1px solid var(--border)}
.prose h3{margin:1.6rem 0 .55rem;font-size:1.08rem;line-height:1.3;letter-spacing:-.015em;color:var(--text)}
.prose p{margin:0 0 1.05rem;color:color-mix(in srgb,var(--text) 90%,var(--muted))}
.prose strong{color:var(--text);font-weight:700}
.prose ul,.prose ol{margin:0 0 1.15rem;padding-left:1.35rem}
.prose li{margin-bottom:.45rem;color:color-mix(in srgb,var(--text) 90%,var(--muted))}
.prose code{font:500 .85em/1.4 var(--mono);padding:.14em .38em;border-radius:5px;background:rgba(56,232,212,.09);border:1px solid rgba(56,232,212,.16);color:var(--text)}
[data-theme="light"] .prose code{background:rgba(0,115,105,.08);border-color:rgba(0,115,105,.18)}
.prose pre{margin:1.1rem 0 1.3rem;padding:.95rem 1.1rem;border-radius:11px;background:rgba(4,9,13,.9);border:1px solid var(--border);overflow-x:auto}
[data-theme="light"] .prose pre{background:#0d171e}
.prose pre code{padding:0;border:0;background:none;color:#d6ecee;font-size:.82rem;line-height:1.55}
.prose blockquote{margin:1.1rem 0;padding:.7rem 1rem;border-left:3px solid var(--cyan);background:var(--surface);border-radius:0 10px 10px 0;color:var(--muted)}
.prose blockquote p:last-child{margin-bottom:0}
.prose .callout{margin:1.15rem 0 1.45rem;padding:.95rem 1.15rem;border-radius:11px;border:1px solid rgba(245,185,66,.42);border-left:4px solid var(--amber);background:linear-gradient(135deg,rgba(245,158,11,.15),rgba(245,185,66,.08))}
[data-theme="light"] .prose .callout{border-color:rgba(184,120,0,.38);background:linear-gradient(135deg,rgba(245,158,11,.16),rgba(251,191,36,.10))}
.prose .callout-title{margin:0 0 .55rem;font:700 .78rem/1.35 var(--mono);letter-spacing:.04em;text-transform:uppercase;color:var(--amber)}
.prose .callout p:last-child{margin-bottom:0}
.tbl-wrap{margin:1.1rem 0 1.35rem;overflow-x:auto;border:1px solid var(--border);border-radius:11px;background:var(--surface)}
.prose table{width:100%;border-collapse:collapse;font-size:.86rem;line-height:1.45}
.prose th,.prose td{padding:.62rem .78rem;border-bottom:1px solid var(--border);text-align:left;vertical-align:top}
.prose th{font:700 .74rem/1.3 var(--mono);text-transform:uppercase;letter-spacing:.05em;color:var(--cyan);background:rgba(56,232,212,.05)}
.prose tr:last-child td{border-bottom:0}
.prose td.num,.prose th.num{text-align:right;font-variant-numeric:tabular-nums;white-space:nowrap}
.art-nav{margin-top:2.4rem;padding-top:1.2rem;border-top:1px solid var(--border);display:flex;justify-content:space-between;flex-wrap:wrap;gap:.8rem;font:600 .8rem/1.4 var(--mono)}"""

THEME_JS = """(()=>{const r=document.documentElement;let dysLoaded=false;
function loadDys(){if(dysLoaded)return;dysLoaded=true;['400','700'].forEach(w=>{const l=document.createElement('link');l.rel='stylesheet';l.href=`https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic@5/${w}.css`;document.head.appendChild(l);});}
function setTheme(t){r.dataset.theme=t;localStorage.setItem('theme',t);const m=document.querySelector('meta[name="theme-color"]');if(m)m.content=t==='light'?'#f2f6f7':'#070b0e';const b=document.getElementById('btn-theme');if(b)b.textContent=t==='light'?'☾':'◐';}
function setDys(on){r.dataset.dyslexia=on?'1':'0';localStorage.setItem('dyslexia',on?'1':'0');const b=document.getElementById('btn-dys');if(b)b.setAttribute('aria-pressed',String(on));if(on)loadDys();}
setTheme(localStorage.getItem('theme')||(matchMedia('(prefers-color-scheme: light)').matches?'light':'dark'));
setDys(localStorage.getItem('dyslexia')==='1');
document.getElementById('btn-theme')?.addEventListener('click',()=>setTheme(r.dataset.theme==='dark'?'light':'dark'));
document.getElementById('btn-dys')?.addEventListener('click',()=>setDys(r.dataset.dyslexia!=='1'));"""

ARTICLE_LANG_JS = """(()=>{
async function swapLanguage(a,e){
  e.preventDefault();
  if(a.dataset.loading)return;
  a.dataset.loading='1';a.setAttribute('aria-busy','true');
  const y=window.scrollY;
  try{
    const res=await fetch(a.href,{credentials:'same-origin'});
    if(!res.ok)throw new Error('Language fetch failed');
    const next=new DOMParser().parseFromString(await res.text(),'text/html');
    const lang=next.documentElement.lang;
    document.documentElement.lang=lang;document.title=next.title;
    localStorage.setItem('lang',lang);
    document.querySelector('main').replaceWith(next.querySelector('main'));
    const brand=next.querySelector('.brand');
    if(brand)document.querySelector('.brand').href=brand.href;
    document.querySelector('nav.links').innerHTML=next.querySelector('nav.links').innerHTML;
    document.querySelector('footer .foot').innerHTML=next.querySelector('footer .foot').innerHTML;
    document.querySelector('.skip').textContent=next.querySelector('.skip').textContent;
    const toggle=next.querySelector('.ctrls a[hreflang]');
    document.querySelector('.ctrls a[hreflang]').replaceWith(toggle);
    ['btn-theme','btn-dys'].forEach(id=>{
      const cur=document.getElementById(id),n=next.getElementById(id);
      if(cur&&n)cur.setAttribute('aria-label',n.getAttribute('aria-label'));
    });
    const canonical=next.querySelector('link[rel="canonical"]');
    document.querySelector('link[rel="canonical"]').href=canonical.href;
    ['description','og:url','og:title','og:description','twitter:title','twitter:description'].forEach(name=>{
      const sel=`meta[name="${name}"],meta[property="${name}"]`;
      const cur=document.querySelector(sel),n=next.querySelector(sel);
      if(cur&&n)cur.setAttribute('content',n.getAttribute('content'));
    });
    const raw=document.querySelector('link[type="text/markdown"]'),nextRaw=next.querySelector('link[type="text/markdown"]');
    if(raw&&nextRaw)raw.title=nextRaw.title;
    document.querySelector('script[type="application/ld+json"]').textContent=next.querySelector('script[type="application/ld+json"]').textContent;
    history.replaceState({lang},'',a.href);
    window.scrollTo({top:y,behavior:'instant'});
    requestAnimationFrame(()=>window.scrollTo({top:y,behavior:'instant'}));
  }catch{location.href=a.href;}
}
document.addEventListener('click',e=>{
  const a=e.target.closest('.ctrls a[hreflang]');
  if(!a||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
  swapLanguage(a,e);
});
})();"""


def parse_frontmatter(raw: str) -> tuple[dict, str]:
    if not raw.startswith("---\n"):
        raise ValueError("Missing YAML frontmatter opening '---'")
    end = raw.find("\n---\n", 4)
    if end == -1:
        raise ValueError("Missing YAML frontmatter closing '---'")
    fm_text = raw[4:end]
    body = raw[end + 5 :].strip()

    meta: dict = {}
    cur_list_key: str | None = None
    for line in fm_text.splitlines():
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        if line.startswith("  - ") or line.startswith("- "):
            if cur_list_key is None:
                raise ValueError(f"List item without key: {line}")
            val = line.split("- ", 1)[1].strip().strip('"').strip("'")
            meta[cur_list_key].append(val)
            continue
        cur_list_key = None
        if ":" not in line:
            raise ValueError(f"Malformed frontmatter line: {line}")
        k, v = line.split(":", 1)
        k = k.strip()
        v = v.strip()
        if not v:
            meta[k] = []
            cur_list_key = k
        else:
            if (v.startswith('"') and v.endswith('"')) or (v.startswith("'") and v.endswith("'")):
                v = v[1:-1]
            meta[k] = v
    return meta, body


def slugify(text: str) -> str:
    s = re.sub(r"`([^`]*)`", r"\1", text)
    s = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", s)
    s = s.translate(str.maketrans("ıİğĞüÜşŞöÖçÇ", "iigguussoocc")).lower()
    s = re.sub(r"[^a-z0-9]+", "-", s).strip("-")
    return s or "section"


def render_inline(text: str) -> str:
    tokens: list[str] = []

    def stash(snippet: str) -> str:
        idx = len(tokens)
        tokens.append(snippet)
        return f"\x00TOK{idx}\x00"

    # 1. Protect inline code spans first
    def repl_code(m: re.Match) -> str:
        return stash(f"<code>{html.escape(m.group(1))}</code>")

    s = re.sub(r"`([^`]+)`", repl_code, text)

    # 2. Protect Markdown links [label](url)
    def repl_link(m: re.Match) -> str:
        label_raw, url_raw = m.group(1), m.group(2).strip()
        label_html = render_inline_no_links(label_raw)
        url_esc = html.escape(url_raw, quote=True)
        ext = ' target="_blank" rel="noreferrer noopener"' if url_raw.startswith(("http://", "https://")) else ""
        return stash(f'<a href="{url_esc}"{ext}>{label_html}</a>')

    s = re.sub(r"\[([^\]]+)\]\(([^)]+)\)", repl_link, s)

    # 3. Escape remaining text, then apply bold & italic
    s = html.escape(s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", s)

    # 4. Restore stashed HTML in reverse order (links may wrap earlier inline code tokens)
    for idx in range(len(tokens) - 1, -1, -1):
        s = s.replace(f"\x00TOK{idx}\x00", tokens[idx])
    assert "\x00" not in s, f"Unresolved inline token in: {s!r}"
    return s


def render_inline_no_links(text: str) -> str:
    tokens: list[str] = []

    def repl_code(m: re.Match) -> str:
        idx = len(tokens)
        tokens.append(f"<code>{html.escape(m.group(1))}</code>")
        return f"\x00COD{idx}\x00"

    s = re.sub(r"`([^`]+)`", repl_code, text)
    s = html.escape(s)
    s = re.sub(r"\*\*([^*]+)\*\*", r"<strong>\1</strong>", s)
    s = re.sub(r"(?<!\*)\*([^*]+)\*(?!\*)", r"<em>\1</em>", s)
    for idx, snippet in enumerate(tokens):
        s = s.replace(f"\x00COD{idx}\x00", snippet)
    return s


def split_table_row(line: str) -> list[str]:
    stripped = line.strip()
    if stripped.startswith("|"):
        stripped = stripped[1:]
    if stripped.endswith("|"):
        stripped = stripped[:-1]
    return [c.strip() for c in stripped.split("|")]


def is_table_sep(line: str) -> bool:
    cells = split_table_row(line)
    return bool(cells) and all(re.fullmatch(r":?-{3,}:?", c) for c in cells)


def render_markdown(md: str) -> tuple[str, list[tuple[str, str]]]:
    lines = md.splitlines()
    out: list[str] = []
    toc: list[tuple[str, str]] = []
    used_ids: set[str] = set()
    i = 0
    n = len(lines)

    def unique_id(base: str) -> str:
        cand = base
        k = 2
        while cand in used_ids:
            cand = f"{base}-{k}"
            k += 1
        used_ids.add(cand)
        return cand

    while i < n:
        line = lines[i]
        stripped = line.strip()

        if not stripped:
            i += 1
            continue

        # Fenced code block
        if stripped.startswith("```"):
            lang = stripped[3:].strip()
            code_lines: list[str] = []
            i += 1
            while i < n and not lines[i].strip().startswith("```"):
                code_lines.append(lines[i])
                i += 1
            i += 1  # skip closing ```
            cls = f' class="language-{html.escape(lang, quote=True)}"' if lang else ""
            out.append(f"<pre><code{cls}>{html.escape(chr(10).join(code_lines))}</code></pre>")
            continue

        # Heading
        m_h = re.match(r"^(#{1,4})\s+(.*)$", stripped)
        if m_h:
            level = len(m_h.group(1))
            raw_title = m_h.group(2).strip()
            hid = unique_id(slugify(raw_title))
            if level == 2:
                toc.append((hid, render_inline_no_links(raw_title)))
            out.append(f'<h{level} id="{hid}">{render_inline(raw_title)}</h{level}>')
            i += 1
            continue

        # Horizontal rule
        if re.fullmatch(r"(-{3,}|\*{3,})", stripped):
            out.append("<hr>")
            i += 1
            continue

        # Table
        if "|" in line and i + 1 < n and "|" in lines[i + 1] and is_table_sep(lines[i + 1]):
            headers = split_table_row(line)
            seps = split_table_row(lines[i + 1])
            aligns = ["num" if s.endswith(":") and not s.startswith(":") else "" for s in seps]
            ledger_headers = ("Cloud cost in the session ledger", "Oturum defterindeki bulut maliyeti")
            table_class = ' class="ledger-table"' if any(h in ledger_headers for h in headers) else ""
            i += 2
            rows: list[list[str]] = []
            while i < n and lines[i].strip() and "|" in lines[i]:
                rows.append(split_table_row(lines[i]))
                i += 1
            ths = "".join(
                f'<th{f" class=\"{aligns[idx]}\"" if idx < len(aligns) and aligns[idx] else ""}>{render_inline(c)}</th>'
                for idx, c in enumerate(headers)
            )
            trs = []
            for row in rows:
                tds = "".join(
                    f'<td{f" class=\"{aligns[idx]}\"" if idx < len(aligns) and aligns[idx] else ""}>{render_inline(c)}</td>'
                    for idx, c in enumerate(row)
                )
                trs.append(f"<tr>{tds}</tr>")
            out.append(
                '<div class="tbl-wrap"><table' + table_class + '><thead><tr>'
                + ths
                + "</tr></thead><tbody>"
                + "".join(trs)
                + "</tbody></table></div>"
            )
            continue

        # Blockquote / Callout alert (> [!WARNING] Optional title)
        if stripped.startswith(">"):
            q_lines: list[str] = []
            while i < n and lines[i].strip().startswith(">"):
                q_lines.append(re.sub(r"^>\s?", "", lines[i].strip()))
                i += 1
            callout_m = re.match(r"^\[!(WARNING|NOTE|TIP)\](?:\s+(.*))?$", q_lines[0]) if q_lines else None
            if callout_m:
                kind = callout_m.group(1).lower()
                title_txt = (callout_m.group(2) or kind.title()).strip()
                body_lines = q_lines[1:]
            else:
                kind = ""
                title_txt = ""
                body_lines = q_lines
            paras: list[list[str]] = []
            cur_p: list[str] = []
            for ql in body_lines:
                if not ql.strip():
                    if cur_p:
                        paras.append(cur_p)
                        cur_p = []
                else:
                    cur_p.append(ql)
            if cur_p:
                paras.append(cur_p)
            inner_html = "".join(f"<p>{render_inline(' '.join(p))}</p>" for p in paras)
            if callout_m:
                cls = "warn" if kind == "warning" else kind
                prefix = "⚠ " if kind == "warning" else ""
                out.append(
                    f'<aside class="callout {cls}" role="note">'
                    f'<p class="callout-title">{prefix}{render_inline(title_txt)}</p>'
                    f"{inner_html}</aside>"
                )
            else:
                out.append(f"<blockquote>{inner_html}</blockquote>")
            continue

        # Unordered list
        if re.match(r"^[-*]\s+", stripped):
            items: list[str] = []
            while i < n and re.match(r"^[-*]\s+", lines[i].strip()):
                items.append(f"<li>{render_inline(re.sub(r'^[-*]\s+', '', lines[i].strip()))}</li>")
                i += 1
            out.append("<ul>" + "".join(items) + "</ul>")
            continue

        # Ordered list
        if re.match(r"^\d+\.\s+", stripped):
            items = []
            while i < n and re.match(r"^\d+\.\s+", lines[i].strip()):
                items.append(f"<li>{render_inline(re.sub(r'^\d+\.\s+', '', lines[i].strip()))}</li>")
                i += 1
            out.append("<ol>" + "".join(items) + "</ol>")
            continue

        # Paragraph
        p_lines: list[str] = []
        while i < n:
            cur = lines[i].strip()
            if (
                not cur
                or cur.startswith(("```", "#", ">"))
                or re.match(r"^[-*]\s+", cur)
                or re.match(r"^\d+\.\s+", cur)
                or (("|" in lines[i]) and i + 1 < n and "|" in lines[i + 1] and is_table_sep(lines[i + 1]))
            ):
                break
            p_lines.append(cur)
            i += 1
        out.append(f"<p>{render_inline(' '.join(p_lines))}</p>")

    return "\n".join(out), toc


def build_article_html(
    note: dict,
    body_html: str,
    toc: list[tuple[str, str]],
    prev_n: dict | None,
    next_n: dict | None,
    lang: str = "en",
) -> str:
    is_tr = lang == "tr"
    ledger_css = (
        "\n.prose .ledger-table td.num{white-space:normal;text-align:left}"
        if 'class="ledger-table"' in body_html
        else ""
    )
    slug = note["slug"]
    title = note["title"]
    summary = note["summary"]
    date = note["date"]
    en_url = f"{SITE_URL}/notes/{slug}/"
    tr_url = f"{en_url}tr/"
    url = tr_url if is_tr else en_url
    home_href = "../../../" if is_tr else "../../"
    notes_href = "../../" if is_tr else "../"
    tags = note.get("tags", [])
    project = note.get("project", "")
    repo = note.get("repo", "")
    arxiv = note.get("arxiv", "")
    alphaxiv = note.get("alphaxiv", "")
    zenodo = note.get("zenodo", "")
    reading_time = note.get("reading_time", "")
    labels = {
        "en": {
            "skip": "Skip to content", "portfolio": "Portfolio", "all_notes": "All Notes",
            "markdown": "Markdown", "repo": "Repo ↗", "raw": "raw .md", "home": "Home",
            "lab_notes": "Lab Notes", "note_nav": "Note navigation", "adjacent": "Adjacent notes",
            "all_lab_notes": "← All Lab Notes", "plain": "Plain HTML &amp; CSS",
            "raw_markdown": "Raw Markdown", "theme": "Toggle theme", "dys": "Toggle dyslexia reading mode",
            "contents": f"Contents ({len(toc)} sections)", "lab": "lab",
        },
        "tr": {
            "skip": "İçeriğe geç", "portfolio": "Portföy", "all_notes": "Tüm Notlar",
            "markdown": "Markdown", "repo": "Depo ↗", "raw": "ham .md", "home": "Ana sayfa",
            "lab_notes": "Laboratuvar Notları", "note_nav": "Not gezinmesi", "adjacent": "Komşu notlar",
            "all_lab_notes": "← Tüm Laboratuvar Notları", "plain": "Düz HTML &amp; CSS",
            "raw_markdown": "Ham Markdown", "theme": "Temayı değiştir", "dys": "Disleksi okuma modunu değiştir",
            "contents": f"İçindekiler ({len(toc)} bölüm)", "lab": "tezgâh",
        },
    }[lang]

    ld = {
        "@context": "https://schema.org",
        "@type": "TechArticle",
        "headline": title,
        "description": summary,
        "datePublished": date,
        "dateModified": date,
        "url": url,
        "inLanguage": lang,
        "keywords": tags,
        "author": {"@id": f"{SITE_URL}/#person"},
        "publisher": {"@id": f"{SITE_URL}/#person"},
    }

    meta_bits = [f'<time datetime="{html.escape(date)}">{html.escape(date)}</time>']
    if reading_time:
        meta_bits.append(f"<span>{html.escape(reading_time)}</span>")
    if project:
        meta_bits.append(f'<span class="tag a">{labels["lab"]}: {html.escape(project)}</span>')
    if repo:
        meta_bits.append(f'<a href="{html.escape(repo, quote=True)}" target="_blank" rel="noreferrer noopener">{labels["repo"]}</a>')
    if arxiv:
        meta_bits.append(f'<a href="{html.escape(arxiv, quote=True)}" target="_blank" rel="noreferrer noopener">arXiv ↗</a>')
    if alphaxiv:
        meta_bits.append(f'<a href="{html.escape(alphaxiv, quote=True)}" target="_blank" rel="noreferrer noopener">alphaXiv ↗</a>')
    if zenodo:
        meta_bits.append(f'<a href="{html.escape(zenodo, quote=True)}" target="_blank" rel="noreferrer noopener">Zenodo ↗</a>')
    meta_bits.append(f'<a href="index.md">{labels["raw"]}</a>')

    tags_html = "".join(f'<span class="tag">#{html.escape(t)}</span>' for t in tags)

    toc_html = ""
    if len(toc) >= 3:
        lis = "".join(f'<li><a href="#{hid}">{lbl}</a></li>' for hid, lbl in toc)
        toc_html = f'<details class="toc"><summary>{labels["contents"]}</summary><ol>{lis}</ol></details>'

    def adjacent_link(n: dict, arrow: str) -> str:
        translated = is_tr and n.get("has_tr")
        href = f'{notes_href}{html.escape(n["slug"])}/' + ("tr/" if translated else "")
        adjacent_title = n.get("title_tr", n["title"]) if translated else n["title"]
        if arrow == "←":
            return f'<a href="{href}">{arrow} {html.escape(adjacent_title)}</a>'
        return f'<a href="{href}">{html.escape(adjacent_title)} {arrow}</a>'

    nav_links = [f'<a href="{notes_href}">{labels["all_lab_notes"]}</a>']
    if prev_n:
        nav_links.append(adjacent_link(prev_n, "←"))
    if next_n:
        nav_links.append(adjacent_link(next_n, "→"))
    nav_links.append(f'<a href="{home_href}">{labels["portfolio"]} ↗</a>')

    language_links = ""
    language_toggle = ""
    if note.get("has_tr"):
        language_links = f'<link rel="alternate" hreflang="en" href="{en_url}">\n<link rel="alternate" hreflang="tr" href="{tr_url}">'
        if is_tr:
            language_toggle = '<a class="ico-btn" href="../" hreflang="en" lang="en" aria-label="Read in English">EN</a>'
        else:
            language_toggle = '<a class="ico-btn" href="tr/" hreflang="tr" lang="tr" aria-label="Türkçe oku">TR</a>'

    return f"""<!DOCTYPE html>
<html lang="{lang}" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#070b0e">
<meta name="description" content="{html.escape(summary, quote=True)}">
<link rel="canonical" href="{url}">
{language_links}
<link rel="alternate" type="text/markdown" href="index.md" title="{labels["raw_markdown"]}">
<meta property="og:type" content="article">
<meta property="og:url" content="{url}">
<meta property="og:site_name" content="Can Göloğlu">
<meta property="og:title" content="{html.escape(title, quote=True)}">
<meta property="og:description" content="{html.escape(summary, quote=True)}">
<meta property="og:image" content="{SITE_URL}/logo512.png">
<meta property="article:published_time" content="{html.escape(date, quote=True)}">
<meta name="twitter:card" content="summary">
<meta name="twitter:title" content="{html.escape(title, quote=True)}">
<meta name="twitter:description" content="{html.escape(summary, quote=True)}">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<script async src="{home_href}js/analytics.js"></script>
<link rel="icon" href="{FAVICON_HREF}">
<title>{html.escape(title)} — Can Göloğlu</title>
<style>
{SHARED_CSS}
{ARTICLE_EXTRA_CSS}{ledger_css}
</style>
</head>
<body>
<a class="skip" href="#main">{labels["skip"]}</a>
<header>
  <div class="wrap nav">
    <a class="brand" href="{home_href}"><span class="dot" aria-hidden="true"></span><span>CAN.GÖLOĞLU <span class="cc">// NOTES</span></span></a>
    <nav class="links" aria-label="{labels["note_nav"]}">
      <a href="{home_href}">{labels["portfolio"]}</a>
      <a href="{notes_href}">{labels["all_notes"]}</a>
      <a href="index.md">{labels["markdown"]}</a>
    </nav>
    <div class="ctrls">
      <button class="ico-btn" id="btn-theme" type="button" aria-label="{labels["theme"]}">◐</button>
      <button class="ico-btn" id="btn-dys" type="button" aria-pressed="false" aria-label="{labels["dys"]}">Aa</button>
{language_toggle}
    </div>
  </div>
</header>
<main id="main" class="wrap" tabindex="-1">
  <div class="crumbs"><a href="{home_href}">{labels["home"]}</a><span>/</span><a href="{notes_href}">{labels["lab_notes"]}</a><span>/</span><span>{html.escape(slug)}</span></div>
  <article>
    <div class="art-head">
      <h1>{html.escape(title)}</h1>
      <div class="art-meta">{" · ".join(meta_bits)}</div>
      <div class="tag-row">{tags_html}</div>
    </div>
    {toc_html}
    <div class="prose">
{body_html}
    </div>
  </article>
  <nav class="art-nav" aria-label="{labels["adjacent"]}">
    {"".join(nav_links)}
  </nav>
</main>
<footer>
  <div class="wrap foot">
    <span>© 2026 Can Göloğlu · {labels["plain"]} · <a href="index.md">{labels["raw_markdown"]}</a></span>
    <span><a href="{notes_href}">← {labels["lab_notes"]}</a> · <a href="{home_href}">{labels["portfolio"]} ↗</a></span>
  </div>
</footer>
<script>{THEME_JS}}})();</script>
<script>{ARTICLE_LANG_JS}</script>
</body>
</html>
"""


def build_index_html(notes: list[dict]) -> str:
    all_tags: list[str] = []
    for n in notes:
        for t in n.get("tags", []):
            if t not in all_tags:
                all_tags.append(t)

    chips = [f'<button class="chip" type="button" data-tag="all" aria-pressed="true" data-i18n="all">All ({len(notes)})</button>']
    for t in all_tags:
        chips.append(f'<button class="chip" type="button" data-tag="{html.escape(t, quote=True)}" aria-pressed="false">#{html.escape(t)}</button>')

    cards: list[str] = []
    for n in notes:
        slug = n["slug"]
        tags = n.get("tags", [])
        tag_attr = " ".join(tags)
        href_en = html.escape(f"{slug}/", quote=True)
        href_tr = html.escape(f"{slug}/tr/" if n.get("has_tr") else f"{slug}/", quote=True)
        md_href_en = html.escape(f"{slug}/index.md", quote=True)
        md_href_tr = html.escape(f"{slug}/tr/index.md" if n.get("has_tr") else f"{slug}/index.md", quote=True)
        title_en = html.escape(n["title"])
        title_tr = html.escape(n.get("title_tr") or n["title"])
        meta_parts = [f'<time datetime="{html.escape(n["date"])}">{html.escape(n["date"])}</time>']
        if n.get("reading_time"):
            rt_en = html.escape(n["reading_time"])
            rt_tr = html.escape(n.get("reading_time_tr") or n["reading_time"])
            meta_parts.append(f'<span data-en="{rt_en}" data-tr="{rt_tr}">{rt_en}</span>')
        if n.get("project"):
            meta_parts.append(f'<span class="tag a">lab: {html.escape(n["project"])}</span>')
        else:
            meta_parts.append('<span class="tag">standalone</span>')

        tag_pills = "".join(f'<span class="tag">#{html.escape(t)}</span>' for t in tags)
        links = [f'<a href="{href_en}" data-i18n="read" data-href-en="{href_en}" data-href-tr="{href_tr}">Read note →</a>']
        if n.get("repo"):
            links.append(f'<a href="{html.escape(n["repo"], quote=True)}" target="_blank" rel="noreferrer noopener">GitHub ↗</a>')
        if n.get("arxiv"):
            links.append(f'<a href="{html.escape(n["arxiv"], quote=True)}" target="_blank" rel="noreferrer noopener">arXiv ↗</a>')
        if n.get("alphaxiv"):
            links.append(f'<a href="{html.escape(n["alphaxiv"], quote=True)}" target="_blank" rel="noreferrer noopener">alphaXiv ↗</a>')
        if n.get("zenodo"):
            links.append(f'<a href="{html.escape(n["zenodo"], quote=True)}" target="_blank" rel="noreferrer noopener">Zenodo ↗</a>')
        links.append(f'<a href="{md_href_en}" data-href-en="{md_href_en}" data-href-tr="{md_href_tr}">raw .md</a>')

        sum_en = html.escape(n["summary"])
        sum_tr = html.escape(n.get("summary_tr") or n["summary"])
        cards.append(
            f'<article class="ncard" data-tags="{html.escape(tag_attr, quote=True)}">'
            f'<div class="nmeta">{" · ".join(meta_parts)}</div>'
            f'<h2><a href="{href_en}" data-en="{title_en}" data-tr="{title_tr}" data-href-en="{href_en}" data-href-tr="{href_tr}">{title_en}</a></h2>'
            f'<p data-en="{sum_en}" data-tr="{sum_tr}">{sum_en}</p>'
            f'<div class="tag-row">{tag_pills}</div>'
            f'<div class="nlinks">{"".join(links)}</div>'
            f"</article>"
        )

    idx_js = THEME_JS + """
const I18N={
  en:{title:'Lab Notes — Can Göloğlu',eyebrow:'FIELD NOTES & BENCH LOGS',h1:'Lab Notes',lead:'Write-ups from the home lab: real measurements, harness failures, and the occasional wiki question that turns into a research paper. Some belong to portfolio projects; others are standalone notes.',nav_home:'Portfolio',nav_notes:'Lab Notes',all:'All ('+""" + str(len(notes)) + """+')',read:'Read note →',lang_btn:'TR'},
  tr:{title:'Laboratuvar Notları — Can Göloğlu',eyebrow:'SAHA NOTLARI & TEZGÂH KAYITLARI',h1:'Laboratuvar Notları',lead:'Ev laboratuvarından yazılar: gerçek ölçümler, bozulan doğrulama düzenekleri ve ara sıra araştırma makalesine dönüşen wiki soruları. Bazıları portföydeki projelere bağlı, bazıları bağımsız notlar.',nav_home:'Portföy',nav_notes:'Notlar',all:'Tümü ('+""" + str(len(notes)) + """+')',read:'Notu oku →',lang_btn:'EN'}
};
let lang=localStorage.getItem('lang')||(navigator.language?.toLowerCase().startsWith('tr')?'tr':'en');
if(!I18N[lang])lang='en';
function applyLang(l){lang=l;localStorage.setItem('lang',l);r.lang=l;const d=I18N[l];document.title=d.title;
  document.querySelectorAll('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(d[k]!==undefined)el.textContent=d[k];});
  document.querySelectorAll('[data-en]').forEach(el=>{el.textContent=l==='tr'?(el.dataset.tr||el.dataset.en):el.dataset.en;});
  document.querySelectorAll('[data-href-en]').forEach(el=>{el.href=l==='tr'?(el.dataset.hrefTr||el.dataset.hrefEn):el.dataset.hrefEn;});
  const bl=document.getElementById('btn-lang');if(bl)bl.textContent=d.lang_btn;
}
document.getElementById('btn-lang')?.addEventListener('click',()=>applyLang(lang==='en'?'tr':'en'));
const chips=Array.from(document.querySelectorAll('.filters .chip'));
const cards=Array.from(document.querySelectorAll('.ncard'));
chips.forEach(c=>c.addEventListener('click',()=>{const t=c.dataset.tag;chips.forEach(x=>x.setAttribute('aria-pressed',String(x===c)));cards.forEach(card=>{const list=(card.dataset.tags||'').split(' ');card.classList.toggle('hide',t!=='all'&&!list.includes(t));});}));
applyLang(lang);})();"""

    return f"""<!DOCTYPE html>
<html lang="en" data-theme="dark">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="theme-color" content="#070b0e">
<meta name="description" content="Home lab notes by Can Göloğlu: empirical benchmarks, local LLM harnesses, and research origin stories.">
<link rel="canonical" href="{SITE_URL}/notes/">
<meta property="og:type" content="website">
<meta property="og:url" content="{SITE_URL}/notes/">
<meta property="og:site_name" content="Can Göloğlu">
<meta property="og:title" content="Lab Notes — Can Göloğlu">
<meta property="og:description" content="Home lab notes: empirical benchmarks, local LLM harnesses, and research origin stories.">
<meta property="og:image" content="{SITE_URL}/logo512.png">
<script async src="../js/analytics.js"></script>
<link rel="icon" href="{FAVICON_HREF}">
<title>Lab Notes — Can Göloğlu</title>
<style>
{SHARED_CSS}
{INDEX_EXTRA_CSS}
</style>
</head>
<body>
<a class="skip" href="#main">Skip to content</a>
<header>
  <div class="wrap nav">
    <a class="brand" href="../"><span class="dot" aria-hidden="true"></span><span>CAN.GÖLOĞLU <span class="cc">// NOTES</span></span></a>
    <nav class="links" aria-label="Notes navigation">
      <a href="../" data-i18n="nav_home">Portfolio</a>
      <a href="./" aria-current="page" data-i18n="nav_notes">Lab Notes</a>
      <a href="manifest.json">JSON</a>
    </nav>
    <div class="ctrls">
      <button class="ico-btn" id="btn-theme" type="button" aria-label="Toggle theme">◐</button>
      <button class="ico-btn" id="btn-dys" type="button" aria-pressed="false" aria-label="Toggle dyslexia reading mode">Aa</button>
      <button class="ico-btn" id="btn-lang" type="button" aria-label="Switch language">TR</button>
    </div>
  </div>
</header>
<main id="main" class="wrap" tabindex="-1">
  <section class="hero">
    <div class="eyebrow"><span class="dot" aria-hidden="true"></span><span data-i18n="eyebrow">FIELD NOTES &amp; BENCH LOGS</span></div>
    <h1 data-i18n="h1">Lab Notes</h1>
    <p class="lead" data-i18n="lead">Write-ups from the home lab: real measurements, harness failures, and the occasional wiki question that turns into a research paper. Some belong to portfolio projects; others are standalone notes.</p>
  </section>
  <div class="filters" role="group" aria-label="Filter notes by tag">
    {"".join(chips)}
  </div>
  <section class="nlist" aria-label="Published lab notes">
    {"".join(cards)}
  </section>
</main>
<footer>
  <div class="wrap foot">
    <span>© 2026 Can Göloğlu · 0 npm packages · static HTML + raw Markdown</span>
    <span><a href="../">← Back to portfolio</a></span>
  </div>
</footer>
<script>{idx_js}</script>
</body>
</html>
"""


def main() -> int:
    if not SRC_DIR.is_dir():
        print(f"Error: source directory {SRC_DIR} does not exist.", file=sys.stderr)
        return 1

    md_files = sorted(path for path in SRC_DIR.glob("*.md") if not path.name.endswith(".tr.md"))
    if not md_files:
        print(f"Error: no Markdown files found in {SRC_DIR}.", file=sys.stderr)
        return 1

    parsed: list[tuple[dict, str, str]] = []
    translations: dict[str, tuple[dict, str, str]] = {}
    seen_slugs: set[str] = set()
    for path in md_files:
        raw = path.read_text(encoding="utf-8")
        meta, body = parse_frontmatter(raw)
        for req in ("title", "date", "summary"):
            if not meta.get(req):
                raise ValueError(f"{path.name}: missing required frontmatter '{req}'")
        slug = meta.get("slug") or path.stem
        if slug in seen_slugs:
            raise ValueError(f"Duplicate slug: {slug}")
        seen_slugs.add(slug)
        meta["slug"] = slug
        if not isinstance(meta.get("tags"), list):
            meta["tags"] = []

        tr_path = path.with_name(f"{path.stem}.tr.md")
        meta["has_tr"] = tr_path.exists()
        if tr_path.exists():
            tr_raw = tr_path.read_text(encoding="utf-8")
            tr_meta, tr_body = parse_frontmatter(tr_raw)
            for req in ("title", "date", "summary"):
                if not tr_meta.get(req):
                    raise ValueError(f"{tr_path.name}: missing required frontmatter '{req}'")
            if (tr_meta.get("slug") or tr_path.stem.removesuffix(".tr")) != slug:
                raise ValueError(f"{tr_path.name}: translation slug must match {slug}")
            if tr_meta["date"] != meta["date"]:
                raise ValueError(f"{tr_path.name}: translation date must match {path.name}")
            tr_meta["slug"] = slug
            tr_meta["has_tr"] = True
            if not isinstance(tr_meta.get("tags"), list):
                tr_meta["tags"] = meta["tags"]
            for key in ("project", "repo", "arxiv", "alphaxiv", "zenodo"):
                tr_meta.setdefault(key, meta.get(key, ""))
            translations[slug] = (tr_meta, tr_body, tr_raw)
            meta["title_tr"] = tr_meta["title"]
            meta["summary_tr"] = tr_meta["summary"]
            meta["reading_time_tr"] = tr_meta.get("reading_time", "")
        parsed.append((meta, body, raw))

    # Sort newest first, then by slug
    parsed.sort(key=lambda item: (item[0]["date"], item[0]["slug"]), reverse=True)

    # Rebuild output directory cleanly
    if OUT_DIR.exists():
        shutil.rmtree(OUT_DIR)
    OUT_DIR.mkdir(parents=True, exist_ok=True)

    manifest: list[dict] = []
    for idx, (meta, body, raw) in enumerate(parsed):
        slug = meta["slug"]
        note_dir = OUT_DIR / slug
        note_dir.mkdir(parents=True, exist_ok=True)

        body_html, toc = render_markdown(body)
        prev_n = parsed[idx + 1][0] if idx + 1 < len(parsed) else None
        next_n = parsed[idx - 1][0] if idx > 0 else None
        article_html = build_article_html(meta, body_html, toc, prev_n, next_n)
        (note_dir / "index.html").write_text(article_html, encoding="utf-8")
        (note_dir / "index.md").write_text(raw, encoding="utf-8")

        if slug in translations:
            tr_meta, tr_body, tr_raw = translations[slug]
            tr_body_html, tr_toc = render_markdown(tr_body)
            tr_article_html = build_article_html(tr_meta, tr_body_html, tr_toc, prev_n, next_n, lang="tr")
            tr_dir = note_dir / "tr"
            tr_dir.mkdir(parents=True, exist_ok=True)
            (tr_dir / "index.html").write_text(tr_article_html, encoding="utf-8")
            (tr_dir / "index.md").write_text(tr_raw, encoding="utf-8")

        manifest.append(
            {
                "title": meta["title"],
                "title_tr": meta.get("title_tr", meta["title"]),
                "slug": slug,
                "url": f"notes/{slug}/",
                "url_tr": f"notes/{slug}/tr/" if meta.get("has_tr") else f"notes/{slug}/",
                "md_url": f"notes/{slug}/index.md",
                "md_url_tr": f"notes/{slug}/tr/index.md" if meta.get("has_tr") else f"notes/{slug}/index.md",
                "date": meta["date"],
                "summary": meta["summary"],
                "summary_tr": meta.get("summary_tr", meta["summary"]),
                "tags": meta.get("tags", []),
                "project": meta.get("project", ""),
                "repo": meta.get("repo", ""),
                "arxiv": meta.get("arxiv", ""),
                "alphaxiv": meta.get("alphaxiv", ""),
                "zenodo": meta.get("zenodo", ""),
                "reading_time": meta.get("reading_time", ""),
                "reading_time_tr": meta.get("reading_time_tr", meta.get("reading_time", "")),
            }
        )

    index_html = build_index_html([item[0] for item in parsed])
    (OUT_DIR / "index.html").write_text(index_html, encoding="utf-8")
    (OUT_DIR / "manifest.json").write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")

    print(f"Built {len(parsed)} lab note(s) into {OUT_DIR.relative_to(ROOT)}/")
    for item in manifest:
        print(f"  - {item['url']} ({item['date']})")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
