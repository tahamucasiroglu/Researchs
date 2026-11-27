# SocketSweep (VishnuSrivatsava/SocketSweep)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/VishnuSrivatsava/SocketSweep](https://github.com/VishnuSrivatsava/SocketSweep) |
| Kategori | Masaüstü araçları (Android telefonun depolama alanını bilgisayardan analiz etme) |
| Lisans | GPL-3.0 |
| Ücret | Ücretsiz (bağış / sponsorluk bağlantısı var) |
| Yerel mi | Yerel (USB kablosu + ADB) · Windows, macOS, Linux masaüstü uygulaması; telefon Android 12 (API 31) ve üzeri, USB hata ayıklama açık |
| Popülerlik | ≈190 yıldız, 17 fork (27.11.2026) |

## Ne yapar

Android telefonu USB ile bilgisayara bağlayınca depolamayı saniyeler içinde tarayıp "hangi klasör ne kadar yer tutuyor" sorusunu etkileşimli bir treemap (iç içe kutular) olarak gösteren masaüstü uygulamasıdır. Örnek (kurgusal senaryo): telefonu takıp **Connect Device**'a basarsın; `/sdcard` taranır, ekranda en büyük kutu bir mesajlaşma uygulamasının medya klasörü çıkar, kutuya tıklayıp içine iner ve gereksiz büyük videoyu uygulamadan silersin. Telefona uygulama kurulmaz, Wi-Fi ayarı ve root gerekmez. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Telefonu dosya gezgininde açınca kullanılan MTP protokolü dosya bilgisini tek tek aktarır; büyük klasörlerde "boyut hesaplanıyor" dakikalarca sürer ve özyinelemeli hızlı tarama yapılamaz. SocketSweep MTP'yi hiç kullanmadan taramayı telefonun üzerinde yapar. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Üç katman: telefonda C++17 daemon, bilgisayarda Rust / Tauri v2 köprüsü, React 19 + SVG arayüz. Desen scrcpy'den esinlenmiş ("ADB ile yerel ikili gönder, yerel soketten konuş").
- Uygulama ≈1 MB'lık daemon'u ADB ile `/data/local/tmp/` altına gönderir ve çalıştırır; daemon dosya sistemini POSIX çağrılarıyla doğrudan gezer (varsayılan 4 iş parçacığı).
- Sonuçlar `adb forward` ile açılan yerel (loopback) TCP portu üzerinden, uzunluk önekli parçalar hâlinde tarama sürerken akar; ağ üzerinden değil USB kablosundan geçer.
- Her bağlantı, taze üretilen 256 bitlik oturum sırrıyla doğrulanır; sır telefona `0600` izinli bir dosyayla geçer, daemon okuyup siler.
- Silme: yol, bilgisayardaki tarama sonucundan çözülür; daemon sembolik bağları izlemeden, tanıtıcıya göreli `unlinkat` ile siler; özyineleme derinliği en çok 64. İşlem atomik değildir, yarıda kalabilir.
- İsteğe bağlı root taraması (v1.2.0+) yalnızca zaten root'lu cihazda ve salt okunur çalışır; root modunda silme kapalıdır.
- Hız iddiası: Samsung Galaxy S24 Ultra'da bir `/sdcard` taramasında 93.194 dosya için 7,99 sn; bu yalnızca daemon'un dosya sistemini gezme (traversal) süresidir, README sürenin depolama içeriğine, cihaz yüküne ve önbellek durumuna göre değiştiğini belirtir. Geliştiricinin kendi issue kaydına dayanan tek ölçümdür; bağımsız doğrulama bulunamadı. [TAHMİN — tek cihaz, tek ölçüm]

## Kurulum / kullanım

Hazır paketler Releases sayfasında (v1.3.0, 21.11.2026): Windows `.exe` / `.msi`, macOS `.dmg`, Linux AppImage / `.deb`.

1. Telefonda Geliştirici Seçenekleri → **USB hata ayıklama**'yı aç.
2. USB ile bağla, SocketSweep'i aç, cihazı seç, **Connect Device**.
3. Treemap'te kutulara tıklayarak in; gereksiz dosyayı uygulamadan sil.

```bash
# macOS: paket ad-hoc imzalı olduğu için kurulumdan sonra bir kez
xattr -cr /Applications/SocketSweep.app

# Kaynaktan derleme (Node ^20.19 / ^22.13 / 24+, Rust 1.90+, Android NDK r26d+, ADB, Python 3)
bash engine/build.sh        # Windows: python engine/build_daemon.py
# npm ci öncesi: Android SDK platform-tools içindeki adb'yi src-tauri/bin/ altına kopyala
# (Windows'ta adb.exe, AdbWinApi.dll, AdbWinUsbApi.dll)
npm ci
npm run tauri dev
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Dolmuş telefonda yeri neyin kapladığını hızlıca görmek; MTP'nin takıldığı çok dosyalı klasörler; "ADB ile ikili gönder + soketten akıt" mimarisini örnek olarak incelemek.
- **İşe yaramaz / sınırlar:**
  - Android 12 altı desteklenmez; README yalnızca Android ve USB kablosuyla bağlantıyı anlatır (iOS ya da Wi-Fi üzerinden tarama geçmiyor).
  - USB hata ayıklamayı açmak gerekir; bu, telefonu bağlandığı bilgisayara geniş yetkiyle açan bir ayardır. Uygulama telefonda yerel bir ikili çalıştırır ve ADB kabuğuna `MANAGE_EXTERNAL_STORAGE` izni vermeyi dener. İş bitince hata ayıklamayı kapatmak mantıklıdır. [TAHMİN — genel güvenlik değerlendirmesi]
  - Silme atomik değildir (README); dosyalar doğrudan `unlinkat` ile kaldırıldığı ve README bir çöp kutusu / geri alma özelliğinden söz etmediği için silmeyi kalıcı saymak gerekir. [TAHMİN — README'den çıkarım]
  - Root'suz taramada uygulamaların özel verisi (`/data`) görünmez; toplamlar mantıksal dosya boyutudur, Android'in depolama ekranıyla birebir tutmayabilir.
  - Bazı üreticilerde ek ayar gerekir (Xiaomi "USB debugging (Security settings)", Samsung Auto Blocker kapalı olmalı).
  - macOS paketi ad-hoc imzalı (noter onayı yok).
  - Genç ve tek geliştiricili proje: depo Mayıs 2026'da açılmış, commit akışındaki tüm commit'ler tek kişiden, 16 açık issue ve 2 açık pull request (27.11.2026). Arama ve dosya türü dökümü README'ye göre yalnızca geliştirme derlemelerinde.
  - GPL-3.0: kodu kendi ürününe gömüp dağıtırsan türev işin de GPL-3.0 olması gerekir.

## Alternatifler

- `adb shell du` — ek araç kurmadan komut satırından klasör boyutu; görsel arayüz yok.
- Telefonda çalışan depolama analiz uygulamaları (ör. DiskUsage) — bilgisayar gerekmez, ama telefona uygulama kurulur (lisans bu kayıtta doğrulanmadı).
- WizTree / WinDirStat — aynı treemap fikrinin bilgisayar diskleri için olanı; telefonu MTP üzerinden hızlı tarayamaz (lisans bu kayıtta doğrulanmadı).
- scrcpy — depolama analizi yapmaz; mimarinin esin kaynağı (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Android cihazla ADB üzerinden konuşan masaüstü araçları için desen: cihaza küçük bir yerel ikili gönderip oturum sırrıyla korunan yerel soketten veri akıtmak.

## Keşif kaynağı

Instagram gönderisi (@githubsignals, 24.11.2026); 27.11.2026'da okundu. Gönderideki iddialar (ADB ile küçük yerel program, ≈90 bin dosya ≈8 sn, yerel soket, treemap, silme, root ve telefon uygulaması gerekmemesi) README ile örtüşüyor; hız rakamı tek cihazdaki tek ölçümdür (yalnızca gezme süresi) ve Hacker News kaydı geliştiricinin kendi "Show HN" gönderisidir (1 puan, yorum yok).

## Kaynaklar

- [SocketSweep GitHub README](https://raw.githubusercontent.com/VishnuSrivatsava/SocketSweep/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/VishnuSrivatsava/SocketSweep/main/LICENSE) — GPL-3.0 [RESMÎ]
- [Commit akışı](https://github.com/VishnuSrivatsava/SocketSweep/commits/main.atom) — son commit 27.11.2026 [RESMÎ]
- [Sürümler](https://github.com/VishnuSrivatsava/SocketSweep/releases) — v1.3.0, 21.11.2026; ilk sürüm v1.0.0, 23.05.2026 [RESMÎ]
- [Tarama süresi kaydı (issue #2)](https://github.com/VishnuSrivatsava/SocketSweep/issues/2#issuecomment-6640521775) — geliştiricinin kendi ölçümü [RESMÎ]
- [Show HN gönderisi](https://news.ycombinator.com/item?id=50600263) — 22.11.2026 [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
