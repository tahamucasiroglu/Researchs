# RobustVideoMatting (PeterL1n/RobustVideoMatting)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: bakımı durmuş (son commit 13.03.2023)

| Künye | |
|---|---|
| Bağlantı | [github.com/PeterL1n/RobustVideoMatting](https://github.com/PeterL1n/RobustVideoMatting) |
| Kategori | Yeşil ekran ve maskeleme (insan için gerçek zamanlı video matting) |
| Lisans | **GPL-3.0** (16.09.2021'de GPL-3.0 ile yeniden yayımlandı). Ağırlıkların ayrı lisansı belirtilmemiş, GPL kapsamında sayılmalı |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · PyTorch, TorchScript, ONNX, TensorFlow, TF.js, CoreML |
| Popülerlik | ≈9,6k yıldız (25.11.2026) |

## Ne yapar

Videodaki insanı ek girdi olmadan (yeşil ekran, trimap ya da boş arka plan karesi gerekmeden) gerçek zamanlı alfa matıyla ayırır. GTX 1080 Ti'de 4K 76 FPS, HD 104 FPS. Proje ByteDance'te geliştirilmiş. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Kare kare bölütlemenin titremesini kareler arası bellekle (zamansal tutarlılık) çözmek; webcam / yayın görüntüsünde canlı arka plan kaldırma.

## Nasıl çalışır

Kareleri bağımsız işlemek yerine zamansal belleği olan yinelemeli bir ağ (README); omurga MobileNetV3 (önerilen) ya da ResNet50. ONNX (opset 12) ONNX Runtime CPU/CUDA ile test edilmiş. Düşük çözünürlükte ana ağ + kılavuzlu süzgeçle yüksek çözünürlüğe inceltme (`downsample_ratio`) — makaleden, bu kayıtta doğrulanmadı. [RESMÎ — README]

## Kurulum / kullanım

README'deki çıkarım belgesine göre PyTorch ya da ONNX modeliyle çalıştırılır. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** GPL ile uyumlu açık kaynak projelerde canlı insan matting; zamansal bellek + kılavuzlu inceltme yöntemini öğrenmek.
- **İşe yaramaz / sınırlar:** GPL-3.0: kapalı kaynak ürüne ve MIT projeye kod/ağırlık alınamaz; yalnız insan; 2023'ten beri commit yok.

## Alternatifler

- [MatAnyone](matanyone.md) — hedef seçimli, daha kararlı (ticari değil).
- [SAM 2](sam2.md) + [BiRefNet](birefnet.md) — izinli lisanslarla benzer sonuç.

## Projelerle ilgisi

Yalnız yöntem kaynağı: kareler arası bellek ve düşük çözünürlükte maske + kılavuzlu süzgeçle inceltme fikri izinli bileşenlerle yeniden kurulabilir.

## Keşif kaynağı

X gönderisi (@MurdoinkGS, yeşil ekran klipleri), 19.11.2026 — üretim hattı araştırmasında; 25.11.2026.

## Kaynaklar

- [RobustVideoMatting GitHub README](https://github.com/PeterL1n/RobustVideoMatting) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/PeterL1n/RobustVideoMatting/master/LICENSE) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
