---
title: "Arif'in Manchester'a Attığı Golü Ararken... JEPA-SCORE ve SIGReg'in sınırlarını keşfettik"
slug: "jepa-score-sign-inversion"
date: "2026-12-20"
summary: "Kerem'in JEPA sorusu, kontrollerde ölen kesirli-bellek fikri, tam rank ötesinde Jacobian hacim tersinmesi ve bağlam penceresi kuryeliğine dönüşen araştırma süreci."
tags:
  - ml-research
  - jepa
  - sigreg
  - agentic-research
  - lean4
project: "beyond-full-rank"
repo: "https://github.com/cango91/beyond-full-rank"
reading_time: "10 dk okuma"
---

**Video anlatımları:** [İngilizce izle (YouTube) ↗](https://youtu.be/OSM9VNKW52s) · Türkçe video anlatımı yakında.

> [!WARNING] Çıkar çatışması bildirimi: Opus 4.6 turnusol testi
>
> Açık konuşalım; bu sitenin kendisi MIT-NC lisansıyla duruyor ve (çoğunlukla sembolik de olsa) Anthropic botlarını kapıdan çevirmeye çalışıyor. Açık araştırma karşıtı tutumları yüzünden Anthropic aboneliğimi iptal etmiştim. Aralık ayında Claude'un makine öğrenimi araştırması sorularını reddettiği ya da sessizce budadığı yönündeki haberleri görünce, yıllık abonelikten kalan aylardaki kotayı çöpe atmayıp küçük bir turnusol testi yapmaya karar verdim.
>
> İlk yayımlanan `v0.1.0` taslağını — insan gözü için pek de tasarlanmamış, özette bile blok blok matematik görmekten haz alan o daracık ML alt-uzmanlığına hitap eden ağır sürümü — yükleyip Claude Opus 4.6'dan makaleyi farklı alanlardan ML araştırmacılarının da rahatça okuyabileceği hâle getirmesi için yardım istedim. Şaşırtıcı biçimde tek bir an bile tereddüt etmeden yardımcı oldu. Çalışmamızın "Claude güvenlik filtresini tetiklemeye değer" ML literatürü çıtasını aşamadığını görmek kalbimi kırdı.
>
> İncinen egoyu bir kenara bırakırsak, önerdiği kurgu ve okunabilirlik ilkeleri yerindeydi. Onları rehber alıp makaleyi `v0.2.0` için baştan elden geçirdik: terimler sözlüğü ekledik, ana metindeki önermeleri sadeleştirip tam kanıtları Ek A'ya aldık, sıkışık tabloları açtık ve her uzmanlıktan ML araştırmacısının rahatça okuyabileceği bir dile çevirdik. Boykot saflığımız da bir kere bozulduğuna göre "olan olmuş, geri dönüşü yok, bari hakkını verelim" deyip kendisinin motion-design becerilerinden de yararlanarak çalışmanın sesli bir video anlatımını da hazırlattık; İngilizcesinin bağlantısı hemen yukarıda, Türkçesi yolda.

16 Aralık 2026, saat 21.51. Recep Kerem Çelik, `second_brain` wiki'mde yeni bir oturum açıp şunu yazdı:

> query wiki and explain jepa to a maths major.

Yerel Qwen4 modeli wiki'yi aradı ve JEPA (Joint-Embedding Predictive Architecture) sorusunu yanıtladı. Hikâye burada bitmeliydi. Dokuz dakika sonra Kerem, bilginin paketlenme biçiminin temsildeki sıkıştırılabilirlik sınırını enformasyon kuramı (information theory) ile öngörüp öngöremeyeceğimizi sordu. Saat 22.10'da kesirli türevler (fractional derivatives), bulanık durumlar (fuzzy states) ve hafızayı tartışıyorduk. Saat 22.25'te fikrin kendi deposu ve ev laboratuvarında ya da ucuz bulut kapasitesinde koşulacak deney talimatları vardı.

Bir hafta bile dolmadan ilk ön baskımızı (preprint) çıkardık: Kerem'le eşit katkıyla yazdığımız **Beyond Full Rank: Jacobian Volume Inversion in Gaussianized JEPAs**. O ilk `v0.1.0` sürümünden bu yana çok tohumlu `224×224` ViT eksiltme deneyleri, 1.000 sınıflı ImageNet-1K sıfır-örnek (zero-shot) kontrolleri ve baştan sona bir okunabilirlik düzenlemesiyle `v0.2.0`'ı yayımladık. Aynı varyasyonel sınırları, herkese açık TSV kayıtlarını ve `sorry` kullanılmadan doğrulanmış 53 Lean 4 bildirimini koruyor; son PDF sürümü [GitHub Releases](https://github.com/cango91/beyond-full-rank/releases/latest) üzerinden indirilebiliyor. arXiv artık bu kategorilerdeki ilk gönderimlerde onay (endorsement) şartı aradığı için arXiv bağlantısı şimdilik beklemede.

Levent Alpöge'nin Claude ile yürüttüğü son çalışmalar, bir matematikçinin YZ ile işbirliğinin manşetlere taşınan örneği. Bizim ev laboratuvarındaki versiyonumuz ise Kerem, yerel bir wiki ve yanıtlandıktan sonra da peşimizi bırakmayan bir soruyla başladı.

## Saat 21.51: Akşam planlarına saygısı olmayan wiki sorusu

Zaman çizelgesi neredeyse utanmazca kısa:

| Saat | Olan biten |
| --- | --- |
| 21.51 | Kerem, wiki'den matematikçiye uygun bir JEPA açıklaması istiyor. |
| 22.00 | Enformasyon kuramının temsil sıkışıklığına bir sınır koyup koyamayacağını soruyor. |
| 22.10 | Konu kesirli hafıza, bulanık rejimler ve Jacobian kestirimine geliyor. |
| 22.25 | Deney deposunu kurup ev laboratuvarında ya da ucuz kapasitede koşacak testleri seçiyoruz. |
| 22.55 | İlk sentetik sonuçlar, özgün projeden daha uzun yaşayacak hacim tersinmesini içeriyor. |

Kerem'in bu başlangıçtaki katkısı, oturumdaki mesaj sayısından çok daha önemli. "Bir buluş yap" işe yaramaz bir talimat. Onun şüphesi belirliydi: Bir dönüşüm bilgiyi paketliyorsa, bu paketin yapısı ulaşılabilir sıkışıklığı sınırlamalı ve Jacobian'ın da bu konuda söyleyecek bir şeyi olmalı. Ajanlar böylece kazmaya değer bir yer elde etti.

Ajanlar literatür tarayabiliyor, alternatifleri biçimlendirebiliyor, eğitim kodunu yazabiliyor ve yemek pazarlığına girmeden yeni bir tohum (seed) koşabiliyordu. Ben wiki'yi ve donanımı sağladım; sonra çoğunu sırayla, bazılarını paralelde odaklı oturumlar açtım. Her oturum kendi hedefini tamamladığını söyledi; asıl mesele o "tamamlandı"nın doğrulamadan geçip geçmediğiydi. Kerem matematiksel kaşıntıyı getirdi. Proje de bu kaşıntının yanıtla temas ettiğinde geçmemesiyle başladı.

## İlk hipotez gayet faydalı biçimde öldü

Başlangıçtaki öneri, sonunda yazdığımız makale değildi. Akış halindeki dağılım dışı tespiti (out-of-distribution detection, OOD) için kesirli mertebeden hafıza operatörlerini (fractional-order memory operators) ve bulanık rejim uyarlamasını test ediyorduk. İlk sentetik koşular özet yazacak kadar umut vericiydi. Meğer biz, binanın temeli atılmadan iç kapı kollarını tasarlamaya geçmişiz.

Sonra doğrulama sızıntısını (validation leakage) kaldırdık ve sıkıcı temel yöntemleri (baselines) ekledik. Bulanık uyarlama, gerçek görüntü akışlarında sabit parametrelere çöktü. Hızlı değişimlerde noktasal skorlar (pointwise scores), daha durgun rejimlerdeyse sıradan tekdüze ortalama (uniform averaging) kazandı. "Kesirli hafıza akışta OOD tespitini iyileştirir" başlığı savunulabilir olmaktan çıktı.

Kontroller, o fikri kurtarmaktan daha faydalı bir şey yaptı. Çok ölçekli 4 boyutlu karışım üzerindeki kontrollü LeJEPA koşularında JEPA-SCORE'un gerçek girdi log-yoğunluğuyla Spearman korelasyonu **−0,895**'e inerken etkin rank neredeyse tam kaldı (**3,99/4**). Kodlayıcı işe yaramaz bir noktaya çökmemişti. Doğru ayarlarda yoğunluk-hacim sıralaması tersine dönerken rank, kovaryans ve alt görev okuması (downstream readout) sağlıklı görünüyordu.

Soruyu değiştirdik. JEPA-SCORE'u kesirli hafızayla süslemek yerine, öngörülü değişmezlikle (predictive invariance) SIGReg'in (Sketched Isotropic Gaussian Regularization) onu hangi koşullarda ters yöne çevirdiğini araştırmaya başladık. Depo da zamanla [`beyond-full-rank`](https://github.com/cango91/beyond-full-rank) adını aldı; ilk çalışma adına göre çok daha isabetli.

## Kontrollerden geriye kalan sonuç

JEPA-SCORE, kodlayıcının Jacobian'ındaki log-hacmi (log-volume) kullanıyor: `Σₖ log σₖ(J_f(x))`. Boyut koruyan tersinir bir kodlayıcı ve tam Gauss itmeli dönüşüm (exact Gaussian pushforward) altında değişken değiştirme (change of variables), bu hacim terimini girdi log-yoğunluğuna bağlıyor. Makalemiz, görünüm değişmezliğinin (view invariance) bu bağı kopardığı birbirini tamamlayan iki yapısal bariyeri ayırıyor. Boyut koruyan dönüşümlerde (`d = D`) SIGReg, sınırlı karakteristik-fonksiyon gradyanlarıyla temsilleri izotropik Gauss'a iterken 1B eğimleri `4 / (η p(x))` ile sınırlar; yani en yoğun bölgeler en sıkı tavana takılır. Bijektif KL'nin yerel düzleşmeye direnen bir `−log|det J_f(x)|` bariyeri vardır, SIGReg'in yoktur. Boyut düşüren kodlayıcılarda (`d ≪ D`) ise bijektif girdi-uzayı KL'si tanımlı bile değildir ve yalnızca marjinal dağılımı eşleyen her düzenlileştirici sadece lif integrallerini (coarea fibers) sabitler; kırpma ve renk oynamaları da marjinal dağılımı Gauss tutarken eğitim yörüngeleri boyunca tekil değerleri daraltmakta serbest kalır.

Bu kuvvetlerin, boyutsal çöküş (dimensional collapse) olmadan yoğunluk-hacim sıralamasını tersine çevirebildiği bir rejim bulduk. Her skoru yeterince zorlarsanız bir yerde bozulur; buradaki mesele, sıralama tepetaklak olmuşken alışıldık sağlık göstergelerinin hâlâ güven vermesi.

Güncel taslaktaki dört sonuç bunu somutlaştırıyor:

- **Sentetik 1B ve 4B karışımlar:** Birebir aynı tersinir 4B `RealNVP4D` akışında bijektif KL'yi (gerçek log-yoğunlukla **+0,939** Spearman korelasyonu) SIGReg ile değiştirmek korelasyonu **−0,312**'ye çeviriyor (sınırlı bağlaşım katmanları `ρ_inv ≥ 249`'da birim dönüşüme gevşemeden önce). Kısıtsız bir 4B `ResMLP` ise **−0,895**'e iniyor ve gömme varyansı `7,4×10⁻⁷` düzeyindeki sayısal gürültüye çöktükten sonra ölçekten bağımsız `RankMe`'nin yanıltıcı biçimde **3,41/4**'e geri sıçradığını gösteriyor. `4 → 4` kurulumunda Öklidyen Gauss KoLeo pozitif kalıyor (`RealNVP4D`'de **+0,912**, `ResMLP`'de **+0,960**); buna karşın 8B bir spirali 4B'ye indirince KoLeo **+0,297**'ye gerilerken VICReg (**−0,542**) ve SIGReg (**−0,528**) tersine dönüyor.
- **FashionMNIST ve CIFAR-10:** Küçük geometrik oynamalarla eğitilen FashionMNIST ayarında (`λ = 0,50`) 32B SIGReg başlığı **RankMe 31,58/32**, **CovErr 0,309** ve **%74,5** başlık / **%89,1** omurga doğrusal sonda (linear probe) başarımına ulaşıyor; buna rağmen tam 32B log-hacim MNIST'te **0,143**, KMNIST'te **0,138** ve histogramı eşlenmiş yama-karıştırılmış (`PatchShuf`) görüntülerde **0,087** AUROC alıyor (16 görünümlü Monte Carlo ortalaması da **≤ 0,173**'te kalıyor). Oynamalar hafif olduğu için önde gelen tekil değer ayakta kalıyor (MNIST **0,927**, PatchShuf **0,870**); `ℓ₂`-normalize başlık özelliklerinde 10 kümeli `SSD-10` **0,964**'e çıkarken izotropik başlıkta tek Gauss'lu `Maha-1` çöküyor (**0,231**). 200 dönemlik CIFAR-10 `ResNet-10`'u sabit tutup (`λ_eff = 0,804`, `σ_noise = 0,02`) yalnızca zenginleştirmeleri değiştirince tüm spektrumu kimin ters çevirdiği netleşiyor: hafif geometrik oynama SVHN'yi şansın üzerinde tutuyor (**0,585** tam, **0,737** ilk tekil değer, **0,945** omurga VJP-16); standart PyTorch alan-tekdüze kırpması `[0,35, 1,0]` (`A-Crop`) daha renk oynaması yokken tam başlık hacmini (**0,169**) ve omurga VJP-16'yı (**0,365**) tersine çeviriyor; doğrusal kenar kırpması ilk tekil değeri **0,238**'e düşürüyor; kırpma ile renk oynamasını birleştirmek (`C+Col`) ise en yüksek sonda başarımını (**%80,0** omurga, **%75,6** başlık) verirken SVHN'de tam hacmi **0,050**'ye, ilk tekil değeri **0,071**'e indiriyor (uyarlanmış `SSD-10` burada **0,975**). Evrişimli dikiş etkisini ortadan kaldıran 400 dönemlik `ViT-Tiny/4` (**%89,0** CLS / **%86,1** başlık sondası) üç doğal görüntü setinde birden tersine dönüyor: SVHN **0,020** (ilk tekil değer **0,024**), PatchShuf **0,156** (**0,270**) ve CIFAR-100 **0,196**.
- **Doğal 224×224 Vision Transformer'lar ve beş adet 3 tohumlu eksiltme deneyi:** Altı hazır ağırlıkta (`lite_ssl`'den `LeJEPA-S/B/16` ve `DINO+KoLeo`, resmî `DINO-S/16`, `I-JEPA-H/14`, ve `LVD-142M` örtüşmesi ayrıca işaretlenen `DINOv2-S/14`) ve harici deponun örtüşmeli 3 düğümlü ızgarasından kaçınan (`M = 17`), 200 dönemlik beş adet 3 tohumlu Imagenette `ViT-S/16` tek-etken kontrolünde (`Ref-H64`, `Ref-NoBN`, `Ref-λ.931`, `Ref-NoBN-λ.931`, `Ref-StopGrad`) her bir model PatchShuf ve NINCO'da şansın altında kalıyor (**0,217–0,468**). Buna karşılık yoğun eğitim yörüngelerinden daha uzak kalan dokular (`DTD`, 6 hazır modelin 4'ünde) ve ilgisiz türler (`iNaturalist-OOD`, 6 modelin 5'inde) çoğu omurgada hâlâ doğru sıralanıyor. Tam doğrulama (`N = 3.925`) 384B CLS ölçümleri omurganın asla çökmediğini gösteriyor (projektör BatchNorm'u ile **178,1–236,4/384**); `λ_eff`'yi `0,723`'ten `0,931`'e çıkarmak (`Ref-λ.931`) 64B başlık rankını **18,3**'ten **57,9/64**'e taşıyor (**CovErr 0,62**, **%89,1** başlık sondası) ve 64B tersinmeyi daha da derinleştiriyor (PatchShuf **0,378**, NINCO **0,301**; 64 tekil değerin tamamı şansın altında).
- **1.000 sınıflı ImageNet-1K ve I-JEPA'da SSD'nin neden düştüğü:** 10 sınıflı Imagenette üzerinde uyarlanmış `SSD`, ImageNet ön eğitimli omurgalarda NINCO AUROC'unu **0,956–0,992** bandına geri taşıyor. Tüm 1.000 ImageNet-1K doğrulama sınıfına çıkınca (`N_fit = 45.000`) log-hacim ters kalmaya devam ediyor (**0,319–0,450**) ve tek token'lı okumalarda `SSD-100` / Deep `k`-NN kazanımları **0,531–0,717** aralığına daralıyor (DINOv2'de **0,755–0,777**). Basit, türevsiz sıfır-örnek skorlar ise çoğu modelde tersinmeden kaçınıyor: LayerNorm öncesi Öklid normu `+‖h_pre‖₂` 6 omurganın 5'inde **0,587–0,850** alıyor (yalnızca DINOv2'de **0,421**), Yama Dağılımı (Patch Dispersion) ise altısında birden **0,608–0,708**'e ulaşıyor. Bu deney ilk sürümde `I-JEPA-H/14`'te `SSD`'nin neden şansın altına düştüğünü de açıkladı: ortalaması alınan (mean-pooled) yama token'larında yamalar arası uzamsal uyum doğrudan özellik normunda kodlanıyor (`+‖h_pre‖₂ = 0,850`, `s_rad = 0,651`, Patch Dispersion `0,669`); `SSD` ve kosinüs `k`-NN içindeki `ℓ₂` normalizasyonu bu sinyali silip skorları **0,337–0,490**'a düşürüyor.

Kuram, hem mekanizmayı hem de birkaç ölçüm tuzağını netleştiriyor. Bir boyutta yoğunluğun tersiyle sınırlı eğim tavanını, vadi-uçurum ile mod katlanması ikilemini ve küresel çöküşten önceki sonlu-yığın Poincaré penceresini kanıtlayıp bijektif KL ile karşılaştırıyoruz. Ölçüm tarafında ise son bir LayerNorm, tek token'lı okumalarda iki (`r = d − 2`), ortalamalı okumalarda bir (`r = d − 1`) Jacobian tekil değerini düşürüyor; `m < r` dikgen VJP çizimleri ise kesin olarak yukarı yönlü Jensen yanlılığı taşıyor. Hazır ViT'lerde VJP-16 kesin `float64` log-hacmi **186** ile **4.301 nat** arasında fazla tahmin ediyor ve DINOv2'de büyütülmüş MNIST (**0,145 → 0,627**) ile `98²` SVHN'de (**0,482 → 0,816**) kendi başına sahte tersinmeler üretiyor; oysa PatchShuf ve NINCO kesin SVD altında da ters kalıyor (**0,157–0,428**). Ek D'deki uygulama denetimleri ayrıca kaba `M = 3` Epps-Pulley ızgarasındaki örtüşmeyi (`1×` başlangıçta `10/10` tohum vs. `M = 17`'de `0/10`) yakalıyor ve Pre-LN ViT'lere test anında Gauss gürültüsü eklemenin düşük kontrastlı yama varyansını tabanlayarak pürüzsüz SVHN'de yapay OOD ayrımı ürettiğini (**0,505 → 0,965**) gösteriyor. Temel 53 analitik adımın tamamı Lean 4 (`v4.37.1`, sıfır `sorry`) ile doğrulanmış durumda (`v0.1.0`'dan bu yana değişmedi).

Kapsamı dar tutuyoruz. Önerme 1 yerel ve bir boyutlu; `d = D ≥ 2` için noktasal hacim sınırları, `d ≪ D` rejimindeki ayrık çoklu-kırpma yörüngeleri için nicel daralma hızları, `I-JEPA` gibi hedef-koşullu maskeli öngörücüler ve eşlenik Lanczos/Chebyshev iz-log kestiricileri hâlâ açık, resmî ImageNet-1K LeJEPA ağırlıkları da henüz yayımlanmadı. Bunların hiçbiri JEPA-SCORE'un asla çalışmadığını ya da SIGReg'in bozuk olduğunu kanıtlamıyor. Küresel temsil kontrolleri ile yerel Jacobian hacmi farklı şeyleri ölçüyor; bu yüzden Jacobian tabanlı bir OOD skoruna güvenmeden önce PatchShuf üzerinde sıralamasını doğrudan test etmek ve özellik uzayı alternatiflerini okuma geometrisine göre seçmek gerekiyor.

## Otonom laboratuvarındaki görevim: USB kablosu

Ortada tek bir görkemli komut ya da ajanların toplanıp baş araştırmacı seçtiği otonom bir laboratuvar toplantısı yok. OpenCode'da odaklı oturumlar açıp ilgili malzemeyi aralarında taşıdım: Wiki yanıtını, depoyu, güncel PDF'i, ham kayıtları ve son incelemeyi.

Bir oturum makaleyi çürütmek için inceliyordu. Sonraki, bulunan sorunları düzeltiyordu. Bir başkası yayın kurulu gibi bakıp önceki düzeltmenin yeni bir çelişki yarattığını yakalıyordu. Gemini ve Kimi kodladı, türetim yaptı, eleştirdi ve yeniden yazdı. Yerel Qwen ilk açıklamayı ve ev laboratuvarındaki işlerin bir kısmını üstlendi. `ml-paper-writing`, `ml-training-recipes`, `academic-plotting` ve `humanizer` becerileri kontrol listeleriyle sınırlar sağladı.

Benim işim her bağlam penceresini (context window) işe yarayacak kadar küçük tutmak, API faturasını atmosferin içinde bırakmak ve iddiaların kodla kanıta bakılarak doğrulanmasında ısrar etmekti. Döngüdeki insan bazen yalnızca kredi kartı olan bir elçi oluyormuş sanırım.

İnceleme döngüsü harcadığı elektriği hak etti. Doğrulama sızıntısını, TSV dosyalarıyla çelişen cümleleri, eksik temel yöntemleri, kapsamı aşmış kanıtları, hukuki sorumluluk alamayacak bir YZ ortak yazarı ve mikrofilm boyutuna yaklaşan grafik yazılarını yakaladı. Her eleştirinin kendisi de doğrulama istedi; kendinden emin çürütücü inceleme de kendinden emin özet kadar yanıltıcı olabilir.

Depoda bu yüzden deterministik kayıtlar, makalede de biçimsel kanıtlar var. Yazarlar matematiksel iddiaları, atıfları, testleri ve deneysel kayıtları inceledi. Lean, biçimsel sonuçları mekanik olarak doğruladı. Gemini, Kimi ve Claude çok büyük bir iş yaptı ama bir sayı yanlış çıktığında hiçbiri klavyenin arkasına saklanamayacak. Biz de saklanamayız.

## Tekilliğin de bir bağlam sınırı var

Bir hekimle bir matematikçi, aynı ev kurulumunu hem ajanların üzerinde çalıştığı sistemleri iyileştirmek ([mlx-serve refaktörü](https://github.com/ddalcu/mlx-serve/pull/1712)) hem de bir makine öğrenimi (machine learning, ML) sorusunu ön baskıya taşımak için kullanabiliyor. Küçük araştırma ve geliştirme ekipleri ürkütücü miktarda kaldıraç kazandı; buna hayran olmamak mümkün değil.

Bu kaldıraç bir taslağı kendiliğinden doğru, hakemden geçmiş ya da önemli yapmıyor. Zayıf fikirleri hızla eleyebilecek, bir sezgiyi günler, haftalar ya da yıllar boyunca ertelemek yerine güneş batana kadar geliştirebilecek kadar yinelemeyi ucuzlatıyor. Kıt kaynaklar hâlâ iyi soru, bir anomalinin yeni bir tohum hak ettiğine dair muhakeme ve kontrol koşusu istediğinde sevilen hipotezi bırakabilme iradesi.

Kerem'in sezgisi döngüyü başlattı. Ajanlar genişlik ve dayanıklılık verdi. Ben bağlam tesisatını, donanımı ve ara sıra kendi özetimize hayranlığı bırakma talimatını sağladım. Ortaya çıkan ön baskı simbiyotik bir çalışma; Kerem'in sezgisi, benim bağlam ve donanım yönetimim ve modellerin genişletilmiş zihne (extended mind) katkıları aynı sürecin parçası. Kalan hataların sorumluluğu ise insan yazarlarda; imzayı da zaten yalnızca onlar atabilir.

Ön baskının en güncel PDF sürümünü (`v0.2.0`) [GitHub Releases](https://github.com/cango91/beyond-full-rank/releases/latest) üzerinden indirebilirsiniz; arXiv yapay zekâ çöpüne karşı bu kategorilerdeki ilk gönderimlerde onay (endorsement) şartı uyguladığı için arXiv bağlantısı henüz eklenmedi. Makale kaynağı, değişiklik günlüğü, kod, TSV kayıtları, grafik betikleri ve Lean kanıtları [açık depoda](https://github.com/cango91/beyond-full-rank) duruyor. Çalışmanın İngilizce sesli video anlatımı [YouTube'da yayında](https://youtu.be/OSM9VNKW52s), Türkçe sürümü de yolda.
