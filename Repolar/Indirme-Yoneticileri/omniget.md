# OmniGet (tonhowtf/omniget)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/tonhowtf/omniget](https://github.com/tonhowtf/omniget) |
| Kategori | İndirme yöneticisi (video / müzik / kurs indirici + kodlama ajanları için yerel MCP sunucusu) |
| Lisans | GPL-3.0 (kod); maskot görselleri ayrı: ticari kullanım ve değiştirilmiş dağıtım yasak |
| Ücret | Ücretsiz; hesap gerekmez |
| Yerel mi | Yerel masaüstü uygulaması · Windows 10/11, macOS 10.15+, Linux (x86_64) |
| Popülerlik | ≈14,7k yıldız, ≈1,3k fork (27.11.2026) |

## Ne yapar

Bağlantı yapıştırılınca video, ses, galeri, torrent ya da doğrudan dosya indiren bir masaüstü programı; aynı zamanda Claude Code, Codex, Cursor, Gemini CLI gibi kodlama ajanlarının bu indiriciyi ve bilgisayardaki başka araçları kullanabilmesi için yerel bir MCP sunucusu. Örnek: bir oynatma listesinin adresini verirsin, kaliteyi seçersin, dosyalar seçtiğin klasöre iner; ya da ajana "şu 12 bağlantıyı kuyruğa al, bitince hangileri hata verdi söyle" dersin, ajan aynı kuyruğu MCP araçlarıyla yönetir. Satın alınmış çevrim içi kursları kendi oturumunla sırayla indirip yerleşik oynatıcıda modül / ders düzeninde izletir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

README'ye göre proje, insanların parasını ödediği kursların çevrimdışı kopyasını saklaması için başladı; bugün ana vurgu "kodlama ajanına kendi bilgisayarında, kendi oturum açılmış hesaplarınla çalışan bir araç kutusu vermek". yt-dlp, FFmpeg, aria2 ve gallery-dl'i terminal, Python ya da PATH ayarı olmadan kullanmak isteyenlere de hitap eder. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Yığın:** Rust + Tauri, arayüz Svelte. İndirme için yt-dlp, gallery-dl, aria2, FFmpeg; README ayrıca librqbit, grammers ve whisper.cpp'yi dayandığı bileşenler arasında sayar ama görevlerini yazmaz (sırasıyla torrent, Telegram ve yazıya dökme / dikte için kullanıldıkları bu kütüphanelerin ne olduğundan çıkarımdır [TAHMİN]). yt-dlp, FFmpeg, aria2 ve gallery-dl'i kendisi kurup günceller, kullanmadan önce özetlerini (hash) denetlediğini söyler.
- **Site desteği:** YouTube, Instagram, TikTok, X, Reddit, Bilibili, Twitch, Vimeo için kendi çıkarıcıları; geri kalan için yt-dlp'nin desteklediği her site. 4K'ya kadar video; ses M4A, MP3, Opus, FLAC, WAV. Ayrıca magnet / `.torrent`, parçalı doğrudan indirme, HLS akışı ve canlı yayın kaydı.
- **Kuyruk:** sürdürme, bekleyerek yeniden deneme, site başına kural, takip edilen kanallar; yeniden başlatmada kuyruk korunur. Chrome, Edge, Brave ve Firefox eklentisi sayfayı ya da medyayı oturum bilgisiyle programa gönderir.
- **MCP sunucusu:** `http://127.0.0.1:47720/mcp` adresinde HTTP üzerinden MCP (47720–47729 arası port dener). Her bağlantının ayrı belirteci (token) ve işaretlenen izinleri var; yalnız stdio destekleyen istemciler için `omniget-mcp` köprüsü gelir. Araç grupları: indirme, yerleşik tarayıcıyı sürme, dönüştürme, klasörü tek prompt dosyasına çevirme, sayfa kazıma, port / JSON / JWT / hash yardımcıları, bağlı sohbet ve sosyal akışları okuma-yanıtlama, sistem temizliği planı.
- **Onay modeli:** sunucu yalnız `127.0.0.1`'i dinler, web sayfalarından gelen istekleri reddeder; yeni bağlantı, temizlik ve Telegram hesabına yazma her zaman uygulama penceresinde tıklama bekler. Diğer hesaplarda mesaj / gönderi yazma için "Ask me first" seçeneği **varsayılan olarak kapalıdır**. Çerez, belirteç ve anahtarların ajana döndürülmediği belirtiliyor.
- **Ek modüller:** Canvas (birden çok ajanı yan yana terminallerde çalıştırma), oynatıcılar, okuyucu, dönüştürücü, PDF, arka plan silme, dikte, sistem temizleyici, tepsi paneli.

## Kurulum / kullanım

Kurulum dosyaları [getomniget.com/download](https://getomniget.com/download) üzerinden (her dosyanın SHA-256'sı listelenir): Windows `.exe` / taşınabilir `.exe` / `.msi`, macOS `.dmg` (Apple Silicon ve Intel) ya da Homebrew, Linux `.deb` / `.rpm` / `.AppImage`. Komut satırı aracı her sürümle gelir: [RESMÎ — README]

```bash
omniget-cli info <url>
omniget-cli download <url> -q 1080 -o ~/Videos
omniget-cli batch links.txt -m 3
```

Kaynaktan derleme (Rust, Node.js, pnpm):

```bash
pnpm install
pnpm tauri dev
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** yt-dlp / gallery-dl / aria2'yi tek arayüzde, kurulumla uğraşmadan kullanmak; kendi hesabınla erişebildiğin kursların çevrimdışı kopyasını almak; bir kodlama ajanına indirme ve dönüştürme işlerini yaptırmak.
- **İşe yaramaz / sınırlar:**
  - DRM ya da ödeme duvarı aşmaz; kopya korumalı dersler "Protected" işaretlenip atlanır. Telif ve platform kullanım koşullarının sorumluluğu kullanıcıdadır. [RESMÎ — README]
  - Yalnız bir indirici değil: sohbetleri okuma, hesaplara yazma, dosya ve süreç yönetimi gibi geniş yetkileri bir ajana açabilen bir program. İzinler bağlantı başına işaretlenir, ama hesaplara yazma onayı varsayılan olarak kapalı; bu izinler verilecekse açılmalı. Ajanın okuduğu sayfadaki gizli talimatlar (prompt injection) bu yetkilerle birleşince risk büyür. [TAHMİN]
  - README, sürümlerin ücretli kod imzalama sertifikası olmadan çıktığını, SmartScreen / Gatekeeper uyarısı ve bazı antivirüslerde yanlış alarm görülebileceğini söylüyor; aynı README'de SignPath ile ücretsiz imzalama politikası da yer alıyor. İmzanın hangi sürümlerde geçerli olduğu bu kayıtta doğrulanmadı. [ÇELİŞKİLİ]
  - Depo Şubat 2026'da açılmış, 1.0.0 sürümü 18.11.2026 tarihli; kapsam çok geniş (onlarca modül) ve hızlı değişiyor. Commit'lerde birkaç katkıcı görünse de sürümleri tek kişi onaylıyor. [RESMÎ — README, depo verisi]
  - GPL-3.0: kodu kendi ürününe katarsan türev işin de GPL-3.0 olmalı. Maskot (Loop) çizimleri bunun dışında: README'ye göre özgün görseller ticari amaçla kullanılamaz ve değiştirilerek yeniden dağıtılamaz. Benzer adlı fork'lar var; README resmî derlemelerin yalnız bu depodan ve getomniget.com'dan geldiğini belirtiyor.
  - "Telemetri yok", "sırlar ajana dönmez" gibi iddialar README beyanıdır; bu kayıtta kaynak koddan doğrulanmadı.

## Alternatifler

- [yt-dlp](https://github.com/yt-dlp/yt-dlp) — OmniGet'in de kullandığı komut satırı indirici; arayüz istemeyen için doğrudan çözüm (lisans bu kayıtta doğrulanmadı).
- [Ghost Downloader 3](ghost-downloader-3.md) — çok protokollü indirme yöneticisi, GPL-3.0; ajan / MCP tarafı yok.
- [Mister Download Manager](mister-download-manager.md) — Rust, IDM benzeri.
- [N_m3u8DL-RE](n-m3u8dl-re.md), [Streamlink](streamlink.md) — yalnız akış / canlı yayın kaydı için.

## Projelerle ilgisi

Video ya da ses indirip işleyen araçlar ve bir masaüstü uygulamasını MCP sunucusu olarak ajanlara açmak isteyen projeler için örnek: bağlantı başına belirteç, izin kutuları ve uygulama penceresinde insan onayı deseni.

## Keşif kaynağı

Instagram gönderisi (@gittrend.io, 24.11.2026); 27.11.2026'da okundu. Gönderideki "ücretsiz, Rust + Tauri, GPL-3.0, video / sosyal medya / torrent / kurs indirir, oynatır, okur, yazıya döker" iddiaları README ile örtüşüyor (yazıya dökme README'de yalnız Claude Code eklentisi ve "Dictation" aracı olarak geçiyor); ancak "1.800+ site" sayısı README'de geçmiyor (yalnız "yt-dlp'nin desteklediği her site" deniyor) ve gönderi, README'nin bugün öne çıkardığı asıl kısmı, yani ajanlara hesap ve bilgisayar erişimi veren MCP sunucusunu anlatmıyor.

## Kaynaklar

- [OmniGet GitHub README](https://raw.githubusercontent.com/tonhowtf/omniget/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/tonhowtf/omniget/main/LICENSE) — GNU GPL v3 [RESMÎ]
- [Commit akışı](https://github.com/tonhowtf/omniget/commits/main.atom) — son commit 27.11.2026 [RESMÎ]
- [Sürüm akışı](https://github.com/tonhowtf/omniget/releases.atom) — v1.0.0 ve v1.0.1 18.11.2026, en yeni v1.0.2 [RESMÎ]
- [Depo sayfası](https://github.com/tonhowtf/omniget) — yıldız / fork sayısı, oluşturulma tarihi 11.02.2026 [RESMÎ]
- [getomniget.com](https://getomniget.com/) — resmî site ve indirme sayfası (bu kayıtta ayrıca okunmadı) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
