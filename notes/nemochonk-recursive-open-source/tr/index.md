---
title: "NemoChonk, üzerinde çalıştığı motoru düzeltmiş: İnsan döngüde kalıyor"
slug: "nemochonk-recursive-open-source"
date: "2026-12-27"
summary: "Yerel 95B MoE, mlx-serve'deki daha önce talep edilmemiş bir bellek hatasını buldu, regresyon testi ve yamayı yazdı, adversarial incelemeden geçti ve PR #2123'ün birleştirilmesini sağladı."
tags:
  - local-llm
  - mlx-serve
  - nemochonk
  - open-source
  - agentic-systems
project: "mlx-serve"
repo: "https://github.com/ddalcu/mlx-serve/pull/2123"
reading_time: "7 dk okuma"
---

PR #1712'yi açtığım gün Zig'i öğrendim. O zamandan beri ajanlar, beni kredi kartı taşıyan bir proje yöneticisi gibi göstermekte alarm verici derecede iyi.

## Önceki perde: Qwen4, Neon ve sekiz gün

PR #1712'de Qwen4, `</think>` veya başka modellerin kontrol etiketlerini alıntılayan yanıtları bozuyordu. Ajan sorunu token kimliklerinin silinmesine ve akış ayrımında lehçe karışmasına kadar izledi. İlk inceleme PR açıldıktan 49 dakika sonra geldi: hata ve yaklaşım doğruydu, ancak donanım kanıtı gerekiyordu. Sonraki incelemeler daha kapsamlı bir yapısal temizlik gerektirdi. PR, 14 commit ve 26 dosyayla 20 Aralık'ta birleştirildi. Nihai farkta 3.654 ekleme ve 1.687 silme var.

Son yama, token kimlikleriyle UTF-8'i OpenAI, Anthropic ve Responses API'lerinde akışlı ve akışsız yanıtlar için tek bir `ReasoningGate` üzerinden geçiriyor. Canlı M3 Max kontrolleri, think etiketlerini alıntılayan araç çağrılarını da kapsayarak bayt düzeyinde birebir davranışı doğruladı. Ajan ayrıca [takip konusu #1721](https://github.com/ddalcu/mlx-serve/issues/1721)'i açtı. Bu kenar durumu bir tasarım kararı gerektiriyordu. Başka bir katkıcı sorunu Qwen3.5-4B ile tekrarladı. Sahibi ana depodaki asistan geçmişi kısmını düzeltti, örnekleme kısmını bilerek dokunmadan bıraktı ve konuyu tamamlandı olarak kapattı.

Bu zaten işe yarayan bir sonuçtu. Hatayı, yönü, donanım koşularını ve inceleme kararlarını ben verdim. Sınır zekâsıyla güçlendirilmiş ajan sözdizimini yazdı.

## Yerel model direksiyonu ele alıyor

24 Aralık'ta yerel **NemoChonk Nano 95B-A7B Preview** modelinden `v26.12.6` sürümünden sonraki taslaklar ve dağıtılmamış commit'ler dahil `mlx-serve` PR'larını ve konularını taramasını istedim. Daha önce talep edilmemiş bir performans hatası veya iyileştirme bulmasını istedim. Uygun bir şey yoksa uydurma bir gerekçe üretmemesini söyledim.

Tarama iki statik aday buldu: özel GDP hızlı yolunu atlayan bir oQ/CUDA yolu ve her skor parçasını tutan DSA ön doldurma. DSA bellek sorununu uygulamaya seçtim çünkü gerçekten beni zorluyordu: yaklaşık 800 bin token içeren bir OpenCode oturumu bozulmuş ve OOM hataları veriyordu.

NemoChonk DSA düzeltmesini uyguladı, regresyon kapsamı ekledi ve işini kendi inceledi. Gemini Neon ardından adversarial inceleme yaptı ve canlı ABBA karşılaştırmasını çalıştırdı. [PR #2123](https://github.com/ddalcu/mlx-serve/pull/2123) 26 Aralık'ta yukarı akışa birleştirildi.

## Gerçekte ne bozuldu

NemoChonk'un DSA indeksleyicisi her 512 satırlık sorgu parçasını ebeveyn `Scope` içinde oluşturuyordu. F32 skor matrisleri ve tembel top-k grafları blok değerlendirmesine kadar tutuluyordu. Uzun ön doldurma sırasında depolama, parçalar ve katmanlar boyunca birikebiliyordu. Önceki düzeltmeler değerlendirme sınırlarında parça aktivasyonlarını serbest bırakmıştı. Bu, parça bazındaki kalan kısımdı.

Düzeltme her parçayı çocuk `Scope` içinde oluşturup yalnızca top-k sonucunu dışarı taşıyor ve toplam skor/yedek depolaması 128 MiB'ı aştığında çocuk yok edildikten sonra grubu değerlendiriyor. Aşırı büyük tek parça hemen değerlendiriliyor. Aksi halde son grup blok değerlendirmesini kullanıyor. PR, CPU ve Metal'de bayt düzeyinde birebir eşleşme kontrolleri, tepe bellek regresyonları ve canlı çıktı kontrolleri içeriyor.

M3 Max'te canlı ABBA sonuçları:

| İstem token'ı | Tepe bellek farkı | Greedy çıktı |
| --- | ---: | --- |
| 24.071 | −256 MiB | 4/4 aynı |
| 32.387 | −385 MiB | 4/4 aynı |
| 56.633 | −704 MiB | 4/4 aynı |

Bu bir bellek düzeltmesi. Hızda mucize yok. Kararlı termal oranları 0,987×, 0,999× ve 1,013× idi. Karşılaştırmada belirgin termal kayma vardı. PR, NAX M5 ve CUDA donanımını test edilmemiş bırakıyor. **Umursadığım tek benchmark?** Bağlamında 800 bin token bulunan OpenCode oturumum artık devam edebiliyordu.

## Fatura

OpenCode oturum meta verisi bu deneyin fişidir. Zekâyı kontrollü biçimde ölçmez.

| İş | Oturum defterindeki bulut maliyeti |
| --- | ---: |
| Önceki #1712 ile ilgili bulut çalışması | Toplamda onlarca dolar. İlgili takip çalışmaları eklenmeden önceki ilk gruplandırma 62,07 dolar |
| #2123 Neon inceleme ve canlı ABBA oturumu | 5,59 dolar |
| NemoChonk tarama, uygulama ve inceleme oturumları | 0 dolar yerel sağlayıcı maliyeti |

0 dolar ifadesi OpenCode'nin yerel MLX sağlayıcısı için ücret raporlamadığını gösteriyor. M3 Max, elektrik ve zamanım bedava değil. Karşılaştırma paranın nereye gittiğini gösteriyor. Model yeteneğinin evrensel bir fiyatını kanıtlamıyor.

## Açık ağırlık argümanı, kaynaklarıyla

Mistral'in [17 Aralık duyurusu](https://mistral.ai/news/mistral-5), Nano'yu 95B parametre ve 7B aktif, Flash'ı 422B ve 24B aktif olarak, NVIDIA ile geliştirilmiş ve Mistral 5 Ecosystem Open-Weight License altında tanımlıyor. [MLX paketi](https://huggingface.co/ddalcu/NemoChonk-Nano-95B-A7B-Preview-MLX-Serve-MXFP4-8bit) 56,9 GB. 512 uzmanını yerel MXFP4 baytlarında tutuyor, diğer bileşenleri 8-bit affine nicelleştirme ile işliyor ve Pixtral görüntü ile yerel depth-3 MTP başını içeriyor. Bildirilen 0,0052 KLD değeri sınır karşılaştırması değil, dönüşüm kalitesi kontrolüdür.

[23 Aralık Scientific American raporu](https://www.scientificamerican.com/article/why-scientists-are-pushing-back-against-anthropics-claude-ai-restrictions), araştırmacıların kriptografi, biyoloji, matematik ve YZ ön eğitimi çevresindeki kısıtlamalarla karşılaştığını ve bazılarının açık ağırlıklı alternatiflere baktığını anlatıyor. Okumam şu: kapalı model laboratuvarları erişimi sıkılaştırırken açık ağırlıklı sağlayıcılar kullanılabilir sınır-yakını ağırlıklar gönderiyor. Kendi iş akışımın içinde iş modelinin değiştiğini ve yerel öncelikli yetenek açığının eskisinden daha hızlı kapandığını hissediyorum.

## Düzenekten saha notları

Ana ajan en kötü anlamıyla işkolik: alt ajanları başlatıyor, ilgisiz işlere başlıyor ve sonra onların işlerini üstleniyor. Tek GPU ve tek RAM bütçesiyle bu paralellik değil. Mad Max sahnesini andırıyor.

Ana ajana durup beklemesini söylemek işe yaradı. Alt ajanlara da aynı talimat gerekiyor.

## Özet (TL;DR)

Frontier düzeyinde (veya frontier-yakını) zekâ hızla küçülüyor ve ucuzluyor. Çok GPU'nuz yoksa, optimal performans için NemoChonk dostlarınıza alt ajanlar başlattıklarında durup mola vermelerini söyleyin.
