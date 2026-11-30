# MiniMax H3 (açık ağırlıklı sesli video modeli)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif · **Depo değil: model ağırlığı (Hugging Face)**

| Künye | |
|---|---|
| Bağlantı | [huggingface.co/MiniMaxAI/MiniMax-H3](https://huggingface.co/MiniMaxAI/MiniMax-H3) |
| Kategori | Video üretimi (model) |
| Lisans | **MiniMax H3 Community License Agreement** (özel lisans, 2 Ağustos 2026). Bölge kısıtlı: AB, Birleşik Krallık, Güney Kore ve ABD'de model **ve çıktıları** kullanılamaz / gösterilemez |
| Ücret | Ağırlıklar ücretsiz; API ücretli (ayrı şartlar) |
| Yerel mi | İkisi: açık ağırlık (sunucu sınıfı GPU; topluluk yollarıyla 4–8 GB) + MiniMax API |
| Popülerlik | 7.320 beğeni, son 30 günde ≈5,9 M indirme (HF API, 25.11.2026) |

## Ne yapar

Genel amaçlı "omni-modal" üretici: metin, görsel, video ve ses bağlamından **yerel stereo sesli** video üretir. 4–15 sn, 24 FPS, kısa kenar varsayılan 768 px; ses 32 kHz stereo; 11 dilde kararlı diyalog (Arapça, Çince, İngilizce, Fransızca, Almanca, İtalyanca, Japonca, Korece, Portekizce, Rusça, İspanyolca; Türkçe yok). Kipler: metinden ses+video, ilk/son kareden, çoklu referanstan (en çok 9 görsel, 3 video, 3 ses). 2K yalnız API'deki H3-Regenerate-2K ile. [RESMÎ — model kartı]

## Ne çözer (ne için yazıldı)

Ücretli bulut API'sine bağlı kalmadan açık ağırlıkla sesli video üretimi; ilk/son kare ile sahne geçişi, çoklu referansla tutarlı karakter.

## Nasıl çalışır

33 milyar parametreli tek akışlı Transformer (≈13 milyarı önceden hesaplanıp önbelleklenebilen AdaLN dalları); H3-VisualVAE (16× uzamsal, 4× zamansal) ve H3-AudioVAE. Metin kodlayıcı Qwen3-VL-32B (Apache-2.0). Kaliteye kritik girdi işleme katmanı (H3-Context-IR) açık değil; yerine "Prompting Guidance" veriliyor. [RESMÎ — model kartı]

Topluluk yolları: OpenVDN'in 8 adımlı damıtılmış VDN-H3'ü, [FreeVideo](freevideo.md) (≥8 GB), [VideoTurko](videoturko.md) (4 GB iddiası), [stable-diffusion.cpp](../Yerel-Model-Calistirma/stable-diffusion-cpp.md).

30.11.2026 eki: Python'suz Vulkan portu [h3-ncnn-vulkan](h3-ncnn-vulkan.md) (BF16, ağırlık akıtma); "4 GB RAM + 6 GB VRAM" iddiasının doğrulaması [MiniMax H3 yerelde](../../Programlama/Yapay-Zeka/minimax-h3-yerel/) araştırmasında. Kardeş görsel modeli MiniMax-H3-Image'ın lisansı orada okundu: aynı bölge ve çıktı kısıtı, ticari eşik yıllık 1 M$ ya da barındırılan hizmet.

## Lisansın önemli maddeleri

Lisans metni doğrudan okundu (25.11.2026). [RESMÎ — LICENSE]

| Madde | Ne diyor |
|---|---|
| I.3, I.5, II | Hak yalnız "Applicable Territory"de verilir: dünya eksi AB, Birleşik Krallık, Güney Kore, ABD. |
| V.4 | Model, türevleri **ve çıktıları** bu bölgelerde kullanılamaz, dağıtılamaz, gösterilemez. |
| IV.1 | Yıllık geliri 20 M$'ı aşan ürün/hizmet için önceden yazılı izin. |
| IV.2 | Modeli kullanan ticari ürünün arayüzünde "MiniMax H3" belirgin yazılmalı. |
| III.1–III.4 | Dağıtımda lisans kopyası, değişiklik notu, NOTICE. "Powered by MiniMax H3" yalnız tavsiye (III.3). |
| V.2 | Alıcıları en az bu kısıtlar kadar koruyucu şartlara bağlamak ve bildirmek zorunlu. |
| V.3 | Çıktılarla H3 dışı bir model geliştirilemez. |
| V.5 | Üçüncü kişiye üretim sunan üründe güvenlik önlemi ve şikâyet düzeneği. |
| Ek A md. 12 | Herkese açık ortamda içerik, makine üretimi olduğu açıkça belirtilmeden yayılamaz. |
| I.11 | Damıtılmış modeller "Model Derivative" sayılır; VDN-H3 aynı lisansa tabi (lisans dosyası bayt bayt aynı). |
| IX | Hong Kong hukuku ve mahkemesi. |

Lisansın Q&A belgesi API'nin "küresel" olduğunu, açık ağırlığın "geçici olarak sınırlı" olduğunu söylüyor. Ticari-dışı bir lisans **değil**, ama bölge ve kullanım kısıtlı; açık kaynak sayılmaz. Görsel kardeşi MiniMax-H3-Image'ın HF lisans etiketi yalnız "other" (ayrıntı doğrulanmadı).

## Kurulum / kullanım

Ağırlıklar Hugging Face'ten indirilir (gated değil). Pratikte topluluk araçlarından biriyle çalıştırılır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Hariç bölgeler dışında kişisel ya da araştırma amaçlı yerel sesli video denemesi; ilk/son kare ve çoklu referans tekniklerini öğrenmek.
- **İşe yaramaz / sınırlar:** Çıktısı ABD/AB/BK/Güney Kore'de izlenecek içerik (YouTube, TikTok, Instagram gibi küresel platformlar) için lisans çıktının gösterimini de yasaklıyor. Dağıtılan bir ürüne gömmek ek yükümlülük getirir (V.2, V.5, IV.2). Türkçe diyalog listede yok.

## Alternatifler

- Wan 2.1 / 2.2 — Apache-2.0, bölge kısıtı yok (bu kayıtta ayrıca doğrulanmadı); sesli değil.
- LTX-2.x, HunyuanVideo 1.5 — kendi lisanslarıyla; stable-diffusion.cpp destekliyor.

## Projelerle ilgisi

Yerel video üretimi düşünen projelerde lisansın çıktıları da kapsadığına dikkat: küresel yayına giden içerikte varsayılan model olarak uygun değil; yöntemler (ilk/son kare, çoklu referans, önce düşük sonra yüksek çözünürlük, istem ön işleme) öğrenilebilir.

## Keşif kaynağı

X gönderisi (@golcu_mert), 24.11.2026 ve Instagram gönderisi (@githubsignals, FreeVideo), 29.10.2026; 25.11.2026'da okundu.

## Kaynaklar

- [MiniMax H3 LICENSE](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/LICENSE) [RESMÎ]
- [Lisans Q&A](https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/docs/QA-about-License.md) [RESMÎ]
- [platform.minimax.io/h3-license](https://platform.minimax.io/h3-license) [RESMÎ]
- [OpenVDN/vdn-minimax-h3-edge LICENSE](https://huggingface.co/OpenVDN/vdn-minimax-h3-edge/blob/main/LICENSE) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
