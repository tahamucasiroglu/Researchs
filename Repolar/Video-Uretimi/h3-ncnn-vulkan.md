# h3-ncnn-vulkan (nihui/h3-ncnn-vulkan)

> Yazılma tarihi: 30 Kasım 2026 · Son doğrulama: 30 Kasım 2026 · Durum: aktif, çok yeni (ilk sürüm 20261127)

| Künye | |
|---|---|
| Bağlantı | [github.com/nihui/h3-ncnn-vulkan](https://github.com/nihui/h3-ncnn-vulkan) |
| Kategori | Video üretimi (MiniMax H3'ün Python'suz, Vulkan'lı çıkarım motoru) |
| Lisans | Kod Apache-2.0; ağırlıklar [MiniMax H3](minimax-h3.md) Community License (bölge kısıtlı, çıktılar dahil) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Vulkan'lı herhangi bir GPU (NVIDIA / AMD / Intel / Apple); Windows, Linux, macOS hazır paket. Disk ≈128 GB (T2VA) – ≈206 GB (hepsi) + on GiB'larca geçici alan |
| Popülerlik | 254 yıldız, 39 çatal, 6 açık sorun (30.11.2026); depo 19.11.2026'da açıldı |

## Ne yapar

MiniMax H3 sesli video modelini tek bir yürütülebilir dosyayla çalıştırır: metinden sesli video (`t2va`), ilk/son kareden (`fl2va`, ara ana karelerle çok parçalı), çok kipli referanstan (`ref2va`: 9 görsel, 3 video, 3 ses). Örnek: `h3-ncnn-vulkan -p "istem" -s 640,352 -f 124 -o output.webm` → 124 karelik (≈5 sn) VP9 + Opus stereo ses. CUDA, PyTorch, Python, FFmpeg gerekmez. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

33B'lik modeli niceleme yapmadan (metin kodlayıcı ve DiT BF16) küçük kartlarda çalıştırmak: ağırlıkları RAM'den ve diskten akıtır (weight streaming), video VAE'yi karolar, RAM / VRAM bütçesi verilebilir, `--estimate-memory` çalıştırmadan tepe tahmini yapar.

## Nasıl çalışır

- ncnn (Tencent'in mobil/masaüstü çıkarım kütüphanesi; yazarı da nihui) + Vulkan hesap gölgelendiricileri.
- Ağırlıklar HF `nihui-szyl/h3-ncnn`'de ncnn biçimine çevrilmiş olarak; varsayılan 50 noktalı zamanlayıcının modülasyon bankaları BF16 olarak hazır, başka takvimler `--bake-modulations` ile.
- LoRA (Orbit, Character Swap, Pika Flex Turbo, pi-H3 2/4 adım…), `--rough-mode 0–3` K/V yeniden kullanımı (hız karşılığı hareket ve ses değişebilir).
- Hız (README, yalnız DiT, adım başına, 832×480 / 124 kare, 14 GiB RAM bütçesi): RTX 3060'ta 138,93 sn (stable-diffusion.cpp Vulkan 375,59 sn), RX 9060 XT'de 59,98 sn. [RESMÎ]

## Kurulum / kullanım

GitHub Releases'tan işletim sistemine uygun zip; model dosyaları `hf` CLI ile `models/h3` altına (README'deki `--include` süzgeçleriyle). Kaynaktan derleme CMake + Ninja + Vulkan başlıkları (Windows'ta MSYS2 UCRT64). Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Python'suz, NVIDIA'sız H3 denemesi; programdan süreç olarak çağrılabilen bir motor; bellek bütçesi ve tahmin bayrakları.
- **İşe yaramaz / sınırlar:**
  - "4 GB RAM + 6 GB VRAM" iddiası README'nin **planlama bütçesinden** geliyor; bakımcı da düşük rakamların akıtmayla elde edildiğini söylüyor. Windows'ta 8 GB kartla 5 deneme metin kodlayıcı yüklenirken çöktü, süreç ≈20 GB RAM'e çıktı (sorun #11, açık). 6 GB'ta başarılı bağımsız rapor yok. [RESMÎ + 3. TARAF]
  - Çok yavaş: RTX 3060'ta 49 adımda yalnız DiT ≈1 sa 53 dk (tablodan hesap) [TAHMİN].
  - Model lisansı çıktının ABD/AB/BK/Güney Kore'de gösterimini yasaklıyor; küresel platform içeriği için uygun değil.
  - Görsel üretmiyor (MiniMax-H3-Image desteklenmiyor); yalnız ses / müzik çıkışı yok.

## Alternatifler

- [VideoTurko](videoturko.md) — yamalı stable-diffusion.cpp, 4 GB, Windows betikleri.
- [FreeVideo](freevideo.md) — ComfyUI, 8 GB+, VDN-H3 damıtılmış model.
- [H3-Tiny](minimax-h3-tiny.md) — budanmış 17B / 14B.

## Projelerle ilgisi

Ayrıntılı iddia doğrulaması ve bir masaüstü video programına ekleme tasarımı: [MiniMax H3 yerelde — iddia doğrulaması](../../Programlama/Yapay-Zeka/minimax-h3-yerel/).

## Keşif kaynağı

X gönderisi (@HeLi8866), 29.11.2026; 30.11.2026'da okundu. Gönderi disk (≈128 GB) ve "düşük VRAM hızlı demek değil" uyarısını kendisi yapıyor; Türkçe çevirisinde bu uyarılar yok.

## Kaynaklar

- [README](https://raw.githubusercontent.com/nihui/h3-ncnn-vulkan/master/README.md) [RESMÎ]
- [Sürümler](https://github.com/nihui/h3-ncnn-vulkan/releases) — 20261127 [RESMÎ]
- [Sorun #9](https://github.com/nihui/h3-ncnn-vulkan/issues/9), [#10](https://github.com/nihui/h3-ncnn-vulkan/issues/10), [#11](https://github.com/nihui/h3-ncnn-vulkan/issues/11) [3. TARAF]
- [HF nihui-szyl/h3-ncnn](https://huggingface.co/nihui-szyl/h3-ncnn) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
