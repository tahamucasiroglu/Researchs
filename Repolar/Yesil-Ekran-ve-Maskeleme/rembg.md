# rembg (danielgatis/rembg)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/danielgatis/rembg](https://github.com/danielgatis/rembg) |
| Kategori | Yeşil ekran ve maskeleme (arka plan silme aracı: CLI, Python kütüphanesi, HTTP sunucu, Docker) |
| Lisans | Kod MIT. **Varsayılan model `bria-rmbg` (RMBG-2.0) ticari kullanım için ücretli anlaşma ister**; diğer modeller kendi lisanslarında (aşağıda) |
| Ücret | Ücretsiz (iki bulut arka ucu ücretli) |
| Yerel mi | Yerel (onnxruntime); isteğe bağlı bulut arka uçları |
| Popülerlik | ≈25,7k yıldız, 567 commit (25.11.2026) |

## Ne yapar

Görselden arka planı siler; model `-m` ile seçilir. Kenar seçenekleri birbirinin alternatifi: naive (varsayılan), `-dc` (renk arındırma, zeminden gelen renk halesini giderir), `-a` (alfa matting), `-vm` (ViTMatte). `rembg b <genişlik> <yükseklik>` stdin'den ham RGB24 kare alır; böylece ffmpeg'den video kareleri borulanabilir. [RESMÎ — README]

```bash
ffmpeg -i input.mp4 -ss 10 -an -f rawvideo -pix_fmt rgb24 pipe:1 | rembg b 1280 720 -o folder/output-%03u.png
```

## Ne çözer (ne için yazıldı)

Eğitim gerektirmeden tek komutla görselden ya da kare dizisinden özneyi ayırmak.

## Nasıl çalışır

Python ≥3.11, <3.14; onnxruntime. Modeller ilk kullanımda `REMBG_HOME`'a (varsayılan `~/.rembg/models`) iner. Video için zaman tutarlılığı yok, kareler tek tek işlenir (titreme beklenir — yöntemden çıkarım [TAHMİN]). [RESMÎ — README]

## Model lisansları

README "model ağırlıklarının kendi lisansları var, rembg'nin MIT lisansından bağımsız" diyor. [RESMÎ]

| Model | Lisans |
|---|---|
| `bria-rmbg` (varsayılan) | RMBG-2.0 — ticari kullanım ücretli anlaşma; HF'de `other` |
| `u2net`, `u2netp`, `u2net_human_seg`, `silueta` | Apache-2.0 (U-2-Net) |
| `isnet-general-use` | Kod Apache-2.0 (DIS); eğitim verisi DIS5K koşulu denetlenmedi |
| `isnet-anime` | Apache-2.0 |
| `sam` | Apache-2.0 (segment-anything) |
| `birefnet-*` | MIT ([BiRefNet](birefnet.md)) |
| `u2net_cloth_seg` | MIT |

Bulut arka uçları `withoutbg` ve `atlascloud` görüntüyü dış sunucuya gönderir ve ücretlidir.

## Kurulum / kullanım

`pip install` ile kurulur (README'de CPU / GPU seçenekleri); ticari işte modeli açıkça seçin, ör. `rembg i -m birefnet-general girdi.png cikti.png`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Hızlı arka plan silme; ffmpeg ile kare boru hattı; renk arındırma (`-dc`) mantığını öğrenmek.
- **İşe yaramaz / sınırlar:** Varsayılan model ticari işte tuzak; videoda zamansal tutarlılık yok; Python bağımlı.

## Alternatifler

- [BiRefNet](birefnet.md) doğrudan (ONNX ile Python'suz).
- [SAM 2](sam2.md) — videoda takipli maske.

## Projelerle ilgisi

Arka plan silen araçlarda "kod lisansı ≠ model lisansı" tuzağının en bilinen örneği; ffmpeg rawvideo boru hattı ve renk arındırma yöntemi.

## Keşif kaynağı

X gönderisi (@MurdoinkGS, yeşil ekran klipleri), 19.11.2026 — üretim hattı araştırmasında; 25.11.2026.

## Kaynaklar

- [rembg GitHub README](https://github.com/danielgatis/rembg) [RESMÎ]
- [LICENSE.txt](https://raw.githubusercontent.com/danielgatis/rembg/main/LICENSE.txt) [RESMÎ]
- [U-2-Net LICENSE](https://raw.githubusercontent.com/xuebinqin/U-2-Net/master/LICENSE), [DIS LICENSE](https://raw.githubusercontent.com/xuebinqin/DIS/main/LICENSE.md), [anime-segmentation LICENSE](https://raw.githubusercontent.com/SkyTNT/anime-segmentation/main/LICENSE), [cloth-segmentation LICENSE](https://raw.githubusercontent.com/levindabhi/cloth-segmentation/main/LICENSE) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
