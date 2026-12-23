---
title: "No, You Can’t Have an Alpöge, We Have a Kerem at Home: The JEPA-SCORE Accident"
slug: "jepa-score-sign-inversion"
date: "2026-12-20"
summary: "Kerem asked for a JEPA explanation. The fractional-memory idea died under controls, the surviving anomaly became a paper on Jacobian volume inversion beyond full rank, and I became a context-window courier with an API bill."
summary_tr: "Kerem'in JEPA sorusu, kontrollerde ölen kesirli-bellek fikri, tam rank ötesinde Jacobian hacim tersinmesi ve bağlam penceresi kuryeliğine dönüşen araştırma süreci."
tags:
  - ml-research
  - jepa
  - sigreg
  - agentic-research
  - lean4
project: "beyond-full-rank"
repo: "https://github.com/cango91/beyond-full-rank"
reading_time: "10 min read"
---

**Video explainers:** [Watch in English (YouTube) ↗](https://youtu.be/OSM9VNKW52s) · Turkish version coming soon.

> [!WARNING] Conflict-of-interest notice: the Opus 4.6 litmus test
>
> Full disclosure, since this very site sits under MIT-NC and tries (mostly symbolically) to keep Anthropic's crawlers off the lawn: I cancelled my Anthropic subscription over their anti-open-research stance. After the December reports of Claude refusing or quietly degrading machine learning research questions, I figured there was no point letting the remaining months of a prepaid annual quota rot, so I ran a litmus test.
>
> I uploaded the original `v0.1.0` draft—a math-heavy manuscript seemingly written for the narrow demographic of ML specialists who enjoy reading solid walls of equations in an abstract—and asked Claude Opus 4.6 to help make it legible to ML researchers outside that exact niche. To my surprise, it helped without missing a beat. I was genuinely heartbroken to learn our work did not clear the bar for "trigger-Claude-safety-worthy" machine learning literature.
>
> Bruised ego aside, its layout and readability guidelines were solid. We used them to revise the manuscript into `v0.2.0`: adding a terminology glossary, simplifying the main-text propositions while keeping the full proofs in Appendix A, unpacking dense tables, and loosening the prose so scholars across ML specialties can actually read it. And figuring my boycott purity was already shot (no court is going to restore my MIT-NC innocence after the fact), we went ahead and put its motion-design skills to work on a narrated video explainer of the paper too—linked right above (Turkish version still on the way).

At 9:51 PM on 16 December 2026, Recep Kerem Çelik opened a session against my `second_brain` wiki and typed:

> query wiki and explain jepa to a maths major.

A local Qwen4 model searched the wiki and answered. That should have been the end of it. Nine minutes later Kerem asked whether information theory could predict how compact a representation should become from the way information was packed. At 10:10 PM we were discussing fractional derivatives, fuzzy states, and memory. At 10:25 PM the idea had its own repository and instructions to build a cheap empirical test.

Less than a week later, we had our first public preprint: **Beyond Full Rank: Jacobian Volume Inversion in Gaussianized JEPAs**, by Kerem and me, with equal contribution. Since that initial `v0.1.0` drop we have released `v0.2.0`, adding multi-seed `224×224` ViT ablations, 1,000-class ImageNet-1K zero-shot controls, and a full readability overhaul. It keeps the same variational bounds, public TSV ledgers, and 53 Lean 4 declarations checked without `sorry`, and the latest PDF lives on [GitHub Releases](https://github.com/cango91/beyond-full-rank/releases/latest) while we wait on an arXiv endorsement (arXiv now requires endorsement for first-time submissions in these categories).

Levent Alpöge's recent work with Claude is the headline-scale example of a mathematician collaborating with AI. Our home-lab version started with Kerem, a local wiki, and a question that refused to stay answered.

## 9:51 PM: a wiki question with no respect for evening plans

The timeline is almost offensively short:

| Time | What happened |
| --- | --- |
| 9:51 PM | Kerem asks the wiki for a mathematical explanation of JEPA. |
| 10:00 PM | He asks whether information theory puts a bound on representation compactness. |
| 10:10 PM | The discussion becomes fractional memory, fuzzy regimes, and Jacobian estimation. |
| 10:25 PM | We create an experiment repo and choose tests that can run on the home lab or cheap compute. |
| 10:55 PM | The first synthetic results already include the volume inversion that will outlive the original project. |

Kerem's contribution to this beginning matters more than the prompt count suggests. "Make a breakthrough" is a useless instruction. His suspicion was specific: if a mapping packs information, its structure should constrain the achievable compactness, and the Jacobian should have something to say about it. That gave the agents somewhere interesting to dig.

The agents could search literature, formalize alternatives, write training code, and run another seed without negotiating for dinner. I supplied the wiki and hardware, then ran focused sessions mostly in sequence, sometimes in parallel. Each was allowed to finish its stated objective; whether that "finished" survived verification was a separate question. Kerem supplied the mathematical itch. The project began because the itch survived contact with an answer.

## The first hypothesis failed usefully

The original proposal was not the paper we ended up with. We were testing fractional-order memory operators and fuzzy regime adaptation for streaming out-of-distribution detection. Early synthetic runs looked promising enough to produce an abstract. In hindsight, we were designing door handles before the concrete had been poured.

Then we removed leakage and added the boring baselines. Fuzzy adaptation collapsed to fixed parameters on real vision streams. Pointwise scores won on fast changes, plain uniform averaging won in steadier regimes, and the broad "fractional memory improves streaming OOD" headline stopped being defensible.

The controls did something more useful than rescue that idea. In controlled LeJEPA runs on a multi-scale 4D mixture, JEPA-SCORE's Spearman correlation with true input log-density dropped to **−0.895** while effective rank stayed near full (**3.99/4**). The encoder had not simply collapsed into a useless point. Under the right settings, the density-volume ordering reversed while rank, covariance, and downstream readout still looked healthy.

We changed the question. Instead of asking how to decorate JEPA-SCORE with fractional memory, we asked when predictive invariance and SIGReg make it point in the wrong direction. The repository eventually became [`beyond-full-rank`](https://github.com/cango91/beyond-full-rank), a much more accurate name than its first working title.

## What survived the controls

JEPA-SCORE uses the encoder Jacobian's log-volume: `Σₖ log σₖ(J_f(x))`. Under a dimension-preserving invertible encoder and an exact Gaussian pushforward, change of variables links that volume term to input log-density. Our paper isolates two complementary barriers where view invariance breaks that link. In dimension-preserving maps (`d = D`), SIGReg pushes embeddings toward an isotropic Gaussian with bounded characteristic-function gradients, capping 1D slopes at `4 / (η p(x))` so the densest regions receive the tightest cap. Bijective KL contains a `−log|det J_f(x)|` barrier that resists local flattening; SIGReg does not. In dimension-reducing encoders (`d ≪ D`), bijective input-space KL is undefined and any marginal latent matcher constrains only coarea fiber integrals, leaving crops and color jitter free to contract singular values along training orbits while the marginal distribution stays Gaussian.

We found a regime where those forces reverse the density-volume ranking without dimensional collapse. Every score fails somewhere if you bully it long enough. The catch here is that familiar health checks stay reassuring while the ranking is upside down.

Four sets of results from the current draft make this concrete:

- **Synthetic 1D and 4D mixtures:** On an identical invertible 4D `RealNVP4D` flow, replacing bijective KL (**+0.939** Spearman correlation with true log-density) with SIGReg flips the correlation to **−0.312** before its bounded coupling layers relax toward the identity at `ρ_inv ≥ 249`. An unconstrained 4D `ResMLP` reaches **−0.895** and later shows a deceptive V-shaped `RankMe` rebound back to **3.41/4** once embedding variance collapses to `7.4×10⁻⁷` numerical noise. On `4 → 4`, Euclidean Gaussian KoLeo stays positive (**+0.912** on `RealNVP4D`, **+0.960** on `ResMLP`), yet reducing an 8D spiral to 4D drops KoLeo to **+0.297** while VICReg (**−0.542**) and SIGReg (**−0.528**) both invert.
- **FashionMNIST and CIFAR-10:** Under mild geometric jitter on FashionMNIST (`λ = 0.50`), a 32D SIGReg head reaches **RankMe 31.58/32**, **CovErr 0.309**, and **74.5%** head / **89.1%** backbone linear-probe accuracy, yet full 32D log-volume scores **0.143** OOD AUROC on MNIST, **0.138** on KMNIST, and **0.087** on histogram-matched patch-shuffled images (`PatchShuf`), with 16-view Monte Carlo averaging stuck at **≤ 0.173**. Because jitter is mild, the leading singular value survives (**0.927** MNIST, **0.870** PatchShuf), and fitted 10-cluster `SSD-10` on `ℓ₂`-normalized head features reaches **0.964** where unimodal `Maha-1` on unnormalized isotropic features fails (**0.231**). Holding a 200-epoch CIFAR-10 `ResNet-10` fixed (`λ_eff = 0.804`, `σ_noise = 0.02`) isolates which views trigger full-spectrum inversion: mild geometric jitter keeps SVHN above chance (**0.585** full, **0.737** top-1, **0.945** backbone VJP-16); standard PyTorch area-uniform crops `[0.35, 1.0]` (`A-Crop`) already invert full head volume (**0.169**) and backbone VJP-16 (**0.365**); linear-side crops drop top-1 to **0.238**; and combining crops with color jitter (`C+Col`) produces the strongest probes (**80.0%** backbone, **75.6%** head) alongside **0.050** full / **0.071** top-1 AUROC on SVHN while fitted `SSD-10` reaches **0.975**. Removing convolutional seam straddling with a 400-epoch `ViT-Tiny/4` (**89.0%** CLS / **86.1%** head probe) inverts all three natural-image splits: **0.020** SVHN (**0.024** top-1), **0.156** PatchShuf (**0.270** top-1), and **0.196** CIFAR-100.
- **Native 224×224 Vision Transformers and five 3-seed ablations:** Across six pretrained checkpoints (`LeJEPA-S/B/16` and `DINO+KoLeo` from `lite_ssl`, official `DINO-S/16`, `I-JEPA-H/14`, and `DINOv2-S/14` with its `LVD-142M` overlap flagged) plus five 3-seed, 200-epoch alias-free (`M = 17`) Imagenette `ViT-S/16` single-factor controls (`Ref-H64`, `Ref-NoBN`, `Ref-λ.931`, `Ref-NoBN-λ.931`, `Ref-StopGrad`), every model scores below chance on PatchShuf and NINCO (**0.217–0.468**), while most pretrained backbones still rank far-OOD textures (`DTD`, 4/6) and unrelated species (`iNaturalist-OOD`, 5/6) above chance. Full-validation (`N = 3,925`) 384D CLS diagnostics show that the backbone never collapses (**178.1–236.4/384** with projector BatchNorm), and raising `λ_eff` from `0.723` to `0.931` (`Ref-λ.931`) restores 64D head rank from **18.3** to **57.9/64** (**CovErr 0.62**, **89.1%** head probe) while deepening 64D inversion (**0.378** PatchShuf, **0.301** NINCO, every singular value below chance).
- **1,000-class ImageNet-1K and why I-JEPA broke fitted SSD:** On 10-class Imagenette, fitted `SSD` recovers **0.956–0.992** NINCO AUROC on ImageNet-pretrained backbones. Scaling to all 1,000 ImageNet-1K validation classes (`N_fit = 45,000`) leaves log-volume inverted (**0.319–0.450**) and narrows single-token `SSD-100` / Deep `k`-NN gains to **0.531–0.717** (**0.755–0.777** on DINOv2). Simple derivative-free zero-shot scores avoid inversion on most models: pre-LayerNorm Euclidean norm `+‖h_pre‖₂` reaches **0.587–0.850** on 5/6 backbones (failing on DINOv2 at **0.421**), and Patch Dispersion reaches **0.608–0.708** across all six. That also solved a puzzle from our first release, where fitted `SSD` fell below chance on `I-JEPA-H/14`: on mean-pooled patch tokens, spatial agreement across patches is encoded directly in feature norm (`+‖h_pre‖₂ = 0.850`, `s_rad = 0.651`, Patch Dispersion `0.669`), so `ℓ₂`-normalizing inside `SSD` and cosine `k`-NN strips that signal and drops them to **0.337–0.490**.

The theory pins down both the mechanism and several measurement traps. In 1D we prove the inverse-density slope cap, the valley-cliff versus mode-folding dichotomy, and the finite-batch Poincaré window before global collapse, contrasted directly with bijective KL. On the measurement side, a terminal LayerNorm knocks out two singular values on single-token readouts (`r = d − 2`) and one on mean-pooled readouts (`r = d − 1`), while `m < r` orthonormal VJP sketches carry strict upward Jensen bias: on pretrained ViTs, VJP-16 overestimates exact `float64` log-volume by **186** to **4,301 nats**, creating false inversions of its own on DINOv2 upsampled MNIST (**0.145 → 0.627**) and `98²` SVHN (**0.482 → 0.816**) even as PatchShuf and NINCO stay inverted under exact SVD (**0.157–0.428**). Implementation audits in Appendix D also catch coarse `M = 3` Epps-Pulley quadrature aliasing (`10/10` seeds at `1×` init vs. `0/10` at `M = 17`) and show that adding post-hoc Gaussian input noise on Pre-LN ViTs floors low-contrast patch variance to fabricate OOD separation on smooth SVHN (**0.505 → 0.965**). All 53 core analytical steps remain formalized in Lean 4 (`v4.37.1`, zero `sorry`, unchanged since `v0.1.0`).

The scope stays narrow. Proposition 1 is local and 1D; pointwise volume bounds in `d = D ≥ 2`, quantitative contraction rates for discrete multi-crop orbits in `d ≪ D`, target-conditioned masked predictors such as `I-JEPA`, and matched-matvec Lanczos/Chebyshev trace-log estimators remain open, and official ImageNet-1K LeJEPA checkpoints are still unreleased. None of this proves JEPA-SCORE never works or that SIGReg is broken. Global embedding checks and local Jacobian volume measure different things, so anyone deploying a Jacobian OOD score should test its ranking directly on PatchShuf before trusting it, and match feature-space alternatives to the readout geometry.

## My role in the autonomous laboratory: USB cable

There was no single majestic prompt and no autonomous lab meeting where the agents elected a principal investigator. I kept opening focused OpenCode sessions and carrying the relevant material between them: the wiki answer, the repo, the current PDF, raw ledgers, and the latest review.

One session would adversarially review the paper. The next would fix the feedback. Another would perform an editorial pass and discover that the previous fix had introduced a new contradiction. Gemini and Kimi implemented, derived, criticized, and rewrote. Local Qwen handled the first explanation and parts of the home-lab workflow. Skills such as `ml-paper-writing`, `ml-training-recipes`, `academic-plotting`, and `humanizer` supplied checklists and constraints.

My job was to keep each context window small enough to be useful, keep the API bill inside the atmosphere, and insist that claims be checked against code and evidence. Human-in-the-loop sometimes meant being a courier with a credit card.

The review loop earned its electricity. It caught validation leakage, prose that disagreed with TSV files, missing baselines, overextended proofs, an AI co-author who could not accept legal responsibility, and figure text small enough to qualify as microfilm. Each criticism needed its own verification; a confident adversarial review can be wrong in the same confident tone as a confident abstract.

That is also why the repository contains deterministic ledgers and the paper contains formal proofs. The authors reviewed the mathematical claims, citations, tests, and empirical entries. Lean checked the formalized results mechanically. Gemini, Kimi, and Claude did a great deal of work, but none of them gets to hide behind the keyboard when a number is wrong. Neither do we.

## The singularity has a context limit

A physician and a mathematician can now use the same home setup to improve the systems their agents run on, as in the [mlx-serve refactor](https://github.com/ddalcu/mlx-serve/pull/1712), and to carry an ML question into a preprint. Small research and development teams have acquired an alarming amount of leverage. I find that genuinely fascinating.

The leverage does not make a draft correct, peer-reviewed, or important by declaration. It makes iteration cheap enough that weak ideas can be killed quickly and an intuition can be developed before sunset rather than deferred to another day, week, or year. The scarce inputs are still the question, the judgment that an anomaly deserves another seed, and the willingness to let a beloved hypothesis die when the control run tells it to.

Kerem's intuition started the loop. The agents supplied breadth and stamina. I supplied context plumbing, hardware, and the occasional instruction to stop admiring our own abstract. The resulting preprint is a symbiotic piece of work, shaped by Kerem's intuition, my context and hardware, and the models' contributions to an extended mind. Responsibility for any remaining mistakes stays with the human authors, who are also the only ones eligible to sign for it.

You can download the latest preprint PDF (`v0.2.0`) from [GitHub Releases](https://github.com/cango91/beyond-full-rank/releases/latest) while we sort out an arXiv endorsement (arXiv now enforces endorsement for first submissions in these categories, which is fair enough given the AI-slop flood). The [public repository](https://github.com/cango91/beyond-full-rank) has the full source, changelog, code, TSV ledgers, figure scripts, and Lean proofs. The English narrated video explainer is [up on YouTube](https://youtu.be/OSM9VNKW52s), with a Turkish version on the way.
