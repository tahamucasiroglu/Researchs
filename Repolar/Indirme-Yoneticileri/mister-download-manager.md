# Mister Download Manager (anefzaoui/misterdownloadmanager)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif, yeni

| Künye | |
|---|---|
| Bağlantı | [github.com/anefzaoui/misterdownloadmanager](https://github.com/anefzaoui/misterdownloadmanager) |
| Kategori | İndirme yöneticisi |
| Lisans | GPL-3.0-or-later |
| Ücret | Ücretsiz, reklamsız |
| Yerel mi | Masaüstü · Windows 10/11 (x64, ARM64, 32 bit), Linux (deb, rpm, AppImage); macOS deneysel, geliştiriciler tarafından denenmemiş |
| Popülerlik | ≈17,3k yıldız (Kasım 2026) |

## Ne yapar

Tarayıcıdaki indirmeleri yakalar, dosyayı aynı anda birçok parçadan indirir; duraklat / devam, kuyruk, zamanlama yapar. Video sayfasında videoyu, galeride resimleri, magnet bağlantısında torrenti indirir. Örnek: 4 GB'lık bir dosyayı tarayıcıdan tıklarsın, MDM yakalar, bağlantı koparsa kaldığı yerden sürer.

## Ne çözer (ne için yazıldı)

Internet Download Manager'ın (IDM) ücretsiz, reklamsız ve Linux'ta da çalışan bir karşılığı; sıfırdan Rust ile yazılmış.

## Nasıl çalışır

Rust + egui arayüz; HTTP'de parçalı eşzamanlı indirme; video sayfalarında ayrı süreç olarak yt-dlp, galeride gallery-dl, birleştirmede ffmpeg; torrent için librqbit (Apache-2.0). Tarayıcı eklentisi yerel "native messaging" ile programa bağlanır; program kapalıysa indirmeyi tarayıcıya geri bırakır. [RESMÎ — README]

## Kurulum / kullanım

```bash
winget install AhmedNefzaoui.MisterDownloadManager
# Linux: sudo apt install ./<dosya>.deb   ya da   sudo dnf install ./<dosya>.rpm
```

Ardından Chrome Web Store ya da Firefox Add-ons'tan eklenti (Edge, Brave, Opera, Vivaldi'de de çalışır). Komut satırı için `misterdownloadmanager-cli.exe`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Büyük dosyalar, kopan bağlantılar, IDM yerine ücretsiz bir program, Linux.
- **İşe yaramaz / sınırlar:** "IDM'den 5 kat hızlı" ölçümü aynı makinedeki yerel (loopback) sunucuda yapılmış, gerçek internette geçerli değil (README bunu kendisi belirtiyor); internette hız hattın ve sunucunun sınırına takılır. Proje yeni; macOS denenmemiş.

## Alternatifler

- IDM (ücretli, Windows).
- Free Download Manager, JDownloader, Gopeed.
- Motrix (MIT, aria2 tabanlı); komut satırında aria2 ve yt-dlp.
- [Ghost Downloader 3](ghost-downloader-3.md) — daha çok protokol, Android.

## Projelerle ilgisi

Kişisel indirme aracı; video indiren bir programa yeni bir şey getirmez (video için yine yt-dlp'yi çağırıyor), GPL-3 olduğu için kapalı bir ürüne gömülemez.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh), 24.11.2026. "5× faster than IDM" iddiası yalnız yerel sunucu ölçümü [ÇELİŞKİLİ].

## Kaynaklar

- [Mister Download Manager GitHub README](https://github.com/anefzaoui/misterdownloadmanager) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
