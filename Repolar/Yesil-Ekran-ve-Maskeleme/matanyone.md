# MatAnyone ve MatAnyone 2 (pq-yang/MatAnyone)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/pq-yang/MatAnyone](https://github.com/pq-yang/MatAnyone) · [MatAnyone2](https://github.com/pq-yang/MatAnyone2) |
| Kategori | Yeşil ekran ve maskeleme (hedef seçimli video matting; CVPR 2025) |
| Lisans | **NTU S-Lab License 1.0 — yalnız ticari olmayan kullanım** (MatAnyone2'de de, `LICENSE.txt`). HF ağırlık kartında lisans alanı yok. Bazı veri seti dosyaları GPL-3.0'lı RVM'den uyarlanmış |
| Ücret | Ücretsiz (ticari olmayan) |
| Yerel mi | Yerel · PyTorch, GPU |
| Popülerlik | MatAnyone ≈1,6k, MatAnyone2 ≈1,0k yıldız (25.11.2026) |

## Ne yapar

Video + ilk karedeki hedefin maskesi verilince o kişiyi video boyunca takip ederek kararlı, ince kenarlı alfa matı çıkarır. Çok hedef desteklenir (her kişi için ayrı maske). Gradio etkileşimli demo ve Python API (`InferenceCore("PeiqingYang/MatAnyone")`) var. İlk kare maskesi SAM 2 gibi etkileşimli bir modelden alınabilir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Kalabalık sahnede "yalnız şu kişiyi kes" sorunu ve uzun videoda matın kayması / titremesi.

## Nasıl çalışır

Cutie üzerine kurulu bellek yayılımı: çekirdek bölgelerde anlamsal kararlılık, sınırlarda ince ayrıntı. Komut: `python inference_matanyone.py -i <video> -m <maske.png>`. [RESMÎ — README]

## Kurulum / kullanım

README'deki ortam kurulumu ve yukarıdaki komut. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Araştırma ve kişisel, ticari olmayan işlerde en kararlı video matlarından biri.
- **İşe yaramaz / sınırlar:** Ticari kullanım izin ister; MIT gibi izinli bir projeye kopyalanamaz.

## Alternatifler

- [SAM 2](sam2.md) (Apache-2.0) + [BiRefNet](birefnet.md) (MIT) — "ilk karede tıkla → bellekle takip → kenarı incelt" akışının izinli eşdeğeri.
- [RobustVideoMatting](robustvideomatting.md) — GPL-3.0.

## Projelerle ilgisi

Yalnız yöntem kaynağı ("ilk kare maskesi + bellekle takip"); ticari üründe izinli bileşenlerle yeniden kurulur.

## Keşif kaynağı

X gönderisi (@MurdoinkGS, yeşil ekran klipleri), 19.11.2026 — üretim hattı araştırmasında; 25.11.2026.

## Kaynaklar

- [MatAnyone GitHub README](https://github.com/pq-yang/MatAnyone) [RESMÎ]
- [MatAnyone LICENSE](https://raw.githubusercontent.com/pq-yang/MatAnyone/main/LICENSE), [MatAnyone2 LICENSE.txt](https://raw.githubusercontent.com/pq-yang/MatAnyone2/main/LICENSE.txt) [RESMÎ]
- [PeiqingYang/MatAnyone (HF API)](https://huggingface.co/api/models/PeiqingYang/MatAnyone) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
