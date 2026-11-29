# Claude SEO (AgriciDaniel/claude-seo)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (v2.6.3)

| Künye | |
|---|---|
| Bağlantı | [github.com/AgriciDaniel/claude-seo](https://github.com/AgriciDaniel/claude-seo) |
| Kategori | Ajan araçları (Claude Code içinde uzman alt ajanlarla SEO denetimi yapan eklenti / beceri) |
| Lisans | MIT (`/seo flow` komutundaki FLOW çerçevesi istemleri CC BY 4.0) |
| Ücret | Ücretsiz; Claude Code planı gerekir. Bazı isteğe bağlı uzantılar ücretli üçüncü taraf hizmet hesabı ister; üyelere özel ayrı bir "Pro" sürüm de var |
| Yerel mi | Yerel (Claude Code 1.0.33+, Python 3.11–3.14, başsız Chromium); incelenen sayfa içeriği Claude modeline gider. Raporlar yerelde dosya olarak kalır |
| Popülerlik | ≈33,2k yıldız, ≈4,0k fork (29.11.2026) |

## Ne yapar

Claude Code içinde bir site adresi verilince, README'ye göre 10–15 dakikada tam bir SEO denetimi yapıp önem sırasına dizilmiş bir eylem planı çıkaran eklentidir. Teknik SEO (taranabilirlik, dizine eklenme, sitemap, robots.txt, yönlendirmeler, sayfa hızı, Core Web Vitals), içerik kalitesi (E-E-A-T), Schema.org yapısal verisi, yapay zekâ aramalarında alıntılanma hazırlığı (GEO), yerel SEO (Google İşletme Profili, yorumlar, harita paketi), e-ticaret ve çok dilli siteler denetlenir. [RESMÎ — README]

Örnek (README'deki komut): `/seo audit https://example.com` yazınca uzman ajanlar siteye paralel dağılır ve Markdown bir rapor üretir; README'deki örnek şema raporunda "3 JSON-LD bloğu, 2 kritik sorun, 5 uyarı, 18 geçen denetim, genel not B+" gibi bir özet tablo ve her kritik sorunun açıklaması yer alıyor. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

SEO denetimini elle yapmak saatler, ajansa yaptırmak haftalar sürer; SEO yazılımları aylık ücretlidir. Araç aynı denetim listesini her seferinde tutarlı biçimde çalıştırıp bulguları açıklamalı ve öncelikli vermeyi hedefler. README hedef kitleyi SEO ajansları, kurum içi SEO ekipleri ve serbest danışmanlar olarak sayar. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Yapı:** 29 alt beceri ve 20 uzman ajan; tam denetimde en çok 17 ajan paralel çalışır. (GitHub depo açıklaması "26 alt beceri + 19 alt ajan" diyor; sayılar README ile tutmuyor. [ÇELİŞKİLİ])
- **Akış:** 1) Sitenin türünü belirler (SaaS, yerel, e-ticaret, yayıncı, ajans) ve denetimleri buna göre ayarlar. 2) Ajanlar paralel dağılır. 3) Bulgular puanlanıp öncelikli plana dizilir; her öneri neye dayandığını ve işe yaradığının nasıl anlaşılacağını söyler.
- **Ajan örnekleri:** `seo-technical`, `seo-content`, `seo-schema`, `seo-sitemap`, `seo-performance`, `seo-geo`, `seo-local`, `seo-maps`, `seo-backlinks`, `seo-cluster` (SERP tabanlı anlamsal anahtar kelime kümeleme), `seo-drift` (SQLite anlık görüntüleriyle değişiklik izleme). Beş ajan Opus, kalanı Sonnet ile çalışır; model her ajanın dosyasından değiştirilebilir.
- **Yapay zekâ araması:** `/seo geo` sayfaların alıntılanmaya ne kadar elverişli olduğunu puanlar, yapay zekâ tarayıcılarının erişimini ve markanın Wikipedia, Reddit, YouTube, LinkedIn'deki varlığını inceler. `/seo agentic` ajan erişilebilirliğine bakar (llms.txt, WebMCP vb.).
- **Backlink:** `/seo backlinks` Moz, Bing ve Common Crawl verisine dayanır.
- **JavaScript siteleri:** İçerik JavaScript gerektiriyorsa sayfa başsız tarayıcıda açılır.
- **Canlı veri (isteğe bağlı):** Ücretsiz Google API'leri (PageSpeed Insights, CrUX, Search Console, GA4) `/seo google setup` ile bağlanır. Uzantılar: SE Ranking (ChatGPT, Gemini, Perplexity ve Google yapay zekâ yanıtlarında "ses payı"), Profound (LLM alıntı takibi), Bing Webmaster, Unlighthouse, Shopify, görsel üretimi.
- **Çıktı:** Markdown rapor; `/seo google report` ile PDF.

## Kurulum / kullanım

Claude Code içinde:

```bash
/plugin marketplace add AgriciDaniel/claude-seo
/plugin install claude-seo@agricidaniel-claude-seo
/seo setup
```

Elle kurulum:

```bash
# macOS / Linux
git clone --depth 1 https://github.com/AgriciDaniel/claude-seo.git
bash claude-seo/install.sh
```

```powershell
# Windows (PowerShell)
git clone --depth 1 https://github.com/AgriciDaniel/claude-seo.git
powershell -ExecutionPolicy Bypass -File claude-seo\install.ps1
```

İlk denetim:

```bash
/seo audit https://example.com           # full site audit with a prioritized plan
/seo page https://example.com/pricing    # one page, in depth
/seo geo https://example.com             # how ready you are for AI search
/seo schema https://example.com          # check and generate structured data
/seo local https://example.com           # local SEO and Google Business Profile
```

`/seo setup` kendi yalıtılmış Python ortamını ve başsız tarayıcıyı kurar; `/seo doctor` hazır olup olmadığını denetler. Kaldırma: `/plugin uninstall claude-seo@agricidaniel-claude-seo`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kendi sitenin ya da bir müşteri sitesinin hızlı ilk denetimi; bulguların gerekçeli ve öncelikli listesi; Schema.org işaretlemesi üretme/doğrulama; yapay zekâ aramalarına hazırlık denetimi; çok ajanlı bir Claude Code eklentisinin nasıl yapılandırıldığını incelemek.
- **İşe yaramaz / sınırlar:**
  - README'nin kendi karşılaştırması: Screaming Frog gibi tarayıcılar daha hızlı ve daha derin tarar, büyük SEO paketlerinin kendi backlink veritabanları vardır; bu araç onların yerini tutmaz, bulguları açıklayıp sıralar.
  - Google API anahtarı olmadan Core Web Vitals **laboratuvar tahminidir**, dizine eklenme durumu sayfadan **çıkarımdır**. Kaydırma/tıklama sonrası yüklenen içerikte sonuçlar gürültülü olabilir. [RESMÎ — README]
  - **Yapay zekâ görünürlük puanı:** Çekirdekteki `/seo geo` puanı sayfanın alıntılanmaya uygunluğunun model tarafından değerlendirilmesidir; ChatGPT/Gemini yanıtlarında gerçekten ne kadar göründüğünü ölçen "ses payı" verisi ancak ücretli hesap gerektiren SE Ranking / Profound uzantılarıyla gelir. Yapay zekâ aramalarında sıralamanın nasıl belirlendiği kamuya açık değildir; puanlar yol gösterici sayılmalı, garanti değil. [TAHMİN — README'den çıkarım]
  - Tam denetim çok sayıda ajan (beşi Opus) çalıştırır; tek sayfa denetimine göre Claude planından belirgin biçimde fazla kullanım harcar. [RESMÎ — README]
  - İncelenen sayfalar ve bağlanan veriler (ör. Search Console) Claude modeline gönderilir; müşteri verisiyle çalışırken bunun sözleşmeye uygunluğu ayrıca düşünülmelidir. [TAHMİN — genel değerlendirme]
  - Başarı kanıtı ("12 haftada 10,8K tıklama, mobil PageSpeed 99") projenin kendi sitesine aittir; tek örnek ve geliştirici beyanıdır, bağımsız doğrulama bulunamadı. Fiyat karşılaştırma tablosu README'de "örnekleme amaçlı" diye etiketli. [TAHMİN — geliştirici beyanı]
  - İki sürüm var: bu depo MIT ve ücretsiz; ücretli topluluk üyelerine yeni özelliklere erken erişimli özel bir sürüm sunuluyor. README topluluğa ve yazarın diğer ürünlerine yoğun yönlendirme içeriyor (ticari teşvik).
  - Yalnız Claude Code içindir. Commit akışındaki son 20 commit tek hesaptan (sürüm notları topluluk PR'larının birleştirildiğini söylüyor); 47 açık issue. Depo Şubat 2026'da açılmış, sık sürüm çıkıyor (v2.6.1 "güvenlik düzeltmeleri").
  - Başkasına ait siteyi denetlemek o siteye otomatik istek atmak demektir; yoğun taramada sitenin robots.txt ve kullanım koşullarına uymak kullanıcının sorumluluğundadır. [TAHMİN — genel değerlendirme]

## Alternatifler

- Screaming Frog SEO Spider — masaüstü site tarayıcısı; daha hızlı ve derin tarama, yorum/önceliklendirme yapmaz (ücretsiz sürümü sınırlı; lisans bu kayıtta doğrulanmadı).
- Google Search Console + PageSpeed Insights / Lighthouse — ücretsiz, birinci elden gerçek veri; bulguları tek planda birleştirmez.
- Ahrefs, Semrush, SE Ranking gibi SEO paketleri — kendi backlink ve anahtar kelime veritabanları; aylık ücretli.
- ChatGPT SEO (aynı yazarın deposu) — benzer akışın ChatGPT içindeki karşılığı (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Yayına alınmış her web sitesi ya da içerik projesinde dönemsel teknik SEO ve yapısal veri denetimi için kullanılabilir. İlgili: depodaki [SEO rehberi](../../Rehberler/SEO/) — aracın denetlediği kavramların (taranabilirlik, Core Web Vitals, yapısal veri, yerel SEO) anlatımı.

## Keşif kaynağı

Instagram gönderisi (@advice.digital), 21.11.2026. 29.11.2026'da okundu. Gönderideki iddialar (site adresi ver; uzman alt ajanlar teknik SEO, backlink, anahtar kelime kümeleri, içerik/görsel ve yerel işletme profilini denetler) README ile uyuşuyor; "ChatGPT/Gemini/Google yapay zekâ aramalarında görünürlük puanı" kısmen doğru: çekirdek sürüm alıntılanmaya hazırlık puanı verir, gerçek görünürlük ölçümü ücretli uzantılara bağlıdır.

## Kaynaklar

- [Claude SEO GitHub README](https://raw.githubusercontent.com/AgriciDaniel/claude-seo/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/AgriciDaniel/claude-seo/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/AgriciDaniel/claude-seo/commits/main.atom) — son commit 26.11.2026 [RESMÎ]
- [Sürümler](https://github.com/AgriciDaniel/claude-seo/releases) — v2.6.3, 25.11.2026 [RESMÎ]
- [PRIVACY.md](https://github.com/AgriciDaniel/claude-seo/blob/main/PRIVACY.md) — bu kayıtta içeriği okunmadı; README'deki özet kullanıldı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
