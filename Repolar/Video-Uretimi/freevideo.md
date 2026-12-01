# FreeVideo (FlashML-org/FreeVideo)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif (v0.5.0, 10.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/FlashML-org/FreeVideo](https://github.com/FlashML-org/FreeVideo) |
| Kategori | Video üretimi (yerel çıkarım motoru, ComfyUI eklentisi + başlatıcılar) |
| Lisans | Kendi dosyaları Apache-2.0; ama ComfyUI ve H3 metin kodlayıcı kodu **GPL-3.0**; ağırlıklar (VDN-H3, H3) [MiniMax H3](minimax-h3.md) bölge kısıtlı lisansında; pakette ticari-dışı bileşenler var (aşağıda) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · ≥8 GB VRAM + 16 GB RAM, NVIDIA RTX 30 ve sonrası (compute 8.0+); Apple Silicon önizleme |
| Popülerlik | ≈4,9k yıldız, 685 çatal (25.11.2026) |

## Ne yapar

MiniMax H3 sesli video modelini tüketici kartında çalıştırır. Windows `.exe` (imzalı), macOS `.dmg`, Linux AppImage başlatıcıları ve çevrimdışı kurulum paketleri var. Sürümlerle gelenler: dört kalite kademesi (Light → Max), videoya iş akışını gömme (ComfyUI'ye bırakınca istem / tohum / ayar geri gelir), RTX 30 için int8 (~2,3× hız), önce yarım çözünürlük önizleme, ajanlarla (Claude Code / Codex) üretim, bir dakikayı aşan video ve zaman çizelgesi, H3 Image ile 16 MP'ye kadar görsel. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Sunucu sınıfı GPU isteyen 33B parametreli sesli video modelini 8 GB oyuncu kartında çalıştırmak ve ComfyUI kurulum zahmetini tek tık başlatıcıyla kaldırmak.

## Nasıl çalışır

OpenVDN'in 8 adımlı VDN-H3 modeli (Video DeltaNet; arXiv 2609.20744) üzerine ComfyUI düğümü. Ampere ve sonrası GeForce'ta int8, yeni iş istasyonu kartlarında FP8; dikkat çekirdeklerini otomatik yoklar. Düşük bellek için ağırlık akıtma, eşzamansız ön getirme, parçalı hesap ve VRAM / RAM / disk arasında yerleşim planlayıcısı (`docs/execution-planning.md`). [RESMÎ — README]

## Lisans ayrıntısı (THIRD_PARTY_NOTICES)

| Bileşen | Lisans |
|---|---|
| FreeVideo kendi kodu | Apache-2.0 |
| ComfyUI, H3 metin kodlayıcı kodu | GPL-3.0 |
| Qt / PySide6 | LGPL-3.0 |
| Bandit Plus ağırlıkları | CC BY-NC 4.0 (ticari değil) |
| Qwen-Image-2.1 Turbo | Qwen Research License (araştırma) |
| SenseVoiceSmall | FunASR Model License |
| ACE-Step 1.5 (müzik), RIFE 4.25 (ara kare), Silero VAD | MIT |
| Real-ESRGAN realesr-general-x4v3 | BSD-3 |
| CosyVoice3-0.5B, sherpa-onnx | Apache-2.0 |

Bileşen lisansları dosyadaki beyandır, tek tek doğrulanmadı. ComfyUI modüllerini çağıran kod GPL bağımlılığı taşır; ticari-dışı bileşenler ticari üründe kullanılamaz.

## Kurulum / kullanım

GitHub Releases'tan işletim sistemine uygun başlatıcı indirilir. (Bu kayıt için çalıştırılmadı.)

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** 8 GB+ RTX kartla kişisel yerel sesli video; bellek yerleşim planlama ve int8/FP8 seçimi gibi tekniklerin örneği; THIRD_PARTY_NOTICES, izinli bileşen listesi olarak.
- **İşe yaramaz / sınırlar:** Model lisansı bölge kısıtlı (çıktılar dahil); 6 GB ve altı kartlar; kullanıcı yorumlarında RTX 3070'te çalıştı / 3080 Ti'de çalışmadı gibi karışık deneyimler (doğrulanmadı).

## Alternatifler

- [VideoTurko](videoturko.md) — aynı model, 4 GB'tan, Windows betikleri (MIT).
- ComfyUI + Wan 2.x iş akışları — bölge kısıtı olmayan modellerle.

## Projelerle ilgisi

Yerel model çalıştıran araçlar için "donanıma göre biçim ve çekirdek seçimi", "bellek yerleşim planlayıcısı", "önce düşük çözünürlük önizleme" ve "çıktıya ayarları gömme" fikirleri.

## Keşif kaynağı

Instagram gönderisi (@githubsignals), 29.10.2026; 25.11.2026'da okundu.

Yeniden karşılaşma: Instagram gönderisi (@githubprojects, "8 GB VRAM'li ev kartında MiniMax H3"), 1.12.2026'da okundu. O tarihteki GitHub değerleri: ≈5,6k yıldız, son sürüm v0.6.19 (30.11.2026); README'ye göre v0.4.0'dan beri kodlama ajanlarıyla (Claude Code, Codex) üretim, 1 dakikayı aşan video ve zaman çizelgesi düzenleme, v0.5.0'da H3 Image (16 MP'ye kadar görsel) eklenmiş; toplam indirme ≈82 GB [RESMÎ — README, 1.12.2026]. Bu kaydın geri kalanı 25.11.2026 durumunu anlatır.

## Kaynaklar

- [FreeVideo GitHub README](https://github.com/FlashML-org/FreeVideo) [RESMÎ]
- [LICENSE](https://github.com/FlashML-org/FreeVideo/blob/main/LICENSE), [NOTICE](https://github.com/FlashML-org/FreeVideo/blob/main/NOTICE), [THIRD_PARTY_NOTICES.md](https://github.com/FlashML-org/FreeVideo/blob/main/THIRD_PARTY_NOTICES.md) [RESMÎ]
- [FreeToken](../Yerel-Model-Calistirma/freetoken.md) — aynı kuruluşun dil modeli sunucusu.

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
