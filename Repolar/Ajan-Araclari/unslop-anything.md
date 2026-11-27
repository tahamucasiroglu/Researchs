# unslop-anything (erkamyaman/unslop-anything)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif (çok yeni, hızlı değişiyor)

| Künye | |
|---|---|
| Bağlantı | [github.com/erkamyaman/unslop-anything](https://github.com/erkamyaman/unslop-anything) |
| Kategori | Ajan araçları (kodlama ajanı için arayüz inceleme becerisi + kural tabanlı dedektör) |
| Lisans | MIT |
| Ücret | Ücretsiz; inceleme/düzeltme kısmı kendi kodlama ajanının (Claude Code, Codex, Cursor…) kotasını harcar |
| Yerel mi | Yerel · Node 18+; dedektör model ve ağ kullanmaz, beceri kısmı ajanın modeliyle çalışır |
| Popülerlik | ≈392 yıldız, 53 fork (27.11.2026) |

## Ne yapar

Kodlama ajanına kurulan bir "skill" (beceri): uygulamanın ekranlarını "yapay zekâ üretmiş gibi" gösteren kalıpları ve kullanıcıyı gerçekten rahatsız eden kullanım hatalarını bulur, istenirse düzeltir. Mobil uygulama, web uygulaması ve web sitesi için çalışır. [RESMÎ — README]

Örnek: ajana `/unslop-anything review the home screen` yazarsın; ekranı inceler, 24 üzerinden puan ve bulgu listesi verir, koda dokunmaz. `treat checkout` dersen teşhis koyar, düzeltir, doğrular ve önce/sonra karşılaştırması çıkarır. README'deki gerçek deneme: açık kaynak bir sınav uygulamasında puan 10'dan 18'e çıkmış, dedektör bulgusu 39'dan 0'a inmiş; ayrıca konu listesi yüklenemediğinde ekranın hiçbir şey söylemediği fark edilmiş. [RESMÎ — README; bağımsız doğrulanmadı]

## Ne çözer (ne için yazıldı)

Yapay zekâyla üretilen arayüzler birbirine benziyor: mor gradyan, iç içe kartlar, emoji ikonlar, uydurma istatistik kutuları, "Oops! Something went wrong" gibi boş hata metinleri ya da tam tersine "sakin varsayılan" (beyaz kart, gri kenarlık, tek mavi vurgu). Araç bunları ve daha önemlisi kullanım sorunlarını (kaybolan geri düğmesi, girdinin üstünü kapatan klavye, telefonda web sitesi gibi davranan ekran) yakalamak için yazılmış. Hedef kitle: arayüzü ajanla yazan ve sonucu elden geçirmek isteyen geliştirici. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **İki parça:** ajanın okuduğu `SKILL.md` + gerektiğinde açtığı `reference/` klasörü, ve `scripts/` altındaki dedektör.
- **Dedektör:** 33 kural; SwiftUI, UIKit, Compose, Android XML, React Native, Flutter, Ionic, React, Vue, Svelte, Astro, HTML, CSS ve Tailwind sınıflarını okur. Model yok, ağ yok, bağımlılık yok. Yalnızca kodu okur, çalışan ekranı görmez.
- **Platform tahmini:** en yakın `package.json`'a bakıp telefon uygulaması mı web mi olduğuna karar verir (hover telefonda sorun, web'de değil); `--platform web|mobile|universal` ile elle verilebilir.
- **CI kapısı:** bulgu varsa çıkış kodu 2; `--fail-on noticeable` gibi eşik verilebilir. Şu an hiçbir kural `critical` değil, yani `--fail-on critical` taramayı hiç düşürmez.
- **Susturma:** satır yorumu (`// unslop-anything-ignore <kural>`) ya da `.unslop-anything/config.json`. Marka kuralları `.unslop-anything/chart.md`'ye yazılır ("gradyan markanın parçası" denirse bir daha sormaz).
- **Dayanak araştırma:** README'ye göre App Store ve Google Play'de 7.786 uygulamaya ait 5.008.684 yorum toplanmış. Ancak etiketlenen kısım örneklem: düşük puanlı (3 yıldız ve altı) yorumlardan 1.200, 4 yıldızlılardan 300 tanesi tek tek okunup yazılı tanımlara göre etiketlenmiş. Etiketlemeyi insan değil bir dil modeli (Claude) yapmış; `research/README.md` bunu sınır olarak kendisi yazıyor: etiketleri bir kişi kontrol etmemiş, her yorum bir kez etiketlenmiş. Sonuç: düşük puanlı yorumlardaki şikâyetlerin yaklaşık dörtte biri (App Store %26, Google Play %24) tasarım/ön yüz düzeltmesiyle çözülebilir; en büyük grup "çalışmıyor" (%35). Yöntem ve kod depoda `research/` altında. [RESMÎ — README ve research/README.md; rakamlar bu kayıtta yeniden hesaplanmadı]

## Kurulum / kullanım

```bash
npx unslop-anything                      # makinedeki ajanları bulur, her birine kurar
npx unslop-anything --agent codex,cursor # yalnız seçilen ajanlar
npx unslop-anything --project            # tek projeye, ekipçe paylaşmak için

npx unslop-anything detect src/          # dedektörü tek başına çalıştır
npx unslop-anything detect --list-rules  # tüm kurallar ve düzeltmeleri
```

Ajanın içinde: `/unslop-anything review my app` (Codex'te `$unslop-anything …`). Diğer komutlar: `treat`, `scan`, `chart`, `follow-up`. Desteklenen ajanlar: Claude Code, Codex, Cursor, OpenCode, Gemini CLI, GitHub Copilot. Kaldırmak için ajanın skills klasöründeki `unslop-anything` klasörü silinir. [RESMÎ — README]

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ajanla hızlıca üretilmiş arayüzü yayın öncesi gözden geçirmek; dedektörü PR'da otomatik kontrol olarak koşturmak; "AI görünümü" kalıplarının somut listesini öğrenmek.
- **İşe yaramaz / sınırlar:**
  - Uygulamanın çalışmasını göremez, performans ölçemez (raporlar "Not profiled" der), hata düzeltmez; README bunu kendisi söylüyor. Temiz rapor sağlıklı uygulama demek değildir. [RESMÎ — README]
  - Proje çok yeni: 09.11.2026'da açılmış, 1.0.0 (09.11.2026) ile 3.2.0 (25.11.2026) arasındaki 16 günde üç ana sürüm numarası görmüş; kurallar ve komutlar değişebilir. [RESMÎ — GitHub API, sürüm akışı]
  - Kişisel hesap altında tek sahipli bir depo; commit akışında dışarıdan katkıcılar da görünüyor. Açık issue + PR toplamı 19. [RESMÎ — GitHub API, commit akışı]
  - Puanlama ve "treat" sonucu ajanın modeline bağlıdır; aynı ekranda farklı çalıştırmalar farklı sonuç verebilir. [TAHMİN]
  - `treat` kodu değiştirir ve `npx` kurulumu ev dizinindeki ajan klasörlerine dosya yazar; önce `review` ile bakmak ve değişikliği ayrı bir dalda denemek daha güvenli. [TAHMİN]
  - Kural tabanlı dedektör yanlış alarm verebilir; yazar yanlış pozitiflerin öncelikle düzeltildiğini söylüyor. [RESMÎ — README]

## Alternatifler

README'nin "Prior art" bölümünde adı geçenler; yazar kendi aracını bunların bıraktığı alan (yerel mobil ekranlar) için konumluyor:

- [Impeccable](https://github.com/pbakaus/impeccable) — tasarım sözlüğü + kural tabanlı dedektör yaklaşımı (lisans bu kayıtta doğrulanmadı).
- [Hallmark](https://github.com/Nutlope/hallmark) — esnemeyen taban kurallar ve sonda bağımsız gözden geçirme (lisans bu kayıtta doğrulanmadı).
- [Unslop](https://github.com/heydamir/unslop) — ne kadar değiştirileceğine önce karar veren yaklaşım (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Arayüzü kodlama ajanıyla yazılan mobil ya da web projelerinde yayın öncesi kalite kontrolü ve PR kapısı olarak işe yarar.

## Keşif kaynağı

Instagram gönderisi (@gittrend.io, 27.11.2026); 27.11.2026'da okundu. Gönderideki iddialar (ücretsiz beceri, 33 kural, tek komut, MIT, "Made in Türkiye", 5.008.684 yorum) README ile örtüşüyor; tek ince fark, 5 milyon yorumun tamamı değil 1.500 yorumluk bir örneklem etiketlenmiş ve etiketlemeyi insan değil bir dil modeli yapmış.

## Kaynaklar

- [unslop-anything GitHub README](https://raw.githubusercontent.com/erkamyaman/unslop-anything/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/erkamyaman/unslop-anything/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/erkamyaman/unslop-anything/commits/main.atom) — son commit 27.11.2026 [RESMÎ]
- [Sürüm akışı](https://github.com/erkamyaman/unslop-anything/releases.atom) — son sürüm v3.2.0, 25.11.2026 [RESMÎ]
- [npm paketi](https://www.npmjs.com/package/unslop-anything) — 3.2.0, MIT, Node ≥18 [RESMÎ]
- [Araştırma yöntemi (research/)](https://github.com/erkamyaman/unslop-anything/tree/main/research) — `research/README.md` okundu (etiketleme yöntemi ve sınırlar); kod ve veri incelenmedi [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
