# Video2X (k4yt3x/video2x)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: bakımda (son sürüm 6.4.0, 24.01.2025; son commit 07.03.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/k4yt3x/video2x](https://github.com/k4yt3x/video2x) |
| Kategori | Video düzenleme (makine öğrenmesiyle video büyütme ve ara kare üretimi) |
| Lisans | AGPL-3.0 (bağımlılıklar: FFmpeg LGPL-2.1/GPL-2, ncnn BSD-3-Clause, Anime4K ve ncnn-Vulkan portları MIT) |
| Ücret | Ücretsiz (sponsorluk / Patreon bağlantısı var) |
| Yerel mi | Yerel · Windows (Qt6 arayüzlü kurulum), Linux (AUR, AppImage), Linux/macOS'ta konteyner; **Vulkan destekli GPU ve AVX2'li CPU şart**; GPU'su olmayan için ücretsiz Google Colab defteri |
| Popülerlik | ≈23k yıldız, ≈2k fork (02.12.2026) |

## Ne yapar

Düşük çözünürlüklü videoyu yapay zekâ modelleriyle büyütür (super resolution) ya da kareler arasına yeni kareler üreterek akıcılığı artırır (frame interpolation). Örnek: 240p bir anime klibini Real-ESRGAN ile 4 kat büyütmek (240 → 960 satır) ya da 30 FPS bir videoyu RIFE ile 60 FPS'e çevirmek. README'deki eski demolar 360p → 4K ve 384p 30 FPS → 4K 120 FPS dönüşümleri gösterir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Eski, düşük çözünürlüklü (özellikle anime / çizgi) videoları, ayrı ayrı komut satırı araçlarıyla uğraşmadan tek bir arayüzden büyütmek ve akıcılaştırmak. Proje 2018'de bir hackathon'da (Hack the Valley II) başlamış; 6.0.0 sürümünde C/C++ ile baştan yazılmıştır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README, NOTICE]

- İki kip: **filtreleme (büyütme)** ve **ara kare üretimi**.
- Büyütme için Anime4K v4 (ve MPV uyumlu herhangi bir GLSL shader), Real-ESRGAN ve Real-CUGAN; ara kare için RIFE kullanılır. Real-ESRGAN, Real-CUGAN ve RIFE, Tencent'in **ncnn** çıkarım çatısı üzerinden **Vulkan** ile GPU'da çalışır; bu yüzden CUDA değil, Vulkan destekli herhangi bir NVIDIA / AMD / Intel GPU yeter.
- Video FFmpeg ile çözülüp yeniden kodlanır; 6.x boru hattı işlem sırasında ara kareleri diske yazmaz ("yalnızca son çıktı kadar alan").
- Model / bileşen lisansları (README tablosu ve NOTICE): Real-ESRGAN-ncnn-vulkan, realcugan-ncnn-vulkan, rife-ncnn-vulkan ve Anime4K **MIT**; ncnn **BSD-3-Clause**; FFmpeg **LGPL-2.1 / GPL-2**. Bu tablo ncnn portlarının depo lisanslarıdır; model ağırlıklarının asıl yayıncılarındaki (ör. Real-ESRGAN ana deposu, RIFE'nin özgün deposu) lisanslar bu kayıtta ayrıca doğrulanmadı.
- Donanım alt sınırı: CPU'da AVX2 (Intel Haswell 2013+, AMD Excavator 2015+); GPU'da Vulkan (NVIDIA Kepler / GTX 600+, AMD GCN 1.0 / HD 7000+, Intel HD 4000+).

## Kurulum / kullanım

- **Windows:** Releases sayfasındaki `video2x-qt6-windows-amd64-installer.exe` kurulum dosyası (6.4.0); arayüz İngilizce, Çince, Japonca, Portekizce, Fransızca, Almanca (Türkçe yok).
- **Linux:** Arch için AUR paketleri (`video2x`, `video2x-qt6` …), diğer dağıtımlar için `Video2X-x86_64.AppImage`.
- **Konteyner** (belgelerdeki örnek; `$TAG` sürüm etiketi, NVIDIA'da ek olarak NVIDIA Container Toolkit gerekir):

```bash
docker run --gpus all -it --rm -v $PWD/data:/host ghcr.io/k4yt3x/video2x:$TAG -i standard-test.mp4 -o output.mp4 -p realesrgan -s 4 --realesrgan-model realesr-animevideov3
```

- **Google Colab:** GPU'su olmayan için ücretsiz defter; README adil kullanım ister (arka arkaya 7/24 oturum açmak hesabın engellenmesine yol açabilir).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Eski anime / çizgi film ve düşük çözünürlüklü kayıtları büyütmek; düşük kare hızlı videoyu akıcılaştırmak; Vulkan sayesinde NVIDIA dışı GPU'larda da yapay zekâ büyütmesi yapmak.
- **İşe yaramaz / sınırlar:**
  - Büyütme yeni ayrıntı "uydurur"; gerçek görüntüdeki kaybolmuş bilgiyi geri getirmez. Yüz, yazı ve doğal sahnelerde yapay doku oluşabilir; modellerin çoğu anime için ayarlıdır. [TAHMİN — genel super resolution sınırı]
  - Vulkan desteklemeyen GPU'da ya da AVX2'siz CPU'da hazır derlemeler çalışmaz; işlem süresi GPU gücüne çok bağlıdır, README'de sayısal hız ölçümü yoktur ("blazing fast" iddiası doğrulanamadı).
  - macOS için yerel uygulama yok (yalnızca konteyner).
  - Son sürüm Ocak 2025; 2026'daki commit'ler seyrek, 153 açık issue (02.12.2026). Proje fiilen tek bakımcıya dayanır.
  - **AGPL-3.0:** Video2X'i değiştirip bir ağ hizmeti olarak sunarsan (ör. "videonu yükle, büyütelim" sitesi) değiştirilmiş kaynak kodu kullanıcılara açman gerekir.
  - Telif: Başkasına ait bir videoyu büyütmek ona yeni hak kazandırmaz; büyütülmüş kopyayı yayımlamak özgün telif sahibinin iznine bağlıdır (README'deki demo videolar için de telifin sahiplerine ait olduğu not edilmiş).

## Alternatifler

- Real-ESRGAN / Real-CUGAN / RIFE'nin `ncnn-vulkan` komut satırı araçları — Video2X'in altında yatan motorlar, kare kare doğrudan kullanım (MIT, README tablosuna göre).
- Topaz Video AI — ticari, kapalı kaynak, daha geniş model yelpazesi (lisans bu kayıtta doğrulanmadı).
- FFmpeg `minterpolate` filtresi — yapay zekâsız, hareket tahminli ara kare (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Eski / düşük çözünürlüklü görüntüyü yayın kalitesine yaklaştırması gereken video üretim boru hatlarında yerel ve GPU üreticisinden bağımsız büyütme adımı.

## Keşif kaynağı

Instagram gönderisi (@video.repos), 12.11.2026; 02.12.2026'da okundu. Gönderideki iddialar (makine öğrenmesiyle büyütme ve ara kare, Windows masaüstü uygulaması, Linux, ≈22K yıldız) README ve depo verisiyle uyuşuyor (02.12.2026'da ≈23k).

## Kaynaklar

- [Video2X GitHub README](https://raw.githubusercontent.com/k4yt3x/video2x/master/README.md) [RESMÎ]
- [NOTICE — bağımlılık lisansları](https://raw.githubusercontent.com/k4yt3x/video2x/master/NOTICE) [RESMÎ]
- [Belgeler: konteyner ile çalıştırma](https://docs.video2x.org/running/container.html) [RESMÎ]
- [Sürümler](https://github.com/k4yt3x/video2x/releases) — 6.4.0, 24.01.2025 [RESMÎ]
- [Commit akışı](https://github.com/k4yt3x/video2x/commits/master.atom) — son commit 07.03.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
