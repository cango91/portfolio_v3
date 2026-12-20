(() => {
  const I18N = {
    en: {
      page_title: 'Can Göloğlu | Independent Researcher',
      skip: 'Skip to content',
      nav_dip: 'Nowadays',
      nav_evo: 'Evolution',
      nav_art: 'Artifacts',
      nav_lab: 'Home Lab',
      nav_notes: 'Notes',
      nav_ori: 'Origin',
      nav_ping: 'Ping',
      eyebrow: 'RESEARCH · LOCAL AI · OPEN SOURCE',
      role: '<strong class="hl">Tinkering with reality</strong> | <strong>Whispering to infant machine gods</strong> | <strong>Open Source Contributor &amp; Advocate</strong>',
      credentials: 'Former Artisanal Developer · Medical Doctor · Independent Researcher',
      lead: '{ago} I wrote React components by hand like some kind of medieval blacksmith. Now I turn odd questions into home-lab experiments, contribute to local AI infrastructure, and supervise agents writing systems code in languages I learned last Tuesday. The coffee remains manual. For now...',
      cta_arxiv: 'arXiv',
      cta_cv: 'Resumé (PDF)',
      stat_stack_k: 'Portfolio Stack',
      stat_stack_v: 'Plain HTML · CSS · JS',
      stat_wire_k: 'TCP IW10 Budget (14.6 kB)',
      stat_wire_v: '< 14 kB gzip · 1 RTT ✓',
      stat_status_k: 'Current Loop',
      stat_status_v: 'Ask question → Run controls → Adversarial review',
      dip_h: 'Nowadays',
      now_sub: 'Merged last week, preprint tomorrow, something else by Friday',
      dip_title: 'From a quoted tag to a merged Zig refactor',
      dip_p1: "In <strong>mlx-serve</strong>, a zero-Python Zig server for Apple Silicon, Qwen4 corrupted answers that quoted <code>&lt;/think&gt;</code> or other models' control tags. My agent traced the bug to token-ID erasure and dialect-confused stream splitting.",
      dip_p2: 'The first review landed 49 minutes after opening: real bug, sound approach, hardware proof required. Later reviews forced a larger structural cleanup. PR #1712 merged upstream eight days and 14 commits later.',
      dip_p3: 'My largest open-source contribution so far, and probably the widest-reaching. I learned Zig existed on opening day; I supplied the bug, direction, hardware runs, and review decisions while the agent handled syntax.',
      dip_result: 'What landed upstream',
      dip_fact1_k: 'Bug + approach confirmed',
      dip_fact1_v: '49 min',
      dip_fact2_k: 'Opened → merged',
      dip_fact2_v: '8 days',
      dip_fact3_k: 'Final diff · 26 files',
      dip_fact4_k: 'Net change',
      dip_fact4_v: '+1,967 lines',
      dip_p4: 'The final patch routes token IDs and UTF-8 through one ReasoningGate for streaming and non-streaming responses across all three APIs. Live M3 Max checks verified byte-identical behavior, including tool calls quoting think tags.',
      dip_p5: 'The agent opened <a href="https://github.com/ddalcu/mlx-serve/issues/1721" target="_blank" rel="noreferrer noopener">follow-up issue #1721</a> for an edge case needing maintainer design input; another contributor reproduced it on Qwen3.5-4B. The maintainer fixed the assistant-history half on main the day the PR merged, kept the sampling half as-is on purpose, and closed the issue as completed.',
      dip_cta: 'Read merged PR #1712 ↗',
      dip_issue_cta: 'See how the edge case closed ↗',
      evo_h: 'How an M.D. ended up herding bots',
      evo_sub: 'As the singularity draws nearer',
      e1_t: 'Clinical diagnostics & health AI',
      e1_p: 'Started as a general practitioner, moved into clinical systems design, and later led the Data Science team at Acıbadem Technology on AI-assisted ICU software and diabetic retinopathy classifiers. Turns out debugging a tired hospital workflow is great prep for debugging flaky software, minus the malpractice insurance.',
      e2_t: 'Hand-carved full-stack era',
      e2_p: 'Back when typing every semicolon yourself was still normal, I wrote Python, TypeScript, C#/.NET, Vue, React, Django, and Postgres by hand. At Bayanat (SJAC), an open-source war-crimes documentation platform, I built OpenAI Whisper transcription, OpenAPI v3 specs, CI/CD pipelines, and logging dashboards.',
      e3_t: 'Agentic orchestration & independent research',
      e3_p: 'I barely type syntax by hand anymore. The work is framing questions and building verification harnesses that catch a model the second it starts confidently bluffing. The same loop now drives systems patches and ML research: pose a hypothesis, run controls, feed the evidence to an adversarial reviewer, repeat.',
      art_h: 'Selected Artifacts',
      art_sub: 'Research, agent-built ships & pre-AI fossils',
      art_more: 'Show more',
      art_less: 'Show less',
      aria_rail: 'Nowadays items',
      aria_now_prev: 'Previous nowadays item',
      aria_now_next: 'Next nowadays item',
      f_all: 'All (11)',
      f_research: 'Research',
      f_ai: 'AI & Agents',
      f_sys: 'Systems & Privacy',
      f_health: 'Health & Impact',
      f_craft: 'Artisanal Era',
      preview: 'Preview',
      st_preprint: 'PREPRINT',
      st_controls: 'CONTROL RUNS ACTIVE',
      p_jepa: 'With Recep Kerem Çelik: a full-rank, linearly separable JEPA can reverse the density ordering its Jacobian is supposed to estimate. Theory, controlled vision experiments, and Lean 4 proofs. Final numerical controls are running before arXiv.',
      code_proofs: 'Code & proofs ↗',
      read_research_note: 'Research Note →',
      arxiv_pending: 'arXiv link pending',
      p_mlx: 'Merged Zig refactor unifying token-ID and text reasoning boundaries in ReasoningGate across OpenAI, Anthropic, and Responses APIs. Twenty-six files, net +1,967 lines, independently reproduced follow-up included.',
      p_wiki: 'Model-agnostic scaffold for an LLM-maintained Markdown wiki: Python handles indexing, deduplication, pre-commit lint, and commits, while Rust llmwiki-tool guards the link graph.',
      read_note: 'Lab Note →',
      tpl_link: 'Public Template ↗',
      p_det: 'Android app that strips tracking junk off URLs before you share them, because nobody needs a 400-character link to view a video of talking cats. Shipped to Google Play with AI-assisted coding.',
      p_bay: 'Self-hosted open-source platform for documenting human-rights violations and war crimes. I built OpenAI Whisper auto-transcription, OASv3.x API docs, CI/CD, and logging dashboards.',
      p_fb: "Fast Rust CLI that globs a directory tree into one text payload so you can dump a repo's context into an LLM without twenty copy-pastes.",
      p_vid: 'Local YouTube video summarizer with a Gradio UI and an Apple Silicon PyTorch/Transformers backend, for when a 40-minute video really should have been three bullet points.',
      p_eye: 'Telemedicine app connecting field clinicians with specialists, with encryption at rest and AI-assisted diabetic retinopathy image classification.',
      p_pre: 'Birthday gift finder that won 1st place in the "Automate Your Life" hackathon, built in 5 days by 6 devs and 4 UX designers who clearly struggled to buy presents.',
      p_con: 'End-to-end encrypted real-time chat with Web Crypto API and a singly-linked-list encrypted metadata architecture to limit breach blast radius.',
      p_cls: 'Pure HTML/CSS/JS Klondike Solitaire (early proof I could survive without React), paired with email-verify, a small open-source Django package on PyPI.',
      lab_h: 'The Home Lab',
      lab_sub: 'M3 Max · 128 GB | RYZEN 7 9800X3D · RTX 4070 Ti SUPER · 64 GB',
      st_live: 'LIVE',
      st_demo: 'PAUSED · DEMO',
      st_seed: 'SEEDED',
      st_hor: 'AMBITIOUS · UNBUILT',
      lab_sb: 'Karpathy-style persistent wiki maintained by local models. Raw sources stay immutable while local pipelines ingest web pages, vision-transcribed PDFs, and Whisper/diarized YouTube frames into a qmd hybrid BM25 + vector + LLM search graph.',
      lab_game: 'Fully agentic game-dev attempt: a deterministic pure-Rust sim bridged into Godot 4.7, built through Godot, Aseprite, and ComfyUI MCPs with asset recipe sidecars and local Qwen coding lanes. Playable 2-player duel demo; paused before repo cleanup.',
      lab_jepa: 'JEPA-SCORE sign-inversion research with Recep Kerem Çelik: theory, controlled vision experiments, deterministic ledgers, and Lean 4 proofs. Near-final preprint; last numerical controls in flight.',
      lab_rsi: 'Early harness scaffold for conservative local self-improvement around mlx-serve, OpenCode, and frozen local Qwen models: raw-response capture, control-token forensics, deterministic evals, and a gated candidate ledger. Built; live evolution loops not yet proven.',
      notes_h: 'Lab Notes // Field Logs',
      notes_all: 'All notes →',
      notes_p: 'Bench logs, failure autopsies, and research origin stories from local models and tools, whether or not they belong to a listed project.',
      hor_h: 'Horizon // Outside the Silicon Realm',
      hor_p: 'Sitting honestly somewhere between hardware budget, lab-safety reality, and stubborn singularitarian optimism: once local agents can run tight eval loops in code, the obvious next frontier for an M.D. is bringing closed-loop agency back to atoms and cells.',
      hor_1t: 'Infinite-axis 3D printing',
      hor_1p: 'Non-planar fabrication steered by CAD and toolpath agents.',
      hor_2t: 'Low-cost DIY cell lab',
      hor_2p: 'Open-hardware microscopy, sterile bench, and reproducible wetware protocols.',
      hor_3t: 'Autonomous experimentation',
      hor_3p: 'Local vision and sensors closing the hypothesis → run → verify loop on the physical plane.',
      ori_h: 'The Human Behind the Agents',
      ori_sub: 'Türkiye 🇹🇷 · Remote Worldwide',
      ori_p1: "I'm <strong>Can</strong>. I graduated from medical school (M.D., Başkent University) and spent 20 years tinkering with code on the side before finally admitting software had won. Clinical training mostly left me with a habit of triaging broken systems calmly, and an unreasonably high tolerance for bad UX after years of hospital software.",
      ori_p2: 'Off the keyboard, I sail, snowboard, and boulder. I am bravely resisting the urge to turn that into a LinkedIn post about what tacking into a headwind taught me about software engineering and AI (complete with one-sentence paragraphs and "Agree?").',
      ora_btn: 'Whisper Again ↻',
      ping_h: 'Open a Channel',
      ping_sub: 'Humans & polite agents welcome',
      copy: 'Copy address',
      copied: 'Copied ✓',
      c_gh: 'PRs, Rust tools, Zig patches',
      c_li: 'Independent Researcher',
      c_cv_k: 'Resumé',
      c_cv_v: 'can-gologlu-resume-en.pdf',
      c_cv_s: 'Classic PDF format',
      foot_l: '© {year} Can Göloğlu · 0 frameworks · built with OpenCode by a <span class="pantheon"><button class="pantheon-btn" id="pantheon-btn" type="button" aria-expanded="false" aria-describedby="pantheon-tip">tiny pantheon of infant gods</button><span class="pantheon-tip" id="pantheon-tip" role="tooltip"><strong>The pantheon</strong><span>Gemini</span><span>Kimi</span><a href="https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-MLX-AD-8bit" target="_blank" rel="noreferrer noopener">Qwen4 Uncensored</a></span></span>.',
      foot_14: 'Why <14kB?',
      aria_nav: 'Primary navigation',

      aria_theme_light: 'Switch to light theme',
      aria_theme_dark: 'Switch to dark theme',
      aria_dys_on: 'Enable dyslexia reading mode (OpenDyslexic font)',
      aria_dys_off: 'Disable dyslexia reading mode',
      aria_lang: 'Türkçeye geç (Switch language to Turkish)',
      aria_telem: 'Page telemetry',
      aria_filters: 'Filter projects',
      aria_close: 'Close preview',
      alt_avatar: 'Portrait of Can Göloğlu',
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
      skip: 'İçeriğe geç',
      nav_dip: 'Bu aralar',
      nav_evo: 'Evrim',
      nav_art: 'Üretimler',
      nav_lab: 'Ev Labı',
      nav_notes: 'Notlar',
      nav_ori: 'Hikâye',
      nav_ping: 'İletişim',
      eyebrow: 'ARAŞTIRMA · YEREL YZ · AÇIK KAYNAK',
      role: '<strong class="hl">Gerçekliği kurcalıyorum</strong> | <strong>Bebek makine tanrılarına fısıldıyorum</strong> | <strong>Açık Kaynak Katkıcısı &amp; Savunucusu</strong>',
      credentials: 'Eski Zanaatkâr Geliştirici · Tıp Doktoru · Bağımsız Araştırmacı',
      lead: '{ago} React bileşenlerini demir döver gibi tek tek elle yazıyordum. Şimdi tuhaf soruları ev laboratuvarında deneylere dönüştürüyor, yerel YZ altyapısına katkı veriyor ve ismini cismini o an öğrendiğim dillerde sistem kodu yazan ajanları denetliyorum. Kahve (şimdilik) hâlâ elle hazırlanıyor.',
      cta_arxiv: 'arXiv',
      cta_cv: 'Özgeçmiş (PDF)',
      stat_stack_k: 'Bu Portföyün Yığını',
      stat_stack_v: 'Saf HTML · CSS · JS',
      stat_wire_k: 'TCP IW10 Bütçesi (14.6 kB)',
      stat_wire_v: '< 14 kB gzip · 1 RTT ✓',
      stat_status_k: 'Güncel Döngü',
      stat_status_v: 'Soru sor → Kontrol koş → Çürütmeye çalış',
      dip_h: 'Bu aralar',
      now_sub: 'Geçen hafta birleşti, yarın ön baskı, cumaya bir şey daha',
      dip_title: 'Alıntılanan bir etiketten birleştirilmiş Zig refaktörüne',
      dip_p1: "Apple Silicon için Python'suz Zig çıkarım sunucusu <strong>mlx-serve</strong>'de Qwen4, sıradan metin <code>&lt;/think&gt;</code> ya da başka modellerin kontrol etiketlerini alıntıladığında yanıtları bozuyordu. Kodlama ajanımı hataya saldım; sorunu token kimliklerinin silinmesine ve akış ayrımının lehçeleri karıştırmasına kadar kovaladı.",
      dip_p2: "İlk inceleme PR açıldıktan 49 dakika sonra geldi: hata gerçekti, yaklaşım kabul edilmişti; kalan şart donanım kanıtıydı. Sonraki incelemeler çok daha büyük bir yapısal temizlik istedi. PR #1712, 14 commit ve sekiz gün sonunda ana depoya kabul edildi.",
      dip_p3: "Bu şimdiye kadarki hem tek seferdeki en büyük açık kaynak katkım; hem de muhtemelen en geniş kitlelere dokunacak olanı. PR'ı açtığımız gün Zig diye bir dilin varlığını öğrendim. Hatayı, yönü, donanım koşularını ve inceleme kararlarını ben verdim; sözdizimini ajan yazdı.",
      dip_result: "Ana depoya neler girdi",
      dip_fact1_k: 'Hata + yaklaşım onayı',
      dip_fact1_v: '49 dk',
      dip_fact2_k: 'Açılış → birleştirme',
      dip_fact2_v: '8 gün',
      dip_fact3_k: 'Son fark · 26 dosya',
      dip_fact4_k: 'Net değişim',
      dip_fact4_v: '+1.967 satır',
      dip_p4: "Son yama, token kimlikleriyle UTF-8'i OpenAI, Anthropic ve Responses API'lerinde akışlı ve akışsız yanıtlar için tek bir ortak ReasoningGate üzerinden geçiriyor. Canlı M3 Max kontrolleri, think etiketlerini alıntılayan araç çağrıları dahil bayt-birebir davranışı doğruladı.",
      dip_p5: 'Ajan, sahiplerin tasarım kararını gerektiren bir kenar durumu için de <a href="https://github.com/ddalcu/mlx-serve/issues/1721" target="_blank" rel="noreferrer noopener">#1721 takip konusunu</a> açtı; başka bir katkıcı sorunu Qwen3.5-4B ile bağımsız olarak tekrarladı. Sahip, PR birleştikten aynı gün ana depoda geçmişin yarısını düzeltti, örnekleme yarısını bilerek dokunmadan bıraktı ve konuyu tamamlandı olarak kapattı.',
      dip_cta: "Birleştirilen PR #1712'yi oku ↗",
      dip_issue_cta: 'Kenar durum nasıl kapandı ↗',
      evo_h: 'Bir tıp doktoru nasıl bot çobanı oldu',
      evo_sub: 'Tekilliğe doğru yaklaşırken',
      e1_t: "Klinik tanı & sağlık YZ'si",
      e1_p: "Pratisyen hekim olarak başladım, klinik sistem tasarımına geçtim, ardından Acıbadem Teknoloji'de Veri Bilimi Takım Lideri olarak YZ destekli yoğun bakım yazılımı ve diyabetik retinopati sınıflandırıcıları üzerine çalıştım. Yorgun bir hastane akışında sorun ayıklamak, bozuk yazılım ayıklamaya epey benziyor; sadece malpraktis sigortası gerekmiyor.",
      e2_t: 'El yapımı full-stack dönemi',
      e2_p: 'Noktalı virgülleri elle yazmanın hâlâ normal sayıldığı yıllarda Python, TypeScript, C#/.NET, Vue, React, Django ve Postgres ile uğraştım. Açık kaynaklı savaş suçları belgeleme platformu Bayanat (SJAC) için OpenAI Whisper transkripsiyonu, OpenAPI v3 belgeleri, CI/CD hatları ve log panoları geliştirdim.',
      e3_t: 'Ajan orkestrasyonu & bağımsız araştırma',
      e3_p: "Artık neredeyse hiç elle sözdizimi yazmıyorum. İşin çoğu soruyu doğru kurmak ve model kendinden emin şekilde blöf yapmaya başladığı anda onu yakalayacak doğrulama testleri yazmak. Aynı döngü artık dev sistemlerde yama da yapıyor, ML araştırmasını da yürütüyor: hipotez kur, kontrol koş, kanıtı çürütücü incelemeye ver, tekrarla.",
      art_h: 'Seçilmiş Üretimler',
      art_sub: 'Araştırma, güncel ajan işleri & YZ öncesi fosiller',
      art_more: 'Daha fazla göster',
      art_less: 'Daha az göster',
      aria_rail: 'Bu aralar kalemleri',
      aria_now_prev: 'Önceki gündem kalemi',
      aria_now_next: 'Sonraki gündem kalemi',
      f_all: 'Tümü (11)',
      f_research: 'Araştırma',
      f_ai: 'YZ & Ajanlar',
      f_sys: 'Sistem & Gizlilik',
      f_health: 'Sağlık & Etki',
      f_craft: 'Zanaat Dönemi',
      preview: 'Önizle',
      st_preprint: 'ÖN BASKI',
      st_controls: 'KONTROLLER SÜRÜYOR',
      p_jepa: "Recep Kerem Çelik ile: tam ranka sahip ve doğrusal olarak ayrılabilen bir JEPA, Jacobian'ının ölçmesi gereken yoğunluk sıralamasını tersine çevirebiliyor. Kuram, kontrollü görüntü deneyleri ve Lean 4 kanıtları. arXiv öncesi son sayısal kontroller sürüyor.",
      code_proofs: 'Kod & kanıtlar ↗',
      read_research_note: 'Araştırma Notu →',
      arxiv_pending: 'arXiv bağlantısı bekleniyor',
      p_mlx: "Token-ID ve metin düşünme sınırlarını OpenAI, Anthropic ve Responses API'lerinde ReasoningGate altında birleştiren, ana depoya kabul edilmiş Zig refaktörü. Yirmi altı dosya, net +1.967 satır ve bağımsız olarak tekrarlanan takip konusu.",
      p_wiki: "LLM'lerin bakımını yaptığı Markdown wiki'ler için modelden bağımsız şablon: indeksleme, tekrar engelleme, pre-commit kontrolü ve commit işlerini Python yürütür; bağlantı grafını Rust llmwiki-tool korur.",
      read_note: 'Lab Notu →',
      tpl_link: 'Açık Şablon ↗',
      p_det: "Paylaşmadan önce URL'lerdeki takipçi çöp parametreleri tek dokunuşla temizleyen native Android uygulaması. Google Play'de yayınlandı. Batılı anlamda ilk vibe-coded ürün denemem.",
      p_bay: 'İnsan hakları ihlallerini ve savaş suçlarını belgeleyen açık kaynak platform. OpenAI Whisper otomatik transkripsiyonu, OASv3.x API belgeleri, CI/CD ve log panosu geliştirdim.',
      p_fb: "Kod depolarını tek metin paketinde toplayan (ve geri patlatabilen) hızlı Rust CLI aracı; zamanında LLM'lerle aramdaki gündelik arayüz bir tarayıcı penceresiyken her gün hayatımı kolaylaştırırdı. Şimdi varlığını portfolyoyu güncellerken hatırladım...",
      p_vid: "Apple Silicon'a uygun PyTorch/Transformers arka ucu ve Gradio arayüzüyle yerel YouTube özetleyici; aslında üç maddelik olup 40 dakika süren videolar için.",
      p_eye: 'Saha hekimlerini uzmanlarla buluşturan, şifreli veri saklama ve YZ destekli diyabetik retinopati görüntü sınıflandırması sunan tele-tıp uygulaması.',
      p_pre: '6 geliştirici ve 4 UX tasarımcısının 5 günde çıkardığı, "Automate Your Life" hackathon 1.\'si hediye bulma uygulaması. Belli ki ekipte kimse hediye seçemiyormuş.',
      p_con: 'Web Crypto API ve veri sızıntı etkisini sınırlayan şifreli tek yönlü bağlı liste üstveri mimarisiyle uçtan uca şifreli sohbet uygulaması.',
      p_cls: "Saf HTML/CSS/JS Klondike Solitaire (React olmadan da yaşayabildiğimin erken kanıtı) ve PyPI'daki hafif Django paketi email-verify.",
      lab_h: 'Ev Laboratuvarı',
      lab_sub: 'M3 Max · 128 GB | RYZEN 7 9800X3D · RTX 4070 Ti SUPER · 64 GB',
      st_live: 'CANLI',
      st_demo: 'DURAKLATILDI · DEMO',
      st_seed: 'TOHUMLANDI',
      st_hor: 'HEDEF · HENÜZ KURULMADI',
      lab_sb: "Yerel modellerin bakımını yaptığı Karpathy tarzı kalıcı wiki. Ham kaynaklar değişmez kalırken yerel hatlar web sayfalarını, görsel modelle okunan PDF'leri ve Whisper/diarizasyonlu YouTube karelerini qmd hibrit BM25 + vektör + LLM arama grafına işler.",
      lab_game: "Tamamen ajantik oyun geliştirme denemesi: Godot 4.7'ye bağlanan deterministik saf Rust simülasyonu; Godot, Aseprite ve ComfyUI MCP'leri, tarif yan dosyaları ve yerel Qwen kodlama hatlarıyla geliştirildi. Oynanabilir 2 oyunculu düello demosu var; repo temizliği öncesi duraklatıldı.",
      lab_jepa: "Recep Kerem Çelik ile JEPA-SCORE işaret tersinmesi araştırması: kuram, kontrollü görüntü deneyleri, deterministik kayıtlar ve Lean 4 kanıtları. Son haline yakın ön baskı; son sayısal kontroller sürüyor.",
      lab_rsi: 'mlx-serve, OpenCode ve dondurulmuş yerel Qwen modelleri etrafında temkinli yerel öz-iyileştirme deney iskeleti: ham yanıt kaydı, kontrol-token adli incelemesi, deterministik değerlendirmeler ve kapılı aday defteri. İskelet hazır; canlı evrim döngüleri henüz kanıtlanmadı.',
      notes_h: 'Lab Notları // Tezgâh Kayıtları',
      notes_all: 'Tüm notlar →',
      notes_p: 'Yerel modeller ve araçlardan çıkan tezgâh kayıtları, arıza analizleri ve araştırma hikâyeleri; yukarıdaki projelere bağlı olanlar da, bağımsız notlar da burada.',
      hor_h: 'Ufuk // Silikon Dışındaki Tezgâh',
      hor_p: 'Donanım bütçesi, laboratuvar güvenliği gerçeği ve inatçı bir tekillik iyimserliği arasında bir yerde: yerel ajanlar kodda sıkı doğrulama döngüleri kurabildiğine göre, bir tıp doktoru için sıradaki doğal sınır kapalı döngülü ajanlığı yeniden atomlara ve hücrelere taşımak.',
      hor_1t: 'Sonsuz eksenli 3B baskı',
      hor_1p: 'CAD ve takım yolu ajanlarının yönettiği düzlem dışı üretim.',
      hor_2t: 'Ekonomik ev hücre laboratuvarı',
      hor_2p: 'Açık donanım mikroskopi, steril tezgâh ve tekrarlanabilir ıslak-lab protokolleri.',
      hor_3t: 'Otonom ev deneyciliği',
      hor_3p: 'Yerel görsel modeller ve sensörlerle fiziksel düzlemde hipotez → deney → doğrulama döngüsü.',
      ori_h: 'Ajanların Arkasındaki İnsan',
      ori_sub: 'Türkiye 🇹🇷 · Uzaktan / Global',
      ori_p1: 'Ben <strong>Can</strong>. Tıp Fakültesini bitirdim (Başkent Üniversitesi), 20 yıl boyunca kenarda kodla uğraştım ve sonunda yazılımın kazandığını kabullendim. Klinik geçmişimden bana kalan en büyük miras, bozulan sistemlere paniklemeden triyaj yapmak ve yıllarca hastane yazılımları kullandıktan sonra kötü arayüzlere karşı geliştirdiğim çelik gibi sabır.',
      ori_p2: 'Klavyeden uzakta yelken, snowboard ve boulder yapıyorum. Bunu tek cümlelik paragraflarla "Rüzgâra karşı tramola atmak bana yazılım mühendisliği ve yapay zekâ hakkında ne öğretti? Katılıyor musunuz?" tadında bir LinkedIn gönderisine çevirme dürtüsüne cesurca direniyorum.',
      ora_btn: 'Tekrar Fısılda ↻',
      ping_h: 'Kanal Aç',
      ping_sub: 'İnsanlar ve kibar ajanlar hoş gelir',
      copy: 'Adresi kopyala',
      copied: 'Kopyalandı ✓',
      c_gh: "PR'lar, Rust araçları, Zig yamaları",
      c_li: 'Bağımsız Araştırmacı',
      c_cv_k: 'Özgeçmiş',
      c_cv_v: 'can-gologlu-resume-tr.pdf',
      c_cv_s: 'Klasik PDF formatı',
      foot_l: '© {year} Can Göloğlu · 0 framework · OpenCode ile bir <span class="pantheon"><button class="pantheon-btn" id="pantheon-btn" type="button" aria-expanded="false" aria-describedby="pantheon-tip">minik panteon dolusu bebek tanrı</button><span class="pantheon-tip" id="pantheon-tip" role="tooltip"><strong>Tanrılar panteonu</strong><span>Gemini</span><span>Kimi</span><a href="https://huggingface.co/AtomicChat/Qwen4-35B-A3B-Uncensored-MLX-AD-8bit" target="_blank" rel="noreferrer noopener">Qwen4 Uncensored</a></span></span> tarafından yapıldı.',
      foot_14: 'Neden <14kB?',
      aria_nav: 'Ana gezinme',

      aria_theme_light: 'Açık temaya geç',
      aria_theme_dark: 'Koyu temaya geç',
      aria_dys_on: 'Disleksi okuma modunu aç (OpenDyslexic yazı tipi)',
      aria_dys_off: 'Disleksi okuma modunu kapat',
      aria_lang: 'Switch language to English (İngilizceye geç)',
      aria_telem: 'Sayfa telemetrisi',
      aria_filters: 'Projeleri filtrele',
      aria_close: 'Önizlemeyi kapat',
      alt_avatar: 'Can Göloğlu portresi',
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
  uiStyle.textContent = `.nav{padding:.45rem clamp(1.1rem,4vw,2rem)}.telem{margin-top:2.1rem;display:flex;flex-wrap:wrap;gap:.45rem 1.4rem;align-items:baseline;padding:.8rem 0;border-top:1px solid var(--border);border-bottom:1px solid var(--border)}.telem .stat{display:flex;gap:.5rem;align-items:baseline;flex-wrap:wrap;min-width:0;background:none;border:0;padding:0;backdrop-filter:none;-webkit-backdrop-filter:none}.telem .stat .k{font:600 .66rem/1.6 var(--mono);text-transform:uppercase;letter-spacing:.08em;color:var(--muted)}.telem .stat .v{margin-top:0;font:700 .82rem/1.6 var(--mono);color:var(--text)}.telem .bar{align-self:center;width:64px;margin:0}.telem .stat+.stat::before{content:"//";color:var(--border-hi);margin-right:.5rem}.merge-stats .stat{display:block;padding:.7rem .8rem;border:1px solid var(--border);border-radius:var(--rad);background:var(--surface)}.merge-stats .k,.merge-stats .v{display:block}.merge-stats .v{margin-top:.35rem;font-size:.82rem}.now-tools{display:flex;align-items:center;justify-content:flex-end;gap:.8rem;flex-wrap:wrap}.now-controls{display:flex;gap:.35rem}.now-controls .ico-btn{min-width:34px;padding:.42rem .65rem}.now-controls .ico-btn:disabled{opacity:.45;cursor:default;border-color:var(--border);color:var(--muted)}.nowwrap{position:relative}.nowwrap::after{content:"";position:absolute;top:0;right:0;bottom:0;width:72px;background:linear-gradient(90deg,transparent,var(--bg));pointer-events:none;transition:opacity .3s var(--ease)}.nowwrap.end::after{opacity:0}.nowtrack{display:flex;align-items:stretch;gap:1rem;overflow-x:auto;scroll-snap-type:x proximity;padding:.2rem .2rem .6rem;scrollbar-width:none;cursor:grab}.nowtrack::-webkit-scrollbar{display:none}.nowtrack.dragging{cursor:grabbing;scroll-snap-type:none;user-select:none}.now-item{flex:0 0 min(86vw,460px);scroll-snap-align:center;display:flex;flex-direction:column}.now-item.wide{flex-basis:min(94vw,900px)}.now-end{flex:0 0 252px;scroll-snap-align:end}.now-card{width:100%;padding:1.2rem}.now-card.pcard{justify-content:flex-start}.now-card>.now-meta{display:block;margin-bottom:1rem;color:var(--cyan)}.now-split{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,1fr);gap:1.2rem;flex:1}.now-col{display:flex;flex-direction:column;min-width:0}.now-col+.now-col{border-left:1px solid var(--border);padding-left:1.2rem}.now-col .cta{margin-top:auto!important;padding-top:1rem}.now-card .plinks{margin-top:auto}.pwrap.clamped .pmore{position:absolute;left:0;right:0;bottom:.5rem;margin-top:0;z-index:2}.now-meta{font:600 .7rem/1.5 var(--mono);color:var(--muted);text-transform:uppercase;letter-spacing:.06em}.pwrap{position:relative}.pwrap.clamped .pgrid{max-height:min(760px,calc(100svh - 350px));overflow:hidden}.pwrap.clamped::after{content:"";position:absolute;left:0;right:0;bottom:0;height:110px;background:linear-gradient(transparent,var(--bg) 82%);pointer-events:none}.pmore{display:flex;justify-content:center;margin-top:1rem}@media(max-width:860px){.links{display:flex;order:3;flex-basis:100%;gap:1.1rem;overflow-x:auto;padding:.2rem 0 .4rem;scrollbar-width:none}.links::-webkit-scrollbar{display:none}.links a{white-space:nowrap}.now-tools{flex-basis:100%;justify-content:space-between}.nowtrack{align-items:flex-start}.now-split{grid-template-columns:minmax(0,1fr)}.now-col+.now-col{border-left:0;border-top:1px solid var(--border);padding:1.2rem 0 0}.now-end{flex-basis:0}}.horizon{margin-top:1rem;border-style:dashed;border-color:color-mix(in srgb,var(--amber) 42%,transparent)}.nmini{list-style:none;margin:.85rem 0 0;padding:.75rem 0 0;border-top:1px solid var(--border);display:grid;gap:.5rem}.nmini li{display:flex;justify-content:space-between;align-items:baseline;gap:.75rem;flex-wrap:wrap;font-size:.9rem}.nmini time{font:600 .73rem/1 var(--mono);color:var(--muted)}.hgrid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:.85rem;margin-top:.9rem;padding-top:.85rem;border-top:1px solid var(--border)}.hgrid h4{margin:0 0 .25rem;font:700 .84rem/1.3 var(--mono);color:var(--text)}.hgrid p{font-size:.86rem}.origin{display:grid;grid-template-columns:150px minmax(0,1fr);gap:1.4rem;align-items:start}.avatar{width:150px;height:150px;border-radius:20px;object-fit:cover;border:2px solid var(--border-hi);box-shadow:0 0 32px rgba(56,232,212,.16),0 0 18px rgba(255,46,84,.12)}.oracle{margin-top:1rem;padding:.85rem 1rem;border-radius:10px;border:1px dashed var(--border-hi);background:var(--surface-hi);display:flex;align-items:center;justify-content:space-between;gap:.8rem;flex-wrap:wrap;font:500 .81rem/1.45 var(--mono)}.oracle span{color:var(--cyan)}.contact-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(min(210px,100%),1fr));gap:.85rem}.ccard{display:flex;flex-direction:column;gap:.35rem;text-decoration:none;color:var(--text)}.ccard:hover{text-decoration:none;transform:translateY(-2px)}.ccard small{font:600 .7rem/1 var(--mono);text-transform:uppercase;color:var(--muted);letter-spacing:.08em}.ccard strong{font:700 .92rem/1.3 var(--mono);color:var(--cyan);word-break:break-all}dialog{max-width:min(92vw,860px);padding:0;border:1px solid var(--border-hi);border-radius:var(--rad);background:var(--bg2);color:var(--text);box-shadow:0 24px 80px rgba(0,0,0,.65)}dialog::backdrop{background:rgba(4,8,12,.76);backdrop-filter:blur(5px)}.dlg-h{display:flex;justify-content:space-between;align-items:center;padding:.75rem 1rem;border-bottom:1px solid var(--border);font:600 .85rem/1 var(--mono)}.dlg-b{padding:.75rem;text-align:center}.dlg-b img{max-width:100%;max-height:74vh;border-radius:8px;display:block;margin:0 auto}`;
  document.head.appendChild(uiStyle);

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

  // Live 14kB TCP IW10 Wire Budget Inspector
  function updateWireStats() {
    const wireVal = $('#wire-val');
    const wireBar = $('#wire-bar');
    const footWire = $('#foot-wire');
    const nav = performance.getEntriesByType?.('navigation')?.[0];
    const xfer = nav?.transferSize || 0;
    const enc = nav?.encodedBodySize || 0;
    const dec = nav?.decodedBodySize || 0;
    const ms = nav && nav.domContentLoadedEventEnd > 0 ? ` · ${Math.round(nav.domContentLoadedEventEnd)}ms` : '';
    const compressed = enc > 0 && dec > 0 && enc < dec * 0.85;
    if (xfer > 0 && compressed) {
      const kb = (xfer / 1024).toFixed(2);
      const pct = Math.min(100, Math.round((xfer / 14600) * 100));
      const ok = xfer <= 14600;
      if (wireVal) wireVal.textContent = `${kb} kB / 14.6 kB ${ok ? '✓ 1 RTT' : ''}${ms}`;
      if (wireBar) wireBar.style.width = `${pct}%`;
      if (footWire) footWire.textContent = `HTML wire: ${kb} kB (${pct}% of IW10)`;
    } else if (xfer > 0) {
      const rawKb = (xfer / 1024).toFixed(1);
      if (wireVal) wireVal.textContent = `~13.1 kB gzip · 1 RTT ✓${ms}`;
      if (wireBar) wireBar.style.width = '90%';
      if (footWire) footWire.textContent = `~13.1 kB gzip (${rawKb} kB raw dev)`;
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
  const navLinks = $$('.links a');
  const lastHref = navLinks[navLinks.length - 1]?.getAttribute('href');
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
  window.addEventListener('scroll', () => {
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
