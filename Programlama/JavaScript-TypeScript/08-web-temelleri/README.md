# Web Temelleri: HTML · CSS · JavaScript · TypeScript (canlı örnekli)

Web'in üç temel dili ve TypeScript için baştan sona, Türkçe anlatımlı ve **canlı örnekli** bir kitapçık. HTML sayfanın iskeletini (başlık, tablo, form), CSS görünümünü (renk, yerleşim), JavaScript davranışını (tıklama, veri çekme) tanımlar; TypeScript ise JavaScript'e derleme zamanı tip denetimi ekler. Sayfadaki 228 örneğin her biri yerinde düzenlenip "Çalıştır" ile denenebilir: HTML/CSS örnekleri önizleme olarak, JavaScript örnekleri konsol çıktısıyla, TypeScript örnekleri gerçek tip denetimiyle (hata mesajının Türkçesiyle birlikte) çalışır. Bölüm sonlarında cevapları gizli sınama soruları, hızlı tekrar sayfaları ve sonda bir mini proje (randevu formu) ile React / Next.js'e geçiş haritası vardır.

HTML anlatım: [index.html](index.html) (yerelde tarayıcıda açılır)

> Hazırlanma tarihi: 27 Kasım 2026. Bu sayfa React yol haritasının **ön koşuludur**; numarası 08 olsa da öğrenme sırasında başa gelir (HTML → CSS → JavaScript → TypeScript → React). Örnek veriler (hasta listesi, randevu formu, doktor kartı) yalnızca örnek senaryodur; adlar ve iletişim bilgileri uydurmadır. "C#'tan geliyorsan" diye etiketlenmiş karşılaştırmalar başka bir dilden gelenler ya da ilk kez programlama öğrenenler tarafından atlanabilir.

### Canlı örnekler nasıl çalışır

- Örnekler tarayıcıda, **çevrimdışı** çalışır (sunucu gerekmez; `index.html` dosyasını açmak yeterlidir). Çalışma zamanı [`canli/canli.js`](canli/canli.js) ve [`canli/canli.css`](canli/canli.css) dosyalarıdır; kod, korumalı (sandbox) bir iframe içinde çalıştırılır, ağ erişimi yoktur.
- TypeScript örnekleri ilk çalıştırıldığında `canli/vendor/` altındaki TypeScript 6.0.3 tarayıcı derleyicisi (≈9 MB) yüklenir. Derleyici Microsoft'a aittir ve **Apache-2.0** lisanslıdır; lisans metni [`canli/vendor/LICENSE.txt`](canli/vendor/LICENSE.txt) ve üçüncü taraf bildirimleri aynı klasördedir.
- Klavye: `Ctrl+Enter` çalıştırır, `Tab` girinti verir; "Sıfırla" örneği ilk hâline döndürür.

## Bölümler

| Bölüm |
|---|
| **HTML** |
| [1. Web nasıl çalışır? Tarayıcı, sunucu, HTTP ve DevTools](index.html#01-web-nasil-calisir) |
| [2. HTML belgesi: etiket, öğe, özellik](index.html#02-html-belgesi) |
| [3. Anlamsal yapı: header, nav, main, section, article, aside, footer](index.html#03-anlamsal-yapi) |
| [4. Tablolar: günlük randevu tablosu](index.html#04-tablolar) |
| [5. Formlar: randevu formu](index.html#05-formlar) |
| [6. Erişilebilirlik ve meta etiketleri: herkes kullanabilsin, makineler anlasın](index.html#06-erisilebilirlik-ve-meta) |
| [7. Hızlı tekrar: HTML (15 soru + 3 mini görev)](index.html#07-hizli-tekrar) |
| **CSS temelleri** |
| [10. CSS'e giriş: bağlama, kural yapısı, seçiciler](index.html#10-css-giris-seciciler) |
| [11. Cascade, özgüllük, kalıtım: hangi kural kazanır?](index.html#11-cascade-ozgulluk-kalitim) |
| [12. Renkler, birimler, yazı tipi ve metin](index.html#12-renk-birim-yazi) |
| [13. Kutu modeli: içerik, padding, border, margin](index.html#13-kutu-modeli) |
| [14. display, visibility, overflow; position ve z-index](index.html#14-display-position) |
| [15. Hızlı tekrar: CSS temelleri (12 soru + 2 mini görev)](index.html#15-css-hizli-tekrar) |
| **Yerleşim ve modern CSS** |
| [20. Flexbox: tek eksende yerleşim](index.html#20-flexbox) |
| [21. Grid: satır ve sütun birlikte](index.html#21-grid) |
| [22. Duyarlı (responsive) tasarım: telefonda tek sütun, masaüstünde üç](index.html#22-responsive) |
| [23. CSS değişkenleri, koyu tema, geçiş/animasyon, modern seçiciler](index.html#23-degiskenler-tema-animasyon) |
| [24. Tailwind CSS'e giriş](index.html#24-tailwind-giris) |
| [25. Hızlı tekrar: yerleşim ve modern CSS (12 soru + 2 mini görev)](index.html#25-hizli-tekrar) |
| **JavaScript dili** |
| [30. JavaScript'e C#'tan bakış](index.html#30-csharptan-javascripte) |
| [31. Fonksiyonlar](index.html#31-fonksiyonlar) |
| [32. Nesneler ve diziler](index.html#32-nesneler-ve-diziler) |
| [33. Sınıflar ve modüller](index.html#33-siniflar-ve-moduller) |
| [34. Hata yönetimi ve modern sözdizimi](index.html#34-hata-yonetimi-ve-modern-sozdizimi) |
| [35. Hızlı tekrar: JavaScript dili (15 soru)](index.html#35-hizli-tekrar-javascript) |
| **JavaScript tarayıcıda** |
| [40. DOM: sayfayı JavaScript ile okumak ve değiştirmek](index.html#40-dom) |
| [41. Olaylar: tıklama, form, yazma ve tek dinleyici](index.html#41-olaylar) |
| [42. Asenkron JavaScript: olay döngüsü, Promise, async/await](index.html#42-asenkron-javascript) |
| [43. fetch ile veri: GET, POST, JSON, hata, iptal ve CORS](index.html#43-fetch-ile-veri) |
| [44. Mini uygulama: hasta arama listesi (saf JavaScript) ve React köprüsü](index.html#44-mini-uygulama-hasta-arama) |
| [45. Tarayıcıda saklama, zamanlayıcılar, Date ve Intl](index.html#45-saklama-zamanlayici-tarih) |
| [46. Hızlı tekrar: 15 soru (40–45)](index.html#46-hizli-tekrar) |
| **TypeScript** |
| [50. TypeScript neden? Derleme zamanı denetimi, tip silinmesi, tsc](index.html#50-typescript-neden) |
| [51. Temel tipler ve tip çıkarımı](index.html#51-temel-tipler-ve-cikarim) |
| [52. type ve interface, fonksiyon tipleri, generics, utility types](index.html#52-type-interface-generics) |
| [53. Sınıflar, enum yerine birleşim, modüller, .d.ts ve @types](index.html#53-siniflar-ve-moduller) |
| [54. TypeScript ile DOM ve fetch](index.html#54-typescript-dom-ve-fetch) |
| [55. React'e köprü: TSX, props tipi, olay tipleri (ön izleme)](index.html#55-react-kopru-tsx) |
| [56. Hızlı tekrar: TypeScript (15 soru)](index.html#56-hizli-tekrar-typescript) |
| **Mini proje ve sonrası** |
| [60. Mini proje: Randevu formu sayfası (HTML → CSS → JS → localStorage → TypeScript → React)](index.html#60-mini-proje-randevu-formu) |
| [61. Sonraki adım: React/Next.js'e geçiş haritası, AI'ya talimat kalıpları, 12 mülakat sorusu](index.html#61-sonraki-adim-react-nextjs) |

## İlgili konular

- [HTML ve CSS](../../HTML-CSS/) ve [JavaScript](../01-javascript/) · [TypeScript](../02-typescript/) — aynı konuların anahtar kelime listeleri.
- [React · Next.js Yol Haritası](../05-react-next-yol-haritasi/) — bu kitapçıktan sonraki adım.
- [Çalışma Planı](../09-calisma-plani/) — bu kitapçığın bölümlerini günlere dağıtan plan.
- [Türkçe Eğitimler](../06-turkce-egitimler/) — HTML/CSS ve JavaScript/TypeScript için Türkçe video kursları.

## Kaynakça

- [MDN Web Docs](https://developer.mozilla.org/tr/) — HTML, CSS ve JavaScript başvurusu.
- [TypeScript Handbook](https://www.typescriptlang.org/docs/handbook/intro.html) — TypeScript resmî el kitabı.
- [web.dev — Learn](https://web.dev/learn) — HTML, CSS, erişilebilirlik ve responsive tasarım kursları.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../../README.md)
