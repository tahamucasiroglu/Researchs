# freeimage-local (mgolcu00/freeimage-local) ve freeimage.dev

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif, küçük

| Künye | |
|---|---|
| Bağlantı | [github.com/mgolcu00/freeimage-local](https://github.com/mgolcu00/freeimage-local) · site [freeimage.dev](https://freeimage.dev/video) |
| Kategori | Yerel model çalıştırma (Z-Image Turbo'yu 6 GB kartta hızlandıran stable-diffusion.cpp paketi) |
| Lisans | Betikler ve arayüz MIT. Modeller: Z-Image Turbo Apache-2.0; Comfy-Org int8 türevi HF etiketi apache-2.0; Qwen3-4B GGUF Apache-2.0 (README beyanı); motor MIT. freeimage.dev sitesinin ayrı kullanım şartı bulunamadı |
| Ücret | Ücretsiz (site de ücretsiz, bağışla) |
| Yerel mi | Yerel · test edilen tek donanım RTX 3060 Laptop 6 GB, Linux, CUDA 12.4; ≈11 GB disk, 16 GB RAM |
| Popülerlik | 94 yıldız, 9 çatal (25.11.2026) |

## Ne yapar

Z-Image Turbo metinden görsel modelini 6 GB'lık dizüstü kartta hızlı çalıştırır: `install.sh` sabitlenmiş bir stable-diffusion.cpp sürümünü derler ve ≈10,8 GB model indirir; `./fi "istem"` tek görsel, `./fi serve` modeli sıcak tutan web arayüzü (localhost:7861), `./fi bench` ve `doctor` ölçüm/denetim. Depo yalnız görsel üretir. [RESMÎ — README]

freeimage.dev aynı kişinin evdeki laptopunda çalışan ücretsiz hizmet: üyeliksiz, filigransız görsel ve 5 sn sesli video; işler sırayla, 5 sn video ≈3 dk. Sitenin SSS'sine göre video modeli MiniMax H3'ün damıtılmış sürümü, yani site videoları [MiniMax H3](../Video-Uretimi/minimax-h3.md) lisansına tabi; sayfada bu kısıt yazmıyor. [RESMÎ — site, 25.11.2026]

## Ne çözer (ne için yazıldı)

Küçük VRAM'de Z-Image Turbo yavaşlığı. Yazarın ölçümü (RTX 3060 6 GB, 1024², 8 adım; bağımsız doğrulanmadı): GGUF Q8 25,5 sn → int8 15,8 sn → int8 + SageAttention 15,4 sn; ComfyUI 24–27 sn'ye karşı ≈%40 hızlı; 10 istemde görsel model puanı ikisinde de 73/100. Sıcak modelle 1024², 6 adım ortalama 12,6 sn. [RESMÎ — README]

## Nasıl çalışır

`sd-server` + int8 safetensors ağırlık + `--sage-attn` (yalnız CUDA) + `--offload-to-cpu` (12 GB altı NVIDIA'da otomatik; int8 model 6,2 GB ve metin kodlayıcı 4,3 GB RAM'de durup VRAM'e akıtılır) + flash attention. [RESMÎ — README]

**İşe yaramayanlar** (README'de ölçülmüş): easycache / dbcache / cache-dit etkisiz; metin kodlayıcıyı CPU'da çalıştırmak 0,85 → 3,4 sn; `--disable-prefetch` ≈%20 yavaş; flash-attn kapalı 2× yavaş; Q5 daha yavaş; dizüstünde ısınma (87–89 °C kısma) bayraklardan daha etkili.

## Kurulum / kullanım

```bash
./install.sh          # motoru derler, modelleri indirir
./fi "a red fox in snow"
./fi serve            # http://localhost:7861
./fi bench
```

Windows yalnız WSL2'de "çalışmalı", Apple Silicon "çalışmalı" (ölçülmemiş). Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** 6–8 GB NVIDIA kartta lisansı ticari kullanıma açık hızlı yerel görsel üretimi; stable-diffusion.cpp için hazır, ölçülmüş bayrak seti.
- **İşe yaramaz / sınırlar:** Bash betikleri, yerel Windows desteği yok; tek donanımda test edilmiş; freeimage.dev tek kişilik hizmet (SLA yok) ve videoları bölge kısıtlı model lisansına tabi.

## Alternatifler

- [stable-diffusion.cpp](stable-diffusion-cpp.md) — doğrudan motorun kendisi.
- ComfyUI + Z-Image Turbo — yazarın ölçümünde %8–30 yavaş.

## Projelerle ilgisi

Yerel görsel üretimi olan araçlar için Z-Image Turbo profili ve ölçülmüş bayrak seti (int8, offload + ön getirme, sage-attn, sıcak sunucu).

## Keşif kaynağı

X gönderisi (@golcu_mert, "6 GB 3060'ta sesli, sınırsız video"), 24.11.2026; 25.11.2026'da okundu.

## Kaynaklar

- [freeimage-local GitHub README](https://github.com/mgolcu00/freeimage-local) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/mgolcu00/freeimage-local/main/LICENSE) [RESMÎ]
- [Tongyi-MAI/Z-Image-Turbo (HF API)](https://huggingface.co/api/models/Tongyi-MAI/Z-Image-Turbo), [Comfy-Org/Z-Image-Turbo (HF API)](https://huggingface.co/api/models/Comfy-Org/Z-Image-Turbo) [RESMÎ]
- [freeimage.dev/video](https://freeimage.dev/video) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
