# stable-diffusion.cpp (leejet/stable-diffusion.cpp)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/leejet/stable-diffusion.cpp](https://github.com/leejet/stable-diffusion.cpp) |
| Kategori | Yerel model çalıştırma (görsel + video difüzyon çıkarımı, saf C/C++, ggml) |
| Lisans | Motor MIT. Çalıştırdığı her model kendi lisansına tabi (ör. Z-Image Turbo Apache-2.0; MiniMax H3 bölge kısıtlı) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · CPU ve GPU arka uçları; düşük VRAM bayrakları |
| Popülerlik | ≈8,1k yıldız, 991 çatal (25.11.2026) |

## Ne yapar

Difüzyon modellerini Python / PyTorch olmadan tek bir ikiliyle çalıştırır. README'deki model listesi (25.11.2026): SD / SDXL / SD3.5, FLUX.2 klein, FLUX.3 Image Klein, Qwen Image / 2.1, Z-Image (+ ControlNet, L2P), MiniMax-H3-Image, Krea2, Ideogram4, MOSS-Image, PiD, Lens; Qwen Image Edit serisi; video: MiniMax-H3, LTX-2.3 / 2.5, HunyuanVideo 1.5, LingBot-Video; video büyütme RelayVSR ve SeedVR2. Gömülü web arayüzü 2026/04'te eklendi. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Tüketici donanımında, düşük VRAM'de (ağırlıkları CPU'ya alıp akıtma, VAE karolama, flash attention, nicemleme) kurulum zahmeti olmadan görsel ve video üretimi.

## Nasıl çalışır

C/C++ + ggml. İki program: `sd-cli` (tek iş) ve `sd-server` (gömülü web arayüzü; model bellekte sıcak kalır, art arda üretimde yükleme süresi gider). Sık kullanılan bellek bayrakları `--offload-to-cpu`, `--diffusion-fa`, `--vae-tiling`, `--sage-attn` (yalnız CUDA). Son sürüm etiketi `master-1127-79dc7ca`; sürüm etiketleri commit numarasıyla ilerler. [RESMÎ — README, releases]

## Kurulum / kullanım

GitHub Releases'tan işletim sistemi ve arka uca uygun hazır ikili indirilir ya da kaynaktan derlenir; model dosyaları (diffusion, metin kodlayıcı, VAE) ayrı indirilir. Model başına bayraklar `docs/` altındaki belgelerde.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Python'suz, gömülebilir bir görsel/video üretim motoru; 6–8 GB kartta görsel üretimi; yeni modellerin hızlı desteklenmesi (bazıları çıktığı gün).
- **İşe yaramaz / sınırlar:** Her yeni model kendi lisansıyla gelir, ayrı denetlenmeli; bazı modellerde (büyük video VAE'leri) düşük VRAM'de bellek taşması görülebilir; ComfyUI'deki düğüm ekosistemi yok.

## Alternatifler

- ComfyUI — Python, en geniş düğüm ekosistemi (GPL-3.0).
- [freeimage-local](freeimage-local.md) — bu motorun Z-Image Turbo için ayarlanmış paketi.
- [VideoTurko](../Video-Uretimi/videoturko.md) — bu motor üzerine düşük VRAM video yamaları.

## Projelerle ilgisi

Masaüstü uygulamasına ayrı süreç olarak eklenen yerel görsel/video motoru; MIT olduğu için ticari ürünle de dağıtılabilir, model lisansları ayrıca denetlenir.

## Keşif kaynağı

X gönderisi (@golcu_mert), 24.11.2026 — freeimage.dev'in motoru olarak geçiyor.

## Kaynaklar

- [stable-diffusion.cpp GitHub README](https://github.com/leejet/stable-diffusion.cpp) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/leejet/stable-diffusion.cpp/master/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/leejet/stable-diffusion.cpp/commits.atom) — son commit 24.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
