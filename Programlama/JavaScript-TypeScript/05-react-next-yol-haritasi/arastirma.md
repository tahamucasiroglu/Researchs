# React · Next.js · React Native — Yol Haritası ve Anahtar Kelimeler

> Araştırma tarihi: 26 Kasım 2026 · Bu dosya index.html ile aynı içeriğin saf Markdown hâlidir.

## 1. Büyük resim: React, Next.js, React Native, Expo

> **Özet:** React bir **arayüz kütüphanesi**dir (bileşenlerden ekran kurar). Next.js, React'ın üstüne kurulmuş **full-stack çerçeve**dir: sayfa yönlendirme, sunucuda çalıştırma, API uçları, derleme ve yayın onda. React Native aynı React fikriyle **mobil (iOS/Android) yerel uygulama** yazdırır; Expo da React Native'in "Next.js'i"dir. Yani "Next backend, React frontend" doğru değil: Next.js = React + sunucu + yönlendirme + derleme.

### Kim ne yapar

| Araç | Ne | Nerede çalışır | .NET'teki en yakın karşılığı (C#/.NET'ten geliyorsan) |
|---|---|---|---|
| **React** 19.3 | UI kütüphanesi: bileşen, durum (state), JSX | Tarayıcı (ve sunucu, bir çerçeve ile) | Blazor bileşen modeli / Razor bileşenleri |
| **Vite** 8 | Geliştirme sunucusu + derleyici (bundler). Çerçeve değil | Geliştirici makinesi | `dotnet watch` + MSBuild |
| **Next.js** 16.4 | React çerçevesi: dosya tabanlı yönlendirme, Server Components, Server Actions, Route Handlers, önbellek, derleme | Node.js sunucusu + tarayıcı | ASP.NET Core (Razor Pages/MVC + minimal API bir arada) |
| **React Native** 0.88 | React bileşenleriyle *yerel* mobil arayüz (`<View>`, `<Text>`; HTML yok) | Telefon | .NET MAUI |
| **Expo** SDK 58 | React Native çerçevesi: hazır yerel modüller, Expo Router, EAS bulut derleme | Telefon + bulut derleme | MAUI şablonları + Visual Studio App Center benzeri |

> **Kural:** **Tek cümle:** React'ı öğrenmeden Next.js de React Native de öğrenilmez; ikisi de "React + kendi platformu"dur. React bilgisi üç yerde de aynen kullanılır (bileşen, props, state, hook).

### .NET → React/Next sözlüğü (C#/.NET'ten geliyorsan)

| React / Next.js | .NET karşılığı | Not |
|---|---|---|
| Component (bileşen) | Razor bileşeni (`.razor`) | Sadece bir fonksiyon; JSX döndürür |
| Props | `[Parameter]` | Salt okunur; çocuk değiştiremez |
| State (`useState`) | Bileşen alanı + `StateHasChanged()` | Değişince React kendisi yeniden çizer |
| `useEffect` | `OnAfterRenderAsync` / `IDisposable` | Dış dünyayla eşitleme |
| Context | `CascadingValue` / scoped DI | Ağaç boyunca değer geçirme |
| JSX | Razor söz dizimi | `{ }` içinde JS ifadesi |
| `app/` klasörü + `page.tsx` | Razor Pages `@page` | Klasör = URL |
| `layout.tsx` | `_Layout.cshtml` | İç içe olabilir |
| Route Handler (`route.ts`) | Minimal API `app.MapGet` | GET/POST fonksiyonu dışa aktarılır |
| Server Action (`'use server'`) | Form POST handler (`OnPostAsync`) | Formdan doğrudan sunucu fonksiyonu |
| Server Component | Sunucuda render edilen Razor view | Varsayılan; veritabanına doğrudan erişebilir |
| Client Component (`'use client'`) | Blazor WASM bileşeni | Tarayıcıda etkileşim |
| `proxy.ts` (eski adı `middleware.ts`) | Middleware (`app.Use`) | İstek öncesi yönlendirme/kontrol |
| `.env.local` + `process.env` | `appsettings.json` + User Secrets | `NEXT_PUBLIC_` önekli olan tarayıcıya gider |
| `package.json` / npm | `.csproj` / NuGet | `node_modules` ≈ paket önbelleği |
| Zod şeması | DataAnnotations / FluentValidation | Hem istemci hem sunucuda |
| Prisma / Drizzle | EF Core | Şema → tip güvenli sorgu |
| TanStack Query | `IMemoryCache` + HttpClient sarmalı | İstemci tarafı sunucu verisi önbelleği |
| Auth.js / Better Auth | ASP.NET Core Identity | Oturum, sağlayıcı, çerez |

> **Dikkat:** Next.js'in sunucusu bir **Node.js süreci**dir (IIS/Kestrel gibi). Bir kurum (ör. bir hastane) uygulamayı kendi sunucusunda çalıştıracaksa bu süreç PM2 / Docker ile ayakta tutulur, önüne Nginx konur (bkz. Bölüm 9).

**Soru:** Next.js "backend" midir, "frontend" midir?
**Cevap:** İkisi. React bileşenlerini hem sunucuda hem tarayıcıda çalıştıran full-stack çerçevedir; Route Handler ve Server Action ile sunucu kodu da yazılır.

**Soru:** Vite ile Next.js farkı?
**Cevap:** Vite yalnız geliştirme sunucusu + derleyici; sonuç tarayıcıda çalışan statik dosyalardır (SPA). Next.js yönlendirme, sunucu render, API uçları ve önbellek getiren çerçevedir.

**Soru:** Razor `[Parameter]`'ın React karşılığı nedir, çocuk bileşen onu değiştirebilir mi?
**Cevap:** Props. Değiştiremez; değişiklik isteğini üst bileşenin verdiği bir fonksiyonu (callback) çağırarak bildirir.

**Soru:** Expo ile React Native ilişkisi?
**Cevap:** Expo, React Native üzerine kurulu çerçeve/araç takımıdır (Next.js–React ilişkisi gibi); React Native ekibi de yeni uygulamalara bir çerçeve (Expo) öneriyor.

## 2. Öğrenme sırası ve gerekçesi

> **Özet:** Sıra: **① JS/TS temeli kontrolü → ② React (Vite ile, tek başına) → ③ Next.js App Router → ④ React Native + Expo**. React'ı önce, sade bir Vite projesinde, zaten bildiğin bir backend'e (C#/.NET'ten geliyorsan küçük bir **.NET minimal API**'ye) bağlanarak öğren: tek bilinmeyen React olur. Sonra Next.js'te sunucu tarafını (Server Component, Server Action, Route Handler) öğren. Mobil en son; React bilgisi oraya aynen taşınır.

### Sık sorulan soru: "Önce Next.js öğrenip backend'ini React'la mı test edeyim, yoksa .NET backend + React mi?"

| Seçenek | Değerlendirme |
|---|---|
| Önce Next.js, "backend'ini React'la test" | Önerilmez. Next.js'in ekranları zaten React bileşenidir; React bilmeden Next.js'e girince iki yeni şey aynı anda öğrenilir (bileşen/state + sunucu/istemci ayrımı, önbellek). Hata çıkınca hangisinden olduğu anlaşılmaz. |
| .NET Web API + React (Vite) | React öğrenmek için en iyi başlangıç. C#/.NET'ten geliyorsan backend tanıdık (C#, EF Core, PostgreSQL); öğrenilen tek şey React + veri çekme. CORS, JSON, token gibi kavramlar da gerçek hayattaki gibi görünür. |
| Next.js tek başına (full-stack) | Full-stack proje için hedef. Projenin yığını React + Next.js ise basit veri işlerini Route Handler / Server Action + ORM ile Next içinde çözmek beklenebilir. |
| Next.js (arayüz + ince sunucu katmanı) + .NET API | C#/.NET'ten geliyorsan güçlü seçenek. Ağır iş mantığı, WhatsApp entegrasyonu, kurumun mevcut sistemlerinin API'si .NET'te; Next.js Server Component'lerden .NET'i çağırır (BFF deseni). Gerekçesi kolay açıklanır. |

> **Kural:** **Karar (C#/.NET'ten geliyorsan):** React'ı Vite + küçük .NET API ile öğren (köprü). Next.js'e geçince aynı ekranı App Router'a taşı; önce .NET'i Server Component'ten çağır, sonra aynı şeyi Route Handler/Server Action + Prisma/Drizzle ile Next içinde yap. Böylece proje hangi biçimde istenirse istensin iki yol da elde olur.

### Adımlar ve öncelik

| # | Adım | Çıktı (kendini sına) | Öncelik |
|---|---|---|---|
| 1 | JS/TS temeli kontrolü (Bölüm 3 listesi) | `async/await`, `map/filter`, destructuring, modül `import/export` rahat okunuyor | ★ |
| 2 | React çekirdeği: bileşen, JSX, props, state, liste/`key`, olay, koşullu render, form | Vite'ta "Hasta listesi + arama kutusu" (sahte veri) | ★ |
| 3 | React veri: `useEffect` ile fetch → TanStack Query | Aynı liste .NET minimal API'den (`GET /api/patients?q=`) | ★ |
| 4 | Next.js App Router: `app/`, `page`, `layout`, Server/Client Component | Randevu listesi sayfası (Server Component'te fetch) | ★ |
| 5 | Next.js yazma: Server Action + Zod, Route Handler | "Randevu oluştur" formu; `/api/appointments` ucu | ★ |
| 6 | Kimlik doğrulama, `proxy.ts`, ortam değişkenleri | Giriş yapmayan `/panel`'e giremiyor | ◆ |
| 7 | Veritabanı (Prisma/Drizzle + PostgreSQL), UI (Tailwind + shadcn/ui) | Gerçek tablo, düzgün görünen panel | ◆ |
| 8 | Yayın: `next build`, `output: 'standalone'`, PM2/Docker, Nginx | Kendi makinede üretim kipinde çalışıyor | ◆ |
| 9 | React Native + Expo: bileşenler, Expo Router, API'ye bağlanma | "Randevularım" mobil ekranı (Expo Go'da) | ○ (proje mobil isterse ★) |

★ ilk proje için şart · ◆ önemli · ○ sonra

> **Dikkat:** Flutter'dan geliyorsan bu bilgi işe yarar: "widget ağacı + state değişince yeniden çiz" fikri React'ta da aynı. Fark: React'ta bileşen bir **fonksiyon**dur, state **hook** ile tutulur.

**Soru:** Neden React'ı Next.js'ten önce, ayrı bir Vite projesinde öğreniyoruz?
**Cevap:** Next.js'in her sayfası React bileşeni; React bilinmeden sunucu/istemci ayrımı ve önbellek de eklenince hata kaynağı ayırt edilemez. Vite'ta yalnız React vardır.

**Soru:** React öğrenirken backend olarak neden tanıdık bir teknoloji (ör. .NET)?
**Cevap:** Tanıdık olduğu için tek bilinmeyen React kalır; ayrıca CORS, JSON, token gibi gerçek entegrasyon konuları da görülür.

**Soru:** Bir projede Next.js + .NET API birlikte kullanılırsa Next.js'in görevi ne olur?
**Cevap:** Arayüz + ince sunucu katmanı (BFF): sayfaları render eder, .NET'i sunucudan çağırır, token'ı tarayıcıya göstermeden iletir, form işlemlerini Server Action ile alır.

**Soru:** React Native neden en sonda?
**Cevap:** React bilgisi aynen taşınır, yalnız HTML yerine yerel bileşenler ve mobil yönlendirme öğrenilir; React bilmeden başlamak iki işi birden öğrenmek olur.

## 3. JS/TS ön koşul anahtar kelimeleri

> **Özet:** React kodunun yarısı "modern JavaScript"tir. Aşağıdakileri okuyup anlatabiliyorsan React'a geç. C#'tan geliyorsan tuzaklar: `==` / `===`, `this`, değişmez (immutable) güncelleme alışkanlığı, `null`/`undefined` ikiliği ve TypeScript tiplerinin çalışma anında **yok olması**.

### JavaScript (sıralı)

| # | Anahtar kelime | Kısaca / C# köprüsü | |
|---|---|---|---|
| 1 | `let` / `const` (`var` yok) | `const` ≈ `readonly` referans; nesnenin içi yine değişebilir | ★ |
| 2 | Arrow function `(x) => x * 2` | C# lambda'sı; React'ta her yerde | ★ |
| 3 | Template literal `` `Merhaba ${ad}` `` | C# `$"..."` | ★ |
| 4 | Destructuring `const { ad, yas } = hasta` | C# deconstruct; props'ta sürekli: `function Kart({ hasta })` | ★ |
| 5 | Spread / rest `{ ...hasta, tel }`, `[...liste, yeni]` | C# `with` ifadesi; state güncellemenin temeli | ★ |
| 6 | Dizi metotları `map`, `filter`, `find`, `some`, `reduce` | LINQ `Select`, `Where`, `FirstOrDefault`, `Any`, `Aggregate` | ★ |
| 7 | Modüller `import` / `export` / `export default` | `using` + public; dosya başına bir varsayılan dışa aktarım | ★ |
| 8 | Promise, `async` / `await`, `try/catch` | `Task` + `await`; `Promise.all` ≈ `Task.WhenAll` | ★ |
| 9 | `fetch` + `res.json()` + `res.ok` | `HttpClient`; 404/500'de **hata fırlatmaz**, `res.ok` kontrol et | ★ |
| 10 | Optional chaining `a?.b`, nullish `a ?? b` | C# ile aynı | ★ |
| 11 | Truthy/falsy, `&&` ile koşul, ternary | JSX'te `{liste.length > 0 && ...}`; `0` ekrana basılır, dikkat | ★ |
| 12 | `===` ve `!==` | Her zaman üçlü eşittir | ★ |
| 13 | Nesne/dizi referans eşitliği | React değişikliği referansla anlar → yeni nesne üret, içini değiştirme | ★ |
| 14 | Closure (kapanım) | Fonksiyon dış değişkeni hatırlar; "eski state" hatalarının kaynağı | ◆ |
| 15 | JSON `JSON.stringify` / `parse`, `Date` | Tarihler JSON'da metin gelir; çevirmek gerekir | ◆ |
| 16 | npm, `package.json`, `npx`, `node_modules` | NuGet + `dotnet` CLI | ★ |
| 17 | `this`, class, prototype | Modern React'ta neredeyse yok; eski kodu okumak için | ○ |
| 18 | Event loop, `setTimeout`, debounce | Arama kutusunda her tuşa istek atmamak için | ◆ |

### TypeScript (sıralı)

| # | Anahtar kelime | Kısaca | |
|---|---|---|---|
| 1 | Temel tipler `string`, `number`, `boolean`, `T[]` | `int`/`decimal` yok, hepsi `number` | ★ |
| 2 | `type` ve `interface` | DTO tanımı: `type Hasta = { id: number; ad: string }` | ★ |
| 3 | Opsiyonel `tel?: string`, birleşim `'bekliyor' \| 'geldi'` | Birleşim ≈ enum yerine geçer | ★ |
| 4 | Generic `Promise<Hasta[]>`, `useState<Hasta \| null>` | C# generic ile aynı mantık | ★ |
| 5 | Props tipi `function Kart({ hasta }: { hasta: Hasta })` | Her bileşende | ★ |
| 6 | Tip çıkarımı, `as`, `unknown` vs `any` | `any` yazma; dış veriyi Zod ile doğrula | ◆ |
| 7 | Yardımcı tipler `Partial`, `Pick`, `Omit`, `Record` | Form ve güncelleme DTO'ları | ◆ |
| 8 | `tsconfig.json`, `@/` yol takma adı | `import { X } from '@/components/X'` | ◆ |

> **Dikkat:** TypeScript tipleri derlemede silinir; API'den gelen JSON'un gerçekten `Hasta` olduğunu garanti etmez. Dış veri sınırında (form, API cevabı) Zod ile doğrula — C#'taki model binding + validation'ın yerini tutar.

```ts
// LINQ'ten JS'e: bugünkü bekleyen randevuların hasta adları
const adlar = randevular
  .filter(r => r.durum === 'bekliyor' && r.tarih.startsWith(bugun))
  .map(r => r.hasta.ad);

// Değişmez güncelleme (React state için şart)
const yeni = randevular.map(r => r.id === id ? { ...r, durum: 'geldi' } : r);
```

**Soru:** `fetch` 404 döndüğünde `catch`'e düşer mi?
**Cevap:** Hayır. Yalnız ağ hatasında reddeder; HTTP hata kodunda `res.ok === false` olur, elle kontrol edip hata fırlatmak gerekir.

**Soru:** `liste.push(yeni); setListe(liste)` neden ekranı güncellemez?
**Cevap:** Aynı dizi referansı verildiği için React değişiklik görmez. `setListe([...liste, yeni])` yazılmalı.

**Soru:** LINQ `Where(...).Select(...)` JS'te nasıl yazılır?
**Cevap:** `.filter(...).map(...)`

**Soru:** TS tipi neden API cevabını doğrulamaz, ne kullanılır?
**Cevap:** Tipler çalışma anında yoktur; Zod gibi bir şema ile `parse` edilir.

## 4. React anahtar kelimeleri (sıralı)

> **Özet:** React = **UI = f(state)**. Ekranı bileşen fonksiyonları çizer; veri değişince (state/props) React o bileşeni yeniden çağırır ve yalnız farkı DOM'a yazar. Önce 1–17 (★) — bunlarla küçük bir proje yapılır. 18–30 kodu iyileştirir; 31+ sonra. Hepsi **fonksiyon bileşen + hook** dönemine göre (React 19.3, Eyl 2026).

| # | Anahtar kelime | Bir satırda | |
|---|---|---|---|
| 1 | Vite ile proje (`npm create vite@latest` → react-ts) | Saf React öğrenme ortamı; CRA değil | ★ |
| 2 | Component (fonksiyon bileşen) | Büyük harfle başlayan, JSX döndüren fonksiyon | ★ |
| 3 | JSX | JS içinde HTML benzeri; `className`, `{ifade}`, tek kök veya `<>...</>` | ★ |
| 4 | Props + `children` | Bileşene parametre; `children` ≈ Razor `ChildContent` | ★ |
| 5 | Koşullu render | `{yukleniyor ? <Spin/> : <Liste/>}`, `&&` | ★ |
| 6 | Liste render + `key` | `liste.map(h => <Satir key={h.id} .../>)`; key = kararlı kimlik (index değil) | ★ |
| 7 | Olaylar `onClick`, `onChange`, `onSubmit` | Fonksiyon **verilir**, çağrılmaz: `onClick={sil}` | ★ |
| 8 | `useState` | Bileşen hafızası; set edilince yeniden render | ★ |
| 9 | Değişmez güncelleme | Yeni dizi/nesne üret (spread, `map`, `filter`) | ★ |
| 10 | Controlled input (form) | `value` + `onChange` ile state'e bağlı input | ★ |
| 11 | State'i yukarı taşıma (lifting state up) | İki kardeş aynı veriyi kullanıyorsa ortak ebeveynde tut | ★ |
| 12 | Render nedir, saf bileşen | Render sırasında yan etki yok (fetch, DOM, global değişken değiştirme) | ★ |
| 13 | `useEffect` + bağımlılık dizisi + temizlik | Dış sistemle eşitleme (abonelik, zamanlayıcı); veri çekmede tuzaklı → Bölüm 7 | ★ |
| 14 | Veri çekme: TanStack Query `useQuery`/`useMutation` | Yükleniyor/hata/önbellek/yeniden dene hazır | ★ |
| 15 | Bileşen bölme, dosya düzeni | Bir bileşen = bir dosya; `components/` | ★ |
| 16 | Stil: Tailwind CSS sınıfları | `className="p-4 rounded"`; Next şablonunda hazır | ★ |
| 17 | React DevTools + Strict Mode | Geliştirmede efektler iki kez çalışır (bilerek) — hata değil | ★ |
| 18 | `useRef` | Render tetiklemeyen değer / DOM'a erişim (input odak) | ◆ |
| 19 | `ref` prop olarak (React 19) | `forwardRef` artık gereksiz | ◆ |
| 20 | Context: `createContext`, `use`/`useContext` | Tema, oturum kullanıcısı; React 19'da `<Ctx value>` (Provider'sız) | ◆ |
| 21 | Custom hook (`useHastaArama`) | Tekrarlayan state+efekt mantığını fonksiyona çıkar | ◆ |
| 22 | `useReducer` | Çok adımlı form/durum makinesi; Redux fikrinin yerlisi | ◆ |
| 23 | Form Actions: `<form action={fn}>` | React 19; Next Server Action ile birlikte | ◆ |
| 24 | `useActionState`, `useFormStatus` | Form sonucu/hata ve "gönderiliyor" durumu | ◆ |
| 25 | `useOptimistic` | Sunucu cevabından önce ekranı güncelle ("geldi" işaretle) | ◆ |
| 26 | `Suspense` + `use(promise)` | Yükleniyor sınırı; Next'te streaming | ◆ |
| 27 | Error Boundary | Alt ağaçtaki hatayı yakala; Next'te `error.tsx` | ◆ |
| 28 | Server / Client Component, `'use client'`, `'use server'` | Kavram React'ın; uygulaması Next.js'te → Bölüm 5 | ◆ |
| 29 | React Router (yalnız Vite SPA'da) | Next'te gerekmez; dosya tabanlı yönlendirme var | ◆ |
| 30 | React Hook Form + Zod | Büyük formlar ve doğrulama → Bölüm 9 | ◆ |
| 31 | `useMemo`, `useCallback`, `memo` | Elle önbellek; React Compiler (v1.0, Eki 2025) çoğunu gereksiz kılar | ○ |
| 32 | `useTransition`, `useDeferredValue` | Ağır güncellemeyi arka plana al (büyük liste filtreleme) | ○ |
| 33 | `useEffectEvent` (19.2) | Efektte "tepkisel olmayan" mantık | ○ |
| 34 | `<Activity>` (19.2), `<ViewTransition>` (19.3 kararlı) | Gizli ama durumunu koruyan ekran; geçiş animasyonu | ○ |
| 35 | Portal (`createPortal`), `useId` | Modal/dialog; erişilebilir id | ○ |
| 36 | Test: Vitest + Testing Library | Bileşen testi | ○ |

### En küçük örnek: hasta arama (Vite, sahte veri)

```tsx
import { useState } from 'react';

type Hasta = { id: number; ad: string; tel: string };

export default function HastaArama({ hastalar }: { hastalar: Hasta[] }) {
  const [q, setQ] = useState('');
  const sonuc = hastalar.filter(h => h.ad.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <input value={q} onChange={e => setQ(e.target.value)} placeholder="Hasta ara" />
      {sonuc.length === 0 ? <p>Kayıt yok</p> : (
        <ul>{sonuc.map(h => <li key={h.id}>{h.ad} — {h.tel}</li>)}</ul>
      )}
    </>
  );
}
```

> **Kural:** `sonuc` state değil, **türetilmiş değer**dir: her render'da hesaplanır. "Filtrelenmiş liste" için ikinci bir `useState` + `useEffect` yazmak en yaygın acemi hatasıdır.

**Soru:** `key` olarak dizi index'i neden kötü?
**Cevap:** Sıralama/silme olunca index başka satıra kayar; React yanlış satırın state'ini korur. Kayıt id'si kullanılmalı.

**Soru:** `onClick={sil(id)}` ile `onClick={() => sil(id)}` farkı?
**Cevap:** İlki render sırasında hemen çağırır; ikincisi tıklanınca çağrılacak fonksiyon verir.

**Soru:** Geliştirmede `useEffect` neden iki kez çalışıyor?
**Cevap:** Strict Mode bilerek bağla-çöz-bağla yapar; temizleme fonksiyonu eksik efektleri ortaya çıkarmak için. Üretimde bir kez çalışır.

**Soru:** React 19'da `forwardRef` gerekli mi?
**Cevap:** Hayır; fonksiyon bileşen `ref`'i normal prop olarak alır.

**Soru:** Türetilmiş değer nedir, örnek?
**Cevap:** Mevcut state/props'tan hesaplanabilen değer (filtrelenmiş liste, toplam). State'e konmaz, render'da hesaplanır.

## 5. Next.js anahtar kelimeleri (sıralı)

> **Özet:** Next.js 16.4 (Eki 2026) = **App Router**. `app/` içindeki klasörler URL'dir; `page.tsx` sayfa, `layout.tsx` çerçeve, `route.ts` API ucu. Bileşenler **varsayılan olarak sunucuda** çalışır (Server Component: veritabanı/.NET'i doğrudan çağırır, tarayıcıya JS göndermez). Tıklama/state gereken yerde dosyanın başına `'use client'`. Yazma işlemleri **Server Action** ile. Önbellek artık **isteğe bağlı**: `'use cache'` (Cache Components).

| # | Anahtar kelime | Bir satırda | |
|---|---|---|---|
| 1 | `npx create-next-app@latest` | Varsayılan: TypeScript, ESLint, Tailwind, App Router, Turbopack, `@/*`, Cache Components, `AGENTS.md` | ★ |
| 2 | `next dev` / `build` / `start` | Geliştirme / üretim derlemesi / üretim sunucusu (Node ≥ 20.9) | ★ |
| 3 | App Router, `app/` klasörü | Dosya tabanlı yönlendirme; `app/randevular/page.tsx` → `/randevular` | ★ |
| 4 | `page.tsx`, `layout.tsx` (kök layout `<html><body>`) | Sayfa ve iç içe ortak çerçeve (menü, üst bar) | ★ |
| 5 | `<Link>`, `useRouter`, `redirect()`, `notFound()` | Sayfa geçişi (önyüklemeli), programatik yönlendirme | ★ |
| 6 | Dinamik segment `[id]`, `params`, `searchParams` | `app/hastalar/[id]/page.tsx`; Next 15+'ta **Promise**: `const { id } = await params` | ★ |
| 7 | Server Component (varsayılan) | `async` bileşen; `await` ile veri çeker, sır (API anahtarı) güvende | ★ |
| 8 | Client Component, `'use client'` | `useState`, olay, tarayıcı API'si gereken yaprak bileşenler | ★ |
| 9 | Sunucu/istemci sınırı | Server → Client'a props yalnız serileştirilebilir veri; Client, Server'ı import edemez (children ile alır) | ★ |
| 10 | Server Component'te `fetch` / ORM ile veri çekme | .NET API veya veritabanı; `useEffect` yok | ★ |
| 11 | `loading.tsx`, `error.tsx`, `not-found.tsx` | Otomatik Suspense / Error Boundary / 404 | ★ |
| 12 | Server Action `'use server'` | Formdan çağrılan sunucu fonksiyonu (`OnPostAsync`); girdi Zod ile doğrulanır, yetki kontrol edilir | ★ |
| 13 | `revalidatePath` / `updateTag` / `refresh` | Yazmadan sonra ekranı tazele (16: `updateTag`, `refresh` yeni) | ★ |
| 14 | Route Handler `app/api/.../route.ts` | `export async function GET(req)` ≈ minimal API; mobil uygulama / webhook için | ★ |
| 15 | Ortam değişkenleri `.env.local`, `NEXT_PUBLIC_` | Öneksiz = yalnız sunucu; önekli = tarayıcı paketine gömülür | ★ |
| 16 | `cookies()`, `headers()` (async) | Oturum çerezi okuma; Next 16'da senkron erişim kaldırıldı | ★ |
| 17 | Kimlik doğrulama (Better Auth / Auth.js / Clerk) | Giriş, oturum; her Server Action ve sayfada yetki kontrolü | ◆ |
| 18 | `proxy.ts` (eski `middleware.ts`) | Her istekten önce: giriş yoksa `/login`'e yönlendir. Node runtime | ◆ |
| 19 | Cache Components: `'use cache'`, `cacheLife`, `cacheTag` | 16.4'ten itibaren yeni projede açık; önbellek açıkça işaretlenir | ◆ |
| 20 | Streaming + `<Suspense>`, Partial Prerendering | Statik kabuk hemen, dinamik parça akarak gelir | ◆ |
| 21 | Route groups `(panel)`, private `_lib` | URL'ye girmeyen klasör düzeni | ◆ |
| 22 | `next/image`, `next/font`, Metadata API | Optimize görsel, yazı tipi, `title`/SEO | ◆ |
| 23 | `next.config.ts`, `output: 'standalone'` | Kendi sunucuna/Docker'a koymak için tek klasör çıktı | ◆ |
| 24 | Turbopack | Varsayılan derleyici (16); webpack için `--webpack` | ◆ |
| 25 | Parallel / intercepting routes `@slot`, `(.)` | Aynı sayfada iki bağımsız bölüm, URL'li modal; 16'da `default.js` şart | ○ |
| 26 | `generateStaticParams`, `generateMetadata` | Derlemede sayfa üretme; dinamik başlık | ○ |
| 27 | `ensureStatic`, `navigation()`, `prefetch()` (16.4) | Statiklik garantisi, önyükleme ince ayarı | ○ |
| 28 | `reactCompiler: true` | Otomatik memo (16'da kararlı, varsayılan kapalı) | ○ |
| 29 | Pages Router (`pages/`, `getServerSideProps`) | Eski model; yalnız okuyup tanımak için → Bölüm 8 | ○ |

### Klasör iskeleti (randevu paneli)

```text
src/app/
  layout.tsx                 kök: <html>, menü
  page.tsx                   /            (gösterge paneli)
  (auth)/login/page.tsx      /login
  randevular/
    page.tsx                 /randevular  (Server Component: listeyi çeker)
    loading.tsx              iskelet görünüm
    actions.ts               'use server' → randevuOlustur, durumGuncelle
    [id]/page.tsx            /randevular/42
  api/webhooks/whatsapp/route.ts   POST: Meta webhook
src/components/RandevuTablosu.tsx  ('use client' — filtre, tıklama)
src/lib/api.ts               .NET API istemcisi (yalnız sunucu)
src/proxy.ts                 giriş kontrolü (src/ varsa app/ ile aynı seviyede)
```

> **Dikkat:** Server Action **herkese açık bir POST ucudur**: formu gizlesen de çağrılabilir. Her action'da oturum + yetki + Zod doğrulaması yap (Next.js resmî güvenlik rehberi bunu vurgular). Aralık 2025'te RSC protokolünde kritik açık (CVE-2025-66478) çıktı; Next.js'i güncel tut.

**Soru:** Bir bileşen hangi durumda `'use client'` ister?
**Cevap:** State, efekt, olay işleyici (onClick) veya tarayıcı API'si (localStorage, window) kullanıyorsa.

**Soru:** Server Component'te veri neden `useEffect` ile çekilmez?
**Cevap:** Server Component sunucuda bir kez çalışır, hook kullanamaz; doğrudan `async`/`await` ile çeker.

**Soru:** Next 16'da `middleware.ts` ne oldu?
**Cevap:** `proxy.ts` olarak yeniden adlandırıldı (fonksiyon adı `proxy`), Node runtime'da çalışır; `middleware.ts` kullanımdan kaldırılıyor.

**Soru:** `NEXT_PUBLIC_API_KEY` adında gizli anahtar tutmak neden hata?
**Cevap:** Önekli değişkenler tarayıcı JS paketine gömülür, herkes görür.

**Soru:** Mobil uygulama Next.js'ten veri alacaksa Server Action mı Route Handler mı?
**Cevap:** Route Handler (`route.ts`): düz HTTP/JSON ucu. Server Action React formları içindir.

## 6. React Native + Expo anahtar kelimeleri (sıralı)

> **Özet:** React Native'de bileşen, props, state, hook **aynıdır**; değişen: HTML yerine `<View>`, `<Text>`, `<Pressable>`, CSS yerine `StyleSheet`/flexbox, tarayıcı URL'si yerine **Expo Router** (dosya tabanlı, Next.js'e benzer). Yeni projeye **Expo** ile başla (React Native ekibinin önerisi). Güncel: Expo SDK 58 (15 Eki 2026) → React Native 0.88, React 19.3; yalnız New Architecture.

| # | Anahtar kelime | Bir satırda | |
|---|---|---|---|
| 1 | `npx create-expo-app@latest` | Expo Router + TypeScript şablonu | ★ |
| 2 | Expo Go / development build | Telefonda QR ile anında dene; yerel modül gerekiyorsa dev build. Eyl 2026'dan beri Expo Go'da proje çalıştırmak için giriş gerekiyor | ★ |
| 3 | Çekirdek bileşenler `View`, `Text`, `Image`, `TextInput`, `Pressable` | `div/p/img/input/button` karşılıkları; metin **her zaman** `<Text>` içinde | ★ |
| 4 | `StyleSheet.create`, flexbox (varsayılan `column`) | CSS yok; stil nesnesi. (İstersen NativeWind = Tailwind) | ★ |
| 5 | `FlatList` | Uzun listeler (randevular) için sanal liste; `keyExtractor` | ★ |
| 6 | Expo Router: `app/`, `_layout.tsx`, `[id].tsx` | Dosya = ekran; Stack / Tabs düzenleri | ★ |
| 7 | `Link`, `router.push`, `useLocalSearchParams` | Ekranlar arası geçiş ve parametre | ★ |
| 8 | API'ye bağlanma: `fetch` + TanStack Query | Web ile aynı; adres `EXPO_PUBLIC_API_URL` | ★ |
| 9 | `expo-secure-store` | Token'ı güvenli sakla (localStorage yok; AsyncStorage şifresiz) | ★ |
| 10 | Platform farkları `Platform.OS`, `SafeAreaView` | iOS/Android çentik, durum çubuğu | ◆ |
| 11 | `expo-notifications` | Push bildirim (randevu hatırlatma) | ◆ |
| 12 | Kimlik doğrulama akışı (korumalı ekranlar) | Giriş yoksa `/login`'e; Expo Router'da korumalı rota | ◆ |
| 13 | EAS Build / Submit / Update | Bulutta APK/IPA üret, mağazaya gönder, OTA güncelleme | ◆ |
| 14 | Expo Router API Routes / loaders (loader'lar SDK 58'de kararlı) | Expo içinde sunucu kodu; ayrı bir Next/.NET API zaten varsa gereksiz | ○ |
| 15 | New Architecture: Fabric, TurboModules, JSI, Bridgeless | 0.76'da varsayılan, 0.82'den beri tek mimari; bilmek yeter, kod yazdırmaz | ○ |
| 16 | Hermes (JS motoru), Reanimated (animasyon) | 0.84'ten beri Hermes V1 varsayılan | ○ |
| 17 | Yerel modül yazma (Expo Modules API, Swift/Kotlin) | Hazır modül yoksa | ○ |

```tsx
// app/(tabs)/randevular.tsx — hastanın randevuları
export default function Randevularim() {
  const { data, isPending, refetch } = useQuery({ queryKey: ['randevular'], queryFn: getRandevular });
  if (isPending) return <ActivityIndicator />;
  return (
    <FlatList data={data} keyExtractor={r => String(r.id)} onRefresh={refetch} refreshing={false}
      renderItem={({ item }) => <Text>{item.tarih} · {item.doktor}</Text>} />
  );
}
```

> **Dikkat:** Telefondan geliştirme yaparken `localhost` telefonun kendisidir. API adresi makinenin ağ IP'si (ör. `http://192.168.x.x:5000`) olmalı; Android üretimde düz `http` engellenir → HTTPS.

| Flutter (Flutter'dan geliyorsan) | React Native |
|---|---|
| Widget, `StatelessWidget`/`StatefulWidget` | Fonksiyon bileşen + `useState` |
| `Column`/`Row`, `Container` | `View` + `flexDirection` |
| `ListView.builder` | `FlatList` |
| go_router | Expo Router |
| flutter_secure_storage | expo-secure-store |

**Soru:** React Native'de `<div>` yazılabilir mi?
**Cevap:** Hayır; HTML yok. `View`, metin için `Text`.

**Soru:** Token mobilde nerede saklanır?
**Cevap:** `expo-secure-store` (iOS Keychain / Android Keystore).

**Soru:** Uzun randevu listesi için hangi bileşen, neden?
**Cevap:** `FlatList`; yalnız görünen satırları çizer (sanal liste).

**Soru:** Telefonda test ederken API adresi neden `localhost` olamaz?
**Cevap:** localhost telefonun kendisini gösterir; geliştirme makinesinin ağ IP'si kullanılmalı.

## 7. Veri çekme ve backend bağlantısı

> **Özet:** jQuery'den geliyorsan: orada "isteği at, gelince DOM'u elle değiştir" yapılır. React'ta **DOM'a dokunmazsın**: veriyi state'e koyarsın, React çizer. Nereden çekeceğin bileşenin nerede çalıştığına bağlı: **tarayıcıda** (Vite SPA / Client Component) → TanStack Query (veya mecbursan `useEffect`+`fetch`); **sunucuda** (Next Server Component) → düz `await fetch`/ORM; **yazma** → Next'te Server Action, SPA'da `useMutation`. .NET API'ye tarayıcıdan gidiliyorsa CORS gerekir, Next sunucusundan gidiliyorsa gerekmez.

### 7.1 Yol haritası tablosu

| Durum | Okuma | Yazma | CORS? |
|---|---|---|---|
| Vite SPA → .NET API | TanStack Query `useQuery` | `useMutation` + `invalidateQueries` | Evet (farklı origin) |
| Next Server Component → .NET API | `await fetch(process.env.API_URL...)` | Server Action içinde `fetch` POST | Hayır (sunucu-sunucu) |
| Next, veritabanı kendi içinde | Server Component'te Prisma/Drizzle | Server Action + `revalidatePath`/`updateTag` | Yok |
| Next Client Component (canlı arama, polling) | TanStack Query → kendi Route Handler'ın | `useMutation` veya Server Action | Aynı origin |
| Mobil (Expo) → Next veya .NET | TanStack Query → Route Handler / .NET | `useMutation` | Yerel uygulamada CORS yok |

### 7.2 jQuery Ajax → React (aynı iş)

```js
// Eski: jQuery
$.get('/api/hastalar', { q }, data => {
  $('#liste').empty();
  data.forEach(h =>
    $('#liste').append(`<li>${h.ad}</li>`));
});
```

```tsx
// React: veri → state → JSX
const [hastalar, setHastalar] = useState<Hasta[]>([]);
// ... veriyi çekip setHastalar(data)
return <ul>{hastalar.map(h =>
  <li key={h.id}>{h.ad}</li>)}</ul>;
```

### 7.3 `useEffect` + `fetch` (öğrenmek için; tuzaklarıyla)

```tsx
useEffect(() => {
  const ctrl = new AbortController();               // 1) yarış ve sızıntıya karşı iptal
  setYukleniyor(true); setHata(null);
  fetch(`${API}/api/patients?q=${encodeURIComponent(q)}`, { signal: ctrl.signal })
    .then(r => { if (!r.ok) throw new Error(r.status + ''); return r.json(); })  // 2) res.ok
    .then(setHastalar)
    .catch(e => { if (e.name !== 'AbortError') setHata(e.message); })
    .finally(() => setYukleniyor(false));
  return () => ctrl.abort();                         // 3) temizlik
}, [q]);                                             // 4) bağımlılık: q değişince yeniden
```

| Tuzak | Belirti | Çare |
|---|---|---|
| Bağımlılık dizisi eksik/yanlış | Sonsuz döngü ya da eski veri | ESLint `react-hooks` kuralını dinle |
| Yarış durumu (race) | "ah" sonucu "ahmet"in üstüne yazılır | `AbortController` / TanStack Query |
| `useEffect(async () => ...)` | Uyarı; temizlik bozulur | İçeride async fonksiyon tanımla |
| Strict Mode çift çalışma | Geliştirmede 2 istek | Normal; temizlik doğruysa sorun yok |
| Önbellek/yeniden dene yok | Her sayfa geçişinde yeniden yükleniyor | TanStack Query |
| Şelale (waterfall) | Ebeveyn bitince çocuk çeker, yavaş | Veriyi üstte/sunucuda paralel çek |

> **Kural:** react.dev'in önerisi: veri çekmeyi elle efektle yazmak yerine çerçevenin mekanizmasını (Next Server Component) ya da bir kütüphaneyi (TanStack Query) kullan. Elle yazmayı **bir kez** öğren ki neyi çözdüklerini anla.

### 7.4 TanStack Query (istemci tarafı standart)

```tsx
// main.tsx: <QueryClientProvider client={new QueryClient()}><App/></QueryClientProvider>
const { data, isPending, error } = useQuery({
  queryKey: ['hastalar', q],                  // anahtar değişince yeniden çeker, önbelleğe alır
  queryFn: () => api.get<Hasta[]>(`/api/patients?q=${q}`),
  enabled: q.length >= 2,                     // 2 harften önce istek yok
});
const qc = useQueryClient();
const geldi = useMutation({
  mutationFn: (id: number) => api.post(`/api/appointments/${id}/checkin`),
  onSuccess: () => qc.invalidateQueries({ queryKey: ['randevular'] }),   // listeyi tazele
});
```

**axios mu fetch mi?** İkisi de olur. `fetch` yerleşik ve Next.js'in önbelleğiyle entegre; axios'un artısı interceptor (her isteğe token ekleme) ve otomatik JSON/hata. Öneri: küçük bir `api.ts` sarmalayıcı (fetch + `res.ok` + token) yaz, her yerde onu kullan.

### 7.5 Next.js: Server Component'te okuma, Server Action'la yazma

```tsx
// src/lib/api.ts — YALNIZ SUNUCU (import 'server-only')
export async function apiGet<T>(path: string): Promise<T> {
  const token = (await cookies()).get('session')?.value;
  const r = await fetch(`${process.env.API_URL}${path}`, { headers: { Authorization: `Bearer ${token}` } });
  if (!r.ok) throw new Error(`API ${r.status}`);
  return r.json();
}

// src/app/randevular/page.tsx — Server Component
export default async function Page({ searchParams }: { searchParams: Promise<{ tarih?: string }> }) {
  const { tarih = bugun() } = await searchParams;
  const liste = await apiGet<Randevu[]>(`/api/appointments?date=${tarih}`);
  return <RandevuTablosu randevular={liste} />;          // tablo 'use client' olabilir
}

// src/app/randevular/actions.ts
'use server';
const Sema = z.object({ hastaId: z.coerce.number(), tarih: z.string().min(1), doktorId: z.coerce.number() });
export async function randevuOlustur(_: unknown, form: FormData) {
  await yetkiKontrol('randevu:yaz');                     // her action'da!
  const v = Sema.safeParse(Object.fromEntries(form));
  if (!v.success) return { hata: 'Eksik alan' };
  await apiPost('/api/appointments', v.data);
  revalidatePath('/randevular');
  return { tamam: true };
}
// Client form: const [durum, gonder, bekliyor] = useActionState(randevuOlustur, null);
//              <form action={gonder}>...<button disabled={bekliyor}>Kaydet</button></form>
```

### 7.6 Route Handler (dışarıya JSON ucu)

```ts
// src/app/api/patients/route.ts  →  GET /api/patients?q=ali
export async function GET(req: NextRequest) {
  const q = req.nextUrl.searchParams.get('q') ?? '';
  const sonuc = await db.query.patients.findMany({ where: ilike(patients.name, `%${q}%`), limit: 20 });
  return Response.json(sonuc);
}
```

Ne zaman: mobil uygulama, webhook (WhatsApp/Meta), başka sistemlerin çağıracağı uç. Kendi Next sayfaların için çoğunlukla gereksiz (Server Component + Server Action yeter).

### 7.7 .NET Web API'ye bağlanma + CORS

```csharp
// Program.cs — yalnız tarayıcıdan doğrudan çağrılıyorsa (Vite SPA, Next Client Component)
builder.Services.AddCors(o => o.AddPolicy("web", p => p
    .WithOrigins("http://localhost:5173", "http://localhost:3000", "https://panel.example.com")
    .AllowAnyHeader().AllowAnyMethod().AllowCredentials()));   // çerez gerekiyorsa
app.UseCors("web");   // UseAuthentication'dan önce
```

- **CORS tarayıcı kuralıdır**: Next sunucusu, Postman, mobil uygulama için gerekmez. `AllowAnyOrigin()` + `AllowCredentials()` birlikte çalışmaz.
- Geliştirmede CORS'tan kaçınmak için: Vite `server.proxy` ya da Next `rewrites` (`/api/*` → .NET).
- JSON adları: .NET varsayılan camelCase üretir → TS tipleri `hastaAdi` biçiminde.
- Swagger/OpenAPI'den TS tipi/istemci üretilebilir (ör. openapi-typescript) — elle DTO yazmayı azaltır.

### 7.8 Ortam değişkenleri ve token

| Yer | Dosya / önek | Kural |
|---|---|---|
| Vite | `.env`, `VITE_API_URL` → `import.meta.env.VITE_API_URL` | Hepsi tarayıcıya gider; sır koyma |
| Next sunucu | `.env.local`, `API_URL`, `API_SECRET` → `process.env` | Sırlar burada; `.env.local` git'e girmez |
| Next tarayıcı | `NEXT_PUBLIC_...` | Derleme anında gömülür |
| Expo | `EXPO_PUBLIC_...` | Uygulama paketine gömülür |

| Token nerede? | Artı | Eksi |
|---|---|---|
| **httpOnly + Secure + SameSite çerez** (Next oturumu) | JS okuyamaz → XSS ile çalınmaz | CSRF'e dikkat (Server Action'lar Origin kontrolü yapar) |
| `localStorage` + `Authorization: Bearer` | Basit, SPA'da yaygın | XSS ile çalınabilir; hasta verisinde önerilmez |
| BFF: tarayıcı ↔ Next (çerez), Next ↔ .NET (Bearer) | Token tarayıcıya hiç çıkmaz | Bir katman daha |
| Mobil: `expo-secure-store` + Bearer | Cihaz kasası | Yenileme (refresh) akışı gerekir |

**Soru:** Next Server Component'ten .NET API'yi çağırırken CORS ayarı gerekir mi?
**Cevap:** Hayır; istek tarayıcıdan değil Node sunucusundan gider. CORS yalnız tarayıcının uyguladığı kuraldır.

**Soru:** `useEffect` ile arama yaparken "eski sonuç yenisinin üstüne yazılıyor" — çözüm?
**Cevap:** Temizlikte `AbortController.abort()` veya TanStack Query (anahtar başına sonuç tutar).

**Soru:** Randevu eklendikten sonra liste nasıl tazelenir (TanStack Query / Next)?
**Cevap:** `queryClient.invalidateQueries({queryKey:['randevular']})` / Server Action içinde `revalidatePath('/randevular')` veya `updateTag`.

**Soru:** Server Action içinde yetki kontrolü neden şart?
**Cevap:** Action dışarıdan çağrılabilen bir POST ucudur; butonu gizlemek koruma değildir.

**Soru:** Hasta verisi gösteren bir panelde token için en güvenli web seçeneği?
**Cevap:** httpOnly/Secure/SameSite çerez + BFF (Next sunucusu .NET'e Bearer ile gider).

## 8. Sürüm farkları ve "eski eğitim" işaretleri

> **Özet:** Bugün (26 Kas 2026) güncel kararlı: **React 19.3.1**, **Next.js 16.4.6**, **React Native 0.88.1**, **Expo SDK 58**. Eğitim seçerken iki çizgi önemli: React tarafında **Hooks (16.8, 2019)** ve **React 19 (Ara 2024)**; Next.js tarafında **App Router kararlı (13.4, May 2023)**. CRA ile başlayan, `pages/` kullanan, class component yazan eğitim eskidir — okumak için tanı, öğrenmek için kullanma.

### 8.1 Doğrulanmış güncel sürümler

| Paket | Sürüm | Seri başlangıcı | Kaynak |
|---|---|---|---|
| react / react-dom | 19.3.1 (npm, 14 Eki 2026) | 19.3: 9 Eyl 2026 | react.dev/blog, npm |
| next / create-next-app | 16.4.6 (npm, 9 Kas 2026) | 16.4: 6 Eki 2026; 16.0: 21 Eki 2025 | nextjs.org/blog, npm |
| react-native | 0.88.1 (npm, 27 Eki 2026) | 0.88: blog 19 Eki 2026 | reactnative.dev/blog, npm |
| expo / expo-router | 58.0.26 / 58.0.32 (npm, 17 Kas 2026) | SDK 58: 15 Eki 2026 (RN 0.88) | expo.dev/changelog, npm |
| Node.js gereksinimi | Next 16: ≥ 20.9; Expo 58 / RN 0.88: 22.13+, 24.3+ veya ≥ 26 | Kurulu sürüm `node -v` ile kontrol edilir; Node ≥ 26 ikisini de karşılar (engines alanına göre) | |

### 8.2 React sürümleri

| Sürüm | Tarih | Ne getirdi / değişti |
|---|---|---|
| 16.8 | 6 Şub 2019 | **Hooks** (`useState`, `useEffect`…): fonksiyon bileşen dönemi başlar; class component'ler eskir |
| 17 | 20 Eki 2020 | "Özelliksiz" sürüm; yeni JSX dönüşümü (`import React` gerekmez), olaylar köke bağlanır |
| 18 | 29 Mar 2022 | `createRoot` (`ReactDOM.render` yerine), concurrent render, **otomatik batching**, `useTransition`, `useId`, sunucuda Suspense + streaming, Strict Mode çift efekt |
| 19 | 5 Ara 2024 | **Actions**, `useActionState`, `useFormStatus`, `useOptimistic`, `use()`, **ref prop olarak** (forwardRef gereksiz), `<Context>` provider olarak, Server Components/Actions kararlı, belge metadata'sı (`<title>`) bileşen içinde |
| Compiler 1.0 | 7 Eki 2025 | Otomatik memo; `useMemo/useCallback` ihtiyacını azaltır |
| 19.2 | 1 Eki 2025 | `<Activity>`, `useEffectEvent`, Performance Tracks |
| 19.3 | 9 Eyl 2026 | `<ViewTransition>` ve Fragment Refs kararlı, `browser()` (SSR dışı bırakma), Trusted Types |

Ayrıca: **Create React App** 14 Şub 2025'te yeni projeler için kullanımdan kaldırıldı (react.dev); öneri çerçeve (Next.js vb.) ya da Vite/Parcel/RSBuild. React, Şub 2026'dan beri Linux Foundation altındaki React Foundation'da.

### 8.3 Next.js sürümleri

| Sürüm | Tarih | Önemli |
|---|---|---|
| 9 – 12 | 2019–2021 | **Pages Router**: `pages/`, `getServerSideProps`, `getStaticProps`, `pages/api`, `_app.js` |
| 13 | 25 Eki 2022 | `app/` dizini (beta), layouts, Server Components, streaming, Turbopack (alfa) |
| 13.4 | 4 May 2023 | **App Router kararlı**; Server Actions deneysel |
| 14 | 26 Eki 2023 | Server Actions kararlı |
| 15 | 21 Eki 2024 | React 19 desteği; `fetch`/GET Route Handler artık **varsayılan önbelleksiz**; `params`, `cookies()` async; `next dev --turbo` kararlı |
| 16 | 21 Eki 2025 | Turbopack varsayılan; **Cache Components** (`'use cache'`, isteğe bağlı önbellek); `middleware.ts` → **`proxy.ts`**; senkron `params/cookies` kaldırıldı; `next lint` kaldırıldı; Node ≥ 20.9; `updateTag`, `refresh`; React Compiler desteği kararlı |
| 16.2 – 16.4 | Mar – Eki 2026 | `AGENTS.md` şablonda, Adapter API, Instant Navigations, 16.4'te yeni projelerde Cache Components varsayılan (17'de genel varsayılan olacağı duyuruldu), React 19.3 |

### 8.4 React Native / Expo

| Sürüm | Tarih | Önemli |
|---|---|---|
| RN 0.74 | Nis 2024 | Bridgeless (yeni mimaride) varsayılan |
| RN 0.76 | 23 Eki 2024 | **New Architecture varsayılan** (Fabric renderer, TurboModules, JSI) |
| RN 0.80 | 12 Haz 2025 | Eski mimari donduruldu; React 19.1 |
| RN 0.82 | 8 Eki 2025 | Yalnız New Architecture |
| RN 0.84 / 0.88 | Şub / Eki 2026 | Eski mimari bileşenleri silindi, Hermes V1 varsayılan / SceneDelegate, olay dağıtımı |
| Expo SDK 58 | 15 Eki 2026 | RN 0.88; Expo Router'da loader, SSR, middleware, native tabs kararlı; React Navigation çatalı büyük ölçüde kaldırıldı |

### 8.5 "Bu eğitim eski" işaretleri

| Görürsen | Bugünkü karşılığı |
|---|---|
| `class X extends React.Component`, `this.state`, `this.setState` | Fonksiyon bileşen + `useState` |
| `componentDidMount` / `componentDidUpdate` / `componentWillUnmount` | `useEffect` (+ temizlik) |
| `npx create-react-app`, `react-scripts` | Vite veya `create-next-app` |
| `ReactDOM.render(<App/>, ...)` | `createRoot(el).render(<App/>)` |
| `import React from 'react'` her dosyada zorunlu | Gerekmez (React 17+) |
| `forwardRef`, `propTypes`, `defaultProps` | `ref` prop; TypeScript; varsayılan parametre |
| `pages/`, `pages/_app.js`, `_document.js` | `app/layout.tsx` |
| `getServerSideProps`, `getStaticProps`, `getInitialProps` | Async Server Component + `'use cache'` |
| `pages/api/x.js` (`req, res`) | `app/api/x/route.ts` (`GET/POST` + `Response`) |
| `middleware.ts` | `proxy.ts` (Next 16) |
| `params.id` doğrudan (await'siz) | `(await params).id` (15+, 16'da zorunlu) |
| `export const revalidate`, `fetch(..., {cache:'force-cache'})` ile örtük önbellek anlatımı | Cache Components: `'use cache'`, `cacheLife` |
| `next lint`, `next export` | `eslint` / Biome; `output: 'export'` |
| Redux + `connect()` her şey için | TanStack Query (sunucu verisi) + Context/Zustand |
| `react-navigation` v4/v5 (`createStackNavigator` kurulumu), `react-native init` | Expo Router; `create-expo-app` |
| "Bridge", `NativeModules` anlatımı | New Architecture (TurboModules, Expo Modules) |
| NextAuth v4 `pages/api/auth/[...nextauth].js` | Better Auth veya Auth.js v5 (beta) — Bölüm 9 |

**Soru:** Bir videoda `getServerSideProps` görüyorsun; ne anlamalısın?
**Cevap:** Pages Router dönemi (Next ≤12 veya eski stil). App Router'da yerini async Server Component alır.

**Soru:** React 18'in getirdiği, eski kodda en çok görülen değişiklik?
**Cevap:** `ReactDOM.render` yerine `createRoot`; ayrıca otomatik batching ve Strict Mode'da çift efekt.

**Soru:** Next 15 ile önbellek varsayılanı nasıl değişti, 16 ne ekledi?
**Cevap:** 15'te fetch varsayılan önbelleksiz oldu; 16'da önbellek `'use cache'` ile açıkça işaretlenen Cache Components modeline geçti.

**Soru:** CRA ne zaman kullanımdan kaldırıldı, yerine ne?
**Cevap:** 14 Şubat 2025 (react.dev). Çerçeve (Next.js) veya Vite.

**Soru:** RN'de New Architecture hangi sürümde varsayılan oldu?
**Cevap:** 0.76 (23 Eki 2024); 0.82'den beri tek mimari.

## 9. Ekosistem: hangi işe hangi araç

> **Özet:** Örnek bir kurum içi panel için "varsayılan yığın": **Next.js + TypeScript + Tailwind + shadcn/ui + React Hook Form + Zod + TanStack Query (gerekirse) + Better Auth + Drizzle veya Prisma (PostgreSQL)**; yayın: `output: 'standalone'` + PM2 veya Docker + Nginx. Hepsi ücretsiz/açık kaynak ve kendi sunucuda çalışır. Sürümler npm registry, 26 Kas 2026.

| İş | Öneri (sürüm) | Alternatif | Not / .NET karşılığı |
|---|---|---|---|
| Stil | **Tailwind CSS** 4.3.5 | CSS Modules | Next şablonunda hazır; v4 (Oca 2025) yapılandırması CSS içinde |
| Bileşen seti | **shadcn/ui** (paket değil, kodu projeye kopyalar) | Mantine, MUI, Ant Design | Tablo, dialog, form hazır; kod senin → AI ile değiştirmesi kolay. Sürüm: doğrulanmadı (CLI) |
| Tablo | TanStack Table (+ shadcn Data Table) | AG Grid | Sıralama, sayfalama, filtre |
| Form | **React Hook Form** 7.92 + **Zod** 4.6 | Yalnız Server Action + `useActionState` | Zod şeması hem istemci hem sunucuda ≈ FluentValidation |
| Sunucu verisi (istemci) | **TanStack Query** 5.108 | SWR | Next'te çoğu okuma Server Component'te; canlı arama/polling için |
| İstemci durumu | Context (az) / **Zustand** 5.1 | Redux Toolkit, Jotai | Seçili hat, açık panel gibi UI durumu |
| HTTP | `fetch` sarmalayıcı | axios 1.21 | Bölüm 7.4 |
| Kimlik doğrulama | **Better Auth** 1.7.28 (kendi veritabanında) | Auth.js v5 (`next-auth@beta` 5.0.0-beta.32), Clerk (`@clerk/nextjs` 7.10, ücretli SaaS) | Auth.js 22 Eyl 2025'ten beri Better Auth ekibinde; yeni projeye Better Auth öneriliyor. Better Auth 7 Tem 2026'da Vercel'e katıldı. Clerk: kullanıcı verisi yurt dışı SaaS'ta → hasta/KVKK için dikkat |
| ORM | **Drizzle** 0.45.4 veya **Prisma** 7.10.1 | Doğrudan SQL (`postgres`/`pg`) | ≈ EF Core. Prisma npm `latest` etiketi şu an 8.0.0-rc.36 (aday sürüm!) → `prisma@7` sabitle. Drizzle SQL'e yakın, Prisma şema dosyası + migrate ile EF'e daha benzer |
| Gerçek zamanlı | SSE (Route Handler stream) / WebSocket (ayrı servis) | .NET SignalR | WhatsApp gelen mesaj için; SignalR biliyorsan .NET tarafında tutmak mantıklı |
| Arka plan işleri | .NET (Hangfire/BackgroundService) | BullMQ (Redis) | Next.js istek-cevap için; uzun işleri ona yükleme |
| Test | Vitest + Testing Library; Playwright (uçtan uca) | Jest | ≈ xUnit + Selenium |
| Lint/biçim | ESLint (flat config) veya Biome; Prettier | | `next lint` 16'da kaldırıldı |
| Mobil | Expo SDK 58 + Expo Router + TanStack Query + expo-secure-store | NativeWind (Tailwind) | Bölüm 6 |

### Yayın (kurumun kendi sunucusu; ör. bir hastane)

| Adım | Ne | .NET karşılığı |
|---|---|---|
| 1 | `next.config.ts`: `output: 'standalone'` → `.next/standalone` (yalnız gerekli node_modules ile `server.js`); `public/` ve `.next/static` elle kopyalanır | `dotnet publish` |
| 2 | `npm run build` sonra `node server.js` (PORT, HOSTNAME ortam değişkeni) | `dotnet App.dll` |
| 3a | **PM2**: `pm2 start server.js --name panel`, `pm2 save`, `pm2 startup` (çökünce/yeniden başlayınca ayağa kaldırır) | Windows Service / systemd |
| 3b | **Docker**: çok aşamalı Dockerfile (Next.js resmî örneği `with-docker`), `docker compose` ile PostgreSQL + .NET API + Next | Aynı |
| 4 | **Nginx** reverse proxy: 443 (TLS, Let's Encrypt) → `127.0.0.1:3000`; `proxy_set_header Host/X-Forwarded-*`; gzip | IIS ARR / Nginx → Kestrel |
| 5 | Ortam değişkenleri sunucuda (`.env.production` değil, servis/compose ortamı); `NEXT_PUBLIC_` olanlar **derleme** sırasında verilmeli | `appsettings.Production.json` |
| 6 | Güvenlik güncellemesi: Next.js 13 Tem 2026'da planlı güvenlik sürümü sürecine geçti (Tem, Ağu, Eyl, Kas 2026 güvenlik sürümleri yayımlandı) → düzenli `npm update next` | Windows Update / NuGet audit |

**Soru:** Hastane verisi için Clerk'e neden temkinli yaklaşılır?
**Cevap:** Kullanıcı/oturum verisi yurt dışındaki üçüncü taraf SaaS'ta tutulur; KVKK ve kurum politikası açısından kendi sunucuda çalışan Better Auth daha uygun.

**Soru:** `output: 'standalone'` ne işe yarar?
**Cevap:** Sunucuda çalıştırmak için gereken minimum dosyaları ve `server.js`'i tek klasörde toplar (Docker imajını küçültür).

**Soru:** `npm i prisma` bugün neden dikkat ister?
**Cevap:** `latest` etiketi 8.0.0-rc (aday sürüm) gösteriyor; kararlı 7.x için sürüm sabitlenmeli.

**Soru:** PM2 ne yapar?
**Cevap:** Node sürecini arka planda çalıştırır, çökünce/yeniden başlatmada ayağa kaldırır, log tutar (systemd/Windows Service benzeri).

**Soru:** Form doğrulamasını istemci ve sunucuda tek yerden nasıl yaparsın?
**Cevap:** Zod şemasını ortak dosyada tanımla; React Hook Form `zodResolver` ile istemcide, Server Action'da `safeParse` ile sunucuda kullan.

## 10. AI'ya doğru talimat verme kalıpları

> **Özet:** AI eski eğitimlerle de beslendi; sürüm ve yapı söylemezsen CRA, `pages/`, `getServerSideProps`, `middleware.ts` üretebilir. Her talimatta beş şey: **sürüm + konum + bileşen türü + kütüphane + kısıt**. Ve sonuna: "**her satırı bana açıkla**". Next.js 16.2+ projelerde `AGENTS.md` ve `node_modules/next/dist/docs/` AI'ya sürüme uygun doküman verir — AI'ya "önce AGENTS.md'yi oku" de.

> **Kural:** **Şablon:** "*[Next.js 16.4 App Router / React 19 / Expo SDK 58]* projesinde, *[src/app/... dosyası]* içinde, *[Server Component | 'use client' Client Component | Server Action | Route Handler]* olarak, *[TanStack Query / Zod / shadcn/ui / Drizzle]* kullanarak *[iş]* yaz. Kısıtlar: TypeScript strict, `any` yok, *[yetki kontrolü, hata durumu, yükleniyor durumu]*. Eski API kullanma (`pages/`, `getServerSideProps`, `middleware.ts`, class component). Sonunda her bloğu Türkçe açıkla."

| Konu | Kısa prompt kalıbı |
|---|---|
| Proje kurulumu | "`create-next-app@latest` varsayılanlarıyla (TS, Tailwind, App Router) kur, src/ dizinini seç (varsayılanda yok); shadcn/ui ekle; klasör yapısını `src/app`, `src/components`, `src/lib` olarak öner ve nedenini yaz." |
| Liste sayfası | "`src/app/randevular/page.tsx` async **Server Component**; `src/lib/api.ts`'teki `apiGet` ile .NET'ten `/api/appointments?date=` çek; `searchParams`'ı await et; tabloyu ayrı `'use client'` bileşene props ile ver; `loading.tsx` ve `error.tsx` ekle." |
| Form + kayıt | "`actions.ts`'te `'use server'` **Server Action**; girdi Zod ile `safeParse`; önce oturum ve rol kontrolü; başarıda `revalidatePath`. İstemci formu `useActionState` + shadcn Form + React Hook Form + `zodResolver`; aynı şemayı paylaş." |
| Canlı arama | "`'use client'` `HastaArama` bileşeni; TanStack Query `useQuery`, `queryKey: ['hastalar', q]`, 300 ms debounce, en az 2 harf (`enabled`); veri kaynağı `/api/patients` Route Handler." |
| API ucu | "`src/app/api/patients/route.ts` **Route Handler**, `GET`; `req.nextUrl.searchParams`; Drizzle ile `ilike` sorgu, limit 20; `Response.json`; yetkisizse 401." |
| .NET bağlantısı | "Next sunucusundan .NET API'ye `fetch` sarmalayıcı yaz (`import 'server-only'`); adres `process.env.API_URL`; token httpOnly çerezden okunup Bearer olarak eklenir; `res.ok` değilse anlamlı hata fırlat. Tarayıcı .NET'i doğrudan çağırmayacak." |
| CORS (.NET) | "ASP.NET Core (projedeki .NET sürümü) `Program.cs`'e yalnız `http://localhost:5173` ve üretim alan adına izin veren, çerezli CORS politikası ekle; middleware sırasını açıkla." |
| Kimlik doğrulama | "Better Auth'u Next.js 16 App Router'a, PostgreSQL + Drizzle adaptörü ile kur; e-posta/şifre; `proxy.ts` ile `/panel` korunsun; Server Action'larda oturum kontrolü için yardımcı fonksiyon yaz." |
| Önbellek | "Cache Components açık. Doktor listesi az değişir: `'use cache'` + `cacheLife('hours')` + `cacheTag('doktorlar')`; doktor eklenince Server Action'da `updateTag('doktorlar')`." |
| Yayın | "`output: 'standalone'` için çok aşamalı Dockerfile + `docker-compose.yml` (Next, .NET API, PostgreSQL) + Nginx reverse proxy yapılandırması yaz; ortam değişkenlerinden hangisi derleme, hangisi çalışma anında gerekir ayır." |
| Mobil | "Expo SDK 58, Expo Router, `app/(tabs)/randevular.tsx`; TanStack Query ile `EXPO_PUBLIC_API_URL`'den randevular; token `expo-secure-store`'da; `FlatList` + çekip yenile." |
| Eski kodu çevirme | "Bu class component / `getServerSideProps` kodunu React 19 fonksiyon bileşen / App Router Server Component'e çevir; farkları tablo halinde göster." |
| Öğrenme | "Bu kodu *[bildiğin dil/çerçeve, ör. C#/.NET]* bilen birine anlatır gibi satır satır açıkla; oradaki karşılıklarını ver; bana 3 soru sor." |
| Hata ayıklama | "Hata mesajı + dosya + Next sürümü şu. Önce olası nedenleri sırala, sonra en küçük düzeltmeyi öner; kodu baştan yazma." |

> **Dikkat:** AI'nın ürettiği koda bakarken kontrol listesi: `'use client'` gereksiz yere en üst bileşende mi? Server Action'da yetki kontrolü var mı? `NEXT_PUBLIC_` ile sır sızıyor mu? `params` await edilmiş mi? `middleware.ts` mı yazmış? `useEffect` içinde gereksiz veri çekme var mı?

**Soru:** Bir prompt'ta en az hangi beş bilgi olmalı?
**Cevap:** Sürüm, dosya konumu, bileşen türü (Server/Client/Action/Route Handler), kullanılacak kütüphane, kısıtlar (TS strict, yetki, hata/yükleniyor durumu).

**Soru:** AI `pages/api/hasta.js` üretti. Ne dersin?
**Cevap:** "App Router kullan: `src/app/api/hasta/route.ts` içinde `GET`/`POST` fonksiyonu ve `Response.json`."

**Soru:** Next 16.2+ projesinde AI'ya güncel bilgi vermenin yerleşik yolu?
**Cevap:** `AGENTS.md` dosyası ve paketle gelen `node_modules/next/dist/docs/`; AI'ya bunları okumasını söylemek.

## 11. Örnek proje senaryoları — mimari iskeletler

> **Özet:** Örnek senaryo: bir kurumun (ör. bir hastanenin) iç yazılımı. Olası konular: **WhatsApp çok hat paneli**, **randevu ekranı**, **hasta iletişim mobil uygulaması**, yapay zekâ destekli iç araç. Her biri için: hangi parça nerede çalışır, hangi Next.js yapı taşı kullanılır, neyi ayrı bir backend'e (ör. .NET) bırakırsın. Kod değil iskelet; "nasıl yaparım" tartışmasının başlangıcı.

### 11.1 WhatsApp çok hat yönetim paneli

| Parça | Nerede | Yapı taşı |
|---|---|---|
| Gelen mesaj (Meta WhatsApp Cloud API webhook) | Next `app/api/webhooks/whatsapp/route.ts` (GET doğrulama, POST mesaj) *veya* .NET | Route Handler; imza (`X-Hub-Signature-256`) doğrula, hızlı 200 dön, işi kuyruğa at |
| Veri modeli | PostgreSQL | `Hat`(telefon no id, ad, kalite durumu), `Konusma`(hat, hasta tel, atanan personel, durum), `Mesaj`(yön, tür, metin, durum: sent/delivered/read) |
| Gelen kutusu ekranı | `app/(panel)/mesajlar/page.tsx` + `[konusmaId]` | Server Component liste; Client Component sohbet penceresi |
| Canlı güncelleme | SSE Route Handler veya .NET SignalR | Yeni mesajda ilgili konuşmayı tazele (TanStack Query `invalidateQueries`) |
| Mesaj gönderme | Server Action → Cloud API | 24 saat penceresi dışında yalnız onaylı **şablon**; Zod; rol kontrolü |
| Ban önleme | Kurallar katmanı | Hat başına hız sınırı, opt-in kaydı, şablon kalitesi/hesap kalitesi takibi, toplu gönderimde kuyruk + gecikme |
| Yetki | Better Auth + rol | Personel yalnız atandığı hatları görür (sunucuda filtre) |
| AI katmanı (isteğe bağlı) | Server Action / .NET | Mesaj özetleme, niyet sınıflama (randevu/fiyat/şikâyet), taslak cevap — personel onayıyla gönderilir |

### 11.2 Randevu ekranı

| Parça | Yapı taşı |
|---|---|
| `/randevular?tarih=&doktor=` | Server Component; filtreler URL'de (`searchParams`) → paylaşılabilir, geri tuşu çalışır |
| Filtre çubuğu | Client Component; `useRouter().push` ile URL'yi günceller |
| Randevu oluştur | Dialog + RHF + Zod → Server Action; çakışma kontrolü **sunucuda/veritabanında** (benzersiz kısıt: doktor + saat), yarış durumuna karşı transaction |
| "Geldi" / "İptal" | Server Action + `useOptimistic` |
| Hasta arama | Route Handler + TanStack Query (debounce) |
| Veri kaynağı | Kurumun mevcut sisteminin (ör. hastane bilgi yönetim sistemi) API'si varsa .NET üzerinden (BFF); yoksa kendi tablolar (Drizzle/Prisma) |
| Hatırlatma | Arka plan iş (.NET BackgroundService/Hangfire) → WhatsApp şablon / SMS / push |

### 11.3 Hasta iletişim mobil uygulaması

```text
[Expo uygulaması] ──HTTPS+Bearer──► [Next Route Handlers /api/mobile/*] ──► [.NET API / PostgreSQL]
   Expo Router sekmeleri: Randevularım · Mesajlar · Doktorlar · Profil
   Giriş: telefon + SMS/WhatsApp kodu (OTP) → token → expo-secure-store
   Bildirim: expo-notifications (randevu hatırlatma, sonuç hazır)
   Dil: birden çok dil gerekiyorsa (ör. TR / EN / RU) → i18n baştan
```

Tek backend, iki istemci: web paneli (personel) ve mobil (hasta) aynı API'yi kullanır; iş kuralı tek yerde.

### 11.4 Proje isteği gelince ilk adımlar (sıra)

1. İsteği maddele; belirsizleri yazılı sor.
2. Veri modelini çiz (tablolar, ilişkiler).
3. `create-next-app` + shadcn/ui + Drizzle/Prisma iskeleti.
4. Bir uçtan uca dilim: liste → oluştur → listede gör.
5. Giriş/yetki, sonra hata/yükleniyor durumları.
6. README: kurulum, mimari şema, "neden böyle" kararları.
7. Docker compose ile tek komutla çalışır hâle getir.
8. Her dosyayı anlatabildiğini kontrol et (AI ile yazılmış olsa da anlamak şart).

**Soru:** WhatsApp webhook'u neden hızlı 200 dönmeli, iş nerede yapılmalı?
**Cevap:** Meta zaman aşımında tekrar gönderir; mesaj kaydedilip kuyruğa atılır, ağır iş (AI, bildirim) arka planda yapılır.

**Soru:** Randevu çakışmasını yalnız istemcide kontrol etmek neden yetmez?
**Cevap:** İki kişi aynı anda kaydedebilir (race condition); veritabanı benzersiz kısıtı/transaction ile sunucuda garanti edilmeli.

**Soru:** Randevu filtreleri neden state yerine URL'de tutulur?
**Cevap:** Server Component `searchParams` ile okuyabilir, link paylaşılabilir, geri/ileri tuşu çalışır.

**Soru:** Mobil uygulama ile web paneli backend'i nasıl paylaşır?
**Cevap:** Mobil Route Handler (veya .NET API) uçlarını Bearer token ile çağırır; web paneli aynı servis katmanını Server Component/Action üzerinden kullanır.

**Soru:** Personelin yalnız kendi hatlarını görmesi nerede sağlanır?
**Cevap:** Sunucuda: sorguda oturumdaki kullanıcının hatlarına göre filtre. İstemcide gizlemek güvenlik değildir.

## 12. Doğrulama kaynakları

> **Özet:** Sürüm ve tarihler 26 Kas 2026'da resmî bloglardan ve npm registry'den (`npm view <paket> version` / `time`) doğrulandı. Doğrulanamayanlar aşağıda ayrıca yazıldı.

- react.dev/blog — React 19 (5 Ara 2024), 19.2 (1 Eki 2025), 19.3 (9 Eyl 2026), Compiler v1.0 (7 Eki 2025), CRA kapanışı (14 Şub 2025), React Foundation (24 Şub 2026)
- nextjs.org/blog/next-16 — proxy.ts, Cache Components, Turbopack varsayılan, Node 20.9, async params/cookies, kaldırılanlar
- nextjs.org/blog/next-16-4 — Cache Components yeni projede varsayılan, React 19.3
- nextjs.org/docs/app/getting-started/installation — create-next-app varsayılanları, AGENTS.md
- reactnative.dev/blog — 0.76 New Arch varsayılan, 0.80 dondurma, 0.82 yalnız New Arch, 0.84 Hermes V1, 0.88
- expo.dev/changelog/sdk-58 — RN 0.88, Expo Router kararlı özellikler, Node 22.13+/24.3+/26+
- better-auth.com/blog/authjs-joins-better-auth (22 Eyl 2025), better-auth-joins-vercel (7 Tem 2026)
- npm registry — tüm paket sürümleri ve major sürüm tarihleri (react, next, react-native, expo, tailwindcss, zod, prisma dist-tags vb.)

> **Dikkat:** **Doğrulanmadı:** shadcn/ui CLI sürümü; React 17'nin ayrıntıları ve RN 0.74 "Bridgeless varsayılan" ifadesi blog başlığından (yazının tamamı okunmadı); Expo Go'da giriş zorunluluğu yalnız changelog başlığından (3 Eyl 2026); Next.js 17 çıkış tarihi (yalnız "Cache Components 17'de varsayılan olacak" duyurusu var).

## Kaynakça

Kaynak bölümlerde tıklanabilir bağlantı yoktur; aşağıdakiler metinde (Bölüm 8.1 ve 12) şemasız adres olarak geçen dış kaynaklardır, bağlantı metni kaynakta yazıldığı gibidir.

- [react.dev/blog](https://react.dev/blog)
- [nextjs.org/blog](https://nextjs.org/blog)
- [nextjs.org/blog/next-16](https://nextjs.org/blog/next-16)
- [nextjs.org/blog/next-16-4](https://nextjs.org/blog/next-16-4)
- [nextjs.org/docs/app/getting-started/installation](https://nextjs.org/docs/app/getting-started/installation)
- [reactnative.dev/blog](https://reactnative.dev/blog)
- [expo.dev/changelog](https://expo.dev/changelog)
- [expo.dev/changelog/sdk-58](https://expo.dev/changelog/sdk-58)
- [better-auth.com/blog/authjs-joins-better-auth](https://better-auth.com/blog/authjs-joins-better-auth)
- better-auth-joins-vercel (kaynakta yalnız bu kısa adla geçer; tam adres yazılmamıştır)
- npm registry (kaynakta adres verilmemiştir; `npm view <paket> version` / `time` ile sorgulanmıştır)
