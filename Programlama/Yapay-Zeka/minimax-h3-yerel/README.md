# MiniMax H3 yerelde: "4 GB RAM + 6 GB VRAM" iddiasının doğrulaması

**MiniMax H3**, Temmuz 2026'da ağırlıkları açılan 33 milyar parametreli bir video modelidir: metinden, bir ya da iki görselden (ilk/son kare) veya çok kipli referanslardan **stereo sesli** kısa video üretir. Kasım 2026'da X'te "yalnızca 4 GB RAM + 6 GB VRAM ile nicelenmemiş H3'ü yerelde çalıştırıp video ve stereo ses üretebilirsiniz" iddiası yayıldı. Bu klasör iddiayı birincil kaynaklardan (model kartı, lisans dosyası, iddianın dayandığı `h3-ncnn-vulkan` deposunun README'si, sürümleri ve sorunları) doğrular; lisansın kimin için ne anlama geldiğini, modelin "ses + görsel + video + iki görsel arası geçiş" için tek araç olup olamayacağını ve bir masaüstü video programına nasıl eklenebileceğini anlatır.

HTML anlatım: [index.html](index.html) (yerelde tarayıcıda açılır)

Yapay zekâ için Markdown: [arastirma.md](arastirma.md)

> Araştırma tarihi: 30 Kasım 2026. Yalnız belgeler okundu; hiçbir dosya ya da model indirilmedi, hiçbir şey çalıştırılmadı. Lisans özetleri hukuki görüş değildir.

## Kısa sonuç

| Soru | Cevap |
|---|---|
| İddia doğru mu? | **Kısmen.** Nicelenmemiş (BF16) ve stereo sesli: doğru. 6 GB VRAM: README'nin bellek planında 832×480 için ≈4,9 GiB, ama ağırlıkları RAM'den ve diskten akıtarak; 6 GB'ta bağımsız başarı raporu yok, Windows'ta 8 GB kart raporu çöküyor. 4 GB RAM: yanıltıcı (planlama bütçesi; gerçek süreç belleği çok daha yüksek). Söylenmeyen: 128–206 GB disk ve klip başına saatler. |
| Lisans | MiniMax H3 Community License: ticari kullanım koşullu serbest, ama AB / BK / Güney Kore / ABD'de model ve **çıktıları** kullanılamaz, gösterilemez. |
| Tek araç olur mu? | Video + o videonun sesi + iki görsel arası geçiş için evet; görsel, müzik, anlatım (TTS) için hayır. Türkçe diyalog yok. |

## Bölümler

| § | Başlık |
|---|---|
| 1 | Kısa sonuç (parça parça hüküm tablosu) |
| 2 | X gönderileri ne diyor (biri LingBot-Map hakkında, H3 ile ilgisiz) |
| 3 | MiniMax H3 ve MiniMax-H3-Image — birincil kaynaklardan |
| 4 | h3-ncnn-vulkan: bellek planı, hız, kullanıcı raporları, diğer düşük VRAM yolları |
| 5 | Lisans: kimin için ne demek; alternatiflerin lisansı |
| 6 | Hepsi bir arada araç olarak |
| 7 | Bir masaüstü video programına ekleme (genel tasarım, riskler, durum → öneri) |
| 8 | Kaynakça |

## Terimler

| Terim | Anlamı |
|---|---|
| Açık ağırlık | Eğitilmiş model dosyası indirilebilir; açık kaynak lisansı olması gerekmez |
| BF16 / nicelenmemiş | Ağırlıklar 16 bit kayan noktada; 8/4 bit'e küçültülmemiş |
| Ağırlık akıtma (weight streaming) | Modelin tamamı ekran kartına sığmadığında katmanları sırayla RAM'den ya da diskten karta taşıma; belleği düşürür, hızı çok düşürür |
| T2VA / FL2VA / Ref2VA | Metinden sesli video / ilk-son kareden sesli video / referanslardan sesli video |
| DiT | Diffusion Transformer: görüntüyü adım adım gürültüden çıkaran ana ağ |
| ncnn / Vulkan | Tencent'in hafif çıkarım kütüphanesi / üreticiden bağımsız GPU hesap arayüzü |

## İlgili konular

- [MiniMax H3 (Repolar)](../../../Repolar/Video-Uretimi/minimax-h3.md) — lisans maddeleri tek tek.
- [h3-ncnn-vulkan (Repolar)](../../../Repolar/Video-Uretimi/h3-ncnn-vulkan.md), [VideoTurko](../../../Repolar/Video-Uretimi/videoturko.md), [FreeVideo](../../../Repolar/Video-Uretimi/freevideo.md), [H3-Tiny](../../../Repolar/Video-Uretimi/minimax-h3-tiny.md) — H3'ü küçük kartta çalıştırma yolları.
- [Kodla Video (Remotion)](../kodla-video/) ve [Video Üretim Sistemi](../video-uretim-sistemi/) — sahne görselleri + kodla video hattı; H3 burada "geçiş klibi" adımı olarak düşünülür.

## Kaynakça

Tam liste [arastirma.md § 8](arastirma.md#8-kaynakça). Başlıcaları:

- https://github.com/nihui/h3-ncnn-vulkan
- https://huggingface.co/MiniMaxAI/MiniMax-H3
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE
- https://huggingface.co/MiniMaxAI/MiniMax-H3-Image
- https://github.com/nihui/h3-ncnn-vulkan/issues/11

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../../README.md)
