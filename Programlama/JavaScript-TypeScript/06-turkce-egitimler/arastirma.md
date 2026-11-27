# Türkçe Eğitimler — HTML/CSS · JavaScript/TypeScript · React · Next.js · React Native

> Araştırma tarihi: 26–27 Kasım 2026 · Bu dosya index.html ile aynı içeriğin saf Markdown hâlidir.

## Genel izleme sırası (27 Kas 2026, 2. tur)

> **Özet:** **30 saniyede:** Sıra **HTML → CSS → JavaScript → TypeScript → React → Next.js → React Native**. İngilizce bunlarla paralel gider. İlk dört konunun ana anlatımı bu repodaki etkileşimli **Web Temelleri** kitapçığı (41 bölüm, canlı örnekli, C# köprülü). Türkçe videolar onu destekler: Koray Aslan (HTML, CSS), Mehmet Pekcan + PROTOTURK + Arin (JS), Emin Başbayan + Gökhun Yayla (TS). Hepsi ücretsiz. React, Next.js ve React Native **videodan** öğrenilir (27 Kas kararı). React: Arin → BTK React JS → BTK İleri Seviye, eksikler için tek videolar. Next.js: Can Boz'un ücretsiz YouTube serisiyle başla, Next 16 yenilikleri için Efe Görkem Ümit. React Native: 1. sıraya Zafer Ayan “React Native Semester” geçti (Expo Router). Türkçesi hiç olmayanlar: Next.js'i Docker / `output: "standalone"` ile kendi sunucuna kurmak, Expo SDK 58, push bildirim ve kamera. Bunlar resmî dokümandan (İngilizce) öğrenilir.

> **Kural:** Kanıt düzeyi: [Kesin güncel] = sürüm ekranda ya da kurs deposunda görüldü · [Muhtemelen güncel] = tarih ve içerik uyuyor ama sürüm görülmedi · [Eski, konu geçerli] = araçlar eski, anlattığı dil özellikleri bugün de doğru · **Resmî** = resmî doküman ya da eğitim · **Bu repo** = kaynak değil, bu klasördeki anlatım. “İsteğe bağlı” yazan satırlar atlanabilir.

| # | Ne | Nerede | Neden / not | Kanıt düzeyi |
| --- | --- | --- | --- | --- |
| **Paralel: İngilizce (baştan sona, her gün)** |  |  |  |  |
| 0 | İngilizce kitapçığı, **62. bölüm “Çalışma planı”**na göre | [İngilizce çalışma kitabı](../../../Dil/Ingilizce/09-calisma-kitabi/) (bu repo) | Resmî dokümanların çoğu İngilizce; teknik İngilizce de gerekecek. Kodlama aşamalarıyla aynı günlerde yürür, sırayı beklemez. web.dev ve resmî dokümanları İngilizce okumak da pratik sayılır. | Bu repo |
| **1. HTML** |  |  |  |  |
| 1 | **Web Temelleri, bölüm 01–07** (web nasıl çalışır, belge, anlamsal yapı, tablo, form, erişilebilirlik) | [Web Temelleri](../08-web-temelleri/) (bu repo, etkileşimli) | Ana anlatım. Örnekleri sayfada değiştirip çalıştır. Kâğıttan değil, ekrandan çalışılır. | Bu repo |
| 2 | Koray Aslan — “2024 HTML Dersleri” (2:25) | YouTube, ücretsiz | Hepsini izle. Ana dersler 9 (form, 35 dk) ve 11 (semantik). Editör kısmını hızlı geç. | [Kesin güncel] (ders kodu GitHub'da) |
| 3 | web.dev Learn HTML: Formlar ve Odak modülleri | web.dev (Türkçe çeviri var) | Kısa okuma. Çeviri makineyle yapılmış: bir terimi anlamazsan adresteki `hl=tr`'yi `hl=en` yap. | Resmî |
| **2. CSS** |  |  |  |  |
| 4 | **Web Temelleri, bölüm 10–25** (seçiciler, cascade, kutu modeli, position, Flexbox, Grid, responsive, değişkenler, Tailwind girişi) | Web Temelleri (bu repo) | Ana anlatım. Tailwind girişi, Türkçe React/Next kurslarının çoğu Tailwind kullandığı için var. | Bu repo |
| 5 | Koray Aslan — “2024 CSS Dersleri” (5:12): mutlaka 1–3, 7–9, 13–17, 20–22 | YouTube, ücretsiz | ~3,5 sa: seçiciler, kutu modeli, Flexbox, position, nesting, değişkenler, media query. 4–6, 10–12, 18–19 hızlı geçilir. Listenin en altındaki “1. Bölüm”den başla. | [Kesin güncel] (ders kodu GitHub'da) |
| 6 | Zafer Ayan — 5. ders “CSS Grid” (15 dk) + 15. ders “Responsive Design” (11 dk) | YouTube, ücretsiz | Koray Aslan serisinde Grid yok; bu iki kısa ders kapatır. | [Kesin güncel] |
| 7 | web.dev Learn CSS (kapsayıcı sorguları, `:has()`, özel mülkler, iç içe yerleştirme) + Learn Accessibility ilk modüller | web.dev (Türkçe çeviri) | Bu konuları anlatan Türkçe video kurs bulunamadı. Çeviride Grid “Tablo”, custom properties “Özel mülkler” diye geçiyor. | Resmî |
| **3. JavaScript** |  |  |  |  |
| 8 | **Web Temelleri, bölüm 30–46** (C#'tan JS'e, fonksiyonlar, nesne/dizi, sınıf ve modül, DOM, olaylar, async, fetch, mini uygulama: hasta arama) | Web Temelleri (bu repo) | Ana anlatım, C# köprüsüyle. `Task` ≈ `Promise`, `async/await` aynı fikir. Fark eden yerler: `this`, closure, event loop. | Bu repo |
| 9 | Mehmet Pekcan — “Modern JavaScript” (3 sa) | YouTube, ücretsiz | Modern sözdizimini hızla görmek için tamamını izle. | [Muhtemelen güncel] · 8/10 |
| 10 | PROTOTURK — “30 Günde Javascript”: 9–11, 14–19 ve 21–23. günler | YouTube, ücretsiz | Set/Map, sınıf, JSON, storage, Promise/fetch/async, closure, DOM ve olaylar. 1–8. günlere yalnız göz gezdir. | [Muhtemelen güncel] · 8/10 |
| 11 | Arin Yazılım — “JavaScript Karmaşası”: 01, 03–04, 08, 10, 11 | YouTube, ücretsiz | Hoisting, `this`, prototype, call stack, Promise. C#'tan gelenin takıldığı yerler. | [Eski, konu geçerli] · 7/10 |
| 12 | MDN Modules rehberi + vite.dev rehberi | MDN, vite.dev (İng.) | Modül/npm/Vite'ı ücretsiz Türkçe kursların hiçbiri düzgün anlatmıyor. | Resmî |
| **4. TypeScript** |  |  |  |  |
| 13 | **Web Temelleri, bölüm 50–56 ve 60–61** (TS neden, tipler, type/interface/generics, sınıf ve modül, DOM ve fetch, React'a köprü: TSX, mini proje: randevu formu, sonraki adım) | Web Temelleri (bu repo) | Ana anlatım. Farkı şu: TS'in tipleri yapısaldır ve çalışma zamanında silinir; C#'ın tipleri nominaldir ve çalışma zamanında yaşar. | Bu repo |
| 14 | Emin Başbayan — “1 Saatte TypeScript Öğren” (70 dk) | YouTube, ücretsiz | Temel tur. 23 Eki 2026'da yüklendi. React 2. tur tablosunda “sürüm doğrulanmadı” yazıyor; JS/TS bölümünde ekranda TS 7.0.2 görüldü. | [Kesin güncel] (ekranda TS 7.0.2) |
| 15 | Gökhun Yayla — “A-Z'ye TypeScript Eğitimi” (22 kısa ders; özellikle 10, 11, 12, 17, 19, 20, 21) | YouTube, ücretsiz | Konu konu pekiştirme, Eki–Kas 2026. Kısa dersler, kısa oturumlarla çalışmaya uygun. | [Muhtemelen güncel] · 8/10 |
| 16 | *İsteğe bağlı:* Vierone — 14–18, 21, 27. dersler | YouTube, ücretsiz | İleri tipler: generics, conditional types, `infer`, `satisfies`. | [Eski, konu geçerli] |
| **5. React (videodan)** |  |  |  |  |
| 17 | Arin Yazılım — “React 2025” (6,5 sa) | YouTube, ücretsiz | ~%85'i konu anlatımı. Router, Context ve TS yok, sonraki satırlar kapatır. | [Kesin güncel] (`react ^19` + Vite ekranda) |
| 18 | *İsteğe bağlı:* Zafer Ayan — “React ile Modern Web Geliştirme” (14 video, ~2,4 sa) | YouTube, ücretsiz | Hızlı tekrar. Bölümleri kısa (6–15 dk). Router, React Hook Form ve testi BTK'dan önce bir kez gösterir. | [Muhtemelen güncel] (React 19 olası) |
| 19 | BTK — React JS (Sadık Turan): 6–9. bölümler | BTK Akademi, ücretsiz (e-Devlet girişi) | useEffect, custom hook, formlar, Context, useReducer. React 18.3 ile çekilmiş, ama bu konular React 19'da da aynı. | Sürüm kanıtlı: React 18.3 + Vite 5 (kurs deposu) |
| 20 | BTK — React Js İleri Seviye: Router, React Hook Form, test bölümleri | BTK, ücretsiz | React Router 7 (loader/action), React Hook Form, test. Test aracı **Vitest** + RTL (1. turda yanlışlıkla “Jest” yazılmıştı). | [Kesin güncel] (React 19, RR 7, Vitest; kurs deposu) |
| 21 | React 19 API'leri: Yılmaz Kadan — “React 19'un Tüm Yeni Özellikleri” (16 dk), sonra tr.react.dev | YouTube + tr.react.dev | Compiler, `use()`, Actions, `useActionState`, `useOptimistic`. Kurs değil, özet; ayrıntı için tr.react.dev şart. | [Muhtemelen güncel] (21 Ara 2024) |
| 22 | TanStack Query: Your Casual Developer (39 dk) | YouTube, ücretsiz | `useQuery`, `useMutation`, TS. .NET köprüsü: `HttpClient` + `IMemoryCache` + yeniden deneme, hepsi tek pakette. | [Muhtemelen güncel] (Kas 2025, v5 olası) |
| 23 | React + TS: Enes Bayram 41–44 (~1,5 sa) + tr.react.dev/learn/typescript | YouTube + tr.react.dev | Props, state ve event tipleri. | [Muhtemelen güncel] (React 18, Vite 5) |
| **6. Next.js (videodan)** |  |  |  |  |
| 24 | Can Boz — Next.js eğitim serisi (29 video, ~3 sa) | YouTube, ücretsiz | Ücretsiz başlangıç. İçeriği Udemy kursunun ilk iki bölümüyle aynı: routing, layout, Server Actions, `useActionState`, loading/error. Başlıkta “15” yazıyor. | [Muhtemelen güncel] (YouTube kopyasında sürüm görülmedi) |
| 25 | Can Boz — Next.js 16 (Udemy): yalnız Caching, API Routes, Authentication | Udemy, ücretli | Kurs **JavaScript** ile, TS yok. “Middleware” adıyla anlatılıyor (16'da adı `proxy.ts`). NextAuth v4 eski. | [Kesin güncel] (ekranda Next.js 16.1.6) |
| 26 | Oğuzhan Atılgan — Next.js: yalnız Metadata, Error, paralel/intercepting rotalar, Route Handlers, streaming, env | Udemy, ücretli | Can Boz'un eksiklerini kapatır. | [Muhtemelen güncel] (May 2025) |
| 27 | Efe Görkem Ümit — “Next.js 16 Tüm Yenilikler” (50 dk) | YouTube, ücretsiz | `proxy.ts`, `"use cache"`, `cacheLife`, `updateTag`, `after()`. Bunları anlatan tek Türkçe kaynak, TypeScript ile. Repoyu açıp videoyla birlikte oku. | [Kesin güncel] (repoda `next 16.0.1`) |
| 28 | Efe Görkem Ümit — Next.JS 15 serisi: Prisma, NextAuth, Clerk, SEO, VDS deploy videoları | YouTube, ücretsiz | Veritabanı, kimlik ve sunucuya kurulum pratiği. | [Muhtemelen güncel] (15.1 kanıtlı) |
| 29 | Next.js resmî dokümanı: `output: "standalone"`, Docker, self-hosting | nextjs.org (İng.) | Türkçe kaynak yok. `proxy.ts` ve `"use cache"` için Türkçe videodan sonra kısa bir bakış yeter. | Resmî |
| – | *İsteğe bağlı:* BTK React İleri Seviye 9. bölüm (Next 15.1) · Furkan Özay, Zod ile form (15 dk) · Efe Görkem Ümit, çok dilli blog projesi (4,6 sa) | BTK / YouTube, ücretsiz | Kısa giriş, Formik yerine Zod görmek ya da tam proje pratiği için. | Muhtemelen güncel / sürüm doğrulanmadı / Kesin güncel (16.0.6) |
| **7. React Native (videodan)** |  |  |  |  |
| 30 | Zafer Ayan — “React Native Semester” (1–14. dersler, ~21 sa; final isteğe bağlı) | YouTube, ücretsiz | **Yeni 1. sıra.** Expo Router, TanStack Query, SecureStore, Supabase ile kimlik, RHF + Zod, NativeWind, TS. Canlı ders kayıtları (43–106 dk): açıklamadaki “Bu derste neler yaptık” listesine göre parça parça izle. Expo Router ≈ Razor Pages'in `Pages/` klasörü. | [Kesin güncel] (repoda SDK 54, Expo Router 6) |
| 31 | Expo resmî eğitimi + EAS eğitimi | docs.expo.dev (İng.) | SDK 54'ten güncel SDK 58'e farklar, EAS build (APK/AAB), `expo-notifications`, `expo-camera`. | Resmî |
| 32 | *İsteğe bağlı:* Görkemli Yazılım — “2026 React Native Dersleri”, 12–24. dersler | YouTube, ücretsiz | Core components'i kısa videolarla, yavaş görmek için. Gezinme React Navigation ile (Expo Router yok). | [Kesin güncel] (ekranda SDK 54) |

> **Dikkat:** **Türkçe kaynağı olmayan (ya da yalnız tek videosu olan) konular**
>
> - **HTML/CSS:** `:has()`, container query ve erişilebilirlik için Türkçe video kurs yok. web.dev'in Türkçe çevirisi ve Web Temelleri bölüm 06 (erişilebilirlik), 10 (`:has()`) ve 22 (container query) kapatır.
> - **JS araçları:** Modül, npm ve Vite'ı düzgün anlatan ücretsiz Türkçe kurs yok. MDN, vite.dev ve Web Temelleri bölüm 33 kapatır.
> - **React 19 API'leri ve TanStack Query:** Türkçe *kursta* yok, ama birer Türkçe özet video var (satır 21–22). 1. turdaki “Türkçe yok” iddiası düzeltildi. Ayrıntı için tr.react.dev.
> - **Next.js 16:** `proxy.ts` ve `"use cache"` Türkçe kursta yok, tek bir videoda var (satır 27). **Docker / `output: "standalone"` / self-hosting için Türkçe kaynak hiç yok.** Next.js'i TypeScript ile anlatan kurs da yok (Can Boz JavaScript ile anlatıyor).
> - **React Native:** SDK 58 kullanan Türkçe eğitim yok, en yenisi SDK 54. Push bildirim ve kamera/izinler için Türkçe kaynak yok. EAS'ın Zafer Ayan serisinde anlatılıp anlatılmadığı doğrulanmadı. Expo Router artık Türkçe var (satır 30).

> **Dikkat:** “Kesin güncel” etiketi yalnız sürümü ekranda ya da repoda görülen eğitime verildi. Udemy'de görünen “son güncelleme” tarihi, kodun güncel olduğunu kanıtlamaz (ör. Oak Academy: sayfada 11/2026 yazıyor, kod 2019 dönemi). BTK videoları e-Devlet girişi istediği için açılmadı; BTK değerlendirmeleri müfredata ve kurs depolarına dayanıyor. Videoların hiçbiri baştan sona izlenmedi.

Ayrıntılar ve elenen kurslar aşağıda, her teknoloji için ayrı bölümde: HTML/CSS ve JS/TS bölümleri, React / Next.js / React Native bölümlerinin sonundaki “2. tur bulguları”.

## HTML ve CSS — Türkçe eğitimler

> **Özet:** Ücretsiz ve güncel bir sıra yeterli: **1)** Koray Aslan “2024 HTML Dersleri” (2:25) → **2)** aynı eğitmenin “2024 CSS Dersleri” (5:12; Flexbox, media query, CSS değişkenleri ve önişlemcisiz nesting var, ders kodları GitHub'da) → **3)** bu seride olmayan Grid için Zafer Ayan'ın Grid ve responsive dersleri (2025, toplam 26 dk) → **4)** `:has()`, container query ve erişilebilirlik için web.dev'in Türkçe çevirisi. İlk ikisini anlatan Türkçe video kurs bulamadım; erişilebilirlik de yalnız birkaç kursta tek bir kısa ders. En popüler kursların bir kısmı eski: BTK “HTML5 ile Web Geliştirme” (126 bin katılımcı) ve “CSS Temelleri” (31 bin) düzeni float/tablo ile kuruyor. Udemy'de 4,76 puanlı Levent Ertunalılar kursunda Flexbox ve Grid hiç yok.

> **Kural:** Etiketler: [Kesin güncel] = 2024 ya da sonrası yükleme tarihi görüldü + Flexbox/Grid ya da media query dersi ders adında, açıklamada ya da kodda var + eski işaret yok · [Muhtemelen güncel] = düzen modern ama çekim 2022–2023, ya da tarih yeni ama içerik tam görülemedi · [Eski — kaçın] = 2022 öncesi çekim ya da eski işaret: float/clearfix ya da tablo ile sayfa düzeni, jQuery, Bootstrap 3/4, Dreamweaver/FTP; ya da Flexbox/Grid hiç yok. Konu/proje oranını ders adlarındaki süreleri toplayarak hesapladım (yaklaşık). Tarihler YouTube'da video yükleme tarihi, Udemy'de herkese açık müfredat API'sindeki video yükleme tarihi, BTK'da herkese açık program API'sindeki ders ekleme tarihi. Veriler 27 Kas 2026'da alındı. Hiçbir videoyu baştan sona izlemedim.

### İzlerken .NET köprüsü

| Kursta göreceğin | .NET'ten geliyorsan karşılığı |
| --- | --- |
| Semantik etiketler: `<header>`, `<nav>`, `<main>`, `<form>` | Razor view'daki işaretleme. Her yere `<div>` yazmak, her sınıfa `Class1` demek gibidir. Anlamlı etiketi ekran okuyucu ve arama motoru okur. |
| `<label for>`, `name`, `required`, `type="email"` | `asp-for` tag helper'ının ürettiği HTML. `required`, `[Required]`'ın tarayıcı tarafıdır; sunucu doğrulaması yine şart. |
| Kaskad ve özgüllük (specificity) | ASP.NET Core yönlendirmesinde daha özel route şablonu genel şablonu yener. Eşitlikte sonra gelen kazanır, appsettings katmanlarında olduğu gibi. |
| Değişkenler: `--ana-renk`, `var(--ana-renk)` | appsettings'te tek yerden değişen ayar gibi: temayı (koyu mod dahil) tek yerden değiştirirsin. |
| Flexbox / Grid / media query | Flexbox öğeleri tek eksende dizer, Grid satır ve sütun ızgarası kurar (WPF bilen için `StackPanel` / `Grid`). Media query, “ekran şu genişlikten darsa” diye çalışan bir `if`'tir. |

> **Kural:** **İzlerken yap (örnek senaryo: bir kurumun, ör. bir hastanenin, iç yazılımı):** HTML'den sonra bir randevu formu (`<label>`, `type="date"`, `required`, bölüm için `<select>`). Flexbox/Grid'den sonra hasta kartları ızgarası: masaüstünde 3 sütun, 600 px altında tek sütun. Değişkenlerden sonra kurum rengini `--ana-renk` ile tek yerden değiştir.

### Karşılaştırma

| Eğitim — eğitmen | Yer · ücret · puan/izlenme | Süre | Konu / proje | Tarih ve güncellik kanıtı | Etiket |
| --- | --- | --- | --- | --- | --- |
| 2024 HTML + 2024 CSS Dersleri — Koray Aslan | YouTube · ücretsiz · liste 8,6 B + 9,9 B görüntülenme | 11 + 22 video, 2:25 + 5:12 | ~%100 konu (ayrı proje yok, her derste küçük örnek) | 24 Haz – 14 Ağu 2024. GitHub'daki ders kodunda önişlemcisiz nesting, `var()`, `@media` | [Kesin güncel] |
| Sıfırdan Web Geliştirme — Zafer Ayan | YouTube · ücretsiz · 12 B | 19 video, 5:04 (HTML/CSS ~2:25, JS ~2:40) | ~%85 / %15 (To-Do 12 dk, hafıza oyunu 22 dk) | 18 Şub – 12 Mar 2025. Ayrı Grid, Flexbox, media query ve semantik dersleri | [Kesin güncel] |
| Sıfırdan Front End Dersleri (HTML + CSS) — Kod Mimari | YouTube · ücretsiz · HTML listesi 33 görüntülenme | 12 + 32 video, ~2:21 + 5:41 | ~%100 konu | HTML Haz–Tem 2026, CSS Eki–Kas 2026 (göreli tarih; seri sürüyor). Grid, media query, değişkenler, WAI-ARIA dersleri | [Kesin güncel] |
| 1 Saatte HTML + Tek Videoda CSS — Eren Aktaş | YouTube · ücretsiz · 3,2 B + 30,6 B | 2 video, 0:53 + 2:04 | ~%100 konu (uygulamalı anlatım) | 1 ve 3 Nis 2024. Açıklamadaki bölümler: semantik, form, Flexbox, responsive, değişkenler, dark mode | [Kesin güncel] |
| 1,5 Saatte HTML Öğrenin — Trueverse Code | YouTube · ücretsiz · 8,3 B | 1:46 (listedeki 14 kısa video aynı içeriğin parçaları) | ~%100 konu | 17 Eyl 2026. Formlar 27 dk, semantik, meta | [Kesin güncel] (yalnız HTML) |
| Sıfırdan Html + Css Dersleri — Emin Başbayan | YouTube · ücretsiz · 230 B + 171 B | 18 + 21 video, 5:11 + 8:16 | ~%75 / %25 (7 uygulama videosu, ~3,4 sa) | 13 Haz 2022 – 18 Oca 2023. Grid, Flexbox, rem/em, değişken ve media query dersleri; float yok | [Muhtemelen güncel] |
| CSS Kursu (tek video) + HTML Dersleri — Görkemli Yazılım | YouTube · ücretsiz · 3,2 B + 6,2 B | 6:38 + 2:00 | CSS ~%80 / %20 (bitirme projesi 71 dk) | 12 Nis ve 30 Eyl 2023. Flex, Grid (46 dk), responsive, değişkenler; ayrıca “prefix” bölümü | [Muhtemelen güncel] |
| Sıfırdan Modern Frontend Eğitimi — Enes Kabataş | YouTube · ücretsiz · 303 | 19 video, 4:27 | ~%90 / %10 (landing page projesi 28 dk) | 30 Oca – 22 May 2026. box-sizing + reset, Flexbox (29 dk); Grid ve media query yok | [Kesin güncel] (eksik) |
| Web Tabanlı Mobil Uygulama Geliştirme — Zafer Cömert | BTK · ücretsiz (e-Devlet) · 4,83 (167) · 5.854 katılımcı | 136 ders (14 hafta), 21:25 (HTML 2:40, CSS 2:53) | Konu ağırlıklı (ders adlarına göre; proje haftası yok) | Dersler 14–18 Eyl 2026'da eklendi. Grid, Flex, Media, Duyarlı Tasarım, Erişilebilirlik dersleri; videoları göremedim | [Kesin güncel] |
| Sıfırdan Yazılıma Başlangıç (Web Geliştirme) — BilGen / Emin Başbayan | Udemy · ücretli · 4,59 (45) · 326 öğrenci | 187 ders, 37:25 (HTML+CSS ~17 sa) | HTML+CSS kısmı ~%84 / %16 (3 küçük proje) | Videolar Oca 2025 – Şub 2026. Semantik + ekran okuyucu, form doğrulama, özgüllük, Flexbox + media query; Grid yok | [Kesin güncel] |
| Css - Flexbox - Css Grid Eğitimi — Can Boz | Udemy · ücretli · 4,70 (78) · 457 öğrenci | 209 ders, 26:11 | ~%36 / %64 (12 proje bölümü) | Videolar Eki 2023 – Oca 2024; 10 Eki 2026 güncellemesi yalnız bir bonus ders | [Muhtemelen güncel] |
| Sıfırdan Sektöre Modern Web Geliştirme [1] 2025 — Vacit Özdemir | Udemy · ücretli · 5,0 (1) · 5 öğrenci | 119 ders, 31:35 (HTML 2:58, CSS 5:36) | ~%77 / %23 (4 proje bölümü, 7,1 sa) | Videolar 25 Ara 2025. Flexbox 43 dk, Grid 43 dk, form doğrulama | [Kesin güncel] (kalitesi bilinmiyor) |
| Frontend Web Geliştirme Eğitimi \| Uygulamalı — Levent Ertunalılar | Udemy · ücretli · 4,76 (4.131) · 19.985 öğrenci | 47 ders, 7:15 | ~%100 konu | Derslerin çoğu 30 Eyl – 1 Eki 2024'te yeniden yüklenmiş, ama CSS'te “Floating Divs / Floating Images” var; Flexbox ve Grid dersi yok | [Eski — kaçın] |
| CSS Temelleri — Fahrettin Erdinç | BTK · ücretsiz · 4,79 (729) · 31.290 katılımcı | 10:16 | 10 bölümden 1'i proje (süreler görülmedi) | 2022. “Kutuların Yaslanması (float)”; responsive bölümünde float sütunlar + “Satırların Temizlenmesi” (clearfix); Flexbox/Grid yok | [Eski — kaçın] |
| HTML5 ile Web Geliştirme — Fahrettin Erdinç | BTK · ücretsiz · 4,80 (3.658) · 126.026 katılımcı | 13:51 | 18 bölümden 1'i proje | 2020. “Tablo ile Form Hizalama”, FTP ile yayınlama; CSS düzeni Flexbox/Grid olmadan | [Eski — kaçın] |
| HTML CSS Dersleri Sıfırdan (2024) — KOD SENDE | YouTube · ücretsiz · 23 B | 32 video, 4:49 | ~%93 / %7 (mini site 19 dk) | Videolar 6 Tem – 1 Eyl 2024; başlıklara sonradan “(2026)” eklenmiş. 29. ders Float, hemen ardından mini site; Flex yalnız son 2 videoda; Grid yok | [Eski — kaçın] |
| HTML + CSS — Patika (skillcamp.dev) | ücretsiz · 4,8 · 30.252 / 19.123 öğrenci | 21 + 11 ders (sitedeki “10 sa / 6 sa” ders başına sabit tahmin) | Konu + ödev | Sayfa güncellemesi May 2026 / Ara 2024; çekim tarihi yok. CSS'te yalnız seçiciler ve kutu özellikleri | HTML [Muhtemelen güncel] · CSS [Eski — kaçın] |
| Web Programlama (HTML5, CSS3, Bootstrap5, Javascript) — Techcareer | ücretsiz · sertifikalı · puan yok | 19–21 sa (sayfa çelişkili) | Görülemedi | Tarih ve eğitmen yok. CSS'te “Float, Clearfix”, tek Flexbox dersi; Grid yalnız Bootstrap/Tailwind içinde | [Eski — kaçın] |

### Anahtar konu kapsaması

| Konu | Koray A. (2024) | Zafer A. (2025) | Kod Mimari (2026) | Emin B. YT (2022–23) | BTK Web Tab. (2026) | BilGen Udemy (2025) |
| --- | --- | --- | --- | --- | --- | --- |
| Semantik HTML | ✔ 11 dk | ✔ 16 dk | ✔ 7 dk | ✔ 17 dk | ✔ 4 ders, 25 dk | ✔ + ekran okuyucu |
| Formlar | ✔ 35 dk | ✔ 28 dk | ✔ 16 dk | ✔ 22 dk | ✔ 17 dk | ✔ + doğrulama 15 dk |
| Erişilebilirlik | ✘ | semantik dersinde değiniyor | ✔ WAI-ARIA 11 dk | ✘ | ✔ 7 dk | ✔ 7 dk |
| Seçiciler, kaskad, özgüllük | seçiciler ✔ | giriş dersinde | seçiciler ✔ (7 video) | ✔ | ✔ | ✔ ayrı dersler + DevTools |
| Kutu modeli, box-sizing | ✔ | giriş dersinde | ✔ | ✔ + DevTools | ✔ | ✔ + em/rem |
| Flexbox | ✔ 42 dk | ✔ 17 dk | ✔ 23 dk | ✔ 27 dk | ✔ 25 dk | ✔ 8 ders |
| Grid | ✘ | ✔ 15 dk | ✔ 19 dk | ✔ 24 dk | ✔ 10 dk | ✘ |
| Media query (responsive) | ✔ 11 dk | ✔ 11 dk | ✔ 26 dk | ✔ 23 dk + rem/em | ✔ 26 dk | ✔ 22 dk |
| CSS değişkenleri | ✔ 10 dk | ✘ | ✔ 8 dk | ✔ 24 dk | görülmedi | ✘ |
| Nesting, `:has()`, container query | yalnız nesting (9 dk) | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok |

### Adaylar

#### 1. 2024 HTML + CSS Dersleri — Koray Aslan [Kesin güncel] · ücretsiz

HTML: [https://www.youtube.com/playlist?list=PLW5s23IMsrJaVOnRG-acgufdCNB59ltHJ](https://www.youtube.com/playlist?list=PLW5s23IMsrJaVOnRG-acgufdCNB59ltHJ) (11 video, 2:25, 24 Haz – 4 Tem 2024) · CSS: [https://www.youtube.com/playlist?list=PLW5s23IMsrJaigoz8HJ4I2-oiWPPIu1FZ](https://www.youtube.com/playlist?list=PLW5s23IMsrJaigoz8HJ4I2-oiWPPIu1FZ) (22 video, 5:12, 9 Tem – 14 Ağu 2024). **Kısaca:** Kısa (5–35 dk) ve sıralı dersler. CSS'in son yıllardaki yeniliklerinden nesting ve değişkenleri anlatan tek Türkçe seri. **Kanıt:** Ders kodları GitHub'da ([https://github.com/imGrappa/2024-css-dersleri](https://github.com/imGrappa/2024-css-dersleri), son commit 16 Ağu 2024). `ders-20/main.css` dosyasında önişlemcisiz iç içe kurallar var (`ul { li { a { & + span {…} } } }`). `ders-21`'de `--main-bg` + `var()`, `ders-22`'de `@media (min-width/max-width)` kullanılıyor. **Kapsar:** head/meta, block–inline, form (input, button, label; 35 dk), tablo, semantik etiketler (11 dk). CSS'te seçiciler, birleştiriciler, kutu modeli, box-sizing, Flexbox (2 ders, 42 dk), position, overflow/z-index, pseudo-class/element (30 dk), transition, transform, nesting, değişkenler, media query. **Eksik:** Grid, container query, `:has()`, erişilebilirlik; ayrı proje yok. **Dikkat:** CSS listesi ters sıralı (en üstte 22. bölüm var), “1. Bölüm”den başla.

#### 2. Sıfırdan Web Geliştirme — Zafer Ayan [Kesin güncel] · ücretsiz

[https://www.youtube.com/playlist?list=PLXwLcWYzZHlyV45FEKS-f3NAOi7IRai6A](https://www.youtube.com/playlist?list=PLXwLcWYzZHlyV45FEKS-f3NAOi7IRai6A) · 19 video, 5:04 · 18 Şub – 12 Mar 2025 · 12.052 görüntülenme. **Kısaca:** HTML ve CSS'i ~2,5 saatte tarayan, Grid'i de içeren derli toplu güncel bir tur. Ardından JavaScript'e geçiyor. **Kanıt:** 5. dersin açıklamasında grid-template-columns/rows ve Grid–Flexbox farkı, 15. dersinkinde min-width/max-width ve breakpoint geçiyor. **Kapsar:** HTML giriş, formlar + kayıt formu (28 dk), CSS temeli, Flexbox + kart (17 dk), Grid (15 dk), transition/transform, media query (11 dk), semantik yapı (16 dk). JS kısmında DOM, olaylar, localStorage, fetch ve form doğrulama var. **Eksik:** değişkenler, position, seçici ve özgüllük ayrıntısı, birimler.

#### 3. Sıfırdan Front End Dersleri — Kod Mimari [Kesin güncel] · ücretsiz · çok az izlenmiş

HTML: [https://www.youtube.com/playlist?list=PLRc7H8rUjrup20SIUPq63sjTDIj10BhjY](https://www.youtube.com/playlist?list=PLRc7H8rUjrup20SIUPq63sjTDIj10BhjY) (12 video, ~2:21, 4–5 ay önce) · CSS: [https://www.youtube.com/playlist?list=PLJsPOcTxAXkY](https://www.youtube.com/playlist?list=PLJsPOcTxAXkY) (32 video, ~5:41, son 1 ayda; son video 27 Kas 2026'da eklendi). **Kısaca:** En yeni seri. Grid, media query, değişkenler ve WAI-ARIA'yı birlikte anlatan tek ücretsiz kaynak bu. Ama HTML listesinin izlenmesi 33, anlatım kalitesini görmedim. **Kapsar:** head/meta, semantik, form + kayıt formu, “Erişilebilirlik, WAI-ARIA ve SEO” (11 dk), data attribute. CSS'te 7 seçici dersi, kutu modeli, display, Flexbox (4 video, 23 dk), Grid (19 dk), media query (26 dk), animasyon, değişkenler (8 dk), filtreler, BEM, performans. **Eksik:** position yalnız 3 dk, nesting yok. Her iki liste de ters sıralı ve HTML numaraları karışık.

#### 4. 1 Saatte HTML + Tek Videoda CSS — Eren Aktaş [Kesin güncel] · ücretsiz

HTML: [https://www.youtube.com/watch?v=bz8PJo2SBuE](https://www.youtube.com/watch?v=bz8PJo2SBuE) (53 dk, 1 Nis 2024, 3.201 görüntülenme) · CSS: [https://www.youtube.com/watch?v=lK5DosCBi7Q](https://www.youtube.com/watch?v=lK5DosCBi7Q) (2:04, 3 Nis 2024, 30.614 görüntülenme). **Kısaca:** En hızlı yol (~3 sa). Bölümlere ayrılmış iki video, gereksiz bilgi yok. **Kapsar (açıklamadaki bölümler):** semantik (10 dk), form (9 dk), head, responsive düzen; CSS'te box model + box-sizing, position, pseudo class, Flexbox (12 dk), responsive (13 dk), değişkenler (6 dk), dark mode, transform, transition, animasyon. **Eksik:** Grid, tablo, birimler, son yıllardaki yenilikler.

#### 5. 1,5 Saatte HTML Öğrenin — Trueverse Code [Kesin güncel] · ücretsiz · yalnız HTML

[https://www.youtube.com/watch?v=qTAc155RwhU](https://www.youtube.com/watch?v=qTAc155RwhU) · 1:46 · 17 Eyl 2026 · 8.272 görüntülenme. “HTML Dersleri 2026” listesi ([https://www.youtube.com/playlist?list=PLL-Xq5YX1QvI](https://www.youtube.com/playlist?list=PLL-Xq5YX1QvI), 15 video, 3:30) bu videoyu ve aynı içeriğin 14 kısa parçasını içeriyor, ikisini birden izleme. **Kapsar:** tag/element/attribute, metin, link, liste, tablo, görsel, video/ses, formlar (27 dk), div/span, semantik (3 dk), meta (2 dk), iframe. **Eksik:** Kanalda CSS serisi bulamadım. Semantik ve erişilebilirlik çok kısa.

#### 6. Sıfırdan Html + Css Dersleri — Emin Başbayan [Muhtemelen güncel] · ücretsiz

HTML: [https://www.youtube.com/playlist?list=PLdz-gps4GThxQYK06gFfEBFR6xAuvDlz7](https://www.youtube.com/playlist?list=PLdz-gps4GThxQYK06gFfEBFR6xAuvDlz7) (18 video, 5:11, Haz–Tem 2022, 230.390 görüntülenme) · CSS: [https://www.youtube.com/playlist?list=PLdz-gps4GThz02j9IZl9sJy5xldcY__ox](https://www.youtube.com/playlist?list=PLdz-gps4GThz02j9IZl9sJy5xldcY__ox) (21 video, 8:16, Ağu 2022 – Oca 2023, 170.767 görüntülenme). **Kısaca:** En kapsamlı ve en çok izlenen ücretsiz seri. Düzeni Flexbox ve Grid ile kuruyor, float kullanmıyor. Ama 2022–23 çekimi olduğu için nesting, `:has()` ve container query yok. Eğitmen, Udemy'deki BilGen kurslarının sahibi. **Kapsar:** semantik (17 dk), form (22 dk), DevTools + kutu modeli, display, Grid (24 dk), Flexbox (27 dk), position (29 dk), pseudo, seçiciler, animasyon (38 dk), media query (23 dk), rem/em (19 dk), değişkenler (24 dk).

#### 7. CSS Kursu (tek video) + HTML Dersleri — Görkemli Yazılım [Muhtemelen güncel] · ücretsiz

CSS: [https://www.youtube.com/watch?v=ZZIUJDKPsLs](https://www.youtube.com/watch?v=ZZIUJDKPsLs) (6:38, 30 Eyl 2023, açıklamada 31 zaman damgalı bölüm) · HTML: [https://www.youtube.com/playlist?list=PL6huaSWRtPK9qsB6XM5s3Uc0Tts8fV5X4](https://www.youtube.com/playlist?list=PL6huaSWRtPK9qsB6XM5s3Uc0Tts8fV5X4) (22 video, 2:00, 12 Nis 2023). **Kapsar:** CSS videosunda specificity, calc, Flex (~1:14, navbar örneği dahil), Grid (46 dk), responsive (15 dk), değişkenler (8 dk), bitirme projesi (71 dk) var. HTML listesinde 7 form videosu var (radio, checkbox, select, datalist, fieldset, date, file). **Eksik:** HTML listesinde semantik etiket dersi yok. “Prefix Kullanımı” (7 dk) bugün çoğunlukla gereksiz. Kanalın 26 videoluk CSS listesinde Grid olmadığı için tek videoyu seç.

#### 8. Sıfırdan Modern Frontend Eğitimi — Enes Kabataş [Kesin güncel] · ücretsiz · kapsam eksik

[https://www.youtube.com/playlist?list=PLPz7REBWzEmiePNTs-crADBiCWpnOt3MC](https://www.youtube.com/playlist?list=PLPz7REBWzEmiePNTs-crADBiCWpnOt3MC) (HTML5 7 video 1:41 + Modern CSS 12 video 2:46) · 30 Oca – 22 May 2026. **Kapsar:** tüm input tipleri ve form, div + semantik HTML (24 dk), box-sizing + CSS reset, Google Fonts, Flexbox (29 dk), position (sticky dahil), sözde seçiciler + transition, transform/filter, landing page projesi. **Eksik:** Grid ve media query (liste açıklaması vaat ediyor ama ders yok), değişkenler. Mayıs 2026'dan beri yeni ders eklenmemiş.

#### 9. Web Tabanlı Mobil Uygulama Geliştirme — Zafer Cömert (BTK Akademi) [Kesin güncel] · ücretsiz, sertifikalı

[https://www.btkakademi.gov.tr/portal/course/web-tabanli-mobil-uygulama-gelistirme-68845](https://www.btkakademi.gov.tr/portal/course/web-tabanli-mobil-uygulama-gelistirme-68845) · 21:25, 136 ders (14 hafta) · 5.854 katılımcı · 4,83 (167). Dersler 14–18 Eyl 2026'da eklenmiş. İzlemek için e-Devlet girişi gerekiyor. Videoları görmedim, değerlendirmeyi ders adlarından ve sürelerden yaptım. **Kısaca:** 14 haftalık, üniversite dersi düzeninde bir kurs. HTML5 (2:40) ve CSS (2:53) kısmı kısa ama güncel. Son 3 hafta ASP.NET Core MVC, middleware, tag helper ve EF Core (7 sa) — HTML'in .NET'e bağlandığı yeri gösteriyor. **Kapsar:** standartlar ve erişilebilirlik (7 dk), meta, semantik (4 ders), medya, tablo, form (17 dk); seçiciler, kutu modeli, display, position, Grid (10 dk), Flex (25 dk), media (12 dk), duyarlı tasarım (14 dk). **Belirsiz:** CSS haftasındaki “8.5 Table” dersinin konusu.

#### 10. Sıfırdan Yazılıma Başlangıç Kursu - Web Geliştirme Eğitimi — BilGen / Emin Başbayan [Kesin güncel] · ücretli

[https://www.udemy.com/course/web-gelistirme-egitimi/](https://www.udemy.com/course/web-gelistirme-egitimi/) · 37:25, 187 ders · 4,59 (45 puan) · 326 öğrenci · yayın 15 Nis 2025, son güncelleme 25 Şub 2026. **Kısaca:** HTML temelini en titiz anlatan Türkçe kurs, ama Grid yok. **Kapsar:** semantik işaretleme + “Ekran Okuyucular ve Semantik HTML”, Emmet, tablo (thead/tbody/tfoot), formlar (label, name, input türleri, doğrulama); seçiciler, kaskad, özgüllük, kalıtım, DevTools, box-sizing, em/rem, position, Flexbox (8 ders) + media query. **Eksik:** Grid, değişkenler, son yıllardaki yenilikler. Kursun ~20 saati JavaScript (DOM olaylarına kadar).

#### 11. Css - Uygulamalı Css - Flexbox - Css Grid Eğitimi — Can Boz [Muhtemelen güncel] · ücretli · proje ağırlıklı

[https://www.udemy.com/course/css-egitimi/](https://www.udemy.com/course/css-egitimi/) · 26:11, 209 ders · 4,70 (78) · 457 öğrenci · yayın 20 Kas 2023. **Oran:** ~%36 konu / %64 proje: mimar şirketi (3 sürüm), CV, burger, yazılım şirketi, kahve dükkânı, tur şirketi, portfolyo. Konu anlatımı arayan bir geliştirici için elverişsiz bir oran. **Artısı:** Grid bölümü ayrıntılı (minmax, repeat, template areas, auto-flow). Flexbox bölümünün aynısı YouTube'da ücretsiz: [https://www.youtube.com/playlist?list=PLcw25A3PHpnIKEsY01lgnL9IMmYeq-ohg](https://www.youtube.com/playlist?list=PLcw25A3PHpnIKEsY01lgnL9IMmYeq-ohg) (12 video, 54 dk).

#### 12. Sıfırdan Sektöre Modern Web Geliştirme Kursu [1] - 2025 — Vacit Özdemir [Kesin güncel] · ücretli · kalitesi bilinmiyor

[https://www.udemy.com/course/sfrdan-sektore-modern-web-gelistirme-kursu-1-2025/](https://www.udemy.com/course/sfrdan-sektore-modern-web-gelistirme-kursu-1-2025/) · 31:35, 119 ders · 5,0 (1 puan) · 5 öğrenci · videolar 25 Ara 2025. Müfredatı güncel: semantik (19 dk), form doğrulama, özgüllük, birimler (34 dk), Flexbox (43 dk), Grid (43 dk), sözde sınıflar (48 dk). Bootstrap 1:53, JavaScript ~10,5 sa. Neredeyse hiç öğrencisi yok.

### Önerilmeyenler ve elenenler

- **Popüler ama eski:** karşılaştırma tablosundaki Levent Ertunalılar ([https://www.udemy.com/course/sifirdan-ileri-duzey-web-gelistirme-kursu/](https://www.udemy.com/course/sifirdan-ileri-duzey-web-gelistirme-kursu/)), BTK CSS Temelleri ([https://www.btkakademi.gov.tr/portal/course/css-temelleri-20447](https://www.btkakademi.gov.tr/portal/course/css-temelleri-20447)), BTK HTML5 ile Web Geliştirme ([https://www.btkakademi.gov.tr/portal/course/html5-ile-web-gelistirme-13200](https://www.btkakademi.gov.tr/portal/course/html5-ile-web-gelistirme-13200)), KOD SENDE ([https://www.youtube.com/playlist?list=PLjWgN8Op9K4ZmhVvfSk-bLqlry9rp_ZKI](https://www.youtube.com/playlist?list=PLjWgN8Op9K4ZmhVvfSk-bLqlry9rp_ZKI)), Patika ([https://www.skillcamp.dev/courses/css](https://www.skillcamp.dev/courses/css); academy.patika.dev artık buraya yönleniyor) ve Techcareer ([https://www.techcareer.net/courses/sifirdan-ileri-duzey-web-programlama-html-5-css-3-bootstrap5-tailwind-javascript](https://www.techcareer.net/courses/sifirdan-ileri-duzey-web-programlama-html-5-css-3-bootstrap5-tailwind-javascript)).
- **BTK “CSS” — Volkan Alakent** ([https://www.btkakademi.gov.tr/portal/course/css-7453](https://www.btkakademi.gov.tr/portal/course/css-7453)): 404 ders, 60.378 katılımcı, 2020. Notepad++, Dreamweaver ve CuteFTP kurulumuyla başlıyor.
- **Udemy “Sıfırdan İleri Düzey Web Geliştirme” — Levent Ertunalılar / Academy Point** ([https://www.udemy.com/course/sifirdan-ileri-duzey-web-programlama-html-css-javascript/](https://www.udemy.com/course/sifirdan-ileri-duzey-web-programlama-html-css-javascript/)): 26:26, 4,43 (12.479), 50.559 öğrenci. Videoların neredeyse tamamı 2021 çekimi ve 1:50'lik jQuery bölümü var.
- **Patika Developer “Html, Css ve Javascript ile Web Sitesi Yapımı”** ([https://www.youtube.com/playlist?list=PL1TEcULbcSLH6uCQSRs5Zf62yEf2-5xXz](https://www.youtube.com/playlist?list=PL1TEcULbcSLH6uCQSRs5Zf62yEf2-5xXz)): 9 video, 3:26, Nis 2024, %100 proje. Kaynak kodda Tailwind CSS 3.4.1 (Play CDN) ve Alpine.js var, yani saf CSS öğretmiyor.
- **Diğer Udemy:** Emre Altunbilek “Sıfırdan HTML5 ve CSS3” (17:15, tamamı Eki 2020 çekimi) · Görkemli Yazılım “Sıfırdan Zirveye Web Tasarım” (49:47; HTML/CSS 2025'te yeniden çekilmiş, ama paketin ~40 saati Bootstrap, Sass, jQuery ve React) · Atakan Anıl Genç “2026 Web Geliştirmeye Başlangıç” (92 sa, 25 Tem 2026; float + clear bölümü, 40–45 dk'lık dersler, 0 puan) · Tuncay Erol (2020–21, Bootstrap) · Burak Kocaaslan (2024; Flexbox dersi yok, jQuery var) · TAY Software “HTML5 ile Harikalar Yaratın” (Oca 2026; 13:51'in 8:47'si tek proje).
- **Eski YouTube listeleri:** Enes Bayram “Web Geliştirme Eğitimi HTML | CSS | BOOTSTRAP | JAVASCRIPT | JQUERY” (173 video, 2022) · Fehmi Uyar (110 video, 2019) · Web Odası (2015–16) · Yakın Kampüs (XHTML) · Kodlama Vakti (2020–21) · Türkiye Yazılım Akademisi CSS (69 video, 22 sa, 2022) · Yazılım Bilimi (2020–21, Bootstrap) · Arin Yazılım (2016–2020, Bootstrap 4).
- **Yeni ama zayıf:** KODEMİ Tasarım (2025; 42 kısa CSS videosu, sıra dağınık, Grid yok) · Kodrafi (2025; seri CSS'in 27. dersinde kalmış, “Container” dersi container query değil `.container` sınıfı) · Zenesku (2026; 10 video, yalnız temel HTML) · Kavax “1 Saatte Tamamen HTML” (Kas 2023).
- **Sonraki aşama için:** BTK “Tailwind Css” — Sadık Turan ([https://www.btkakademi.gov.tr/portal/course/tailwind-css-61254](https://www.btkakademi.gov.tr/portal/course/tailwind-css-61254), 11:01, 2026). “Container Queries” dersi olduğu için muhtemelen Tailwind 4 anlatıyor, ama sürümü görmedim. Admin dashboard projesi var. CSS temeli bitince, React aşamasında izle.
- **İnteraktif tamamlayıcı:** Coddy “CSS Öğren” ([https://coddy.tech/landing/tr/css](https://coddy.tech/landing/tr/css)): ücretsiz, 119 ders, 114 görev, Flexbox/Grid/duyarlı tasarım. Yalnız açılış sayfasının Türkçe olduğunu gördüm, derslerin dilini doğrulamadım.

> **Dikkat:** Başlıktaki yıl ve popülerlik kanıt değil. KOD SENDE videoları 2024'te yüklenmiş, başlıklara sonradan “(2026)” eklenmiş. Can Boz'un Flexbox listesi YouTube'da 2025 tarihli, ama aynı dersler Udemy'ye Kasım 2023'te yüklenmiş. Udemy'deki “son güncelleme” tarihi çoğu zaman yalnız eklenen bir bonus derse ait (Levent Ertunalılar, Can Boz). BTK'nın en kalabalık HTML/CSS kursları (126 bin ve 60 bin katılımcı) da 2020 çekimi ve eski düzende.

### Ücretsiz resmî başvuru

- **web.dev Learn HTML** (resmî kaynak İngilizce, Türkçe çevirisi var): [https://web.dev/learn/html/welcome?hl=tr](https://web.dev/learn/html/welcome?hl=tr) — Anlamsal HTML [https://web.dev/learn/html/semantic-html?hl=tr](https://web.dev/learn/html/semantic-html?hl=tr), Formlar [https://web.dev/learn/html/forms?hl=tr](https://web.dev/learn/html/forms?hl=tr), Odak [https://web.dev/learn/html/focus?hl=tr](https://web.dev/learn/html/focus?hl=tr).
- **web.dev Learn CSS**: [https://web.dev/learn/css/welcome?hl=tr](https://web.dev/learn/css/welcome?hl=tr). Yeni modüllerin Türkçesi 21 Ağu 2025'te güncellenmiş: Kapsayıcı sorguları [https://web.dev/learn/css/container-queries?hl=tr](https://web.dev/learn/css/container-queries?hl=tr), Sözde sınıflar (`:has()` dahil) [https://web.dev/learn/css/pseudo-classes?hl=tr](https://web.dev/learn/css/pseudo-classes?hl=tr), Özel mülkler (= custom properties) [https://web.dev/learn/css/custom-properties?hl=tr](https://web.dev/learn/css/custom-properties?hl=tr), İç içe yerleştirme (= nesting) [https://web.dev/learn/css/nesting?hl=tr](https://web.dev/learn/css/nesting?hl=tr), “Tablo” (= Grid) [https://web.dev/learn/css/grid?hl=tr](https://web.dev/learn/css/grid?hl=tr).
- **web.dev Learn Accessibility**: [https://web.dev/learn/accessibility/welcome?hl=tr](https://web.dev/learn/accessibility/welcome?hl=tr) · **Learn Responsive Design**: [https://web.dev/learn/design/welcome?hl=tr](https://web.dev/learn/design/welcome?hl=tr).
- **MDN** (yalnız İngilizce; `/tr/` adresleri en-US'e yönleniyor): [https://developer.mozilla.org/en-US/docs/Learn_web_development](https://developer.mozilla.org/en-US/docs/Learn_web_development). Başvuru için [https://developer.mozilla.org/en-US/docs/Web/HTML](https://developer.mozilla.org/en-US/docs/Web/HTML) ve [https://developer.mozilla.org/en-US/docs/Web/CSS](https://developer.mozilla.org/en-US/docs/Web/CSS).

> **Dikkat:** web.dev'in Türkçesi makine çevirisi: Grid modülünün başlığı “Tablo”, custom properties ise “Özel mülkler” olarak çevrilmiş. Bir terimi anlamazsan adresteki `hl=tr`'yi `hl=en` yap. İngilizce okumak, teknik İngilizce pratiği de olur.

### Önerilen sıra

1. **Koray Aslan “2024 HTML Dersleri”** (2:25): hepsini izle. 1. bölümdeki editör tercihi kısmını hızlı geçebilirsin. Ana dersler 9 (form, 35 dk) ve 11 (semantik). Tekrar istersen Trueverse'in 1,5 saatlik videosuna bak (formlar 1:05:50'de başlıyor).
2. **Koray Aslan “2024 CSS Dersleri”** (5:12): listenin en altındaki “1. Bölüm”den başla. Mutlaka izle: 1–3, 7–9, 13–17, 20–22 (~3,5 sa; seçiciler, kutu modeli, box-sizing, Flexbox, position, pseudo, nesting, değişkenler, media query). Hızlı geç: 4–6, 10–12, 18–19 (inline stil, renk, arka plan, metin, font, ikon, transition, transform). Ders kodları: [https://github.com/imGrappa/2024-css-dersleri](https://github.com/imGrappa/2024-css-dersleri)
3. **Grid ve responsive**: Zafer Ayan 5. ders “CSS Grid ile Modern Web Tasarımı” (15 dk) [https://www.youtube.com/watch?v=T01NU_rxjgY](https://www.youtube.com/watch?v=T01NU_rxjgY) ve 15. ders “Responsive Design & Media Queries” (11 dk) [https://www.youtube.com/watch?v=1xExPQU3HKY](https://www.youtube.com/watch?v=1xExPQU3HKY). Serinin JavaScript derslerini (7–14, 16–17) JS aşamasına bırak. Grid'i daha derin istersen Emin Başbayan “Css Grid - Css Ders 7” (24 dk): [https://www.youtube.com/watch?v=mCIOcFGJh-Y](https://www.youtube.com/watch?v=mCIOcFGJh-Y)
4. **Modern CSS ve erişilebilirlik (web.dev, Türkçe)**: Kapsayıcı sorguları, Sözde sınıflar (`:has()`), Özel mülkler ve İç içe yerleştirme modülleri; Learn HTML'den Formlar ve Odak; Learn Accessibility'nin ilk modülleri. MDN'i ders olarak değil, başvuru (sözlük) olarak kullan.

**Duruma göre:** Tek ve daha uzun bir ücretsiz seri istersen Emin Başbayan'ı izle (13,5 sa). En yeni seriyi istersen Kod Mimari'yi seç: Grid ve WAI-ARIA da var, ama az izlenmiş. Zaman çok darsa Eren Aktaş'ın iki videosunu (~3 sa) izleyip 3. ve 4. maddelere geç. Sertifika istersen BTK “Web Tabanlı Mobil Uygulama Geliştirme”nin 5–8. haftalarını izle; 12–14. haftalar HTML'in ASP.NET Core MVC'ye bağlandığı yeri gösteriyor. Ücretli tek kurs istersen BilGen'in HTML+CSS kısmını al, Grid için yine 3. maddeye bak.

### Doğrulayamadıklarım

- BTK videoları e-Devlet girişi istediği için açılmadı. Değerlendirme ders adlarına ve sürelerine dayanıyor; “8.5 Table” dersinin konusu bilinmiyor.
- Videolara ekran kontrolü yapmadım. Koray Aslan için kanıt GitHub'daki ders kodu, diğerleri için ders adı, açıklama ve yükleme tarihi.
- KOD SENDE'deki mini sitenin float ile kurulduğunu ders sırasından çıkardım. Kodlar video yorumlarında, görmedim.
- Kod Mimari'nin kesin yükleme tarihlerine bakamadım; YouTube otomatik isteklere robot doğrulaması göstermeye başladı ve doğrulamayı çözmedim. Sayfadaki göreli tarihleri kullandım.
- Patika (skillcamp.dev) derslerinin gerçek süresi ve çekim tarihi; Techcareer'in eğitmeni ve tarihi; Coddy derslerinin dili.
- Ücretli kursların anlatım kalitesi; özellikle Vacit Özdemir (1 puan) ve Atakan Anıl Genç (0 puan).
- Turkcell Geleceği Yazanlar'da güncel bir HTML/CSS kursu bulamadım; arama sonuç vermedi.

## JavaScript ve TypeScript — Türkçe eğitimler

> **Özet:** Hepsi ücretsiz bir yol yeter. **JS:** Mehmet Pekcan “Modern JavaScript” (3 sa) ile modern sözdizimini hızla gör → PROTOTURK “30 Günde Javascript”in seçili günleriyle (Set/Map, sınıf, JSON, Promise/fetch/async, closure, DOM ve olaylar) tamamla → Arin Yazılım “JavaScript Karmaşası”ndan `this`, prototype, hoisting ve event loop bölümlerini izle (C#'tan gelenin takıldığı yerler). **TS:** Emin Başbayan “1 Saatte TypeScript” (ekranda `typescript 7.0.2`) → Gökhun Yayla “A-Z'ye TypeScript Eğitimi” (22 kısa ders, Eki–Kas 2026) → Vierone'un ileri tip dersleri (generics, conditional types, `infer`, `satisfies`). Ücretli tek bir kaynak istersen yalnız TS için Yasin Dalkılıç “Baştan Sona TypeScript”i al. Modül/npm/Vite konusunu ücretsiz Türkçe kursların hiçbiri düzgün anlatmıyor. Bunu resmî dokümandan tamamla. BTK “Javascript Temelleri”, Volkan Alakent “A'dan Z'ye Javascript [2026]” ve 2020 dönemi Webpack/Heroku kurslarını önermiyorum.

> **Kural:** Etiketler: [Kesin güncel] = sürüm ekranda ya da repoda görüldü · [Muhtemelen güncel] = tarih ve içerik ölçüte uyuyor ama sürüm görülmedi · [Eski, konu geçerli] = anlatılan dil özellikleri bugün de doğru, ama araçlar veya kapsam eski · [Eski — kaçın].
>
> **JS ölçütü:** ES2015+ (let/const, arrow, modules, destructuring, spread), Promise / async-await, fetch, DOM ve olaylar, npm/Vite. Eski işaretleri: yalnız `var`, jQuery merkezli, yalnız callback, HTML'de `onclick`, IE uyumluluğu.
>
> **TS ölçütü:** 5.x ve üstü, strict mod, generics, utility types, narrowing, tsconfig. React ile TS anlatıyorsa artı puan.
>
> Puan = C# gibi bir dili bilen ama önyüzde yeni olan bir okur için 10 üzerinden verdiğim not; programlamaya sıfırdan başlıyorsan “yeni başlayana göre” diye işaretlenen kurslar sana daha uygun olabilir. Konu/proje oranı ders adları ve süreleri toplanarak hesaplandı (yaklaşık). YouTube verileri oynatma listesi ve video sayfalarından, Udemy verileri herkese açık kurs ve müfredat uçlarından, BTK verileri katalog sayfasından alındı. Tümü 27 Kas 2026.

### TypeScript bugün nerede? (npm ve resmî blog, 27 Kas 2026)

> **Özet:** Güncel sürüm **7.0.2** (8 Tem 2026). TS 7 derleyicisi Go ile yeniden yazıldı ve yaklaşık 10 kat hızlı. Dil ve tip sistemi 5.x ile aynı kaldı, değişen şey **tsconfig varsayılanları**. 5.x ile çekilmiş bir kursun tip anlatımı hâlâ geçerli. Yalnız kurulum ve tsconfig dersleri farklı görünür.

| Sürüm | Tarih (npm) | Okuyucu için anlamı |
| --- | --- | --- |
| 5.0 | 16 Mar 2023 | Ölçütün alt sınırı. `satisfies` 4.9'da gelmişti (Kas 2022). |
| 5.9 | 31 Tem 2025 | JavaScript tabanlı derleyicinin son 5.x sürümü. |
| 6.0 | 23 Mar 2026 | “Köprü” sürümü. `strict` artık varsayılan olarak açık, `module: esnext`, `target` güncel ES ve `types: []`. `target: es5`, `baseUrl`, `moduleResolution: node`, `outFile` ve AMD/UMD kullanımdan kalktı. |
| 7.0 | 8 Tem 2026 | Go ile yazılmış yerel derleyici. Kurulum yine `npm install -D typescript`, komut yine `tsc`. 6.0'da kullanımdan kalkanlar artık hata veriyor. |
| 7.1 beta | 20 Eki 2026 | Yeni programlama API'si geliyor. Öğrenen biri için fark yok. |

> **Dikkat:** Eski bir kursta `tsc --init` çıktısında `"target": "es5"`, `"module": "commonjs"` ya da `baseUrl` görürsen bu kısmı geç. TS 7'de bunlar hata verir. `namespace`'i `module` anahtar sözcüğüyle yazan ve `outFile` ile tek dosya üreten eski dersler de artık çalışmaz. Kaynak: [https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/) · [https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)

### JavaScript — karşılaştırma

> **Özet:** 2022–2023'te çekilmiş ES6+ ve async/await anlatan ücretsiz seriler bugün de doğru. JS'in çekirdeği o tarihten beri değişmedi. Asıl eksik araç tarafında: modül, npm ve Vite'ı Türkçe ücretsiz anlatan derli toplu bir seri bulamadım. Ücretli kurslar arasında en eksiksiz konu kapsamı Yasin Dalkılıç'ta.

| Eğitim | Yer · ücret | Süre | Konu / proje | Güncellik kanıtı | Puan | Etiket |
| --- | --- | --- | --- | --- | --- | --- |
| Modern JavaScript — Mehmet Pekcan | YouTube · ücretsiz | 24 video, 3,0 sa | ~%83 / %17 | 20–29 Oca 2023. map/filter/find, destructuring, spread, Promise, async/await ve “yeni nesil” operatörler var | 8 | [Muhtemelen güncel] |
| 30 Günde Javascript — PROTOTURK (Tayfun Erbilen) | YouTube · ücretsiz | 29 video, 18,1 sa | ~%80 / %20 | 8 Oca 2022 – 14 Oca 2023 (listenin sonundaki 3 örnek video Tem–Ağu 2023). HOF, Set/Map, sınıf, JSON, storage, Promise/fetch/async-await, closure, DOM ve olaylar var | 8 (seçili günler) | [Muhtemelen güncel] |
| JavaScript Karmaşası — Arin Yazılım | YouTube · ücretsiz | 12 video, 8,7 sa | %100 kavram | 5 Eyl 2020 – 25 Şub 2021. Repo: ArinSoftware/JSComplex. Liste Promise'te bitiyor, async/await yok | 7 (derinlik) | [Eski, konu geçerli] |
| Javascript Dersleri — Enes Bayram | YouTube · ücretsiz | 115 video, 27,3 sa | ~%67 / %33 | 15 Tem 2022 – 11 Nis 2023. ES6 (87–94), sınıflar, XHR → Promise → fetch → async/await var. Modül ve npm yok | 6 | [Muhtemelen güncel] |
| Sıfırdan JavaScript Dersleri — Emin Başbayan | YouTube · ücretsiz | 31 video, 11,9 sa | ~%67 / %33 | 27 Ağu 2022 – 20 May 2023. “Modern JavaScript” (44 dk) ve “Asenkron JS ve API” (55 dk) videoları var | 6 | [Muhtemelen güncel] |
| JavaScript \| Giriş — Kodluyoruz (= Patika/Skillcamp “JavaScript”) | YouTube + skillcamp.dev · ücretsiz | 49 video, 7,9 sa | ~%89 / %11 | Tüm videolar 28 Oca 2021'de yüklenmiş. Skillcamp “Mar 2026 güncellendi” diyor ama videolar aynı. Promise ve async/await yok, yalnız fetch var | 5 | [Eski, konu geçerli] |
| 2025 Javascript Dersleri — Koray Aslan | YouTube · ücretsiz | 16 video, 3,0 sa | ~%80 / %20 | 13 Mar – 7 Nis 2025. let/const, map/filter/find, destructuring, spread var. Asenkron konular hiç yok | 4 | [Muhtemelen güncel] (yarım) |
| Baştan Sona JavaScript — Yasin Dalkılıç | Udemy · ücretli | 452 ders, 47,1 sa | ~%93 / %7 | Tem 2023'te yayınlandı, o tarihten sonra güncellenmedi. Promise.all/any/allSettled, modüller, npm/yarn/pnpm, Vite/Webpack/ESLint/Prettier (bölüm 46), event loop, V8 ve Web API'leri var. 4,48 (62) | 7 (bölüm seçerek) | [Muhtemelen güncel] |
| JavaScript 2026: Modern Web Mimarisinin Anahtarı — Türkiye Yazılım Akademisi | Udemy · ücretli | 191 ders, 30,1 sa | ~%52 / %48 | 2018'de açıldı, son güncelleme 26 Mar 2026. Araç bölümü “Webpack, Babel & ES6 Module” (2018 dönemi). 4,64 (3.060), 20.806 öğrenci | 5 | [Eski, konu geçerli] |
| Komple Sıfırdan İleri Düzey Javascript — Metehan Yıldırım | Udemy · ücretli | 71 ders, 11,1 sa | ~%60 / %40 | Eyl 2023, güncelleme Oca 2024. ES6 ve asenkron konulara toplam yaklaşık 2 sa ayrılmış | 4 | [Muhtemelen güncel] |
| A'dan Z'ye Javascript [2026] — Volkan Alakent | Udemy · ücretli | 677 ders, 64,7 sa | ~%92 / %8 | Haz 2026'da yayınlandı ama müfredatta Promise, async/await ya da modül dersi yok. 20 sa DOM metot kataloğu ve “JSON, XML ve AJAX” bölümü var | 3 | [Eski — kaçın] |
| Sıfırdan Zirveye Javascript ve NodeJS Kursu 2020 — Emre Altunbilek | Udemy · ücretli | 331 ders, 77,1 sa | JS ~%45, kalanı Node/HTML/CSS | 2020'de yayınlandı. Parcel/Webpack, Heroku deploy, EJS ve Passport içeriyor | 3 | [Eski — kaçın] |
| Javascript Temelleri — Fahrettin Erdinç | BTK Akademi · ücretsiz (e-Devlet girişi) | 251 ders, 25:44 sa | Programlamaya sıfırdan giriş | Haz 2023'te yayınlandı. Müfredatta arrow, destructuring, Promise, async, fetch ya da modül yok. Olaylar HTML'deki `onclick` ile anlatılıyor. Hedef: “Bootstrap ve JQuery'ye hazırlık” | 2 | [Eski — kaçın] |

### JavaScript — anahtar konu kapsaması

| Konu | Pekcan | Prototurk 30G | Arin Karmaşa | Enes B. | Emin B. | Kodluyoruz | Yasin D. (ücretli) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| let/const, arrow, template literal | ✔ | ✔ | ✔ (hoisting dahil) | ✔ | ✔ | ✔ | ✔ |
| destructuring, spread/rest | ✔ | ✔ | ✔ | ✔ | ✔ (Modern JS) | destructuring | ✔ |
| map/filter/find/reduce (≈ LINQ) | map/filter/find | ✔ HOF günü | — | dizi metotları | ✔ | map/filter | ✔ |
| this, closure, prototype | ✘ | closure | ✔ (en iyi anlatım) | this/super | OOP | ✘ | ✔ call/apply/bind |
| class, inheritance | ✘ | ✔ | ✔ | ✔ | ✔ | ✘ | ✔ |
| Promise, async/await, fetch | ✔ (fetch görülmedi) | ✔ | Promise (async/await yok) | ✔ | ✔ | yalnız fetch | ✔ + Promise.all/any |
| Event loop | ✘ | ✘ | ✔ call stack | ✘ | ? | ✘ | ✔ |
| DOM, olaylar (addEventListener) | proje içinde | ✔ | ✘ | ✔ | ✔ | ✔ | ✔ |
| import/export modülleri | ✘ | ✘ | ✘ | ✘ | ? | ✘ | ✔ (bir kısmı CommonJS) |
| npm / package.json / Vite | ✘ | ✘ | ✘ | ✘ | ✘ | Node kurulumu | npm/yarn/pnpm + Vite (bölüm 46) |
| try/catch | ✘ | ✔ | ✘ | ? | ? | ✔ | ✔ |

? = ders adından anlaşılmıyor. Hiçbir ücretsiz Türkçe seride Vite yok (ücretlilerde yalnız Yasin Dalkılıç'ın 46. bölümünde var). Bunu Kurulum kitabındaki (`Kurulum ve Yayınlama`, bölüm 3.1 React + Vite + TypeScript) iskeletten ve [https://vite.dev/guide/](https://vite.dev/guide/) sayfasından öğren.

### JavaScript — adaylar

#### 1. Modern JavaScript — Mehmet Pekcan [Muhtemelen güncel] · ücretsiz · 8/10

[https://www.youtube.com/playlist?list=PLf3cxVeAm439cpgIzbcnpbvFkLNw7KYxW](https://www.youtube.com/playlist?list=PLf3cxVeAm439cpgIzbcnpbvFkLNw7KYxW) · 24 video, 3,0 sa · 30.846 görüntülenme · 20–29 Oca 2023. **Neden ilk:** Liste açıklaması “React, Vue gibi framework'lere girmeden önce bilinmesi gerekenler” diyor. Dersler kısa (1,5–19 dk), dolgu yok. **İçerik:** değişkenler, primitive tipler, dizi, nesne, fonksiyon, forEach/map/filter/find, refactoring, destructuring, spread, iki DOM projesi (Counter, Todo), callback hell, Promise, async/await ve yeni nesil operatörler. **Eksik:** sınıf, `this`, modül, try/catch, olaylara ayrı ders ve npm/Vite.

#### 2. 30 Günde Javascript — PROTOTURK (Tayfun Erbilen) [Muhtemelen güncel] · ücretsiz · 8/10 (seçili günler)

[https://www.youtube.com/playlist?list=PLfAfrKyDRWrGIER-yXLliD_47T_5FY8Qd](https://www.youtube.com/playlist?list=PLfAfrKyDRWrGIER-yXLliD_47T_5FY8Qd) · 29 video, 18,1 sa · 1. gün 286 bin görüntülenme · 8 Oca 2022 – 14 Oca 2023 (son 3 örnek video Tem–Ağu 2023). **İçerik:** Gün sıralaması herkese açık “30 Days of JavaScript” müfredatıyla aynı (alıştırmalar için: [https://github.com/Asabeneh/30-Days-Of-JavaScript](https://github.com/Asabeneh/30-Days-Of-JavaScript)): veri türleri, koşul, dizi, döngü, fonksiyon, kapsam/nesne, **higher-order fonksiyonlar**, **Set/Map**, destructuring/spread/rest, RegExp, console, hata yönetimi, **sınıflar**, JSON, Web Storage, **Promise/fetch/async-await**, closure, temiz kod, DOM 1–3 (olaylar) ve örnek uygulamalar. **Dikkat:** Her gün 9–95 dakikalık canlı anlatım. Başka bir dili (ör. C#) biliyorsan 1–8. günleri hızla geç. Modül ve npm yok.

#### 3. JavaScript Karmaşası — Arin Yazılım [Eski, konu geçerli] · ücretsiz · 7/10

[https://www.youtube.com/playlist?list=PL-Hkw4CrSVq-lamHDwl1J1oI4nwCYYW30](https://www.youtube.com/playlist?list=PL-Hkw4CrSVq-lamHDwl1J1oI4nwCYYW30) · 12 video, 8,7 sa · Eyl 2020 – Şub 2021 · kod: [https://github.com/ArinSoftware/JSComplex](https://github.com/ArinSoftware/JSComplex). **Neden listede:** Kurs değil, “neden böyle?” dersleri: const/let/var ve hoisting, “değiştirmek” ile “atamak” farkı, fonksiyon ifadeleri ve IIFE, `this`, constructor function, prototype ve `__proto__`, class/extends/super, arrow function, call stack ve callback, Promise. C#'tan gelen birinin en çok şaşırdığı konular bunlar. **Eksik:** async/await, DOM ve modül yok. Eski olduğu için tek başına değil, tamamlayıcı olarak izle.

#### 4. Javascript Dersleri — Enes Bayram [Muhtemelen güncel] · ücretsiz · 6/10

[https://www.youtube.com/playlist?list=PLURN6mxdcwL86Q8tCF1Ef6G6rN2jAg5Ht](https://www.youtube.com/playlist?list=PLURN6mxdcwL86Q8tCF1Ef6G6rN2jAg5Ht) · 115 video, 27,3 sa · 2,1 milyon görüntülenme · 15 Tem 2022 – 11 Nis 2023. Programlamaya yeni başlayana göre hazırlanmış. İlk 62 video C# bilen biri için gereksiz (ATM, TYT puanı, Armstrong sayısı gibi uygulamalar). **Kullanışlı kısım:** 63–75 (DOM ve olaylar), 76–77 (storage), 87–94 (ES6: arrow, destructuring, spread, for-of, Map, Set, template literal), 101–110 (asenkron: callback → AJAX/XHR → Promise → fetch → async/await). Modül, npm ve hata yönetimi yok.

#### 5. Sıfırdan JavaScript Dersleri — Emin Başbayan [Muhtemelen güncel] · ücretsiz · 6/10

[https://www.youtube.com/playlist?list=PLdz-gps4GThx8ShOctECPgFZNoH09hX6b](https://www.youtube.com/playlist?list=PLdz-gps4GThx8ShOctECPgFZNoH09hX6b) · 31 video, 11,9 sa · 27 Ağu 2022 – 20 May 2023. Uzun tek konu videoları: DOM (38 dk + 49 dk uygulama), OOP (43 + 45 dk), “Modern JavaScript” (44 dk), “Asenkron JavaScript ve JavaScript API” (55 dk). Enes Bayram'dan kısa, ama aynı yeni başlayan seviyesinde.

#### 6. Baştan Sona JavaScript — Yasin Dalkılıç [Muhtemelen güncel] · ücretli · 7/10 (bölüm seçerek)

[https://www.udemy.com/course/bastan-sona-javascript/](https://www.udemy.com/course/bastan-sona-javascript/) · 47,1 sa, 452 ders · 4,48 (62) · 572 öğrenci · 3 Tem 2023'te yayınlandı, o tarihten sonra güncellenmedi. **Artısı:** Türkçe kurslar arasında konu kapsamı en geniş olanı ve neredeyse tamamı konu anlatımı: scope, mutable/immutable, prototype, call/apply/bind/this, Map/Set, Intl, hata yönetimi, **Promise.all/race/any/allSettled**, “JavaScript nasıl çalışır”, V8, **modüler JS**, DOM ve olaylar, **npm/yarn/pnpm/package.json**, **Vite** (bölüm 46: Vite, Webpack, Babel, ESLint, Prettier), Web API'leri, tarayıcı depolama ve debug. **Dikkat:** 47 saati baştan izleme, eksik konuların bölümünü seç. Modül bölümünün son dersi “CommonJS için son söz”. ESM ve CommonJS farkını ayrıca kontrol et.

#### 7. Önerilmeyenler ve kısa notlar

- **Kodluyoruz “JavaScript | Giriş”** ([https://www.youtube.com/playlist?list=PLGrTHqyRDvx6PqKkqSPwph57HNN4RWgR2](https://www.youtube.com/playlist?list=PLGrTHqyRDvx6PqKkqSPwph57HNN4RWgR2)). Aynı içerik Patika'nın yeni adresi Skillcamp'te ücretsiz “JavaScript” kursu olarak duruyor ([https://www.skillcamp.dev/courses/javascript](https://www.skillcamp.dev/courses/javascript); sayfa “24h” diyor ama videolar toplam 7,9 sa). Videolar 2021 tarihli. Promise, async/await ve sınıf yok. Patika'da ayrı bir TypeScript kursu bulamadım.
- **Koray Aslan “2025 Javascript Dersleri”** ([https://www.youtube.com/playlist?list=PLW5s23IMsrJaGLsu-N-JGs9HThtR8SW9J](https://www.youtube.com/playlist?list=PLW5s23IMsrJaGLsu-N-JGs9HThtR8SW9J)): güncel ama yarım kalmış. TodoApp'te bitiyor, asenkron konular hiç yok.
- **Türkiye Yazılım Akademisi “JavaScript 2026”** ([https://www.udemy.com/course/modern-javascript-kursu/](https://www.udemy.com/course/modern-javascript-kursu/)): başlıkta “2026” yazıyor ama 2018 yapısı duruyor. Araç bölümü Webpack + Babel, yarısı proje. İçinde 1,5 saatlik TS bölümü var.
- **Volkan Alakent “A'dan Z'ye Javascript [2026]”** ([https://www.udemy.com/course/javascript-volkanalakent/](https://www.udemy.com/course/javascript-volkanalakent/)): 64,7 sa ve Haz 2026 tarihli olmasına rağmen Promise, async/await ve modül dersi yok. Bir “metot kataloğu”. Kaçın.
- **Emre Altunbilek 2020** ([https://www.udemy.com/course/sifirdan-zirveye-javascript-ve-nodejs-kursu/](https://www.udemy.com/course/sifirdan-zirveye-javascript-ve-nodejs-kursu/)): 4,48 (1.136), ama Parcel/Webpack, Heroku ve Passport dönemine ait. **Metehan Yıldırım** ([https://www.udemy.com/course/sifirdan-ileri-duzey-javascript/](https://www.udemy.com/course/sifirdan-ileri-duzey-javascript/)): proje ağırlıklı, ES6 ve asenkron konulara toplam 2 sa.
- **BTK “Javascript Temelleri”** ([https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317](https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317)) ve **BTK “Web Tabanlı Mobil Uygulama Geliştirme”** (Zafer Cömert, Eyl 2026, [https://www.btkakademi.gov.tr/portal/course/web-tabanli-mobil-uygulama-gelistirme-68845](https://www.btkakademi.gov.tr/portal/course/web-tabanli-mobil-uygulama-gelistirme-68845); JS'e yalnız 3 hafta ayrılmış, asenkron konu yok). BTK'da ayrı bir TypeScript eğitimi yok: katalogda “typescript” araması 14 sonuç veriyor, ama TS yalnız Angular 7 gibi başka eğitimlerin içinde geçiyor.
- Taranıp derinlemesine incelenmeyenler: KOD SENDE “JavaScript Dersleri (2024)” (47 kısa video, 3,9 sa, Eyl 2024), KOD LAB “JAVASCRİPT DERSLERİ 2025” (27 video, 2,7 sa, döngülerde bitiyor), Mert Buldur “Modern Javascript Eğitimi” (30 video, 4,0 sa, 2021–22), Berkant KAYA “Tüm Detaylarıyla JAVASCRIPT (4,5 sa)” (tek video, 2023). Sürümlerini doğrulamadım.

### TypeScript — karşılaştırma

> **Özet:** TS 7 dönemini ekranda gösteren iki ücretsiz Türkçe kaynak var: Emin Başbayan (`typescript 7.0.2` ekranda) ve Gökhun Yayla (Eki–Kas 2026, repo TS 6+ varsayılanlarına uyuyor). İleri tipler için en derin ücretsiz anlatım Vierone'da (TS 4.9 dönemi, tip konuları hâlâ geçerli). Ücretli tarafta en kapsamlısı Yasin Dalkılıç (19,5 sa).

| Eğitim | Yer · ücret | Süre | Konu / proje | Güncellik kanıtı | Puan | Etiket |
| --- | --- | --- | --- | --- | --- | --- |
| 1 Saatte TypeScript Öğren — Emin Başbayan | YouTube · ücretsiz | tek video, 70 dk | %100 konu (örnekli) | 23 Eki 2026. 6:13'te package.json: `"typescript": "7.0.2"`, `@types/node 24.13.5`. tsconfig: `strict`, `noUncheckedIndexedAccess`, `module: nodenext` | 8 | [Kesin güncel] |
| A-Z'ye TypeScript Eğitimi — Gökhun Yayla | YouTube · ücretsiz | 22 video, 1,3 sa | %100 konu (küçük örnekler) | 27 Eyl – 8 Kas 2026. Repo: `tsconfig`'te yalnız `strict: true` var. Tsconfig'siz derlenen dosyada `"use strict"` ve `const` korunmuş: bu TS 6+ varsayılanlarına uyuyor (sürüm numarası yazmıyor) | 8 | [Muhtemelen güncel] (repo kanıtı güçlü) |
| TypeScript Dersleri — Vierone | YouTube · ücretsiz | 28 video, 8,1 sa | ~%95 konu | 8 Eyl 2021 – 12 Oca 2023. Ders 27 `satisfies` (TS 4.9), ders 28 variance annotations (4.7) anlatıyor | 7 (ileri tipler) | [Eski, konu geçerli] |
| Baştan Sona TypeScript — Yasin Dalkılıç | Udemy · ücretli | 211 ders, 19,5 sa | ~%82 / %18 | 25 Mar 2025'te yayınlandı (TS 5.8 dönemi), o tarihten sonra güncellenmedi. 4,65 (24), 240 öğrenci | 8 | [Muhtemelen güncel] |
| Uygulamalı TypeScript: React ve Express ile Not Uygulaması — Emin Başbayan | Udemy · ücretli | 31 ders, 6,1 sa | proje içinde konu | Ekim 2026 videosunda tanıtılıyor. Udemy sayfası şu an “erişilemez” (UNAVAILABLE) dönüyor, müfredat herkese açık uçtan okundu. Puan görülemedi | 7 (erişilebilirse) | [Muhtemelen güncel] |
| TypeScript 2026 \| Uygulamalı TypeScript Eğitimi — Levent Ertunalılar | Udemy · ücretli | 49 ders, 8,6 sa | %100 konu | 5 Eyl 2024'te yayınlandı, son güncelleme 2 Eyl 2026. 4,32 (302), 4.761 öğrenci | 6 | [Muhtemelen güncel] |
| Modern TypeScript (2026) — Ömer Özkan | Udemy · ücretli | 106 ders, 18,1 sa | %100 konu | 23 Oca 2026. Başlangıç seviyesi; algoritma, döngü ve dizilere ~6 sa ayrılmış. 4,50 (8) | 5 | [Muhtemelen güncel] |
| Typescript — Metehan Yıldırım | Udemy · ücretli | 37 ders, 2,8 sa | %100 konu | Kas 2023 (TS 5.2–5.3 dönemi), güncellenmemiş | 4 | [Muhtemelen güncel] |
| TypeScript Dersleri — PROTOTURK · Tolga Ayas · Hasan Zeki Alp | YouTube · ücretsiz | 1,1 / 1,5 / 40,5 sa | — | PROTOTURK 7 videoda (tip çıkarımında) bitiyor, 2023. Tolga Ayas 2021, temel. Hasan Zeki Alp'in listesinde Eclipse/CodeMix ve 2–3 saatlik canlı kayıtlar var | 2–3 | [Eski — kaçın] |

### TypeScript — anahtar konu kapsaması

| Konu | Emin 1 sa | Gökhun Y. | Vierone | Yasin D. | Levent E. | Emin Udemy |
| --- | --- | --- | --- | --- | --- | --- |
| Temel tipler, type/interface, union/literal | ✔ | ✔ | ✔ | ✔ | ✔ | ✔ literal union |
| Narrowing / type guard | union | ✔ + discriminated union | ✔ type predicate | typeof/instanceof/keyof | ✔ | — |
| Generics | ✔ | ✔ | ✔ + conditional, infer | ✔ + constraints | 17 dk | — |
| Utility types (Partial/Pick/Omit/Record…) | Omit, Partial, Pick | ✔ | ✔ | ✔ (12 tanesi + mapped) | ✘ | Oluşturma ve güncelleme tiplerinde |
| unknown / any | — | ✔ | — | ✔ | any | — |
| tsconfig, strict | ✔ (TS 7) | ✔ strict mod | watch mode (eski) | ✔ (2 sa compiler options) | ✘ | ✔ web + API |
| Modüller, .d.ts, @types | — | import/export | ✔ modules | ✔ .d.ts, @types | ✘ | — |
| Tip güvenli fetch / async | — | ✔ | API örneği | ✔ | ✔ | ✔ Express + Zod |
| React ile TS | ✘ | ✘ | ✘ | 19 dk | ✘ | ✔ (props, olay tipleri, form) |
| `satisfies`, `as const` | — | as const | ✔ ikisi de | — | — | — |

### TypeScript — adaylar

#### 1. 1 Saatte TypeScript Öğren — Emin Başbayan [Kesin güncel] · ücretsiz · 8/10

[https://www.youtube.com/watch?v=Iutd8W1Ol0E](https://www.youtube.com/watch?v=Iutd8W1Ol0E) · 70 dk · 23 Eki 2026. **Kanıt:** 6:13'te terminalde `npm install -D --save-exact typescript@7.0.2 @types/node@24.13.5` ve package.json'da `"typescript": "7.0.2"`. 10:40'ta tsconfig'de `"target": "es2022"`, `"module": "nodenext"`, `"types": ["node"]`, `"strict": true` ve `"noUncheckedIndexedAccess": true`. **Bölümler:** kurulum, tsconfig, temel tipler ve tip çıkarımı, nesne, type ve interface, fonksiyon ve callback çıkarımı, union, generics, Omit/Partial/Pick. **Eksik:** narrowing'e ayrı bölüm ayrılmamış, unknown, sınıf ve React yok.

#### 2. A-Z'ye TypeScript Eğitimi — Gökhun Yayla [Muhtemelen güncel] · ücretsiz · 8/10

[https://www.youtube.com/playlist?list=PLXYLeRaJbzXo](https://www.youtube.com/playlist?list=PLXYLeRaJbzXo) · 22 video, 1,3 sa (her biri 2–6 dk) · 27 Eyl – 8 Kas 2026 · kod: [https://github.com/gokhunyayla/typescript-dersleri](https://github.com/gokhunyayla/typescript-dersleri). **Neden:** Her ders tek konu, “hata yap, gör, düzelt” biçiminde anlatılıyor. Kısa oturumlarla çalışmaya en uygun format bu. Sıra: temel tipler, tuple, fonksiyon, union/literal, type alias, interface, **tsconfig ve strict**, any/unknown, **tip daraltma**, DOM, sınıf ve erişim belirleyiciler, modüller, generics, enum ve `as const`, utility types, **tip güvenli fetch**, **discriminated union**, build (`noEmitOnError`). **Kanıt:** Repoda TS sürümü sabitlenmemiş (README'de `npm install -g typescript`). Ama tsconfig'siz derlenen `merhaba.js`'de `"use strict"` ve `const` korunmuş. TS 5.x'in varsayılanı ES5 ve strict kapalı olduğu için bu çıktı TS 6+ ile derlendiğini gösteriyor (çıkarım). **Not:** Repodaki commit'lerde yapay zekâ ortak yazar olarak görünüyor. Videolar çok yeni ve az izlenmiş (ilk ders 297 görüntülenme), yani topluluk geri bildirimi henüz yok.

#### 3. TypeScript Dersleri — Vierone [Eski, konu geçerli] · ücretsiz · 7/10 (seçili dersler)

[https://www.youtube.com/playlist?list=PLDI9Elaqezgy2cCm0oVrwA0tCDj96dCgb](https://www.youtube.com/playlist?list=PLDI9Elaqezgy2cCm0oVrwA0tCDj96dCgb) · 28 video, 8,1 sa · 8 Eyl 2021 – 12 Oca 2023. **Değeri:** Türkçede ileri tip sistemini anlatan neredeyse tek ücretsiz seri: generics (14), `as const` ve tuple (15), **conditional types** (16), **`infer`** (17), type predicate (18), template literal types (21), `this` (22), function overloading (24), declaration merging (25), **`satisfies`** (27). **Atla:** 1, 11 ve 13 (kurulum, watch mode, tarayıcı). Bunlar TS 4.x dönemine ait, tsconfig varsayılanları TS 6/7'de değişti.

#### 4. Baştan Sona TypeScript — Yasin Dalkılıç [Muhtemelen güncel] · ücretli · 8/10

[https://www.udemy.com/course/bastan-sona-typescript/](https://www.udemy.com/course/bastan-sona-typescript/) · 19,5 sa, 211 ders · 4,65 (24) · 25 Mar 2025. **Artısı:** Türkçe TS kursları arasında en kapsamlısı. “Typescript Compiler” bölümü 2 sa 8 dk (tsc --init, compiler options 1–8, include/exclude, extends, references). Utility types bölümünde Partial, Required, Readonly, Record, Pick, Omit, Exclude, Extract, NonNullable, Parameters, ReturnType, Awaited, mapped ve conditional types var. Ayrıca `.d.ts` ve `@types`, decorators ve Reflect metadata, Jest, React/Vue/Express ile TS ve ek kaynak olarak “TypeScript for Java & C# Developers” bağlantısı var. **C# için hızlı geç:** OOP, SOLID (S–D) ve Patterns (13 desen) bölümleri tanıdık gelecek. **Dikkat:** TS 5.8 dönemi, compiler options dersleri TS 7 varsayılanlarından farklı. React bölümü yalnız 19 dk.

#### 5. Uygulamalı TypeScript: React ve Express ile Not Uygulaması — Emin Başbayan [Muhtemelen güncel] · ücretli · 7/10 (erişilebilirse)

[https://www.udemy.com/course/uygulamali-typescript-egitimi/](https://www.udemy.com/course/uygulamali-typescript-egitimi/) · 6,1 sa, 31 ders. Ekim 2026'daki “1 Saatte TypeScript” videosunda bu kurs tanıtılıyor. **İçerik:** React + TS kurulumu, Express + TS API, ortam değişkenleri/CORS, literal union, oluşturma ve güncelleme tiplerini ayırma, `undefined`/`null`, ortak sözleşmeyi web tarafına taşıma, NoteCard bileşeni, controlled input ve **React olay tipleri**, form modelinin tiplenmesi, CRUD, **Zod ile çalışma zamanı doğrulaması**, merkezi hata yönetimi. “React önyüz + API” yapısındaki bir projeye en yakın Türkçe kurs bu. **Dikkat:** Udemy sayfası 27 Kas 2026'da “erişilemez” (UNAVAILABLE) dönüyor, puan ve öğrenci sayısı görülemedi. Satın almadan önce sayfanın açıldığını kontrol et.

#### 6. Diğer adaylar

- **Levent Ertunalılar “TypeScript 2026”** ([https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/](https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/)): en çok puanlanan Türkçe TS kursu (4,32 / 302). Ama 2 sa 17 dk veri türlerine, 1 sa 5 dk if/switch/for'a gidiyor. Generics yalnız 17 dk. Utility types, tsconfig ve modül bölümü yok. C# bilen biri için verimsiz.
- **Ömer Özkan “Modern TypeScript (2026)”** ([https://www.udemy.com/course/modern-typescript-sfrdan-ileri-seviyeye/](https://www.udemy.com/course/modern-typescript-sfrdan-ileri-seviyeye/)): güncel ama programlamaya yeni başlayan için hazırlanmış. Ücretsiz tanıtımı “30 Dakikada TypeScript Öğren” ([https://www.youtube.com/watch?v=VI3pVlOxk1c](https://www.youtube.com/watch?v=VI3pVlOxk1c), Şub 2026).
- **Metehan Yıldırım “Typescript”** ([https://www.udemy.com/course/typescript-q/](https://www.udemy.com/course/typescript-q/)): 2,8 sa, Kas 2023. Kısa ve ücretli, Emin Başbayan'ın ücretsiz videosu aynı işi görüyor.
- Tek videolar (sürümü görülmedi): Berkant KAYA “Sıfırdan İleri Seviyeye Typescript Eğitimi” ([https://www.youtube.com/watch?v=WdcZE4DkOuE](https://www.youtube.com/watch?v=WdcZE4DkOuE), 110 dk, 3 May 2024, bölüm listesi yok), İsmail Şimşek / MultiGroup “TypeScript'e Giriş ve Temel Eğitimi” ([https://www.youtube.com/watch?v=D3XwO6yUmKk](https://www.youtube.com/watch?v=D3XwO6yUmKk), 136 dk, 25 Mar 2026, açıklaması boş).
- React + TS'in ücretsiz kaynağı resmî sayfa: [https://tr.react.dev/learn/typescript](https://tr.react.dev/learn/typescript). Enes Bayram'ın React listesinde de TS kullanımına ayrılmış birkaç video var (ör. 41. video, 2024).

### C# bilen biri için hızlı geçilebilecek bölümler

> **Özet:** Söz dizimi ve OOP tanıdık, hızlı geç. JS'in **çalışma modeli** (this, closure, event loop, referanslar) ile TS'in **yapısal tip sistemi** (union, narrowing, tiplerin çalışma zamanında silinmesi) ise yeni. Bunlarda yavaşla.

|  | Hızlı geç (C#'ta karşılığı var) | Yavaşla (C#'tan farklı) |
| --- | --- | --- |
| JS | if/else, switch, for/while, break/continue, operatörlerin çoğu, fonksiyon tanımı, string/Math/Date metotları, sınıf, constructor, kalıtım ve static söz dizimi, try/catch, “uygulama” videoları (ATM, BKİ, çarpım tablosu…) | `===` ile `==` farkı ve truthy/falsy · `let`/`const`/`var` ve hoisting · `this`'in çağrı yerine göre değişmesi · closure · prototype · referans tipleri ve değişmez güncelleme (React'ta şart) · map/filter/reduce (≈ LINQ Select/Where/Aggregate) · Promise (≈ `Task`) ve event loop (tek iş parçacığı) · fetch'in HTTP hatasında reddetmemesi (`res.ok` kontrolü) · `?.` ve `??` · import/export · DOM ve olaylar |
| TS | sınıf, erişim belirleyiciler, interface tanımı, abstract, enum, temel generics, function overloading, decorators (≈ attribute), OOP/SOLID/design pattern bölümleri, IDE ve kurulum anlatımları | **yapısal tipleme** (isim değil şekil uyumu) · union ve literal tipler · narrowing ve discriminated union (≈ pattern matching) · `unknown` ile `any` farkı · utility types · `type` ile `interface` farkı · `strict` ve tsconfig · **tipler çalışma zamanında yok** (API verisi için Zod gibi doğrulama gerekir) · `as const` ve `satisfies` |

### Ücretsiz başvuru kaynakları (okumak için)

- **MDN JavaScript Guide** (İngilizce, resmî ve otoriter): [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide). Modüller için: [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules). MDN'in Türkçe sürümü yok.
- **javascript.info** (İngilizce): [https://javascript.info/](https://javascript.info/). **Türkçe çevirisi** de var: [https://tr.javascript.info/](https://tr.javascript.info/). Sitenin çeviri sayfasına göre Türkçe çeviri %64'te, son birleştirme 11 Oca 2026. Eksik bölümler İngilizce okunur.
- **TypeScript Handbook** (İngilizce, resmî): [https://www.typescriptlang.org/docs/handbook/intro.html](https://www.typescriptlang.org/docs/handbook/intro.html). C# geliştiricisi için ayrı bir sayfa da var: [https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html). Sitenin Türkçe sürümü yok (`/tr/` 404 veriyor).
- Vite: [https://vite.dev/guide/](https://vite.dev/guide/) (İngilizce, resmî).

### Önerilen sıra

1. **JS, hızlı modern tur:** Mehmet Pekcan “Modern JavaScript”in tamamı (3 sa).
2. **JS, eksikleri kapat:** PROTOTURK “30 Günde Javascript”ten 9–11 (HOF, Set/Map, destructuring), 14 (hata), 15 (sınıf), 16 (JSON), 17 (storage), 18 (Promise/fetch/async), 19 (closure) ve 21–23. günler (DOM ve olaylar). 1–8. günleri yalnız göz gezdirerek geç.
3. **JS, C#'tan farklı olanlar:** Arin “JavaScript Karmaşası”ndan 01 (hoisting), 03–04 (this, prototype), 08 (this), 10 (call stack) ve 11 (Promise).
4. **JS, araçlar:** MDN Modules rehberi + Vite rehberi + kurulum kitabındaki Vite iskeleti. Ücretli seçenek istersen Yasin Dalkılıç “Baştan Sona JavaScript”ten yalnız 25, 26, 28, 31 ve 46. bölümler (Promise, event loop, modül, npm, Vite).
5. **TS, temel:** Emin Başbayan “1 Saatte TypeScript” (TS 7.0.2).
6. **TS, konu konu pekiştir:** Gökhun Yayla “A-Z'ye TypeScript Eğitimi” (özellikle 10, 11, 12, 17, 19, 20, 21). Repodaki kodu kendi makinende derle.
7. **TS, ileri tipler:** Vierone 14–18, 21 ve 27. dersler.
8. **React + TS:** [https://tr.react.dev/learn/typescript](https://tr.react.dev/learn/typescript). Ücretli bir proje kursu istersen Emin Başbayan'ın React + Express + Zod kursu (sayfası erişilebilir olursa). Derinlik istersen Yasin Dalkılıç “Baştan Sona TypeScript”.

> **Dikkat:** Doğrulanamayanlar: Levent Ertunalılar, Yasin Dalkılıç ve Ömer Özkan kurslarında kullanılan TS sürümü (önizleme videoları açılmadı, yalnız tarih var). Emin Başbayan'ın Udemy kursunun neden “erişilemez” göründüğü (yayından kaldırılmış mı, bölgeye mi kapalı, belli değil). Gökhun Yayla'nın sürümü (repodaki derleyici çıktısından çıkarım). Ücretsiz JS serilerinde Node/Vite sürümü (hiçbiri Vite kullanmıyor).
>
> 27 Kas denetimi: Emin Başbayan videosundaki 6:13 ve 10:40 kareleri yeniden izlenmedi (tarih, süre ve kanal doğrulandı). Enes Bayram, Emin Başbayan JS, Koray Aslan ve Kodluyoruz listelerinin tarih aralıkları ile BTK müfredat iddiaları bu denetimde doğrulanmadı.

## React (+ JS/TS) — Türkçe eğitimler

> **Özet:** Ücretsiz bir sıra yeterli: **1)** Arin Yazılım “React 2025” (YouTube, ~6,5 sa, React 19 + Vite ekranda görüldü) ile temel kavramlar → **2)** BTK Akademi “React JS” (Sadık Turan, 14 sa) ile useEffect, formlar, useRef, Context, useReducer, custom hook → **3)** BTK “React Js İleri Seviye” (14 sa) ile React Router (loader/action), Redux Toolkit, React Hook Form ve test. TypeScript ve React 19'a özgü API'ler (Actions, `useActionState`, `use`) için Türkçe bir kurs bulamadım. Bunları resmî dokümandan ve kısa bir TS kursundan tamamla. Görkemli Yazılım (oranı kötü), Engin Demiroğ BTK (sınıf bileşenleri, 2019 dönemi) ve 66 saatlik canlı kayıt bootcamp'i önermiyorum.

> **Kural:** Etiketler: [Kesin güncel] = React 19/Vite ekranda ya da package.json'da görüldü · [Muhtemelen güncel] = tarih ve araç uygun ama sürüm görülmedi · [Eski — kaçın] = CRA, sınıf bileşeni ya da 2023 öncesi çekim. Konu/proje oranı, müfredattaki ders adları ve süreleri toplanarak hesaplandı (yaklaşık). Udemy verileri Udemy'nin herkese açık kurs API'sinden, 26 Kas 2026'da alındı.

### Karşılaştırma

| Eğitim | Yer · ücret | Süre | Konu / proje | Güncellik kanıtı | Etiket |
| --- | --- | --- | --- | --- | --- |
| React 2025 — Arin Yazılım | YouTube · ücretsiz | 24 video, ~6,5 sa | ~%85 / %15 (tek uygulama üzerinde konu konu) | 2. videoda package.json: `react ^19.0.0`, `vite ^6.0.1`; ekran tarihi Ara 2024; liste 1 Şub 2026'da güncellenmiş | [Kesin güncel] |
| React JS — Sadık Turan | BTK Akademi · ücretsiz | 14:09 sa, 100 ders | ~%60 / %40 (konular küçük projelerin içinde) | “Kullanılacak programlar: VS Code v1.92” (Tem 2024 sürümü) → 2024 ortası ya da sonrası çekim. React sürümü görülmedi (izlemek için giriş gerekiyor) | [Muhtemelen güncel] |
| React Js İleri Seviye — Sadık Turan | BTK Akademi · ücretsiz | 14:15 sa, 99 ders | ~%45 / %55 (Store App projesi) | Router bölümünde Loaders, Actions, `useSubmit`, `useActionData`, `errorElement` var → data router (RR 6.4+). Sürüm görülmedi | [Muhtemelen güncel] |
| Sıfırdan React Kursu 2026 — BilGen / Emin Basbayan | Udemy · ücretli | 23 sa, 186 ders | ~%80 / %20 | 2023'te yayınlandı, son güncelleme 27 Şub 2026. Vite yalnız useReducer bölümünde kuruluyor; ilk bölümler muhtemelen CRA. Test Jest ile yapılıyor | [Muhtemelen güncel] (konu iyi, araç 2023) |
| Sıfırdan İleri Seviye React 2026 — Enes Bayram | Udemy ücretli / **YouTube'da ücretsiz** | 25 sa (YouTube: 84 video) | ~%45 / %55; saf React konusu ~4 sa, MUI ~4 sa | 3. video: `VITE v5.0.12`, ekran tarihi 4.02.2024. Udemy ders kimlikleri ardışık, yani 2024'ten sonra yeni ders eklenmemiş; başlıktaki “2026” yalnız ad | [Muhtemelen güncel] (React 18) |
| React JS: Uygulamalı React-Redux — Can Boz | Udemy · ücretli | 32,5 sa, 215 ders | ~%60 / %40 (MUI ~7 sa, saf TS ~5 sa) | Açıklamada “React 18”. 2022 sonunda yayınlandı; “16 Mart 2023: CRA yerine Vite” ara dersi var. Son güncelleme 1 Eyl 2026 | [Eski — kaçın] (yalnız TS ve RTK Query bölümleri işe yarar) |
| 2026 React Bootcamp — Atakan Anıl Genç | Udemy · ücretli | 66 sa, 116 ders | Konu ağırlıklı ama canlı ders kaydı, dersler 40–55 dk | Temmuz 2026'da yayınlandı; kayıt tarihi belli değil; “React Vite Kurulumu” dersi var. 8 öğrenci, 1 puan | [Muhtemelen güncel] (dolgu riski) |
| React ile Sıfırdan İlk İşe — Görkemli Yazılım | Udemy · ücretli | 16,5 sa | ~%10 / %90 (6,5 sa CSS “tasarım challenge”) | Son güncelleme 4 Tem 2026; Zustand bölümü eklenmiş | [Eski — kaçın] (oran yüzünden) |
| REACT ile Web Programcılığı — Engin Demiroğ | BTK · ücretsiz | 18 sa | React'ın yarısı HTML/CSS/Bootstrap 4/JS | Bootstrap 4, Reactstrap, “React Yaşam Döngüsü” (sınıf bileşenleri), hook'lar en sonda | [Eski — kaçın] |

### Anahtar konu kapsaması

| Konu | Arin | BTK React JS | BTK İleri | BilGen | Enes B. | Can Boz |
| --- | --- | --- | --- | --- | --- | --- |
| JSX, component, props, list/key, koşullu render | ✔ | ✔ | — | ✔ | ✔ (kısa) | ✔ |
| state/useState, events, lifting state | ✔ | ✔ | — | ✔ | ✔ (21 dk) | ✔ |
| useEffect (+cleanup) | ✔ | ✔ cleanup dahil | — | ✔ cleanup dahil | ✔ (16 dk) | ✔ |
| Formlar, controlled, useRef | form ✔ · ref ✘ | ✔ (useRef, FormData, validasyon) | React Hook Form | ✔ | Formik/Yup | Formik/Yup, useRef |
| useContext, useReducer | ✘ | ✔ | Context | ✔ | ✘ | ✔ |
| Custom hooks | ✘ | ✔ (useFetch, useInput) | — | ✔ (useHttp) | ✔ (22 dk) | ✔ |
| React Router | ✘ | ✘ | ✔ loader/action | ✔ (errorElement) | ✔ (v6, temel) | ✔ v6 |
| Veri çekme | ✘ | fetch + async | Axios + interceptor, RTK thunk | fetch | Axios | Axios, **RTK Query** |
| TanStack Query | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok |
| TypeScript ile React | ✘ | ✘ | ✘ | ✘ (başlıkta var, müfredatta yok) | ✔ (~1,5 sa) | ✔ (TS ~5 sa + React-TS 1 sa) |
| Performans: memo, useMemo, useCallback | useMemo | ✘ | ✘ | ✔ | ✘ | ✔ + useTransition |
| Test | ✘ | ✘ | ✔ Vitest + RTL (1. turda “Jest” yazılmıştı; 2. turda düzeltildi) | ✔ Jest | ✘ | ✘ |
| React 19 (Actions, useActionState, use) | Hiçbirinde yok (Arin React 19 kuruyor ama yeni API'leri anlatmıyor) |  |  |  |  |  |

### Adaylar

#### 1. React 2025 — Arin Yazılım [Kesin güncel] · ücretsiz

[https://www.youtube.com/playlist?list=PL-Hkw4CrSVq_tK6cWeNnFx_OUs5iOV2Ft](https://www.youtube.com/playlist?list=PL-Hkw4CrSVq_tK6cWeNnFx_OUs5iOV2Ft) · 24 video, ~6,5 saat · 21.694 görüntülenme · videolar yaklaşık 1 yıl önce yüklenmiş. **Kanıt:** 2. videonun 9. dakikasında package.json'da `react ^19.0.0`, `react-dom ^19.0.0` ve `vite ^6.0.1` görülüyor; ekrandaki tarih Aralık 2024. **Neden ilk:** Her video tek bir kavramı “neden” sorusuyla anlatıyor (saf React/createElement, JSX kuralları, props, key, tek yönlü veri akışı, state ve render, state lifting, controlled form, prop drilling, useEffect, derived state, useMemo). Hepsi tek bir uygulama üzerinde ilerliyor, dolgu yok. **Eksik:** Router, Context, useReducer, useRef, custom hook, veri çekme, TS. Liste yarım kalmış görünüyor (son video useMemo).

#### 2. React JS — Sadık Turan (BTK Akademi) [Muhtemelen güncel] · ücretsiz

[https://www.btkakademi.gov.tr/portal/course/react-js-39531](https://www.btkakademi.gov.tr/portal/course/react-js-39531) · 14:09 saat · 6.203 katılımcı · orta seviye · sertifikalı. İzlemek için e-Devlet ile giriş gerekiyor. **Bölümler:** Temeller (CDN ve Babel ile kurulumsuz React), Components (JSX, listeler, koşullu render), State & Events (Shopping List), Component Composition (prop drilling, reusable component, StarRating, PropTypes), useEffect & API (async, loading, hata, cleanup, custom hook, localStorage hook), Forms (useState, useRef, FormData), Validation (useInput hook), Context API + Reducer (Pizza projesi, useFetch), Material UI. **Eksik:** Router ve TS yok (açıklamada Router ve “lifecycle” yazıyor ama müfredatta yok). memo/useCallback ve test de yok. **Dikkat:** React ve Vite sürümünü göremedim. Müfredat başlıkları güncel hook yaklaşımını gösteriyor.

#### 3. React Js İleri Seviye — Sadık Turan (BTK Akademi) [Muhtemelen güncel] · ücretsiz

[https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054](https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054) · 14:15 saat · 3.412 katılımcı. **Bölümler:** React Router (17 ders: layouts, nested routes, loaders, params, forms & actions, `useSubmit`, `useActionData`, errorElement), Store App (MUI), Error Handling (Axios interceptors, Toastify), ShoppingCart (Context), Redux Toolkit (thunk, createEntityAdapter), Authentication (React Hook Form, AuthGuard), Checkout, Next.js girişi (10 ders), React Testing (Vitest + RTL, mock; BTK açıklamasında “Jest” yazıyor ama kurs kodunda Vitest 3 var, 2. turda düzeltildi), Vercel ile yayınlama. **Atla:** 9. bölüm Next.js (ayrı bir Next eğitimiyle öğren), 8. bölüm Checkout (ödeme formu, isteğe bağlı).

#### 4. Sıfırdan React Kursu 2026 — BilGen Yazılım Akademi / Emin Basbayan [Muhtemelen güncel] · ücretli

[https://www.udemy.com/course/sifirdan-react-kursu-sifirdan-uzmanliga-react-egitimi/](https://www.udemy.com/course/sifirdan-react-kursu-sifirdan-uzmanliga-react-egitimi/) · 23 sa · 4,31 (454 puan) · 3.283 öğrenci · 30 Oca 2023'te oluşturuldu, son güncelleme 27 Şub 2026. **Artısı:** Konu kapsaması en eksiksiz olan kurs. “React için JavaScript” bölümü, fragments/portals/refs, useEffect cleanup, useReducer, Context, **React.memo / useCallback / useMemo**, custom hook (useHttp), Redux → RTK, Router (errorElement, dinamik route) ve Jest testleri var. Proje payı az (~4 sa). **Dikkat:** Ders kimlikleri 2023'te çekildiğini gösteriyor. İlk bölümlerdeki “React Kurulumu” büyük olasılıkla CRA ile yapılıyor (doğrulanmadı); Vite ancak 12. bölümde geliyor. Başlıkta TypeScript ve animasyon yazıyor ama müfredatta yoklar.

#### 5. Sıfırdan İleri Seviye React 2026 — Enes Bayram [Muhtemelen güncel] · Udemy ücretli, YouTube'da ücretsiz

Udemy: [https://www.udemy.com/course/sfrdan-ileriye-seviye-react-kursu-guncel-egitim-2024/](https://www.udemy.com/course/sfrdan-ileriye-seviye-react-kursu-guncel-egitim-2024/) · 25 sa · 4,63 (333) · 2.165 öğrenci · Ağu 2024'te yayınlandı. Ücretsiz YouTube listesi (aynı dersler, 84 video, en son 13 Ağu 2024'te güncellenmiş): [https://www.youtube.com/playlist?list=PLURN6mxdcwL-xIXzq92ZJN9yRW7Q0mjzw](https://www.youtube.com/playlist?list=PLURN6mxdcwL-xIXzq92ZJN9yRW7Q0mjzw). **Kanıt:** 3. videonun terminalinde `VITE v5.0.12`, ekran tarihi 4.02.2024 (büyük olasılıkla React 18.2). **Değerlendirme:** useState 21 dk, useEffect 16 dk. Hook anlatımı sığ; useRef, useContext ve useReducer yok. Sürenin büyük bölümü projelere ve ~4 saatlik MUI bileşen turuna gidiyor. Ücretli sürümü almaya gerek yok.

#### 6. React JS: Uygulamalı React JS-Redux — Can Boz [Eski — kaçın] · ücretli

[https://www.udemy.com/course/react-egitimi/](https://www.udemy.com/course/react-egitimi/) · 32,5 sa · 4,46 (1.154) · 7.096 öğrenci · Ara 2022'de yayınlandı. Açıklamada “React 18 · Router 6” yazıyor; kurs CRA ile başlayıp Mart 2023'te Vite notu eklemiş. **İşe yarayan kısımlar:** TypeScript (~5 sa) + “React Typescript” bölümü (props, event, useState, useReducer, useContext, useRef tipleri), **Redux Toolkit Query**, useTransition/useDeferredValue. Geri kalanı (~7 sa MUI) dolgu.

#### 7. Önerilmeyenler

- **2026 React Bootcamp — Atakan Anıl Genç** ([https://www.udemy.com/course/2026-react-bootcamp-sifirdan-ileri-seviyeye/](https://www.udemy.com/course/2026-react-bootcamp-sifirdan-ileri-seviyeye/)): 66 saatlik canlı ders kaydı. Konu sırası BilGen kursunun neredeyse aynısı, ama her ders 40–55 dk ve aynı konu 3–4 derse yayılmış. JS + TS bölümleri olması tek artısı. 8 öğrenci, 1 puan.
- **React ile Sıfırdan İlk İşe — Görkemli Yazılım** ([https://www.udemy.com/course/sifirdan-react-kursu/](https://www.udemy.com/course/sifirdan-react-kursu/)): useState 18 dk, ayrı bir useEffect dersi yok; buna karşılık 6,5 saatlik CSS/Tailwind “Tasarım Challenge” var. Konu anlatımı arayan bir geliştirici için elverişsiz bir oran.
- **REACT ile Web Programcılığı — Engin Demiroğ (BTK)** ([https://www.btkakademi.gov.tr/portal/course/react-ile-web-programciligi-10035](https://www.btkakademi.gov.tr/portal/course/react-ile-web-programciligi-10035)): Bootstrap 4, Reactstrap, yaşam döngüsü yöntemleri (sınıf bileşenleri) ve Redux Thunk. Hook'lar yalnız son bölümde. 44 bin katılımcısı olsa da içerik eski.
- Taranıp derinlemesine incelenmeyenler: Enes Kabataş “React Dersleri” (YouTube, 19 video, ~1 yıl önce; Router'a kadar temel konular), Türkiye Yazılım Akademisi (103 ders, bir Udemy kursunun tanıtımı), Prototürk “React ile Proje Geliştirmek”. Bunların sürümünü doğrulamadım.

### JavaScript / TypeScript temeli

- **Modern JS tazeleme:** BilGen kursunun “React İçin JavaScript” bölümü (~1 sa: let/const, arrow, modules, class, spread/rest, destructuring, referans ve ilkel tipler) yeterli. Arin'in 04 “Saf React” videosu da JSX'in altındaki JS'i gösteriyor. BTK “Javascript Temelleri” ([https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317](https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317), 25 sa) programlamaya sıfırdan başlayanlar için: arrow function, destructuring, promise ve async konularını içermiyor. Bir geliştirici için **uygun değil**.
- **TypeScript:** “TypeScript 2026 | Uygulamalı TypeScript Eğitimi” — Levent Ertunalılar ([https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/](https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/)): 8,5 sa · 4,32 (302) · 4.756 öğrenci · Eyl 2024'te yayınlandı, son güncelleme 2 Eyl 2026. [Muhtemelen güncel]. Müfredatını ayrıntılı incelemedim. React + TS için en derli toplu Türkçe anlatım Can Boz kursunun “React Typescript” bölümü (ücretli). Ücretsiz seçenek resmî [https://tr.react.dev/learn/typescript](https://tr.react.dev/learn/typescript) sayfası.

> **Dikkat:** React 19 yeniliklerini (Actions, `useActionState`, `useFormStatus`, `use`, `ref`'in prop olması) anlatan Türkçe bir video kurs bulamadım. Resmî Türkçe site [https://tr.react.dev](https://tr.react.dev) “Öğren” bölümünü Türkçe sunuyor; ancak `useActionState` gibi yeni referans sayfaları İngilizce (örnekleri react 19.0.0 kullanıyor). Bu konuları oradan oku. TanStack Query de hiçbir Türkçe kursta yok.

### Önerilen sıra

1. **Arin Yazılım “React 2025”**: tamamını izle (01 “Giriş” atlanabilir).
2. **BTK React JS**: 2.2–2.5'i (CDN/Babel, kurulumsuz React) ve 10. bölümü (Material UI) atla. 3. ve 4. bölümleri hızlı geç, çünkü Arin'de gördüklerinin tekrarı. Asıl kazanç 6–9. bölümler (useEffect & API, custom hook, formlar, useRef, validasyon, Context + useReducer).
3. **BTK React Js İleri Seviye**: Router, Error Handling, Redux Toolkit, Authentication (React Hook Form) ve Testing bölümleri. 9. bölümü (Next.js) ve isteğe göre 8. bölümü (Checkout) atla.
4. **Eksikleri tamamla:** memo/useCallback/useMemo, TypeScript ile React ve React 19 API'leri için tr.react.dev. Ücretli bir kaynak istersen yalnız TS için Levent Ertunalılar kursu, ya da BilGen kursundan “React Optimizasyon Teknikleri” bölümü (~1 sa).

### 2. tur bulguları (27 Kas 2026)

> **Özet:** **30 saniyede:** Öneri sırası aynı kalıyor (Arin → BTK React JS → BTK İleri). Değişen üç şey var. **1)** BTK kurslarının kod depoları GitHub'da açık, sürümler artık kanıtlı: “React JS” **React 18.3 + Vite 5**, “İleri Seviye” **React 19 + React Router 7 + Vitest**. **2)** 1. turdaki iki “Türkçe yok” iddiası çürüdü: React 19 API'leri (Yılmaz Kadan, 16 dk) ve TanStack Query (Your Casual Developer, 39 dk) için Türkçe tek video var. **3)** Zafer Ayan'ın kısa React serisi (2,4 sa) Arin'den sonra hızlı tekrar için iyi bir seçenek. Enes Kabataş, Türkiye Yazılım Akademisi, Prototürk, Yazılım Bilimi ve Patika serileri tarandı. Hiçbiri sıraya girmedi.

> **Kural:** Yöntem: YouTube oynatma listeleri ve video açıklamaları herkese açık sayfa verisinden okundu. BTK müfredatı BTK'nın herkese açık müfredat servisinden alındı. Sürümler kursların GitHub depolarındaki `package.json` dosyalarından ve ekran görüntülerinden çıkarıldı. Udemy önizleme videolarına bakılmadı, çünkü önizleme bir açılır pencerede oynuyor. .NET köprüsü: TanStack Query ≈ `HttpClient` + `IMemoryCache` + yeniden deneme politikasının tek pakette, bileşene bağlı hâli.

#### Yeni adaylar

| Eğitim | Yer · ücret | Süre | Konu / proje | Güncellik kanıtı | Etiket |
| --- | --- | --- | --- | --- | --- |
| React ile Modern Web Geliştirme — Zafer Ayan [https://www.youtube.com/playlist?list=PLXwLcWYzZHlyZrVSJNsznWND-hBOAiFen](https://www.youtube.com/playlist?list=PLXwLcWYzZHlyZrVSJNsznWND-hBOAiFen) | YouTube · ücretsiz | 14 video, ~2,4 sa (6–15 dk'lık bölümler; 11. bölüm listede yok) | ~%90 / %10. Vite kurulumu, JSX, props, state, useEffect, React Router, Context, React Hook Form, custom hook, API, Tailwind + DaisyUI, performans, test | 16 Mar – 24 May 2025. 2. bölümün adı “Kurulum (ViteJS)”. Eğitmenin 16 May 2025 tarihli `vite-react-testing` deposunda `react ^19.1.0`, `vite ^6.3.5`, `vitest ^3.1.3` ve TS var. Bunun 15. bölümün (test) deposu olduğu tarih eşleşmesine dayanan bir çıkarım | [Muhtemelen güncel] (React 19 olası) |
| React Dersleri \| Türkçe React JS Kursu — Enes Kabataş [https://www.youtube.com/playlist?list=PLPz7REBWzEmgdf15j5LKU8pkdzkXekP6T](https://www.youtube.com/playlist?list=PLPz7REBWzEmgdf15j5LKU8pkdzkXekP6T) | YouTube · ücretsiz | 19 video, ~9,8 sa | ~%70 / %30. Event, useState, input, props, Router, useEffect, koşullu render, Axios, Context, Portal, useReducer (66 dk). Todo App projesi ~2 sa, Bootstrap 37 dk. useRef, custom hook, memo ve TS yok | 11 Nis – 12 Haz 2025. 2. bölümün 7. dakikasında terminalde `npm create vite@latest` görülüyor. React sürümü görülmedi, ama o tarihteki Vite şablonu React 19 kuruyordu (çıkarım) | [Muhtemelen güncel] · Arin'den uzun, ek bir şey getirmiyor |
| React 18 Dersleri — Türkiye Yazılım Akademisi [https://www.youtube.com/playlist?list=PLXuv2PShkuHwga5jBn7DUohlmOFDbmnW4](https://www.youtube.com/playlist?list=PLXuv2PShkuHwga5jBn7DUohlmOFDbmnW4) | YouTube · ücretsiz | 7 video, ~3,9 sa | Giriş, component, props, event, state, TodoApp | 26 Eyl – 17 Eki 2024. Kanal Sadık Turan'ın (Udemy'deki [https://www.udemy.com/user/sadikturan/](https://www.udemy.com/user/sadikturan/) sayfası “Türkiye Yazılım Akademisi” adıyla açılıyor). React 18 başlıkta yazıyor. Aynı kanaldaki 100 videoluk eski “React Dersleri” serisi Ara 2020'den (Live Server + Babel) | [Muhtemelen güncel] (React 18) · BTK React JS'in kısa hâli, gerek yok |
| React ile Web Uygulama Geliştirme — BTK (kod Sadık Turan'ın deposunda) [https://www.btkakademi.gov.tr/portal/course/react-ile-web-uygulama-gelistirme-61307](https://www.btkakademi.gov.tr/portal/course/react-ile-web-uygulama-gelistirme-61307) | BTK Akademi · ücretsiz | 13:40 sa, 106 ders | ~%10 / %90: Next.js ile e-ticaret projesi (Python API, Axios, Redux Toolkit, refresh token, sepet, sipariş, yönetim paneli) | Ders görselleri 29 Oca 2026'da yüklenmiş. Sayfada “VS Code v1.104” yazıyor. Kurs deposu [https://github.com/sadikturan/btk-react-atolyesi](https://github.com/sadikturan/btk-react-atolyesi) (Eyl 2025): `next 15.4.6`, `react 19.1.0`, `@reduxjs/toolkit ^2.8.2`, Tailwind 4 | [Kesin güncel] · proje kursu, React temeli için değil. Next.js'ten sonra pratik olarak değerlendirilebilir |
| React Eğitim Serisi — Patika Developer (Patika'nın yeni adı Skillcamp) [https://www.youtube.com/playlist?list=PL1TEcULbcSLEJoAjZzAk-RXQLx5Fue6d6](https://www.youtube.com/playlist?list=PL1TEcULbcSLEJoAjZzAk-RXQLx5Fue6d6) | YouTube · ücretsiz | 6 video, ~8,4 sa (her biri 24 dk – 2,5 sa) | Bootcamp'in canlı ders kaydı: Context, Event, Lifecycle, Fetching, Routing, Form | Mar 2024. Skillcamp sitesindeki patikada ([https://www.skillcamp.dev/tr/paths](https://www.skillcamp.dev/tr/paths), 7 kurs, 129 sa) tarih ve sürüm bilgisi yok | [Eski — kaçın] (uzun canlı kayıt; sürüm doğrulanmadı) |
| React ile Proje Geliştirmek — Prototürk [https://www.youtube.com/playlist?list=PLfAfrKyDRWrGXWpnJdyC4yXIW6v-PcFu-](https://www.youtube.com/playlist?list=PLfAfrKyDRWrGXWpnJdyC4yXIW6v-PcFu-) | YouTube · ücretsiz | 19 video, ~8 sa | Proje üzerinden temel konular | May 2022 – Oca 2023 (React 18'in ilk dönemi; araç doğrulanmadı) | [Eski — kaçın] |
| ReactJS Eğitim Serisi — Yazılım Bilimi [https://www.youtube.com/playlist?list=PLIHume2cwmHeydP0GkOzSxJHT1ph1BrWj](https://www.youtube.com/playlist?list=PLIHume2cwmHeydP0GkOzSxJHT1ph1BrWj) | YouTube · ücretsiz | 35 video, ~4 sa | Giriş seviyesi | Şub – Ara 2019 (hook öncesi dönem) | [Eski — kaçın] |

#### Konu videoları (tek video, 1. turdaki boşluklar için)

| Eğitim | Yer · ücret | Süre | Konu / proje | Güncellik kanıtı | Etiket |
| --- | --- | --- | --- | --- | --- |
| **React 19:** “React 19'un Tüm Yeni Özelliklerini Keşfedin!” — Yılmaz Kadan [https://www.youtube.com/watch?v=i8yEqE29peg](https://www.youtube.com/watch?v=i8yEqE29peg) | YouTube · ücretsiz | 16 dk | Bölümleri: React Compiler, forwardRef'in kalkması, `use()`, direktifler, Actions, `useFormStatus`, `useActionState`, `useOptimistic`, meta etiketleri | 21 Ara 2024 (React 19 kararlı sürümü 5 Ara 2024'te çıktı). Ekranda sürüm doğrulanmadı; konu React 19'un kendisi | [Muhtemelen güncel] |
| **useActionState (Next.js ile):** “#20 Next.js 15 useActionState Hook” — Can Boz [https://www.youtube.com/watch?v=xR9s0R57owk](https://www.youtube.com/watch?v=xR9s0R57owk) | YouTube · ücretsiz | 8 dk | Server Actions ile form yönetimi | 3 Mar 2026. Başlıkta Next.js 15 yazıyor (güncel sürüm 16.4); ekranda sürüm doğrulanmadı | [Muhtemelen güncel] · Next.js aşamasında izle |
| “React 19 Yenilikleri” — Denizhan Dalgıç [https://www.youtube.com/watch?v=I9GSIep-lv8](https://www.youtube.com/watch?v=I9GSIep-lv8) | YouTube · ücretsiz | 5 dk | Compiler, yeni hook'lar, Actions (kısa tanıtım) | 4 Haz 2024: sürüm adayı dönemi, bazı adlar sonradan değişti (`useFormState` → `useActionState`) | [Eski — kaçın] (yerine Yılmaz Kadan) |
| **TanStack Query:** “Tanstack Query ile React Uzmanı ol!” — Your Casual Developer [https://www.youtube.com/watch?v=fpuHIS_bhXI](https://www.youtube.com/watch?v=fpuHIS_bhXI) | YouTube · ücretsiz | 39 dk | Bölümleri: kurulum, `useQuery`, parametreli sorgu, custom hook, TypeScript, `useMutation` | 29 Kas 2025. Sürüm görülmedi; tarihe göre v5 | [Muhtemelen güncel] |
| “30 Dakikada React Query Öğren” — Berkant Kaya [https://www.youtube.com/watch?v=U5AD5lKg-pE](https://www.youtube.com/watch?v=U5AD5lKg-pE) | YouTube · ücretsiz | 32 dk | Next.js + Prisma + TS bağlamında | 16 Şub 2024, sürüm doğrulanmadı | [Muhtemelen güncel] (yedek) |
| **TypeScript:** “1 Saatte TypeScript Öğren” — Emin Başbayan [https://www.youtube.com/watch?v=Iutd8W1Ol0E](https://www.youtube.com/watch?v=Iutd8W1Ol0E) | YouTube · ücretsiz | 70 dk | Yalnız TS (React'sız), uygulamalı | 23 Eki 2026. TypeScript sürümü ekranda doğrulanmadı | [Muhtemelen güncel] (tarih çok yeni) |
| **React + TS:** “TYPESCRIPT KULLANIMI #1–#4” — Enes Bayram (React Dersleri 41–44) [https://www.youtube.com/watch?v=l8xzL62jeQk](https://www.youtube.com/watch?v=l8xzL62jeQk) | YouTube · ücretsiz | ~1,5 sa (4 video) | Props, state ve event tipleri | 2024, Vite 5 / React 18 (1. tur kanıtı) | [Muhtemelen güncel] |
| Ek: “React + Zustand ile Sepet Mantığını Kodluyoruz” — Gümrah Sindar [https://www.youtube.com/watch?v=hFHxC34-e4k](https://www.youtube.com/watch?v=hFHxC34-e4k) | YouTube · ücretsiz | 32 dk | Zustand, shadcn/ui, Tailwind | 5 Eyl 2025 | [Muhtemelen güncel] (isteğe bağlı) |

#### Kanıtlanan ve çürütülen iddialar

- **BTK “React JS” (Sadık Turan): kanıtlandı, sürümü React 18.3.** Kurs deposu [https://github.com/sadikturan/btk-react-1](https://github.com/sadikturan/btk-react-1) (Eyl–Kas 2024, 44 yıldız, lisans yok). `01-react-basics`, `05-react-forms` ve `06-pizza-hot` projelerinde `react ^18.3.1`, `vite ^5.4.x`, MUI bölümünde `@mui/material ^6.1.6` var. Ders görselleri BTK'ya 16 Ara 2024'te yüklenmiş. Sonuç: hook'lu ve Vite'lı modern bir kurs, ama React 19 API'leri yok. Temel konular için bunun bir zararı yok.
- **BTK “React Js İleri Seviye”: kanıtlandı, React 19 kullanıyor.** Kurs deposu [https://github.com/sadikturan/btk-ileri-seviye-react](https://github.com/sadikturan/btk-ileri-seviye-react) (Oca–Şub 2025, 16 yıldız, lisans yok). Sürümler: `react ^19.0.0`, `react-router ^7.1.1` (React Router 7: 1. turdaki “RR 6.4+ data router” ifadesi doğru ama eksikti), `vite ^6.0.5`, `@reduxjs/toolkit ^2.5.0`, `react-hook-form ^7.54.2`. Next.js bölümü `next 15.1.7` kullanıyor. Ders görselleri 6 Mar 2025'te yüklenmiş. Etiketi [Kesin güncel] oldu.
- **Düzeltildi: test aracı Jest değil, Vitest.** BTK açıklamasında “Jest ve React Testing Library” yazıyor. Ama kurs kodunda `vitest ^3.0.5` ve `@testing-library/react ^16.2.0` var; Jest hiç yok. Yukarıdaki kapsama tablosu ve 3. kart buna göre düzeltildi.
- **Türkiye Yazılım Akademisi = Sadık Turan.** 1. turda ayrı aday sanılmıştı. Kanalın React serileri BTK kurslarının kısa ya da eski hâlleri.
- **Çürütüldü: “React 19 API'lerini anlatan Türkçe video yok.”** Yılmaz Kadan'ın 16 dakikalık videosu (yukarıda) hepsini bölüm bölüm anlatıyor. Ancak bu bir kurs değil, bir özet. Ayrıntı için tr.react.dev hâlâ gerekli.
- **Çürütüldü (genel ifade olarak): “TanStack Query hiçbir Türkçe kaynakta yok.”** Your Casual Developer videosu (39 dk) var. Zafer Ayan'ın React Native serisinin 9–10. derslerinde de `@tanstack/react-query ^5.90` kullanılıyor (API web'dekiyle aynı). 1. turda incelenen kursların hiçbirinde yok; bu kısmı doğru.
- **Hâlâ doğrulanamayanlar:** BilGen ve Can Boz kurslarının ilk bölümlerinde CRA kullanılıp kullanılmadığı. Udemy önizlemelerine bakılmadı; eğitmenin GitHub'ında da bu kursların deposu bulunamadı.

#### Öneri sırasında değişiklik

> **Dikkat:** Ana sıra **değişmedi**: 1) Arin Yazılım → 2) BTK React JS → 3) BTK React Js İleri Seviye. Değişen tek yer **4. adım**, yani eksikleri tamamlama. Artık oradaki boşluklar için Türkçe videolar var.

1. **Arin Yazılım “React 2025”**: değişmedi. *İsteğe bağlı:* ardından Zafer Ayan “React ile Modern Web Geliştirme” (2,4 sa). Kısa bölümleri, kısa oturumlarla çalışmaya uygun. Router, React Hook Form ve testi BTK'dan önce bir kez görmüş olursun.
2. **BTK React JS**: değişmedi. React 18.3 ile çekilmiş; anlattığı konular React 19'da da aynı.
3. **BTK React Js İleri Seviye**: değişmedi; artık kanıtlı olarak React 19 + React Router 7 + Vitest.
4. **Eksikleri tamamla (yeni):** React 19 API'leri → Yılmaz Kadan (16 dk), ardından tr.react.dev. TanStack Query → Your Casual Developer (39 dk). TypeScript → Emin Başbayan “1 Saatte TypeScript” (70 dk), ardından Enes Bayram'ın React + TS videoları (41–44). memo/useCallback/useMemo için yine tr.react.dev ya da BilGen'in optimizasyon bölümü.

## Next.js — Türkçe eğitimler

> **Özet:** Konuyu en güncel anlatan Türkçe kurs **Can Boz – Next.js 16** (Udemy, 10 saat, Ağu 2026'da güncellendi; Server Actions, caching, Route Handlers, NextAuth var). Ardından **Oğuzhan Atılgan** (Udemy, 8 saat, konu ağırlıklı) ile metadata, streaming, paralel/intercepting route ve env eksiklerini kapat. Prisma, Clerk ve VDS deploy için ücretsiz **Efe Görkem Ümit – Next.JS 15** YouTube serisinden yalnız ilgili videoları izle. **Pages Router** anlatan kurslardan (Emin Başbayan) ve Next 13/14 kurslarından kaçın. Next 16'ya özgü konular (`proxy.ts`, Cache Components, `output: "standalone"`/Docker) hiçbir Türkçe kursta yok; bunları resmî dokümandan oku.

> **Kural:** **Ölçü (26 Kas 2026):** Güncel kararlı sürüm **Next.js 16.4** (6 Eki 2026; 16.0 21 Eki 2025'te çıktı). Kaynak: [https://nextjs.org/blog](https://nextjs.org/blog). 16 ile gelen büyük değişiklikler: `middleware` artık `proxy.ts` adını aldı, Turbopack varsayılan oldu, Cache Components (`"use cache"`) geldi, `params` async oldu (bu 15'te başladı). **Kanıt düzeyleri:** [Kesin güncel] kodda/listede 16.x görüldü · [Muhtemelen güncel] App Router ve React 19 izleri var, sürüm kodda doğrulanmadı ya da 15.x · [Eski — kaçın] Pages Router ağırlıklı ya da Next 13/14.

### Karşılaştırma

| Eğitim | Süre | Konu / proje | Son güncelleme | Sürüm, router | Puan / öğrenci | Kanıt |
| --- | --- | --- | --- | --- | --- | --- |
| **Can Boz** – Next.js 16: Sıfırdan İleri Seviye (Udemy, ücretli) | ~10 sa, 86 ders | %21 saf konu + %45 küçük CRUD/auth üzerinde konu + %34 final proje | 1 Ağu 2026 (yayın 5 Mar 2026) | Başlıkta 16 ve React 19; App Router, `useActionState`. Middleware adıyla anlatılıyor, proxy geçmiyor. | 4,4 (9 oy) / 128 | [Kesin güncel] (2. turda düzeltildi: kurulum dersinde `Next.js 16.1.6`) |
| **Oğuzhan Atılgan** – Next.js: Sıfırdan Profesyonel Seviye (Udemy, ücretli) | ~8 sa, 75 ders (quiz dahil) | %65 konu / %35 proje | 13 May 2025 | App Router (template, private folder, intercepting). Sürüm yazmıyor, büyük ihtimalle 14/15. | 4,0 (12) / 74 | [Muhtemelen güncel] |
| **Efe Görkem Ümit** – Next.JS 15 Komple Eğitim Serisi (YouTube, ücretsiz) | ~13 sa, 43 video | %33 konu / %67 proje (kütüphane ağırlıklı) | Videolar yaklaşık 1 yıl önce yüklenmiş; liste 8 Kas 2025'te güncellenmiş | **Repoda `next 15.1.6`, `app/` ve `middleware.ts` var** | 14 B'den ~300 izlenmeye düşüyor | [Muhtemelen güncel] (15.1 kesin) |
| **Fayik Veznedaroğlu** – Full-Stack E-Ticaret: Next.js + .NET 9 + Redis + Deploy (Udemy) | 15,5 sa | ~0 Next konusu; ~5,5 sa Next proje, ~3 sa deploy, gerisi .NET | 15 Ara 2025 | Açıklamada "Next 16 App Router"; ders adlarında layout.tsx/page.tsx var | 4,6 (14) / 61 | [Muhtemelen güncel] |
| **Yasin Dalkılıç** – Baştan Sona Next 14 (Udemy) | 32,5 sa | ~%70 konu / %28 proje; ~2,7 sa Pages Router | 4 May 2024 | Next 14; App ve Pages Router birlikte | 3,8 (25) / 202 | [Eski — kaçın] (yalnız başvuru) |
| Bora Fırlangeç – Next.js 15 Hızlı Başlangıç (Udemy) | ~1 sa | ~%45 / %55 | 8 Oca 2026 | 15, App Router | – / 1 | [Muhtemelen güncel] (çok kısa) |
| Emin Başbayan – React (Next.js) ile Full Stack Yemek Sipariş (Udemy) | 23,5 sa | ~%5 / %95 | 13 Kas 2025 (yayın 2022) | **Pages Router** (`_document`, `getServerSideProps`) | 4,25 (344) / 3.133 | [Eski — kaçın] |
| Emin Başbayan – Sıfırdan Next.js (YouTube) | ~2,5 sa, 24 video | konu | 4 yıl önce | Pages Router (getStaticProps…) | – | [Eski — kaçın] |
| Mehmet Pekcan – Sıfırdan İleri Seviye Next.js 13 (YouTube ve Udemy) | 9 sa (Udemy) | – | – | Next 13 | 4,3 (165) | [Eski — kaçın] |
| Coding with Ahmet – Next.js 101 (YouTube) | ~1 sa, 13 video | konu | 2 yıl önce | Next 13, App Router | – | [Eski — kaçın] |
| Yusuf İzzet – Next.js 16 Eğitimi (YouTube) | 5 video, ~30 dk | konu | 10 ay önce | Başlıkta 16, App Router, RSC | – | Yarım kalmış |
| BTK Akademi – React Js İleri Seviye, Bölüm 9 (Sadık Turan) | Kurs 14 sa; Next.js bölümü 10 ders | – | Sayfada tarih yok (2. tur: kodlar Şub 2025) | "Layouts" dersi App Router'a işaret ediyor; 2. tur: repoda `next 15.1.7` | 3.412 katılımcı | [Muhtemelen güncel] (2. tur, 15.1 kanıtlı) |

### Konu kapsamı

✓ var · ~ kısa ya da yalnız projede · ✗ yok · ? başlıktan anlaşılmıyor

| Konu | Can Boz | Oğuzhan A. | Efe G. Ü. | Yasin D. (14) |
| --- | --- | --- | --- | --- |
| Kurulum, file-based routing, dinamik route | ✓ | ✓ | ~ | ✓ |
| layout / loading / error / not-found | ✓ | ✓ (template dahil) | ? | ✓ |
| Link, useRouter, searchParams | ✓ | ✓ | ✓ | ✓ |
| Paralel / intercepting route, route groups | ✓ / ✗ / ✓ | ✓ / ✓ / ✓ | ✗ | ✓ / ✗ / ✓ |
| Server ve Client Components (`"use client"`) | ~ (ayrı bölüm yok) | ✓ (teori) | ✓ | ✓ |
| Server Component içinde fetch | ✓ | ? | ✓ | ✓ |
| Caching / revalidate / static ve dynamic | ~ (15 dk, revalidatePath) | ✓ (rendering, streaming) | ✗ | ✓ (14 semantiği, eski) |
| Server Actions + formlar | ✓ (useActionState) | ✗ | ? (zod formları) | ✓ (useFormState, eski ad) |
| Route Handlers (API) | ✓ (CRUD) | ✓✓ (12 ders) | ~ | ✓ |
| Middleware / proxy | ~ (middleware) | ✓ (middleware) | ~ (repoda) | ✓ (6 ders) |
| Kimlik doğrulama | ✓ NextAuth (v4 tarzı) | ~ next-auth (projede) | ✓ NextAuth + Clerk | ~ token + Auth0 |
| Veritabanı / ORM | MongoDB + Mongoose | ✗ | ✓ Prisma + MongoDB | ~ (DB helper) |
| Metadata / SEO | ✗ | ✓ | ✓ | ✓ |
| Image / Font | ~ / ✗ | ✗ | ~ / ✓ | ✓ |
| Ortam değişkenleri | ✗ | ✓ | ? | ✓ |
| Deploy (Vercel dışında) | ✗ | ✗ (yalnız Vercel) | ✓ VDS, Render | ✓ Node build, custom server |

> **Dikkat:** Hiçbir Türkçe kurs şunları anlatmıyor: `proxy.ts` (16'da middleware'in yeni adı), Cache Components ve `"use cache"`, `output: "standalone"` ile Docker, Server Action içinde Prisma veya Drizzle kullanımı. Bunları İngilizce resmî dokümandan oku: [https://nextjs.org/docs/app/guides/upgrading/version-16](https://nextjs.org/docs/app/guides/upgrading/version-16) · [https://nextjs.org/docs/app/guides/self-hosting](https://nextjs.org/docs/app/guides/self-hosting) · [https://nextjs.org/learn](https://nextjs.org/learn).

### Aday kartları

#### 1. Can Boz — Next.js 16: Sıfırdan İleri Seviye Modern Web Geliştirme [Kesin güncel] (2. tur)

[https://www.udemy.com/course/nextjs-egitimi/](https://www.udemy.com/course/nextjs-egitimi/) · Udemy, ücretli (liste fiyatı ₺499,99) · 10 sa, 86 ders · yayın 5 Mar 2026, son güncelleme 1 Ağu 2026 · 4,4 (9 oy), 128 öğrenci.

- **Bölümler:** Giriş ve temel kavramlar 61 dk (routing, nested, dinamik, catch-all, searchParams, layout, Link, paralel route, route groups) · Rendering 126 dk (öğrenci CRUD üzerinde Server Action, `useActionState`, loading, error, notFound) · Caching 15 dk · API Routes 28 dk (`route.js` ile GET, POST, PATCH, DELETE) · CSS ve Image 13 dk · Authentication 138 dk (NextAuth, middleware, MongoDB) · Final proje 202 dk.
- **Kanıt:** Başlık ve açıklamada "Next.js 16 ve React 19" yazıyor. `useActionState` React 19 API'si, yani kurs en az Next 15 ile çekilmiş. Ama ders adlarında "Middleware" ve `getServerSession` (NextAuth v4) geçiyor; 16'daki proxy adı yok. Kod sürümü 1. turda doğrulanamadı (herkese açık repo yok); 2. turda ücretsiz önizleme dersinde `Next.js 16.1.6` görüldü (aşağıda "2. tur bulguları").
- **Eksikleri:** metadata, env, font, deploy yok. Prisma yerine Mongoose ve json-server kullanılıyor. Formlarda Formik ve Yup var (Zod yok).
- **Not:** Oy sayısı çok az olduğu için puana güvenme.

#### 2. Oğuzhan Atılgan — Next.js: Sıfırdan Profesyonel Seviye Web Geliştirme [Muhtemelen güncel]

[https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-egitimi/](https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-egitimi/) · Udemy, ücretli (₺499,99) · 8 sa, 75 ders (quiz'ler dahil) · yayın 26 Ağu 2024, son güncelleme 13 May 2025 · 4,0 (12 oy), 74 öğrenci.

- **Bölümler:** SSR/CSR ve SC/CC teorisi 11 dk · Routing 9 dk · Hata sayfaları · File convention 28 dk (private folder, route groups, layout, template, loading) · Navigation 34 dk · Metadata 13 dk · Error handling 22 dk · Paralel ve intercepting route 67 dk · Route Handlers 51 dk (cookies, headers, redirect, caching) · Middleware, static/dynamic rendering, streaming ve Suspense, env 49 dk · Yapay zekâ ile blog projesi 167 dk (next-auth, Vercel).
- **Artısı:** Konular kısa videolarla tek tek anlatılıyor. Sıralama Next dokümanına çok yakın.
- **Eksikleri:** Ayrı bir **Server Actions** ve veri çekme/revalidate bölümü yok. Veritabanı, Image ve Font da yok. Sürüm yazmıyor; Mayıs 2025 tarihine göre 14/15 olmalı (**doğrulanmadı**).

#### 3. Efe Görkem Ümit — Next.JS 15 Komple Eğitim Serisi [Muhtemelen güncel] (15.1 kanıtlı)

[https://www.youtube.com/playlist?list=PLaZoPjR0BnOG9z5aJ4zudiL3TmfaBZ2Qm](https://www.youtube.com/playlist?list=PLaZoPjR0BnOG9z5aJ4zudiL3TmfaBZ2Qm) · YouTube, ücretsiz · 43 video, yaklaşık 13 saat · videolar yaklaşık 1 yıl önce yüklenmiş, listenin son güncellemesi 8 Kas 2025.

- **Kanıt:** GitHub'daki ders repolarında `next 15.1.6` ve `15.1.2` var; `app/`, `middleware.ts`, `prisma/` klasörleri ve `@clerk/nextjs 6` görülüyor ([https://github.com/efegorkemumit/Nextjs15-tutorial-cms](https://github.com/efegorkemumit/Nextjs15-tutorial-cms), son push 23 Mar 2025). Eğitmenin `nextjs16-huge-update` ve `blog-multi-lang-nextjs16` (Kas–Ara 2025) adlı repoları da var, ama bunlar bu listede değil.
- **Konu kısmı (~4,4 sa):** kurulum (shadcn, NextUI), Tailwind v3/v4, dosya yapısı (54 dk), server ve client tarafında data fetching, tema ve font, SEO/metadata, state (Zustand, Redux), deploy: Vercel, Render, Netlify, **VDS**.
- **Proje kısmı (~8,8 sa):** Travel sitesi: Swiper, animasyonlar, Zod ve shadcn form, Resend, reCAPTCHA, Prisma + MongoDB, NextAuth, Clerk, admin paneli, i18n.
- **Zayıf yanı:** Kütüphane ağırlıklı. layout/loading/error, caching ve Server Actions için ayrı ders yok.

#### 4. Fayik Veznedaroğlu — Full-Stack E-Ticaret: Next.js + .NET 9 + Redis + Deploy [Muhtemelen güncel]

[https://www.udemy.com/course/full-stack-e-ticaret-nextjs-dotnet-redis-ubuntu/](https://www.udemy.com/course/full-stack-e-ticaret-nextjs-dotnet-redis-ubuntu/) · Udemy, ücretli · 15,5 sa · son güncelleme 15 Ara 2025 · 4,6 (14 oy), 61 öğrenci.

- Next tarafında Redux Toolkit ve axios ile istemci tarafında çalışan bir uygulama var; Next kavramları anlatılmıyor. Bu yüzden **öğrenme kursu değil**.
- Değeri: **Ubuntu sunucuya Next 16 deploy, Nginx reverse proxy ve SSL** anlatan ~3 saatlik bölüm (Vercel dışında kendi sunucun). Aynı eğitmenin bir de Windows Server/IIS sürümü var: [https://www.udemy.com/course/nextjs-net8-fullstack-eticaret-kursu-2025/](https://www.udemy.com/course/nextjs-net8-fullstack-eticaret-kursu-2025/) (Next 15.2, 9 Nis 2025).
- .NET tarafı, arka ucu .NET olan projelerde çalışıyorsan ek bir artı olabilir.

#### 5. Yasin Dalkılıç — Baştan Sona Next 14 [Eski — kaçın] (başvuru için)

[https://www.udemy.com/course/bastan-sona-next-js/](https://www.udemy.com/course/bastan-sona-next-js/) · Udemy, ücretli · 32,5 sa · son güncelleme 4 May 2024 · 3,8 (25 oy), 202 öğrenci.

- Bu listedeki en geniş müfredat: config, CLI, test (Jest), i18n, custom server, Node build. Ama Next 14 ile çekilmiş: fetch cache varsayılanları 15'te değişti, `useFormState` artık `useActionState` oldu, middleware 16'da proxy oldu. Pages Router bölümleri (~2,7 sa) atlanmalı.

#### Elenenler (kısa)

- **Emin Başbayan / BilGen – Yemek Sipariş** ([https://www.udemy.com/course/react-nextjs-ile-full-stack-yemek-siparis-projesi/](https://www.udemy.com/course/react-nextjs-ile-full-stack-yemek-siparis-projesi/)): 2025'te güncellenmiş olsa da müfredat **Pages Router** (`_document`, `getServerSideProps`, `next/router`). En çok öğrencisi olan kurs bu, ama eski.
- **Emin Başbayan – Sıfırdan Next.js** ([https://www.youtube.com/playlist?list=PLdz-gps4GThxIPKevDhbUz7QmcFiAyLb9](https://www.youtube.com/playlist?list=PLdz-gps4GThxIPKevDhbUz7QmcFiAyLb9)): 4 yıllık, Pages Router.
- **Mehmet Pekcan – Next.js 13** ([https://www.youtube.com/playlist?list=PLf3cxVeAm439RsaHrGACExl3o060pM7W2](https://www.youtube.com/playlist?list=PLf3cxVeAm439RsaHrGACExl3o060pM7W2), Udemy: [https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-13-ile-web-app-gelistirme/](https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-13-ile-web-app-gelistirme/)): Next 13.
- **Coding with Ahmet – Next.js 101** ([https://www.youtube.com/playlist?list=PLu2NgTg9_bDxdn36UoS7He5KDBRH88Edn](https://www.youtube.com/playlist?list=PLu2NgTg9_bDxdn36UoS7He5KDBRH88Edn)): Next 13, yaklaşık 1 saat.
- **Yusuf İzzet – Next.js 16 Eğitimi** ([https://www.youtube.com/@yusufizzetgenc/playlists](https://www.youtube.com/@yusufizzetgenc/playlists)): Güncel ama 5 videoda kalmış.
- **Bora Fırlangeç – Next.js 15 Hızlı Başlangıç** ([https://www.udemy.com/course/nextjs-hizli-baslangic/](https://www.udemy.com/course/nextjs-hizli-baslangic/)): App Router, 1 saatlik crash kurs. Fikir edinmek için yeter, öğrenmek için yetmez.
- Kapsamlı Modern REACT-NEXT (A OS, 2023), React-Next-Express-Strapi (İsa Acarer, 2023), Full-Stack React (Didem Küçükkaraaslan, 2024): 2023–2024 kursları, Next yalnız bir bölüm.
- **BTK Akademi:** Ayrı bir Next.js eğitimi bulunamadı. "React Js İleri Seviye" kursunun 9. bölümü Next.js'e ayrılmış ([https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054](https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054); 10 ders: routing, layouts, navigation, fetching, SQLite, API, blog). Sayfada tarih ve sürüm yok, ders süreleri giriş yapmadan görünmüyor. Sürüm ve tarih 2. turda ders reposundan kanıtlandı (`next 15.1.7`, Şub 2025). React kursunun parçası olarak bakılabilir.

### Önerilen sıra

> **Kural:**
>
> 1. **React temelini bitir** (React bölümüne bak).
> 2. **Can Boz – Next.js 16**: "Giriş ve Temel Kavramlar", "Rendering" (Server Action, `useActionState`, loading, error), "Caching", "API Routes" ve "Authentication" bölümlerini izle. *Atla:* "Hero UI" bölümü ile final projedeki React DatePicker, Masonry ve Load More dersleri (Next'e özgü değil). Middleware dersini izledikten sonra 16'daki `proxy.ts` adını dokümandan oku.
> 3. **Oğuzhan Atılgan**: Can Boz'un eksiklerini kapatmak için yalnız şu bölümleri izle: "Metadata", "Error Handling", "Paralel Rotalar" (intercepting), "Route Handlers" (cookies, headers, caching), "Önemli Yapılar" (streaming, Suspense, env). *Atla:* kurulum, routing temeli ve navigation (tekrar olur), "Yapay zeka ile blog" projesi.
> 4. **Efe Görkem Ümit (ücretsiz)**: yalnız "ORM seçimi", "Prisma + MongoDB" (3–4 video), "NextAuth ile güvenli login", "Clerk", "SEO/Metadata" ve **"VDS sunucusuna deploy"** videoları. *Atla:* Swiper, animasyon, marquee, reCAPTCHA ve Redux örnekleri.
> 5. **Resmî doküman (İngilizce)**: Next 16'ya geçiş, `proxy.ts`, `"use cache"`, self-hosting, `output: "standalone"` ve Docker konularını buradan tamamla. Hiçbir Türkçe kurs bunları anlatmıyor.
> 6. *İsteğe bağlı:* Ubuntu/Nginx ile kendi sunucuya deploy görmek istersen Fayik Veznedaroğlu'nun Next 16 kursundaki yalnız deploy bölümleri.

Yöntem: Udemy herkese açık kurs ve müfredat API'si (son güncelleme, ders adları ve süreleri), YouTube oynatma listesi sayfaları (başlıklar, yükleme zamanı), GitHub API ve package.json; hepsi 26 Kas 2026'da okundu. Konu/proje oranı bölüm sürelerinden hesaplandı. Satın alma ve giriş yapılmadı.

### 2. tur bulguları (27 Kas 2026)

> **Özet:** Can Boz kursu artık kanıtlı: kurulum dersinde `Next.js 16.1.6 (Turbopack)` görünüyor, ama kurs **JavaScript** ile çekilmiş, TypeScript yok. Can Boz'un ilk iki bölümü YouTube'da **ücretsiz** (29 video, ~3 saat): önce oradan başla, Udemy'yi yalnız Caching, API ve Auth için al. Next 16'nın yeni konuları (`proxy.ts`, `"use cache"`, `after()`) için Türkçe **tek** güvenilir kaynak çıktı: Efe Görkem Ümit'in 50 dakikalık "Next.js 16 Tüm Yenilikler" videosu (repoda `next 16.0.1`). BTK'nın Next.js bölümü `next 15.1.7`, Şubat 2025. Docker / `output: "standalone"` anlatan Türkçe kaynak hâlâ yok.

#### Yeni adaylar

| Kaynak | Süre | Tarih | Sürüm, kanıt | Kapsam | Karar |
| --- | --- | --- | --- | --- | --- |
| **Can Boz** – Next.js 15 Eğitim Serisi (YouTube, ücretsiz) [https://www.youtube.com/playlist?list=PLcw25A3PHpnK1oTB344XrWY9qQpZniE8W](https://www.youtube.com/playlist?list=PLcw25A3PHpnK1oTB344XrWY9qQpZniE8W) | 29 video, ~3 sa 1 dk | 13 Şub – 12 Mar 2026 (günde bir video) | Başlıkta "15" yazıyor, ama ders adları ve süreleri Udemy'deki Next 16 kursunun ilk iki bölümüyle aynı (kurulum 6:27 / 6:39); açıklama Udemy'deki Next 16 kursuna yönlendiriyor. YouTube kopyasında sürüm ayrıca **doğrulanmadı**. | Routing, nested/dinamik route, params, slug, layout, Link, CSS, paralel route, route groups, json-server, Server Actions, `useActionState`, loading, error, notFound, Formik/Yup, CRUD | [Muhtemelen güncel] · **öneriye girdi** |
| **Efe Görkem Ümit** – Next.js 16 Tüm Yenilikler: Proxy, Cache, Prefetching, Background Jobs (YouTube, ücretsiz) [https://www.youtube.com/watch?v=kmQGACqRi6k](https://www.youtube.com/watch?v=kmQGACqRi6k) | 50 dk | 4 Kas 2025 | Repo [https://github.com/efegorkemumit/nextjs16-huge-update](https://github.com/efegorkemumit/nextjs16-huge-update): `next 16.0.1`, React 19.2, TypeScript, `cacheComponents: true`, `reactCompiler: true`. Video açıklamasında repo bağlantısı yok; repo ad ve tarih eşleşmesiyle (3–4 Kas 2025) bağlandı. | `proxy.ts` (cookie ile yönlendirme), `'use cache'` + `cacheLife`, `updateTag`, Server Action içinde `after()` (arka plan işi) | [Kesin güncel] · **öneriye girdi** |
| **Efe Görkem Ümit** – Çok Dilli Blog Uygulaması: Next.js 16, Supabase, Auth, CRUD, Admin Panel (YouTube, ücretsiz) [https://www.youtube.com/watch?v=SgTWxqg2kJ0](https://www.youtube.com/watch?v=SgTWxqg2kJ0) | 4 sa 36 dk (tek video) | 4 Ara 2025 | Repo [https://github.com/efegorkemumit/blog-multi-lang-nextjs16](https://github.com/efegorkemumit/blog-multi-lang-nextjs16): `next 16.0.6`, `proxy.ts`, `app/api/.../route.ts`, TypeScript. Video açıklamasında repo bağlantısı yok; ad ve tarih eşleşmesiyle (1–4 Ara 2025) bağlandı. | Proje: i18n (`[locale]`), route groups, Route Handlers, admin girişi, Supabase, shadcn | [Kesin güncel] · isteğe bağlı (tamamı proje) |
| **BTK Akademi** – React Js İleri Seviye, Bölüm 9 Next.js (Sadık Turan, ücretsiz, sertifikalı) [https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054](https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054) | Kurs 14 sa 15 dk; Next bölümü 10 ders | Next bölümünün kodları 11–13 Şub 2025 (repo 1 Oca 2025'te açıldı, son push 17 Şub 2025) | Eğitmenin ders reposu [https://github.com/sadikturan/btk-ileri-seviye-react](https://github.com/sadikturan/btk-ileri-seviye-react): `next 15.1.7`, React 19, `src/app`, JavaScript | Routing, layouts, route groups (`(account)`), navigation, veri çekme, SQLite, `route.js` API, blog listesi/detay, MUI | [Muhtemelen güncel] (15.1 kanıtlı) · kısa giriş için yeter |
| **Furkan Özay** – Next.js ile Modern Form İşlemleri: Server Actions, useActionState, Zod ve Hook Form (YouTube) [https://www.youtube.com/watch?v=Nodm7WDy0rs](https://www.youtube.com/watch?v=Nodm7WDy0rs) | 15 dk | 14 Haz 2025 | Açıklamada "Next.js 14+"; repo bağlantısı yok, sürüm **doğrulanmadı** | Server Actions, `useActionState`, Zod şeması, React Hook Form, sunucu tarafı hata | İsteğe bağlı: Can Boz'daki Formik/Yup yerine Zod görmek için |

#### Elenenler (2. tur)

- **Efe Görkem Ümit – Sıfırdan İleri Seviye Next Js Dersleri** (25 video, [https://www.youtube.com/playlist?list=PLaZoPjR0BnOEAzSEnT_OxJHlnzpmqUJ8c](https://www.youtube.com/playlist?list=PLaZoPjR0BnOEAzSEnT_OxJHlnzpmqUJ8c)): son güncelleme 28 Tem 2024, Next 14 dönemi. [Eski — kaçın]
- **Mehmet Toprak – React & Next.js ile Portföy** (Udemy, 2 sa, 16 May 2025, [https://www.udemy.com/course/react-nextjs-ile-portfoy/](https://www.udemy.com/course/react-nextjs-ile-portfoy/)): açıklamada Next 14. [Eski — kaçın]
- **Ramazan Haber – Next.js ve Python projesi Docker ile Windows Server 2022'ye kurulum** (49 dk, 22 May 2024, [https://www.youtube.com/watch?v=s8gIynLTNG8](https://www.youtube.com/watch?v=s8gIynLTNG8)): bulunan tek Türkçe Windows Server + Docker anlatımı, ama 2024'ten; Next sürümü doğrulanmadı. Yalnız hedef sunucu Windows Server ise başvuru kaynağı olarak.
- **Poyraz Avsever – Vercel Kullanmaya Son! Kendi Sunucunu Kur (Dokploy)** (14 dk, 22 Nis 2026, [https://www.youtube.com/watch?v=b1AcSoNstn8](https://www.youtube.com/watch?v=b1AcSoNstn8)): sponsorlu, genel VPS/Dokploy anlatımı, Next'e özgü değil.
- **Türkçe blog / Medium:** `proxy.ts`, Cache Components veya `output: "standalone"` anlatan güncel Türkçe yazı bulunamadı. Bulunanlar: coddy.tech'in Türkçe Server Action dersleri ([https://coddy.tech/learn/tr/react/nextjs_essentials/what_is_a_server_action](https://coddy.tech/learn/tr/react/nextjs_essentials/what_is_a_server_action), sürüm yazmıyor) ve Logto'nun Türkçe çeviri blog yazısı ([https://blog.logto.io/tr-TR/nextjs-server-actions-stateless-session](https://blog.logto.io/tr-TR/nextjs-server-actions-stateless-session), ürün tanıtımı). İkisi de ana kaynak olmaz.
- Udemy'de Can Boz'dan (Mar 2026) daha yeni bir Türkçe Next.js kursu çıkmadı.

#### Kanıtlanan ve çürütülen iddialar

- **Kanıtlandı:** Can Boz – Next.js 16 kursu gerçekten 16 ile çekilmiş. Girişsiz ücretsiz önizleme dersi "Next.js Kurulumu – Proje Oluşturma ve Başlatma" (4:18 civarı): terminalde `▲ Next.js 16.1.6 (Turbopack)`, proje `create-next-app@latest` ile, `src/app` klasörü. Tek ekran görüntüsüyle bakıldı, video izlenmedi. Etiket "Muhtemelen güncel"den "Kesin güncel"e çevrildi.
- **Yeni bilgi:** Aynı karede `jsconfig.json`, `page.js`, `layout.js` var, yani kurs **TypeScript değil JavaScript** ile. TypeScript'i ayrıca öğreneceksin; Efe Görkem Ümit'in Next 16 videoları TypeScript.
- **Kanıtlandı:** BTK "React Js İleri Seviye" Next.js bölümü: `next 15.1.7`, React 19, App Router. Next bölümünün kodları 11–13 Şub 2025. 1. turdaki "tarih ve sürüm doğrulanmadı" notu kapandı.
- **Düzeltme:** 1. turda "Hiçbir Türkçe kurs `proxy.ts` ve `"use cache"` anlatmıyor" dendi. Kurs düzeyinde hâlâ doğru, ama Efe Görkem Ümit'in tek videosu bu ikisini (ayrıca `cacheLife`, `updateTag`, `after()`) 16.0.1 ile gösteriyor. Docker / `output: "standalone"` için Türkçe kaynak hâlâ yok.
- **Açık kalan:** Can Boz'un middleware dersi 16.1'de `middleware.ts` adıyla mı anlatılıyor (16'da çalışır ama eski ad sayılır)? Ücretli derste olduğu için bakılmadı.

#### Öneri değişikliği

> **Kural:**
>
> 1. **React temelini bitir.** (Değişmedi.)
> 2. **Yeni, ücretsiz başlangıç:** Can Boz YouTube serisi (29 video, ~3 sa). Udemy'deki "Giriş" ve "Rendering" bölümleriyle aynı içerik. Bunu bitirince devam etmek istersen Udemy kursunu al, oradan yalnız "Caching", "API Routes" ve "Authentication" bölümlerini izle.
> 3. **Oğuzhan Atılgan**: aynı kalıyor (Metadata, Error, paralel/intercepting, Route Handlers, streaming, env).
> 4. **Yeni:** Efe Görkem Ümit – "Next.js 16 Tüm Yenilikler" (50 dk). Middleware dersinden sonra izle. Repoyu aç ve `proxy.ts` ile `app/variant/3` (`"use cache"`) dosyalarını videoyla birlikte oku.
> 5. **Efe Görkem Ümit – Next.JS 15 serisi**: aynı kalıyor (Prisma, NextAuth, Clerk, SEO, VDS deploy videoları).
> 6. **Resmî doküman**: artık yalnız `output: "standalone"`, Docker ve self-hosting için şart. `proxy.ts` ve `"use cache"` için Türkçe videodan sonra dokümana kısa bir bakış yeter.
> 7. *İsteğe bağlı:* BTK React İleri Seviye kursunu zaten izliyorsan 9. bölüm (Next 15.1, ücretsiz, sertifikalı) iyi bir kısa giriş. Zod ile form için Furkan Özay (15 dk).

Yöntem (2. tur, 27 Kas 2026): YouTube arama ve oynatma listesi sayfaları (başlık, süre, yükleme tarihi), Udemy herkese açık kurs sayfası ve ücretsiz önizleme (tek kare), BTK herkese açık müfredat, GitHub API ve package.json. Giriş, satın alma ve sepete ekleme yapılmadı. Denetim (27 Kas): YouTube başlık/kanal, süre ve tarihleri ile GitHub repoları yeniden doğrulandı; Udemy (Mehmet Toprak) ve coddy.tech bağlantıları otomatik erişimde 403 verdi, denetimde **doğrulanmadı**.

## React Native + Expo — Türkçe eğitimler

> **Özet:** Güncel kararlı sürümler **Expo SDK 58** (15 Eki 2026) ve **React Native 0.88** (19 Eki 2026). **Bu sürümü kullanan Türkçe eğitim yok.** En yeni ve kanıtı olan seçenek Görkemli Yazılım'ın Ocak 2026 serisi: ekranda `expo ~54.0.7`, `react-native 0.81.4`, React 19.1 görünüyor, proje `npx create-expo-app@latest` ile açılıyor. Serinin ilk 54 dersi YouTube'da ücretsiz, tamamı Udemy'de ücretli. ~~Hiçbir Türkçe eğitim **Expo Router** kullanmıyor; hepsi React Navigation'ı elle kuruyor.~~ **Düzeltme (2. tur, 27 Kas):** Zafer Ayan'ın “React Native Semester” serisi Expo Router kullanıyor (SDK 54); ayrıntı sayfa sonunda. ~~Yol önerisi: önce Görkemli Yazılım'ın ücretsiz YouTube serisi,~~ **Güncel yol önerisi (2. tur):** önce Zafer Ayan “React Native Semester” (Görkemli serisi isteğe bağlı), ardından resmî **docs.expo.dev** eğitimi (Expo Router) ve EAS eğitimi (İngilizce).

### Güncel sürümler (doğrulandı, 26 Kas 2026)

| Ne | Sürüm | Kaynak |
| --- | --- | --- |
| Expo SDK | 58 (15 Eki 2026), içinde RN 0.88 | [https://expo.dev/changelog/sdk-58](https://expo.dev/changelog/sdk-58) |
| React Native | 0.88 (19 Eki 2026), React 19.3 | [https://reactnative.dev/blog](https://reactnative.dev/blog) |
| Proje açma | `npx create-expo-app@latest`. Global `expo-cli` artık kullanılmıyor. | docs.expo.dev |

> **Dikkat:** SDK 54 ile 58 arasında 4 sürüm fark var. Temel bileşenler, hook'lar ve React Navigation aynı kalıyor. Paket sürümlerini ve yeni şablonun Expo Router ile gelen klasör yapısını resmî dokümandan takip et.

### Karşılaştırma

| Eğitim | Platform / ücret | Süre · konu/proje | Son güncelleme | Sürüm kanıtı | Etiket |
| --- | --- | --- | --- | --- | --- |
| **2026 React Native Dersleri**, Görkemli Yazılım | YouTube, ücretsiz (54 video) | yaklaşık 10,8 sa · yaklaşık %40 konu (kurulum, bileşenler, navigation), %60 proje (Mini Profile, Film uygulaması) | Oca–Şub 2026 | Ekranda package.json: `expo ~54.0.7`, `react-native 0.81.4`, `react 19.1.0`, TypeScript 5.9. `npx create-expo-app@latest` ile *blank-typescript* şablonu. | [Muhtemelen güncel (SDK 54)] |
| **React Native ile Sıfırdan İlk İşe \| Expo + CLI + TS**, Görkemli Yazılım | Udemy, ücretli · 4,6 puan (32 oy) · 343 öğrenci | 27 sa 12 dk · yaklaşık 8,7 sa konu (%32), 18,5 sa proje (%68) | 07/2026 | YouTube serisiyle aynı dersler, dolayısıyla SDK 54. Bu sayfada SDK numarası geçmiyor. | [Muhtemelen güncel] |
| **React Native, Baştan Sona Eğitim Serisi**, Efe Görkem Ümit | YouTube, ücretsiz (29 video) | yaklaşık 5,7 sa · Part 1–20 konu, Part 21–29 mini e-ticaret projesi ve build | Haz–Tem 2025 | `create-expo-app --template` ile blank (TS). SDK numarası **doğrulanmadı** (tarihe göre büyük olasılıkla SDK 53). | [Muhtemelen güncel / biraz eski] |
| **Expo ile React Native Dersleri**, Fatih Şipka | YouTube, ücretsiz (18 ders) | yaklaşık 4–5 sa · çoğu konu, küçük örnekler | Dersler 2023–2025 arası; liste en son 5 Tem 2025'te güncellendi | Doğrulanmadı. Kısmen 2–3 yıllık dersler. | [Eski karışık, ek kaynak] |
| **Uygulamalı React Native Eğitimi**, Can Boz | Udemy, ücretli · 4,3 · 4.770 öğrenci | 20 sa 12 dk · yaklaşık 2,9 sa konu (%14), 17,3 sa proje. **Oran kötü.** | 09/2026 (son Expo dersi "Mayıs 2024 Expo Güncellemesi") | Expo, SDK 51 dönemi. Context, Axios, AsyncStorage ve React Navigation kullanıyor. | [Eski, kaçın] |
| **React Native Dersleri**, Servet Çolakoğlu | Udemy, ücretli · 5,0 (7 öğrenci) | 3 sa 17 dk · hep konu, kısa | 07/2025 | Doğrulanmadı | [Kısa, öğrencisi az] |
| **React Native IOS & Android**, Oak Academy | Udemy · 4,1 · 7.247 öğrenci | 7 sa 12 dk | Sayfada "11/2026" yazıyor ama | Müfredatta global **EXPO-CLI**, **Lifecycle/Class** ve `withNavigation` (2019 dönemi) var. | [Eski, kaçın] |
| React Native: Başlangıçtan İleri Seviyeye, Academy Club | Udemy · 3,5 | 14 sa 12 dk | 05/2019 | React Native Router Flux kullanıyor | [Eski, kaçın] |
| React Native - IOS & Android 2023, Savaş Kalkan | Udemy · 4,0 · 1.853 öğrenci | 3 sa 58 dk, yüzeysel | 12/2024 | Doğrulanmadı | [Eski] |
| Fayik Veznedaroğlu'nun iki kursu (E-Ticaret 2026, C#/SQL/Firebase) | Udemy | 9 sa 45 dk ve 14 sa 23 dk · neredeyse tamamı proje, büyük kısmı .NET backend | 01/2026 ve 11/2025 | Başlangıç kursu değil | [Konu anlatımı yok] |
| devArdo (61 video, JS+Expo) · Muhammet Arslantaş "2024" (20 video, 7,3 sa) | YouTube | — | 2023 · 2024 | Doğrulanmadı | [Eski] |
| Techcareer "React Native ile Mobil Uygulama Geliştirme" | techcareer.net, ücretsiz | 10 sa 45 dk (sayfada 17 sa da yazıyor) | Tarih yok | RN CLI (JDK, Maven), class component ve lifecycle. Expo yok. | [Eski, kaçın] |
| BTK Akademi | — | **React Native kursu yok.** "React Native" ve "mobil" aramalarında yalnız React JS, Jetpack Compose ve Huawei kursları çıktı. |  |  |  |

### Müfredat kapsamı (yalnız önerilenler)

| Konu | Görkemli YT (ücretsiz) | Görkemli Udemy | Efe Görkem Ümit | docs.expo.dev (EN) |
| --- | --- | --- | --- | --- |
| Kurulum: Expo Go, emülatör, gerçek cihaz | ✔ (Android ve iOS) | ✔ | ✔ | ✔ |
| Core components (View, Text, Image, ScrollView, TextInput, Modal) | ✔ | ✔ | ✔ | kısmen |
| FlatList | film projesinde | ✔ | ✔ | — |
| StyleSheet / Flexbox / Dimensions | ✔ | ✔ | ✔ | ✔ |
| Navigation (stack/tab) | React Navigation | React Navigation | React Navigation | **Expo Router** |
| State (useState/useEffect, Redux Toolkit) | hook'lar | ✔ ve RTK | ✔ ve Redux | hook'lar |
| API'den veri çekme | ✔ (film API) | ✔ | — | — |
| Form ve doğrulama | TextInput | ✔ (Controller, Yup) | TextInput | — |
| AsyncStorage / SecureStore | doğrulanmadı | AsyncStorage ✔ · SecureStore ✘ | AsyncStorage ✔ | — |
| Push bildirim | ✘ | yalnız CLI ve Firebase ile | ✘ | ayrı rehber |
| Kamera / izinler | ✘ | ✘ | ✘ | image picker ✔ |
| Auth | ✘ | Firebase, Google Login | ✘ | — |
| APK/AAB/IPA, mağaza | ✘ | ✔ (APK/AAB, Android ve iOS yayın) | ✔ EAS build (Part 29) | ✔ EAS eğitimi |
| NativeWind | ✘ | ✘ | ✔ (Part 17) | — |
| TypeScript | ✔ | ✔ | ✔ | ✔ |

### Kartlar

> **Kural:** **1. Görkemli Yazılım, 2026 React Native Dersleri (YouTube, ücretsiz)**
>
> [https://www.youtube.com/playlist?list=PL6huaSWRtPK9brdeTetHrDvGdZDDDT4zt](https://www.youtube.com/playlist?list=PL6huaSWRtPK9brdeTetHrDvGdZDDDT4zt)
>
> 54 ders. 1–11: Expo/CLI farkı, kurulum, Android ve iOS cihaz, emülatör. 12–24: core components. 25–32: Mini Profile projesi. 33–38: Stack ve BottomTabs (`useRoute`). 39 ve sonrası: Film projesi (API, arama, FlatList kartları). Sürüm kanıtı 11. derste ([https://www.youtube.com/watch?v=KjckAgsI33U](https://www.youtube.com/watch?v=KjckAgsI33U), yaklaşık 8:48): `expo ~54.0.7` ve `react-native 0.81.4`. Proje 5. derste ([https://www.youtube.com/watch?v=K7EesaMrY00](https://www.youtube.com/watch?v=K7EesaMrY00), 20 Oca 2026) `npx create-expo-app@latest` ile açılıyor. Eksikleri: Expo Router, bildirim, kamera, EAS.

> **Kural:** **2. React Native ile Sıfırdan İlk İşe | Expo + CLI + TS (Udemy, ücretli)**
>
> [https://www.udemy.com/course/sifirdan-ilk-ise-react-native-kursu/](https://www.udemy.com/course/sifirdan-ilk-ise-react-native-kursu/)
>
> YouTube serisinin tamamı. Ek olarak Redux Toolkit, Reanimated, E-Commerce projesi (form ve Yup, Firebase auth ve Firestore, i18next), APK/AAB ile Android ve iOS yayın, RN CLI, Google Login ve bildirim. Yorumlarda "React bilmeden zorlanılır" deniyor, bu yüzden React temelinden sonra uygun. Eksikleri: Expo Router, SecureStore, kamera, NativeWind. Deployment EAS ile mi yapılıyor, doğrulanmadı.

> **Kural:** **3. Efe Görkem Ümit, React Native Baştan Sona (YouTube, ücretsiz)**
>
> [https://www.youtube.com/playlist?list=PLaZoPjR0BnOEKYbXf7T6Ntz_z8Es263PE](https://www.youtube.com/playlist?list=PLaZoPjR0BnOEKYbXf7T6Ntz_z8Es263PE)
>
> Kısa ve konu ağırlıklı. Görkemli'de olmayan iki konuda tamamlayıcı: **NativeWind** (Part 17) ve **EAS build** (Part 28–29). Ayrıca Redux sepeti ve AsyncStorage var. SDK numarası doğrulanmadı (Haziran 2025).

> **Kural:** **Resmî alternatif (İngilizce, en güncel)**
>
> Expo eğitimi: [https://docs.expo.dev/tutorial/introduction/](https://docs.expo.dev/tutorial/introduction/). Expo Router (native tabs), image picker, modal, gesture, splash ve ikon konularını işliyor.
>
> EAS eğitimi: [https://docs.expo.dev/tutorial/eas/introduction/](https://docs.expo.dev/tutorial/eas/introduction/). Development build, Android ve iOS production build ve sürüm yönetimi.

### Öneri: React temelinden sonra

1. Görkemli Yazılım'ın ücretsiz YouTube serisi (1–38. dersler, istersen film projesi de).
2. Resmî docs.expo.dev eğitimi. Burada **Expo Router**'a geç; yeni projeler bu yapıyla başlıyor.
3. Yayına çıkacak bir uygulama için gerekenler: EAS eğitimi, sonra `expo-notifications`, `expo-secure-store` ve `expo-camera` rehberleri (docs.expo.dev). Türkçe kaynaklarda bu konular eksik.
4. İsteğe bağlı: daha çok proje pratiği ve Redux/Firebase için Görkemli'nin Udemy kursu. Stil için Efe Görkem Ümit'in NativeWind dersi.

> **Dikkat:** Udemy'deki "Son güncelleme" tarihi tek başına kanıt sayılmaz. Oak Academy'de "11/2026" yazıyor ama müfredatta `withNavigation` ve global `expo-cli` var.

### 2. tur bulguları (27 Kas 2026)

> **Özet:** **30 saniyede:** Önemli bir yeni aday var: **Zafer Ayan, “React Native Semester”** (YouTube, ücretsiz, 15 canlı ders, ~21 sa, Ara 2025 – Oca 2026). Kurs deposunda **Expo SDK 54**, **Expo Router 6**, **TanStack Query 5**, **expo-secure-store**, Supabase auth, React Hook Form + Zod, NativeWind ve TypeScript var. Bu yüzden 1. turdaki “Türkçe eğitimlerde Expo Router yok” iddiası çürüdü. **Öneri sırası değişti:** 1. sıraya Zafer Ayan geçti, Görkemli Yazılım isteğe bağlı oldu. SDK 58 kullanan Türkçe eğitim hâlâ yok. Push bildirim ve kamera için hâlâ docs.expo.dev gerekiyor.

> **Kural:** .NET köprüsü: Expo Router dosya tabanlı yönlendirmedir. `app/` klasöründeki dosya adı = ekranın adresi, tıpkı Razor Pages'te `Pages/` klasörü gibi. `_layout.tsx` ≈ `_Layout.cshtml`. React Navigation ise rotaları kodda elle tanımlar (minimal API'de `app.MapGet` yazmak gibi).

#### Yeni adaylar

| Eğitim | Platform / ücret | Süre · konu/proje | Son güncelleme | Sürüm kanıtı | Etiket |
| --- | --- | --- | --- | --- | --- |
| **React Native Semester – Meet Kayıtları**, Zafer Ayan [https://www.youtube.com/playlist?list=PLXwLcWYzZHly8jsPSoy-GOmyP8BRnVZq9](https://www.youtube.com/playlist?list=PLXwLcWYzZHly8jsPSoy-GOmyP8BRnVZq9) | YouTube, ücretsiz (15 canlı ders) | ~21 sa; dersler 43–106 dk · yaklaşık %80 konu. Her derste o konuya ait küçük bir uygulama yapılıyor. Final dersinde yapay zekâ ajanıyla uçtan uca bir uygulama geliştiriliyor | 29 Ara 2025 – Oca 2026 (depo en son 23 Oca 2026'da güncellendi) | Kurs deposu [https://github.com/zaferayan/ReactSemester](https://github.com/zaferayan/ReactSemester): `expo ~54.0.30`, `expo-router ~6.0.21`, `react 19.1.0`, `react-native 0.81.5`, TS 5.9. 10. ders `@tanstack/react-query ^5.90.17`, 12. ders `expo-secure-store ~15.0.8` + Supabase, 14. ders `react-hook-form` + `zod ^4.3.5`, final dersi Expo 55 önizlemesi. Ekranda (1. ders, 40. dk) `app/(tabs)/_layout.tsx` şablonu görülüyor | [Kesin güncel (SDK 54, Expo Router)] |
| React Native ile Mobil Uygulama Geliştirme \| 2026, Tech Code Space [https://www.youtube.com/watch?v=RhQ0hNBXhP4](https://www.youtube.com/watch?v=RhQ0hNBXhP4) (1. ders) | YouTube, ücretsiz (11 video) | ~1,4 sa, devam ediyor · kurulum, emülatör, core components (Text, Button, ScrollView, Image, TextInput, Dimensions) | Eyl – 11 Kas 2026 | Açıklamada Expo + TypeScript yazıyor. SDK numarası görülmedi (4. ders ekranında yalnız Android Studio vardı) | [En yeni ama çok kısa] · şimdilik gerek yok |
| Tek video: “React Native Yazılımcılarının Yeni Favorisi: Zustand + NativeWind”, Muhammet Arslantaş [https://www.youtube.com/watch?v=KPlQU-U5OkE](https://www.youtube.com/watch?v=KPlQU-U5OkE) | YouTube, ücretsiz | 33 dk | 30 Ara 2025 | Doğrulanmadı | [Ek, isteğe bağlı] |
| React Native ile Mobile App Patikası, Skillcamp (eski adı Patika) [https://skillcamp.dev/paths/react-native-ile-mobile-app-patikasi](https://skillcamp.dev/paths/react-native-ile-mobile-app-patikasi) | skillcamp.dev | 11 kurs; sayfanın üstünde 92 sa, yan kutuda 215 sa yazıyor (çelişkili) | Tarih yok | Sayfada sürüm ya da tarih bilgisi yok. Patika'nın YouTube'daki React kayıtları Mar 2024'ten | [Doğrulanmadı] |
| Opendart Akademi, “React / React Native Dersleri (Türkçe)” | YouTube | 18 video, yarım dakikalık kısa videolar | Eki–Kas 2026 | Ders değil; “kaç ayda öğrenilir”, “kurs fiyatı” gibi tanıtım videoları | [Elendi] |

#### Kanıtlanan ve çürütülen iddialar

- **Çürütüldü: “Hiçbir Türkçe eğitim Expo Router kullanmıyor.”** Zafer Ayan serisinin 7. dersi (12 Oca 2026) tamamen Expo Router'a ayrılmış: dosya tabanlı yönlendirme, `_layout.tsx`, Stack ve Tabs. Proje en baştan Expo Router şablonuyla açılıyor. Yukarıdaki özet paragrafı buna göre düzeltildi.
- **Kısmen çürütüldü: “Türkçe kaynaklarda eksik: Expo Router, SecureStore, push bildirim, kamera.”** Expo Router (7. ders) ve SecureStore (11–12. dersler, AsyncStorage ile karşılaştırmalı) Zafer Ayan serisinde var. Push bildirim ve kamera/izinler hâlâ hiçbir Türkçe kaynakta bulunamadı. EAS'ın Zafer Ayan serisinde anlatılıp anlatılmadığı doğrulanmadı.
- **Kanıtlandı: Efe Görkem Ümit serisi SDK 53.** Seride açılan projenin deposu [https://github.com/efegorkemumit/native-first-project](https://github.com/efegorkemumit/native-first-project) (19 May 2025; Part 2 ekranında `cd native-first-project` görülüyor): `expo ~53.0.9`, `react-native 0.79.2`, `react 19.0.0`, TS 5.8. Proje deposu `coffe-app-react-native-tutorial`: `expo 53.0.20`, `nativewind ^4.1.23`. Etiket: [Muhtemelen güncel (SDK 53)].
- **Hâlâ doğru: “SDK 58 kullanan Türkçe eğitim yok.”** En yeni kanıtlı Türkçe içerik SDK 54. Zafer Ayan'ın final dersinde SDK 55 önizlemesi kullanılıyor.

#### Öneri sırasında değişiklik

> **Dikkat:** **Sıra değişti.** Eski 1. sıradaki Görkemli Yazılım (SDK 54, React Navigation) yerine 1. sıraya **Zafer Ayan React Native Semester** geçti. Gerekçe: aynı SDK'yı kullanıyor, ama yeni projelerin varsayılan yapısı olan Expo Router'ı ve gerçek bir uygulamada gereken TanStack Query, SecureStore, auth ile form doğrulamayı da kapsıyor.

1. **Zafer Ayan, React Native Semester** (1–14. dersler; final dersi isteğe bağlı). Dikkat: bunlar canlı ders kayıtları ve her biri 43–106 dakika. Her dersin açıklamasında “Bu derste neler yaptık” listesi var. O listeye göre parça parça izle, ders kodunu depodan (`N.Ders/` klasörleri) aç.
2. **İsteğe bağlı: Görkemli Yazılım, 2026 React Native Dersleri.** Core components'i kısa videolarla, daha yavaş görmek istersen 12–24. dersler.
3. **Değişmedi:** docs.expo.dev eğitimi ve EAS eğitimi (İngilizce). SDK 54 → 58 farkları, EAS build, `expo-notifications` ve `expo-camera` için.
4. **İsteğe bağlı:** Görkemli'nin Udemy kursu (Redux, Firebase, mağaza yayını). Efe Görkem Ümit'in NativeWind dersine artık gerek yok; NativeWind Zafer Ayan'ın 5. dersinde var.

## Kaynakça

- [https://www.youtube.com/playlist?list=PLW5s23IMsrJaVOnRG-acgufdCNB59ltHJ](https://www.youtube.com/playlist?list=PLW5s23IMsrJaVOnRG-acgufdCNB59ltHJ)
- [https://www.youtube.com/playlist?list=PLW5s23IMsrJaigoz8HJ4I2-oiWPPIu1FZ](https://www.youtube.com/playlist?list=PLW5s23IMsrJaigoz8HJ4I2-oiWPPIu1FZ)
- [https://github.com/imGrappa/2024-css-dersleri](https://github.com/imGrappa/2024-css-dersleri)
- [https://www.youtube.com/playlist?list=PLXwLcWYzZHlyV45FEKS-f3NAOi7IRai6A](https://www.youtube.com/playlist?list=PLXwLcWYzZHlyV45FEKS-f3NAOi7IRai6A)
- [https://www.youtube.com/playlist?list=PLRc7H8rUjrup20SIUPq63sjTDIj10BhjY](https://www.youtube.com/playlist?list=PLRc7H8rUjrup20SIUPq63sjTDIj10BhjY)
- [https://www.youtube.com/playlist?list=PLJsPOcTxAXkY](https://www.youtube.com/playlist?list=PLJsPOcTxAXkY)
- [https://www.youtube.com/watch?v=bz8PJo2SBuE](https://www.youtube.com/watch?v=bz8PJo2SBuE)
- [https://www.youtube.com/watch?v=lK5DosCBi7Q](https://www.youtube.com/watch?v=lK5DosCBi7Q)
- [https://www.youtube.com/watch?v=qTAc155RwhU](https://www.youtube.com/watch?v=qTAc155RwhU)
- [https://www.youtube.com/playlist?list=PLL-Xq5YX1QvI](https://www.youtube.com/playlist?list=PLL-Xq5YX1QvI)
- [https://www.youtube.com/playlist?list=PLdz-gps4GThxQYK06gFfEBFR6xAuvDlz7](https://www.youtube.com/playlist?list=PLdz-gps4GThxQYK06gFfEBFR6xAuvDlz7)
- [https://www.youtube.com/playlist?list=PLdz-gps4GThz02j9IZl9sJy5xldcY__ox](https://www.youtube.com/playlist?list=PLdz-gps4GThz02j9IZl9sJy5xldcY__ox)
- [https://www.youtube.com/watch?v=ZZIUJDKPsLs](https://www.youtube.com/watch?v=ZZIUJDKPsLs)
- [https://www.youtube.com/playlist?list=PL6huaSWRtPK9qsB6XM5s3Uc0Tts8fV5X4](https://www.youtube.com/playlist?list=PL6huaSWRtPK9qsB6XM5s3Uc0Tts8fV5X4)
- [https://www.youtube.com/playlist?list=PLPz7REBWzEmiePNTs-crADBiCWpnOt3MC](https://www.youtube.com/playlist?list=PLPz7REBWzEmiePNTs-crADBiCWpnOt3MC)
- [https://www.btkakademi.gov.tr/portal/course/web-tabanli-mobil-uygulama-gelistirme-68845](https://www.btkakademi.gov.tr/portal/course/web-tabanli-mobil-uygulama-gelistirme-68845)
- [https://www.udemy.com/course/web-gelistirme-egitimi/](https://www.udemy.com/course/web-gelistirme-egitimi/)
- [https://www.udemy.com/course/css-egitimi/](https://www.udemy.com/course/css-egitimi/)
- [https://www.youtube.com/playlist?list=PLcw25A3PHpnIKEsY01lgnL9IMmYeq-ohg](https://www.youtube.com/playlist?list=PLcw25A3PHpnIKEsY01lgnL9IMmYeq-ohg)
- [https://www.udemy.com/course/sfrdan-sektore-modern-web-gelistirme-kursu-1-2025/](https://www.udemy.com/course/sfrdan-sektore-modern-web-gelistirme-kursu-1-2025/)
- [https://www.udemy.com/course/sifirdan-ileri-duzey-web-gelistirme-kursu/](https://www.udemy.com/course/sifirdan-ileri-duzey-web-gelistirme-kursu/)
- [https://www.btkakademi.gov.tr/portal/course/css-temelleri-20447](https://www.btkakademi.gov.tr/portal/course/css-temelleri-20447)
- [https://www.btkakademi.gov.tr/portal/course/html5-ile-web-gelistirme-13200](https://www.btkakademi.gov.tr/portal/course/html5-ile-web-gelistirme-13200)
- [https://www.youtube.com/playlist?list=PLjWgN8Op9K4ZmhVvfSk-bLqlry9rp_ZKI](https://www.youtube.com/playlist?list=PLjWgN8Op9K4ZmhVvfSk-bLqlry9rp_ZKI)
- [https://www.skillcamp.dev/courses/css](https://www.skillcamp.dev/courses/css)
- [https://www.techcareer.net/courses/sifirdan-ileri-duzey-web-programlama-html-5-css-3-bootstrap5-tailwind-javascript](https://www.techcareer.net/courses/sifirdan-ileri-duzey-web-programlama-html-5-css-3-bootstrap5-tailwind-javascript)
- [https://www.btkakademi.gov.tr/portal/course/css-7453](https://www.btkakademi.gov.tr/portal/course/css-7453)
- [https://www.udemy.com/course/sifirdan-ileri-duzey-web-programlama-html-css-javascript/](https://www.udemy.com/course/sifirdan-ileri-duzey-web-programlama-html-css-javascript/)
- [https://www.youtube.com/playlist?list=PL1TEcULbcSLH6uCQSRs5Zf62yEf2-5xXz](https://www.youtube.com/playlist?list=PL1TEcULbcSLH6uCQSRs5Zf62yEf2-5xXz)
- [https://www.btkakademi.gov.tr/portal/course/tailwind-css-61254](https://www.btkakademi.gov.tr/portal/course/tailwind-css-61254)
- [https://coddy.tech/landing/tr/css](https://coddy.tech/landing/tr/css)
- [https://web.dev/learn/html/welcome?hl=tr](https://web.dev/learn/html/welcome?hl=tr)
- [https://web.dev/learn/html/semantic-html?hl=tr](https://web.dev/learn/html/semantic-html?hl=tr)
- [https://web.dev/learn/html/forms?hl=tr](https://web.dev/learn/html/forms?hl=tr)
- [https://web.dev/learn/html/focus?hl=tr](https://web.dev/learn/html/focus?hl=tr)
- [https://web.dev/learn/css/welcome?hl=tr](https://web.dev/learn/css/welcome?hl=tr)
- [https://web.dev/learn/css/container-queries?hl=tr](https://web.dev/learn/css/container-queries?hl=tr)
- [https://web.dev/learn/css/pseudo-classes?hl=tr](https://web.dev/learn/css/pseudo-classes?hl=tr)
- [https://web.dev/learn/css/custom-properties?hl=tr](https://web.dev/learn/css/custom-properties?hl=tr)
- [https://web.dev/learn/css/nesting?hl=tr](https://web.dev/learn/css/nesting?hl=tr)
- [https://web.dev/learn/css/grid?hl=tr](https://web.dev/learn/css/grid?hl=tr)
- [https://web.dev/learn/accessibility/welcome?hl=tr](https://web.dev/learn/accessibility/welcome?hl=tr)
- [https://web.dev/learn/design/welcome?hl=tr](https://web.dev/learn/design/welcome?hl=tr)
- [https://developer.mozilla.org/en-US/docs/Learn_web_development](https://developer.mozilla.org/en-US/docs/Learn_web_development)
- [https://developer.mozilla.org/en-US/docs/Web/HTML](https://developer.mozilla.org/en-US/docs/Web/HTML)
- [https://developer.mozilla.org/en-US/docs/Web/CSS](https://developer.mozilla.org/en-US/docs/Web/CSS)
- [https://www.youtube.com/watch?v=T01NU_rxjgY](https://www.youtube.com/watch?v=T01NU_rxjgY)
- [https://www.youtube.com/watch?v=1xExPQU3HKY](https://www.youtube.com/watch?v=1xExPQU3HKY)
- [https://www.youtube.com/watch?v=mCIOcFGJh-Y](https://www.youtube.com/watch?v=mCIOcFGJh-Y)
- [https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/](https://devblogs.microsoft.com/typescript/announcing-typescript-6-0/)
- [https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/](https://devblogs.microsoft.com/typescript/announcing-typescript-7-0/)
- [https://vite.dev/guide/](https://vite.dev/guide/)
- [https://www.youtube.com/playlist?list=PLf3cxVeAm439cpgIzbcnpbvFkLNw7KYxW](https://www.youtube.com/playlist?list=PLf3cxVeAm439cpgIzbcnpbvFkLNw7KYxW)
- [https://www.youtube.com/playlist?list=PLfAfrKyDRWrGIER-yXLliD_47T_5FY8Qd](https://www.youtube.com/playlist?list=PLfAfrKyDRWrGIER-yXLliD_47T_5FY8Qd)
- [https://github.com/Asabeneh/30-Days-Of-JavaScript](https://github.com/Asabeneh/30-Days-Of-JavaScript)
- [https://www.youtube.com/playlist?list=PL-Hkw4CrSVq-lamHDwl1J1oI4nwCYYW30](https://www.youtube.com/playlist?list=PL-Hkw4CrSVq-lamHDwl1J1oI4nwCYYW30)
- [https://github.com/ArinSoftware/JSComplex](https://github.com/ArinSoftware/JSComplex)
- [https://www.youtube.com/playlist?list=PLURN6mxdcwL86Q8tCF1Ef6G6rN2jAg5Ht](https://www.youtube.com/playlist?list=PLURN6mxdcwL86Q8tCF1Ef6G6rN2jAg5Ht)
- [https://www.youtube.com/playlist?list=PLdz-gps4GThx8ShOctECPgFZNoH09hX6b](https://www.youtube.com/playlist?list=PLdz-gps4GThx8ShOctECPgFZNoH09hX6b)
- [https://www.udemy.com/course/bastan-sona-javascript/](https://www.udemy.com/course/bastan-sona-javascript/)
- [https://www.youtube.com/playlist?list=PLGrTHqyRDvx6PqKkqSPwph57HNN4RWgR2](https://www.youtube.com/playlist?list=PLGrTHqyRDvx6PqKkqSPwph57HNN4RWgR2)
- [https://www.skillcamp.dev/courses/javascript](https://www.skillcamp.dev/courses/javascript)
- [https://www.youtube.com/playlist?list=PLW5s23IMsrJaGLsu-N-JGs9HThtR8SW9J](https://www.youtube.com/playlist?list=PLW5s23IMsrJaGLsu-N-JGs9HThtR8SW9J)
- [https://www.udemy.com/course/modern-javascript-kursu/](https://www.udemy.com/course/modern-javascript-kursu/)
- [https://www.udemy.com/course/javascript-volkanalakent/](https://www.udemy.com/course/javascript-volkanalakent/)
- [https://www.udemy.com/course/sifirdan-zirveye-javascript-ve-nodejs-kursu/](https://www.udemy.com/course/sifirdan-zirveye-javascript-ve-nodejs-kursu/)
- [https://www.udemy.com/course/sifirdan-ileri-duzey-javascript/](https://www.udemy.com/course/sifirdan-ileri-duzey-javascript/)
- [https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317](https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317)
- [https://www.youtube.com/watch?v=Iutd8W1Ol0E](https://www.youtube.com/watch?v=Iutd8W1Ol0E)
- [https://www.youtube.com/playlist?list=PLXYLeRaJbzXo](https://www.youtube.com/playlist?list=PLXYLeRaJbzXo)
- [https://github.com/gokhunyayla/typescript-dersleri](https://github.com/gokhunyayla/typescript-dersleri)
- [https://www.youtube.com/playlist?list=PLDI9Elaqezgy2cCm0oVrwA0tCDj96dCgb](https://www.youtube.com/playlist?list=PLDI9Elaqezgy2cCm0oVrwA0tCDj96dCgb)
- [https://www.udemy.com/course/bastan-sona-typescript/](https://www.udemy.com/course/bastan-sona-typescript/)
- [https://www.udemy.com/course/uygulamali-typescript-egitimi/](https://www.udemy.com/course/uygulamali-typescript-egitimi/)
- [https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/](https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/)
- [https://www.udemy.com/course/modern-typescript-sfrdan-ileri-seviyeye/](https://www.udemy.com/course/modern-typescript-sfrdan-ileri-seviyeye/)
- [https://www.youtube.com/watch?v=VI3pVlOxk1c](https://www.youtube.com/watch?v=VI3pVlOxk1c)
- [https://www.udemy.com/course/typescript-q/](https://www.udemy.com/course/typescript-q/)
- [https://www.youtube.com/watch?v=WdcZE4DkOuE](https://www.youtube.com/watch?v=WdcZE4DkOuE)
- [https://www.youtube.com/watch?v=D3XwO6yUmKk](https://www.youtube.com/watch?v=D3XwO6yUmKk)
- [https://tr.react.dev/learn/typescript](https://tr.react.dev/learn/typescript)
- [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide)
- [https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)
- [https://javascript.info/](https://javascript.info/)
- [https://tr.javascript.info/](https://tr.javascript.info/)
- [https://www.typescriptlang.org/docs/handbook/intro.html](https://www.typescriptlang.org/docs/handbook/intro.html)
- [https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html](https://www.typescriptlang.org/docs/handbook/typescript-in-5-minutes-oop.html)
- [https://www.youtube.com/playlist?list=PL-Hkw4CrSVq_tK6cWeNnFx_OUs5iOV2Ft](https://www.youtube.com/playlist?list=PL-Hkw4CrSVq_tK6cWeNnFx_OUs5iOV2Ft)
- [https://www.btkakademi.gov.tr/portal/course/react-js-39531](https://www.btkakademi.gov.tr/portal/course/react-js-39531)
- [https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054](https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054)
- [https://www.udemy.com/course/sifirdan-react-kursu-sifirdan-uzmanliga-react-egitimi/](https://www.udemy.com/course/sifirdan-react-kursu-sifirdan-uzmanliga-react-egitimi/)
- [https://www.udemy.com/course/sfrdan-ileriye-seviye-react-kursu-guncel-egitim-2024/](https://www.udemy.com/course/sfrdan-ileriye-seviye-react-kursu-guncel-egitim-2024/)
- [https://www.youtube.com/playlist?list=PLURN6mxdcwL-xIXzq92ZJN9yRW7Q0mjzw](https://www.youtube.com/playlist?list=PLURN6mxdcwL-xIXzq92ZJN9yRW7Q0mjzw)
- [https://www.udemy.com/course/react-egitimi/](https://www.udemy.com/course/react-egitimi/)
- [https://www.udemy.com/course/2026-react-bootcamp-sifirdan-ileri-seviyeye/](https://www.udemy.com/course/2026-react-bootcamp-sifirdan-ileri-seviyeye/)
- [https://www.udemy.com/course/sifirdan-react-kursu/](https://www.udemy.com/course/sifirdan-react-kursu/)
- [https://www.btkakademi.gov.tr/portal/course/react-ile-web-programciligi-10035](https://www.btkakademi.gov.tr/portal/course/react-ile-web-programciligi-10035)
- [https://tr.react.dev](https://tr.react.dev)
- [https://www.youtube.com/playlist?list=PLXwLcWYzZHlyZrVSJNsznWND-hBOAiFen](https://www.youtube.com/playlist?list=PLXwLcWYzZHlyZrVSJNsznWND-hBOAiFen)
- [https://www.youtube.com/playlist?list=PLPz7REBWzEmgdf15j5LKU8pkdzkXekP6T](https://www.youtube.com/playlist?list=PLPz7REBWzEmgdf15j5LKU8pkdzkXekP6T)
- [https://www.youtube.com/playlist?list=PLXuv2PShkuHwga5jBn7DUohlmOFDbmnW4](https://www.youtube.com/playlist?list=PLXuv2PShkuHwga5jBn7DUohlmOFDbmnW4)
- [https://www.udemy.com/user/sadikturan/](https://www.udemy.com/user/sadikturan/)
- [https://www.btkakademi.gov.tr/portal/course/react-ile-web-uygulama-gelistirme-61307](https://www.btkakademi.gov.tr/portal/course/react-ile-web-uygulama-gelistirme-61307)
- [https://github.com/sadikturan/btk-react-atolyesi](https://github.com/sadikturan/btk-react-atolyesi)
- [https://www.youtube.com/playlist?list=PL1TEcULbcSLEJoAjZzAk-RXQLx5Fue6d6](https://www.youtube.com/playlist?list=PL1TEcULbcSLEJoAjZzAk-RXQLx5Fue6d6)
- [https://www.skillcamp.dev/tr/paths](https://www.skillcamp.dev/tr/paths)
- [https://www.youtube.com/playlist?list=PLfAfrKyDRWrGXWpnJdyC4yXIW6v-PcFu-](https://www.youtube.com/playlist?list=PLfAfrKyDRWrGXWpnJdyC4yXIW6v-PcFu-)
- [https://www.youtube.com/playlist?list=PLIHume2cwmHeydP0GkOzSxJHT1ph1BrWj](https://www.youtube.com/playlist?list=PLIHume2cwmHeydP0GkOzSxJHT1ph1BrWj)
- [https://www.youtube.com/watch?v=i8yEqE29peg](https://www.youtube.com/watch?v=i8yEqE29peg)
- [https://www.youtube.com/watch?v=xR9s0R57owk](https://www.youtube.com/watch?v=xR9s0R57owk)
- [https://www.youtube.com/watch?v=I9GSIep-lv8](https://www.youtube.com/watch?v=I9GSIep-lv8)
- [https://www.youtube.com/watch?v=fpuHIS_bhXI](https://www.youtube.com/watch?v=fpuHIS_bhXI)
- [https://www.youtube.com/watch?v=U5AD5lKg-pE](https://www.youtube.com/watch?v=U5AD5lKg-pE)
- [https://www.youtube.com/watch?v=l8xzL62jeQk](https://www.youtube.com/watch?v=l8xzL62jeQk)
- [https://www.youtube.com/watch?v=hFHxC34-e4k](https://www.youtube.com/watch?v=hFHxC34-e4k)
- [https://github.com/sadikturan/btk-react-1](https://github.com/sadikturan/btk-react-1)
- [https://github.com/sadikturan/btk-ileri-seviye-react](https://github.com/sadikturan/btk-ileri-seviye-react)
- [https://nextjs.org/blog](https://nextjs.org/blog)
- [https://nextjs.org/docs/app/guides/upgrading/version-16](https://nextjs.org/docs/app/guides/upgrading/version-16)
- [https://nextjs.org/docs/app/guides/self-hosting](https://nextjs.org/docs/app/guides/self-hosting)
- [https://nextjs.org/learn](https://nextjs.org/learn)
- [https://www.udemy.com/course/nextjs-egitimi/](https://www.udemy.com/course/nextjs-egitimi/)
- [https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-egitimi/](https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-egitimi/)
- [https://www.youtube.com/playlist?list=PLaZoPjR0BnOG9z5aJ4zudiL3TmfaBZ2Qm](https://www.youtube.com/playlist?list=PLaZoPjR0BnOG9z5aJ4zudiL3TmfaBZ2Qm)
- [https://github.com/efegorkemumit/Nextjs15-tutorial-cms](https://github.com/efegorkemumit/Nextjs15-tutorial-cms)
- [https://www.udemy.com/course/full-stack-e-ticaret-nextjs-dotnet-redis-ubuntu/](https://www.udemy.com/course/full-stack-e-ticaret-nextjs-dotnet-redis-ubuntu/)
- [https://www.udemy.com/course/nextjs-net8-fullstack-eticaret-kursu-2025/](https://www.udemy.com/course/nextjs-net8-fullstack-eticaret-kursu-2025/)
- [https://www.udemy.com/course/bastan-sona-next-js/](https://www.udemy.com/course/bastan-sona-next-js/)
- [https://www.udemy.com/course/react-nextjs-ile-full-stack-yemek-siparis-projesi/](https://www.udemy.com/course/react-nextjs-ile-full-stack-yemek-siparis-projesi/)
- [https://www.youtube.com/playlist?list=PLdz-gps4GThxIPKevDhbUz7QmcFiAyLb9](https://www.youtube.com/playlist?list=PLdz-gps4GThxIPKevDhbUz7QmcFiAyLb9)
- [https://www.youtube.com/playlist?list=PLf3cxVeAm439RsaHrGACExl3o060pM7W2](https://www.youtube.com/playlist?list=PLf3cxVeAm439RsaHrGACExl3o060pM7W2)
- [https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-13-ile-web-app-gelistirme/](https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-13-ile-web-app-gelistirme/)
- [https://www.youtube.com/playlist?list=PLu2NgTg9_bDxdn36UoS7He5KDBRH88Edn](https://www.youtube.com/playlist?list=PLu2NgTg9_bDxdn36UoS7He5KDBRH88Edn)
- [https://www.youtube.com/@yusufizzetgenc/playlists](https://www.youtube.com/@yusufizzetgenc/playlists)
- [https://www.udemy.com/course/nextjs-hizli-baslangic/](https://www.udemy.com/course/nextjs-hizli-baslangic/)
- [https://www.youtube.com/playlist?list=PLcw25A3PHpnK1oTB344XrWY9qQpZniE8W](https://www.youtube.com/playlist?list=PLcw25A3PHpnK1oTB344XrWY9qQpZniE8W)
- [https://www.youtube.com/watch?v=kmQGACqRi6k](https://www.youtube.com/watch?v=kmQGACqRi6k)
- [https://github.com/efegorkemumit/nextjs16-huge-update](https://github.com/efegorkemumit/nextjs16-huge-update)
- [https://www.youtube.com/watch?v=SgTWxqg2kJ0](https://www.youtube.com/watch?v=SgTWxqg2kJ0)
- [https://github.com/efegorkemumit/blog-multi-lang-nextjs16](https://github.com/efegorkemumit/blog-multi-lang-nextjs16)
- [https://www.youtube.com/watch?v=Nodm7WDy0rs](https://www.youtube.com/watch?v=Nodm7WDy0rs)
- [https://www.youtube.com/playlist?list=PLaZoPjR0BnOEAzSEnT_OxJHlnzpmqUJ8c](https://www.youtube.com/playlist?list=PLaZoPjR0BnOEAzSEnT_OxJHlnzpmqUJ8c)
- [https://www.udemy.com/course/react-nextjs-ile-portfoy/](https://www.udemy.com/course/react-nextjs-ile-portfoy/)
- [https://www.youtube.com/watch?v=s8gIynLTNG8](https://www.youtube.com/watch?v=s8gIynLTNG8)
- [https://www.youtube.com/watch?v=b1AcSoNstn8](https://www.youtube.com/watch?v=b1AcSoNstn8)
- [https://coddy.tech/learn/tr/react/nextjs_essentials/what_is_a_server_action](https://coddy.tech/learn/tr/react/nextjs_essentials/what_is_a_server_action)
- [https://blog.logto.io/tr-TR/nextjs-server-actions-stateless-session](https://blog.logto.io/tr-TR/nextjs-server-actions-stateless-session)
- [https://expo.dev/changelog/sdk-58](https://expo.dev/changelog/sdk-58)
- [https://reactnative.dev/blog](https://reactnative.dev/blog)
- [https://www.youtube.com/playlist?list=PL6huaSWRtPK9brdeTetHrDvGdZDDDT4zt](https://www.youtube.com/playlist?list=PL6huaSWRtPK9brdeTetHrDvGdZDDDT4zt)
- [https://www.youtube.com/watch?v=KjckAgsI33U](https://www.youtube.com/watch?v=KjckAgsI33U)
- [https://www.youtube.com/watch?v=K7EesaMrY00](https://www.youtube.com/watch?v=K7EesaMrY00)
- [https://www.udemy.com/course/sifirdan-ilk-ise-react-native-kursu/](https://www.udemy.com/course/sifirdan-ilk-ise-react-native-kursu/)
- [https://www.youtube.com/playlist?list=PLaZoPjR0BnOEKYbXf7T6Ntz_z8Es263PE](https://www.youtube.com/playlist?list=PLaZoPjR0BnOEKYbXf7T6Ntz_z8Es263PE)
- [https://docs.expo.dev/tutorial/introduction/](https://docs.expo.dev/tutorial/introduction/)
- [https://docs.expo.dev/tutorial/eas/introduction/](https://docs.expo.dev/tutorial/eas/introduction/)
- [https://www.youtube.com/playlist?list=PLXwLcWYzZHly8jsPSoy-GOmyP8BRnVZq9](https://www.youtube.com/playlist?list=PLXwLcWYzZHly8jsPSoy-GOmyP8BRnVZq9)
- [https://github.com/zaferayan/ReactSemester](https://github.com/zaferayan/ReactSemester)
- [https://www.youtube.com/watch?v=RhQ0hNBXhP4](https://www.youtube.com/watch?v=RhQ0hNBXhP4)
- [https://www.youtube.com/watch?v=KPlQU-U5OkE](https://www.youtube.com/watch?v=KPlQU-U5OkE)
- [https://skillcamp.dev/paths/react-native-ile-mobile-app-patikasi](https://skillcamp.dev/paths/react-native-ile-mobile-app-patikasi)
- [https://github.com/efegorkemumit/native-first-project](https://github.com/efegorkemumit/native-first-project)
