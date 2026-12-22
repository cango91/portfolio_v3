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
reading_time: "8 dk okuma"
---

16 Aralık 2026, saat 21.51. Recep Kerem Çelik, `second_brain` wiki'mde yeni bir oturum açıp şunu yazdı:

> query wiki and explain jepa to a maths major.

Yerel Qwen4 modeli wiki'yi aradı ve JEPA (Joint-Embedding Predictive Architecture) sorusunu yanıtladı. Hikâye burada bitmeliydi. Dokuz dakika sonra Kerem, bilginin paketlenme biçiminin temsildeki sıkıştırılabilirlik sınırını enformasyon kuramı (information theory) ile öngörüp öngöremeyeceğimizi sordu. Saat 22.10'da kesirli türevler (fractional derivatives), bulanık durumlar (fuzzy states) ve hafızayı tartışıyorduk. Saat 22.25'te fikrin kendi deposu ve ev laboratuvarında ya da ucuz bulut kapasitesinde koşulacak deney talimatları vardı.

Bir hafta bile dolmadan ilk sürümünü tamamladığımız bir ön baskı (preprint) elimizde: Kerem'le eşit katkıyla yazdığımız **Beyond Full Rank: Jacobian Volume Inversion in Gaussianized JEPAs**. İçinde varyasyonel sınırlar (variational bounds), kontrollü deneyler, herkese açık TSV kayıtları (TSV ledgers) ve `sorry` kullanılmadan doğrulanmış 53 Lean 4 bildirimi var. Makalenin PDF sürümü [GitHub Releases](https://github.com/cango91/beyond-full-rank/releases/tag/arxiv-endorsement-v1) üzerinden indirilebiliyor; arXiv artık bu kategorilerdeki ilk gönderimlerde onay (endorsement) şartı aradığı için arXiv bağlantısı şimdilik beklemede. Bu ilk sürümün ardından ek eksiltme deneyleri (ablations) de ekleyebiliriz.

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

JEPA-SCORE, kodlayıcının Jacobian'ındaki log-hacmi (log-volume) kullanıyor: `Σₖ log σₖ(J_f(x))`. Kare bir diffeomorfizm (square diffeomorphism) ve tam Gauss itmeli dönüşüm (exact Gaussian pushforward) altında değişken değiştirme (change of variables), bu hacim terimini girdi log-yoğunluğuna (input log-density) bağlıyor. Ön baskımız, görünüm değişmezliğinin (view invariance) bu bağı kopardığı iki mekanizmayı ayırıyor. Kare boyutta (`d = D`) SIGReg, sınırlı karakteristik-fonksiyon gradyanlarıyla (bounded characteristic-function gradients) temsilleri izotropik Gauss'a (isotropic Gaussian) yaklaştırıyor; fakat bir log-determinant bariyeri gibi görünüm değişmezliğine direnemiyor. Dikdörtgen boyutta (`d < D`) ise lif yapısı (coarea fibers), kırpma ve renk zenginleştirmelerinin marjinal dağılımı Gauss tutarken yoğun eğitim yörüngeleri içinde tekil değerleri daraltmasına izin veriyor.

Bu kuvvetlerin, boyutsal çöküş (dimensional collapse) olmadan yoğunluk-hacim sıralamasını tersine çevirebildiği bir rejim bulduk. Önemli olan bir skorun bir yerde başarısız olması değil; her skoru yeterince zorlarsanız bir yerde bozulur. Önemli olan, sıralama tepetaklak olmuşken alışıldık sağlık göstergelerinin hâlâ güven vermesi.

İlk sürümdeki iki sonuç bunu somutlaştırıyor:

- Küçük geometrik oynamalarla eğitilen FashionMNIST ayarının birinde **RankMe 31,58/32**, **CovErr 0,309**, omurga doğrusal sonda (linear probe) başarımı ise **%89,1**. Tam 32 boyutlu JEPA-SCORE, histogramı eşlenmiş (histogram-matched) yama-karıştırılmış (patch-shuffled) görüntülerde **0,087 AUROC** alırken yalnızca önde gelen tekil değer (singular value) **0,870**'ye ulaşıyor. CIFAR-10'da kırpma ve renk oynaması eklenince tüm spektrum tersine dönüyor: 400 dönemlik ViT-Tiny/4 (**%89,0** sonda başarımı) için önde gelen tekil değer bile şansın altına düşüyor (SVHN'de tam **0,020** / ilk tekil değer **0,024**; yama-karıştırılmış görüntülerde **0,156** / **0,270**).
- Doğal 224×224 çözünürlükteki (native 224×224) Vision Transformer'larda harici LeJEPA başlıklarının tam 64 boyutlu skorları, yama-karıştırılmış Imagenette (**0,228–0,260**) ve NINCO'da (**0,287–0,345**) şansın altına iniyor; I-JEPA, DINO, DINOv2 ve harici deponun örtüşmeli (aliased) 3 düğümlü karelaj ızgarasından kaçınarak kendi eğittiğimiz Imagenette ViT kontrolleri (3 tohumlu Ref-H64 ve keşif amaçlı NormFree-H64) de şansın altına düşüyor (yoğun eğitim yörüngelerinin dışındaki uzak OOD doku ve tür kaymalarında ise çoğu omurga şansın üzerinde kalıyor). Özellik uzayındaki (feature space) uyarlanmış temel yöntemler (fitted baselines) 10 sınıflı Imagenette üzerinde tespiti geri kazanıyor (ImageNet ön eğitimli omurgalarda NINCO AUROC **0,956–0,992**); ancak 1.000 sınıflı ImageNet-1K ölçeğine çıkıldığında bu anlamsal OOD kazanımları ciddi biçimde daralıyor (modele ve skorlayıcıya göre **0,511–0,786**, I-JEPA-H/14'te ise şansın altında).

Kuram, deneysel anomaliye cafcaflı bir isim yerine bir mekanizma veriyor. Bir boyutta yoğunluğun tersiyle sınırlı bir eğim tavanı (slope ceiling), vadi-uçurum ile mod katlanması (valley-cliff vs. mode-folding) ikilemini ve küresel çöküşten önceki sonlu-yığın Poincaré penceresini (finite-batch Poincaré window) türettik. Bijektif KL (bijective KL) ve kare boyutta Gauss KoLeo kontrolleri pozitif yoğunluk-hacim korelasyonunu koruyor; yani açık bir log-bariyeri kare boyuttaki bozulmayı önlüyor (dikdörtgen `d < D` lifleri KoLeo'yu da zayıflatsa bile). Ayrıca iki ölçüm tuzağını kanıtladık: Tek token'lı son LayerNorm iki Jacobian tekil değerini düşürürken (`σ_d = 0`, `σ_{d-1} = O(ε)`) ortalaması alınan (mean-pooled) LayerNorm bir tam sıfır modu bırakıyor; `m < d` dikgen VJP çizimleri (orthonormal VJP sketches) ise kesin olarak yukarı yönlü Jensen yanlılığı (upward Jensen bias) taşıyor. Temel analitik adımları açık süreklilik ve Haar hipotezleri altında Lean 4 ile biçimlendirdik ve çekirdekten (kernel) geçirdik (`sorry` olmadan 53 bildirim).

Kapsamı dar tutuyoruz. Ana önerme yerel ve bir boyutlu; çok boyutlu (`D > d`) oranlar ile Lanczos iz-log (trace-log) kestiricileri hâlâ açık, resmî ImageNet-1K LeJEPA ağırlıkları da henüz yayımlanmadı. Özellik uzayındaki temel yöntemler dağılım içi (in-distribution, ID) bağlantı noktalarına (anchors) ihtiyaç duyuyor ve 1.000 sınıflı ImageNet-1K ölçeğinde epey güç kaybediyor. Bunların hiçbiri JEPA-SCORE'un asla çalışmadığını ya da SIGReg'in bozuk olduğunu kanıtlamıyor. Küresel sağlık göstergeleri ile yerel Jacobian hacmi farklı şeyleri ölçüyor: Bir kodlayıcı tam ranklı ve doğrusal olarak ayrılabilir kalırken görünüm değişmezliği yerel hacim sıralamasını tersine çevirebiliyor. Güvenilir yoğunluk ya da OOD skorları için ya tersinir bir dönüşüm üzerinde açık bir bariyere ya da doğrudan özellik uzayındaki uzaklıklara ihtiyaç var.

## Otonom laboratuvarındaki görevim: USB kablosu

Ortada tek bir görkemli komut ya da ajanların toplanıp baş araştırmacı seçtiği otonom bir laboratuvar toplantısı yok. OpenCode'da odaklı oturumlar açıp ilgili malzemeyi aralarında taşıdım: Wiki yanıtını, depoyu, güncel PDF'i, ham kayıtları ve son incelemeyi.

Bir oturum makaleyi çürütmek için inceliyordu. Sonraki, bulunan sorunları düzeltiyordu. Bir başkası yayın kurulu gibi bakıp önceki düzeltmenin yeni bir çelişki yarattığını yakalıyordu. Gemini ve Kimi kodladı, türetim yaptı, eleştirdi ve yeniden yazdı. Yerel Qwen ilk açıklamayı ve ev laboratuvarındaki işlerin bir kısmını üstlendi. `ml-paper-writing`, `ml-training-recipes`, `academic-plotting` ve `humanizer` becerileri kontrol listeleriyle sınırlar sağladı.

Benim işim her bağlam penceresini (context window) işe yarayacak kadar küçük tutmak, API faturasını atmosferin içinde bırakmak ve iddiaların kodla kanıta bakılarak doğrulanmasında ısrar etmekti. Döngüdeki insan bazen yalnızca kredi kartı olan bir elçi oluyormuş sanırım.

İnceleme döngüsü harcadığı elektriği hak etti. Doğrulama sızıntısını, TSV dosyalarıyla çelişen cümleleri, eksik temel yöntemleri, kapsamı aşmış kanıtları, hukuki sorumluluk alamayacak bir YZ ortak yazarı ve mikrofilm boyutuna yaklaşan grafik yazılarını yakaladı. Her eleştirinin kendisi de doğrulama istedi; kendinden emin çürütücü inceleme de kendinden emin özet kadar yanıltıcı olabilir.

Depoda bu yüzden deterministik kayıtlar, makalede de biçimsel kanıtlar var. Yazarlar matematiksel iddiaları, atıfları, testleri ve deneysel kayıtları inceledi. Lean, biçimsel sonuçları mekanik olarak doğruladı. Gemini ve Kimi çok büyük bir iş yaptı ama bir sayı yanlış çıktığında klavyenin arkasına saklanamayacaklar. Biz de saklanamayız.

## Tekilliğin de bir bağlam sınırı var

Bir hekimle bir matematikçi, aynı ev kurulumunu hem ajanların üzerinde çalıştığı sistemleri iyileştirmek ([mlx-serve refaktörü](https://github.com/ddalcu/mlx-serve/pull/1712)) hem de bir makine öğrenimi (machine learning, ML) sorusunu ön baskıya taşımak için kullanabiliyor. Küçük araştırma ve geliştirme ekipleri ürkütücü miktarda kaldıraç kazandı; buna hayran olmamak mümkün değil.

Bu kaldıraç bir taslağı kendiliğinden doğru, hakemden geçmiş ya da önemli yapmıyor. Zayıf fikirleri hızla eleyebilecek, bir sezgiyi günler, haftalar ya da yıllar boyunca ertelemek yerine güneş batana kadar geliştirebilecek kadar yinelemeyi ucuzlatıyor. Kıt kaynaklar hâlâ iyi soru, bir anomalinin yeni bir tohum hak ettiğine dair muhakeme ve kontrol koşusu istediğinde sevilen hipotezi bırakabilme iradesi.

Kerem'in sezgisi döngüyü başlattı. Ajanlar genişlik ve dayanıklılık verdi. Ben bağlam tesisatını, donanımı ve ara sıra kendi özetimize hayranlığı bırakma talimatını sağladım. Ortaya çıkan ön baskı simbiyotik bir çalışma; Kerem'in sezgisi, benim bağlam ve donanım yönetimim ve modellerin genişletilmiş zihne (extended mind) katkıları aynı sürecin parçası. Kalan hataların sorumluluğu ise insan yazarlarda; imzayı da zaten yalnızca onlar atabilir.

Ön baskının PDF sürümünü şimdiden [GitHub Releases](https://github.com/cango91/beyond-full-rank/releases/tag/arxiv-endorsement-v1) üzerinden indirebilirsiniz; arXiv yapay zekâ çöpüne karşı bu kategorilerdeki ilk gönderimlerde onay (endorsement) şartı uyguladığı için arXiv bağlantısı henüz eklenmedi. Makale kaynağı, kod, TSV kayıtları, grafik betikleri ve Lean kanıtları [açık depoda](https://github.com/cango91/beyond-full-rank) duruyor. Bu ilk sürümün ardından ek eksiltme deneyleri ekleyebiliriz; kayda değer bir değişiklik olursa bu not da makaleyle birlikte güncellenecek.
