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

## Bu kategoride dikkat edilecekler

- **Model lisansı motor lisansından ayrıdır.** MIT bir motorla bölge kısıtlı (MiniMax H3), ticari olmayan (Qwen-Image-2.1) ya da ticari dağıtımı izne bağlı (Edge0 modelleri) bir model çalıştırılabilir.
- **Yazar ölçümleri** tek donanımda yapılır; kendi kartında doğrulanmadan karar verilmemeli.
- Çoğu motor **OpenAI uyumlu yerel uç nokta** açar; bu uç noktayı kabul eden uygulamalar kod değişikliği olmadan bağlanabilir.

## İlgili konular

- [Video Üretimi](../Video-Uretimi/) — MiniMax H3, VideoTurko, FreeVideo.
- [Görüntü netleştirme araştırması](../../Programlama/Yapay-Zeka/goruntu-netlestirme/) — 6 GB kartta model ölçümleri.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
