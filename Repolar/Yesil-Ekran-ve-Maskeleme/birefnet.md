# BiRefNet (ZhengPeng7/BiRefNet)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/ZhengPeng7/BiRefNet](https://github.com/ZhengPeng7/BiRefNet) |
| Kategori | Yeşil ekran ve maskeleme (yüksek çözünürlüklü ön plan ayırma / arka plan silme / matting) |
| Lisans | Kod MIT. Ağırlıklar MIT: HF'de BiRefNet, _HR, _HR-matting, _dynamic, _lite-2K, -portrait kartlarının hepsi `license: mit`. **Dikkat:** aynı mimariyle eğitilmiş briaai/RMBG-2.0 ticari değil |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · PyTorch ya da ONNX; GPU önerilir |
| Popülerlik | ≈4,4k yıldız (25.11.2026) |

## Ne yapar

Tek görüntüde ön planı (kişi/nesne) yüksek çözünürlükte, ince kenarlarla ayırır; ikili maske ya da yumuşak alfa (matting) çıkarır. Varyantlar: genel 1024/2048, HR, HR-matting, dynamic, lite-2K (2560×1440), portre. Video için kare kare çalışan bir örnek not defteri var (`tutorials/BiRefNet_inference_video.ipynb`). [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Yeşil ekran olmadan çekilmiş görüntüden kişiyi ya da nesneyi temiz kenarla kesip saydam ya da düz renkli zemine koymak (otomatik rotoskop).

## Nasıl çalışır

PyTorch; omurga Swin Transformer (varsayılan swin_v1_large, hafif swin_v1_tiny). FP16, 1024×1024'te tek RTX 4090'da 17 FPS, 3,45 GB GPU belleği. Bütün ağırlıkların ONNX dosyaları GitHub Release v1'de; ONNX'te SwinL ≈%90, SwinT ≈%75 daha yavaş. Topluluk: TensorRT dönüşümleri, Comfy-Org/BiRefNet, BiRefNet-GGUF (C++), tarayıcıda ONNX Runtime Web, `transformers` `AutoModelForImageSegmentation`. [RESMÎ — README]

## Kurulum / kullanım

Hugging Face'ten `transformers` ile ya da Release v1'deki ONNX dosyasıyla ONNX Runtime üzerinden (C#, C++, JS dahil Python'suz) çalıştırılabilir. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Tek görsellerde ya da bir video maskesinin kenarını inceltmede; Python'suz uygulamalara ONNX ile gömmek; ticari ürün (MIT kod + MIT ağırlık).
- **İşe yaramaz / sınırlar:** Videoda kare kare çalıştığı için zamansal bellek yok, titreme olabilir; önceki karelerin maskesiyle yumuşatmak ya da [SAM 2](sam2.md) maskesine bağlı kullanmak gerekir. RMBG-2.0 ağırlıkları ticari kullanılamaz.

## Alternatifler

- [rembg](rembg.md) — birçok modeli (BiRefNet dahil) saran araç.
- [RobustVideoMatting](robustvideomatting.md) — zamansal bellekli, GPL-3.0.

## Projelerle ilgisi

Arka plan silme ve yeşil ekran / alfa katman üretiminde kenar kalitesi için lisansı temiz model; ONNX ile .NET gibi Python dışı yığınlara da girer.

## Keşif kaynağı

X gönderisi (@MurdoinkGS, yeşil ekran klipleri), 19.11.2026 — üretim hattı araştırmasında; 25.11.2026.

## Kaynaklar

- [BiRefNet GitHub README](https://github.com/ZhengPeng7/BiRefNet) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/ZhengPeng7/BiRefNet/main/LICENSE) [RESMÎ]
- [ZhengPeng7/BiRefNet (HF API)](https://huggingface.co/api/models/ZhengPeng7/BiRefNet), [briaai/RMBG-2.0 (HF API)](https://huggingface.co/api/models/briaai/RMBG-2.0) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
