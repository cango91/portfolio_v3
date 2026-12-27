---
title: "NemoChonk fixed the engine it was running on: a human in the loop"
slug: "nemochonk-recursive-open-source"
date: "2026-12-27"
summary: "A local 95B MoE found an unclaimed mlx-serve memory bug, wrote the regression and patch, survived adversarial review, and got PR #2123 merged."
summary_tr: "Yerel 95B MoE, mlx-serve'deki daha önce talep edilmemiş bir bellek hatasını buldu, regresyon testi ve yamayı yazdı, adversarial incelemeden geçti ve PR #2123'ün birleştirilmesini sağladı."
tags:
  - local-llm
  - mlx-serve
  - nemochonk
  - open-source
  - agentic-systems
project: "mlx-serve"
repo: "https://github.com/ddalcu/mlx-serve/pull/2123"
reading_time: "7 min read"
---

I opened PR #1712 on the day I learned Zig. Since then, agents have become alarmingly good at making me look like a project manager with a credit card.

## The earlier act: Qwen4, Neon, and eight days

In PR #1712, Qwen4 corrupted answers that quoted `</think>` or other models' control tags. The agent traced the problem to token-ID erasure and dialect-confused stream splitting. The first review arrived 49 minutes after opening: the bug and approach were sound, but hardware proof was required. Later reviews forced a larger structural cleanup. The PR merged on December 20 after 14 commits, 26 files, 3,654 additions, and 1,687 deletions.

The final patch routes token IDs and UTF-8 through one `ReasoningGate` for streaming and non-streaming responses across the OpenAI, Anthropic, and Responses APIs. Live M3 Max checks verified byte-identical behavior, including tool calls quoting think tags. The agent also opened [follow-up issue #1721](https://github.com/ddalcu/mlx-serve/issues/1721) for an edge case needing maintainer design input. Another contributor reproduced it on Qwen3.5-4B; the maintainer fixed the assistant-history half on main, kept the sampling half as-is on purpose, and closed the issue as completed.

That was a useful result. I supplied the bug, direction, hardware runs, and review decisions. The agent empowered with frontier-intelligence handled the syntax.

## The local model gets the driver's seat

On December 24, I asked the local **NemoChonk Nano 95B-A7B Preview** to audit recent `mlx-serve` PRs and issues, including drafts and undeployed commits since the app's `v26.12.6`. I asked it to find an unclaimed performance bug or optimization and to avoid inventing a convoluted strawman if nothing viable existed.

The audit found two static candidates: an oQ/CUDA path that skipped the custom GDP fast path and tiled DSA indexer prefill retaining every score tile. I chose the DSA memory issue for implementation since it was actually biting me: an OpenCode session ~800k tokens was broken and getting OOM errors.

NemoChonk implemented the DSA fix, added regression coverage, and self-reviewed its work. Gemini Neon then provided adversarial review and ran the live ABBA benchmark. [PR #2123](https://github.com/ddalcu/mlx-serve/pull/2123) merged upstream on December 26.

## What actually broke

NemoChonk's DSA indexer built each 512-row query tile in the parent `Scope`. The F32 score matrices and lazy top-k graphs stayed pinned until block evaluation, so a long prefill could accumulate storage across tiles and layers. Earlier fixes released chunk activations at eval boundaries, but this was the per-tile remainder.

The fix builds each tile in a child `Scope`, escapes only its top-k result, and evaluates a group after the child is destroyed when aggregate score/fallback storage exceeds 128 MiB. Oversized single tiles evaluate immediately; otherwise the last group uses the block evaluation. The PR includes bit-exact parity checks on CPU and Metal, peak-memory regressions, and live output checks.

Live ABBA results on the M3 Max:

| Prompt tokens | Peak-memory delta | Greedy output |
| --- | ---: | --- |
| 24,071 | −256 MiB | 4/4 identical |
| 32,387 | −385 MiB | 4/4 identical |
| 56,633 | −704 MiB | 4/4 identical |

This is a memory fix, not a throughput miracle. The steady-thermal ratios were 0.987×, 0.999×, and 1.013×, with visible thermal drift in the benchmark. The PR leaves NAX M5 and CUDA hardware untested. **The one benchmark I cared about?** My OpenCode session with 800k tokens in context was now resuming.

## The receipt

OpenCode's session metadata is a receipt for this experiment, not a controlled benchmark of intelligence.

| Work | Cloud cost in the session ledger |
| --- | ---: |
| Earlier #1712-related cloud work | Tens of dollars overall. The first-pass grouping totals $62.07 before related follow-ups are included |
| #2123 Neon review and live ABBA session | $5.59 |
| NemoChonk audit, implementation, and review sessions | $0 local provider cost |

The $0 figure means OpenCode reports no charge for the local MLX provider. The M3 Max, electricity, and my time were not free. The comparison shows where the money went. It does not prove a universal price for model capability.

## The open-weight argument, with sources

Mistral's [December 17 announcement](https://mistral.ai/news/mistral-5) describes Nano as 95B parameters with 7B active and Flash as 422B with 24B active, developed with NVIDIA under the Mistral 5 Ecosystem Open-Weight License. The [MLX pack](https://huggingface.co/ddalcu/NemoChonk-Nano-95B-A7B-Preview-MLX-Serve-MXFP4-8bit) is 56.9 GB. It keeps the 512 experts in their native MXFP4 bytes, uses 8-bit affine quantization for the other components, and includes Pixtral vision and the native depth-3 MTP head. The reported KLD of 0.0052 is a conversion-quality check, not a frontier benchmark.

The [December 23 Scientific American report](https://www.scientificamerican.com/article/why-scientists-are-pushing-back-against-anthropics-claude-ai-restrictions) describes researchers hitting restrictions around cryptography, biology, mathematics, and AI pretraining, with some looking to open-weight alternatives. My read is that closed labs are tightening access while open-weight providers ship usable frontier-adjacent weights. I can feel the business model changing from inside my own workflow; and the local-first capability gap closing faster-than-before.

## Field notes from the harness

The main agent is a workaholic in the worst possible way: it spawns subagents, starts unrelated work, and then assumes their tasks. With one GPU and one RAM budget, that is not parallelism but resembles a scene from Mad Max.

Telling the main agent to stop and wait worked. The subagents need the same instruction. 

## Bottomline (TL;DR)

Frontier-level (or frontier-adjacent) intelligence quickly becoming smaller and cheaper.
If you're not super GPU-rich: Be sure to instruct your NemoChonk friends to stop and take a break if they spawn subagents, for optimal performance.