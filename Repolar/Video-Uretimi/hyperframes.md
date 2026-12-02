# HyperFrames (heygen-com/hyperframes)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (çok sık sürüm: v0.10.8, 02.12.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/heygen-com/hyperframes](https://github.com/heygen-com/hyperframes) · [hyperframes.heygen.com](https://hyperframes.heygen.com/introduction) |
| Kategori | Video üretimi (HTML'den deterministik MP4 motoru + ajan becerileri) |
| Lisans | Apache-2.0 (çerçeve, CLI, beceriler). Kompozisyonda kullanılan GSAP, font, müzik, görsel kendi lisanslarında |
| Ücret | Açık kaynak çerçeve ücretsiz, render başına ücret yok; HyperFrames Studio masaüstü uygulamasında ücretsiz plan + Pro 25 $/ay (barındırılan modeller ve aylık kredi) |
| Yerel mi | İkisi: CLI ile yerel render (Node.js 22.19+, FFmpeg, başsız Chrome); isteğe bağlı bulut render, kendi AWS Lambda'n ya da barındırılan MCP bağlayıcısı |
| Popülerlik | ≈94,4k yıldız, ≈8,9k fork (02.12.2026) |

## Ne yapar

Videoyu HTML olarak tanımlarsın: her öğe (`<video>`, `<h1>`, `<audio>`) `data-start`, `data-duration`, `data-track-index` gibi niteliklerle zaman çizelgesine yerleşir; animasyon GSAP, CSS, Lottie, Three.js, Anime.js ya da WAAPI ile "geri sarılabilir" (seekable) yazılır. HyperFrames her kareyi başsız Chrome'da o zamana sarıp yakalar ve FFmpeg ile MP4 yapar; aynı girdi her seferinde aynı videoyu verir. Örnek (kurgusal): Claude Code'a beceriyi kurup "`/hyperframes` ile 10 saniyelik ürün tanıtımı yap: arka planda video, ortaya gelen başlık, hafif müzik" dersin; ajan `index.html` kompozisyonunu yazar, `npx hyperframes preview` ile tarayıcıda gösterir, `npx hyperframes render` ile MP4 çıkarır. [RESMÎ — README]

README kendini artık "açık kaynak yapay zekâ video düzenleyicisi" diye de tanıtıyor: HeyGen'in Studio uygulaması (Mac, Windows, Linux) kendi çekimini düzenleme, altyazı, podcast kurgusu ve "beğendiğin videoyu yeniden yapma" sunuyor; açık kaynak çekirdek bu uygulamanın altındaki render motoru. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Remotion'dan esinlenmiş ama React yerine düz HTML kullanır: ajanlar HTML'i zaten iyi yazar, derleme adımı yoktur (`index.html` olduğu gibi oynar), CLI varsayılan olarak etkileşimsizdir. Hareketli grafiği After Effects yerine kodla yapıp CI'da, regresyon testinde ve otomatik içerik hatlarında tekrar üretilebilir render almak için yazıldı. README'ye göre HeyGen'de üretimde kullanılıyor. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Kompozisyon:** `data-composition-id`, `data-width/height` taşıyan kök öğe; klipler iz (track) ve zaman nitelikleriyle. GSAP zaman çizelgesi `paused: true` kurulup `window.__timelines` içine kaydedilir, motor onu kareye sarar.
- **Paketler:** `hyperframes` (CLI: iskelet, önizleme, lint, render), `@hyperframes/core` (ayrıştırıcı, linter, kare adaptörleri), `@hyperframes/engine` (Puppeteer + FFmpeg ile kare yakalama), `@hyperframes/producer` (yakalama, kodlama, ses miksi), `@hyperframes/studio` (tarayıcıda zaman çizelgeli düzenleyici), `@hyperframes/player` (gömülebilir oynatıcı), `@hyperframes/shader-transitions` (WebGL geçişler), `@hyperframes/aws-lambda` (dağıtık render).
- **Beceriler (9 adet):** çekirdek set `/hyperframes` (render sözleşmesi ve iş döngüsü; önce bu okunur), `/hyperframes-cli`, `/hyperframes-registry` (≈450 hazır blok: geçiş, alt yazı, grafik, harita, 3B), `/media-use` (müzik, ses efekti, seslendirme, görsel; HeyGen ya da ücretsiz yerel araçlarla), `/reverse-any-video` (bir video dosyasını kare kare karşılaştırarak düzenlenebilir projeye çevirir), `/style-sampling` (beş hazır dizi stili). İsteğe bağlı: `/figma`, `/slideshow`, `/remotion-to-hyperframes`.
- **frame.md:** web için yazılmış `DESIGN.md` tasarım sistemini kamera için yeniden yorumlayan biçim; ajan promo videoyu bu belirteçlerle kurar.
- **Katalog:** `npx hyperframes add data-chart` gibi komutlarla blok, düzenlenebilir kaynak olarak projeye kopyalanır.
- **Paylaşım:** `npx hyperframes auth login` + `share` ile render HeyGen'in sistemine yüklenip inceleme bağlantısı alınır (çalışma alanı başına 5 ücretsiz proje); yerel render için gerekmez.

## Kurulum / kullanım

```bash
# Kodlama ajanına beceriler (önerilen; seçicide "Core Skills")
npx skills add heygen-com/hyperframes
# seçicisiz (betik / CI)
npx hyperframes skills update

# Claude Code eklentisi
claude plugin marketplace add heygen-com/hyperframes
claude plugin install hyperframes@hyperframes

# Elle, CLI ile
npx hyperframes init my-video
cd my-video
npx hyperframes preview      # tarayıcıda canlı önizleme
npx hyperframes render       # MP4'e render
```

Gereken: Node.js 22.19+ ve FFmpeg. Depoyu geliştirme için klonlayacaksan Git LFS gerekir (test referans videoları ≈240 MB); yalnız kaynak için `GIT_LFS_SKIP_SMUDGE=1 git clone https://github.com/heygen-com/hyperframes.git`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kinetik tipografi, ürün tanıtımı, açıklayıcı, veri görselleştirme ve harita animasyonu, PR / sürüm notu videosu, altyazılı sosyal medya klibi; ajanın yazdığı videoyu CI'da tekrar üretilebilir biçimde render etmek; Remotion lisansından kaçınmak isteyen ticari projeler (Apache-2.0, şirket büyüklüğü eşiği yok).
- **İşe yaramaz / sınırlar:**
  - Görüntüyü kendisi "üretmez": fotogerçekçi sahne ya da canlı çekim gerekiyorsa üretken video modeli (ücretli) ya da gerçek çekim gerekir; HyperFrames bunları kompozisyonda birleştirir.
  - Açık kaynak çekirdekle HeyGen'in ticari ürünleri (Studio Pro, bulut render, barındırılan MCP bağlayıcısı, paylaşım) aynı README'de iç içe anlatılıyor; hangi özelliğin yerel ve ücretsiz olduğu her seferinde kontrol edilmeli. Paylaşım ve bulut render içeriği HeyGen sunucularına gönderir. [TAHMİN — README'den çıkarım]
  - Çok hızlı değişiyor: günde birden fazla sürüm yayımlanabiliyor, katalogdaki başka araçlar belirli sürüme sabitliyor (ör. [OpenMotion](openmotion.md) 0.9.7). Beceriler `skills add` ile kurulunca CLI sürümünün gerisinde kalabiliyor; README bu yüzden `npx hyperframes skills update` öneriyor.
  - README örneği GSAP'ı CDN'den yüklüyor; GSAP Apache-2.0 değildir, kendi "standart" lisansıyla gelir (bu kayıtta ayrıntısı doğrulanmadı). [TAHMİN]
  - Topluluk becerileri (`hyperframes-community-skills`) README'ye göre "kullanmadan önce incele" uyarısıyla gelir.
  - Depo 10.03.2026'da açıldı; ≈94k yıldız büyük ölçüde HeyGen'in tanıtımını ve ajanla video ilgisini yansıtır, kendi başına olgunluk kanıtı değildir. [TAHMİN]

## Alternatifler

- [Remotion Agent Skills](remotion-skills.md) — React bileşenleriyle kodla video; Remotion Lisansı (büyük şirkete ücretli). README'nin kendi karşılaştırması: Remotion daha olgun bulut render (Lambda), HyperFrames derlemesiz düz HTML.
- [raea](raea.md) — tarayıcısız, GPU'da çizen motor; HyperFrames biçimindeki HTML kompozisyonlarını da çizebiliyor; FSL-1.1 (rakip ürün yasağı).
- [OpenMotion](openmotion.md) — HyperFrames üstüne kurulu, referans videoyu yeniden kuran stüdyo; Apache-2.0.
- [cinecode](cinecode.md) — HyperFrames kullanmayan, kendi başsız Chrome yakalayıcısıyla film becerisi; MIT.
- [LumReels](lumreels.md), [Hypit](hypit.md), [OpenMontage](openmontage.md) — render katmanında HyperFrames kullanan üst düzey araçlar.
- Motion Canvas, Revideo — kodla animasyon (lisansları bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Ajanın ürettiği hareketli grafik ve kısa videoları tekrarlanabilir biçimde render eden projelerde temel motor; "video = HTML + zaman nitelikleri" sözleşmesi, ajan dostu bir video biçimi tasarlamak için de iyi bir örnek.

## Keşif kaynağı

Instagram gönderisi (@open.source.trend), 02.10.2026; gönderide depo adı yoktu, HeyGen'in heygen-com/hyperframes deposu olduğu içerikten çıkarıldı. 02.12.2026'da okundu. Gönderideki iddia (HTML/CSS + animasyonla deterministik MP4, CLI ya da ajanla, Claude Code / Cursor için) README ile örtüşüyor.

## Kaynaklar

- [HyperFrames GitHub README](https://raw.githubusercontent.com/heygen-com/hyperframes/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/heygen-com/hyperframes/main/LICENSE) — Apache-2.0 [RESMÎ]
- [Sürümler](https://github.com/heygen-com/hyperframes/releases) — v0.10.8, 02.12.2026 [RESMÎ]
- [Commit akışı](https://github.com/heygen-com/hyperframes/commits/main.atom) — son commit 02.12.2026 [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/heygen-com/hyperframes) — oluşturulma 10.03.2026, yıldız ve fork sayısı [RESMÎ]
- [HyperFrames belgeleri](https://hyperframes.heygen.com/introduction) [RESMÎ]
- [HyperFrames vs Remotion](https://hyperframes.heygen.com/guides/hyperframes-vs-remotion) [RESMÎ — üreticinin kendi karşılaştırması]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
