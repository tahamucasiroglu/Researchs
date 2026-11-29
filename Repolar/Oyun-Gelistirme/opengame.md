# OpenGame (nexu-io/opengame)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (birkaç günlük proje)

| Künye | |
|---|---|
| Bağlantı | [github.com/nexu-io/opengame](https://github.com/nexu-io/opengame) |
| Kategori | Oyun geliştirme (kodlama ajanına oyun üretme, test ve yayın araçları veren stüdyo) |
| Lisans | Apache-2.0 (uygulama). Gömülü parçalar kendi lisanslarında (Three.js MIT, KayKit karakterleri CC0, Higgsfield becerileri MIT…) |
| Ücret | Yazılım ücretsiz; ajan ve medya modeli kullanımı kendi hesabından (BYOA / BYOK). Aynı ekibin ücretli model aboneliği (OpenDesign Go) isteğe bağlı |
| Yerel mi | Yerel (Studio + stdio MCP) · Git, Git LFS, npm, Node.js 22.18+ (CI 26.11.1'e sabit), başsız test için Chrome; web paylaşım bağlantısı buluttan |
| Popülerlik | ≈3,4k yıldız, 517 fork (29.11.2026) |

## Ne yapar

Claude Code, Codex, DeepSeek TUI gibi yerel kodlama ajanlarına bir oyun stüdyosunun araçlarını verir: oyun taslağı oluşturma, dosya yazma, mantık doğrulama, denge simülasyonu, başsız tarayıcıda oynama testi, kapak görseli ve tanıtım videosu. Oyunlar HTML5 / Canvas / Three.js kaynak kodudur. Örnek (README'deki istemlerden): ajana "Lantern Hop şablonunu siberpunk yağmur şehrinde bir kedi koşucusuna çevir; çift zıplama fiziğini ve sonsuz puan döngüsünü koru, tilkiyi neon kediyle değiştir, yeni kapak ve synthwave müzik üret, doğrula, oynayarak test et" dersin; ajan şablonu çatallar, görünümü değiştirir ve otomatik denetimlerden geçirir. [RESMÎ — README]

Depoda `templates/games/` altında 25 oynanabilir şablon var (3B yarış, voxel nişancı, anime bulmaca, piksel platform, 9:16 dikey mini oyunlar). [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Boş bir istemden cilalı oyun çıkarmak her model için zordur. OpenGame **doğrulanmış oyun mühendisliğini** (kontroller, fizik, kazanma / kaybetme kuralları) **tema ve görsel yönden** ayırır: çalışan bir şablondan başlayıp karakterleri, paleti ve müziği değiştirirsin, kurallar bozulmaz. Ayrıca ajanın "kod yazdım, umarım çalışır" demesini engelleyen bir doğrulama döngüsü dayatır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Oyun kod olarak:** her oyun `index.html`, deterministik `logic.js`, 3B için depoya gömülü Three.js ve tasarım belgelerinden (`design/plan.md`, `design/style.md`, `design/assets.csv`, `design/verification.md`) oluşur.
- **12 MCP aracı** (`openmotion_game_*` ad alanı; kardeş proje OpenMotion ile ortak): oluşturma, okuma, toplu dosya yazma (oyun başına 100 metin dosyası / 8 MiB), doğrulama, simülasyon, oynama testi, kapak, tanıtım videosu, durum, yayın.
- **Doğrulama döngüsü:** (1) statik denetim + 50 tiklik duman testi; (2) tarayıcısız üç kademeli denge simülasyonu: usta rota kazanmalı, zayıf rota zorlanmalı, hareketsiz oyuncu kaybetmeli; (3) başsız Chromium'da 1–4 istemciyle gerçek klavye / fare / dokunma girdisi, 390×844 mobil yerleşim, konsol ve ağ hatası denetimi; (4) 1280×720 kapak yakalama; (5) üç adet 5 saniyelik gerçek oynanış klibinden ≈19 saniyelik MP4 tanıtım.
- **Model Gateway (BYOK):** kapak ve hareketli grafik (sprite) için görsel modelleri, müzik, seslendirme, kısa ara sahne için video modelleri. Anahtar yoksa prosedürel Canvas / SVG görseller ve Web Audio ile sentezlenmiş ses kullanılır; ses efektleri her durumda kodla üretilir.
- **Beceri:** `opengame` giriş becerisi + `openmotion-game` iş akışı ve 18 başvuru el kitabı (tür ve çekirdek döngüler, 3C, oyun hissi, animasyon, oynanabilir reklam, kalite kapıları). El kitaplarının bir kısmı Higgsfield AI Skills'ten (MIT) uyarlanmış.
- Studio arayüzü React 19 + TypeScript + Vite; tanıtım videosu hattı Hyperframes'e dayanır.

## Kurulum / kullanım

```bash
# Beceriyi ajana kur
npx skills add https://github.com/nexu-io/opengame/tree/skills --skill opengame

# Studio'yu kaynak koddan çalıştır
git -c filter.lfs.process= -c filter.lfs.smudge= -c filter.lfs.required=false clone --depth 1 --single-branch --branch main https://github.com/nexu-io/opengame.git
cd opengame
git lfs install --local --skip-smudge
npm ci
npm run build:studio
npm start
```

Ajan bağlantısı stdio MCP ile: `node --experimental-strip-types /absolute/path/to/opengame/mcp.ts`, veri klasörü `MOTION_DATA_DIR` ile depo dışında tutulur. Bir şablonu oynatmak ya da çatallamak varlıklarını ilk kullanımda indirir; README çevrimdışı çalışan olarak Tidebreaker'ı anar.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kısa tarayıcı oyunu, dikey mini oyun ya da oynanabilir reklam prototipi; hazır şablonu yeniden giydirme; ajanla oyun üretiminde otomatik test döngüsünün (deterministik simülasyon + başsız oynama testi) nasıl kurulduğunu incelemek.
- **İşe yaramaz / sınırlar:**
  - **Platform yayını bugün yok.** README'nin tablosunda WeChat Mini Games, Douyin, TikTok, Xiaohongshu ve itch.io / Poki / CrazyGames için paketleme "Roadmap (In Progress)" sütununda; bugün olan, elle sarmalanacak temiz HTML5 dışa aktarımı, yerel katalog ve OpenDesign Cloud üzerinden web paylaşım bağlantısıdır. README'nin giriş paragrafındaki "yayın yollarını bağla" ifadesi bu tabloyla çelişir. [ÇELİŞKİLİ — README girişi ile yol haritası tablosu]
  - Şablon sayısı tutarsız: README "25 yerleşik şablon" derken deponun GitHub açıklaması "100+ viral oyun" diyor; "en kârlı 100 mini oyun şablonu" README'de yol haritası maddesidir. [ÇELİŞKİLİ]
  - "AAA kalitesinde 3B", "yapay zekâ ajanları için Unity ve Unreal", "ilk süper oyun ajanı" pazarlama dilidir; çıktılar tarayıcıda çalışan küçük Three.js / Canvas oyunlarıdır, konsol ya da masaüstü motor projesi değil. [TAHMİN — README'deki şablon tanımlarından çıkarım]
  - "Para kazandıran oyun" söylemi doğrulanabilir gelir verisine dayanmıyor; oynanabilir reklam kipi yalnızca tek dosyalı HTML ve mağaza çağrısı üretir, reklam ağı paketleme ön ayarları yol haritasında.
  - Depo 25.11.2026'da açılmış, yani bu kayıt yazılırken dört günlük; ≈3,4k yıldız, 83 açık issue / pull request, sürüm (release) yok. Araç adları hâlâ `openmotion_game_*`; proje OpenMotion kod tabanından ayrılmış görünüyor ve hızlı değişmesi beklenir. [TAHMİN — depo verisinden çıkarım]
  - "Web paylaşım bağlantısı" yerel medya adreslerini yeniden yazıp varlıkları üçüncü taraf buluta yükler; gizli içerik için uygun değildir.
  - Görsel, müzik ve ses kalitesi bağlanan ücretli modellere bağlıdır; anahtarsız kipte her şey prosedüreldir.
  - Bilinen oyunlara ya da karakterlere benzeyen "yeniden giydirme"ler telif ve marka sorunu doğurabilir; şablonların mekaniği serbest olsa da başkasının fikrî mülkiyetini kullanmak serbest değildir. [TAHMİN — genel hukuki değerlendirme, hukuki tavsiye değildir]

## Alternatifler

- [goofyfish](goofyfish.md) — tek HTML dosyalı küçük çöp adam oyunları ve Claude Code becerisi; çok daha dar ama sade. MIT.
- [Estella](../3B-Grafik/estella.md) — ajanın görsel editörü sürdüğü 2B/3B oyun motoru; motor Apache-2.0, editör kapalı.
- [Crucible](../3B-Grafik/crucible.md) — ajanın sürdüğü web 3B motoru; MIT.
- Phaser, Three.js — ajan olmadan doğrudan kullanılan tarayıcı oyun / 3B kütüphaneleri (Three.js MIT; Phaser lisansı bu kayıtta doğrulanmadı).
- Godot, Unity — tam oyun motorları; OpenGame bunların yerini tutmaz (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Tarayıcıda çalışan küçük oyun ya da oynanabilir reklam üreten projelerde hem hazır şablon kaynağı hem de ajan çıktısını otomatik sınayan bir doğrulama hattı örneği.

## Keşif kaynağı

Instagram gönderisi (@githubsignals), 26.11.2026; 29.11.2026'da okundu. Gönderideki iddiaların çoğu (kodlama ajanını oyun stüdyosuna çevirme, 3B / anime / piksel oyun, sanat-müzik-ses, 25 şablon, headless oyun testi) README ile örtüşüyor; "TikTok / WeChat yayın yolları" README'de henüz yol haritası maddesi.

## Kaynaklar

- [OpenGame GitHub README](https://raw.githubusercontent.com/nexu-io/opengame/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/nexu-io/opengame/main/LICENSE) — Apache-2.0 [RESMÎ]
- [Commit akışı](https://github.com/nexu-io/opengame/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/nexu-io/opengame) — oluşturulma 25.11.2026, açıklama, yıldız ve fork sayısı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
