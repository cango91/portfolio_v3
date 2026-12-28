# Can Göloğlu — Portfolio v3

Plain HTML, CSS, and vanilla JavaScript — zero frameworks, zero `node_modules`, zero render-blocking external assets.

Licensed under [MITNC-1.1](LICENSE): MIT-style terms with conduct-based Excluded Party restrictions. See the [license source](https://github.com/the-shop/mitnc).

## Design Goals

- **Single-RTT First Meaningful Paint (< 14 kB TCP IW10)**: All critical CSS and the entire semantic HTML document live in `index.html`, compressing well under the ~14.6 kB TCP Initial Window (even after HTTP response headers).
- **Interactive Canvas Neural Field (`js/canvas.js`)**: Deferred, zero-dependency 2D `<canvas>` attention graph with propagating cyan/crimson token pulses, click/pointer prompt ripples, scroll-linked parallax atmosphere, and an understated ECG/entropy telemetry wave. Automatically pauses on hidden tabs and respects `prefers-reduced-motion` and Dyslexia reading mode.
- **Zero-Bloat Progressive Enhancement (`js/app.js`)**: Bilingual `EN / TR` switching, Dark / Light / Dyslexia accessibility modes (on-demand OpenDyslexic font), project filters, on-demand lazy screenshot lightbox, and a live `PerformanceNavigationTiming` readout: wire bytes against the IW10 window, first-window and full-load times.
- **Accessible**: Semantic landmarks, skip link, localized ARIA labels, polite live-region announcements, and focus-managed dialogs.
- **Static Lab Notes (`/notes/`)**: Author Markdown notes with YAML frontmatter under `notes-src/*.md` and run `python3 scripts/build-notes.py` (stdlib Python only) to emit `notes/index.html`, standalone `notes/<slug>/index.html` + `index.md` alternates, and `notes/manifest.json` (lazily hydrated on the homepage so `index.html` stays under 14.6 kB IW10 as notes grow). An optional `notes-src/<slug>.tr.md` companion builds a fully localized `notes/<slug>/tr/` article and connects all index/manifest language links and progressively enhances article toggles to swap in place without losing scroll position. Optional `arxiv`, `alphaxiv`, and `zenodo` frontmatter keys add publication/archive links to the article, index, and manifest when available.
- **Comment-preserving deployment minification (`scripts/minify-site.py`)**: `sync-pages.sh` minifies the target's HTML, JS, and CSS after rsync, preserving prose, `<pre>` content, and the no-JS fallback, then applies ship rules — unquoted safe attribute values, `rel=noreferrer`, form-less `type=button`, `&amp;` shortening, `rgba()`→hex8, and comment pruning to the SPDX header; `check-budget.sh` then validates the minified ship form (temp copy) against the 14,600 B IW10 budget.
- **SEO & agent-friendly**: Canonical URL, Open Graph / Twitter cards, JSON-LD `Person` / `TechArticle` schema, `sitemap.xml`, and an `llms.txt` summary for LLM crawlers.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).

The homepage keeps its active language in the address bar as `?lang=en` or `?lang=tr`. A valid query parameter takes precedence over the saved language and browser locale, so shared links reopen in the selected language. Other query parameters and the hash are preserved when switching languages.

The homepage's local JavaScript URLs carry a `?v=20261228.1` release stamp. Bump that stamp when deploying JavaScript changes so returning visitors do not keep cached copies.
