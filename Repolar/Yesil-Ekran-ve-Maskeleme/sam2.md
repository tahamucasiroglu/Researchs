# SAM 2 / SAM 2.1 (facebookresearch/sam2)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: bakımda (ana dalda son commit Aralık 2024)

| Künye | |
|---|---|
| Bağlantı | [github.com/facebookresearch/sam2](https://github.com/facebookresearch/sam2) |
| Kategori | Yeşil ekran ve maskeleme (görüntü ve videoda istemle bölütleme + nesne takibi) |
| Lisans | Apache-2.0 (kod, checkpoint'ler, demo, eğitim kodu); isteğe bağlı CUDA parçası `LICENSE_cctorch` BSD-3-Clause; demo yazı tipleri OFL-1.1 |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Python + PyTorch; GPU önerilir |
| Popülerlik | ≈20,2k yıldız (25.11.2026) |

## Ne yapar

Görselde ve videoda tıklama, kutu ya da maske istemiyle nesneyi bölütler. Videoda bir karede işaretlenen nesnenin maskesi bütün videoya yayılır; birden çok nesne izlenebilir. SAM 2.1 checkpoint'leri 29.09.2024'te çıktı: tiny / small / base_plus / large; tiny için README'de 38,9 M parametre ve 91,2 FPS. 11.12.2024'te çoklu nesne takibini iyileştiren yeni `SAM2VideoPredictor` geldi. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Hareket eden kişiyi ya da nesneyi kare kare elle rotoskoplamak yerine birkaç tıklamayla bütün klipte maske çıkarmak. Yeşil ekran ya da alfa kanallı katman üretiminin en zor adımı budur.

## Nasıl çalışır

Hiera görüntü kodlayıcısı, istem kodlayıcısı ve maske kod çözücüsü; video takibi akışlı bellekle. Ağırlıklar dl.fbaipublicfiles.com ve Hugging Face'te (`facebook/sam2.1-hiera-*`, HF lisans etiketi apache-2.0). [RESMÎ — README]

## Kurulum / kullanım

README'deki kurulumla Python paketi kurulur ve checkpoint indirilir; Hugging Face `transformers` içinden de (`Sam2VideoModel`) kullanılabilir. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kendi videondaki kişiyi/nesneyi seçip klip boyunca maskelemek; ticari ürüne lisans engeli olmadan eklemek (Apache-2.0, NOTICE ve atıf korunur).
- **İşe yaramaz / sınırlar:** Saç ve ince kenarlarda maske kaba kalabilir, bir matting modeliyle (ör. [BiRefNet](birefnet.md)) inceltilmeli; GPU işi; ana kod 2024 sonundan beri durgun.

## Alternatifler

- SAM 3 ([facebookresearch/sam3](https://github.com/facebookresearch/sam3), ≈12,4k yıldız) — metinle maske; "SAM License": ticari kullanımı yasaklamıyor ama özel lisans (sözleşme kopyası verilmeli, türevler aynı sözleşmeyle, askerî/ITAR yasakları), HF'de elle onaylı erişim.
- [MatAnyone](matanyone.md) — ilk kare maskesinden kararlı alfa matı (ticari değil).
- [RobustVideoMatting](robustvideomatting.md) — yalnız insan, GPL-3.0.

## Projelerle ilgisi

Video düzenleyicilerde "kişiyi seç, klip boyunca kes" özelliği ve kullanıcının kendi görüntüsünden yeşil ekran / alfa katman üretimi için lisansı temiz çekirdek.

## Keşif kaynağı

X gönderisi (@MurdoinkGS, yeşil ekran klipleri), 19.11.2026 — "bu klipler nasıl üretilir" sorusunun araştırmasında; 25.11.2026.

## Kaynaklar

- [SAM 2 GitHub README](https://github.com/facebookresearch/sam2) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/facebookresearch/sam2/main/LICENSE), [LICENSE_cctorch](https://raw.githubusercontent.com/facebookresearch/sam2/main/LICENSE_cctorch) [RESMÎ]
- [SAM 3 LICENSE](https://raw.githubusercontent.com/facebookresearch/sam3/main/LICENSE), [facebook/sam3 (HF API)](https://huggingface.co/api/models/facebook/sam3) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
