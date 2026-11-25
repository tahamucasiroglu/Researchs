# VideoTurko (alexturkey/VideoTurko)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif, yeni (motor v0.1.0, 19.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/alexturkey/VideoTurko](https://github.com/alexturkey/VideoTurko) |
| Kategori | Video üretimi (düşük VRAM'de yerel sesli video: stable-diffusion.cpp yamaları + kurulum betikleri) |
| Lisans | Kod MIT (model ağırlığı içermez). Kullandığı model [MiniMax H3](minimax-h3.md) bölge kısıtlı topluluk lisansında |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · NVIDIA (GTX 10xx'ten RTX 50'ye), AMD (Vulkan); ≈29,3 GiB model, RAM tepe ≈11 GB; Windows (Linux deneysel) |
| Popülerlik | 145 yıldız, 37 çatal (25.11.2026) |

## Ne yapar

MiniMax H3 ile metinden **sesli** video üretimini 4 GB'lık GTX 1050 Ti'de tek geçişte 209 kareye (8,7 sn) kadar çıkarır; görselden videoya 192 kare, ilk-son kare modunda 8 GB altı kartlarda 175 kare. Windows için tek komutla kurulum ve üretim betikleri sunar. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Büyük video modelinin eski, düşük VRAM'li kartlarda çalışmaması. Yöntem: VAE ayrı süreçte ve hiç karolanmadan çözülür. Yazarın ölçümü: 209 kare 57 dk, tepe 3777/4096 MiB (bağımsız doğrulanmadı; yalnız GTX 1050 Ti'de doğrulanmış). [RESMÎ — README, yazar ölçümü]

## Nasıl çalışır

- Motor: [stable-diffusion.cpp](../Yerel-Model-Calistirma/stable-diffusion-cpp.md), sabit bir commit'e karşı bellek yamaları.
- Kart sınıfına göre motor seçimi: Pascal (GTX 10xx) yamalı sm_61 motoru; RTX 20 / GTX 16 ve RTX 30 stok CUDA; RTX 40 sürüm motoru + f32; RTX 50 stok CUDA (denenmemiş); AMD stok Vulkan; Intel otomatik yok.
- Hesaplama yeteneği 7.0+ kartlarda `GGML_CUDA_CUBLAS_COMPUTE_TYPE=f32` otomatik (siyah video hatasının düzeltmesi).
- Kurulum (`kur.cmd` / `kur.ps1`): GPU, sürücü, RAM, disk denetimi; sha256 sabitli indirme; **lisans özetini gösterip onay ister, onaysız model inmez** (çıkış kodu 2). Çıkış kodları 0 hazır / 1 hata / 2 girdi / 3 donanım / 4 durduruldu; sabit hata kodları (`[VT-E-DLL]` gibi); `-Kuru` ile kuru çalışma; `uret.ps1` kalite kapısı; var olan model sha256 eşleşirse sabit bağlantıyla yeniden kullanılır. [RESMÎ — README]

## Kurulum / kullanım

README'deki adımlar: `kur.cmd` (ya da `kur.ps1`) kurulumu yapar ve lisans onayı ister; üretim `uret.ps1` ile (`-InitImg`, `-EndImg` gibi parametreler README'de). Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Eski kartta yerel video denemesi; iyi tasarlanmış bir model kurulum betiği örneği (lisans kapısı, sha256, çıkış kodları, kuru çalışma).
- **İşe yaramaz / sınırlar:** Model lisansı çıktının ABD/AB/BK/Güney Kore'de gösterimini yasaklıyor; README'ye göre temiz klasörde uçtan uca kurulum henüz doğrulanmamış; çok yavaş (dakikalar–saat).

## Alternatifler

- [FreeVideo](freevideo.md) — aynı model, 8 GB+, ComfyUI eklentisi.
- [freeimage-local](../Yerel-Model-Calistirma/freeimage-local.md) — aynı X gönderisinden, yerel görsel (Z-Image Turbo).

## Projelerle ilgisi

Model indiren masaüstü araçları için kurulum kalıpları (onaysız indirmeme, sha256, sabit hata ve çıkış kodları) ve büyük VAE'yi ayrı süreçte çözme fikri; kod MIT.

## Keşif kaynağı

X gönderisi (@golcu_mert, 24.11.2026) — yazarın alt yanıtında "iş VideoTurko ile başladı" deniyor (yanıt bu kayıt için ayrıca açılmadı).

## Kaynaklar

- [VideoTurko GitHub README](https://github.com/alexturkey/VideoTurko) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/alexturkey/VideoTurko/main/LICENSE), [docs/LISANS_UYARISI.md](https://raw.githubusercontent.com/alexturkey/VideoTurko/main/docs/LISANS_UYARISI.md) [RESMÎ]
- [MiniMax H3 LICENSE](https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/alexturkey/VideoTurko/commits.atom) — son commit 24.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
