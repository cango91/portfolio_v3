(() => {
  const I18N = {
    en: {
      page_title: 'Can Göloğlu | Independent Researcher',
      k102: 'Skip to content',
      k70: 'Nowadays',
      k71: 'Evolution',
      k69: 'Artifacts',
      k72: 'Home Lab',
      k73: 'Notes',
      k74: 'Origin',
      k75: 'Ping',
      k45: 'RESEARCH · LOCAL AI · OPEN SOURCE',
      k101: '<strong class="hl">Tinkering with reality</strong> | <strong>Whispering to infant machine gods</strong> | <strong>Open Source Contributor &amp; Advocate</strong>',
      k17: 'Former Artisanal Developer · Medical Doctor · Independent Researcher',
      k68: "{ago} I wrote React components by hand like some kind of medieval blacksmith. Now I turn hunches my cortex hasn't quite caught up to into home-lab experiments, contribute to local AI infrastructure, and supervise agents writing systems code in languages I learned last Tuesday. The coffee remains manual. For now...",
      k18: 'Preprint ↗',
      k19: 'Resumé (PDF)',
      k109: 'Portfolio Stack',
      k110: 'Plain HTML · CSS · JS',
      k116: 'Load',
      k117: 'Agentic Engineering',
      k118: 'Local LLMs / MLX',
      k119: 'Verification Harnesses',
      k120: 'Clinical Triage Mindset',
      k121: 'Zero-Bloat Web (<14kB)',
      curtain_load: 'loading…',
      curtain_more: 'scroll to discover more',
      k111: 'Current Loop',
      k112: 'Ask question → Run controls → Adversarial review',
      k28: 'Nowadays',
      k79: "Stuff I've worked on recently",
      k122: 'With great test-time compute comes greatly accelerated ML research',
      k123: 'At 9:51 PM, mathematician Recep Kerem Çelik asked my local wiki to explain JEPA. Within an hour we had an experiment repo; within a week, an ML preprint (<strong>Beyond Full Rank</strong>) with 53 machine-checked Lean 4 proofs.',
      k124: 'Our first hypothesis died under controls, which is the best thing a control run can do. What survived was stranger: Gaussianized JEPAs can pass every standard representation health check while ranking out-of-distribution inputs backwards.',
      k125: 'Two humans, a home GPU, and a relay of coding and adversarial review agents turned a late-night itch into variational bounds, multi-seed ViT ablations, and deterministic TSV ledgers.',
      k126: 'What actually breaks',
      k127: '1D slope cap',
      k128: 'Worst inversion',
      k129: '224² ViTs audited',
      k130: '6 pretrained + 5 controls',
      k131: 'Formalization',
      k132: "Matching a Gaussian stretches dense regions; view invariance flattens them. In <code>d = D</code>, SIGReg's bounded gradient caps slopes at <code>O(1/p(x))</code> where bijective KL's <code>−log|det J|</code> barrier holds. In <code>d ≪ D</code>, crops and color jitter shrink singular values along training orbits while marginal matchers constrain only fiber integrals.",
      k133: "Across 11 native <code>224²</code> ViTs (including five 3-seed alias-free Imagenette controls), log-volume inverts on PatchShuf and NINCO (0.217–0.468), exact <code>float64</code> SVD exposes +186 to +4,301 nats of upward VJP-16 bias, and ImageNet-1K controls show why <code>ℓ₂</code>-normalization strips I-JEPA's patch-agreement norm (+‖h<sub>pre</sub>‖<sub>2</sub> = 0.850 vs. 0.337–0.490).",
      k36: 'From a quoted tag to a merged Zig refactor',
      k30: "In <strong>mlx-serve</strong>, a zero-Python Zig server for Apple Silicon, Qwen4 corrupted answers that quoted <code>&lt;/think&gt;</code> or other models' control tags. My agent traced the bug to token-ID erasure and dialect-confused stream splitting.",
      k31: 'The first review landed 49 minutes after opening: real bug, sound approach, hardware proof required. Later reviews forced a larger structural cleanup. PR #1712 merged upstream eight days and 14 commits later.',
      k32: 'My largest open-source contribution so far, and probably the widest-reaching. I learned Zig existed on opening day; I supplied the bug, direction, hardware runs, and review decisions while the agent handled syntax.',
      k35: 'What landed upstream',
      k21: 'Bug + approach confirmed',
      k22: '49 min',
      k23: 'Opened → merged',
      k24: '8 days',
      k25: 'Final diff · 26 files',
      k26: 'Net change',
      k27: '+1,967 lines',
      k33: 'The final patch routes token IDs and UTF-8 through one ReasoningGate for streaming and non-streaming responses across all three APIs. Live M3 Max checks verified byte-identical behavior, including tool calls quoting think tags.',
      k34: 'The agent opened <a href="https://github.com/ddalcu/mlx-serve/issues/1721" target="_blank" rel="noreferrer noopener">follow-up issue #1721</a> for an edge case needing maintainer design input; another contributor reproduced it on Qwen3.5-4B. The maintainer fixed the assistant-history half on main the day the PR merged, kept the sampling half as-is on purpose, and closed the issue as completed.',
      k20: 'Read merged PR #1712 ↗',
      k29: 'See how the edge case closed ↗',
      k43: 'How an M.D. ended up herding bots',
      k44: 'As the singularity draws nearer',
      k38: 'Clinical diagnostics & health AI',
      k37: 'Started as a general practitioner, moved into clinical systems design, and later led the Data Science team at Acıbadem Technology on AI-assisted ICU software and diabetic retinopathy classifiers. Turns out debugging a tired hospital workflow is great prep for debugging flaky software, minus the malpractice insurance.',
      k40: 'Hand-carved full-stack era',
      k39: 'Back when typing every semicolon yourself was still normal, I wrote Python, TypeScript, C#/.NET, Vue, React, Django, and Postgres by hand. At Bayanat (SJAC), an open-source war-crimes documentation platform, I built OpenAI Whisper transcription, OpenAPI v3 specs, CI/CD pipelines, and logging dashboards.',
      k42: 'Agentic orchestration & independent research',
      k41: 'I barely type syntax by hand anymore. The work is framing questions and building verification harnesses that catch a model the second it starts confidently bluffing. The same loop now drives systems patches and ML research: pose a hypothesis, run controls, feed the evidence to an adversarial reviewer, repeat.',
      k8: 'Selected Artifacts',
      k9: 'Research, agent-built ships & pre-AI fossils',
      art_more: 'Show more',
      art_less: 'Show less',
      k6: 'Nowadays items',
      k5: 'Previous nowadays item',
      k4: 'Next nowadays item',
      k47: 'All (11)',
      k50: 'Research',
      k46: 'AI & Agents',
      k51: 'Systems & Privacy',
      k49: 'Health & Impact',
      k48: 'Artisanal Era',
      preview: 'Preview',
      k107: 'PREPRINT',
      k92: 'With Recep Kerem Çelik: a full-rank, linearly separable JEPA can flip the local Jacobian volume ordering its density surrogate relies on. Theory, controlled vision experiments, and 53 Lean 4 declarations.',
      k16: 'Code & proofs ↗',
      k100: 'Research Note →',
      k10: 'Preprint ↗',
      k93: 'Merged Zig refactor unifying token-ID and text reasoning boundaries in ReasoningGate across OpenAI, Anthropic, and Responses APIs. Twenty-six files, net +1,967 lines, independently reproduced follow-up included.',
      k96: 'Model-agnostic scaffold for an LLM-maintained Markdown wiki: Python handles indexing, deduplication, pre-commit lint, and commits, while Rust llmwiki-tool guards the link graph.',
      k99: 'Lab Note →',
      k115: 'Public Template ↗',
      k89: 'Android app that strips tracking junk off URLs before you share them, because nobody needs a 400-character link to view a video of talking cats. Shipped to Google Play with AI-assisted coding.',
      k86: 'Self-hosted open-source platform for documenting human-rights violations and war crimes. I built OpenAI Whisper auto-transcription, OASv3.x API docs, CI/CD, and logging dashboards.',
      k91: "Fast Rust CLI that globs a directory tree into one text payload so you can dump a repo's context into an LLM without twenty copy-pastes.",
      k95: 'Local YouTube video summarizer with a Gradio UI and an Apple Silicon PyTorch/Transformers backend, for when a 40-minute video really should have been three bullet points.',
      k90: 'Telemedicine app connecting field clinicians with specialists, with encryption at rest and AI-assisted diabetic retinopathy image classification.',
      k94: 'Birthday gift finder that won 1st place in the "Automate Your Life" hackathon, built in 5 days by 6 devs and 4 UX designers who clearly struggled to buy presents.',
      k88: 'End-to-end encrypted real-time chat with Web Crypto API and a singly-linked-list encrypted metadata architecture to limit breach blast radius.',
      k87: 'Pure HTML/CSS/JS Klondike Solitaire (early proof I could survive without React), paired with email-verify, a small open-source Django package on PyPI.',
      k63: 'The Home Lab',
      k67: 'M3 Max · 128 GB | RYZEN 7 9800X3D · RTX 4070 Ti SUPER · 64 GB',
      k106: 'LIVE',
      k104: 'PAUSED · DEMO',
      k108: 'SEEDED',
      k105: 'AMBITIOUS · UNBUILT',
      k66: 'Karpathy-style persistent wiki maintained by local models. Raw sources stay immutable while local pipelines ingest web pages, vision-transcribed PDFs, and Whisper/diarized YouTube frames into a qmd hybrid BM25 + vector + LLM search graph.',
      k62: 'Fully agentic game-dev attempt: a deterministic pure-Rust sim bridged into Godot 4.7, built through Godot, Aseprite, and ComfyUI MCPs with asset recipe sidecars and local Qwen coding lanes. Playable 2-player duel demo; paused before repo cleanup.',
      k64: 'JEPA-SCORE volume-inversion research with Recep Kerem Çelik: variational theory, controlled vision experiments, deterministic TSV ledgers, and 53 Lean 4 declarations. The preprint is on arXiv; code, proofs, and ledgers are archived on Zenodo.',
      k65: 'Early harness scaffold for conservative local self-improvement around mlx-serve, OpenCode, and frozen local Qwen models: raw-response capture, control-token forensics, deterministic evals, and a gated candidate ledger. Built; live evolution loops not yet proven.',
      k77: 'Lab Notes <span class="cc">// Field Logs</span>',
      k76: 'All notes →',
      k78: 'Bench logs, failure autopsies, and research origin stories from local models and tools, whether or not they belong to a listed project.',
      k60: 'Horizon <span class="cc">// Outside the Silicon Realm</span>',
      k61: 'Sitting honestly somewhere between hardware budget, lab-safety reality, and stubborn singularitarian optimism: once local agents can run tight eval loops in code, the obvious next frontier for an M.D. is bringing closed-loop agency back to atoms and cells.',
      k55: 'Infinite-axis 3D printing',
      k54: 'Non-planar fabrication steered by CAD and toolpath agents.',
      k57: 'Low-cost DIY cell lab',
      k56: 'Open-hardware microscopy, sterile bench, and reproducible wetware protocols.',
      k59: 'Autonomous experimentation',
      k58: 'Local vision and sensors closing the hypothesis → run → verify loop on the physical plane.',
      k82: 'The Human Behind the Agents',
      k85: 'Türkiye 🇹🇷 · Remote Worldwide',
      k83: "I'm <strong>Can</strong>. I graduated from medical school (M.D., Başkent University) and spent 20 years tinkering with code on the side before finally admitting software had won. Clinical training mostly left me with a habit of triaging broken systems calmly, and an unreasonably high tolerance for bad UX after years of hospital software.",
      k84: 'Off the keyboard, I sail, snowboard, and boulder. I am bravely resisting the urge to turn that into a LinkedIn post about what tacking into a headwind taught me about software engineering and AI (complete with one-sentence paragraphs and "Agree?").',
      k81: 'Whisper Again ↻',
      k97: 'Open a Channel',
      k98: 'Humans & polite agents welcome',
      copy: 'Copy address',
      copied: 'Copied ✓',
      k14: 'PRs, Rust tools, Zig patches',
      k15: 'Independent Researcher',
      k11: 'Resumé',
      k13: 'can-gologlu-resume-en.pdf',
      k12: 'Classic PDF format',
      k53: '© {year} Can Göloğlu · 0 frameworks · built with OpenCode by a <span class="pantheon"><button class="pantheon-btn" id="pantheon-btn" type="button" aria-expanded="false" aria-describedby="pantheon-tip">tiny pantheon of infant gods</button><span class="pantheon-tip" id="pantheon-tip" role="tooltip"><strong>The pantheon</strong><span>Gemini</span><span>Kimi</span><span>DeepSeek V4.1 Flash</span><a href="https://huggingface.co/ddalcu/NemoChonk-Nano-95B-A7B-Preview-MLX-Serve-MXFP4-8bit" target="_blank" rel="noreferrer noopener">NemoChonk Nano 95B A7B (MLX)</a><a href="https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-MLX-AD-8bit" target="_blank" rel="noreferrer noopener">Qwen4 Uncensored</a></span></span>.',
      k52: 'Why <14kB?',
      k3: 'Primary navigation',

      aria_theme_light: 'Switch to light theme',
      aria_theme_dark: 'Switch to dark theme',
      aria_dys_on: 'Enable dyslexia reading mode (OpenDyslexic font)',
      aria_dys_off: 'Disable dyslexia reading mode',
      aria_lang: 'Türkçeye geç (Switch language to Turkish)',
      k7: 'Page telemetry',
      k2: 'Filter projects',
      k1: 'Close preview',
      k0: 'Portrait of Can Göloğlu',
      sr_preview: 'Preview {t} screenshot',
      sr_shot_alt: '{t} screenshot',
      sr_filtered: 'Showing {n} projects in {c}.',
      sr_copied: 'Email address copied to clipboard.',
      sr_dys_on: 'Dyslexia reading mode enabled with OpenDyslexic font.',
      sr_dys_off: 'Dyslexia reading mode disabled.',
      sr_theme_light: 'Switched to light theme.',
      sr_theme_dark: 'Switched to dark theme.',
      oracles: [
        'Diagnosis: acute React dependency bloat. Rx: 1 TCP round-trip of vanilla HTML.',
        'PR #1712 merged after 14 commits. The M3 Max has requested a weekend.',
        '0 node_modules directories were harmed in the rendering of this portfolio.',
        'Former artisanal div-aligner, now supervising 35B-parameter thoughts.',
        'Draft LinkedIn post deleted: "What falling off a bouldering mat taught me about tokenizers."',
        'Apollo 11 flew to the Moon on 72 kB of ROM. Modern portfolios ship 4 MB of JS to center a name.',
      ],
    },
    tr: {
      page_title: 'Can Göloğlu | Bağımsız Araştırmacı',
      k102: 'İçeriğe geç',
      k70: 'Bu aralar',
      k71: 'Evrim',
      k69: 'Üretimler',
      k72: 'Ev Labı',
      k73: 'Notlar',
      k74: 'Hikâye',
      k75: 'İletişim',
      k45: 'ARAŞTIRMA · YEREL YZ · AÇIK KAYNAK',
      k101: '<strong class="hl">Gerçekliği kurcalıyorum</strong> | <strong>Bebek makine tanrılarına fısıldıyorum</strong> | <strong>Açık Kaynak Katkıcısı &amp; Savunucusu</strong>',
      k17: 'Eski Zanaatkâr Geliştirici · Tıp Doktoru · Bağımsız Araştırmacı',
      k68: '{ago} React bileşenlerini demir döver gibi tek tek elle yazıyordum. Şimdi korteksimin hâlâ yetişmeye çalıştığı sezgileri ev laboratuvarında deneylere dönüştürüyor, yerel YZ altyapısına katkı veriyor ve ismini cismini o an öğrendiğim dillerde sistem kodu yazan ajanları denetliyorum. Kahve (şimdilik) hâlâ elle hazırlanıyor.',
      k18: 'Ön Baskı ↗',
      k19: 'Özgeçmiş (PDF)',
      k109: 'Bu Portföyün Yığını',
      k110: 'Saf HTML · CSS · JS',
      k116: 'Yükleme',
      k117: 'Ajan Mühendisliği',
      k118: "Yerel LLM'ler / MLX",
      k119: 'Doğrulama Testleri',
      k120: 'Klinik Triyaj Zihniyeti',
      k121: 'Sıfır Yük (zero-bloat) Web (<14kB)',
      curtain_load: 'yükleniyor…',
      curtain_more: 'daha fazlası için kaydır',
      k111: 'Güncel Döngü',
      k112: 'Soru sor → Kontrol koş → Çürütmeye çalış',
      k28: 'Bu aralar',
      k79: 'Son zamanlardaki uğraşlarım',
      k122: "Test-zamanı compute'la ulaşılan hakikat",
      k123: "Saat 21.51'de matematikçi Recep Kerem Çelik, yerel wiki'mden JEPA'yı açıklamasını istedi. Bir saat içinde bir deney deposu, bir hafta dolmadan 53 makine onaylı Lean 4 kanıtıyla bir ML ön baskısı (<strong>Beyond Full Rank</strong>) çıktı.",
      k124: "İlk hipotezimiz kontrollerde öldü; bir kontrol koşusunun yapabileceği en iyi şey de budur. Geriye kalan daha tuhaftı: Gausslaştırılmış JEPA'lar tüm standart temsil sağlık testlerinden geçerken dağılım dışı girdileri tersten sıralayabiliyor.",
      k125: "İki insan, bir ev GPU'su ve birbirini denetleyen kodlama-inceleme ajanları, gece yarısı başlayan bir merakı varyasyonel sınırlara, çok tohumlu ViT eksiltme deneylerine ve deterministik TSV kayıtlarına dönüştürdü.",
      k126: 'Gerçekte bozulan ne',
      k127: '1B eğim tavanı',
      k128: 'En sert tersinme',
      k129: '224² ViT taraması',
      k130: '6 hazır + 5 kontrol',
      k131: 'Biçimsel kanıt',
      k132: "Gauss hedefine uymak yoğun bölgeleri gerer; görünüm değişmezliği aynı bölgeleri düzleştirir. <code>d = D</code> rejiminde SIGReg'in sınırlı gradyanı eğimi <code>O(1/p(x))</code> ile sınırlar; bijektif KL'nin <code>−log|det J|</code> bariyeri bunu engeller. <code>d ≪ D</code> rejiminde ise kırpma ve renk oynamaları eğitim yörüngelerinde tekil değerleri daraltırken marjinal eşleyiciler yalnızca lif integrallerini tutar.",
      k133: "Beşi 3 tohumlu örtüşmesiz Imagenette kontrolü olan 11 doğal <code>224²</code> ViT'nin tamamında log-hacim PatchShuf ve NINCO'da tersine dönüyor (0,217–0,468); kesin <code>float64</code> SVD, VJP-16'nın +186 ile +4.301 nat arası yukarı yönlü yanlılığını ortaya koyuyor ve ImageNet-1K kontrolleri <code>ℓ₂</code> normalizasyonunun I-JEPA'daki yama uyumu normunu nasıl sildiğini gösteriyor (+‖h<sub>pre</sub>‖<sub>2</sub> = 0,850 vs. 0,337–0,490).",
      k36: 'Alıntılanan bir etiketten birleştirilmiş Zig refaktörüne',
      k30: "Apple Silicon için Python'suz Zig çıkarım sunucusu <strong>mlx-serve</strong>'de Qwen4, sıradan metin <code>&lt;/think&gt;</code> ya da başka modellerin kontrol etiketlerini alıntıladığında yanıtları bozuyordu. Kodlama ajanımı hataya saldım; sorunu token kimliklerinin silinmesine ve akış ayrımının lehçeleri karıştırmasına kadar kovaladı.",
      k31: "İlk inceleme PR açıldıktan 49 dakika sonra geldi: hata gerçekti, yaklaşım kabul edilmişti; kalan şart donanım kanıtıydı. Sonraki incelemeler çok daha büyük bir yapısal temizlik istedi. PR #1712, 14 commit ve sekiz gün sonunda ana depoya kabul edildi.",
      k32: "Bu şimdiye kadarki hem tek seferdeki en büyük açık kaynak katkım; hem de muhtemelen en geniş kitlelere dokunacak olanı. PR'ı açtığımız gün Zig diye bir dilin varlığını öğrendim. Hatayı, yönü, donanım koşularını ve inceleme kararlarını ben verdim; sözdizimini ajan yazdı.",
      k35: "Ana depoya neler girdi",
      k21: 'Hata + yaklaşım onayı',
      k22: '49 dk',
      k23: 'Açılış → birleştirme',
      k24: '8 gün',
      k25: 'Son fark · 26 dosya',
      k26: 'Net değişim',
      k27: '+1.967 satır',
      k33: "Son yama, token kimlikleriyle UTF-8'i OpenAI, Anthropic ve Responses API'lerinde akışlı ve akışsız yanıtlar için tek bir ortak ReasoningGate üzerinden geçiriyor. Canlı M3 Max kontrolleri, think etiketlerini alıntılayan araç çağrıları dahil bayt-birebir davranışı doğruladı.",
      k34: 'Ajan, sahiplerin tasarım kararını gerektiren bir kenar durumu için de <a href="https://github.com/ddalcu/mlx-serve/issues/1721" target="_blank" rel="noreferrer noopener">#1721 takip konusunu</a> açtı; başka bir katkıcı sorunu Qwen3.5-4B ile bağımsız olarak tekrarladı. Sahip, PR birleştikten aynı gün ana depoda geçmişin yarısını düzeltti, örnekleme yarısını bilerek dokunmadan bıraktı ve konuyu tamamlandı olarak kapattı.',
      k20: "Birleştirilen PR #1712'yi oku ↗",
      k29: 'Kenar durum nasıl kapandı ↗',
      k43: 'Bir tıp doktoru nasıl bot çobanı oldu',
      k44: 'Tekilliğe doğru yaklaşırken',
      k38: "Klinik tanı & sağlık YZ'si",
      k37: "Pratisyen hekim olarak başladım, klinik sistem tasarımına geçtim, ardından Acıbadem Teknoloji'de Veri Bilimi Takım Lideri olarak YZ destekli yoğun bakım yazılımı ve diyabetik retinopati sınıflandırıcıları üzerine çalıştım. Yorgun bir hastane akışında sorun ayıklamak, bozuk yazılım ayıklamaya epey benziyor; sadece malpraktis sigortası gerekmiyor.",
      k40: 'El yapımı full-stack dönemi',
      k39: 'Noktalı virgülleri elle yazmanın hâlâ normal sayıldığı yıllarda Python, TypeScript, C#/.NET, Vue, React, Django ve Postgres ile uğraştım. Açık kaynaklı savaş suçları belgeleme platformu Bayanat (SJAC) için OpenAI Whisper transkripsiyonu, OpenAPI v3 belgeleri, CI/CD hatları ve log panoları geliştirdim.',
      k42: 'Ajan orkestrasyonu & bağımsız araştırma',
      k41: "Artık neredeyse hiç elle sözdizimi yazmıyorum. İşin çoğu soruyu doğru kurmak ve model kendinden emin şekilde blöf yapmaya başladığı anda onu yakalayacak doğrulama testleri yazmak. Aynı döngü artık dev sistemlerde yama da yapıyor, ML araştırmasını da yürütüyor: hipotez kur, kontrol koş, kanıtı çürütücü incelemeye ver, tekrarla.",
      k8: 'Seçilmiş Üretimler',
      k9: 'Araştırma, güncel ajan işleri & YZ öncesi fosiller',
      art_more: 'Daha fazla göster',
      art_less: 'Daha az göster',
      k6: 'Bu aralar kalemleri',
      k5: 'Önceki gündem kalemi',
      k4: 'Sonraki gündem kalemi',
      k47: 'Tümü (11)',
      k50: 'Araştırma',
      k46: 'YZ & Ajanlar',
      k51: 'Sistem & Gizlilik',
      k49: 'Sağlık & Etki',
      k48: 'Zanaat Dönemi',
      preview: 'Önizle',
      k107: 'ÖN BASKI',
      k92: "Recep Kerem Çelik ile: tam ranklı ve doğrusal olarak ayrılabilir bir JEPA, yoğunluk vekilinin dayandığı yerel Jacobian hacim sıralamasını tersine çevirebiliyor. Kuram, kontrollü görüntü deneyleri ve 53 Lean 4 bildirimi.",
      k16: 'Kod & kanıtlar ↗',
      k100: 'Araştırma Notu →',
      k10: 'Ön Baskı ↗',
      k93: "Token-ID ve metin düşünme sınırlarını OpenAI, Anthropic ve Responses API'lerinde ReasoningGate altında birleştiren, ana depoya kabul edilmiş Zig refaktörü. Yirmi altı dosya, net +1.967 satır ve bağımsız olarak tekrarlanan takip konusu.",
      k96: "LLM'lerin bakımını yaptığı Markdown wiki'ler için modelden bağımsız şablon: indeksleme, tekrar engelleme, pre-commit kontrolü ve commit işlerini Python yürütür; bağlantı grafını Rust llmwiki-tool korur.",
      k99: 'Lab Notu →',
      k115: 'Açık Şablon ↗',
      k89: "Paylaşmadan önce URL'lerdeki takipçi çöp parametreleri tek dokunuşla temizleyen native Android uygulaması. Google Play'de yayınlandı. Batılı anlamda ilk vibe-coded ürün denemem.",
      k86: 'İnsan hakları ihlallerini ve savaş suçlarını belgeleyen açık kaynak platform. OpenAI Whisper otomatik transkripsiyonu, OASv3.x API belgeleri, CI/CD ve log panosu geliştirdim.',
      k91: "Kod depolarını tek metin paketinde toplayan (ve geri patlatabilen) hızlı Rust CLI aracı; zamanında LLM'lerle aramdaki gündelik arayüz bir tarayıcı penceresiyken her gün hayatımı kolaylaştırırdı. Şimdi varlığını portfolyoyu güncellerken hatırladım...",
      k95: "Apple Silicon'a uygun PyTorch/Transformers arka ucu ve Gradio arayüzüyle yerel YouTube özetleyici; aslında üç maddelik olup 40 dakika süren videolar için.",
      k90: 'Saha hekimlerini uzmanlarla buluşturan, şifreli veri saklama ve YZ destekli diyabetik retinopati görüntü sınıflandırması sunan tele-tıp uygulaması.',
      k94: '6 geliştirici ve 4 UX tasarımcısının 5 günde çıkardığı, "Automate Your Life" hackathon 1.\'si hediye bulma uygulaması. Belli ki ekipte kimse hediye seçemiyormuş.',
      k88: 'Web Crypto API ve veri sızıntı etkisini sınırlayan şifreli tek yönlü bağlı liste üstveri mimarisiyle uçtan uca şifreli sohbet uygulaması.',
      k87: "Saf HTML/CSS/JS Klondike Solitaire (React olmadan da yaşayabildiğimin erken kanıtı) ve PyPI'daki hafif Django paketi email-verify.",
      k63: 'Ev Laboratuvarı',
      k67: 'M3 Max · 128 GB | RYZEN 7 9800X3D · RTX 4070 Ti SUPER · 64 GB',
      k106: 'CANLI',
      k104: 'DURAKLATILDI · DEMO',
      k108: 'TOHUMLANDI',
      k105: 'HEDEF · HENÜZ KURULMADI',
      k66: "Yerel modellerin bakımını yaptığı Karpathy tarzı kalıcı wiki. Ham kaynaklar değişmez kalırken yerel hatlar web sayfalarını, görsel modelle okunan PDF'leri ve Whisper/diarizasyonlu YouTube karelerini qmd hibrit BM25 + vektör + LLM arama grafına işler.",
      k62: "Tamamen ajantik oyun geliştirme denemesi: Godot 4.7'ye bağlanan deterministik saf Rust simülasyonu; Godot, Aseprite ve ComfyUI MCP'leri, tarif yan dosyaları ve yerel Qwen kodlama hatlarıyla geliştirildi. Oynanabilir 2 oyunculu düello demosu var; repo temizliği öncesi duraklatıldı.",
      k64: "Recep Kerem Çelik ile JEPA-SCORE hacim tersinmesi araştırması: varyasyonel kuram, kontrollü görüntü deneyleri, deterministik TSV kayıtları ve 53 Lean 4 bildirimi. Ön baskı arXiv'de; kod, kanıtlar ve kayıtlar Zenodo'da arşivlendi.",
      k65: 'mlx-serve, OpenCode ve dondurulmuş yerel Qwen modelleri etrafında temkinli yerel öz-iyileştirme deney iskeleti: ham yanıt kaydı, kontrol-token adli incelemesi, deterministik değerlendirmeler ve kapılı aday defteri. İskelet hazır; canlı evrim döngüleri henüz kanıtlanmadı.',
      k77: 'Lab Notları <span class="cc">// Tezgâh Kayıtları</span>',
      k76: 'Tüm notlar →',
      k78: 'Yerel modeller ve araçlardan çıkan tezgâh kayıtları, arıza analizleri ve araştırma hikâyeleri; yukarıdaki projelere bağlı olanlar da, bağımsız notlar da burada.',
      k60: 'Ufuk <span class="cc">// Silikon Dışındaki Tezgâh</span>',
      k61: 'Donanım bütçesi, laboratuvar güvenliği gerçeği ve inatçı bir tekillik iyimserliği arasında bir yerde: yerel ajanlar kodda sıkı doğrulama döngüleri kurabildiğine göre, bir tıp doktoru için sıradaki doğal sınır kapalı döngülü ajanlığı yeniden atomlara ve hücrelere taşımak.',
      k55: 'Sonsuz eksenli 3B baskı',
      k54: 'CAD ve takım yolu ajanlarının yönettiği düzlem dışı üretim.',
      k57: 'Ekonomik ev hücre laboratuvarı',
      k56: 'Açık donanım mikroskopi, steril tezgâh ve tekrarlanabilir ıslak-lab protokolleri.',
      k59: 'Otonom ev deneyciliği',
      k58: 'Yerel görsel modeller ve sensörlerle fiziksel düzlemde hipotez → deney → doğrulama döngüsü.',
      k82: 'Ajanların Arkasındaki İnsan',
      k85: 'Türkiye 🇹🇷 · Uzaktan / Global',
      k83: 'Ben <strong>Can</strong>. Tıp Fakültesini bitirdim (Başkent Üniversitesi), 20 yıl boyunca kenarda kodla uğraştım ve sonunda yazılımın kazandığını kabullendim. Klinik geçmişimden bana kalan en büyük miras, bozulan sistemlere paniklemeden triyaj yapmak ve yıllarca hastane yazılımları kullandıktan sonra kötü arayüzlere karşı geliştirdiğim çelik gibi sabır.',
      k84: 'Klavyeden uzakta yelken, snowboard ve boulder yapıyorum. Bunu tek cümlelik paragraflarla "Rüzgâra karşı tramola atmak bana yazılım mühendisliği ve yapay zekâ hakkında ne öğretti? Katılıyor musunuz?" tadında bir LinkedIn gönderisine çevirme dürtüsüne cesurca direniyorum.',
      k81: 'Tekrar Fısılda ↻',
      k97: 'Kanal Aç',
      k98: 'İnsanlar ve kibar ajanlar hoş gelir',
      copy: 'Adresi kopyala',
      copied: 'Kopyalandı ✓',
      k14: "PR'lar, Rust araçları, Zig yamaları",
      k15: 'Bağımsız Araştırmacı',
      k11: 'Özgeçmiş',
      k13: 'can-gologlu-resume-tr.pdf',
      k12: 'Klasik PDF formatı',
      k53: '© {year} Can Göloğlu · 0 framework · OpenCode ile bir <span class="pantheon"><button class="pantheon-btn" id="pantheon-btn" type="button" aria-expanded="false" aria-describedby="pantheon-tip">minik panteon dolusu bebek tanrı</button><span class="pantheon-tip" id="pantheon-tip" role="tooltip"><strong>Tanrılar panteonu</strong><span>Gemini</span><span>Kimi</span><span>DeepSeek V4.1 Flash</span><a href="https://huggingface.co/ddalcu/NemoChonk-Nano-95B-A7B-Preview-MLX-Serve-MXFP4-8bit" target="_blank" rel="noreferrer noopener">NemoChonk Nano 95B A7B (MLX)</a><a href="https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-MLX-AD-8bit" target="_blank" rel="noreferrer noopener">Qwen4 Uncensored</a></span></span> tarafından yapıldı.',
      k52: 'Neden <14kB?',
      k3: 'Ana gezinme',

      aria_theme_light: 'Açık temaya geç',
      aria_theme_dark: 'Koyu temaya geç',
      aria_dys_on: 'Disleksi okuma modunu aç (OpenDyslexic yazı tipi)',
      aria_dys_off: 'Disleksi okuma modunu kapat',
      aria_lang: 'Switch language to English (İngilizceye geç)',
      k7: 'Sayfa telemetrisi',
      k2: 'Projeleri filtrele',
      k1: 'Önizlemeyi kapat',
      k0: 'Can Göloğlu portresi',
      sr_preview: '{t} ekran görüntüsünü önizle',
      sr_shot_alt: '{t} ekran görüntüsü',
      sr_filtered: '{c} kategorisinde {n} proje gösteriliyor.',
      sr_copied: 'E-posta adresi panoya kopyalandı.',
      sr_dys_on: 'Disleksi okuma modu OpenDyslexic yazı tipiyle açıldı.',
      sr_dys_off: 'Disleksi okuma modu kapatıldı.',
      sr_theme_light: 'Açık temaya geçildi.',
      sr_theme_dark: 'Koyu temaya geçildi.',
      oracles: [
        'Tanı: akut React bağımlılık şişkinliği. Reçete: 1 TCP turunda saf HTML.',
        'PR #1712 14 commit sonunda birleşti. M3 Max hafta sonu talep etti.',
        'Bu portföy render edilirken hiçbir node_modules klasörü zarar görmedi.',
        'Eski zanaatkâr div hizalayıcısı, şimdi 35B parametreli düşünceleri denetliyor.',
        'Taslak LinkedIn gönderisi silindi: "Bouldering minderine düşmek bana tokenizer\'lar hakkında ne öğretti?"',
        "Apollo 11 Ay'a 72 kB ROM ile gitti. Modern portföyler bir ismi ortalamak için 4 MB JS indiriyor.",
      ],
    },
  };

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const root = document.documentElement;

  const pantheonStyle = document.createElement('style');
  pantheonStyle.textContent = `.pantheon{position:relative;display:inline-block}.pantheon-btn{background:none;border:0;padding:0;font:inherit;color:var(--cyan);cursor:pointer;text-decoration:underline dotted;text-underline-offset:3px}.pantheon-btn:hover,.pantheon-btn:focus-visible{color:var(--text)}.pantheon-tip strong{background-image:var(--role-gradient);-webkit-background-clip:text;background-clip:text;color:transparent;font-weight:700}.pantheon-tip{position:absolute;bottom:calc(100% + .55rem);left:0;z-index:30;display:grid;gap:.3rem;width:max-content;max-width:min(19rem,calc(100vw - 2rem));padding:.65rem .75rem;border:1px solid var(--border-hi);border-radius:10px;background:var(--surface-hi);color:var(--text);box-shadow:0 12px 32px rgba(0,0,0,.35);font:600 .72rem/1.4 var(--mono);text-align:left;opacity:0;visibility:hidden;pointer-events:none;transform:translateY(4px);transition:opacity .16s var(--ease),transform .16s var(--ease),visibility .16s}.pantheon:hover .pantheon-tip,.pantheon:focus-within .pantheon-tip,.pantheon-btn[aria-expanded="true"]+.pantheon-tip{opacity:1;visibility:visible;pointer-events:auto;transform:translateY(0)}.pantheon-tip::after{content:"";position:absolute;top:100%;left:1rem;border:6px solid transparent;border-top-color:var(--surface-hi)}`;
  document.head.appendChild(pantheonStyle);

  // Everything the first paint doesn't need: the telemetry strip, the
  // Nowadays rail, the artifacts clamp, the mobile section rail, and the
  // below-the-fold furniture (horizon, notes list, origin,
  // contact, lightbox). Injected pre-paint like the pantheon tooltip, so
  // index.html keeps its IW10 budget.
  const uiStyle = document.createElement('style');
  uiStyle.textContent = `[data-theme="light"]{--bg:#f2f6f7;--bg2:#e6eef0;--surface:rgba(255,255,255,.84);--surface-hi:rgba(255,255,255,.96);--border:rgba(0,115,105,.18);--border-hi:rgba(0,115,105,.45);--text:#0b151a;--muted:#47606b;--cyan:#007367;--on-cyan:#fff;--crimson:#d61f45;--amber:#b87800;--cc:#007000;--role-gradient:linear-gradient(100deg,#007367 0%,#6d28d9 52%,#be185d 100%)}[data-theme="light"] .btn-p:hover{background:#005d53;color:#fff}[data-dyslexia="1"]{--sans:"OpenDyslexic",system-ui,-apple-system,sans-serif;letter-spacing:.035em;word-spacing:.12em}[data-dyslexia="1"] p,[data-dyslexia="1"] li{line-height:1.85;max-width:64ch}[data-dyslexia="1"] .dot{animation:none!important}.brand .dot{transition:background-color .3s var(--ease),box-shadow .3s var(--ease)}.brand::after{content:"";position:absolute;left:4px;top:50%;width:8px;height:8px;border-top:2.5px solid var(--cyan);border-right:2.5px solid var(--cyan);transform:translate(-50%,-50%) rotate(-45deg) scale(.4);opacity:0;filter:drop-shadow(0 0 6px var(--cyan));transition:opacity .3s var(--ease),transform .35s var(--ease)}.scrolled .brand .dot{background-color:transparent;box-shadow:0 0 10px transparent}.scrolled .brand::after{opacity:1;transform:translate(-50%,-50%) rotate(-45deg) scale(1)}section{padding:clamp(2.2rem,5.5vh,4.2rem) 0;scroll-margin-top:66px}.stat{min-width:0;padding:.8rem 1rem;border-radius:var(--rad);background:var(--surface);border:1px solid var(--border);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px)}.stat .k{display:block;font:600 .68rem/1 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}.stat .v{display:block;margin-top:.35rem;font:700 .88rem/1.3 var(--mono);color:var(--text)}.bar{height:4px;width:64px;align-self:center;margin:0;border-radius:99px;background:rgba(128,160,170,.2);overflow:hidden}.bar>i{display:block;height:100%;width:66%;background:linear-gradient(90deg,var(--cyan),var(--crimson));border-radius:99px;transition:width .5s var(--ease)}.merge-stats{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.65rem;margin:.9rem 0 1rem}.nav{padding:.45rem clamp(1.1rem,4vw,2rem)}.telem{margin-top:2.1rem;display:flex;flex-wrap:wrap;gap:.45rem 1.4rem;align-items:baseline;padding:.8rem 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border)}.telem .stat{display:flex;gap:.5rem;align-items:baseline;flex-wrap:wrap;min-width:0;min-height:26px;background:none;border:0;padding:0;backdrop-filter:none;-webkit-backdrop-filter:none}.telem .stat .k{font:600 .66rem/1.6 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}.telem .stat .v{margin-top:0;min-width:12ch;font:700 .82rem/1.6 var(--mono);color:var(--text)}.telem .bar{align-self:center;width:64px;margin:0}.telem .stat+.stat::before{content:"//";color:var(--border-hi);margin-right:.5rem}.merge-stats .stat{display:block;padding:.7rem .8rem;border:1px solid var(--border);border-radius:var(--rad);background:var(--surface)}.merge-stats .k,.merge-stats .v{display:block}.merge-stats .v{margin-top:.35rem;font-size:.82rem}.now-tools{display:flex;align-items:center;justify-content:flex-end;gap:.8rem;flex-wrap:wrap}.now-controls{display:flex;gap:.35rem}.now-controls .ico-btn{min-width:34px;padding:.42rem .65rem}.now-controls .ico-btn:disabled{opacity:.45;cursor:default;border-color:var(--border);color:var(--muted)}.nowwrap{position:relative}.nowwrap::after{content:"";position:absolute;top:0;right:0;bottom:0;width:72px;background:linear-gradient(90deg,transparent,var(--bg));pointer-events:none;transition:opacity .3s var(--ease)}.nowwrap.end::after{opacity:0}.nowtrack{display:flex;align-items:stretch;gap:1rem;overflow-x:auto;scroll-snap-type:x proximity;padding:.2rem .2rem .6rem;scrollbar-width:none;cursor:grab}.nowtrack::-webkit-scrollbar{display:none}.nowtrack.dragging{cursor:grabbing;scroll-snap-type:none;user-select:none}.now-item{flex:0 0 min(86vw,460px);scroll-snap-align:center;display:flex;flex-direction:column}.now-item.wide{flex-basis:min(94vw,900px)}.now-end{flex:0 0 252px;scroll-snap-align:end}.now-card{width:100%;padding:1.2rem}.now-card.pcard{justify-content:flex-start}.now-card>.now-meta{display:block;margin-bottom:1rem;color:var(--cyan)}.now-split{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:1.2rem;flex:1}.now-col{display:flex;flex-direction:column;min-width:0}.now-col+.now-col{border-left:1px solid var(--border);padding-left:1.2rem}.now-col .cta{margin-top:auto!important;padding-top:1rem}.now-card .plinks{margin-top:auto}.pwrap.clamped .pmore{position:absolute;left:0;right:0;bottom:.5rem;margin-top:0;z-index:2}.now-meta{font:600 .7rem/1.5 var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.06em}.pwrap{position:relative}.pwrap.clamped .pgrid{max-height:min(760px,calc(100svh - 350px));overflow:hidden}.pwrap.clamped::after{content:"";position:absolute;left:0;right:0;bottom:0;height:110px;background:linear-gradient(transparent,var(--bg) 82%);pointer-events:none}.pmore{display:flex;justify-content:center;margin-top:1rem}@media(max-width:860px){.links{display:flex;order:3;flex-basis:100%;gap:1.1rem;overflow-x:auto;padding:.2rem 0 .4rem;scrollbar-width:none}.links::-webkit-scrollbar{display:none}.links a{white-space:nowrap}.now-tools{flex-basis:100%;justify-content:space-between}.nowtrack{align-items:flex-start}.now-split{grid-template-columns:minmax(0,1fr)}.now-col+.now-col{border-left:0;border-top:1px solid var(--border);padding:1.2rem 0 0}.now-end{flex-basis:0}}.horizon{margin-top:1rem;border-style:dashed;border-color:color-mix(in srgb,var(--amber) 42%,transparent)}.nmini{list-style:none;margin:.85rem 0 0;padding:.75rem 0 0;border-top:1px solid var(--border);display:grid;gap:.5rem}.nmini li{display:flex;justify-content:space-between;align-items:baseline;gap:.75rem;flex-wrap:wrap;font-size:.9rem}.nmini time{font:600 .73rem/1 var(--mono);color:var(--muted)}.hgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.85rem;margin-top:.9rem;padding-top:.85rem;border-top:1px solid var(--border)}.hgrid h4{margin:0 0 .25rem;font:700 .84rem/1.3 var(--mono);color:var(--text)}.hgrid p{font-size:.86rem}.origin{display:grid;grid-template-columns:150px minmax(0,1fr);gap:1.4rem;align-items:start}.avatar{width:150px;height:150px;border-radius:20px;object-fit:cover;border:2px solid var(--border-hi);box-shadow:0 0 32px rgba(56,232,212,.16),0 0 18px rgba(255,46,84,.12)}.oracle{margin-top:1rem;padding:.85rem 1rem;border-radius:10px;border:1px dashed var(--border-hi);background:var(--surface-hi);display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap;font:500 .81rem/1.45 var(--mono)}.oracle span{color:var(--cyan)}.contact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:.85rem}.ccard{display:flex;flex-direction:column;gap:.35rem;text-decoration:none;color:var(--text)}.ccard:hover{text-decoration:none;transform:translateY(-2px)}.ccard small{font:600 .7rem/1 var(--mono);text-transform:uppercase;color:var(--muted);letter-spacing:.08em}.ccard strong{font:700 .92rem/1.3 var(--mono);color:var(--cyan);word-break:break-all}dialog{max-width:min(92vw,860px);padding:0;border:1px solid var(--border-hi);border-radius:var(--rad);background:var(--bg2);color:var(--text);box-shadow:0 24px 80px rgba(0,0,0,.65)}dialog::backdrop{background:rgba(4,8,12,.76);backdrop-filter:blur(5px)}.dlg-h{display:flex;justify-content:space-between;align-items:center;padding:.75rem 1rem;border-bottom:1px solid var(--border);font:600 .85rem/1 var(--mono)}.dlg-b{padding:.75rem;text-align:center}.dlg-b img{max-width:100%;max-height:74vh;border-radius:8px;display:block;margin:0 auto}

.sec-h{display:flex;align-items:baseline;justify-content:space-between;gap:.75rem;flex-wrap:wrap;margin-bottom:1.4rem;border-bottom:1px solid var(--border);padding-bottom:.65rem}

.sec-h h2{margin:0;font-size:clamp(1.4rem,3vw,2.05rem);letter-spacing:-.03em}

.sec-h span{font:600 .76rem/1.2 var(--mono);color:var(--cyan);text-transform:uppercase;letter-spacing:.08em}

.grid-2{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:1.2rem;align-items:start}

.grid-3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1rem}

.lab-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1rem}

.grid-2>*,.grid-3>*,.lab-grid>*,.hgrid>*,.pgrid>*,.origin>*,.contact-grid>*{min-width:0}

.card{background:var(--surface);border:1px solid var(--border);border-radius:var(--rad);padding:1.2rem;backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);transition:border-color .2s,transform .2s var(--ease)}

.card:hover{border-color:var(--border-hi)}

.card h3{margin:0 0 .45rem;font-size:1.06rem;letter-spacing:-.015em}

.card p{margin:0;color:var(--muted);font-size:.94rem}

.tag-row{display:flex;flex-wrap:wrap;gap:.4rem;margin-top:.85rem}

.tag{font:600 .7rem/1 var(--mono);padding:.3rem .5rem;border-radius:6px;background:rgba(56,232,212,.09);border:1px solid rgba(56,232,212,.22);color:var(--cyan)}

.tag.r{background:rgba(255,46,84,.1);border-color:rgba(255,46,84,.28);color:var(--crimson)}

.tag.merged{background:rgba(130,80,223,.18);border-color:rgba(163,113,247,.45);color:#a371f7}

.tag.a{background:rgba(245,185,66,.1);border-color:rgba(245,185,66,.28);color:var(--amber)}

.era-n{font:700 .74rem/1 var(--mono);color:var(--crimson);margin-bottom:.45rem;display:block;background-image:var(--role-gradient);-webkit-background-clip:text;background-clip:text}

.era-n .m,.era-n .d,.era-n .p,.era-n .t{color:inherit;font-weight:inherit;background:none}

@supports ((-webkit-background-clip:text) or (background-clip:text)){.era-n{color:transparent}}

.cc{font:500 .92em/1.4 var(--mono);color:var(--cc)}

.filters{display:flex;flex-wrap:wrap;gap:.4rem;margin-bottom:1.1rem}

.chip{background:var(--surface);color:var(--muted);border:1px solid var(--border);padding:.44rem .78rem}

.chip:hover,.chip[aria-pressed="true"]{color:var(--on-cyan);background:var(--cyan);border-color:var(--cyan)}

.pgrid{display:grid;grid-template-columns:repeat(auto-fill,minmax(min(285px,100%),1fr));gap:1rem}

.pcard{display:flex;flex-direction:column;justify-content:space-between;gap:.85rem}

.pcard.hide{display:none}

.top-row{display:flex;justify-content:space-between;align-items:flex-start;gap:.5rem}

.pcard .plinks{display:flex;flex-wrap:wrap;gap:.65rem;margin-top:.7rem;font:600 .77rem/1 var(--mono);align-items:center}

.pcard .plinks button{background:none;border:1px solid var(--border);color:var(--muted);padding:.28rem .55rem;border-radius:6px;font:inherit;cursor:pointer}

.pcard .plinks button:hover{border-color:var(--cyan);color:var(--cyan)}

footer{padding:2rem 0 3rem;border-top:1px solid var(--border);color:var(--muted);font:500 .77rem/1.6 var(--mono)}

.foot{display:flex;justify-content:space-between;gap:1rem;flex-wrap:wrap;align-items:center}

[data-theme="light"] .tag.merged{color:#8250df}

@media(max-width:860px){.grid-2,.grid-3,.lab-grid,.hgrid{grid-template-columns:minmax(0,1fr)}}

@media(max-width:560px){.origin{grid-template-columns:minmax(0,1fr)}.avatar{width:112px;height:112px}}`;
  document.head.appendChild(uiStyle);
  document.documentElement.classList.add('ui');

  let lang = localStorage.getItem('lang') || (navigator.language?.toLowerCase().startsWith('tr') ? 'tr' : 'en');
  if (!I18N[lang]) lang = 'en';
  // Whisper oracle: draw from a shuffled deck (Fisher–Yates) so each visit
  // starts on a random gag and every unique phrase appears exactly once per
  // pass, in uniformly random order, with no repeats until the deck is spent.
  let oracleIdx = 0;
  let oracleDeck = [];
  function drawOracle(list) {
    if (!oracleDeck.length) {
      oracleDeck = list.map((_, i) => i);
      for (let i = oracleDeck.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [oracleDeck[i], oracleDeck[j]] = [oracleDeck[j], oracleDeck[i]];
      }
    }
    oracleIdx = oracleDeck.pop();
    return list[oracleIdx];
  }
  let dysFontLoaded = false;
  const srStatus = $('#sr-status');

  function announce(msg) {
    if (!srStatus || !msg) return;
    srStatus.textContent = '';
    requestAnimationFrame(() => { srStatus.textContent = msg; });
  }

  function loadDyslexiaFont() {
    if (dysFontLoaded) return;
    dysFontLoaded = true;
    ['400', '700'].forEach((w) => {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = `https://cdn.jsdelivr.net/npm/@fontsource/opendyslexic@5/${w}.css`;
      document.head.appendChild(link);
    });
  }

  function syncControlLabels() {
    const dict = I18N[lang];
    const isLight = root.dataset.theme === 'light';
    const isDys = root.dataset.dyslexia === '1';
    const btnTheme = $('#btn-theme');
    if (btnTheme) {
      const lbl = isLight ? dict.aria_theme_dark : dict.aria_theme_light;
      btnTheme.setAttribute('aria-label', lbl);
      btnTheme.title = lbl;
    }
    const btnDys = $('#btn-dys');
    if (btnDys) {
      const lbl = isDys ? dict.aria_dys_off : dict.aria_dys_on;
      btnDys.setAttribute('aria-label', lbl);
      btnDys.title = lbl;
    }
    const btnLang = $('#btn-lang');
    if (btnLang) {
      btnLang.setAttribute('aria-label', dict.aria_lang);
      btnLang.title = dict.aria_lang;
    }
    $$('[data-shot]').forEach((btn) => {
      const t = btn.dataset.title || dict.preview;
      btn.setAttribute('aria-label', dict.sr_preview.replace('{t}', t));
    });
  }

  const NOW_YEAR = Math.max(2026, new Date().getFullYear());
  function yearsAgoPhrase(l, year = NOW_YEAR) {
    const n = Math.max(3, year - 2023);
    if (l === 'tr') {
      const w = { 3: 'Üç', 4: 'Dört', 5: 'Beş', 6: 'Altı', 7: 'Yedi', 8: 'Sekiz', 9: 'Dokuz' };
      if (w[n]) return `${w[n]} yıl önce`;
      if (n === 10) return 'Bir dekat evvel';
      if (n < 20) return 'Bir dekattan evvel';
      if (n < 30) return 'İki dekattan evvel';
      return "Ta antik 2020'lerde";
    }
    const w = { 3: 'Three', 4: 'Four', 5: 'Five', 6: 'Six', 7: 'Seven', 8: 'Eight', 9: 'Nine' };
    if (w[n]) return `${w[n]} years ago`;
    if (n === 10) return 'A decade ago';
    if (n < 20) return 'Over a decade ago';
    if (n < 30) return 'Over two decades ago';
    return 'Back in the ancient 2020s';
  }
  function fmtDynamic(str, l) {
    return str.replace('{ago}', yearsAgoPhrase(l)).replace('{year}', String(NOW_YEAR));
  }

  function applyLang(next) {
    lang = next;
    localStorage.setItem('lang', lang);
    root.lang = lang;
    const dict = I18N[lang];
    if (dict.page_title) document.title = dict.page_title;
    $$('[data-i18n]').forEach((el) => {
      const k = el.dataset.i18n;
      if (dict[k] !== undefined) el.textContent = fmtDynamic(dict[k], lang);
    });
    $$('[data-i18n-html]').forEach((el) => {
      const k = el.dataset.i18nHtml;
      if (dict[k] !== undefined) el.innerHTML = fmtDynamic(dict[k], lang);
    });
    $$('[data-i18n-aria]').forEach((el) => {
      const k = el.dataset.i18nAria;
      if (dict[k] !== undefined) el.setAttribute('aria-label', dict[k]);
    });
    $$('[data-i18n-alt]').forEach((el) => {
      const k = el.dataset.i18nAlt;
      if (dict[k] !== undefined) el.setAttribute('alt', dict[k]);
    });
    const pdf = `can-gologlu-resume-${lang}.pdf`;
    $('#resume-link')?.setAttribute('href', pdf);
    $('#resume-card')?.setAttribute('href', pdf);
    const btnLang = $('#btn-lang');
    if (btnLang) btnLang.textContent = lang === 'en' ? 'TR' : 'EN';
    const ora = $('#oracle-txt');
    if (ora) ora.textContent = dict.oracles[oracleIdx % dict.oracles.length];
    if (curtain && !curtain.classList.contains('gone')) curtainInvite();
    syncControlLabels();
    updateWireStats();
    renderLabNotes();
    updateClamp();
  }

  // Theme & dyslexia controls
  const savedTheme = localStorage.getItem('theme') || (matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
  function applyTheme(t, notify = false) {
    root.dataset.theme = t;
    localStorage.setItem('theme', t);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.content = t === 'light' ? '#f2f6f7' : '#070b0e';
    const btn = $('#btn-theme');
    if (btn) btn.textContent = t === 'light' ? '☾' : '◐';
    syncControlLabels();
    if (notify) announce(t === 'light' ? I18N[lang].sr_theme_light : I18N[lang].sr_theme_dark);
    window.dispatchEvent(new Event('themechange'));
  }

  function applyDyslexia(on, notify = false) {
    root.dataset.dyslexia = on ? '1' : '0';
    localStorage.setItem('dyslexia', on ? '1' : '0');
    $('#btn-dys')?.setAttribute('aria-pressed', String(on));
    if (on) loadDyslexiaFont();
    syncControlLabels();
    if (notify) announce(on ? I18N[lang].sr_dys_on : I18N[lang].sr_dys_off);
    window.dispatchEvent(new Event('themechange'));
  }

  applyTheme(savedTheme);
  applyDyslexia(localStorage.getItem('dyslexia') === '1');

  $('#btn-theme')?.addEventListener('click', () => applyTheme(root.dataset.theme === 'dark' ? 'light' : 'dark', true));
  $('#btn-dys')?.addEventListener('click', () => applyDyslexia(root.dataset.dyslexia !== '1', true));
  $('#btn-lang')?.addEventListener('click', () => applyLang(lang === 'en' ? 'tr' : 'en'));

  // Curtain: a veil below the hero hides the not-yet-enhanced rest while the
  // deferred layers load; it invites on load and dissolves on first scroll.
  const curtain = $('#curtain');
  const curtainTxt = $('#curtain-txt');
  function curtainOnScroll() {
    if (scrollY > 40) {
      curtain.classList.add('gone');
      window.removeEventListener('scroll', curtainOnScroll);
    }
  }
  function curtainInvite() {
    var top = scrollY === 0;
    if (curtainTxt) curtainTxt.textContent = top ? I18N[lang].curtain_more : I18N[lang].curtain_load;
    if (curtain) curtain.classList.toggle('loading', !top);
  }
  curtainInvite();
  window.addEventListener('scroll', curtainOnScroll, { passive: true });
  // Live 14kB TCP IW10 Wire Budget Inspector: wire bytes vs the initial window,
  // plus the two clocks — first window (responseEnd, when the IW10 bytes land)
  // and full load (loadEventEnd). The RTT claim is byte-based, not time-based.
  // Sizes read decodedBodySize/encodedBodySize — the entity body itself, stable
  // across ctrl+R, hard reload, and memory-cache hits. (transferSize is the
  // volatile wire figure; it collapses to headers-only on cached reloads.)
  function updateWireStats() {
    const loadVal = $('#load-val');
    const loadBar = $('#load-bar');
    const footWire = $('#foot-wire');
    const nav = performance.getEntriesByType?.('navigation')?.[0];
    const enc = nav?.encodedBodySize || 0;
    const dec = nav?.decodedBodySize || 0;
    const wireMs = nav && nav.responseEnd > 0 ? Math.round(nav.responseEnd) : 0;
    const loadMs = nav && nav.loadEventEnd > 0 ? Math.round(nav.loadEventEnd)
      : nav && nav.domContentLoadedEventEnd > 0 ? Math.round(nav.domContentLoadedEventEnd) : 0;
    const compressed = enc > 0 && dec > 0 && enc < dec * 0.85;
    if (compressed) {
      if (footWire) footWire.textContent = `(${(dec / 1024).toFixed(1)} kB raw · ${(enc / 1024).toFixed(1)} kB gzip)`;
      if (loadVal) loadVal.textContent = `${wireMs} ms / ${loadMs} ms`;
      if (loadBar) loadBar.style.width = `${loadMs > 0 ? Math.min(100, Math.round((wireMs / loadMs) * 100)) : 0}%`;
    } else if (dec > 0) {
      const rawKb = (dec / 1024).toFixed(1);
      if (footWire && !footWire.dataset.gzDone) footWire.textContent = `(${rawKb} kB raw dev)`;
      if (loadVal) loadVal.textContent = `${wireMs} ms / ${loadMs} ms`;
      if (loadBar) loadBar.style.width = `${loadMs > 0 ? Math.min(100, Math.round((wireMs / loadMs) * 100)) : 0}%`;
      // Dev servers speak identity encoding; gzip the live document client-side
      // so the footer parenthetical states the gzipped size in both regimes.
      if (footWire && window.CompressionStream && !footWire.dataset.gz) {
        footWire.dataset.gz = '1';
        fetch(location.href).then((r) => r.text())
          .then((t) => new Response(new Blob([t]).stream().pipeThrough(new CompressionStream('gzip'))).arrayBuffer())
          .then((b) => {
            if (!footWire) return;
            footWire.dataset.gzDone = '1';
            footWire.textContent = `(${rawKb} kB raw dev · ${(b.byteLength / 1024).toFixed(1)} kB gzip)`;
          })
          .catch(() => {});
      }
    }
  }
  window.addEventListener('load', () => setTimeout(updateWireStats, 80));

  // Project filtering
  const chips = $$('.filters .chip');
  const cards = $$('#pgrid .pcard');
  chips.forEach((chip) => {
    chip.addEventListener('click', () => {
      const f = chip.dataset.filter;
      let shown = 0;
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
      cards.forEach((card) => {
        const cats = (card.dataset.cats || '').split(' ');
        const hide = f !== 'all' && !cats.includes(f);
        card.classList.toggle('hide', hide);
        if (!hide) shown++;
      });
      announce(I18N[lang].sr_filtered.replace('{n}', String(shown)).replace('{c}', chip.textContent.trim()));
      updateClamp();
    });
  });

  // Nowadays: explicit buttons and mouse dragging make the rail usable
  // without a trackpad or keyboard. Wheel input still works, and yields to
  // the page at either end. Links and buttons never initiate a drag.
  const rail = $('.nowtrack');
  const railWrap = rail?.parentElement;
  const railControls = $('.now-controls');
  const railPrev = $('#now-prev');
  const railNext = $('#now-next');
  const railItems = rail ? $$('.now-item', rail) : [];
  const railReduce = matchMedia('(prefers-reduced-motion: reduce)');
  function railMax() { return rail ? rail.scrollWidth - rail.clientWidth : 0; }
  function syncRailEnd() {
    if (!rail) return;
    const max = railMax();
    if (railWrap) railWrap.classList.toggle('end', rail.scrollLeft >= max - 8);
    if (railControls) railControls.hidden = max <= 4;
    if (railPrev) railPrev.disabled = rail.scrollLeft <= 8;
    if (railNext) railNext.disabled = rail.scrollLeft >= max - 8;
  }
  function moveRail(direction) {
    if (!rail) return;
    const positions = railItems.map((item) => Math.max(0, item.offsetLeft - (rail.clientWidth - item.offsetWidth) / 2));
    const current = rail.scrollLeft;
    const target = direction > 0
      ? positions.find((p) => p > current + 12)
      : [...positions].reverse().find((p) => p < current - 12);
    rail.scrollTo({
      left: target ?? (direction > 0 ? railMax() : 0),
      behavior: railReduce.matches ? 'auto' : 'smooth',
    });
  }
  railPrev?.addEventListener('click', () => moveRail(-1));
  railNext?.addEventListener('click', () => moveRail(1));
  rail?.addEventListener('scroll', syncRailEnd, { passive: true });
  window.addEventListener('resize', syncRailEnd, { passive: true });
  rail?.addEventListener('wheel', (e) => {
    if (Math.abs(e.deltaX) >= Math.abs(e.deltaY)) return;
    const max = railMax();
    if ((e.deltaY > 0 && rail.scrollLeft >= max - 8) || (e.deltaY < 0 && rail.scrollLeft <= 8)) return;
    const next = Math.min(max, Math.max(0, rail.scrollLeft + e.deltaY));
    if (next !== rail.scrollLeft) {
      e.preventDefault();
      rail.scrollLeft = next;
    }
  }, { passive: false });
  let railDrag = null;
  let suppressRailClick = false;
  rail?.addEventListener('pointerdown', (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || e.target.closest('a,button,input,select,textarea')) return;
    railDrag = { x: e.clientX, left: rail.scrollLeft, moved: false };
    rail.setPointerCapture(e.pointerId);
  });
  rail?.addEventListener('pointermove', (e) => {
    if (!railDrag) return;
    const dx = e.clientX - railDrag.x;
    if (Math.abs(dx) > 4) {
      railDrag.moved = true;
      rail.classList.add('dragging');
    }
    if (railDrag.moved) {
      e.preventDefault();
      rail.scrollLeft = railDrag.left - dx;
    }
  });
  function endRailDrag(e) {
    if (!railDrag) return;
    if (railDrag.moved) {
      suppressRailClick = true;
      setTimeout(() => { suppressRailClick = false; }, 0);
    }
    railDrag = null;
    rail.classList.remove('dragging');
    if (rail.hasPointerCapture(e.pointerId)) rail.releasePointerCapture(e.pointerId);
  }
  rail?.addEventListener('pointerup', endRailDrag);
  rail?.addEventListener('pointercancel', endRailDrag);
  rail?.addEventListener('click', (e) => {
    if (suppressRailClick) {
      e.preventDefault();
      e.stopPropagation();
    }
  }, true);
  syncRailEnd();

  // Artifacts clamp: cap the grid's vertical sprawl until the visitor asks
  // for more. No-JS and short filters simply show everything.
  const pwrap = $('#pwrap');
  const pmoreBtn = $('#pmore');
  const pmoreRow = pmoreBtn?.parentElement;
  let artExpanded = false;
  function updateClamp() {
    if (!pwrap || !pmoreBtn || !pmoreRow) return;
    const on = cards.filter((c) => !c.classList.contains('hide')).length > 6;
    pmoreRow.hidden = !on;
    pmoreBtn.hidden = !on;
    pwrap.classList.toggle('clamped', on && !artExpanded);
    pmoreBtn.setAttribute('aria-expanded', String(on && artExpanded));
    pmoreBtn.textContent = I18N[lang][artExpanded ? 'art_less' : 'art_more'];
  }
  pmoreBtn?.addEventListener('click', () => {
    artExpanded = !artExpanded;
    updateClamp();
  });

  // On-demand lazy screenshot lightbox
  const dlg = $('#dlg');
  const dlgImg = $('#dlg-img');
  const dlgT = $('#dlg-t');
  let lastShotTrigger = null;
  $$('[data-shot]').forEach((btn) => {
    btn.addEventListener('click', () => {
      if (!dlg || !dlgImg) return;
      lastShotTrigger = btn;
      const t = btn.dataset.title || I18N[lang].preview;
      dlgT.textContent = t;
      dlgImg.alt = I18N[lang].sr_shot_alt.replace('{t}', t);
      dlgImg.src = btn.dataset.shot;
      dlg.showModal();
    });
  });
  $('#dlg-x')?.addEventListener('click', () => dlg?.close());
  dlg?.addEventListener('click', (e) => {
    if (e.target === dlg) dlg.close();
  });
  dlg?.addEventListener('close', () => {
    lastShotTrigger?.focus();
    lastShotTrigger = null;
  });

  // Whisper oracle
  $('#btn-oracle')?.addEventListener('click', () => {
    const ora = $('#oracle-txt');
    if (ora) ora.textContent = drawOracle(I18N[lang].oracles);
    const r = $('#btn-oracle').getBoundingClientRect();
    window.__pulseField?.(r.left, r.top);
  });

  // One-click email copy
  $('#btn-copy')?.addEventListener('click', async () => {
    const btn = $('#btn-copy');
    try {
      await navigator.clipboard.writeText('can@xn--glolu-jua30a.com');
      btn.textContent = I18N[lang].copied;
      announce(I18N[lang].sr_copied);
      setTimeout(() => { btn.textContent = I18N[lang].copy; }, 1800);
    } catch {
      location.href = 'mailto:can@xn--glolu-jua30a.com';
    }
  });

  // Pantheon tooltip: hover/focus via CSS, tap and Escape via delegated state.
  function setPantheon(open) {
    const btn = $('#pantheon-btn');
    if (btn) btn.setAttribute('aria-expanded', String(open));
  }

  document.addEventListener('click', (e) => {
    const btn = e.target.closest('#pantheon-btn');
    if (btn) {
      e.preventDefault();
      setPantheon(btn.getAttribute('aria-expanded') !== 'true');
      return;
    }
    if (!e.target.closest('.pantheon')) setPantheon(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setPantheon(false);
      $('#pantheon-btn')?.blur();
    }
  });

  // Lightweight Scrollspy: band-based, plus a bottom-of-document trap so the
  // last section lights up when the viewport runs out of page. On mobile the
  // same links double as a horizontal rail, so the active chip is kept in view.
  // The nav-notes pill points at another page, so only hash links count.
  const navLinks = $$('.links a');
  const sectionLinks = navLinks.filter((a) => (a.getAttribute('href') || '').startsWith('#'));
  const lastHref = sectionLinks[sectionLinks.length - 1]?.getAttribute('href');
  let bottomLock = false;
  function setCurrent(id) {
    navLinks.forEach((a) => {
      const on = a.getAttribute('href') === id;
      a.setAttribute('aria-current', on ? 'true' : 'false');
      if (on) a.scrollIntoView({ inline: 'nearest', block: 'nearest' });
    });
  }
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting && !bottomLock) setCurrent(`#${e.target.id}`);
      });
    }, { rootMargin: '-35% 0px -55% 0px' });
    $$('main section[id]').forEach((s) => io.observe(s));
  }
  // The brand dot doubles as the jump-to-top cue: once the page is scrolled it
  // turns into an up-chevron (CSS, on .scrolled) and falls back to a dot at top.
  const syncTopCue = () => root.classList.toggle('scrolled', scrollY > 16);
  syncTopCue();
  window.addEventListener('scroll', () => {
    syncTopCue();
    const de = document.documentElement;
    bottomLock = innerHeight + scrollY >= de.scrollHeight - 6;
    if (bottomLock && lastHref) setCurrent(lastHref);
  }, { passive: true });

  // Lazy on-demand Lab Notes hydration (keeps index.html flat as notes grow)
  const notesCard = $('#lab-notes');
  const notesList = $('#notes-list');
  let labNoteItems = [];
  function renderLabNotes() {
    if (!notesList || !labNoteItems.length) return;
    notesList.textContent = '';
    labNoteItems.slice(0, 5).forEach((item) => {
      const li = document.createElement('li');
      const a = document.createElement('a');
      a.href = lang === 'tr' && item.url_tr ? item.url_tr : item.url;
      a.textContent = lang === 'tr' && item.title_tr ? item.title_tr : item.title;
      const tm = document.createElement('time');
      tm.dateTime = item.date;
      tm.textContent = item.date;
      li.append(a, tm);
      notesList.appendChild(li);
    });
  }
  if (notesCard && notesList && 'IntersectionObserver' in window) {
    const nio = new IntersectionObserver(async (entries) => {
      if (!entries.some((e) => e.isIntersecting)) return;
      nio.disconnect();
      try {
        const res = await fetch('notes/manifest.json');
        if (!res.ok) return;
        const items = await res.json();
        if (!Array.isArray(items) || !items.length) return;
        labNoteItems = items;
        renderLabNotes();
      } catch {
        // Static fallback link remains intact
      }
    }, { rootMargin: '200px 0px' });
    nio.observe(notesCard);
  }

  drawOracle(I18N[lang].oracles);
  applyLang(lang);
})();
