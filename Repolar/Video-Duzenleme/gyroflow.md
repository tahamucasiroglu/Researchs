# Gyroflow (gyroflow/gyroflow)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/gyroflow/gyroflow](https://github.com/gyroflow/gyroflow) |
| Kategori | Video düzenleme (jiroskop verisiyle video sabitleme) |
| Lisans | GPL-3.0 (uygulama mağazası ve mdk-sdk bağlama için ek izinlerle) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Windows 10+, macOS 10.15+, Linux, Android 6+, iOS 14+; GPU hızlandırma (yoksa çok iş parçacıklı CPU yedeği) |
| Popülerlik | ≈9,8k yıldız, 555 fork (29.11.2026) |

## Ne yapar

Kameranın çekim sırasında kaydettiği jiroskop (isteğe bağlı ivmeölçer) verisini kullanarak videoyu sabitler. Görüntüden hareket tahmin etmek yerine kameranın gerçek dönüş verisini kullandığı için sabitleme hassastır. Örnek (kurgusal senaryo): aksiyon kamerasıyla bisiklet üstünde çekilmiş sarsıntılı bir klibi uygulamaya sürüklersin; jiroskop verisi dosyadan okunur, lens profili seçilir, önizlemede yumuşatma ve ufuk sabitleme ayarlanır, sonuç H.265 olarak dışa aktarılır. [RESMÎ — README]

Öne çıkan özellikler [RESMÎ — README]:

- Gerçek zamanlı önizleme; GPU üzerinde işleme ve render; rolling shutter düzeltme.
- 10-bit video desteği (normal kodeklerde 16-bit 4:4:4:4'e, OpenEXR'de 32-bit float'a kadar).
- Video editörü eklentileri (Adobe Premiere / After Effects, DaVinci Resolve için OpenFX, Final Cut Pro için Gyroflow Toolbox): yeniden kodlama yapmadan editör içinde sabitleme.
- Uyarlamalı yakınlaştırma (dinamik kırpma), ufuk düzleme, eksen başına yumuşatma, keyframe, render kuyruğu, ön ayarlar.
- Çıkış: H.264, H.265, ProRes, DNxHD, CineForm, PNG, OpenEXR.
- Görüntü dizileri (PNG, OpenEXR, CinemaDNG), değişken ve yüksek kare hızı, su altı çekim düzeltmesi.

## Ne çözer (ne için yazıldı)

Kamera içi sabitlemenin kırptığı ya da bozduğu, yazılımsal (görüntü tabanlı) sabitlemenin ise dalgalanma ürettiği çekimlerde, kaydedilmiş hareket verisiyle sonradan ve ayarlanabilir sabitleme yapmak. FPV drone, aksiyon kamerası ve sinema kamerası kullanıcıları hedeflenir. [RESMÎ — README; kullanıcı kitlesi TAHMİN]

## Nasıl çalışır

[RESMÎ — README]

- Jiroskop verisi `telemetry-parser` kütüphanesiyle okunur. Desteklenen kaynaklar: GoPro (HERO 5+), Sony (a1, a7 IV, a7s III, FX3, ZV-E1 vb.), Insta360, DJI (Avata, Action 2/4/5/6, O3/O4 vb.), Blackmagic RAW, RED RAW, Canon (C50, C80, C400, R6 Mk3, R5 Mk2), Betaflight blackbox, ArduPilot günlükleri, telefon sensör kayıt uygulamaları ve `.gcsv` biçimi.
- Jiroskopu olmayan kamerada, kameraya bağlanan harici bir cihazın (telefon, uçuş kontrolcüsü, ESP tabanlı kaydedici) verisi kullanılabilir; bu durumda video ile jiroskop verisinin eşzamanlanması gerekir.
- Hesaplamalar kare numarasına değil zaman damgasına göre yapılır.
- Rust ile yazılmıştır, arayüz QML (Qt). Ana program Qt, FFmpeg, OpenCV ve mdk-sdk kullanır; çekirdek kütüphane harici bağımlılık olmadan saf Rust'tır. OpenCV yalnız lens kalibrasyonu ve optik akışta kullanılır.
- GPU işleme OpenCL ya da wgpu ile (DirectX, OpenGL, Metal, Vulkan); yoksa paralel CPU uygulaması.
- GoPro HERO 6–13, Sony, DJI, Insta360 ve bazı RunCam modelleri için yerleşik lens profilleri; profil veritabanı otomatik güncellenir.

## Kurulum / kullanım

- **Windows:** Microsoft Store ya da Releases sayfasından `Gyroflow-windows64.zip` (çıkar, `Gyroflow.exe` çalıştır).
- **macOS:** App Store, `Gyroflow-mac-universal.dmg` ya da Homebrew.
- **Linux:** `Gyroflow-linux64.tar.gz` (önerilen) ya da `Gyroflow-linux64.AppImage`.
- **Android / iOS:** Google Play / App Store.

```bash
# macOS
brew install gyroflow

# Linux: gerekebilecek paketler
sudo apt install libva2 libvdpau1 libasound2 libxkbcommon0 libpulse0 libc++-dev libvulkan1

# Kaynaktan derleme (Rust + Just)
cargo install --force just
git clone https://github.com/gyroflow/gyroflow.git
just install-deps
just run
```

Güncel sürüm v1.7.1 (22.11.2026).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Jiroskop verisi kaydeden kamerayla çekilmiş aksiyon, drone ve elde çekim görüntüleri; kamera içi sabitlemeyi kapatıp sonradan ayarlamak isteyenler; editör eklentisiyle yeniden kodlamadan çalışmak.
- **İşe yaramaz / sınırlar:**
  - Hareket verisi olmayan videoda (ör. internetten indirilmiş ya da veri kaydetmeyen kamerayla çekilmiş klip) işe yaramaz; görüntü tabanlı sabitleyici değildir.
  - Sabitleme kırpma gerektirir; geniş açıyla çekmek ve doğru lens profilini kullanmak gerekir. Profili olmayan lens için kalibrasyon yapılır. [TAHMİN — README'deki "adaptive zoom / lens calibration" özelliklerinden çıkarım]
  - Kamera içi sabitleme açıkken çekilmiş görüntü her kamerada desteklenmez; README yalnız GoPro (HERO 8+, Hypersmooth) ve Sony (IBIS / OIS / EIS meta verisi) için bunu açıkça belirtir.
  - Lisans: GPL-3.0; ikili dosya kapalı kaynak mdk-sdk'ye bağlanır (ek izinle). Çekirdeği kendi ürününe gömüp dağıtan türev işini GPL-3.0 ile yayımlamak zorundadır.
  - Commit akışındaki son 20 commit tek geliştiriciden; 107 açık issue (29.11.2026). Proje 2021'den beri etkin ve geniş çevirmen / katkıcı listesi var.
  - Android derlemesi yalnız Windows'ta desteklenir (README).

## Alternatifler

- Kamera üreticilerinin kendi araçları (ör. Sony Catalyst, GoPro uygulaması) — kapalı kaynak, yalnız kendi kameraları (bu kayıtta doğrulanmadı).
- Video editörlerinin yerleşik sabitleyicileri (ör. Resolve Stabilizer, Premiere Warp Stabilizer) — görüntü tabanlı; jiroskop verisi gerektirmez, kapalı kaynak.
- FFmpeg `vidstab` filtresi — görüntü tabanlı, komut satırı (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Aksiyon kamerası ya da drone görüntüsü işleyen kurgu hatlarında sabitleme adımı; çekirdek kütüphane ayrı olduğundan telemetri okuma ve lens düzeltme için örnek mimari (GPL-3.0 koşuluyla).

## Keşif kaynağı

Instagram gönderisi (@video.repos), 28.11.2026; 29.11.2026'da okundu. Gönderideki iddialar (jiroskop verisiyle sabitleme, GoPro / Sony / DJI / Insta360, rolling shutter düzeltme, GPU önizleme, 10-bit, Premiere / After Effects / Resolve / Final Cut eklentileri, 9,7k+ yıldız) README ile örtüşüyor.

## Kaynaklar

- [Gyroflow GitHub README](https://raw.githubusercontent.com/gyroflow/gyroflow/master/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/gyroflow/gyroflow/master/LICENSE) — GPL-3.0 [RESMÎ]
- [Commit akışı](https://github.com/gyroflow/gyroflow/commits/master.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/gyroflow/gyroflow/releases) — v1.7.1, 22.11.2026 [RESMÎ]
- [Belgeler](https://docs.gyroflow.xyz) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [Editör eklentileri deposu](https://github.com/gyroflow/gyroflow-plugins) — bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
