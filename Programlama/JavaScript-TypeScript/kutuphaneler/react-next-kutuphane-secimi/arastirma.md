# React · Next.js · React Native — Kütüphaneler ve Repolar

> Araştırma tarihi: 26 Kasım 2026 · Bu dosya index.html ile aynı içeriğin saf Markdown hâlidir.

## 1. Önerilen hazır yığın (yeni projeye buradan başla)

> **Özet:** Web: **Next.js 16 + shadcn/ui (Radix + Tailwind 4) + React Hook Form/Zod + TanStack Query/Table + Zustand + Recharts + react-big-calendar + date-fns + Better Auth + Prisma 7 + next-intl + Vercel AI SDK**. Mobil: **Expo SDK 58 (Expo Router) + NativeWind + aynı TanStack Query/Zod/Zustand**. Hepsi MIT/Apache, hepsi son 3 ayda sürüm çıkardı, hepsi React 19 peer aralığında. WhatsApp için yalnız **resmî Cloud API**; Baileys / whatsapp-web.js **yasak**.

Veriler 26 Kas 2026'da toplandı: yıldız / lisans / son push = GitHub REST API (`api.github.com`, search + repos), sürüm / tarih / peer = `npm view`. "Son push" depoya herhangi bir dala yapılan son gönderimdir (≈ son commit). Örnekler tek bir örnek senaryo üzerinden verilir: bir kurumun (ör. bir hastanenin) iç yazılımı.

### 1.1 Tek tablo — web (Next.js)

| İş | Paket (sürüm, 26 Kas) | Lisans | Neden |
|---|---|---|---|
| Çerçeve | next 16.4.6 · react 19.3.1 | MIT | Rehberin temel aldığı çerçeve |
| UI | shadcn CLI 4.23.1 → radix-ui 1.8.1, lucide-react 1.81.0, sonner 2.0.8 | MIT / ISC | Kod projeye kopyalanır, kilit yok; erişilebilir (Radix) |
| Stil | tailwindcss 4.3.5 | MIT | create-next-app varsayılanı |
| Form | react-hook-form 7.92.0 · zod 4.6.7 · @hookform/resolvers 7.0.9 | MIT | Aynı Zod şeması istemci + Server Action'da |
| Veri (istemci) | @tanstack/react-query 5.108.4 | MIT | Önbellek, yeniden deneme, hasta arama |
| URL durumu | nuqs 2.10.3 | MIT | Arama filtreleri URL'de (paylaşılabilir) |
| Durum | zustand 5.1.0 | MIT | Küçük, sağlayıcı (Provider) gerektirmez |
| Tablo | @tanstack/react-table 9.3.1 | MIT | shadcn "data table" bununla kurulur |
| Grafik | recharts 3.11.1 (shadcn chart) | MIT | Dashboard kartları |
| Takvim | react-big-calendar 1.20.0 | MIT | Doktor sütunları (resources) ücretsiz |
| Tarih | date-fns 4.4.0 · @date-fns/tz 1.5.0 | MIT | `tr` yereli, Europe/Istanbul |
| Kimlik | better-auth 1.7.28 | MIT | Self-host, veri kendi DB'de (KVKK) |
| ORM | prisma / @prisma/client 7.10.1 (SABİTLE) · @prisma/adapter-pg | Apache-2.0 | PostgreSQL + SQL Server; Oracle YOK → `oracledb` |
| i18n | next-intl 4.16.2 | MIT | TR/EN/RU/DE, App Router uyumlu |
| AI | ai 7.0.183 · @ai-sdk/react · @ai-sdk/anthropic / @ai-sdk/openai | Apache-2.0 | Sağlayıcı değiştirmek tek satır |
| Test | vitest 5.1.2 · @testing-library/react 16.3.3 · @playwright/test 1.65.1 | MIT / Apache | Birim + bileşen + uçtan uca |

```
npx create-next-app@latest ornek-panel
cd ornek-panel
npx shadcn@latest init
npx shadcn@latest add button input form table dialog calendar chart sonner
npm i react-hook-form zod @hookform/resolvers @tanstack/react-query @tanstack/react-table zustand nuqs recharts react-big-calendar date-fns @date-fns/tz better-auth next-intl ai @ai-sdk/react @ai-sdk/anthropic
npm i prisma@7.10.1 @prisma/client@7.10.1 @prisma/adapter-pg@7.10.1 pg
npm i -D vitest @testing-library/react @testing-library/dom jsdom @playwright/test
```

> **Dikkat:** `npm i prisma` sürümsüz yazılırsa **8.0.0-rc.36** (aday sürüm) gelir; npm'de `latest` etiketi şu an RC'ye bakıyor. Mutlaka `@7.10.1` yaz.

### 1.2 Tek tablo — mobil (Expo)

| İş | Paket | Not |
|---|---|---|
| Çerçeve + yönlendirme | expo 58 · expo-router 58.0.33 · react-native 0.88 | create-expo-app şablonunda gelir |
| Stil | nativewind 4.2.7 (+ tailwindcss 3.x) | v5 yalnız RC (Tailwind 4 ister); kararlı v4 kullan |
| Animasyon | react-native-reanimated 4.8.0 | peer: RN 0.87–0.89 |
| Bildirim / güvenli depo / dil | expo-notifications · expo-secure-store · expo-localization | `npx expo install` ile (SDK'ya uygun sürüm) |
| Ortak | @tanstack/react-query · zod · react-hook-form · zustand · date-fns · i18next + react-i18next | Web'le aynı bilgi |
| Test | jest-expo 58.0.16 · @testing-library/react-native 14.1.0 | Expo'da Jest varsayılan |

```
npx create-expo-app@latest ornek-mobil
cd ornek-mobil
npx expo install expo-notifications expo-secure-store expo-localization
npm i @tanstack/react-query zod react-hook-form zustand date-fns i18next react-i18next nativewind
npm i -D tailwindcss@3 jest-expo @testing-library/react-native
```

### 1.3 En önemli uyarılar

- **WhatsApp:** Baileys ve whatsapp-web.js resmî değil; kendi README'leri "engellenmeyeceğiniz garanti değil / WhatsApp bot ve resmî olmayan istemcilere izin vermez" diyor. Kurumun hattı (ör. bir hastanenin randevu hattı) banlanırsa iletişim kesilir → yalnız **WhatsApp Cloud API** (Bölüm 8).
- **Oracle:** Prisma Oracle'ı desteklemiyor (istek #2853 "not planned" kapatıldı, 6 Ara 2024); Drizzle'da da Oracle sürücüsü yok. Oracle'a `oracledb` (Oracle'ın resmî sürücüsü) ya da mevcut .NET API üzerinden gidilir (Bölüm 6).
- **"Ücretsiz çekirdek + ücretli Pro":** AG Grid Enterprise, MUI X Pro/Premium, FullCalendar premium (resource-timeline), react-admin Enterprise — ücretli kısma yanlışlıkla bağımlı olma.
- **Bakımsız:** Tremor (npm paketi son sürüm 13 Oca 2025; peer yalnız React 18), Soketi (AGPL, son push 3 Mar 2025), Meta'nın WhatsApp Node SDK'sı (arşivli, 2023). Telegraf'ın son sürümü 29 Şub 2024 → grammY.
- **KVKK:** Sağlık verisi özel nitelikli kişisel veridir. Clerk (SaaS), yurt dışı AI API'leri ve barındırılan gerçek zamanlı servisler veriyi yurt dışına taşır; hasta verisi göndermeden önce kurumun uyum ekibine sor. Self-host seçenekleri her kategoride ayrıca belirtildi.

## 2. Yöntem ve "awesome" listeler

> **Özet:** Awesome listeler **keşif** için iyidir, **seçim** için değil: içlerinde yıllardır güncellenmeyen paketler de durur. Her adayı ayrıca yıldız + lisans + son push + son npm sürümü + React 19 peer aralığıyla süzdük. 12 aydan uzun süredir push yoksa (26 Kas 2025 öncesi) **bakımsız**.

### 2.1 Ölçütler

| Ölçüt | Nereden | Eşik |
|---|---|---|
| Yıldız, lisans, son push, arşiv | GitHub REST API (search/repositories, repos/…) | Arşivli ya da >12 ay push yok → ele |
| Son sürüm ve tarihi, npm lisansı | `npm view <paket> version license time` | >12 ay sürüm yok → "sürüm bakımsız" notu |
| React 19 / Next 16 / RN uyumu | `peerDependencies` | Peer aralığında React 19 yoksa → uyarı |
| Haftalık indirme | api.npmjs.org/downloads (son hafta) | Yalnız bilgi; seçimde ikincil |
| Lisans | GitHub + npm | MIT/Apache/ISC serbest; AGPL ve "Commercial / SEE LICENSE" → dikkat |

### 2.2 Kaynak listeler

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [enaqx/awesome-react](https://github.com/enaqx/awesome-react) | React ekosistemi genel liste | tespit edilmedi | 75,4k | 2026-09-04 | Bakımlı | İlk bakılacak yer; kategoriler geniş |
| [brillout/awesome-react-components](https://github.com/brillout/awesome-react-components) | Bileşen kataloğu (tablo, takvim, grafik…) | CC0-1.0 | 49,0k | 2026-01-26 | Yavaş (10 ay) | Bileşen bulmak için en iyisi; eski girdileri ayrıca kontrol et |
| [jondot/awesome-react-native](https://github.com/jondot/awesome-react-native) | React Native bileşen, araç, haber | tespit edilmedi | 35,7k | 2026-08-26 | Bakımlı | Expo öncesi döneme ait çok girdi var |
| [unicodeveloper/awesome-nextjs](https://github.com/unicodeveloper/awesome-nextjs) | Next.js kaynak, şablon, örnek | tespit edilmedi | 11,1k | 2026-11-02 | Bakımlı | Pages Router dönemi içerik çok; App Router olanları seç |

> **Dikkat:** GitHub "lisans tespit edilmedi" = depoda tanınan LICENSE dosyası yok. Liste okumak için sorun değil; içerik kopyalanmaz.

### 2.3 Bu kitapta "durum" etiketleri

**Önerilen** ilk seçim · **Alternatif** geçerli ama ikinci · **Dikkat** lisans / uyumsuzluk / yasal risk · **Bakımsız** >12 ay push yok ya da arşivli.

## 3. Arayüz bileşenleri ve stil

> **Özet:** **shadcn/ui** paket değil, bileşen kodunu projene kopyalayan bir CLI; altında **Radix** (erişilebilirlik) ve **Tailwind** (stil) var. Next 16 Server Component modeline en sorunsuz uyan yol bu. Hazır, "tak çalıştır" kurumsal kit istenirse **Mantine** (React 19.2+ şart) ya da **Ant Design**.

### 3.1 Bileşen kütüphaneleri

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [shadcn-ui/ui](https://github.com/shadcn-ui/ui) | Kopyala-yapıştır bileşenler (CLI `shadcn` 4.23.1) | MIT | 129,2k | 2026-11-26 | Önerilen | Tablo, form, takvim, grafik blokları hazır; kod senin |
| [radix-ui/primitives](https://github.com/radix-ui/primitives) | Stilsiz, erişilebilir temel bileşenler (`radix-ui` 1.8.1) | MIT | 19,6k | 2026-10-14 | Önerilen (shadcn içinde) | Peer: React 16.8–19; doğrudan kullanmaya gerek yok |
| [mantinedev/mantine](https://github.com/mantinedev/mantine) | Tam donanımlı kit + hook'lar, tarih seçici (`@mantine/core` 9.8.2) | MIT | 32,0k | 2026-11-23 | Alternatif | Peer **react ^19.2** — eski React'ta kurulmaz |
| [mui/material-ui](https://github.com/mui/material-ui) | Material Design kit (`@mui/material` 9.6.0) | MIT | 99,4k | 2026-11-26 | Alternatif | App Router için `@mui/material-nextjs` 9.6.0 gerekir; görünüm "Google" kokar |
| [ant-design/ant-design](https://github.com/ant-design/ant-design) | Kurumsal/admin kit, zengin tablo-form (`antd` 6.7.2) | MIT | 100,4k | 2026-11-26 | Alternatif | App Router için `@ant-design/nextjs-registry` 1.3.0; tr_TR yereli var |

### 3.2 Stil ve yardımcılar

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss) | Yardımcı sınıf CSS (4.3.5) | MIT | 98,8k | 2026-11-25 | Önerilen | v4: yapılandırma CSS içinde (`@theme`), tailwind.config.js isteğe bağlı |
| lucide-react (shadcn ikonları) | İkon seti (1.81.0) | ISC | — | npm 2026-11-26 | Önerilen | Haftalık ~139 M indirme |
| sonner | Bildirim (toast) (2.0.8) | MIT | — | npm 2026-08-09 | Önerilen | "Randevu kaydedildi" mesajları |

> **Kural:** **Seçim kuralı:** Tasarım dosyası verilmemişse → shadcn/ui. Çok sayıda karmaşık form/tablo ve hızlı teslim istenirse → Mantine ya da Ant Design (tek kütüphane, az kod). İki kiti **karıştırma** (iki tema sistemi, iki CSS yaklaşımı).

> **Dikkat:** MUI ve Ant Design CSS-in-JS (çalışma anında stil üretimi) kullanır; App Router'da stillerin sunucu render'ında doğru basılması için yukarıdaki ek "registry / cache provider" paketleri gerekir. shadcn/Tailwind'de bu adım yok.

## 4. Form, veri çekme ve durum yönetimi

> **Özet:** Form: **React Hook Form + Zod** (shadcn Form bunu kullanır). Sunucu verisi (hasta listesi, randevular): **TanStack Query**. Paylaşılan istemci durumu (seçili şube, panel ayarı): **Zustand**. Next Server Component'te veri için kütüphane gerekmez: doğrudan `await` ORM/fetch.

### 4.1 Form ve doğrulama

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [react-hook-form](https://github.com/react-hook-form/react-hook-form) | Form durumu, az yeniden render (7.92.0) | MIT | 44,9k | 2026-11-26 | Önerilen | Peer React 16.8–19; RN'de de çalışır. ~66 M/hafta |
| [colinhacks/zod](https://github.com/colinhacks/zod) | Şema doğrulama + TS tipi çıkarımı (4.6.7) | MIT | 44,4k | 2026-11-22 | Önerilen | Aynı şema: form + Server Action + API. ~463 M/hafta |
| @hookform/resolvers | RHF ↔ Zod köprüsü (7.0.9) | MIT | — | npm 2026-11-24 | Önerilen | `zodResolver(schema)` |
| [TanStack/form](https://github.com/TanStack/form) | Tip güvenli başsız form (`@tanstack/react-form` 1.33.6) | MIT | 6,8k | 2026-11-26 | Alternatif | Daha yeni, örnek/kurs az; RHF bilinince öğrenilir |

### 4.2 Veri çekme

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [TanStack/query](https://github.com/TanStack/query) | Sunucu durumu: önbellek, yeniden deneme, mutation (5.108.4) | MIT | 50,7k | 2026-11-26 | Önerilen | Peer React 18/19; web + RN aynı API. ~90 M/hafta |
| [vercel/swr](https://github.com/vercel/swr) | Hafif veri çekme hook'u (2.5.1) | MIT | 32,5k | 2026-10-16 | Alternatif | Mutation/sonsuz liste desteği Query kadar güçlü değil |
| [axios/axios](https://github.com/axios/axios) | HTTP istemcisi (1.21.1) | MIT | 109,5k | 2026-11-26 | İsteğe bağlı | Yerleşik `fetch` yeterli; interceptor (token yenileme) gerekirse |
| ky | fetch üstü küçük sarmalayıcı (2.2.0) | MIT | — | npm 2026-10-09 | Alternatif | axios'a hafif seçenek |

### 4.3 Durum (state)

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [pmndrs/zustand](https://github.com/pmndrs/zustand) | Küçük global store (5.1.0) | MIT | 59,0k | 2026-11-23 | Önerilen | Provider yok; RN'de aynı. ~95 M/hafta |
| [pmndrs/jotai](https://github.com/pmndrs/jotai) | Atom tabanlı durum (3.0.2) | MIT | 21,4k | 2026-11-25 | Alternatif | v3 yeni ana sürüm; eski örnekler v2 |
| [reduxjs/redux-toolkit](https://github.com/reduxjs/redux-toolkit) | Redux'un resmî aracı + RTK Query (2.15.0) | MIT | 11,2k | 2026-11-26 | Alternatif | Büyük ekip/kurumsal kod tabanında sık; küçük proje için ağır |
| nuqs | Durumu URL sorgu parametresinde tutar (2.10.3) | MIT | — | npm 2026-11-10 | Önerilen | Peer next ≥14.2; hasta arama filtresi/sayfa no için |

> **Kural:** **Hangi veri nerede?** Sunucudan gelen veri → TanStack Query (ya da Server Component). Filtre/sayfa → URL (nuqs). Birden çok bileşenin paylaştığı arayüz durumu → Zustand. Tek bileşen → `useState`. Sunucu verisini Zustand'a kopyalama.

## 5. Tablo, grafik, takvim ve tarih

> **Özet:** Hasta listesi: **TanStack Table** (shadcn data table). Dashboard: **Recharts** (shadcn chart). Randevu takvimi: **react-big-calendar** (doktor sütunu ücretsiz). Tarih: **date-fns** + `@date-fns/tz`. Bu kategorideki en büyük tuzak **"community ücretsiz, enterprise ücretli"** ayrımı.

### 5.1 Tablo / data grid

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [TanStack/table](https://github.com/TanStack/table) | Başsız tablo mantığı: sıralama, filtre, sayfalama (`@tanstack/react-table` 9.3.1) | MIT | 28,6k | 2026-11-24 | Önerilen | v9.0.0: 4 Ağu 2026 — çoğu örnek/eğitim hâlâ v8 (shadcn-admin v8 kullanıyor). Büyük liste: `@tanstack/react-virtual` |
| [ag-grid/ag-grid](https://github.com/ag-grid/ag-grid) | Hazır kurumsal grid (36.3.0) | Community MIT · **Enterprise ticari** | 15,7k | 2026-11-26 | Dikkat | `ag-grid-enterprise` npm lisansı "Commercial"; gruplama, sunucu taraflı satır modeli, Excel dışa aktarma ücretli tarafta |
| [mui/mui-x](https://github.com/mui/mui-x) | MUI Data Grid / Date Pickers (9.18.0) | `x-data-grid` MIT · **Pro/Premium ticari** | 5,9k | 2026-11-26 | Dikkat | `x-data-grid-pro` "SEE LICENSE IN LICENSE"; yalnız MUI kullanıyorsan anlamlı |

### 5.2 Grafik / dashboard

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [recharts/recharts](https://github.com/recharts/recharts) | React + D3 bileşen grafikleri (3.11.1) | MIT | 27,8k | 2026-11-26 | Önerilen | shadcn `chart` bunun üstünde; peer React 16.8–19. ~69 M/hafta |
| [apache/echarts](https://github.com/apache/echarts) + [echarts-for-react](https://github.com/hustcc/echarts-for-react) | Çok büyük veri, ısı haritası, gösterge (6.1.0 / 3.1.0) | Apache-2.0 / MIT | 67,8k / 5,0k | 2026-11-25 / 2026-11-17 | Alternatif | Binlerce noktalı canlı grafik gerekirse; Canvas tabanlı |
| [tremorlabs/tremor-npm](https://github.com/tremorlabs/tremor-npm) (`@tremor/react`) | Dashboard bileşenleri (3.18.7) | Apache-2.0 | 16,5k | 2025-01-13 | Bakımsız | Son sürüm 13 Oca 2025; peer **yalnız react ^18** → React 19'da peer hatası |
| [tremorlabs/tremor](https://github.com/tremorlabs/tremor) | Tremor'un kopyala-yapıştır sürümü | Apache-2.0 | 3,7k | 2025-10-10 | Bakımsız | 13,5 aydır push yok; tasarımına ilham için bakılabilir |

### 5.3 Takvim / randevu

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [react-big-calendar](https://github.com/jquense/react-big-calendar) (artık bigcalendar/react-big-calendar) | Ay/hafta/gün görünümü, sürükle-bırak eklentisi (1.20.0) | MIT | 8,8k | 2026-06-01 | Önerilen | `resources` ile doktor başına sütun ücretsiz; date-fns/dayjs yerelleştiricisi; peer React 16.14–19. Tempo yavaş (6 ay) |
| [fullcalendar/fullcalendar](https://github.com/fullcalendar/fullcalendar) | En olgun takvim (`@fullcalendar/react` 7.1.5) | Çekirdek MIT · **premium ayrı lisans** | 20,8k | 2026-11-12 | Alternatif / Dikkat | `@fullcalendar/resource-timeline` lisansı "SEE LICENSE IN LICENSE.md" (MIT değil) — kaynak/doktor zaman çizelgesi ücretli tarafta |
| [schedule-x/schedule-x](https://github.com/schedule-x/schedule-x) | Modern takvim (`@schedule-x/react` 4.1.0) | MIT | 2,6k | 2026-11-25 | Alternatif | React paketi son sürüm 21 Oca 2026; ücretli eklenti olup olmadığı **doğrulanmadı** |

> **Kural:** Basit "doktor + gün + boş saat" randevusu için takvim kütüphanesi şart değil: shadcn `calendar` (gün seçici) + saat düğmeleri ızgarası yeterli ve küçük projede daha temiz görünür. Haftalık doktor ajandası gerekiyorsa react-big-calendar.

### 5.4 Tarih

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [date-fns/date-fns](https://github.com/date-fns/date-fns) | Fonksiyon tabanlı tarih araçları (4.4.0) + `@date-fns/tz` 1.5.0 | MIT (npm) | 36,7k | 2026-10-26 | Önerilen | Ağaç sallanır (yalnız kullandığın gelir); `tr`, `ru`, `de` yerelleri var |
| [iamkun/dayjs](https://github.com/iamkun/dayjs) | Moment benzeri 2 kB API (1.11.23) | MIT | 48,6k | 2026-11-06 | Alternatif | Ant Design ile gelir; saat dilimi eklentiyle |

> **Dikkat:** Randevu saatlerini veritabanında UTC (`timestamptz`) sakla, ekranda `Europe/Istanbul` göster. Sağlık turizmi hastası farklı saat diliminden bakabilir.

## 6. Kimlik doğrulama, ORM ve veritabanı sürücüleri

> **Özet:** Kimlik: **Better Auth** (self-host, kullanıcı tablosu kendi DB'nde; Auth.js ekibi Eyl 2025'te ona katıldı). ORM: **Prisma 7.10.1** (PostgreSQL + SQL Server; sürüm sabitlenmeli) ya da daha hafif **Drizzle**. **Oracle'ı ikisi de desteklemiyor** → kurumun mevcut Oracle veritabanına (ör. bir hastanenin HBYS'si) `oracledb` ile ya da .NET API üzerinden gidilir.

### 6.1 Kimlik doğrulama

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [better-auth/better-auth](https://github.com/better-auth/better-auth) | E-posta/şifre, OAuth, 2FA, organizasyon/rol eklentileri (1.7.28) | MIT | 30,9k | 2026-11-26 | Önerilen | Peer next 14–16, React 18/19; Prisma/Drizzle/Kysely bağdaştırıcısı. Vercel'e katıldı (7 Tem 2026), lisans MIT kaldı |
| [nextauthjs/next-auth](https://github.com/nextauthjs/next-auth) (Auth.js) | OAuth ağırlıklı oturum (latest 4.24.15, v5 = 5.0.0-beta.32) | ISC | 28,4k | 2026-07-22 | Alternatif | v5 hâlâ beta; ekip Better Auth'a katıldı → yeni projede ikinci tercih. 4 aydır push yok |
| [clerk/javascript](https://github.com/clerk/javascript) | Barındırılan (SaaS) kimlik + hazır UI (`@clerk/nextjs` 7.10.10) | SDK MIT · **servis ücretli** | 1,8k | 2026-11-26 | Dikkat | Kullanıcı verisi Clerk sunucularında (yurt dışı) → sağlık verisi/KVKK için uygun değil; demo için en hızlısı |

> **Dikkat:** **KVKK:** Sağlık verisi "özel nitelikli kişisel veri" (KVKK m.6), yurt dışı aktarım ayrı şartlara bağlı (m.9). Personel girişi bile olsa kimlik verisini kurum içinde tutan self-host çözüm (Better Auth) savunması kolay seçimdir. Kurum zaten Active Directory / Entra ID kullanıyorsa Better Auth'un OAuth/OIDC sağlayıcısıyla bağlanılır.

### 6.2 ORM

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [prisma/prisma](https://github.com/prisma/prisma) (artık prisma/orm) | Şema dosyası + üretilen tip güvenli istemci (kararlı 7.10.1) | Apache-2.0 | 47,8k | 2026-11-26 | Önerilen | PostgreSQL `@prisma/adapter-pg`, SQL Server `@prisma/adapter-mssql` (7.10.1). npm `latest` = 8.0.0-rc.36 → **sürüm sabitle** |
| [drizzle-team/drizzle-orm](https://github.com/drizzle-team/drizzle-orm) | SQL'e yakın, TS ile şema (0.45.4) | Apache-2.0 | 36,4k | 2026-11-25 | Alternatif | Kararlı sürüm: PostgreSQL/MySQL/SQLite. SQL Server yalnız 1.0 beta'da (1.0.0-beta.22 peer'inde `mssql`) |
| TypeORM (`typeorm` 1.1.3) / Sequelize (6.37.8) / Kysely + `kysely-oracledb` 3.1.2 | Oracle sürücüsü olan ORM / sorgu kurucular | MIT | — | npm 2026-11 / 2026-03 / 2026-11 | Yalnız Oracle gerekirse | TypeORM ve Sequelize peer listesinde `oracledb` var; Kysely'nin Oracle diyalekti topluluk paketi |

### 6.3 Veritabanı sürücüleri

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [brianc/node-postgres](https://github.com/brianc/node-postgres) (`pg`) | PostgreSQL sürücüsü (8.23.1) | MIT | 13,2k | 2026-10-23 | Önerilen | Proje kendi DB'sini gerektirirse PostgreSQL |
| [oracle/node-oracledb](https://github.com/oracle/node-oracledb) (`oracledb`) | Oracle'ın resmî Node sürücüsü (26.0.0) | Apache-2.0 veya UPL-1.0 | 2,4k | 2026-11-25 | Önerilen (Oracle) | Thin modda Oracle Instant Client gerekmez. Yalnız sunucuda (Server Component / Route Handler / Server Action) kullanılır |
| [tediousjs/node-mssql](https://github.com/tediousjs/node-mssql) (`mssql`) | SQL Server sürücüsü (12.8.1) | MIT | 2,3k | 2026-11-24 | Gerekirse | Yerelde SQL Server kuruluysa deneme kolay |

> **Kural:** **Örnek senaryo — hastane ve Oracle:** HBYS (hastane bilgi yönetim sistemi) Oracle'daysa Next'ten doğrudan yazmak yerine **okuma** için `oracledb` ile ince bir veri katmanı (`import 'server-only'`) ya da mevcut/yeni **.NET API** (Oracle.ManagedDataAccess / EF Core Oracle sağlayıcısı) tercih edilir. Uygulamanın kendi verisi (WhatsApp mesajları, oturumlar) ayrı PostgreSQL'de Prisma ile tutulabilir.

## 7. Gerçek zamanlı iletişim ve çok dillilik (i18n)

> **Özet:** Panelde "yeni WhatsApp mesajı geldi" gibi **tek yönlü** bildirim için kütüphane gerekmez: Next Route Handler'dan **SSE** (Server-Sent Events). Çift yönlü (sohbet, "yazıyor…", operatör atama) için **Socket.IO** ayrı Node sunucusunda. Ölçek/çok sunucu için self-host **Centrifugo**. Dil: web **next-intl**, mobil **i18next + react-i18next**.

### 7.1 Gerçek zamanlı

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| SSE (tarayıcı `EventSource` + Route Handler `ReadableStream`) | Sunucudan istemciye akış | Web standardı | — | — | Önerilen (tek yön) | Ek paket yok; HTTP üzerinden, proxy dostu. Kesilince tarayıcı yeniden bağlanır |
| [socketio/socket.io](https://github.com/socketio/socket.io) | WebSocket + yedek taşıma, oda/namespace (4.8.4) | MIT | 63,3k | 2026-11-23 | Önerilen (çift yön) | Next uygulamasından ayrı Node süreci (ya da özel sunucu); çok sunucuda Redis adaptörü. RN istemcisi aynı (`socket.io-client`) |
| [centrifugal/centrifugo](https://github.com/centrifugal/centrifugo) | Self-host gerçek zamanlı mesaj sunucusu (Go); JS istemcisi `centrifuge` 5.8.0 | Apache-2.0 (sunucu) · MIT (istemci) | 11,0k | 2026-11-26 | Alternatif | Pusher/Ably'nin self-host karşılığı; veri kurum içinde kalır (KVKK) |
| [soketi/soketi](https://github.com/soketi/soketi) | Pusher uyumlu WebSocket sunucusu | **AGPL-3.0** | 5,6k | 2025-03-03 | Bakımsız | 20 aydır push yok + AGPL (değiştirip ağdan sunarsan kaynağı açma yükümlülüğü) → ele |

> **Dikkat:** Pusher / Ably barındırılan servislerdir; mesaj içeriği (hasta adı, telefon) yurt dışı sunuculardan geçer. Bildirimde yalnız kimlik (ör. `{"konusmaId": 42}`) gönder, içeriği istemci kendi API'nden çeksin — hangi taşıma kullanılırsa kullanılsın iyi bir alışkanlık.

### 7.2 i18n (TR / EN / RU / DE)

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [amannn/next-intl](https://github.com/amannn/next-intl) | Next App Router çevirisi, `[locale]` yönlendirme, tarih/sayı biçimi (4.16.2) | MIT | 4,4k | 2026-11-25 | Önerilen (web) | Peer next 12–16; Server Component'te `getTranslations`. ~9,9 M/hafta |
| [i18next/react-i18next](https://github.com/i18next/react-i18next) + i18next | Genel React/RN çevirisi (18.0.3 / 27.2.9) | MIT | 10,1k | 2026-11-22 | Önerilen (mobil) | Expo'da cihaz dili `expo-localization` (58.0.5) ile |

> **Kural:** Çeviri dosyalarını (`messages/tr.json`, `en.json`, `ru.json`, `de.json`) web ve mobilde **aynı anahtar yapısıyla** tut; tıbbi terimleri makine çevirisiyle bırakma, kurumun ilgili uzman birimine (ör. bir hastanede uluslararası hasta birimi) onaylat. Çoğul kuralları dillere göre farklıdır (Rusçada 3 biçim) — ICU `plural` kullan.

## 8. AI / sesli asistan, WhatsApp ve Telegram

> **Özet:** AI sohbet/araç çağırma için **Vercel AI SDK** (`ai`) — sağlayıcı (Anthropic, OpenAI) tek satırla değişir, `useChat` akışı hazır. Sesli asistan için **LiveKit Agents** (self-host edilebilir). WhatsApp çok hat paneli **yalnız resmî WhatsApp Cloud API** ile; resmî Node SDK'sı arşivli, düz `fetch` + webhook yeterli. Telegram: **grammY**.

### 8.1 AI ve ses

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [vercel/ai](https://github.com/vercel/ai) (`ai` 7.0.183, `@ai-sdk/react` 4.0.188) | Sağlayıcıdan bağımsız metin/akış/araç çağırma + React hook'ları | Apache-2.0 (npm) | 28,2k | 2026-11-26 | Önerilen | Sağlayıcılar: `@ai-sdk/anthropic` 4.0.110, `@ai-sdk/openai` 4.0.125. Peer React 18/19. Çok sık sürüm → sabitle |
| [anthropics/anthropic-sdk-typescript](https://github.com/anthropics/anthropic-sdk-typescript) (`@anthropic-ai/sdk` 1.14.0) | Claude API resmî istemcisi | Apache-2.0 | 2,2k | 2026-11-24 | Alternatif | Sağlayıcıya özel özellik (ör. önbellek ayarları) gerekirse doğrudan |
| [openai/openai-node](https://github.com/openai/openai-node) (`openai` 7.65.0) | OpenAI API resmî istemcisi (Realtime ses dahil) | Apache-2.0 | 11,3k | 2026-11-26 | Alternatif | Ses/konuşma API'leri için doğrudan |
| [livekit/agents-js](https://github.com/livekit/agents-js) (`@livekit/agents` 1.11.0) | Gerçek zamanlı sesli AI ajanı (STT → LLM → TTS), telefon (SIP) | Apache-2.0 | 1,0k | 2026-11-26 | Sesli asistan için | LiveKit sunucusu self-host edilebilir; istemci `livekit-client` 2.25.0 |

> **Dikkat:** AI anahtarı yalnız sunucuda (Route Handler / Server Action); `NEXT_PUBLIC_` önekiyle asla. Hasta adı, TC kimlik no, tanı gibi veriyi yurt dışı AI API'sine göndermeden önce maskele ve kurumun KVKK onayını al.

### 8.2 WhatsApp — resmî ve resmî olmayan

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api) (Meta, HTTP) | Resmî iş mesajlaşması: gönderim `POST /{phone-number-id}/messages`, gelen mesaj webhook | Meta ticari şartları (mesaj başı ücret) | — | — | Önerilen (tek yasal yol) | Her hat ayrı `phone_number_id` → çok hat paneli = aynı kodda hat seçimi. 24 saat penceresi dışında yalnız onaylı şablon. Hat sayısı sınırları **doğrulanmadı** |
| [WhatsApp/WhatsApp-Nodejs-SDK](https://github.com/WhatsApp/WhatsApp-Nodejs-SDK) (npm `whatsapp` 0.0.5-Alpha) | Meta'nın resmî Node SDK'sı | Meta lisansı | 274 | 2023-06-07 | Bakımsız | **Arşivli**; npm son sürüm 11 Nis 2023. Kullanma — düz `fetch` yaz |
| [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys) (7.0.0-rc14) | WhatsApp Web protokolünü taklit eden soket istemcisi | MIT | 11,7k | 2026-11-22 | Dikkat — YASAK | README: "WhatsApp ile bağlantılı değil… toplu ya da otomatik mesajlaşmayı önermiyoruz" |
| [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js) (artık wwebjs/…; 1.34.8) | Puppeteer ile WhatsApp Web'i süren kütüphane | Apache-2.0 | 23,0k | 2026-11-24 | Dikkat — YASAK | README: "engellenmeyeceğiniz garanti değil; WhatsApp bot ve resmî olmayan istemcilere izin vermez" |

> **Dikkat:** **BAN RİSKİ:** Baileys ve whatsapp-web.js normal bir telefon numarasını "WhatsApp Web oturumu" gibi kullanır. Bu, WhatsApp kullanım şartlarına aykırıdır; numara uyarısız kalıcı olarak kapatılabilir. Kurumun bilinen hattı (ör. bir hastanenin randevu/çağrı merkezi hattı) kapanırsa geri almak garanti değildir ve iletişim kesilir. Ayrıca mesajlar kurumun denetiminden çıkar (kayıt, KVKK). "Hızlı olsun diye Baileys" önerme; Cloud API'yi seç ve nedenini belgeleyebil.

> **Kural:** **Çok hat panel iskeleti:** `app/api/whatsapp/webhook/route.ts` — GET: `hub.verify_token` doğrula, `hub.challenge` döndür; POST: `X-Hub-Signature-256` imzasını uygulama sırrıyla doğrula, mesajı DB'ye yaz, SSE ile panele bildir. Gönderim: Server Action → `fetch("https://graph.facebook.com/<sürüm>/<phone_number_id>/messages")`. Tablolar: `hat`, `konusma`, `mesaj`, `operator_atama`.

### 8.3 Telegram

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [grammyjs/grammY](https://github.com/grammyjs/grammY) (`grammy` 1.48.0) | Telegram Bot API çerçevesi (resmî Bot API üzerinde) | MIT | 3,8k | 2026-11-25 | Önerilen | TS öncelikli; webhook adaptörüyle Next Route Handler'da çalışır. Son sürüm 22 Kas 2026 |
| [telegraf/telegraf](https://github.com/telegraf/telegraf) (4.16.3) | Eski popüler bot çerçevesi | MIT | 9,2k | 2026-11-16 | Dikkat | Repo hareketli ama npm'de son sürüm **29 Şub 2024** (33 ay) → sürüm bakımsız |

Telegram botları resmî Bot API'yi kullandığı için WhatsApp'taki ban riski yoktur (bot hesabı ayrı ve izinlidir).

## 9. React Native (Expo) kütüphaneleri

> **Özet:** Expo SDK 58 (RN 0.88, yalnız New Architecture) temeldir; **Expo Router** dosya tabanlı yönlendirme verir (Next `app/` mantığına benzer). Stil için **NativeWind 4** (Tailwind bilgisi mobile taşınır). Hazır bileşen kiti gerekirse **gluestack-ui** (kopyala-yapıştır, shadcn benzeri) ya da **Tamagui**. Expo paketlerini `npx expo install` ile kur — SDK'ya uyan sürümü seçer.

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [expo/expo](https://github.com/expo/expo) (expo-router 58.0.33) | Çerçeve + dosya tabanlı yönlendirme | MIT | 53,8k | 2026-11-26 | Önerilen | Expo Router expo monoreposunda; ~12 M/hafta |
| [nativewind/nativewind](https://github.com/nativewind/nativewind) (4.2.7) | Tailwind sınıflarıyla RN stili | MIT | 8,1k | 2026-11-23 | Önerilen | v4 peer `tailwindcss >3.3` (Tailwind 3). v5 = 5.0.0-rc.1, Tailwind ≥4.1.11 ister — RC, kullanma |
| [gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui) (`@gluestack-ui/core` 5.0.15) | Kopyala-yapıştır RN + web bileşenleri (NativeWind tabanlı) | MIT (npm) | 5,4k | 2026-11-17 | Alternatif | Eski `@gluestack-ui/themed` (1.1.73, son 8 Nis 2025) **eski nesil**; yeni kurulum CLI ile. Paket son sürümü 25 Haz 2026 |
| [tamagui/tamagui](https://github.com/tamagui/tamagui) (3.3.3) | Derleyicili stil sistemi + UI kiti (web + RN) | MIT | 14,3k | 2026-11-26 | Alternatif | Peer React ≥19; öğrenme eğrisi dik, tek başına bir ekosistem |
| [software-mansion/react-native-reanimated](https://github.com/software-mansion/react-native-reanimated) (4.8.0) | UI iş parçacığında akıcı animasyon/jest | MIT | 11,1k | 2026-11-26 | Önerilen (gerekirse) | Peer `react-native 0.87–0.89`; worklet'ler ayrı paket `react-native-worklets` (0.14.0). Expo şablonunda gelir |
| expo-notifications (58.1.10) | Push / yerel bildirim (randevu hatırlatma) | MIT | (expo) | npm 2026-11-26 | Önerilen | Uzak push için geliştirme derlemesi (dev build) gerekir |
| expo-secure-store (58.0.3) | Token'ı Keychain/Keystore'da saklar | MIT | (expo) | npm 2026-11-25 | Önerilen | AsyncStorage'a token koyma |

> **Dikkat:** RN 0.82'den beri eski mimari kapatılamıyor; New Architecture'ı desteklemeyen eski yerel paketler çalışmaz. Paket seçerken [https://reactnative.directory](https://reactnative.directory) üzerindeki "New Architecture" işaretine bak.

## 10. Test araçları ve admin / dashboard şablonları

> **Özet:** Test: **Vitest** (birim) + **Testing Library** (bileşen) + **Playwright** (uçtan uca, "randevu al" akışı). Mobilde Expo varsayılanı **jest-expo**. Şablon: Next 16 + shadcn tabanlı **next-shadcn-dashboard-starter** incelenmeye değer; ama şablonu olduğu gibi teslim etme, yapıyı öğrenip kendin kur.

### 10.1 Test

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [vitest-dev/vitest](https://github.com/vitest-dev/vitest) (5.1.2) | Vite tabanlı birim test (Jest uyumlu API) | MIT | 17,5k | 2026-11-26 | Önerilen | ~190 M/hafta; Zod şemaları, yardımcı fonksiyonlar |
| [testing-library/react-testing-library](https://github.com/testing-library/react-testing-library) (16.3.3) | Bileşeni kullanıcı gibi test etme | MIT | 19,7k | 2026-08-27 | Önerilen | Peer React 18/19; `@testing-library/dom` ayrıca kurulur. Async Server Component'i birim testle sınamak sınırlı → E2E |
| [microsoft/playwright](https://github.com/microsoft/playwright) (`@playwright/test` 1.65.1) | Gerçek tarayıcıda uçtan uca test | Apache-2.0 | 101,1k | 2026-11-26 | Önerilen | Giriş → hasta ara → randevu oluştur senaryosu |
| jest-expo (58.0.16) + @testing-library/react-native (14.1.0) | Expo/RN birim ve bileşen testi | MIT | — | npm 2026-11 | Önerilen (mobil) | Expo'nun resmî Jest ön ayarı |

### 10.2 Admin çerçeveleri ve şablonlar

| Ad | Ne işe yarar | Lisans | Yıldız | Son push | Durum | Not |
|---|---|---|---|---|---|---|
| [Kiranism/next-shadcn-dashboard-starter](https://github.com/Kiranism/next-shadcn-dashboard-starter) | Next 16 + shadcn dashboard başlangıcı | MIT | 7,3k | 2026-11-15 | Önerilen (inceleme) | package.json: next 16.4.2, React 19.3, TanStack Table 9, Recharts 3, nuqs, Zustand, **Clerk** (→ Better Auth'a çevrilmeli) |
| [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin) | Vite + TanStack Router + shadcn admin | MIT | 17,0k | 2026-11-25 | Alternatif | Next değil (SPA); React+Vite aşamasında örnek olarak iyi. TanStack Table v8 |
| [refinedev/refine](https://github.com/refinedev/refine) (`@refinedev/core` 5.0.12) | CRUD/admin çerçevesi (veri sağlayıcı, yetki, i18n) | MIT | 36,1k | 2026-09-10 | Alternatif | Tempo düştü: çekirdek son sürüm 2 Nis 2026, son push 2,5 ay önce. Çok CRUD ekranı varsa düşün |
| [marmelab/react-admin](https://github.com/marmelab/react-admin) (5.15.7) | REST/GraphQL üstüne SPA admin | MIT · **Enterprise Edition ücretli** | 27,0k | 2026-11-24 | Alternatif | MUI tabanlı; bazı gelişmiş modüller EE aboneliğinde (README) |

> **Dikkat:** Değerlendirilen bir projede (ödev, teknik görev) "hazır şablonu indirip teslim etmek" fark edilir. Şablonları **klasör yapısı, data table, sidebar, tema** örneği olarak oku; projeyi `create-next-app` + `shadcn add` ile kendin kur.

## 11. Doğrulanmadı / açık sorular

> **Özet:** Aşağıdakiler bu taramada kanıtla doğrulanamadı; kullanmadan önce resmî dokümandan bak.

- schedule-x'in ücretli (premium) eklentileri olup olmadığı ve kapsamı.
- FullCalendar premium lisansının ayrıntıları (npm yalnız "SEE LICENSE IN LICENSE.md" diyor; fiyat/GPL seçeneği okunmadı).
- WhatsApp Cloud API'de bir işletme hesabına bağlanabilecek hat sayısı ve mesaj ücretleri (Türkiye tarifesi).
- Better Auth'un Oracle üzerinde çalışıp çalışmadığı (Kysely Oracle diyalekti topluluk paketi; denenmedi).
- Refine'ın ücretli sürüm ayrımı (README'de bulunamadı).
- shadcn "data table" örneğinin TanStack Table v9'a geçip geçmediği.
- Haftalık indirme sayıları yalnız 19–25 Kas 2026 haftasını gösterir; yıldız sayıları 26 Kas 2026 anlık değerdir.

## Kaynakça

- [enaqx/awesome-react](https://github.com/enaqx/awesome-react)
- [brillout/awesome-react-components](https://github.com/brillout/awesome-react-components)
- [jondot/awesome-react-native](https://github.com/jondot/awesome-react-native)
- [unicodeveloper/awesome-nextjs](https://github.com/unicodeveloper/awesome-nextjs)
- [shadcn-ui/ui](https://github.com/shadcn-ui/ui)
- [radix-ui/primitives](https://github.com/radix-ui/primitives)
- [mantinedev/mantine](https://github.com/mantinedev/mantine)
- [mui/material-ui](https://github.com/mui/material-ui)
- [ant-design/ant-design](https://github.com/ant-design/ant-design)
- [tailwindlabs/tailwindcss](https://github.com/tailwindlabs/tailwindcss)
- [react-hook-form](https://github.com/react-hook-form/react-hook-form)
- [colinhacks/zod](https://github.com/colinhacks/zod)
- [TanStack/form](https://github.com/TanStack/form)
- [TanStack/query](https://github.com/TanStack/query)
- [vercel/swr](https://github.com/vercel/swr)
- [axios/axios](https://github.com/axios/axios)
- [pmndrs/zustand](https://github.com/pmndrs/zustand)
- [pmndrs/jotai](https://github.com/pmndrs/jotai)
- [reduxjs/redux-toolkit](https://github.com/reduxjs/redux-toolkit)
- [TanStack/table](https://github.com/TanStack/table)
- [ag-grid/ag-grid](https://github.com/ag-grid/ag-grid)
- [mui/mui-x](https://github.com/mui/mui-x)
- [recharts/recharts](https://github.com/recharts/recharts)
- [apache/echarts](https://github.com/apache/echarts)
- [echarts-for-react](https://github.com/hustcc/echarts-for-react)
- [tremorlabs/tremor-npm](https://github.com/tremorlabs/tremor-npm)
- [tremorlabs/tremor](https://github.com/tremorlabs/tremor)
- [react-big-calendar](https://github.com/jquense/react-big-calendar)
- [fullcalendar/fullcalendar](https://github.com/fullcalendar/fullcalendar)
- [schedule-x/schedule-x](https://github.com/schedule-x/schedule-x)
- [date-fns/date-fns](https://github.com/date-fns/date-fns)
- [iamkun/dayjs](https://github.com/iamkun/dayjs)
- [better-auth/better-auth](https://github.com/better-auth/better-auth)
- [nextauthjs/next-auth](https://github.com/nextauthjs/next-auth)
- [clerk/javascript](https://github.com/clerk/javascript)
- [prisma/prisma](https://github.com/prisma/prisma)
- [drizzle-team/drizzle-orm](https://github.com/drizzle-team/drizzle-orm)
- [brianc/node-postgres](https://github.com/brianc/node-postgres)
- [oracle/node-oracledb](https://github.com/oracle/node-oracledb)
- [tediousjs/node-mssql](https://github.com/tediousjs/node-mssql)
- [socketio/socket.io](https://github.com/socketio/socket.io)
- [centrifugal/centrifugo](https://github.com/centrifugal/centrifugo)
- [soketi/soketi](https://github.com/soketi/soketi)
- [amannn/next-intl](https://github.com/amannn/next-intl)
- [i18next/react-i18next](https://github.com/i18next/react-i18next)
- [vercel/ai](https://github.com/vercel/ai)
- [anthropics/anthropic-sdk-typescript](https://github.com/anthropics/anthropic-sdk-typescript)
- [openai/openai-node](https://github.com/openai/openai-node)
- [livekit/agents-js](https://github.com/livekit/agents-js)
- [WhatsApp Cloud API](https://developers.facebook.com/docs/whatsapp/cloud-api)
- [WhatsApp/WhatsApp-Nodejs-SDK](https://github.com/WhatsApp/WhatsApp-Nodejs-SDK)
- [WhiskeySockets/Baileys](https://github.com/WhiskeySockets/Baileys)
- [whatsapp-web.js](https://github.com/pedroslopez/whatsapp-web.js)
- [grammyjs/grammY](https://github.com/grammyjs/grammY)
- [telegraf/telegraf](https://github.com/telegraf/telegraf)
- [expo/expo](https://github.com/expo/expo)
- [nativewind/nativewind](https://github.com/nativewind/nativewind)
- [gluestack/gluestack-ui](https://github.com/gluestack/gluestack-ui)
- [tamagui/tamagui](https://github.com/tamagui/tamagui)
- [software-mansion/react-native-reanimated](https://github.com/software-mansion/react-native-reanimated)
- [https://reactnative.directory](https://reactnative.directory)
- [vitest-dev/vitest](https://github.com/vitest-dev/vitest)
- [testing-library/react-testing-library](https://github.com/testing-library/react-testing-library)
- [microsoft/playwright](https://github.com/microsoft/playwright)
- [Kiranism/next-shadcn-dashboard-starter](https://github.com/Kiranism/next-shadcn-dashboard-starter)
- [satnaing/shadcn-admin](https://github.com/satnaing/shadcn-admin)
- [refinedev/refine](https://github.com/refinedev/refine)
- [marmelab/react-admin](https://github.com/marmelab/react-admin)
