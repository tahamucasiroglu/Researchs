# Cold Smoke (huiskylabs/cold-smoke)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/huiskylabs/cold-smoke](https://github.com/huiskylabs/cold-smoke) · [tarayıcıda oyna](https://huisky.xyz/cold-smoke/play) |
| Kategori | Oyun geliştirme (varlık dosyası olmadan, tamamen kodla üretilmiş tarayıcı oyunu) |
| Lisans | MIT (`xhs/fonts/` altındaki yazı tipleri SIL Open Font License) |
| Ücret | Ücretsiz |
| Yerel mi | Tarayıcıda çalışır (çevrim içi sürüm ya da yerel sunucu) · WebGPU ya da WebGL2 destekli güncel tarayıcı; yerelde derlemek için Node.js 18+ |
| Popülerlik | ≈87 yıldız, 29 fork (02.12.2026) |

## Ne yapar

Hiç bitmeyen, puan ve kilit açma olmayan sakin bir yokuş aşağı kayak oyunudur; dönüş yapar, zıplar, çömelip hızlanır ve ışığın sabahtan geceye değişmesini izlersin. Asıl ilginç yanı deponun **içermediği** şeylerdir: dağ, kar, ağaçlar, gökyüzü, kuzey ışıkları, kayakçı, hayvanlar, müzik ve rüzgâr sesi; hiçbiri görüntü/ses/model dosyası değildir, çalışma anında ≈18.000 satır JavaScript ve shader koduyla üretilir. [RESMÎ — README]

Örnek: adres çubuğundaki `#seed-…` parçasını bir arkadaşına gönderirsin; o da aynı tohumdan üretilen aynı dağı açar. `#today` ile açılan "Bugünün dağı" ise herkes için aynıdır ve Pekin saatiyle gece yarısı değişir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Bir gösteri/oyun projesidir: "tek HTML dosyası, sıfır varlık dosyası" ile ne kadar zengin bir sahne kurulabileceğini gösterir. README'ye göre oyun birkaç gün boyunca bir yapay zekâyla (çoğunlukla "Claude Fable 5.2") oynayıp geri bildirim vererek yazdırılmıştır. Aynı ekip, bir ajana bu tarz "yalnız kod" oyun yapmayı öğreten ayrı bir beceri paketi ([code-only-game-kit](https://github.com/huiskylabs/code-only-game-kit)) de yayımlamış. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- `src/` altında her dosya bir modül (`01_gfx.js` çizim katmanı, `03_course.js` sonsuz parkur, `05_sky.js` gökyüzü/gün döngüsü, `08_skier.js` mesafe alanlarından (distance field) kurulan kayakçı, `18_sound.js` / `18b_music.js` sentezlenmiş ses…). `build.js` bunları ada göre sıralayıp `template.html` içine yapıştırır; çıktı ≈1,6 MB'lık tek `dist/index.html`. Paketleyici, çatı ve npm bağımlılığı yok; ağdan yalnızca başlık için iki web yazı tipi çekilir.
- Önce WebGPU, yoksa WebGL2. Shader'lar bir kez WGSL alt kümesinde yazılıp GLSL ES 3.00'a çevrilir.
- Parkur, karıştırılmış bir "deste" hâlindeki koşu türlerinden (açık kase, dik yamaç, orman, sırt, rampa, kapılar) kurulur. Gerçek 1 saniye = dağda 1 dakika; tam gün 24 dakika, hava açıktan yoğun kara kadar değişir.
- Kalite ayarı (otomatik, yüksek, dengeli, akıcı), birkaç kamera, fotoğraf modu, İngilizce/Çince arayüz. Klavye-fare, telefonda yatay tutup sürükleme/eğme.
- Depoda ayrıca Apple Vision Pro (visionOS) ve iOS Xcode projeleri ile bir Çin sosyal platformunun "mini araç" paketi için derleme betiği var; uygulama simgeleri de derleme sırasında kodla çizilir.

## Kurulum / kullanım

Tarayıcıda doğrudan oynanabilir: <https://huisky.xyz/cold-smoke/play>. Yerelde (README'deki gibi):

```bash
git clone https://github.com/huiskylabs/cold-smoke.git
cd cold-smoke
npm start            # = node build.js && node tools/serve.js
```

Sonra <http://localhost:8080>. `src/` değişince `node build.js` yeniden çalıştırılır. Yararlı adres parametreleri: `?backend=webgl2` (yedek çiziciyi zorla), `?lang=en`, `?dev` (gün saati, hava, karşılaşmalar gibi geliştirici ayarları).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Prosedürel arazi, gökyüzü ve ses sentezi örneği incelemek; WebGPU + WebGL2 yedekli tek dosyalı çizim katmanı nasıl kurulur görmek; tohumla tekrarlanabilir dünya üretimi; yapay zekâyla "oyna-anlat-düzelt" döngüsünde yazılmış bir projenin yapısını görmek.
- **İşe yaramaz / sınırlar:**
  - Hazır bir oyun motoru ya da kütüphane değil; kendi oyununa "kurulacak" bir paket yok, kod örnek olarak okunur/çatallanır.
  - Çok genç ve tek hesaplı proje: depo 12.11.2026'da açılmış, son 20 commit'in hepsi depo sahibi hesaptan; resmî sürüm (release) yok (02.12.2026).
  - "Tamamen kodla" iddiası README'ye dayanır; başlık yazı tipleri ağdan çekilir, depo boyutunun (≈45 MB) büyük kısmı README için ekran görüntüleri/GIF'lerdir. [TAHMİN — depo boyutundan çıkarım]
  - Performans cihaza bağlıdır; README orta seviye telefonlar için kalite ayarı önerir, bağımsız ölçüm yok.
  - iOS/visionOS derlemeleri Xcode ve Apple cihazı gerektirir; README'de geçen bazı cihaz/SDK adları bu kayıtta doğrulanmadı.

## Alternatifler

- [code-only-game-kit](https://github.com/huiskylabs/code-only-game-kit) — aynı ekipten, ajana "varlık dosyasız" oyun yapmayı öğreten beceri paketi (lisans bu kayıtta doğrulanmadı).
- Three.js / Babylon.js ile prosedürel sahne örnekleri — hazır motorla daha az kod; ama varlık dosyası kullanmak serbest (lisans bu kayıtta doğrulanmadı).
- Shadertoy tarzı tek shader gösterileri — yalnız görüntü; oyun mantığı ve ses yok.

## Projelerle ilgisi

Tarayıcı oyunu ya da etkileşimli tanıtım sayfasında indirme boyutunu küçük tutmak, prosedürel içerik ve tohumla paylaşılabilir dünya üretmek isteyen projeler için başvuru örneği.

## Keşif kaynağı

Instagram gönderisi (@githubsignals, 01.12.2026); 02.12.2026'da okundu. Gönderideki iddialar (tarayıcıda sonsuz kayak, görüntü ve sesin tamamen kodla üretilmesi, tohumla aynı parkurun paylaşılması, sabahtan geceye ışık değişimi) README ile örtüşüyor.

## Kaynaklar

- [Cold Smoke GitHub README](https://raw.githubusercontent.com/huiskylabs/cold-smoke/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/huiskylabs/cold-smoke/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/huiskylabs/cold-smoke/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Mimari notları (docs/ARCHITECTURE.md)](https://github.com/huiskylabs/cold-smoke/blob/main/docs/ARCHITECTURE.md) [RESMÎ]
- [Çevrim içi oyun](https://huisky.xyz/cold-smoke/play) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
