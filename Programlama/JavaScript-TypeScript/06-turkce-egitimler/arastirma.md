# Türkçe Eğitimler — React · Next.js · React Native

> Araştırma tarihi: 26 Kasım 2026 · Bu dosya index.html ile aynı içeriğin saf Markdown hâlidir.

## Genel izleme sırası (26 Kas 2026)

> **Özet:** Ücretsiz bir yolla React temeli kurulur, ardından Next.js için ücretli tek bir Udemy kursu alınır, React Native için ücretsiz YouTube serisi ve resmî Expo eğitimi izlenir. React 19 yenilikleri, TanStack Query, Next.js 16'nın `proxy.ts` / `"use cache"` özellikleri ve kendi sunucuya kurulum hiçbir Türkçe kursta güncel değil; bunlar resmî dokümandan ve [yol haritası sayfasından](../05-react-next-yol-haritasi/) tamamlanır.

| # | Ne | Nerede | Neden / not |
|---|---|---|---|
| 1 | Arin Yazılım — React 2025 (6,5 sa) | YouTube, ücretsiz | **Kesin güncel**: videodaki package.json'da `react ^19` + Vite görünüyor. Yaklaşık %85'i konu anlatımı. Router, Context ve TS yok. |
| 2 | BTK — React JS (Sadık Turan): yalnız 6–9. bölümler | BTK Akademi, ücretsiz (e-Devlet girişi) | useEffect, custom hook, formlar, Context, useReducer. Muhtemelen güncel (2024). |
| 3 | BTK — React Js İleri Seviye: Router, RHF, test bölümleri | BTK, ücretsiz | React Router (loader/action), React Hook Form, Jest/RTL. |
| 4 | Can Boz — Next.js 16 (10 sa) | Udemy, ücretli | Muhtemelen güncel (Ağu 2026). Kursta `middleware` → 16'da `proxy.ts` oldu. NextAuth v4 eski. Hero UI bölümü atlanabilir. |
| 5 | Next.js resmî "Learn" + dokümanlar | nextjs.org (İng.) | Cache Components, `proxy.ts`, `output: "standalone"`, Docker. Türkçe kaynak yok. |
| 6 | Görkemli Yazılım — 2026 React Native Dersleri (10,8 sa) | YouTube, ücretsiz | Expo SDK 54 (ekranda doğrulandı; güncel SDK 58). Gezinme React Navigation ile. |
| 7 | Expo resmî eğitimi + EAS eğitimi | docs.expo.dev (İng.) | Expo Router, APK/AAB alma, mağaza. Türkçe kaynak yok. |

> **Dikkat:** "Kesin güncel" etiketi yalnız sürümü ekranda ya da repoda görülen eğitime verildi. Udemy'de görünen "son güncelleme" tarihi, kodun güncel olduğunu kanıtlamaz (ör. Oak Academy: sayfada 11/2026 yazıyor, kod 2019 dönemi).

Ayrıntılar ve elenen kurslar aşağıda, her teknoloji için ayrı bölümde.

## React (+ JS/TS) — Türkçe eğitimler

> **Özet:** Ücretsiz bir sıra yeterli: **1)** Arin Yazılım “React 2025” (YouTube, ~6,5 sa, React 19 + Vite ekranda görüldü) ile temel kavramlar → **2)** BTK Akademi “React JS” (Sadık Turan, 14 sa) ile useEffect, formlar, useRef, Context, useReducer, custom hook → **3)** BTK “React Js İleri Seviye” (14 sa) ile React Router (loader/action), Redux Toolkit, React Hook Form ve test. TypeScript ve React 19'a özgü API'ler (Actions, `useActionState`, `use`) için Türkçe bir kurs bulamadım. Bunları resmî dokümandan ve kısa bir TS kursundan tamamla. Görkemli Yazılım (oranı kötü), Engin Demiroğ BTK (sınıf bileşenleri, 2019 dönemi) ve 66 saatlik canlı kayıt bootcamp'i önermiyorum.

> **Kural:** Etiketler: [Kesin güncel] = React 19/Vite ekranda ya da package.json'da görüldü · [Muhtemelen güncel] = tarih ve araç uygun ama sürüm görülmedi · [Eski — kaçın] = CRA, sınıf bileşeni ya da 2023 öncesi çekim. Konu/proje oranı, müfredattaki ders adları ve süreleri toplanarak hesaplandı (yaklaşık). Udemy verileri Udemy'nin herkese açık kurs API'sinden, 26 Kas 2026'da alındı.

### Karşılaştırma

| Eğitim | Yer · ücret | Süre | Konu / proje | Güncellik kanıtı | Etiket |
|---|---|---|---|---|---|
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
|---|---|---|---|---|---|---|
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
| Test | ✘ | ✘ | ✔ Jest + RTL | ✔ Jest | ✘ | ✘ |
| React 19 (Actions, useActionState, use) | Hiçbirinde yok (Arin React 19 kuruyor ama yeni API'leri anlatmıyor) | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok | Hiçbirinde yok |

### Adaylar

#### 1. React 2025 — Arin Yazılım [Kesin güncel] · ücretsiz

[https://www.youtube.com/playlist?list=PL-Hkw4CrSVq_tK6cWeNnFx_OUs5iOV2Ft](https://www.youtube.com/playlist?list=PL-Hkw4CrSVq_tK6cWeNnFx_OUs5iOV2Ft) · 24 video, ~6,5 saat · 21.694 görüntülenme · videolar yaklaşık 1 yıl önce yüklenmiş.

- **Kanıt:** 2. videonun 9. dakikasında package.json'da `react ^19.0.0`, `react-dom ^19.0.0` ve `vite ^6.0.1` görülüyor; ekrandaki tarih Aralık 2024.
- **Neden ilk:** Her video tek bir kavramı “neden” sorusuyla anlatıyor (saf React/createElement, JSX kuralları, props, key, tek yönlü veri akışı, state ve render, state lifting, controlled form, prop drilling, useEffect, derived state, useMemo). Hepsi tek bir uygulama üzerinde ilerliyor, dolgu yok.
- **Eksik:** Router, Context, useReducer, useRef, custom hook, veri çekme, TS. Liste yarım kalmış görünüyor (son video useMemo).

#### 2. React JS — Sadık Turan (BTK Akademi) [Muhtemelen güncel] · ücretsiz

[https://www.btkakademi.gov.tr/portal/course/react-js-39531](https://www.btkakademi.gov.tr/portal/course/react-js-39531) · 14:09 saat · 6.203 katılımcı · orta seviye · sertifikalı. İzlemek için e-Devlet ile giriş gerekiyor.

- **Bölümler:** Temeller (CDN ve Babel ile kurulumsuz React), Components (JSX, listeler, koşullu render), State & Events (Shopping List), Component Composition (prop drilling, reusable component, StarRating, PropTypes), useEffect & API (async, loading, hata, cleanup, custom hook, localStorage hook), Forms (useState, useRef, FormData), Validation (useInput hook), Context API + Reducer (Pizza projesi, useFetch), Material UI.
- **Eksik:** Router ve TS yok (açıklamada Router ve “lifecycle” yazıyor ama müfredatta yok). memo/useCallback ve test de yok.
- **Dikkat:** React ve Vite sürümünü göremedim. Müfredat başlıkları güncel hook yaklaşımını gösteriyor.

#### 3. React Js İleri Seviye — Sadık Turan (BTK Akademi) [Muhtemelen güncel] · ücretsiz

[https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054](https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054) · 14:15 saat · 3.412 katılımcı.

- **Bölümler:** React Router (17 ders: layouts, nested routes, loaders, params, forms & actions, `useSubmit`, `useActionData`, errorElement), Store App (MUI), Error Handling (Axios interceptors, Toastify), ShoppingCart (Context), Redux Toolkit (thunk, createEntityAdapter), Authentication (React Hook Form, AuthGuard), Checkout, Next.js girişi (10 ders), React Testing (Jest + RTL, mock), Vercel ile yayınlama.
- **Atla:** 9. bölüm Next.js (ayrı bir Next eğitimiyle öğren), 8. bölüm Checkout (ödeme formu, isteğe bağlı).

#### 4. Sıfırdan React Kursu 2026 — BilGen Yazılım Akademi / Emin Basbayan [Muhtemelen güncel] · ücretli

[https://www.udemy.com/course/sifirdan-react-kursu-sifirdan-uzmanliga-react-egitimi/](https://www.udemy.com/course/sifirdan-react-kursu-sifirdan-uzmanliga-react-egitimi/) · 23 sa · 4,31 (454 puan) · 3.283 öğrenci · 30 Oca 2023'te oluşturuldu, son güncelleme 27 Şub 2026.

- **Artısı:** Konu kapsaması en eksiksiz olan kurs. “React için JavaScript” bölümü, fragments/portals/refs, useEffect cleanup, useReducer, Context, **React.memo / useCallback / useMemo**, custom hook (useHttp), Redux → RTK, Router (errorElement, dinamik route) ve Jest testleri var. Proje payı az (~4 sa).
- **Dikkat:** Ders kimlikleri 2023'te çekildiğini gösteriyor. İlk bölümlerdeki “React Kurulumu” büyük olasılıkla CRA ile yapılıyor (doğrulanmadı); Vite ancak 12. bölümde geliyor. Başlıkta TypeScript ve animasyon yazıyor ama müfredatta yoklar.

#### 5. Sıfırdan İleri Seviye React 2026 — Enes Bayram [Muhtemelen güncel] · Udemy ücretli, YouTube'da ücretsiz

Udemy: [https://www.udemy.com/course/sfrdan-ileriye-seviye-react-kursu-guncel-egitim-2024/](https://www.udemy.com/course/sfrdan-ileriye-seviye-react-kursu-guncel-egitim-2024/) · 25 sa · 4,63 (333) · 2.165 öğrenci · Ağu 2024'te yayınlandı.

Ücretsiz YouTube listesi (aynı dersler, 84 video, en son 13 Ağu 2024'te güncellenmiş): [https://www.youtube.com/playlist?list=PLURN6mxdcwL-xIXzq92ZJN9yRW7Q0mjzw](https://www.youtube.com/playlist?list=PLURN6mxdcwL-xIXzq92ZJN9yRW7Q0mjzw).

- **Kanıt:** 3. videonun terminalinde `VITE v5.0.12`, ekran tarihi 4.02.2024 (büyük olasılıkla React 18.2).
- **Değerlendirme:** useState 21 dk, useEffect 16 dk. Hook anlatımı sığ; useRef, useContext ve useReducer yok. Sürenin büyük bölümü projelere ve ~4 saatlik MUI bileşen turuna gidiyor. Ücretli sürümü almaya gerek yok.

#### 6. React JS: Uygulamalı React JS-Redux — Can Boz [Eski — kaçın] · ücretli

[https://www.udemy.com/course/react-egitimi/](https://www.udemy.com/course/react-egitimi/) · 32,5 sa · 4,46 (1.154) · 7.096 öğrenci · Ara 2022'de yayınlandı. Açıklamada “React 18 · Router 6” yazıyor; kurs CRA ile başlayıp Mart 2023'te Vite notu eklemiş.

- **İşe yarayan kısımlar:** TypeScript (~5 sa) + “React Typescript” bölümü (props, event, useState, useReducer, useContext, useRef tipleri), **Redux Toolkit Query**, useTransition/useDeferredValue. Geri kalanı (~7 sa MUI) dolgu.

#### 7. Önerilmeyenler

- **2026 React Bootcamp — Atakan Anıl Genç** ([https://www.udemy.com/course/2026-react-bootcamp-sifirdan-ileri-seviyeye/](https://www.udemy.com/course/2026-react-bootcamp-sifirdan-ileri-seviyeye/)): 66 saatlik canlı ders kaydı. Konu sırası BilGen kursunun neredeyse aynısı, ama her ders 40–55 dk ve aynı konu 3–4 derse yayılmış. JS + TS bölümleri olması tek artısı. 8 öğrenci, 1 puan.
- **React ile Sıfırdan İlk İşe — Görkemli Yazılım** ([https://www.udemy.com/course/sifirdan-react-kursu/](https://www.udemy.com/course/sifirdan-react-kursu/)): useState 18 dk, ayrı bir useEffect dersi yok; buna karşılık 6,5 saatlik CSS/Tailwind “Tasarım Challenge” var. Tam geliştiricinin istemediği oran.
- **REACT ile Web Programcılığı — Engin Demiroğ (BTK)** ([https://www.btkakademi.gov.tr/portal/course/react-ile-web-programciligi-10035](https://www.btkakademi.gov.tr/portal/course/react-ile-web-programciligi-10035)): Bootstrap 4, Reactstrap, yaşam döngüsü yöntemleri (sınıf bileşenleri) ve Redux Thunk. Hook'lar yalnız son bölümde. 44 bin katılımcısı olsa da içerik eski.
- Taranıp derinlemesine incelenmeyenler: Enes Kabataş “React Dersleri” (YouTube, 19 video, ~1 yıl önce; Router'a kadar temel konular), Türkiye Yazılım Akademisi (103 ders, bir Udemy kursunun tanıtımı), Prototürk “React ile Proje Geliştirmek”. Bunların sürümünü doğrulamadım.

### JavaScript / TypeScript temeli

- **Modern JS tazeleme:** BilGen kursunun “React İçin JavaScript” bölümü (~1 sa: let/const, arrow, modules, class, spread/rest, destructuring, referans ve ilkel tipler) yeterli. Arin'in 04 “Saf React” videosu da JSX'in altındaki JS'i gösteriyor. BTK “Javascript Temelleri” ([https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317](https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317), 25 sa) programlamaya sıfırdan başlayanlar için: arrow function, destructuring, promise ve async konularını içermiyor. Başka bir dilden gelen, programlama bilen biri için **uygun değil**; hiç programlama bilmiyorsan başlangıç olarak kullanılabilir.
- **TypeScript:** “TypeScript 2026 | Uygulamalı TypeScript Eğitimi” — Levent Ertunalılar ([https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/](https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/)): 8,5 sa · 4,32 (302) · 4.756 öğrenci · Eyl 2024'te yayınlandı, son güncelleme 2 Eyl 2026. [Muhtemelen güncel]. Müfredatını ayrıntılı incelemedim. React + TS için en derli toplu Türkçe anlatım Can Boz kursunun “React Typescript” bölümü (ücretli). Ücretsiz seçenek resmî [https://tr.react.dev/learn/typescript](https://tr.react.dev/learn/typescript) sayfası.

> **Dikkat:** React 19 yeniliklerini (Actions, `useActionState`, `useFormStatus`, `use`, `ref`'in prop olması) anlatan Türkçe bir video kurs bulamadım. Resmî Türkçe site [https://tr.react.dev](https://tr.react.dev) “Öğren” bölümünü Türkçe sunuyor; ancak `useActionState` gibi yeni referans sayfaları İngilizce (örnekleri react 19.0.0 kullanıyor). Bu konuları oradan oku. TanStack Query de hiçbir Türkçe kursta yok.

### Önerilen sıra

1. **Arin Yazılım “React 2025”**: tamamını izle (01 “Giriş” atlanabilir).
2. **BTK React JS**: 2.2–2.5'i (CDN/Babel, kurulumsuz React) ve 10. bölümü (Material UI) atla. 3. ve 4. bölümleri hızlı geç, çünkü Arin'de gördüklerinin tekrarı. Asıl kazanç 6–9. bölümler (useEffect & API, custom hook, formlar, useRef, validasyon, Context + useReducer).
3. **BTK React Js İleri Seviye**: Router, Error Handling, Redux Toolkit, Authentication (React Hook Form) ve Testing bölümleri. 9. bölümü (Next.js) ve isteğe göre 8. bölümü (Checkout) atla.
4. **Eksikleri tamamla:** memo/useCallback/useMemo, TypeScript ile React ve React 19 API'leri için tr.react.dev. Ücretli bir kaynak istersen yalnız TS için Levent Ertunalılar kursu, ya da BilGen kursundan “React Optimizasyon Teknikleri” bölümü (~1 sa).

## Next.js — Türkçe eğitimler

> **Özet:** Konuyu en güncel anlatan Türkçe kurs **Can Boz – Next.js 16** (Udemy, 10 saat, Ağu 2026'da güncellendi; Server Actions, caching, Route Handlers, NextAuth var). Ardından **Oğuzhan Atılgan** (Udemy, 8 saat, konu ağırlıklı) ile metadata, streaming, paralel/intercepting route ve env eksiklerini kapat. Prisma, Clerk ve VDS deploy için ücretsiz **Efe Görkem Ümit – Next.JS 15** YouTube serisinden yalnız ilgili videoları izle. **Pages Router** anlatan kurslardan (Emin Başbayan) ve Next 13/14 kurslarından kaçın. Next 16'ya özgü konular (`proxy.ts`, Cache Components, `output: "standalone"`/Docker) hiçbir Türkçe kursta yok; bunları resmî dokümandan oku.

> **Kural:** **Ölçü (26 Kas 2026):** Güncel kararlı sürüm **Next.js 16.4** (6 Eki 2026; 16.0 21 Eki 2025'te çıktı). Kaynak: [https://nextjs.org/blog](https://nextjs.org/blog). 16 ile gelen büyük değişiklikler: `middleware` artık `proxy.ts` adını aldı, Turbopack varsayılan oldu, Cache Components (`"use cache"`) geldi, `params` async oldu (bu 15'te başladı). **Kanıt düzeyleri:** [Kesin güncel] kodda/listede 16.x görüldü · [Muhtemelen güncel] App Router ve React 19 izleri var, sürüm kodda doğrulanmadı ya da 15.x · [Eski — kaçın] Pages Router ağırlıklı ya da Next 13/14.

### Karşılaştırma

| Eğitim | Süre | Konu / proje | Son güncelleme | Sürüm, router | Puan / öğrenci | Kanıt |
|---|---|---|---|---|---|---|
| **Can Boz** – Next.js 16: Sıfırdan İleri Seviye (Udemy, ücretli) | ~10 sa, 86 ders | %21 saf konu + %45 küçük CRUD/auth üzerinde konu + %34 final proje | 1 Ağu 2026 (yayın 5 Mar 2026) | Başlıkta 16 ve React 19; App Router, `useActionState`. Middleware adıyla anlatılıyor, proxy geçmiyor. | 4,4 (9 oy) / 128 | [Muhtemelen güncel] |
| **Oğuzhan Atılgan** – Next.js: Sıfırdan Profesyonel Seviye (Udemy, ücretli) | ~8 sa, 75 ders (quiz dahil) | %65 konu / %35 proje | 13 May 2025 | App Router (template, private folder, intercepting). Sürüm yazmıyor, büyük ihtimalle 14/15. | 4,0 (12) / 74 | [Muhtemelen güncel] |
| **Efe Görkem Ümit** – Next.JS 15 Komple Eğitim Serisi (YouTube, ücretsiz) | ~13 sa, 43 video | %33 konu / %67 proje (kütüphane ağırlıklı) | Videolar yaklaşık 1 yıl önce yüklenmiş; liste 8 Kas 2025'te güncellenmiş | **Repoda `next 15.1.6`, `app/` ve `middleware.ts` var** | 14 B'den ~300 izlenmeye düşüyor | [Muhtemelen güncel] (15.1 kesin) |
| **Fayik Veznedaroğlu** – Full-Stack E-Ticaret: Next.js + .NET 9 + Redis + Deploy (Udemy) | 15,5 sa | ~0 Next konusu; ~5,5 sa Next proje, ~3 sa deploy, gerisi .NET | 15 Ara 2025 | Açıklamada "Next 16 App Router"; ders adlarında layout.tsx/page.tsx var | 4,6 (14) / 61 | [Muhtemelen güncel] |
| **Yasin Dalkılıç** – Baştan Sona Next 14 (Udemy) | 32,5 sa | ~%70 konu / %28 proje; ~2,7 sa Pages Router | 4 May 2024 | Next 14; App ve Pages Router birlikte | 3,8 (25) / 202 | [Eski — kaçın] (yalnız başvuru kaynağı olarak) |
| Bora Fırlangeç – Next.js 15 Hızlı Başlangıç (Udemy) | ~1 sa | ~%45 / %55 | 8 Oca 2026 | 15, App Router | – / 1 | [Muhtemelen güncel] (çok kısa) |
| Emin Başbayan – React (Next.js) ile Full Stack Yemek Sipariş (Udemy) | 23,5 sa | ~%5 / %95 | 13 Kas 2025 (yayın 2022) | **Pages Router** (`_document`, `getServerSideProps`) | 4,25 (344) / 3.133 | [Eski — kaçın] |
| Emin Başbayan – Sıfırdan Next.js (YouTube) | ~2,5 sa, 24 video | konu | 4 yıl önce | Pages Router (getStaticProps…) | – | [Eski — kaçın] |
| Mehmet Pekcan – Sıfırdan İleri Seviye Next.js 13 (YouTube ve Udemy) | 9 sa (Udemy) | – | – | Next 13 | 4,3 (165) | [Eski — kaçın] |
| Coding with Ahmet – Next.js 101 (YouTube) | ~1 sa, 13 video | konu | 2 yıl önce | Next 13, App Router | – | [Eski — kaçın] |
| Yusuf İzzet – Next.js 16 Eğitimi (YouTube) | 5 video, ~30 dk | konu | 10 ay önce | Başlıkta 16, App Router, RSC | – | Yarım kalmış |
| BTK Akademi – React Js İleri Seviye, Bölüm 9 (Sadık Turan) | Kurs 14 sa; Next.js bölümü 10 ders | – | Sayfada tarih yok | "Layouts" dersi App Router'a işaret ediyor, sürüm yok | 3.412 katılımcı | Doğrulanmadı |

### Konu kapsamı

✓ var · ~ kısa ya da yalnız projede · ✗ yok · ? başlıktan anlaşılmıyor

| Konu | Can Boz | Oğuzhan A. | Efe G. Ü. | Yasin D. (14) |
|---|---|---|---|---|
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

#### 1. Can Boz — Next.js 16: Sıfırdan İleri Seviye Modern Web Geliştirme [Muhtemelen güncel]

[https://www.udemy.com/course/nextjs-egitimi/](https://www.udemy.com/course/nextjs-egitimi/) · Udemy, ücretli (liste fiyatı ₺499,99) · 10 sa, 86 ders · yayın 5 Mar 2026, son güncelleme 1 Ağu 2026 · 4,4 (9 oy), 128 öğrenci.

- **Bölümler:** Giriş ve temel kavramlar 61 dk (routing, nested, dinamik, catch-all, searchParams, layout, Link, paralel route, route groups) · Rendering 126 dk (öğrenci CRUD üzerinde Server Action, `useActionState`, loading, error, notFound) · Caching 15 dk · API Routes 28 dk (`route.js` ile GET, POST, PATCH, DELETE) · CSS ve Image 13 dk · Authentication 138 dk (NextAuth, middleware, MongoDB) · Final proje 202 dk.
- **Kanıt:** Başlık ve açıklamada "Next.js 16 ve React 19" yazıyor. `useActionState` React 19 API'si, yani kurs en az Next 15 ile çekilmiş. Ama ders adlarında "Middleware" ve `getServerSession` (NextAuth v4) geçiyor; 16'daki proxy adı yok. Kod sürümü **doğrulanmadı**, çünkü herkese açık bir repo bulunamadı.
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
- .NET tarafı, backend'i .NET olan bir ekipte çalışıyorsan ya da C#/.NET'ten geliyorsan ek bir artı olabilir.

#### 5. Yasin Dalkılıç — Baştan Sona Next 14 [Eski — kaçın] (yalnız başvuru kaynağı olarak)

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
- **BTK Akademi:** Ayrı bir Next.js eğitimi bulunamadı. "React Js İleri Seviye" kursunun 9. bölümü Next.js'e ayrılmış ([https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054](https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054); 10 ders: routing, layouts, navigation, fetching, SQLite, API, blog). Sayfada tarih ve sürüm yok, ders süreleri giriş yapmadan görünmüyor (**doğrulanmadı**). React kursunun parçası olarak bakılabilir.

### Önerilen sıra

> **Kural:** Aşağıdaki sıra kaynakta kural kutusu içinde verilmiştir.

1. **React temelini bitir** (React bölümüne bak).
2. **Can Boz – Next.js 16**: "Giriş ve Temel Kavramlar", "Rendering" (Server Action, `useActionState`, loading, error), "Caching", "API Routes" ve "Authentication" bölümlerini izle. *Atla:* "Hero UI" bölümü ile final projedeki React DatePicker, Masonry ve Load More dersleri (Next'e özgü değil). Middleware dersini izledikten sonra 16'daki `proxy.ts` adını dokümandan oku.
3. **Oğuzhan Atılgan**: Can Boz'un eksiklerini kapatmak için yalnız şu bölümleri izle: "Metadata", "Error Handling", "Paralel Rotalar" (intercepting), "Route Handlers" (cookies, headers, caching), "Önemli Yapılar" (streaming, Suspense, env). *Atla:* kurulum, routing temeli ve navigation (tekrar olur), "Yapay zeka ile blog" projesi.
4. **Efe Görkem Ümit (ücretsiz)**: yalnız "ORM seçimi", "Prisma + MongoDB" (3–4 video), "NextAuth ile güvenli login", "Clerk", "SEO/Metadata" ve **"VDS sunucusuna deploy"** videoları. *Atla:* Swiper, animasyon, marquee, reCAPTCHA ve Redux örnekleri.
5. **Resmî doküman (İngilizce)**: Next 16'ya geçiş, `proxy.ts`, `"use cache"`, self-hosting, `output: "standalone"` ve Docker konularını buradan tamamla. Hiçbir Türkçe kurs bunları anlatmıyor.
6. *İsteğe bağlı:* Ubuntu/Nginx ile kendi sunucuya deploy görmek istersen Fayik Veznedaroğlu'nun Next 16 kursundaki yalnız deploy bölümleri.

Yöntem: Udemy herkese açık kurs ve müfredat API'si (son güncelleme, ders adları ve süreleri), YouTube oynatma listesi sayfaları (başlıklar, yükleme zamanı), GitHub API ve package.json; hepsi 26 Kas 2026'da okundu. Konu/proje oranı bölüm sürelerinden hesaplandı. Satın alma ve giriş yapılmadı.

## React Native + Expo — Türkçe eğitimler

> **Özet:** Güncel kararlı sürümler **Expo SDK 58** (15 Eki 2026) ve **React Native 0.88** (19 Eki 2026). **Bu sürümü kullanan Türkçe eğitim yok.** En yeni ve kanıtı olan seçenek Görkemli Yazılım'ın Ocak 2026 serisi: ekranda `expo ~54.0.7`, `react-native 0.81.4`, React 19.1 görünüyor, proje `npx create-expo-app@latest` ile açılıyor. Serinin ilk 54 dersi YouTube'da ücretsiz, tamamı Udemy'de ücretli. Hiçbir Türkçe eğitim **Expo Router** kullanmıyor; hepsi React Navigation'ı elle kuruyor. Yol önerisi: önce Görkemli Yazılım'ın ücretsiz YouTube serisi, ardından resmî **docs.expo.dev** eğitimi (Expo Router) ve EAS eğitimi (İngilizce).

### Güncel sürümler (doğrulandı, 26 Kas 2026)

| Ne | Sürüm | Kaynak |
|---|---|---|
| Expo SDK | 58 (15 Eki 2026), içinde RN 0.88 | [https://expo.dev/changelog/sdk-58](https://expo.dev/changelog/sdk-58) |
| React Native | 0.88 (19 Eki 2026), React 19.3 | [https://reactnative.dev/blog](https://reactnative.dev/blog) |
| Proje açma | `npx create-expo-app@latest`. Global `expo-cli` artık kullanılmıyor. | docs.expo.dev |

> **Dikkat:** SDK 54 ile 58 arasında 4 sürüm fark var. Temel bileşenler, hook'lar ve React Navigation aynı kalıyor. Paket sürümlerini ve yeni şablonun Expo Router ile gelen klasör yapısını resmî dokümandan takip et.

### Karşılaştırma

| Eğitim | Platform / ücret | Süre · konu/proje | Son güncelleme | Sürüm kanıtı | Etiket |
|---|---|---|---|---|---|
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
| BTK Akademi | — | **React Native kursu yok.** "React Native" ve "mobil" aramalarında yalnız React JS, Jetpack Compose ve Huawei kursları çıktı. (Bu açıklama kaynakta Süre, Son güncelleme, Sürüm kanıtı ve Etiket sütunlarını kaplayan tek hücredir.) | | | |

### Müfredat kapsamı (yalnız önerilenler)

| Konu | Görkemli YT (ücretsiz) | Görkemli Udemy | Efe Görkem Ümit | docs.expo.dev (EN) |
|---|---|---|---|---|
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
> [https://www.youtube.com/playlist?list=PL6huaSWRtPK9brdeTetHrDvGdZDDDT4zt](https://www.youtube.com/playlist?list=PL6huaSWRtPK9brdeTetHrDvGdZDDDT4zt)
> 54 ders. 1–11: Expo/CLI farkı, kurulum, Android ve iOS cihaz, emülatör. 12–24: core components. 25–32: Mini Profile projesi. 33–38: Stack ve BottomTabs (`useRoute`). 39 ve sonrası: Film projesi (API, arama, FlatList kartları). Sürüm kanıtı 11. derste ([https://www.youtube.com/watch?v=KjckAgsI33U](https://www.youtube.com/watch?v=KjckAgsI33U), yaklaşık 8:48): `expo ~54.0.7` ve `react-native 0.81.4`. Proje 5. derste ([https://www.youtube.com/watch?v=K7EesaMrY00](https://www.youtube.com/watch?v=K7EesaMrY00), 20 Oca 2026) `npx create-expo-app@latest` ile açılıyor. Eksikleri: Expo Router, bildirim, kamera, EAS.

> **Kural:** **2. React Native ile Sıfırdan İlk İşe | Expo + CLI + TS (Udemy, ücretli)**
> [https://www.udemy.com/course/sifirdan-ilk-ise-react-native-kursu/](https://www.udemy.com/course/sifirdan-ilk-ise-react-native-kursu/)
> YouTube serisinin tamamı. Ek olarak Redux Toolkit, Reanimated, E-Commerce projesi (form ve Yup, Firebase auth ve Firestore, i18next), APK/AAB ile Android ve iOS yayın, RN CLI, Google Login ve bildirim. Yorumlarda "React bilmeden zorlanılır" deniyor, bu yüzden React temelinden sonra uygun. Eksikleri: Expo Router, SecureStore, kamera, NativeWind. Deployment EAS ile mi yapılıyor, doğrulanmadı.

> **Kural:** **3. Efe Görkem Ümit, React Native Baştan Sona (YouTube, ücretsiz)**
> [https://www.youtube.com/playlist?list=PLaZoPjR0BnOEKYbXf7T6Ntz_z8Es263PE](https://www.youtube.com/playlist?list=PLaZoPjR0BnOEKYbXf7T6Ntz_z8Es263PE)
> Kısa ve konu ağırlıklı. Görkemli'de olmayan iki konuda tamamlayıcı: **NativeWind** (Part 17) ve **EAS build** (Part 28–29). Ayrıca Redux sepeti ve AsyncStorage var. SDK numarası doğrulanmadı (Haziran 2025).

> **Kural:** **Resmî alternatif (İngilizce, en güncel)**
> Expo eğitimi: [https://docs.expo.dev/tutorial/introduction/](https://docs.expo.dev/tutorial/introduction/). Expo Router (native tabs), image picker, modal, gesture, splash ve ikon konularını işliyor.
> EAS eğitimi: [https://docs.expo.dev/tutorial/eas/introduction/](https://docs.expo.dev/tutorial/eas/introduction/). Development build, Android ve iOS production build ve sürüm yönetimi.

### Öneri: React temelinden sonra

1. Görkemli Yazılım'ın ücretsiz YouTube serisi (1–38. dersler, istersen film projesi de).
2. Resmî docs.expo.dev eğitimi. Burada **Expo Router**'a geç; yeni projeler bu yapıyla başlıyor.
3. Bildirim, güvenli veri saklama ve kamera gerektiren bir kurum içi uygulama (örnek senaryo: bir kurumun, ör. bir hastanenin, mobil uygulaması) için gerekenler: EAS eğitimi, sonra `expo-notifications`, `expo-secure-store` ve `expo-camera` rehberleri (docs.expo.dev). Türkçe kaynaklarda bu konular eksik.
4. İsteğe bağlı: daha çok proje pratiği ve Redux/Firebase için Görkemli'nin Udemy kursu. Stil için Efe Görkem Ümit'in NativeWind dersi.

> **Dikkat:** Udemy'deki "Son güncelleme" tarihi tek başına kanıt sayılmaz. Oak Academy'de "11/2026" yazıyor ama müfredatta `withNavigation` ve global `expo-cli` var.

## Kaynakça

Parçalarda geçen tüm dış bağlantılar (bağlantı metni kaynakta URL'nin kendisidir; yanındaki ad, bağlantının geçtiği eğitimi gösterir).

### React (+ JS/TS)

- [https://www.youtube.com/playlist?list=PL-Hkw4CrSVq_tK6cWeNnFx_OUs5iOV2Ft](https://www.youtube.com/playlist?list=PL-Hkw4CrSVq_tK6cWeNnFx_OUs5iOV2Ft) — React 2025, Arin Yazılım (YouTube)
- [https://www.btkakademi.gov.tr/portal/course/react-js-39531](https://www.btkakademi.gov.tr/portal/course/react-js-39531) — React JS, Sadık Turan (BTK Akademi)
- [https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054](https://www.btkakademi.gov.tr/portal/course/react-js-ileri-seviye-44054) — React Js İleri Seviye, Sadık Turan (BTK Akademi)
- [https://www.udemy.com/course/sifirdan-react-kursu-sifirdan-uzmanliga-react-egitimi/](https://www.udemy.com/course/sifirdan-react-kursu-sifirdan-uzmanliga-react-egitimi/) — Sıfırdan React Kursu 2026, BilGen Yazılım Akademi / Emin Basbayan (Udemy)
- [https://www.udemy.com/course/sfrdan-ileriye-seviye-react-kursu-guncel-egitim-2024/](https://www.udemy.com/course/sfrdan-ileriye-seviye-react-kursu-guncel-egitim-2024/) — Sıfırdan İleri Seviye React 2026, Enes Bayram (Udemy)
- [https://www.youtube.com/playlist?list=PLURN6mxdcwL-xIXzq92ZJN9yRW7Q0mjzw](https://www.youtube.com/playlist?list=PLURN6mxdcwL-xIXzq92ZJN9yRW7Q0mjzw) — Enes Bayram, ücretsiz YouTube listesi
- [https://www.udemy.com/course/react-egitimi/](https://www.udemy.com/course/react-egitimi/) — React JS: Uygulamalı React JS-Redux, Can Boz (Udemy)
- [https://www.udemy.com/course/2026-react-bootcamp-sifirdan-ileri-seviyeye/](https://www.udemy.com/course/2026-react-bootcamp-sifirdan-ileri-seviyeye/) — 2026 React Bootcamp, Atakan Anıl Genç (Udemy)
- [https://www.udemy.com/course/sifirdan-react-kursu/](https://www.udemy.com/course/sifirdan-react-kursu/) — React ile Sıfırdan İlk İşe, Görkemli Yazılım (Udemy)
- [https://www.btkakademi.gov.tr/portal/course/react-ile-web-programciligi-10035](https://www.btkakademi.gov.tr/portal/course/react-ile-web-programciligi-10035) — REACT ile Web Programcılığı, Engin Demiroğ (BTK)
- [https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317](https://www.btkakademi.gov.tr/portal/course/javascript-temelleri-25317) — Javascript Temelleri (BTK)
- [https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/](https://www.udemy.com/course/typescript-uygulamali-typescript-egitimi/) — TypeScript 2026 | Uygulamalı TypeScript Eğitimi, Levent Ertunalılar (Udemy)
- [https://tr.react.dev/learn/typescript](https://tr.react.dev/learn/typescript) — resmî React sitesi, TypeScript sayfası
- [https://tr.react.dev](https://tr.react.dev) — resmî Türkçe React sitesi

### Next.js

- [https://nextjs.org/blog](https://nextjs.org/blog) — Next.js sürüm kaynağı
- [https://nextjs.org/docs/app/guides/upgrading/version-16](https://nextjs.org/docs/app/guides/upgrading/version-16) — resmî doküman, 16'ya geçiş
- [https://nextjs.org/docs/app/guides/self-hosting](https://nextjs.org/docs/app/guides/self-hosting) — resmî doküman, self-hosting
- [https://nextjs.org/learn](https://nextjs.org/learn) — Next.js resmî "Learn"
- [https://www.udemy.com/course/nextjs-egitimi/](https://www.udemy.com/course/nextjs-egitimi/) — Can Boz, Next.js 16: Sıfırdan İleri Seviye Modern Web Geliştirme (Udemy)
- [https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-egitimi/](https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-egitimi/) — Oğuzhan Atılgan, Next.js: Sıfırdan Profesyonel Seviye Web Geliştirme (Udemy)
- [https://www.youtube.com/playlist?list=PLaZoPjR0BnOG9z5aJ4zudiL3TmfaBZ2Qm](https://www.youtube.com/playlist?list=PLaZoPjR0BnOG9z5aJ4zudiL3TmfaBZ2Qm) — Efe Görkem Ümit, Next.JS 15 Komple Eğitim Serisi (YouTube)
- [https://github.com/efegorkemumit/Nextjs15-tutorial-cms](https://github.com/efegorkemumit/Nextjs15-tutorial-cms) — Efe Görkem Ümit, ders reposu (GitHub)
- [https://www.udemy.com/course/full-stack-e-ticaret-nextjs-dotnet-redis-ubuntu/](https://www.udemy.com/course/full-stack-e-ticaret-nextjs-dotnet-redis-ubuntu/) — Fayik Veznedaroğlu, Full-Stack E-Ticaret: Next.js + .NET 9 + Redis + Deploy (Udemy)
- [https://www.udemy.com/course/nextjs-net8-fullstack-eticaret-kursu-2025/](https://www.udemy.com/course/nextjs-net8-fullstack-eticaret-kursu-2025/) — Fayik Veznedaroğlu, Windows Server/IIS sürümü (Udemy)
- [https://www.udemy.com/course/bastan-sona-next-js/](https://www.udemy.com/course/bastan-sona-next-js/) — Yasin Dalkılıç, Baştan Sona Next 14 (Udemy)
- [https://www.udemy.com/course/react-nextjs-ile-full-stack-yemek-siparis-projesi/](https://www.udemy.com/course/react-nextjs-ile-full-stack-yemek-siparis-projesi/) — Emin Başbayan / BilGen, Yemek Sipariş (Udemy)
- [https://www.youtube.com/playlist?list=PLdz-gps4GThxIPKevDhbUz7QmcFiAyLb9](https://www.youtube.com/playlist?list=PLdz-gps4GThxIPKevDhbUz7QmcFiAyLb9) — Emin Başbayan, Sıfırdan Next.js (YouTube)
- [https://www.youtube.com/playlist?list=PLf3cxVeAm439RsaHrGACExl3o060pM7W2](https://www.youtube.com/playlist?list=PLf3cxVeAm439RsaHrGACExl3o060pM7W2) — Mehmet Pekcan, Next.js 13 (YouTube)
- [https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-13-ile-web-app-gelistirme/](https://www.udemy.com/course/sifirdan-ileri-seviye-nextjs-13-ile-web-app-gelistirme/) — Mehmet Pekcan, Next.js 13 (Udemy)
- [https://www.youtube.com/playlist?list=PLu2NgTg9_bDxdn36UoS7He5KDBRH88Edn](https://www.youtube.com/playlist?list=PLu2NgTg9_bDxdn36UoS7He5KDBRH88Edn) — Coding with Ahmet, Next.js 101 (YouTube)
- [https://www.youtube.com/@yusufizzetgenc/playlists](https://www.youtube.com/@yusufizzetgenc/playlists) — Yusuf İzzet, Next.js 16 Eğitimi (YouTube)
- [https://www.udemy.com/course/nextjs-hizli-baslangic/](https://www.udemy.com/course/nextjs-hizli-baslangic/) — Bora Fırlangeç, Next.js 15 Hızlı Başlangıç (Udemy)

### React Native + Expo

- [https://expo.dev/changelog/sdk-58](https://expo.dev/changelog/sdk-58) — Expo SDK 58 sürüm kaynağı
- [https://reactnative.dev/blog](https://reactnative.dev/blog) — React Native sürüm kaynağı
- [https://www.youtube.com/playlist?list=PL6huaSWRtPK9brdeTetHrDvGdZDDDT4zt](https://www.youtube.com/playlist?list=PL6huaSWRtPK9brdeTetHrDvGdZDDDT4zt) — Görkemli Yazılım, 2026 React Native Dersleri (YouTube)
- [https://www.youtube.com/watch?v=KjckAgsI33U](https://www.youtube.com/watch?v=KjckAgsI33U) — Görkemli Yazılım, 11. ders (sürüm kanıtı)
- [https://www.youtube.com/watch?v=K7EesaMrY00](https://www.youtube.com/watch?v=K7EesaMrY00) — Görkemli Yazılım, 5. ders (proje açma)
- [https://www.udemy.com/course/sifirdan-ilk-ise-react-native-kursu/](https://www.udemy.com/course/sifirdan-ilk-ise-react-native-kursu/) — React Native ile Sıfırdan İlk İşe | Expo + CLI + TS, Görkemli Yazılım (Udemy)
- [https://www.youtube.com/playlist?list=PLaZoPjR0BnOEKYbXf7T6Ntz_z8Es263PE](https://www.youtube.com/playlist?list=PLaZoPjR0BnOEKYbXf7T6Ntz_z8Es263PE) — Efe Görkem Ümit, React Native Baştan Sona (YouTube)
- [https://docs.expo.dev/tutorial/introduction/](https://docs.expo.dev/tutorial/introduction/) — Expo resmî eğitimi
- [https://docs.expo.dev/tutorial/eas/introduction/](https://docs.expo.dev/tutorial/eas/introduction/) — EAS resmî eğitimi
