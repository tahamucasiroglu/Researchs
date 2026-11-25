# FreeToken (FlashML-org/FreeToken)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif (kayan "nightly" sürüm)

| Künye | |
|---|---|
| Bağlantı | [github.com/FlashML-org/FreeToken](https://github.com/FlashML-org/FreeToken) |
| Kategori | Yerel model çalıştırma (büyük MoE dil modelleri için yerel sunucu) |
| Lisans | Apache-2.0 (NOTICE dosyası yok). Çalıştırılan modeller kendi lisanslarına tabi; flashml.ai masaüstü uygulamasının lisansı doğrulanmadı |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · CLI: Linux x86_64, NVIDIA RTX 30+, sürücü r580+ (CUDA 13), Python ≥3.10; Windows / Linux için ayrı masaüstü uygulaması |
| Popülerlik | ≈17,8k yıldız, ≈1,8k çatal (25.11.2026) |

## Ne yapar

"Edge-native" MoE sunucu motoru: README'ye göre "290B+ frontier MoE models locally on your gaming PC". Desteklenen aileler (docs/models.md): DeepSeek-V4 / V4.1, GLM-4.5 → 5.3-Flash, Qwen3 / 3.5 / 3.6 (+ VL), Gemma-4, MiniMax-M2 / M3. Biçimler MXFP4, NVFP4, FP8, BF16, GGUF. OpenAI `/v1/*`, Anthropic `/v1/messages` ve Responses uyumlu API (varsayılan kapı 1919), görsel girdi. Codex, Claude Code, OpenCode gibi ajanlarla çalışır. [RESMÎ — README, docs]

## Ne çözer (ne için yazıldı)

VRAM'e sığmayan büyük MoE modellerini tüketici donanımında etkileşimli hızda sunmak; ajan bağlamı düzenlendiğinde (araç çağrısı, düşünme blokları) önbelleği baştan hesaplamamak.

## Nasıl çalışır

Bant genişliğine uyumlu CPU–GPU birlikte yürütme, katman bazında çift tamponlu ön doldurma, küresel LRU uzman önbelleği, kendi ağırlık biçimi (FTW); anlamsal çapa noktalarıyla KV ve durum önbelleği; motoru yeniden başlatmadan uzman önbelleği ile KV belleği arasında VRAM paylaştırma. Çekirdekler ilk kullanımda JIT derlenir (nvcc gerekir). mini-sglang'den esinlenmiş; SGLang, vLLM, FlashInfer, llama.cpp vb.'den kod yeniden kullanılmış (README teşekkür bölümü; o lisanslar doğrulanmadı). Makale arXiv 2608.16157. [RESMÎ — README]

## Kurulum / kullanım

`docs/install.md`'deki adımlarla (uv önerilir) kurulur; sunucu `ft serve` ile başlar, istemci `http://127.0.0.1:1919/v1` adresine bağlanır. Windows'ta CLI yok, flashml.ai masaüstü uygulaması kullanılır. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Güçlü bir NVIDIA kartla büyük MoE modelini OpenAI uyumlu yerel uç nokta olarak sunmak; uzun ajan oturumları.
- **İşe yaramaz / sınırlar:** CLI yalnız Linux + CUDA 13; AMD ROCm "WIP"; posttaki "35B 8 GB laptopta, 284B oyun masaüstünde" ve "Berkeley/MIT araştırmacıları" iddiaları doğrulanmadı.

## Alternatifler

- [Edge0](edge0.md), [colibri](colibri.md) — uzmanları diskten akıtan motorlar.
- llama.cpp, Ollama, LM Studio — daha olgun, daha küçük modeller için.

## Projelerle ilgisi

"OpenAI uyumlu yerel sunucu" kabul eden her uygulamaya kod değişikliği olmadan bağlanabilir; önek/KV önbelleğini anlamsal çapalarla koruma fikri uzun metin üzerinde art arda istem çalıştıran işlerde öğrenilebilir.

## Keşif kaynağı

Instagram karusel gönderisi (@simplifyinai), 05.11.2026; repo bağlantısı gönderide yok, arama ile bulundu. 25.11.2026'da okundu.

## Kaynaklar

- [FreeToken GitHub README](https://github.com/FlashML-org/FreeToken) [RESMÎ]
- [LICENSE](https://github.com/FlashML-org/FreeToken/blob/main/LICENSE) [RESMÎ]
- [FreeVideo](../Video-Uretimi/freevideo.md) — aynı kuruluşun video motoru.

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
