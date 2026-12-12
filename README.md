# Can Göloğlu — Portfolio v3

Plain HTML, CSS, and vanilla JavaScript — zero frameworks, zero `node_modules`, zero render-blocking external assets.

## Design Goals

- **Single-RTT First Meaningful Paint (< 14 kB TCP IW10)**: All critical CSS and the entire semantic HTML document live in `index.html`, compressing well under the ~14.6 kB TCP Initial Window (even after HTTP response headers).
- **Interactive Canvas Neural Field (`js/canvas.js`)**: Deferred, zero-dependency 2D `<canvas>` attention graph with propagating cyan/crimson token pulses, click/pointer prompt ripples, and an understated ECG/entropy telemetry wave. Automatically pauses on hidden tabs and respects `prefers-reduced-motion` and Dyslexia reading mode.
- **Zero-Bloat Progressive Enhancement (`js/app.js`)**: Bilingual `EN / TR` switching, Dark / Light / Dyslexia accessibility modes (on-demand OpenDyslexic font), interactive `mlx-serve #1712` bot-diplomacy replay, project filters, on-demand lazy screenshot lightbox, and a live `PerformanceNavigationTiming` wire-budget readout.
- **Accessible**: Semantic landmarks, skip link, keyboard-operable transcript, localized ARIA labels, polite live-region announcements, and focus-managed dialogs.
- **SEO & agent-friendly**: Canonical URL, Open Graph / Twitter cards, JSON-LD `Person` schema, `sitemap.xml`, and an `llms.txt` summary for LLM crawlers.

## Local Preview

```bash
python3 -m http.server 8000
```

Then open [http://localhost:8000](http://localhost:8000).
