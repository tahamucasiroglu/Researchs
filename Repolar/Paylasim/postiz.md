# Postiz (gitroomhq/postiz-app)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/gitroomhq/postiz-app](https://github.com/gitroomhq/postiz-app) |
| Kategori | Sosyal medya paylaşımı (zamanlama, otomasyon, analiz) |
| Lisans | **AGPL-3.0**; README: "We do not gate features or limit the license" |
| Ücret | Kendin barındırırsan ücretsiz; bulut sürümü ücretli (plan ayrıntısı bu kayıt için doğrulanmadı) |
| Yerel mi | İkisi · kendi sunucunda ya da bulut |
| Popülerlik | ≈42,3k yıldız (25.11.2026) |

## Ne yapar

Çok sayıda sosyal hesabı tek yerden yönetir: paylaşım zamanlama, otomasyon ve analiz. README'de doğrulanan özellikler: AI Copilot, yapay zekâ ile görsel ve video, "AI video clipping" (bulutta aylık dakika kotasıyla; kendin barındırmada kendi sağlayıcı anahtarın ve ek yapılandırmayla), MCP, CLI ve Claude / ChatGPT / Codex / Cursor bağlayıcıları, N8N / Make.com / Zapier otomasyonu. Instagram ve TikTok README'de var; tam platform listesi tek tek doğrulanmadı. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Birden çok platformda hesabı tek panelden zamanlamak ve yapay zekâ ajanlarının MCP üzerinden paylaşım yapabilmesi.

## Nasıl çalışır

İş akışları Temporal ile (README teknoloji listesi). Diğer yığın ayrıntıları (Next.js, NestJS, Prisma, PostgreSQL, Redis) bu kayıt için doğrulanmadı. README'deki önemli uyarı: kendin barındırırsan her platformda **kendi geliştirici uygulamanı** açıp onaydan geçirmen gerekir ("Meta, YouTube, TikTok can take weeks"). [RESMÎ — README]

## Kurulum / kullanım

README'deki Docker kurulum belgesiyle kurulur; ardından her platform için geliştirici uygulaması ve anahtarları girilir. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kendi hesaplarını ya da ekibinin hesaplarını tek panelden zamanlamak; ajanların MCP ile paylaşım planlaması.
- **İşe yaramaz / sınırlar:** AGPL-3.0: kodu kapalı bir ürüne ya da değiştirilmiş haliyle ağ hizmetine almak kaynak açma yükümlülüğü getirir, MIT bir projeye kopyalanamaz; kendin barındırmada platform onayları uzun sürer.

## Alternatifler

- Upload-Post, WoopSocial — paylaşımı API olarak satan aracı servisler (klip araçlarının çoğu bunları kullanıyor).
- Buffer, Hootsuite — kapalı, ücretli.

## Projelerle ilgisi

Çok platformlu paylaşım araçları için rakip ve fikir kaynağı: platform başına kuyruk ve kalıcı iş akışı motoru, MCP/CLI ile ajan yüzeyi, RSS'ten otomatik paylaşım; kod AGPL olduğu için yalnız yöntem alınır.

## Keşif kaynağı

X gönderisi (@Avenoxai, "ücretli iş ortaklığı" etiketli; Postiz kurucusunun 5 M$ ARR postunu alıntılıyor — rakam doğrulanmadı), 24.11.2026; 25.11.2026'da okundu.

Yeniden karşılaşma: X gönderisi (@Avenoxai, 30.11.2026, yine "ücretli iş ortaklığı" etiketli), 1.12.2026'da okundu. Alıntılanan makale, dil modelinin JSON ile slayt metni yazdığı, bir Python/Pillow betiğinin 1080x1920 slaytları çizdiği ve Postiz'in bunları TikTok'a taslak olarak zamanladığı bir hattı anlatıyor; gönderideki kullanıcı ve müşteri sayıları doğrulanamaz. 1.12.2026'da ≈42,8k yıldız, AGPL-3.0. Hattın teknik çözümlemesi: [Three.js ile video üretimi](../../Programlama/Yapay-Zeka/kodla-video/threejs-ile-video.md).

## Kaynaklar

- [Postiz GitHub README](https://github.com/gitroomhq/postiz-app) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/gitroomhq/postiz-app/main/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/gitroomhq/postiz-app/commits/main.atom) — son commit 24.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
