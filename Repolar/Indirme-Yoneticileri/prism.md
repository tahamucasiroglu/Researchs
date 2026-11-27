# Prism (FortoGraphy/prism-download-manager)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/FortoGraphy/prism-download-manager](https://github.com/FortoGraphy/prism-download-manager) |
| Kategori | İndirme yöneticisi (çok bağlantılı, IDM benzeri; video, torrent ve Hugging Face modeli de indirir) |
| Lisans | MIT (paketle gelen / sonradan indirilen bileşenler kendi lisansında: yt-dlp, ffmpeg) |
| Ücret | Ücretsiz; reklam, hesap, deneme süresi yok |
| Yerel mi | Yerel masaüstü uygulaması · Windows 10/11, macOS 11+ (Apple Silicon ve Intel), Linux (deb, rpm, AppImage) |
| Popülerlik | ≈1,8k yıldız, 110 çatal (27.11.2026) |

## Ne yapar

Bir dosyayı tek bağlantı yerine en çok 32 paralel bağlantıyla indirir; indirme yarıda kalırsa (duraklatma, bilgisayarın uykuya geçmesi, çökme, kablonun çıkması) baştan başlamaz, kaldığı yerden sürdürür. Örnek: tarayıcıda büyük bir ISO bağlantısına tıklarsın, tarayıcı eklentisi indirmeyi Prism'e devreder; dizüstünü kapatıp açtığında Prism sunucudaki dosyanın değişmediğini denetleyip kalan kısmı indirir. [RESMÎ — README]

Düz dosyanın dışında: FTP/FTPS, HLS ve DASH akışları, BitTorrent ve magnet; yt-dlp üzerinden video (MP4) ya da yalnız ses (MP3); Hugging Face'ten model dosyaları (SHA-256 denetimiyle); kuyruk, zamanlayıcı, hız sınırı, pano izleme, toplu indirme. Arayüz dilleri arasında Türkçe var. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Bağlantı başına hızı kısan sunucularda indirmeyi hızlandırmak ve yarıda kalan büyük indirmeleri kurtarmak; bunu ücretli Internet Download Manager yerine üç işletim sisteminde çalışan açık kaynak tek bir programla yapmak. "IDM alternatifi" nitelemesi README'de değil, deponun GitHub açıklamasında ve konu etiketlerinde geçiyor; README ise projenin IDM ile bağı olmadığını ayrıca belirtiyor. [RESMÎ — README + GitHub depo açıklaması]

## Nasıl çalışır

[RESMÎ — README]

- **Dinamik parçalama:** Dosya baştan sabit 32 parçaya bölünmez. Bir bağlantı kendi parçasını bitirince, kalan en büyük parçanın yarısını devralır; böylece yavaş kalan son kısım tek bağlantıyı beklemez.
- **Sunucuya uyum:** Sunucu fazla bağlantıyı reddederse izin verilen sayıya iner ve bunu alan adı başına hatırlar. "32" bir üst sınırdır, her indirmede 32 bağlantı açılmaz.
- **Doğrudan diske:** Veri son dosyadaki yerine yazılır (NTFS'te seyrek dosya, Linux'ta önceden yer ayırma); sonda birleştirme adımı yok.
- **Kaldığı yerden sürdürme:** İlerleme yalnız veri diske işlendikten sonra kaydedilir; sürdürürken boyut, ETag ve Last-Modified `If-Range` ile doğrulanır. Sunucu aralık isteğini (Range) desteklemiyorsa sürdürme ve çoklu bağlantı çalışamaz. [TAHMİN — HTTP'nin genel kısıtı, README bunu ayrıca yazmıyor]
- **Yığın:** Rust motoru (tokio, rustls), React arayüz, Tauri 2 kabuğu; kayıtlar SQLite'ta. Tarayıcı eklentisi (MV3; Chromium tabanlılar ve Firefox) uygulamayla "native messaging" köprüsü üzerinden konuşur. Video için yt-dlp ve ffmpeg'i kendisi indirip güncel tutar.

## Kurulum / kullanım

GitHub Releases'tan sisteme uygun dosya: Windows `Prism_<sürüm>_x64-setup.exe` (yönetici hakkı istemez; MSI ve taşınabilir zip de var), macOS `.dmg`, Linux `.deb` / `.rpm` / `.AppImage`. Tarayıcı eklentisi Chrome Web Store'dan kurulur. [RESMÎ — README]

Kurulum dosyaları kod imzalı değil: Windows'ta "Yine de çalıştır" demek, macOS'ta karantina işaretini kaldırmak gerekiyor.

```bash
xattr -dr com.apple.quarantine /Applications/Prism.app
```

Kaynaktan derleme:

```bash
git clone https://github.com/FortoGraphy/prism-download-manager
cd prism-download-manager
npm ci --prefix app && npm ci --prefix extension
npm run build --prefix extension
cd app && npm run tauri:build
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Bağlantı başına hız kısan sunuculardan büyük dosya indirmek; kopan ya da uykuya giren makinede indirmeyi kurtarmak; dosya, video, torrent ve yapay zekâ modeli indirmeyi tek programda toplamak; Rust ile parçalı indirme motorunun nasıl yazıldığını okumak.
- **İşe yaramaz / sınırlar:**
  - Hat hızın zaten dar boğazsa kazanç yok: README'nin kendi tablosunda ≈200 Mbit/s gerçek hatta curl, aria2c ve Prism aynı hızda. "15 kata kadar hızlı" yalnız bağlantı başına kısıtlayan sunucu senaryosu için; aynı senaryoda aria2c de aynı hıza çıkıyor. Ölçümler proje sahibinin kendi makinesinde, aynı makinede (localhost) çalışan kendi test sunucusuyla ve 16 bağlantıyla yapılmış (yalnız gerçek internet satırı genel bir sunucudan); bağımsız doğrulaması yok. [RESMÎ — README ve `docs/benchmarks.md`; doğrulanmamış]
  - Proje çok yeni: depo 15.10.2026'da açılmış, altı haftada v1.2.7'ye gelmiş; commit akışındaki son commit'lerin hepsi tek hesaptan (tek bakımcı görünüyor). 35 açık kayıt var.
  - İmzasız kurulum dosyası + tarayıcı eklentisi + yerel köprü programı: işletim sistemi uyarısını elle geçmek gerekiyor. README her sürümün GitHub Actions ile bu depodan derlendiğini ve `SHA256SUMS.txt` verildiğini söylüyor; indirdiğin dosyayı bununla karşılaştırmak mantıklı. yt-dlp ve ffmpeg'i de kendisi indirip güncelliyor, yani çalışırken dışarıdan ikili dosya çekiyor.
  - "Telemetri yok" proje beyanı; bu kayıtta kod okunarak doğrulanmadı.
  - Flatpak / Snap tarayıcılarında eklenti uygulamayla konuşamıyor (sandbox kısıtı). [RESMÎ — README]
  - README'de komut satırı aracı ya da başka programa gömülecek kütüphane olarak sunulmuyor; masaüstü uygulaması. (`docs/benchmarks.md` motorun `prism-get` adlı bir komut satırı örneğinden söz ediyor, ama kullanıcıya dağıtılan bir araç olarak belgelenmemiş.)
  - Video indirmede yasal sorumluluk kullanıcıda; README "yalnız indirme hakkın olan içerik" diyor.

## Alternatifler

- aria2 — komut satırı, çok bağlantılı indirme (lisans bu kayıtta doğrulanmadı).
- Motrix, Gopeed — arayüzlü açık kaynak indirme yöneticileri (lisans bu kayıtta doğrulanmadı).
- [Mister Download Manager](mister-download-manager.md) — Rust, IDM benzeri.
- [Ghost Downloader 3](ghost-downloader-3.md) — çok protokollü, Android'de de var.
- Internet Download Manager — ücretli, kapalı kaynak, yalnız Windows; depo açıklaması Prism'i bunun alternatifi olarak tanıtıyor.

## Projelerle ilgisi

Büyük dosya indiren araçlar için desen: bitiren bağlantının en büyük kalan parçayı ikiye bölmesi, diske işlendikten sonra ilerleme kaydı ve `If-Range` ile güvenli sürdürme.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh, 24.11.2026); 27.11.2026'da okundu. Gönderideki iddialar README ile büyük ölçüde örtüşüyor; tek düzeltme: "her dosyayı 32 parçaya böler" değil, **en çok** 32 bağlantı açar ve parçaları indirme sırasında dinamik olarak böler. Depo adı gönderide geçmediği için GitHub aramasıyla bulundu: "prism download manager" + Rust sorgusunda açıklaması iddiayla aynı olan (32 bağlantı, çökmeye dayanıklı sürdürme) ve yıldızı olan tek depo bu; aynı adlı diğer sonuç 1 yıldızlı bir kopya.

## Kaynaklar

- [Prism GitHub README](https://raw.githubusercontent.com/FortoGraphy/prism-download-manager/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/FortoGraphy/prism-download-manager/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/FortoGraphy/prism-download-manager/commits/main.atom) — son commit 26.11.2026 [RESMÎ]
- [Sürüm akışı](https://github.com/FortoGraphy/prism-download-manager/releases.atom) — v1.2.7, 26.11.2026 [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/FortoGraphy/prism-download-manager) — yıldız, çatal, oluşturulma tarihi, depo açıklaması [RESMÎ]
- [docs/benchmarks.md](https://raw.githubusercontent.com/FortoGraphy/prism-download-manager/main/docs/benchmarks.md) — ölçüm yöntemi [RESMÎ]
- [Proje sitesi](https://prismdl.site/) [RESMÎ] (bu kayıtta ayrıca okunmadı)

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
