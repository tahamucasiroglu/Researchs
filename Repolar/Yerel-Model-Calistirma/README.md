# Yerel Model Çalıştırma

Yapay zekâ modellerini (dil, görsel, video) bulut API'si yerine kendi bilgisayarında çalıştıran motorlar ve paketler. Ortak sorun bellektir: model VRAM'e sığmayınca ağırlıklar RAM'de ya da diskte tutulup gerektikçe akıtılır (offload, uzman akıtma), int8 / FP8 / GGUF gibi nicemlenmiş biçimler kullanılır. Motorun lisansı ile çalıştırdığı **modelin lisansı ayrıdır**; ikisi de ayrı ayrı okunmalı.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [stable-diffusion.cpp](stable-diffusion-cpp.md) | Python'suz C/C++ görsel + video difüzyon motoru; çok sayıda model, `sd-server` ile sıcak model. | MIT (modeller ayrı) | Ücretsiz | 25.11.2026 |
| [freeimage-local](freeimage-local.md) | Z-Image Turbo'yu 6 GB kartta ≈15 sn'de çalıştıran ölçülmüş sd.cpp paketi (+ freeimage.dev sitesi). | MIT (modeller Apache-2.0) | Ücretsiz | 25.11.2026 |
| [FreeToken](freetoken.md) | Büyük MoE dil modellerini oyuncu bilgisayarında sunan OpenAI/Anthropic uyumlu sunucu. | Apache-2.0 | Ücretsiz | 25.11.2026 |
| [Edge0](edge0.md) | MoE uzmanlarını SSD'den akıtıp önceden tahmin eden çerçeve ve kendi modelleri. | Apache-2.0 (modeller kısıtlı) | Ücretsiz | 25.11.2026 |
| [colibri](colibri.md) | Dev MoE modellerini GPU'suz çalıştıran saf C motoru; uzmanlar diskten. | Apache-2.0 | Ücretsiz | 25.11.2026 |
| [Hob](hob.md) | Donanıma göre açık modeli kendisi seçip indiren, dosya, PDF ve kod üzerinde çalışan çevrimdışı masaüstü asistan uygulaması. | MIT (modeller ayrı) | Ücretsiz | 29.11.2026 |
| [openset-llm](openset-llm.md) | 27B'lik üçlü ağırlıklı Qwen türevini GPU'suz 8 GB'lık x86 makinede OpenAI uyumlu sunucu olarak çalıştıran CPU motoru. | MIT (ağırlıklar Apache-2.0) | Ücretsiz | 30.11.2026 |
| [Hy-MT2](hy-mt2.md) | Tencent'in Türkçe dahil 33 dilli çeviri modeli ailesi; 1.8B sürümü 1,25 bit nicemlemeyle ≈440 MB'a iner ve llama.cpp ile cihazda çalışır. | Apache-2.0 (kod ve ağırlıklar) | Ücretsiz | 29.11.2026 |
| [kimi-k3-in-c](kimi-k3-in-c.md) | 2,78 trilyon parametreli Kimi K3'ü uzmanları ve gövdeyi diskten akıtarak 8 GB RAM'li tek CPU'da çalıştıran 176 KB'lık saf C99 motoru. | Apache-2.0 (model: Kimi K3 License) | Ücretsiz | 29.11.2026 |
| [USB-Uncensored-LLM](usb-uncensored-llm.md) | USB bellekten taşınabilir "sansürsüz" sohbet paketi: Ollama + GGUF modeller + Python web arayüzü; kullanımdan kaldırıldı, indirmeler doğrulamasız, sunucu kimliksiz ve ağa açık. | Lisans dosyası yok (modeller kendi lisansında) | Ücretsiz | 30.11.2026 |
| [Opera (MaestroAI)](opera-maestroai.md) | Hesap gerektirmeden telefonda ve masaüstünde cihaz üstü model, Ollama ya da OpenAI uyumlu uç noktayla çalışan, cihazları QR ile eşleyip sohbetleri senkronlayan yapay zekâ asistanı. | AGPL-3.0 | Ücretsiz | 01.12.2026 |

## Bu kategoride dikkat edilecekler

- **Model lisansı motor lisansından ayrıdır.** MIT bir motorla bölge kısıtlı (MiniMax H3), ticari olmayan (Qwen-Image-2.1) ya da ticari dağıtımı izne bağlı (Edge0 modelleri) bir model çalıştırılabilir.
- **Yazar ölçümleri** tek donanımda yapılır; kendi kartında doğrulanmadan karar verilmemeli.
- Çoğu motor **OpenAI uyumlu yerel uç nokta** açar; bu uç noktayı kabul eden uygulamalar kod değişikliği olmadan bağlanabilir.

## İlgili konular

- [Video Üretimi](../Video-Uretimi/) — MiniMax H3, VideoTurko, FreeVideo.
- [Görüntü netleştirme araştırması](../../Programlama/Yapay-Zeka/goruntu-netlestirme/) — 6 GB kartta model ölçümleri.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
