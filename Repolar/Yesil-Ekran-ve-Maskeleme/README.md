# Yeşil Ekran ve Maskeleme

Videoda kişiyi ya da nesneyi arka plandan ayırıp başka bir videoya bindirmek için araçlar: yeşil ekranı silen anahtarlama süzgeçleri (chroma key), zemin yeşil değilse maskeyi üreten bölütleme ve matting modelleri, ve hazır yeşil ekran içerik kaynakları. "Editlik" yeşil ekran klipleri iki adımdan oluşur: **üretim** (maske → düz yeşil zemin ya da alfa kanallı dosya) ve **bindirme** (chromakey → renk taşması giderme → overlay).

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [SAM 2 / 2.1](sam2.md) | Tıklamayla nesneyi seçip video boyunca maskeleyen model. | Apache-2.0 | Ücretsiz | 25.11.2026 |
| [BiRefNet](birefnet.md) | İnce kenarlı ön plan ayırma / matting; ONNX dosyaları hazır. | MIT (ağırlıklar da) | Ücretsiz | 25.11.2026 |
| [rembg](rembg.md) | Arka plan silme aracı; ffmpeg kare boru hattı, renk arındırma. Varsayılan modeli ticari değil. | MIT (modeller ayrı) | Ücretsiz | 25.11.2026 |
| [RobustVideoMatting](robustvideomatting.md) | Zamansal bellekli gerçek zamanlı insan matting. | GPL-3.0 | Ücretsiz | 25.11.2026 |
| [MatAnyone / MatAnyone 2](matanyone.md) | İlk kare maskesinden kararlı, hedef seçimli video matı. | S-Lab (ticari değil) | Ücretsiz | 25.11.2026 |
| [ffmpeg anahtarlama süzgeçleri](ffmpeg-anahtarlama.md) | chromakey, colorkey, despill, alphamerge, overlay; yasal varlık kaynakları. | LGPL (`perspective` GPL) | Ücretsiz | 25.11.2026 |
| [Murdoink yeşil ekran dizini](murdoink-green.md) | Film/oyun/maç kesitlerinden ≈2.400 yeşil ekran klibi; kullanım izni yok. | Lisans yok | Ücretsiz / sipariş | 25.11.2026 |
| [CapCut chroma key](capcut-chroma-key.md) | Ticari düzenleyicinin yerleşik yeşil ekran silme özelliği. | Tescilli | Uygulama içi | 25.11.2026 |

## Lisansı temiz bir hat

| Adım | İzinli seçenek | Kaçınılacak |
|---|---|---|
| Maske | SAM 2.1 (Apache-2.0) | — |
| Kenar inceltme | BiRefNet (MIT) | RMBG-2.0 / rembg varsayılanı (ticari değil) |
| Zamansal tutarlılık | Kendi yumuşatman (önceki karelerin maskesiyle harmanlama) | RVM (GPL-3.0), MatAnyone (ticari değil) |
| Çıktı ve bindirme | ffmpeg `chromakey`, `despill`, `alphamerge`, `overlay` (LGPL) | `perspective` (GPL derleme) |
| Varlıklar | Kendi ürettiğin, CC0 / kamu malı, kullanıcının kendi dosyası | Film/dizi/oyun/maç kesitleri; Pexels/Pixabay içeriğini olduğu gibi yeniden dağıtmak |
| Üretken | Wan-Alpha (kod MIT, ağırlık Apache-2.0; ağır, 14B taban) | — |

## İlgili konular

- [Klip Üretimi](../Klip-Uretimi/) — yayından dikey klip; yüz kamerası düzenleri.
- [Video Üretimi](../Video-Uretimi/) — üretken video modelleri.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
