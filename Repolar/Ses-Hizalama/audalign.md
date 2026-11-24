# audalign (benfmiller/audalign)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/benfmiller/audalign](https://github.com/benfmiller/audalign) |
| Kategori | Ses hizalama (çok kaynaklı) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Python, ffmpeg; işlemci yeterli |
| Popülerlik | Küçük proje (yıldız sayısı düşük; 24.11.2026) |

## Ne yapar

Aynı olayın birden çok kaydını (ör. konserde üç telefon, bir sahne mikrofonu) sesinden eşitler: her dosyanın ötekilere göre kaç saniye kaydığını bulur ve isteğe hizalanmış dosyaları yazar. Örnek: dört kişinin aynı toplantıyı kaydettiği dosyaları ver, "B 3,42 sn geride, C 11,07 sn ileride" sonucunu al.

## Ne çözer (ne için yazıldı)

Çok kameralı / çok mikrofonlu çekimlerde elle eşitleme yükü. Tek çift değil, birçok dosyayı birlikte ele almak için yazılmış.

## Nasıl çalışır

Dört tanıyıcı var: ses parmak izi (spektrogram tepeleri), ham korelasyon (8 kHz, `audalign/config/correlation.py:27`), spektrogram korelasyonu ve görsel (spektrogram görüntüsü) tanıyıcı. Herkes herkesle eşleştirilir; **en çok dosyayla eşleşen dosya merkez** seçilir ve öbürleri ona göre konur (`audalign/align/__init__.py:157-271`). `fine_align` kaba sonucu inceltir; eksik dosya sonradan eklenebilir. Kodda kendi notu: merkeze bağlı olmayan, özyinelemeli/çizge tabanlı hizalama yapılacaklar listesinde (`__init__.py:168-171`). [RESMÎ — kod `89974742`]

## Kurulum / kullanım

```bash
pip install audalign
# Python içinden (README örneğine göre):
# import audalign as ad
# ad.align("klasor/", recognizer=ad.CorrelationRecognizer())
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ortak sesi olan birden çok kayıt; parmak izi gürültüye dayanıklı; Python ile toplu iş.
- **İşe yaramaz / sınırlar:** Merkez dosyayı duymayan kayıt (ortak sesi yalnız başka bir kayıtla olan) iyi bağlanmaz; iki yönlü gecikme (ör. internet üzerinden sesli sohbet) için ayrı düzeltme yok; büyük dosyalarda yavaş.

## Alternatifler

- [syncstart](syncstart.md) — iki dosya, baştaki 20 sn, basit FFT korelasyonu.
- [audio-offset-finder](audio-offset-finder.md) — MFCC korelasyonu, güven puanı.
- PluralEyes, DaVinci Resolve "ses ile eşitle" — ücretli/kapalı kurgu araçları.

## Projelerle ilgisi

Birden çok yayın, kamera ya da mikrofon kaydını tek zaman çizelgesine oturtması gereken kurgu araçları için yöntem örneği (merkez seçimi, ince hizalama). Daha sağlam tasarım: her çift arasında ofset ölçüp ağırlıklı en küçük karelerle global çözüm; döngü kapanma hatası güven ölçüsü olur.

## Keşif kaynağı

Çok kaynaklı ses eşitleme araştırması sırasında (FFsubsync incelemesinin devamı), 24.11.2026.

## Kaynaklar

- [audalign GitHub](https://github.com/benfmiller/audalign) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
