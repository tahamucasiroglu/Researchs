# PySceneDetect (Breakthrough/PySceneDetect)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/Breakthrough/PySceneDetect](https://github.com/Breakthrough/PySceneDetect) |
| Kategori | Video düzenleme (videoda kesim / sahne geçişi algılama ve sahnelere bölme) |
| Lisans | BSD-3-Clause |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Python + OpenCV; komut satırı ve Python kütüphanesi; Windows için MSI / taşınabilir ZIP, Docker imajı; bölme için ffmpeg ya da mkvmerge |
| Popülerlik | ≈5,7k yıldız, 606 fork (29.11.2026) |

## Ne yapar

Bir videodaki kesimleri (sahne geçişlerini) bulur, sahnelerin başlangıç / bitiş zamanlarını listeler ve istenirse videoyu sahne başına ayrı dosyalara böler ya da her sahneden kare kaydeder. Örnek: `scenedetect -i video.mp4 split-video` komutu videoyu her hızlı kesimde ffmpeg ile ayrı kliplere böler; `save-images` her kesimden birkaç kare kaydeder. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Uzun bir videoyu elle izleyip kesim noktalarını işaretlemek yerine bunu otomatik yapmak: arşiv görüntüsünü sahnelere ayırmak, veri kümesi hazırlamak, kurgu öncesi ham malzemeyi parçalamak. [RESMÎ — README; kullanım alanları TAHMİN]

## Nasıl çalışır

[RESMÎ — README]

- Algılayıcılar: `ContentDetector` (içeriğe duyarlı, hızlı kesimler), `AdaptiveDetector` (iki geçişli; hızlı kamera hareketinde daha iyi), `ThresholdDetector` (fade out / fade in olayları).
- Üst düzey `detect()` işlevi sahne listesini döndürür; her sahne başlangıç / bitiş zaman kodu ve kare numarası taşır. Ayrıntılı kullanımda `open_video`, `SceneManager` ve algılayıcılar bir araya getirilir.
- Bölme işini kendisi yapmaz; `split_video_ffmpeg` ile ffmpeg'i (ya da mkvmerge'i) çağırır.
- Algılayıcıların doğruluk ve hız karşılaştırması projenin kendi benchmark sayfasında yayımlanır (bu kayıtta rakamlar okunmadı).

## Kurulum / kullanım

```bash
pip install scenedetect --upgrade

# Her hızlı kesimde videoyu böl (ffmpeg gerekir)
scenedetect -i video.mp4 split-video

# Her kesimden kare kaydet
scenedetect -i video.mp4 save-images

# İlk 10 saniyeyi atla
scenedetect -i video.mp4 time -s 10s

# Kurulumsuz, Docker ile (ffmpeg / mkvmerge imajın içinde)
docker run --rm -v "$(pwd):/files" ghcr.io/breakthrough/pyscenedetect -i /files/video.mp4 split-video -o /files
```

```python
from scenedetect import detect, ContentDetector, split_video_ffmpeg

scene_list = detect("my_video.mp4", ContentDetector())
split_video_ffmpeg("my_video.mp4", scene_list)
```

Güncel sürüm v0.7.3 (08.11.2026).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Toplu video işleme hatlarında sahne sınırı bulma; kurgulanmış videoyu çekimlere ayırma; her sahneden küçük resim çıkarma; başka bir aracın (altyazı, klip seçici, model eğitimi) ön adımı. BSD-3-Clause lisansı ticari ve kapalı kaynak kullanıma izin verir.
- **İşe yaramaz / sınırlar:**
  - Anlamsal "sahne" değil görsel kesim algılar: içeriği anlamaz, konuya göre bölmez. Eşik değerleri (ör. `threshold=27.0`) içeriğe göre ayarlanmalıdır; yavaş geçişler, flaş ve yoğun hareket yanlış / eksik kesim üretebilir. [TAHMİN — yöntemin doğasından çıkarım; proje benchmark'ı bu kayıtta okunmadı]
  - Bölme için ffmpeg ya da mkvmerge ayrıca kurulu olmalıdır (Docker imajı hariç).
  - Sürüm numarası hâlâ 0.x; API sürümler arasında değişebilir. [TAHMİN]
  - Proje 2014'ten beri sürüyor; ana bakımcı tek kişi, son commit'lerde başka katkıcılar da var.

## Alternatifler

- FFmpeg `select='gt(scene,…)'` filtresi — ek kurulum gerektirmez, yalnız basit eşik (lisans bu kayıtta doğrulanmadı).
- TransNetV2 — sinir ağı tabanlı çekim sınırı algılama; GPU ister (lisans bu kayıtta doğrulanmadı).
- [FreeCut](freecut.md) — editörün içinde sahne algılama sunar; betiklenebilir değildir.
- Uzun videodan otomatik kısa klip çıkaran araçlar için: [Klip üretimi](../Klip-Uretimi/).

## Projelerle ilgisi

Otomatik kurgu ve klip üretim hatlarında ilk adım: videoyu çekimlere ayırıp sonraki adımlara (seçme, altyazı, yeniden sıralama) sahne listesi vermek.

## Keşif kaynağı

Instagram gönderisi (@video.repos), 27.11.2026; 29.11.2026'da okundu. Gönderideki iddialar (kesimleri bulup sahne başına kliplere bölen CLI + Python API, her kesimden kare kaydetme, hızlı kesim / fade / hızlı kamera hareketi algılayıcıları, 5,6k+ yıldız) README ile örtüşüyor.

## Kaynaklar

- [PySceneDetect GitHub README](https://raw.githubusercontent.com/Breakthrough/PySceneDetect/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/Breakthrough/PySceneDetect/main/LICENSE) — BSD-3-Clause [RESMÎ]
- [Commit akışı](https://github.com/Breakthrough/PySceneDetect/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/Breakthrough/PySceneDetect/releases) — v0.7.3, 08.11.2026 [RESMÎ]
- [Belgeler](https://www.scenedetect.com/docs/) ve [benchmark sayfası](https://www.scenedetect.com/benchmarks/) — bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
