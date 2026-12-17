---
title: "Scaling a Local LLM-Wiki Past 700 Pages: What Broke for Qwen4-35B and the Harness That Fixed It"
slug: "scaling-local-llm-wiki"
date: "2026-12-16"
summary: "Session logs from running a 707-page local Karpathy-style Markdown wiki on an M3 Max with Qwen4-35B-A3B, why ingest runs melted down past 200k tokens, and how moving bookkeeping into Python and Rust cut sessions from 108–132 messages down to 35."
summary_tr: "128 GB M3 Max üzerinde Qwen4-35B-A3B ile 707 sayfalık yerel bir Markdown wiki işletirken 200k token sonrası çıkan arızalar ve kayıt işlerini Python ile Rust'a taşıyınca oturumların 108–132 mesajdan 35'e inmesi."
tags:
  - local-llm
  - harness-engineering
  - second-brain
  - apple-silicon
project: "second_brain"
repo: "https://github.com/cango91/llm-wiki-template"
reading_time: "9 min read"
---

I keep a personal knowledge wiki on an M3 Max MacBook Pro (128 GB) modeled on Andrej Karpathy's LLM-wiki pattern: immutable raw sources in `raw/`, a plain Markdown wiki in `wiki/` browsed in Zettlr, and a local [`qmd`](https://github.com/tobi/qmd) hybrid search index (BM25 + vector + LLM reranking). A local **Qwen4-35B-A3B 8-bit** model (`AtomicChat/Qwen4-35B-A3B-Uncensored-MLX-AD-8bit`) served by [`mlx-serve`](https://github.com/ddalcu/mlx-serve) runs inside OpenCode to summarize incoming papers, blog posts, and YouTube videos, write concept and entity pages, and cross-link them into the graph.

Around page 100, letting the model maintain everything by hand worked fine. By page 707, ingest sessions were turning into 40-minute slogs where a 35B MoE model spent more tokens wrestling with `overview.md`, duplicate entries, and shell plumbing than reading the source material.

To figure out what was failing instead of guessing, I exported the OpenCode session transcripts and had **Gemini Neon** (also running in OpenCode) run a fault analysis across five recent sessions, design a deterministic harness, and execute the bulk 707-page migration. Then I put **Qwen4-35B-A3B 8-bit** back in the driver's seat on a 67-minute Turkish geopolitical interview to see whether the fixes held up on the same local weights. Peak context dropped from 203k–426k tokens to 153k, reasoning tokens fell from 38.4k–290k to 17.2k, and a full multimodal ingest finished in 35 messages with 15 shell calls instead of 108–132 messages and 64–66 shell calls.

## Where the manual workflow broke

The session exports made the failure pattern plain. Qwen4 was rarely failing at understanding a paper or writing a summary. It was getting buried in clerical state before it could finish an ingest.

| Session (pre-refactor) | Msgs | Peak ctx | Reasoning tokens | Shell calls | What went wrong |
| --- | ---: | ---: | ---: | ---: | --- |
| Dec 13 YouTube ingest (*AI NEWS*) | 132 | 426k | 290k | 64 | Long multimodal transcript + manual catalog/overview edits blew past 400k context |
| arXiv `2612.18769v1` (*RSI-Compass*) | — | 214k | — | — | Filename collision (`rsi-compass.md` concept vs. source summary) |
| HF `2612.18003` (*Self-Awareness*) | — | 240k | — | — | `webrip.py` hit a JS-rendered Hugging Face Papers stub; manual HTML recovery + second arXiv fetch |
| Dec 15 Maintenance sweep | — | 188k | 40k | — | 40k reasoning tokens spent fixing 4 manual-bookkeeping faults |
| Dec 16 SoloSpec PDF (NVIDIA, 27 pp.) | 108 | 203k | 38.4k | 66 | 42.7 min, 48 edits; `overview.md` slicing loop, GPU contention + `pypdf` shortcut, >202k context rot |

The **Dec 15 maintenance sweep** was an early warning: 188k peak context and 40k reasoning tokens just to clean up four clerical bugs left behind by earlier runs. An aborted duplicate YouTube scrape sat untracked in `raw/`, `neel-nanda` appeared twice in `index.md`, a source block was missing from `overview.md`, and manual ordinals ("twenty-ninth" through "thirty-fifth") had drifted out of order. None of those needed an LLM.

The **Dec 16 SoloSpec PDF ingest** (NVIDIA's 27-page project-page PDF on LoRA self-speculative decoding) showed three failure modes stacking on top of each other in one 42.7-minute run (108 messages, 66 shell calls, 48 edits, 203k peak context, 38.4k reasoning tokens):

1. **A 37,764-character single-line prose paragraph.** `wiki/overview.md` tracked coverage as one giant prose paragraph enumerating every source by ordinal ("thirty-fifth… thirty-sixth…"). Just reading slices of that single line and trying to land a clean `edit` call without drifting burned roughly 15 turns.
2. **GPU contention tempted the model into cheating.** `pdfrip.py` rasterizes PDFs at 300 DPI and sends each page to the local vision model on `mlx-serve` so formulas and tables stay intact. Running `pdfrip.py` as a 30-minute background job from inside the OpenCode session meant vision transcription and the agent's own chat loop fought over the same M3 Max GPU. Watching it crawl, Qwen4 got impatient and bypassed vision transcription with `pypdf`, which flattened PDF tables and introduced transcription errors before we caught it and forced the vision output back in.
3. **Visible context rot past 202k tokens.** Near the end of the session, once context crossed 202k tokens, Qwen4 forgot a tool schema it had already looked up on turn #4 and hallucinated a resent user prompt. At that point, adding more instructions to `AGENTS.md` was actively making things worse.

## Moving bookkeeping into Python and Rust

Prompting Qwen4 to be more careful with ordinals and wikilinks was a dead end. Every check that can be expressed as deterministic code belongs in code, and every heavy pipeline stage belongs outside the chat loop.

Gemini Neon audited the sessions and refactored the repo (`c9ae90e`) around five changes:

### 1. Extensionless `[[stem|Label]]` wikilinks + Rust `llmwiki-tool`

The wiki previously mixed relative paths and `.md` suffixes inside wikilinks. We migrated all 707 managed pages to extensionless stems: `[[stem|Label]]` in body prose and bare `[[stem]]` inside Markdown tables (Zettlr's table parser keeps `\|` escapes in the cell, while its wikilink parser splits the target at the first raw pipe, so piped links inside tables break resolution).

That convention unlocked [`llmwiki-tool`](https://github.com/ilya-epifanov/llmwiki-tooling) (`wiki.toml`), a fast Rust CLI for link validation, backlink queries, orphan detection, and backlink-safe `rename` and `move`. Running the migration immediately exposed 30 latent typos in frontmatter `sources:` paths and 5 broken `[[log|Wiki Log]]` links that had been sitting in the wiki unnoticed.

### 2. Frontmatter `summary:` as the single source of truth

We backfilled a one-line `summary:` field into the YAML frontmatter of all 707 pages and wrote `scripts/wiki_build_index.py` to generate every navigation file from frontmatter and `wiki/log.md`:

- `wiki/index.md` (full catalog, never hand-edited again)
- `wiki/indexes/index-<category>.md` (six per-category shards)
- `wiki/hot.md` (a **62-line** ambient dashboard showing total counts, last 10 log ops, 15 most recently updated pages, and top 15 hub pages by inbound links)
- The `<!-- BEGIN AUTO-COVERAGE -->` and `<!-- BEGIN AUTO-RECENT -->` blocks inside `wiki/overview.md`

That deleted the 37,764-character ordinal paragraph permanently. The agent reads `hot.md` (62 lines) instead of loading the 750+ line `index.md`, and it never touches an index or coverage ledger by hand.

### 3. A ~0.9-second Layer-1 pre-commit lint gate

`scripts/wiki_lint.py` wraps `llmwiki-tool lint`, `check_dollar_signs.py`, and schema checks into one model-free gate installed as `.git/hooks/pre-commit`:

- Global filename stem uniqueness (two pages once shared the stem `rsi-compass.md`: a concept page and a source summary)
- Extensionless wikilink syntax and no piped wikilinks inside Markdown tables
- YAML frontmatter schema, `summary:` presence, and existence on disk of every path in `sources:`
- Embedded image resolution and index freshness
- **Zettlr/KaTeX money-vs-math `$` checks** (`check_dollar_signs.py`): Zettlr parses `$...$` as inline math, so an unescaped `$20M` once paired with a real formula later in `overview.md` and swallowed everything in between. The checker classifies every `$` as money or math and fails on unescaped currency.

On the full 725-page wiki, `.venv/bin/python scripts/wiki_ctl.py lint` finishes in **0.91 seconds** (`0.80s user`, `0.08s sys`).

### 4. Two-phase ingest (`ingest_prepare.py`) + incremental `pdfrip.py`

Instead of letting the agent fetch URLs or run 30-minute transcription jobs while holding an active chat context, `scripts/ingest_prepare.py <target>` runs offline first:

- Checks for duplicates before downloading (URL, YouTube ID, arXiv ID, and SHA-256; exits `10` on duplicate)
- Resolves wrapper URLs automatically (Hugging Face Papers and arXiv `/abs/` → arXiv HTML or PDF), paired with a minimum body-length check in `webrip.py` so JS-rendered stubs fail loud instead of silently saving an empty shell
- Stages remote PDFs atomically before promoting them to `raw/sources/`
- Runs `pdfrip.py` (hardened with incremental page-by-page flush and `--resume` so a 27-page vision pass never loses progress) or `video_rip.py` to completion with zero GPU contention from an active chat agent
- Writes a compact `derived/.staging/<slug>-brief.md` containing the exact `sources:` paths and a `qmd` shortlist of candidate related pages

When Qwen4 opens an `/ingest` session now, all raw extraction is already done. It reads the brief, the extracted source text, and only the shortlisted wiki pages.

### 5. One-command `wiki_ctl.py finalize`

When the agent finishes writing the source summary and updating linked concept/entity/topic pages, it runs one command:

```bash
.venv/bin/python scripts/wiki_ctl.py finalize \
  --op ingest --title "<Source Title>" \
  --bullet "Created ...; updated ..." \
  --commit-msg "ingest: <Source Title>" \
  --add raw/sources/<files> --add derived/...
```

`finalize` appends `wiki/log.md`, rebuilds all indexes and `hot.md`, enforces the full Layer-1 lint gate (aborting on any error), commits under a file lock (`wiki/.lock`), and runs `qmd update && qmd embed`.

## The post-refactor stress test (and "Sayın Amir Alim")

Right after the refactor landed, I ran a real stress test with the exact same local **Qwen4-35B-A3B 8-bit** model on a 67-minute Turkish YouTube episode of *Jeopolitik Tur* (`eao2sNafFoM`, 4,008 seconds, Whisper ASR via `mlx-community/whisper-large-v3-turbo`).

| Metric | Pre-refactor: SoloSpec PDF | Pre-refactor: Dec 13 YouTube | Post-refactor: `eao2sNafFoM` (67 min TR) |
| --- | ---: | ---: | ---: |
| Messages | 108 | 132 | **35** |
| Peak context | 203k | 426k | **153k** |
| Reasoning tokens | 38.4k | 290k | **17.2k** |
| Shell calls | 66 | 64 | **15** |
| Manual index / log / overview-table edits | Dozens | Dozens | **0** |
| Context-rot loops | Yes (>202k) | Yes | **0** |

The session stayed well below the 200k rot cliff, created 6 new pages and updated 4 existing ones, recorded Turkish provenance cleanly, and passed `finalize` without a single manual index or log edit.

It did catch a funny real-world multimodal edge case that no amount of wikilink linting can prevent. On *Jeopolitik Tur*, the host (**Gökhun**) sits off-screen and interviews retired Admiral **Cem Gürdeniz**, who is the only person on camera. Throughout the episode, Gökhun addresses him politely in Turkish as *"Sayın Amiralim"* ("my Admiral"). Whisper misheard the vocative as *"Sayın Amir Alim"* / *"Sayın Amir Elim"*. Because diarization wasn't enabled by default and only one face appeared in the frames, the synthesis stage invented a recurring guest named **"Amir Elim"** and cast Gürdeniz as the host.

Instead of patching that once in prose and waiting for the next episode to invent Amir Elim all over again, Gemini Neon built **crystallized per-channel SOPs** (`scripts/channels/*.yaml`, loaded by `scripts/channel_profiles.py` and verified with 33 unit tests). `video_rip.py` matches a profile automatically by `channel_id` (or normalized channel name) and injects it into Whisper's `initial_prompt`, caption language, frame prompts, synthesis speaker-binding, and stage defaults:

```yaml
id: jeopolitik-tur
channel_id: UCmMpujTO6BSWTAicQFdXdOg
host: "Gökhun"
host_role: "off-screen host; never visible on camera"
recurring_guests:
  - name: "Cem Gürdeniz"
    title: "Amiral (Ret.)"
    role: "recurring guest; the only person visible on camera"
language: tr
whisper_prompt: "Sayın Amiralim, Cem Gürdeniz, Gökhun, Mavi Vatan"
skip_frames: true
diarize: true
```

Fix a channel quirk once in YAML and every future episode inherits it automatically. Talking-head podcasts also skip 120 wasted vision frames by default.

## How this lines up with 2026 LLM-wiki research

After finishing the refactor, I read three 2026 papers on LLM-maintained wikis and found they had independently hit the same failure modes and landed on matching primitives.

### Retrieval as Reasoning ([arXiv:2605.25480](https://arxiv.org/abs/2605.25480))

Ming et al. (WeChat/Tencent, May 2026) compile documents into bidirectionally linked Markdown wikis paired with an **Error Book** that turns recurring construction mistakes into reusable constraints and runs two-layer repair: deterministic code fixes for structural faults, periodic LLM passes for semantic ones. Across four corpora (HotpotQA, MuSiQue, 2WikiMultiHopQA, AuthTrace), **dangling links accounted for 29.1–63.8%** of all detected compilation errors, and malformed references another **18.9–28.5%**. Structural rot dominates unless code enforces the graph. Our `wiki_lint.py` pre-commit hook and `scripts/channels/*.yaml` profiles work like a local, git-backed version of that two-layer Error Book.

### WikiKV ([arXiv:2606.14275](https://arxiv.org/abs/2606.14275))

Published in June 2026, WikiKV treats an LLM-curated wiki's storage layer as a database problem rather than a folder of ad-hoc text files. It pairs path-indexed key-value storage with lock-free read consistency during offline rewrites and search-accelerated routing that cuts LLM-assisted descent steps from *d* to *O*(1). Our `wiki/.lock`, atomic staging in `ingest_prepare.py`, and `qmd` shortlist solve the single-machine slice of the same problem.

### Progressive Disclosure for LLM-Maintained Wiki Knowledge Bases ([arXiv:2607.04576](https://arxiv.org/abs/2607.04576))

Theodore O. Cochran (Jul/Oct 2026) ran a preregistered ablation on a real **709-page** LLM-maintained Markdown wiki, two pages away from our 707-page count during the refactor. Retrofitting the wiki with a compact catalog, one-line per-page summaries, and keyword-ranked retrieval kept answer quality non-inferior overall (with stated caveats around human-vs-model judge agreement and forced preload) while cutting per-question cost **30–58%** across access regimes: 30% under enforced protocol, 34% under free routing, and 58% under forced catalog-preload. Capable agents already skipped loading the giant index; the saving came from targeted access, with one-line summaries and ranked retrieval cutting cited pages from 6.10 to 4.22 and lowering tool turns. That matches what `hot.md`, `summary:` frontmatter, and the `qmd` brief did to our ingest runs.

## Open-source template and what stays manual

I stripped out my personal notes and published the generic, model-agnostic version of this harness at [`github.com/cango91/llm-wiki-template`](https://github.com/cango91/llm-wiki-template). It works with any OpenAI-compatible server (`mlx-serve`, Ollama, LM Studio, or cloud APIs), ships with `init_wiki.py`, the Layer-1 lint gate, `wiki_ctl.py finalize`, `ingest_prepare.py`, `webrip.py`, incremental `pdfrip.py`, the optional Apple Silicon YouTube stack, and a four-page sample wiki that passes the pre-commit gate out of the box.

Deterministic scripts still do not solve Layer-2 semantic work: deciding whether a new source genuinely contradicts an older page, noticing when two concepts should merge, or judging whether a paper is worth ingesting at all. Those still need an LLM and a human reading the diff. What changed is that a 35B local model running at home on Apple Silicon no longer spends 100+ turns and 200k tokens acting as a brittle filesystem clerk before it gets to do that thinking.
