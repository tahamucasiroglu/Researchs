# audio-offset-finder (bbc/audio-offset-finder)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/bbc/audio-offset-finder](https://github.com/bbc/audio-offset-finder) |
| Kategori | Ses hizalama (güven puanlı) |
| Lisans | Apache-2.0 (`setup.cfg:7`; abramhindle çatalı da Apache-2.0) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Python (librosa, scipy) |
| Popülerlik | BBC R&D projesi (24.11.2026) |

## Ne yapar

Kısa bir ses parçasının uzun bir kayıtta nerede geçtiğini ya da iki kaydın kaymasını bulur ve sonuca bir **güven puanı** verir. Örnek: yayının bir dakikalık kesitinin tam kayıtta hangi saniyede başladığını bulmak.

## Ne çözer (ne için yazıldı)

Yayın arşivlerinde aynı içeriğin farklı kopyalarını eşleştirmek (BBC R&D).

## Nasıl çalışır

Sesler 8 kHz'e iner; 26 MFCC katsayısı çıkarılır (pencere adımı 128 örnek ≈16 ms), her katsayı standart puana çevrilir, MFCC dizileri `fftconvolve` ile çapraz korelasyondan geçer (`audio_offset_finder/audio_offset_finder.py:130-204`). Güven = tepenin standart puanı, yani (tepe − ortalama) / standart sapma (`:153-156`). README: puan 10'un üstündeyse büyük olasılıkla doğru, 5'in altındaysa büyük olasılıkla yanlış; puan analiz edilen sürenin uzunluğuna bağlı. MFCC tını farkına (farklı mikrofon, EQ) ham dalga biçiminden daha dayanıklı. [RESMÎ — kod `6b8b12b0`]

## Kurulum / kullanım

```bash
pip install audio-offset-finder
audio-offset-finder --find-offset-of kesit.wav --within tam-kayit.wav
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Güven puanı gereken otomatik işler; farklı mikrofonlu kayıtlar; kısa parçanın uzun kayıtta yerini bulmak.
- **İşe yaramaz / sınırlar:** 16 ms çözünürlük kare düzeyinde ince hizalama için kaba kalabilir (ikinci bir ince adım gerekir); çok dosyalı global çözüm yok.

## Alternatifler

- [audalign](audalign.md), [syncstart](syncstart.md).
- GCC-PHAT (faz dönüşümlü genel çapraz korelasyon) — ham sesle ms düzeyinde ince hizalama yöntemi; kütüphane değil, kendin yazılır.

## Projelerle ilgisi

Ses hizalamada "tepe / ikinci tepe oranı" yanına üçüncü bir güven ölçüsü olarak standart puan yöntemi; kaba arama için MFCC.

## Keşif kaynağı

Çok kaynaklı ses eşitleme araştırması sırasında (FFsubsync incelemesinin devamı), 24.11.2026.

## Kaynaklar

- [audio-offset-finder GitHub](https://github.com/bbc/audio-offset-finder) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
