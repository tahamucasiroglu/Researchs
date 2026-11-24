# Ses Hizalama

Aynı olayın iki ya da daha çok kaydını (kamera + mikrofon, birden çok yayıncının yayını, çok kameralı çekim) **sesinden** eşitleyen araçlar ve yöntemler. Ortak fikir: iki ses dizisinin çapraz korelasyonunun tepesi kaymayı verir. Farkları: ham ses mi, MFCC mi, konuşma var/yok dizisi mi kullanılıyor; güven nasıl ölçülüyor; ikiden çok dosya nasıl birleştiriliyor.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [audalign](audalign.md) | Çok dosyayı parmak izi / korelasyonla hizalar; en çok eşleşen dosya merkez. | MIT | Ücretsiz | 24.11.2026 |
| [syncstart](syncstart.md) | İki dosyanın ilk 20 sn'sinden başlangıç farkı. | MIT | Ücretsiz | 24.11.2026 |
| [audio-offset-finder](audio-offset-finder.md) | MFCC korelasyonu + standart puan güveni (BBC R&D). | Apache-2.0 | Ücretsiz | 24.11.2026 |

## Bu kategoride dikkat edilecekler

- **Güven ölçüsü şart:** tepe / ikinci tepe oranı, alt pencerelerin aynı ofseti verme oranı ve tepenin standart puanı birlikte kullanılabilir.
- **İki yönlü gecikme:** internet üzerinden sesli sohbette A'nın sesi kendi kaydına doğrudan, B'ninkine gecikmeyle girer; tersi de öyle. İki farklı ofset kümesi çıkar, ortalaması gecikmeyi götürür.
- **İkiden çok kaynak:** herkesi tek bir merkeze bağlamak yerine her çift arasında ofset ölçüp global çözmek (ağırlıklı en küçük kareler), merkezi duymayan kaydı da bağlar.
- **Kaba hizalama için zaman damgası:** HLS akışlarında `#EXT-X-PROGRAM-DATE-TIME` gerçek saati verir; ses yalnız ince ayar için gerekir.

## İlgili konular

- [Altyazı](../Altyazi/) — FFsubsync (konuşma var/yok dizisiyle altyazı eşitleme; aynı FFT korelasyonu fikri).
- [İndirme Yöneticileri](../Indirme-Yoneticileri/) — canlı akış ve HLS kaydı.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
