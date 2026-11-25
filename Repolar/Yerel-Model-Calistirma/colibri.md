# colibrì (JustVugg/colibri)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/JustVugg/colibri](https://github.com/JustVugg/colibri) |
| Kategori | Yerel model çalıştırma (MoE dil modeli, uzmanları diskten akıtma, saf C) |
| Lisans | Kod Apache-2.0 (+ NOTICE, THIRD_PARTY_NOTICES.md). Model ağırlıkları kendi lisanslarında; **Qwen-Image-2.1 yalnız ticari olmayan kullanım** |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · en az 8 GB RAM (16 GB+ önerilir), en küçük model için 22 GB disk; GPU zorunlu değil (CUDA / Vulkan / CPU) |
| Popülerlik | ≈53,3k yıldız (25.11.2026) |

## Ne yapar

Dev MoE dil modellerini GPU zorunlu olmadan çalıştıran saf C motoru. README'deki modeller: GLM-5.2, DeepSeek V4 Flash, MiMo-V2.6 Flash, Qwen3.8-Flash-Next, Qwen3.6-35B-A3B ve küçük modeller (Inkling-2-Mini, LFM3-VL-2B vb.); ayrıca Qwen-Image-2.1 ile görsel üretimi. Windows'ta `START-HERE.bat`, Linux / macOS'ta `start-here.sh` donanımı denetleyip model önerir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Dev MoE modellerini RAM'e sığdırmadan çalıştırmak: yönlendirilen uzmanlar diskte durur ve gerektikçe okunur.

## Nasıl çalışır

CUDA derlemesi başarısız olursa kurulum Vulkan'a, sonra CPU'ya düşer. README hızları (farklı makinelerde): Qwen3.6-35B-A3B CPU'da 6,0, tümleşik GPU + Vulkan 9,9, CUDA 30,0 tok/sn; GLM-5.2, 128 GB Ryzen AI Max+ 395'te 1,83 tok/sn; DeepSeek V4 Flash CPU'da ≈1 tok/sn. Küçük modeller çok daha hızlı: Inkling-2-Mini CUDA'da ≈41 tok/sn, LFM3-VL-2B CUDA'da 235 tok/sn. README'de sabit seçeneklere olasılık veren bir "karar" örneği var ("request changes at 81%, entropy 0.56"); ilgili uç noktaların adları doğrulanmadı. Kurulum betikleri Python istiyor. [RESMÎ — README]

Model lisansları (README tablosu): GLM-5.2 MIT (Z.ai), Muse Spark Open Meta lisansı, LFM3-VL-2B LFM Open License, Inkling-2-Mini Apache-2.0, Qwen-Image-2.1 ticari olmayan; Kimi K3, DeepSeek V4, Qwen3.6/3.8 tek tek doğrulanmadı.

## Kurulum / kullanım

Depoyu indirip `START-HERE.bat` (Windows) ya da `start-here.sh` çalıştırılır; betik donanıma göre model önerir ve indirir. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ekran kartı olmayan ya da zayıf makinede büyük modeli (yavaş da olsa) denemek; küçük modelleri CPU'da hızlı çalıştırmak; diskten uzman akıtma tekniğini öğrenmek.
- **İşe yaramaz / sınırlar:** Büyük modeller etkileşimli hızın altında (≈1–2 tok/sn); Qwen-Image-2.1 ticari kullanılamaz; uç nokta ayrıntıları README'de dağınık.

## Alternatifler

- [Edge0](edge0.md) — aynı fikir, eğitilmiş yönlendirme tahmini; modelleri izinli lisansta değil.
- [FreeToken](freetoken.md) — NVIDIA odaklı, daha hızlı.
- llama.cpp — genel amaçlı, en olgun.

## Projelerle ilgisi

Kullanıcının kendi kurduğu yerel model sağlayıcısı olarak bağlanabilir; "sabit seçenekli olasılık sorgusu" (evet/hayır kararına olasılık) sınıflandırma ve puanlama işleri için öğrenilecek bir yöntem.

## Keşif kaynağı

Instagram gönderilerinde adı geçti: @reporadarai (Edge0 gönderisi yorumları, "Colibri kopyası"), 31.10.2026 ve @nexttab hesabının bir başka gönderisi; 25.11.2026'da okundu.

## Kaynaklar

- [colibri GitHub README](https://github.com/JustVugg/colibri) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/JustVugg/colibri/main/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/JustVugg/colibri/commits/main.atom) — son commit 22.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
