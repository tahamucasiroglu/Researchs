# syncstart (rpuntaie/syncstart)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/rpuntaie/syncstart](https://github.com/rpuntaie/syncstart) |
| Kategori | Ses hizalama (iki dosya) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Python + ffmpeg |
| Popülerlik | Küçük proje (24.11.2026) |

## Ne yapar

İki video ya da ses dosyasının başlangıç farkını bulur: "ikinci dosya 1,234 sn geç başlıyor". Örnek: aynı konuşmayı kamera ve ayrı mikrofonla kaydettin, kurgudan önce iki dosyayı aynı noktadan başlatmak için.

## Ne çözer (ne için yazıldı)

Kurgu programına girmeden komut satırından hızlı başlangıç eşitlemesi.

## Nasıl çalışır

İki dosyanın baştaki 20 saniyesi (`syncstart.py:60`) ffmpeg ile WAV'a çevrilir; isteğe `afftdn` gürültü azaltma ve alçak geçiren süzgeç; FFT ile çapraz korelasyon alınır ve **mutlak değerin** en büyüğü seçilir (ters fazdaki eşleşmeyi de sayar; gürültüde yanlış tepe riskini artırır) (`syncstart.py:354-378`). Ses yerine görüntüyle de çalışabilir. [RESMÎ — kod `532d1e5d`]

## Kurulum / kullanım

```bash
pip install syncstart
syncstart kamera.mp4 mikrofon.wav     # başlangıç farkını yazar
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Başlangıçları birkaç saniye içinde olan iki kayıt; tek komut.
- **İşe yaramaz / sınırlar:** Yalnız ilk 20 sn'ye bakar (ortak ses sonra başlıyorsa bulamaz); ikiden fazla dosya, sürüklenme ya da kesinti yok; güven ölçüsü yok.

## Alternatifler

- [audalign](audalign.md) — çok dosya.
- [audio-offset-finder](audio-offset-finder.md) — güven puanlı.

## Projelerle ilgisi

Basit iki kaynaklı eşitleme örneği; ciddi işte güven ölçüsü ve uzun pencere gerekir.

## Keşif kaynağı

Çok kaynaklı ses eşitleme araştırması sırasında (FFsubsync incelemesinin devamı), 24.11.2026.

## Kaynaklar

- [syncstart GitHub](https://github.com/rpuntaie/syncstart) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
