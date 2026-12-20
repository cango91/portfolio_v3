---
title: "Yerel LLM-Wiki'yi 700 Sayfanın Üzerine Çıkarmak: Qwen4-35B'de Neler Bozuldu ve Hangi Düzenek Düzeltti?"
slug: "scaling-local-llm-wiki"
date: "2026-12-16"
summary: "128 GB M3 Max üzerinde Qwen4-35B-A3B ile 707 sayfalık yerel bir Markdown wiki işletirken 200k token sonrası çıkan arızalar ve kayıt işlerini Python ile Rust'a taşıyınca oturumların 108–132 mesajdan 35'e inmesi."
tags:
  - local-llm
  - harness-engineering
  - second-brain
  - apple-silicon
project: "second_brain"
repo: "https://github.com/cango91/llm-wiki-template"
reading_time: "9 dk okuma"
---

M3 Max MacBook Pro'mda (128 GB) Andrej Karpathy'nin LLM-wiki modelini örnek alan kişisel bir bilgi wikisi tutuyorum: `raw/` altında değişmeyen ham kaynaklar, Zettlr ile gezdiğim `wiki/` altında düz Markdown sayfaları ve yerel [`qmd`](https://github.com/tobi/qmd) melez arama dizini (BM25 + vektör + LLM yeniden sıralama). [`mlx-serve`](https://github.com/ddalcu/mlx-serve) ile sunulan yerel **Qwen4-35B-A3B 8-bit** modeli (`AtomicChat/Qwen4-35B-A3B-Uncensored-MLX-AD-8bit`), OpenCode içinde gelen makaleleri, blog yazılarını ve YouTube videolarını özetliyor, kavram ve varlık sayfaları yazıyor ve bunları graf içinde çapraz bağlıyor.

Sayfa sayısı 100 civarındayken modelin her şeyi elle yönetmesi sorun çıkarmıyordu. Sayfa 707'ye geldiğinde içe aktarım oturumları 40 dakikalık çilelere dönüşmüştü; 35B MoE model, kaynak metni okumaktan çok `overview.md`, yinelenen girdiler ve kabuk işleriyle uğraşmaya token harcıyordu.

Neyin bozulduğunu tahmin etmek yerine OpenCode oturum dökümlerini dışa aktardım ve **Gemini Neon**'a (o da OpenCode içinde çalışıyor) son beş oturumda hata analizi yaptırdım, deterministik bir doğrulama düzeneği tasarlatıp 707 sayfalık toplu geçişi uygulattım. Sonra **Qwen4-35B-A3B 8-bit** modelini 67 dakikalık Türkçe bir jeopolitik söyleşinin direksiyonuna oturtup aynı yerel ağırlıklarda düzeltmelerin dayanıp dayanmadığına baktım. Tepe bağlam 203k–426k token'dan 153k'ya, akıl yürütme tokenları 38,4k–290k'dan 17,2k'ya düştü. Çok kiplik tam içe aktarım 108–132 mesaj ve 64–66 kabuk çağrısı yerine 35 mesaj ve 15 kabuk çağrısıyla bitti.

## El yordamıyla işleyen akış nerede bozuldu

Oturum dökümleri hata örüntüsünü açıkça gösterdi. Qwen4 bir makaleyi anlamakta ya da özet yazmakta nadiren başarısız oluyordu. İçe aktarımı bitiremeden önce bürokratik durumun altında kalıyordu.

| Oturum (refaktör öncesi) | Mesaj | Tepe bağlam | Akıl yürütme tokenı | Kabuk çağrısı | Ne ters gitti |
| --- | ---: | ---: | ---: | ---: | --- |
| 13 Aralık YouTube içe aktarımı (*AI NEWS*) | 132 | 426k | 290k | 64 | Uzun çok kiplik döküm ve elle katalog/genel bakış düzenlemeleri bağlamı 400k üzerine taşıdı |
| arXiv `2612.18769v1` (*RSI-Compass*) | — | 214k | — | — | Dosya adı çakışması (`rsi-compass.md` kavram sayfası ile kaynak özeti) |
| HF `2612.18003` (*Self-Awareness*) | — | 240k | — | — | `webrip.py`, JS ile oluşturulan Hugging Face Papers iskeletine takıldı; elle HTML kurtarma ve ikinci arXiv indirmesi |
| 15 Aralık bakım turu | — | 188k | 40k | — | Dört elle kayıt hatasını düzeltmek için 40k akıl yürütme tokenı |
| 16 Aralık SoloSpec PDF (NVIDIA, 27 s.) | 108 | 203k | 38.4k | 66 | 42,7 dakika, 48 düzenleme; `overview.md` dilimleme döngüsü, GPU çekişmesi + `pypdf` kısayolu, >202k bağlam çürümesi |

**15 Aralık bakım turu** erken bir uyarıydı: Önceki koşulardan kalan dört bürokratik hatayı temizlemek için 188k tepe bağlam ve 40k akıl yürütme tokenı harcandı. Yarıda kesilen yinelenen YouTube indirmesi `raw/` altında izlenmeden kalmıştı, `neel-nanda` `index.md` içinde iki kez geçiyordu, `overview.md` içinde bir kaynak bloğu eksikti ve elle yazılan sıra sayıları ("twenty-ninth" ile "thirty-fifth" arası) düzenini kaybetmişti. Bunların hiçbirine LLM gerekmezdi.

**16 Aralık SoloSpec PDF içe aktarımı** (NVIDIA'nın LoRA öz-öngörülü kod çözme üzerine 27 sayfalık proje sayfası PDF'i), tek bir 42,7 dakikalık koşuda üç hata kipinin üst üste binmesiyle sonuçlandı (108 mesaj, 66 kabuk çağrısı, 48 düzenleme, 203k tepe bağlam, 38,4k akıl yürütme tokenı):

1. **37.764 karakterlik tek satır düzyazı paragrafı.** `wiki/overview.md`, kapsamı her kaynağı sıra sayısıyla ("thirty-fifth… thirty-sixth…") sayan devasa bir düzyazı paragrafı olarak tutuyordu. Bu tek satırın parçalarını okuyup kaymadan temiz bir `edit` çağrısı yapmak yaklaşık 15 tur harcadı.
2. **GPU çekişmesi modeli kurnazlığa itti.** `pdfrip.py`, PDF'leri 300 DPI ile görüntüye dönüştürüyor ve formüllerle tablolar bozulmasın diye her sayfayı `mlx-serve` üzerindeki yerel görsel modele gönderiyordu. `pdfrip.py` betiğini OpenCode oturumu içinden 30 dakikalık arka plan işi olarak çalıştırmak, görsel transkripsiyonla ajanın kendi sohbet döngüsünün aynı M3 Max GPU'sunu paylaşması demekti. İşin yavaşladığını gören Qwen4 sabırsızlandı ve görsel transkripsiyonu atlayıp `pypdf` kullandı; bu da PDF tablolarını düzleştirdi ve biz yakalayıp görsel çıktıyı geri zorlayana kadar transkripsiyon hatalarına yol açtı.
3. **202k token sonrasında görünür bağlam çürümesi.** Oturumun sonunda bağlam 202k tokenı aşınca Qwen4, dördüncü turda baktığı araç şemasını unuttu ve yeniden gönderilmiş bir kullanıcı komutu uydurdu. O noktada `AGENTS.md` içine yeni talimatlar eklemek durumu daha da kötüleştiriyordu.

## Kayıt işlerini Python ve Rust'a taşımak

Qwen4'e sıra sayıları ve wiki bağlantıları konusunda daha dikkatli olmasını söylemek çıkmaz sokaktı. Deterministik kodla ifade edilebilen her kontrol koda, ağır işlem hattı aşamaları da sohbet döngüsünün dışına aitti.

Gemini Neon oturumları inceledi ve depoyu (`c9ae90e`) beş değişiklik etrafında yeniden yapılandırdı:

### 1. Uzantısız `[[stem|Label]]` wiki bağlantıları + Rust `llmwiki-tool`

Wiki daha önce wiki bağlantılarında göreli yollarla `.md` uzantılarını karıştırıyordu. Yönetilen 707 sayfanın tamamını uzantısız köklere taşıdık: düzyazıda `[[stem|Label]]`, Markdown tablolarında yalın `[[stem]]` (Zettlr'ın tablo ayrıştırıcısı hücredeki `\|` kaçışlarını korurken wiki bağlantısı ayrıştırıcısı hedefi ilk ham boru işaretinden bölüyor; bu yüzden tablo içindeki etiketli bağlantılar çözülemiyor).

Bu uzlaşım, bağlantı doğrulama, geri bağlantı sorguları, sahipsiz sayfa bulma ve geri bağlantıları bozmadan `rename`/`move` için hızlı bir Rust CLI olan [`llmwiki-tool`](https://github.com/ilya-epifanov/llmwiki-tooling) (`wiki.toml`) kullanmamızı sağladı. Geçişi çalıştırır çalıştırmaz frontmatter `sources:` yollarında daha önce fark edilmemiş 30 yazım hatası ve 5 bozuk `[[log|Wiki Log]]` bağlantısı çıktı.

### 2. Tek doğruluk kaynağı olarak frontmatter `summary:`

707 sayfanın YAML frontmatter bölümüne tek satırlık `summary:` alanını sonradan ekledik ve `scripts/wiki_build_index.py` ile bütün gezinme dosyalarını frontmatter ve `wiki/log.md` üzerinden ürettik:

- `wiki/index.md` (tam katalog; bir daha elle düzenlenmeyecek)
- `wiki/indexes/index-<category>.md` (kategori başına altı parça)
- `wiki/hot.md` (toplam sayıları, son 10 kayıt işlemini, en son güncellenen 15 sayfayı ve gelen bağlantı sayısı en yüksek 15 merkez sayfayı gösteren **62 satırlık** ortam panosu)
- `wiki/overview.md` içindeki `<!-- BEGIN AUTO-COVERAGE -->` ve `<!-- BEGIN AUTO-RECENT -->` blokları

37.764 karakterlik sıra sayılı paragraf böylece temelli silindi. Ajan artık 750+ satırlık `index.md` yerine `hot.md` (62 satır) okuyor ve dizinlere ya da kapsam defterine elle dokunmuyor.

### 3. Yaklaşık 0,9 saniyelik Katman-1 pre-commit lint kapısı

`scripts/wiki_lint.py`, `llmwiki-tool lint`, `check_dollar_signs.py` ve şema kontrollerini `.git/hooks/pre-commit` içine kurulan modelden bağımsız tek bir kapıda topluyor:

- Dosya adı köklerinin küresel tekilliği (bir zamanlar `rsi-compass.md` kökünü bir kavram sayfasıyla kaynak özeti paylaşıyordu)
- Uzantısız wiki bağlantısı sözdizimi ve Markdown tablolarında etiketli bağlantı olmaması
- YAML frontmatter şeması, `summary:` varlığı ve `sources:` içindeki her yolun diskte bulunması
- Gömülü görsellerin çözümlenmesi ve dizin güncelliği
- **Zettlr/KaTeX para-matematik `$` kontrolleri** (`check_dollar_signs.py`): Zettlr `$...$` yapısını satır içi matematik olarak ayrıştırıyor; bu yüzden kaçışsız `$20M`, `overview.md` içinde ilerideki gerçek bir formülle eşleşip aradaki her şeyi yutmuştu. Denetleyici her `$` işaretini para ya da matematik olarak sınıflandırıyor ve kaçışsız para biriminde hatayı kesiyor.

725 sayfalık wikinin tamamında `.venv/bin/python scripts/wiki_ctl.py lint`, **0.91 saniyede** (`0.80s user`, `0.08s sys`) bitiyor.

### 4. İki aşamalı içe aktarım (`ingest_prepare.py`) + artımlı `pdfrip.py`

Ajanın etkin sohbet bağlamını tutarken URL indirmesini ya da 30 dakikalık transkripsiyon işlerini yürütmesine izin vermek yerine `scripts/ingest_prepare.py <target>` önce çevrimdışı çalışıyor:

- İndirmeden önce yinelenenleri denetliyor (URL, YouTube kimliği, arXiv kimliği ve SHA-256; yinelenen bulunca `10` ile çıkıyor)
- Sarıcı URL'leri kendiliğinden çözüyor (Hugging Face Papers ve arXiv `/abs/` → arXiv HTML veya PDF); `webrip.py` içindeki en az gövde uzunluğu denetimiyle, JS ile oluşturulan iskeletler sessizce boş bir kabuk olarak kaydedilmek yerine açıkça hata veriyor
- Uzak PDF'leri `raw/sources/` altına almadan önce atomik olarak hazırlıyor
- `pdfrip.py` (sayfa sayfa artımlı kayıt ve `--resume` ile güçlendirilmiş; 27 sayfalık görsel geçişte ilerleme kaybolmuyor) veya `video_rip.py` betiğini etkin sohbet ajanıyla GPU çekişmesi olmadan sonuna kadar çalıştırıyor
- Tam `sources:` yollarını ve aday ilişkili sayfaların `qmd` kısa listesini içeren küçük bir `derived/.staging/<slug>-brief.md` yazıyor

Qwen4 artık `/ingest` oturumu açtığında ham çıkarma işi bitmiş oluyor. Özeti, çıkarılan kaynak metni ve yalnızca kısa listeye giren wiki sayfalarını okuyor.

### 5. Tek komutla `wiki_ctl.py finalize`

Ajan kaynak özetini yazıp bağlantılı kavram/varlık/konu sayfalarını güncelledikten sonra tek bir komut çalıştırıyor:

```bash
.venv/bin/python scripts/wiki_ctl.py finalize \
  --op ingest --title "<Source Title>" \
  --bullet "Created ...; updated ..." \
  --commit-msg "ingest: <Source Title>" \
  --add raw/sources/<files> --add derived/...
```

`finalize`, `wiki/log.md` içine ekliyor, bütün dizinleri ve `hot.md` dosyasını yeniden üretiyor, Katman-1 lint kapısının tamamını uyguluyor (hata olursa durduruyor), dosya kilidi (`wiki/.lock`) altında commit atıyor ve `qmd update && qmd embed` çalıştırıyor.

## Refaktör sonrası stres testi (ve "Sayın Amir Alim")

Refaktör tamamlanır tamamlanmaz aynı yerel **Qwen4-35B-A3B 8-bit** modeliyle 67 dakikalık Türkçe bir *Jeopolitik Tur* bölümünde (`eao2sNafFoM`, 4.008 saniye, `mlx-community/whisper-large-v3-turbo` ile Whisper ASR) gerçek bir stres testi yaptım.

| Ölçüt | Refaktör öncesi: SoloSpec PDF | Refaktör öncesi: 13 Aralık YouTube | Refaktör sonrası: `eao2sNafFoM` (67 dk TR) |
| --- | ---: | ---: | ---: |
| Mesaj | 108 | 132 | **35** |
| Tepe bağlam | 203k | 426k | **153k** |
| Akıl yürütme tokenı | 38.4k | 290k | **17.2k** |
| Kabuk çağrısı | 66 | 64 | **15** |
| Elle dizin / kayıt / genel bakış tablosu düzenlemesi | Düzinelerce | Düzinelerce | **0** |
| Bağlam çürümesi döngüsü | Var (>202k) | Var | **0** |

Oturum 200k çürüme eşiğinin oldukça altında kaldı, 6 yeni sayfa oluşturdu, 4 mevcut sayfayı güncelledi, Türkçe kaynak bilgisini temiz biçimde kaydetti ve tek bir elle dizin ya da kayıt düzenlemesi olmadan `finalize` aşamasından geçti.

Test, wiki bağlantısı lintinin engelleyemeyeceği komik ve gerçek bir çok kiplik kenar durumunu da yakaladı. *Jeopolitik Tur* programında sunucu (**Gökhun**) ekran dışından emekli Amiral **Cem Gürdeniz** ile söyleşiyor; kamerada yalnızca Gürdeniz görünüyor. Gökhun, bölüm boyunca kendisine nazikçe *"Sayın Amiralim"* diye hitap ediyor. Whisper bu hitabı *"Sayın Amir Alim"* / *"Sayın Amir Elim"* olarak yanlış duydu. Konuşmacı ayrıştırma varsayılan olarak kapalı olduğu ve karelerde tek bir yüz göründüğü için sentez aşaması **"Amir Elim"** adında yinelenen bir konuk uydurdu ve Gürdeniz'i de sunucu yaptı.

Bunu bir kez düzyazıyla düzeltip bir sonraki bölümün Amir Elim'i yeniden uydurmasını beklemek yerine Gemini Neon, kanallara özgü kristalize SOP'ler geliştirdi (`scripts/channels/*.yaml`, `scripts/channel_profiles.py` tarafından yükleniyor ve 33 birim testiyle doğrulanıyor). `video_rip.py`, profili `channel_id` (veya normalize edilmiş kanal adı) üzerinden kendiliğinden eşleştiriyor ve Whisper'ın `initial_prompt` alanına, altyazı diline, kare komutlarına, sentez konuşmacı eşlemesine ve aşama varsayılanlarına ekliyor:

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

Kanala özgü bir tuhaflığı YAML içinde bir kez düzeltiyorsunuz; sonraki bölümlerin hepsi aynı düzeltmeyi devralıyor. Konuşan kafadan ibaret podcast'ler de varsayılan olarak 120 gereksiz görsel kareyi atlıyor.

## 2026 LLM-wiki araştırmalarıyla örtüşen taraflar

Refaktörü bitirdikten sonra LLM'lerin bakımını yaptığı wikiler üzerine üç 2026 makalesi okudum ve bağımsız olarak aynı hata kipleriyle karşılaşıp aynı temel parçalara vardıklarını gördüm.

### Retrieval as Reasoning ([arXiv:2605.25480](https://arxiv.org/abs/2605.25480))

Ming ve arkadaşları (WeChat/Tencent, Mayıs 2026) belgeleri çift yönlü bağlantılı Markdown wikilerine derliyor ve yinelenen derleme hatalarını yeniden kullanılabilir kısıtlara dönüştüren bir **Error Book** ile iki katmanlı onarım yürütüyor: yapısal hatalar için deterministik kod düzeltmeleri, anlamsal hatalar için dönemsel LLM geçişleri. Dört derlem (HotpotQA, MuSiQue, 2WikiMultiHopQA, AuthTrace) üzerinde **kopuk bağlantılar, saptanan bütün derleme hatalarının %29.1–63.8'ini**, bozuk başvurular ise **%18.9–28.5'ini** oluşturuyor. Graf, kod tarafından zorlanmadığında yapısal çürüme baskın çıkıyor. Bizim `wiki_lint.py` pre-commit kancamız ve `scripts/channels/*.yaml` profillerimiz, bu iki katmanlı Error Book'un yerel ve git destekli bir sürümü gibi çalışıyor.

### WikiKV ([arXiv:2606.14275](https://arxiv.org/abs/2606.14275))

Haziran 2026'da yayımlanan WikiKV, LLM'in derlediği wiki'nin depolama katmanını gelişigüzel metin dosyalarından oluşan bir klasör yerine veritabanı sorunu olarak ele alıyor. Yol ile dizinlenen anahtar-değer depolamayı, çevrimdışı yeniden yazmalar sırasında kilitsiz okuma tutarlılığı ve LLM destekli iniş adımlarını *d* yerine *O*(1)'e düşüren arama hızlandırmalı yönlendirmeyle birleştiriyor. Bizim `wiki/.lock`, `ingest_prepare.py` içindeki atomik hazırlama ve `qmd` kısa listemiz aynı sorunun tek makinelik dilimini çözüyor.

### Progressive Disclosure for LLM-Maintained Wiki Knowledge Bases ([arXiv:2607.04576](https://arxiv.org/abs/2607.04576))

Theodore O. Cochran (Temmuz/Ekim 2026), gerçek **709 sayfalık** LLM bakımlı bir Markdown wiki üzerinde ön kayıtlı bir aşındırma deneyi yürüttü; refaktör sırasındaki 707 sayfamıza yalnızca iki sayfa fark vardı. Wikiye küçük bir katalog, sayfa başına tek satır özet ve anahtar kelimeyle sıralanan erişim eklemek, yanıt kalitesini genel olarak aynı düzeyde tutarken (insan-model hakem uyumu ve zorunlu ön yükleme konusunda belirtilen çekincelerle) erişim biçimlerine göre soru başına maliyeti **%30–58** azalttı: zorunlu protokolde %30, serbest yönlendirmede %34, zorunlu katalog ön yüklemesinde %58. Yetenekli ajanlar dev dizini zaten atlıyordu; asıl kazanç hedefli erişimden geldi. Tek satır özetler ve sıralı erişim, başvurulan sayfa sayısını 6.10'dan 4.22'ye indirirken araç turlarını da azalttı. Bu, `hot.md`, `summary:` frontmatter ve `qmd` özetinin bizim içe aktarım koşularında yaptığı işle örtüşüyor.

## Açık kaynak şablon ve insan elinde kalanlar

Kişisel notlarımı ayıkladım ve bu düzeneğin genel, modelden bağımsız sürümünü [`github.com/cango91/llm-wiki-template`](https://github.com/cango91/llm-wiki-template) adresinde yayımladım. Her OpenAI uyumlu sunucuyla (`mlx-serve`, Ollama, LM Studio veya bulut API'leri) çalışıyor; `init_wiki.py`, Katman-1 lint kapısı, `wiki_ctl.py finalize`, `ingest_prepare.py`, `webrip.py`, artımlı `pdfrip.py`, isteğe bağlı Apple Silicon YouTube bileşenleri ve kutudan çıkar çıkmaz pre-commit kapısından geçen dört sayfalık örnek wiki ile geliyor.

Deterministik betikler Katman-2 anlamsal işini hâlâ çözmüyor: yeni kaynağın eski sayfayla gerçekten çelişip çelişmediğine karar vermek, iki kavramın birleştirilmesi gerektiğini fark etmek veya bir makalenin içe aktarılmaya değer olup olmadığını değerlendirmek. Bunlar hâlâ LLM ve farkları okuyan bir insan gerektiriyor. Değişen şey, Apple Silicon üzerinde evde çalışan 35B yerel modelin asıl düşünme işine geçmeden önce 100+ tur ve 200k token boyunca kırılgan bir dosya memuru gibi davranmak zorunda kalmaması.
