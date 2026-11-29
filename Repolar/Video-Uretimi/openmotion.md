# OpenMotion (nexu-io/openmotion)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (hızlı değişiyor)

| Künye | |
|---|---|
| Bağlantı | [github.com/nexu-io/openmotion](https://github.com/nexu-io/openmotion) |
| Kategori | Video üretimi (referans videoyu HTML ile yeniden kuran ajan stüdyosu) |
| Lisans | Apache-2.0 (uygulama). Üçüncü taraf kod, şablon, medya, font ve modeller kendi lisanslarında |
| Ücret | Yazılım ücretsiz; ajan ve medya modeli kullanımı kendi hesabından (BYOA / BYOK). Aynı ekibin ücretli model aboneliği (OpenDesign Go) isteğe bağlı |
| Yerel mi | İkisi: varsayılan bağlantı barındırılan Cloud MCP (OAuth); kaynak koddan yerel çalıştırma da var · Node.js, Chrome / Chromium, FFmpeg / FFprobe |
| Popülerlik | ≈17,5k yıldız, ≈1,8k fork (29.11.2026) |

## Ne yapar

Bir referans videoyu (dosya ya da sosyal medya bağlantısı) çekim çekim çözümleyip aynı kurguyu kendi marka varlıklarınla HTML / CSS / JavaScript olarak yeniden kuran açık kaynak "ajanlı video stüdyosu"dur. Sonuç Studio'daki zaman çizelgesinde elle ya da ajanla düzenlenir ve aynı projeden MP4 alınır. Örnek (kurgusal): ajana bir ürün tanıtım videosu verip "açılış kancasını ve kamera ritmini koru; logoyu, arayüzü ve metinleri bizim malzememizle değiştir" dersin; ajan çekim sırasını `Motion.md` dosyasına yazar, sahneleri HTML olarak kurar, Studio'da orijinalle yan yana karşılaştırır ve dikey bir MP4 çıkarır. [RESMÎ — README]

README kendini "Claude Motion ve CapCut'ın açık kaynak alternatifi" diye tanıtır; bu bir pazarlama konumlandırmasıdır, özellik eşdeğerliği doğrulanmadı.

## Ne çözer (ne için yazıldı)

Beğenilen bir videonun hareket dilini (kanca, çekim sırası, geçişler, tempo) kopyalamadan, düzenlenebilir kaynak olarak yeniden üretmek; kapalı bir kurgu servisine bağlanmadan kendi ajanın ve kendi API anahtarlarınla çalışmak. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Video kod olarak:** sahneler, tipografi, geçişler ve zamanlama HTML / CSS / JS + GSAP ile yazılır; çekilmiş görüntü, üretilmiş klip, müzik ve dış ses kompozisyonun içinde medya olur. Kompozisyon ve render temeli HeyGen'in Hyperframes projesidir (0.9.7 sürümüne sabitlenmiş); Chromium + Puppeteer Core kareleri çizer, FFmpeg MP4'e çevirir, FFprobe çıktıyı denetler.
- **Motion.md:** çekim sırası, zamanlama, geçişler ve değiştirilebilir varlıklar için Markdown biçimi; "Brand Kit" bölümü kimliği ve onaylı ürün bilgilerini tutar. Çevrimiçi kitaplıkta 300'den fazla Motion.md rehberi olduğu söyleniyor.
- **BYOA:** 22 yerel ajan listeleniyor (Claude Code, Codex, WorkBuddy, Cursor, Gemini CLI, OpenCode, Aider…). Bağlantı Skills + MCP ile, kabuk erişimi olan ajanlarda CLI ile.
- **BYOK / Model Gateway:** görsel, video, müzik ve TTS için kendi sağlayıcı anahtarların (fal.ai, Atlas Cloud, Codex Image); anahtarlar proje dosyalarının dışında, serviste tutulur.
- **Studio:** React 19 + TypeScript + Vite arayüz; yerel Node.js servisi oturumları, varlıkları, sürümleri ve dışa aktarma işlerini yönetir. Proje araçları üzerinden yapılan düzenlemeler sürüm denetiminden geçer (eski bir istek yeni işi ezemez).
- Platforma otomatik yayın yok: her en-boy oranı için ayrı kompozisyon yazılır, MP4 elle yüklenir. Kanal bağlantıları, zamanlanmış yayın ve performans geri bildirimi "planlanıyor".

## Kurulum / kullanım

```bash
# Ajana beceriyi kur (yalnızca talimatları kopyalar; MCP'yi bağlamaz)
npx skills add nexu-io/openmotion --skill openmotion
# Sonra ajana: "Use OpenMotion to connect Cloud MCP, then help me make a video."

# Depoyu yerelde çalıştırma
git -c filter.lfs.process= -c filter.lfs.smudge= -c filter.lfs.required=false clone --depth 1 --single-branch --branch main https://github.com/nexu-io/openmotion.git
cd openmotion
npm ci
npm run build:studio
npm start
```

`npm start` çıktısındaki `studioUrl` açılır, **Template library** seçilir. Yerel ajana bağlamak için stdio MCP girdisi `mcp.ts` dosyasını gösterir; projeler ve anahtarlar `MOTION_DATA_DIR` ile depo dışında tutulur. ChatGPT eklenti pazarından tek tıkla kurulum da var.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Hareketli grafik ağırlıklı ürün tanıtımı, açıklayıcı, konuşan kafa videosuna altyazı ve ek ekran; bir şablonu marka kimliğiyle uyarlamak; Shorts / Reels / TikTok için dikey sürüm çıkarmak.
- **İşe yaramaz / sınırlar:**
  - "Yerel ve kendi anahtarın" söylemine karşın README'nin varsayılan bağlantı yolu barındırılan Cloud MCP'dir (OAuth 2.1); yerel kaynak / npm kurulumu "legacy" diye arşivlenmiş ve "yayımlanan npm sürümleri bu kodun gerisinde kalabilir" deniyor. Tam yerel çalışma isteyen, depoyu kaynak koddan çalıştırmalıdır.
  - Node sürümü README'de tutarsız: rozet "Node.js 22.18+", metin "Node.js 26.11.1" diyor. [ÇELİŞKİLİ]
  - MCP araç sayısı da README içinde tutarsız (bir yerde 22, bir yerde 18 ad, şemada 9 proje aracı); belge koda yetişemiyor. [ÇELİŞKİLİ]
  - Referans videoyu "yeniden kurmak" telif ve marka riskini ortadan kaldırmaz: başkasının videosunun kurgusunu, yazılarını ya da marka öğelerini fazla yakından taklit etmek sorun çıkarabilir. Şablon kitaplığındaki örnekler tanınmış markaların ve içerik üreticilerinin videolarına dayanıyor; README de paylaşımda yalnızca yeniden dağıtılabilir varlıkların eklenmesini istiyor. [TAHMİN — genel hukuki değerlendirme, hukuki tavsiye değildir]
  - Görsel / video / müzik / ses üretimi ücretli üçüncü taraf modellere gider; "ücretsiz" olan yalnızca yazılımdır.
  - Sosyal medya bağlantısını ajan açamazsa klibi ve zaman kodlarını elle vermek gerekir.
  - Depo `nexu-io/html-anything` adından yeniden adlandırılmış (eski uygulama `legacy` dalında); Mayıs 2026'da açılmış olsa da OpenMotion olarak ilk sürüm 0.1.0, 17.11.2026. Yıldız sayısı README rozetinde 09.11.2026 için 9,5k iken 29.11.2026'da ≈17,5k; bu kadar hızlı artış olgunluk göstergesi sayılmamalı. [TAHMİN — depo verisinden çıkarım]
  - "300+ Motion.md" ve "22 ajan" sayıları README'nin beyanıdır; tek tek doğrulanmadı.

## Alternatifler

- [rea-video](rea-video.md) — videoyu çekim çekim çözümleyip yeniden yapım planı yazar; OpenMotion README'si bunu referans çözümleme kaynağı olarak anıyor. Apache-2.0.
- [ReelMimic](reelmimic.md) — referansın temposundan özgün 2B animasyon.
- [cinecode](cinecode.md) — referans yerine fikirden başlayan, kodla çizilmiş film becerisi; MIT.
- [Remotion Agent Skills](remotion-skills.md) — React tabanlı kodla video.
- Hyperframes (heygen-com/hyperframes) — OpenMotion'ın üzerine kurulduğu HTML'den video motoru; kardeş proje OpenGame'in README'sine göre Apache-2.0 (bu kayıtta ayrıca doğrulanmadı).
- CapCut — kapalı, şablonlu kurgu uygulaması.

## Projelerle ilgisi

Marka kimliğiyle seri kısa video üreten projelerde "referans → Motion.md → düzenlenebilir HTML proje → MP4" hattı; ayrıca Motion.md, bir videonun kurgusunu ajanlar arasında taşınabilir metin olarak tarif etme deseni olarak kendi başına yararlı.

## Keşif kaynağı

Instagram gönderileri (@githubsignals, 27.11.2026 ve @githunt.sh, 27.11.2026); 29.11.2026'da okundu. Gönderilerdeki iddialar (referans videoyu parçalayıp marka varlıklarıyla kodla yeniden kurma, kendi ajanın ve anahtarların, Shorts / Reels / TikTok için MP4, "Claude Motion ve CapCut alternatifi") README ile örtüşüyor; README'nin varsayılan yolunun bulut MCP olduğu gönderilerde geçmiyor.

## Kaynaklar

- [OpenMotion GitHub README](https://raw.githubusercontent.com/nexu-io/openmotion/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/nexu-io/openmotion/main/LICENSE) — Apache-2.0 [RESMÎ]
- [Commit akışı](https://github.com/nexu-io/openmotion/commits/main.atom) — son commit 27.11.2026 [RESMÎ]
- [Sürümler](https://github.com/nexu-io/openmotion/releases) — 0.2.1, 21.11.2026; 0.1.0, 17.11.2026 [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/nexu-io/openmotion) — oluşturulma 11.05.2026, yıldız ve fork sayısı [RESMÎ]
- [OpenMotion sitesi](https://open-design.ai/motion/) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
