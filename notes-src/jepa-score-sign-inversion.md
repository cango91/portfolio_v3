---
title: "No, You Can’t Call Levent Alpöge. We Have Kerem at Home: The JEPA-SCORE Accident"
slug: "jepa-score-sign-inversion"
date: "2026-12-20"
summary: "Kerem asked for a JEPA explanation. The fractional-memory idea died under controls, the surviving anomaly became a paper on full-rank sign inversion, and I became a context-window courier with an API bill."
summary_tr: "Kerem'in JEPA sorusu, kontrollerde ölen kesirli-bellek fikri, tam ranklı işaret tersinmesi ve bağlam penceresi kuryeliğine dönüşen araştırma süreci."
tags:
  - ml-research
  - jepa
  - sigreg
  - agentic-research
  - lean4
project: "beyond-dimensional-collapse"
repo: "https://github.com/cango91/beyond-dimensional-collapse"
reading_time: "8 min read"
---

At 9:51 PM on 16 December 2026, Recep Kerem Çelik opened a session against my `second_brain` wiki and typed:

> query wiki and explain jepa to a maths major.

A local Qwen4 model searched the wiki and answered. That should have been the end of it. Nine minutes later Kerem asked whether information theory could predict how compact a representation should become from the way information was packed. At 10:10 PM we were discussing fractional derivatives, fuzzy states, and memory. At 10:25 PM the idea had its own repository and instructions to build a cheap empirical test.

Four days later, we have a near-final preprint: **Full Rank Is Not Enough: Jacobian Sign Inversion in Gaussianized JEPAs**, by Kerem and me, with equal contribution. It contains variational bounds, controlled experiments, public TSV ledgers, and Lean 4 proofs checked without `sorry`. It also contains a warning label from reality: the last control experiments are still running, so some numerical entries may change before the arXiv upload.

Levent Alpöge's recent work with Claude is the headline-scale example of a mathematician collaborating with AI. Our home-lab version started with Kerem, a local wiki, and a question that refused to stay answered.

## 9:51 PM: a wiki question with no respect for evening plans

The timeline is almost offensively short:

| Time | What happened |
| --- | --- |
| 9:51 PM | Kerem asks the wiki for a mathematical explanation of JEPA. |
| 10:00 PM | He asks whether information theory puts a bound on representation compactness. |
| 10:10 PM | The discussion becomes fractional memory, fuzzy regimes, and Jacobian estimation. |
| 10:25 PM | We create an experiment repo and choose tests that can run on the home lab or cheap compute. |
| 10:55 PM | The first synthetic results already include the sign inversion that will outlive the original project. |

Kerem's contribution to this beginning matters more than the prompt count suggests. "Make a breakthrough" is a useless instruction. His suspicion was specific: if a mapping packs information, its structure should constrain the achievable compactness, and the Jacobian should have something to say about it. That gave the agents somewhere interesting to dig.

The agents could search literature, formalize alternatives, write training code, and run another seed without negotiating for dinner. I supplied the wiki and hardware, then ran focused sessions mostly in sequence, sometimes in parallel. Each was allowed to finish its stated objective; whether that "finished" survived verification was a separate question. Kerem supplied the mathematical itch. The project began because the itch survived contact with an answer.

## The first hypothesis failed usefully

The original proposal was not the paper we ended up with. We were testing fractional-order memory operators and fuzzy regime adaptation for streaming out-of-distribution detection. Early synthetic runs looked promising enough to produce an abstract. In hindsight, we were designing door handles before the concrete had been poured.

Then we removed leakage and added the boring baselines. Fuzzy adaptation collapsed to fixed parameters on real vision streams. Pointwise scores won on fast changes, plain uniform averaging won in steadier regimes, and the broad "fractional memory improves streaming OOD" headline stopped being defensible.

The controls did something more useful than rescue that idea. In an early LeJEPA run, JEPA-SCORE had a Spearman correlation of **−0.906** with the quantity it was supposed to estimate. The encoder had not simply collapsed into a useless point. Under the right settings, the density-volume ordering reversed while rank and downstream readout still looked healthy.

We changed the question. Instead of asking how to decorate JEPA-SCORE with fractional memory, we asked when predictive invariance and SIGReg make it point in the wrong direction. The repository eventually became [`beyond-dimensional-collapse`](https://github.com/cango91/beyond-dimensional-collapse), a slightly longer but much more accurate name than its first working title.

## What survived the controls

JEPA-SCORE uses the encoder Jacobian's log-volume: `Σₖ log σₖ(J_f(x))`. Under a square diffeomorphism and an exact Gaussian pushforward, change of variables connects that volume term to input log-density. LeJEPA adds a particularly interesting tension: predictive view invariance pushes representations to ignore augmentations, while SIGReg pushes their distribution toward an isotropic Gaussian through bounded characteristic-function gradients.

We found a regime where those forces reverse the density-volume ranking without dimensional collapse. The important part is not that a score failed somewhere; every score fails somewhere if you bully it long enough. The important part is that familiar health checks stay reassuring while the sign is wrong.

Two results from the current draft make this concrete:

- On FashionMNIST with small geometric jitter, one setting has **RankMe 31.58/32** and **89.1%** backbone linear-probe accuracy. Full 32D JEPA-SCORE scores **0.087 AUROC** on histogram-matched patch-shuffled images, while the leading singular value alone reaches **0.870**.
- On native 224×224 external LeJEPA ViT heads, exact 64D scores fall below chance on patch-shuffled Imagenette (**0.228–0.260**) and NINCO (**0.287–0.345**), while fitted feature-space baselines remain useful. These external checkpoints are not treated as the final word on LeJEPA; a clean native-resolution training control is part of the remaining work.

The theory gives the empirical anomaly a mechanism rather than a dramatic name. In 1D, we derive an inverse-density slope ceiling, a conditional valley-cliff bound, and a non-collapse window before global amplitude collapse. Bijective KL controls preserve positive density-volume correlation, so non-bijectivity alone does not explain the failure. The central analytical results are formalized in Lean 4 and checked by the kernel.

The scope stays narrow. The main proposition is local and 1D. Sharp manifold and non-local-view constants remain open. Feature-space baselines need in-distribution anchors. The last numerical controls can still change table entries. None of this proves that JEPA-SCORE never works or that SIGReg is broken. It shows that full rank is not enough evidence that the density interpretation survived training.

## My role in the autonomous laboratory: USB cable

There was no single majestic prompt and no autonomous lab meeting where the agents elected a principal investigator. I kept opening focused OpenCode sessions and carrying the relevant material between them: the wiki answer, the repo, the current PDF, raw ledgers, and the latest review.

One session would adversarially review the paper. The next would fix the feedback. Another would perform an editorial pass and discover that the previous fix had introduced a new contradiction. Gemini and Kimi implemented, derived, criticized, and rewrote. Local Qwen handled the first explanation and parts of the home-lab workflow. Skills such as `ml-paper-writing`, `ml-training-recipes`, `academic-plotting`, and `humanizer` supplied checklists and constraints.

My job was to keep each context window small enough to be useful, keep the API bill inside the atmosphere, and insist that claims be checked against code and evidence. Human-in-the-loop sometimes meant being a courier with a credit card.

The review loop earned its electricity. It caught validation leakage, prose that disagreed with TSV files, missing baselines, overextended proofs, an AI co-author who could not accept legal responsibility, and figure text small enough to qualify as microfilm. Each criticism needed its own verification; a confident adversarial review can be wrong in the same confident tone as a confident abstract.

That is also why the repository contains deterministic ledgers and the paper contains formal proofs. The authors reviewed the mathematical claims, citations, tests, and empirical entries. Lean checked the formalized results mechanically. Gemini and Kimi did a great deal of work, but they do not get to hide behind the keyboard when a number is wrong. Neither do we.

## The singularity has a context limit

A physician and a mathematician can now use the same home setup to improve the systems their agents run on, as in the [mlx-serve refactor](https://github.com/ddalcu/mlx-serve/pull/1712), and to carry an ML question into a preprint. Small research and development teams have acquired an alarming amount of leverage. I find that genuinely fascinating.

The leverage does not make a draft correct, peer-reviewed, or important by declaration. It makes iteration cheap enough that weak ideas can be killed quickly and an intuition can be developed before sunset rather than deferred to another day, week, or year. The scarce inputs are still the question, the judgment that an anomaly deserves another seed, and the willingness to let a beloved hypothesis die when the control run tells it to.

Kerem's intuition started the loop. The agents supplied breadth and stamina. I supplied context plumbing, hardware, and the occasional instruction to stop admiring our own abstract. The resulting preprint is a symbiotic piece of work, shaped by Kerem's intuition, my context and hardware, and the models' contributions to an extended mind. Responsibility for any remaining mistakes stays with the human authors, who are also the only ones eligible to sign for it.

When the controls settle, the arXiv link will replace the pending label on the portfolio's artifact card. Until then, the [public repository](https://github.com/cango91/beyond-dimensional-collapse) has the code, TSV ledgers, figure scripts, and Lean proofs. Numbers quoted here describe the current draft and will move with it if the final experiments demand a correction.
