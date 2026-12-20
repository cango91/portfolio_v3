---
title: "Arif'in Manchester'a Attığı Golü Ararken... JEPA-SCORE ve SIGReg'in sınırlarını keşfettik"
slug: "jepa-score-sign-inversion"
date: "2026-12-20"
summary: "Kerem'in JEPA sorusu, kontrollerde ölen kesirli-bellek fikri, tam ranklı işaret tersinmesi ve bağlam penceresi kuryeliğine dönüşen araştırma süreci."
tags:
  - ml-research
  - jepa
  - sigreg
  - agentic-research
  - lean4
project: "beyond-dimensional-collapse"
repo: "https://github.com/cango91/beyond-dimensional-collapse"
reading_time: "8 dk okuma"
---

16 Aralık 2026, saat 21.51. Recep Kerem Çelik, `second_brain` wiki'mde yeni bir oturum açıp şunu yazdı:

> query wiki and explain jepa to a maths major.

Yerel Qwen4 modeli wiki'yi aradı ve JEPA (Joint-Embedding Predictive Architecture) sorusunu yanıtladı. Hikâye burada bitmeliydi. Dokuz dakika sonra Kerem, bilginin paketlenme biçiminin temsildeki sıkıştırılabilirlik sınırını enformasyon kuramı (information theory) ile öngörüp öngöremeyeceğimizi sordu. Saat 22.10'da kesirli türevler (fractional derivatives), bulanık durumlar (fuzzy states) ve hafızayı tartışıyorduk. Saat 22.25'te fikrin kendi deposu ve ev laboratuvarında ya da ucuz bulut kapasitesinde koşulacak deney talimatları vardı.

Dört gün sonra elimizde son haline yaklaşmış bir ön baskı (preprint) var: Kerem'le eşit katkıyla yazdığımız **Full Rank Is Not Enough: Jacobian Sign Inversion in Gaussianized JEPAs**. İçinde varyasyonel sınırlar (variational bounds), kontrollü deneyler, herkese açık TSV kayıtları (TSV ledgers) ve `sorry` kullanılmadan doğrulanmış Lean 4 kanıtları var. Gerçekliğin iliştirdiği uyarı etiketi de duruyor: Son kontrol deneyleri hâlâ koştuğu için bazı sayısal değerler arXiv yüklemesine kadar değişebilir.

Levent Alpöge'nin Claude ile yürüttüğü son çalışmalar, bir matematikçinin YZ ile işbirliğinin manşetlere taşınan örneği. Bizim ev laboratuvarındaki versiyonumuz ise Kerem, yerel bir wiki ve yanıtlandıktan sonra da peşimizi bırakmayan bir soruyla başladı.

## Saat 21.51: Akşam planlarına saygısı olmayan wiki sorusu

Zaman çizelgesi neredeyse utanmazca kısa:

| Saat | Olan biten |
| --- | --- |
| 21.51 | Kerem, wiki'den matematikçiye uygun bir JEPA açıklaması istiyor. |
| 22.00 | Enformasyon kuramının temsil sıkışıklığına bir sınır koyup koyamayacağını soruyor. |
| 22.10 | Konu kesirli hafıza, bulanık rejimler ve Jacobian kestirimine geliyor. |
| 22.25 | Deney deposunu kurup ev laboratuvarında ya da ucuz kapasitede koşacak testleri seçiyoruz. |
| 22.55 | İlk sentetik sonuçlar, özgün projeden daha uzun yaşayacak işaret tersinmesini içeriyor. |

Kerem'in bu başlangıçtaki katkısı, oturumdaki mesaj sayısından çok daha önemli. "Bir buluş yap" işe yaramaz bir talimat. Onun şüphesi belirliydi: Bir dönüşüm bilgiyi paketliyorsa, bu paketin yapısı ulaşılabilir sıkışıklığı sınırlamalı ve Jacobian'ın da bu konuda söyleyecek bir şeyi olmalı. Ajanlar böylece kazmaya değer bir yer elde etti.

Ajanlar literatür tarayabiliyor, alternatifleri biçimlendirebiliyor, eğitim kodunu yazabiliyor ve yemek pazarlığına girmeden yeni bir tohum (seed) koşabiliyordu. Ben wiki'yi ve donanımı sağladım; sonra çoğunu sırayla, bazılarını paralelde odaklı oturumlar açtım. Her oturum kendi hedefini tamamladığını söyledi; asıl mesele o "tamamlandı"nın doğrulamadan geçip geçmediğiydi. Kerem matematiksel kaşıntıyı getirdi. Proje de bu kaşıntının yanıtla temas ettiğinde geçmemesiyle başladı.

## İlk hipotez gayet faydalı biçimde öldü

Başlangıçtaki öneri, sonunda yazdığımız makale değildi. Akış halindeki dağılım dışı tespiti (out-of-distribution detection, OOD) için kesirli mertebeden hafıza operatörlerini (fractional-order memory operators) ve bulanık rejim uyarlamasını test ediyorduk. İlk sentetik koşular özet yazacak kadar umut vericiydi. Meğer biz, binanın temeli atılmadan iç kapı kollarını tasarlamaya geçmişiz.

Sonra doğrulama sızıntısını (validation leakage) kaldırdık ve sıkıcı temel yöntemleri (baselines) ekledik. Bulanık uyarlama, gerçek görüntü akışlarında sabit parametrelere çöktü. Hızlı değişimlerde noktasal skorlar (pointwise scores), daha durgun rejimlerdeyse sıradan tekdüze ortalama (uniform averaging) kazandı. "Kesirli hafıza akışta OOD tespitini iyileştirir" başlığı savunulabilir olmaktan çıktı.

Kontroller, o fikri kurtarmaktan daha faydalı bir şey yaptı. İlk LeJEPA koşularından birinde JEPA-SCORE'un, ölçmesi gereken büyüklükle Spearman korelasyonu **−0,906** çıktı. Kodlayıcı da işe yaramaz bir noktaya çökmemişti. Doğru ayarlarda yoğunluk-hacim sıralaması tersine dönerken rank ve alt görev okuması (downstream readout) sağlıklı görünüyordu.

Soruyu değiştirdik. JEPA-SCORE'u kesirli hafızayla süslemek yerine, öngörülü değişmezlikle (predictive invariance) SIGReg'in (Sketched Isotropic Gaussian Regularization) onu hangi koşullarda ters yöne çevirdiğini araştırmaya başladık. Depo da zamanla [`beyond-dimensional-collapse`](https://github.com/cango91/beyond-dimensional-collapse) adını aldı. Repo adı biraz uzasa da, ilk çalışma adına göre çok daha isabetli.

## Kontrollerden geriye kalan sonuç

JEPA-SCORE, kodlayıcının Jacobian'ındaki log-hacmi (log-volume) kullanıyor: `Σₖ log σₖ(J_f(x))`. Kare bir diffeomorfizm (square diffeomorphism) ve tam Gauss itmeli dönüşüm (exact Gaussian pushforward) altında değişken değiştirme (change of variables), bu hacim terimini girdi log-yoğunluğuna (input log-density) bağlıyor. LeJEPA burada ilginç bir gerilim kuruyor: Öngörülü görünüm değişmezliği (predictive view invariance) temsilleri zenginleştirmeleri (augmentations) yok saymaya iterken SIGReg, sınırlı karakteristik-fonksiyon gradyanlarıyla (bounded characteristic-function gradients) dağılımlarını izotropik Gauss'a (isotropic Gaussian) yaklaştırıyor.

Bu kuvvetlerin, boyutsal çöküş (dimensional collapse) olmadan yoğunluk-hacim sıralamasını tersine çevirebildiği bir rejim bulduk. Önemli olan bir skorun bir yerde başarısız olması değil; her skoru yeterince zorlarsanız bir yerde bozulur. Önemli olan, işaret yanlışken alışıldık sağlık göstergelerinin hâlâ güven vermesi.

Mevcut taslaktaki iki sonuç bunu somutlaştırıyor:

- Küçük geometrik oynamalarla eğitilen FashionMNIST ayarının birinde **RankMe 31,58/32**, omurga doğrusal sonda (linear probe) başarımı ise **%89,1**. Tam 32 boyutlu JEPA-SCORE, histogramı eşlenmiş (histogram-matched) yama-karıştırılmış (patch-shuffled) görüntülerde **0,087 AUROC** alırken yalnızca önde gelen tekil değer (singular value) **0,870**'ye ulaşıyor.
- Doğal 224×224 çözünürlükte (native 224×224) harici LeJEPA ViT başlıklarında tam 64 boyutlu skorlar, yama-karıştırılmış Imagenette (**0,228–0,260**) ve NINCO'da (**0,287–0,345**) şansın altına iniyor; özellik uzayındaki (feature space) uyarlanmış temel yöntemler (fitted baselines) ise işe yaramaya devam ediyor. Bu harici kontrol noktalarını LeJEPA hakkında son söz saymıyoruz; temiz, doğal çözünürlüklü bir eğitim kontrolü kalan işler arasında.

Kuram, deneysel anomaliye cafcaflı bir isim yerine bir mekanizma veriyor. Bir boyutta yoğunluğun tersiyle sınırlı bir eğim tavanı (slope ceiling), koşullu vadi-uçurum sınırı (valley-cliff bound) ve küresel genlik çöküşünden (amplitude collapse) önceki çökmeme penceresini (non-collapse window) türettik. Bijektif KL (bijective KL) kontrolleri pozitif yoğunluk-hacim korelasyonunu koruyor; yani bijektif olmamak tek başına hatayı açıklamıyor. Temel analitik sonuçları Lean 4 ile biçimlendirdik ve çekirdekten (kernel) geçirdik.

Kapsamı dar tutuyoruz. Ana önerme yerel ve bir boyutlu. Keskin manifoldlarla yerel olmayan görünümlerin sabitleri hâlâ açık. Özellik uzayındaki temel yöntemler dağılım içi (in-distribution, ID) bağlantı noktalarına (anchors) ihtiyaç duyuyor. Son sayısal kontroller tablolardaki değerleri hâlâ değiştirebilir. Bunların hiçbiri JEPA-SCORE'un asla çalışmadığını ya da SIGReg'in bozuk olduğunu kanıtlamıyor. Tam rankın, yoğunluk yorumunun eğitimden sağ çıktığını göstermeye yetmediğini söylüyor.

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

Kontroller tamamlandığında arXiv bağlantısı, portföydeki üretim kartındaki bekleme etiketinin yerini alacak. O zamana kadar kod, TSV kayıtları, grafik betikleri ve Lean kanıtları [açık depoda](https://github.com/cango91/beyond-dimensional-collapse) duruyor. Burada aktardığım sayılar mevcut taslağa ait; son deneyler düzeltme isterse makaleyle birlikte onlar da değişecek.
