# Kurulum, ilk projeler ve yayınlama

> Araştırma tarihi: 26 Kasım 2026 · Bu dosya index.html ile aynı içeriğin saf Markdown hâlidir.

## 1. Ortam kontrolü ve gerekenler (26 Kas 2026)

> **Özet:** React, Next.js ve Expo (web/Expo Go) için **Node.js LTS + npm + Git + VS Code** yeterlidir: Node 26.13.0 (LTS "Lithium") üç aracın da istediği sürüm aralığında. Ek paket yöneticisine (pnpm/bun/yarn) gerek yok, npm yeterli. Bunların dışındakiler yalnız ileride lazım olur: **Node güvenlik yaması (26.13.1)**, **Docker** (+WSL), Android'de yerel derleme için **Android Studio + SDK** ve JS/React VS Code eklentileri. Aşağıdaki liste öneridir.

### Kontrol listesi (hangi komutla bakılır)

| Araç | Komut | Ne görülmeli | Gerekli mi |
|---|---|---|---|
| Node.js | `node -v` | Aşağıdaki tablodaki aralığa uyan bir LTS sürümü (ör. v26.13.x) | Zorunlu |
| npm / npx | `npm -v`, `npx --version` | Sürüm numarası (Node ile birlikte gelir) | Zorunlu |
| Git | `git --version` | Sürüm numarası | Zorunlu |
| VS Code | `code --version` | Sürüm numarası | Önerilir |
| Java | `java -version` | JDK sürümü ve `JAVA_HOME` | Yalnız yerel Android derlemesi için; Expo dokümanı JDK 17 kurduruyor |
| pnpm / bun / yarn / corepack | `pnpm -v` … | Kurulu olmayabilir | Gerek yok |
| Docker | `docker --version` | Sürüm numarası (Windows'ta WSL 2 ile birlikte) | Yayın çalışması için önerilir |
| Android SDK / adb | `%LOCALAPPDATA%\Android\Sdk`, `adb` | SDK klasörü var, `ANDROID_HOME` tanımlı, `adb` çalışıyor | Yalnız yerel APK/emülatör için |

### Node sürüm uyumu (`npm view <paket> engines`, 26 Kas 2026)

| Paket (güncel) | İstenen Node | 26.13 uygun mu |
|---|---|---|
| next / create-next-app 16.4.6 | `>=20.9.0` | Evet |
| vite 8.4.0 / create-vite 9.4.0 / @vitejs/plugin-react 6.3.0 | `^20.19.0 \|\| >=22.12.0` | Evet |
| expo 58.1.0 | `^22.13.0 \|\| ^24.3.0 \|\| ^26.0.0 \|\| >=27.0.0` | Evet |
| react-native 0.88.1 | `^22.13.0 \|\| ^24.3.0 \|\| >= 26.0.0` | Evet |
| create-expo-app 5.0.0 / eas-cli 27.11.0 | `>=20.0.0` / `^20.18.3 \|\| >=22.0.0` | Evet |
| pm2 7.1.2 / typescript 7.0.2 | `>=18.0.0` / `>=16.20.0` | Evet |

Node 26 hattı 28 Eki 2026'da (26.13.0) LTS oldu (kod adı Lithium); 26.13.1 ise 10 Kas 2026 tarihli **güvenlik** sürümü (nodejs.org/dist/index.json, `security: true`).

### Kurulması önerilenler (ihtiyaca göre)

| Ne | Neden | Nasıl (öneri) |
|---|---|---|
| Node 26.13.1 | Güvenlik yaması; aynı LTS hattı, uyum sorunu beklenmez | nodejs.org'dan Windows x64 MSI ile üstüne kur ya da `winget upgrade OpenJS.NodeJS.LTS` (winget kimliğini kurmadan önce `winget list node` ile kontrol et) |
| VS Code eklentileri | Lint/biçim/Tailwind/Expo desteği (bölüm 2) | `code --install-extension …` |
| Docker Desktop (+ WSL 2) | Sunucuya konteyner ile yayın denemesi; resmî Next.js Dockerfile'ı yerelde çalıştırmak | docker.com'dan Docker Desktop; WSL için yönetici PowerShell'de `wsl --install` (yeniden başlatma ister) |
| Android Studio + SDK Platform 36 + Emulator | Yalnız `npx expo run:android` (yerel derleme) ve emülatör için. Expo Go + EAS Build ile **gerekmez** | developer.android.com/studio; `ANDROID_HOME=%LOCALAPPDATA%\Android\Sdk`, PATH'e `platform-tools` (PATH değişikliği sistem ayarıdır) |
| JDK 17 | Expo ortam rehberi Windows için `microsoft-openjdk17` kurduruyor; daha yeni JDK'larla (21/25) Gradle uyumu doğrulanmadı | Yalnız Android Studio aşamasında; Android Studio kendi JDK'sını (JBR) da getirir |
| Expo Go (telefona) | Expo projesini telefonda QR ile açmak | Play Store / App Store; Expo hesabı gerekebilir (doğrulanmadı) |

> **Dikkat:** Global kurulum, PATH değişikliği ve program kurulumu tüm sistemi etkiler; bilinçli karar verilerek yapılır. Proje klasörü içindeki `npm install` yalnız o projeyi etkiler.

## 2. VS Code eklentileri

> **Özet:** VS Code başka diller (C#, Python, C++ vb.) için kurulmuşsa JS/React eklentileri büyük olasılıkla yoktur. Asgari set: **ESLint** (hata yakalar), **Prettier** (biçimlendirir), **Tailwind CSS IntelliSense** (sınıf tamamlar), **Pretty TypeScript Errors** + **Error Lens** (hatayı okunur gösterir). Mobil başlayınca **Expo Tools**. TypeScript desteği VS Code'da yerleşik, ayrı eklenti gerekmez.

### Kurulu eklentileri görme

`code --list-extensions` kurulu eklentilerin kimliklerini listeler; aşağıdaki tablodaki kimlikler listede yoksa kurulur.

### Önerilen (Marketplace'te 26 Kas 2026 doğrulandı)

| Eklenti | Kimlik | Ne işe yarar | Son güncelleme | Öncelik |
|---|---|---|---|---|
| ESLint | `dbaeumer.vscode-eslint` | `eslint.config.*` kurallarını yazarken gösterir (hooks kuralları dahil) | 16 Tem 2026 | ★ |
| Prettier | `esbenp.prettier-vscode` | Kaydedince biçimlendirir (≈ `dotnet format`) | 16 Mar 2026 | ★ |
| Tailwind CSS IntelliSense | `bradlc.vscode-tailwindcss` | Sınıf tamamlama, renk önizleme, hatalı sınıf uyarısı | 23 Kas 2026 | ★ |
| Pretty TypeScript Errors | `yoavbls.pretty-ts-errors` | Uzun TS hatalarını okunur hale getirir | 29 Mar 2026 | ★ |
| Error Lens | `usernamehw.errorlens` | Hatayı satırın yanında yazar | 22 Eki 2026 | ★ |
| Expo Tools | `expo.vscode-expo-tools` | `app.json` tamamlama, Expo hata ayıklama (Expo şablonu da öneriyor) | 21 May 2026 | ◆ mobilde |
| ES7+ React snippets | `dsznajder.es7-react-js-snippets` | `rafce` gibi kısayollarla bileşen iskeleti | 18 Şub 2022 (bakımsız) | ○ isteğe bağlı |
| Path Intellisense | `christian-kohler.path-intellisense` | Dosya yolu tamamlama | 29 Kas 2024 | ○ |
| Container Tools | `ms-azuretools.vscode-containers` | Dockerfile/compose desteği (eski "Docker" eklentisinin yerini aldı) | 19 Eki 2026 | ◆ Docker kurulursa |
| Oxc | `oxc.oxc-vscode` | Oxlint kullanan Vite projeleri için (bizim Vite iskeleti ESLint ile kuruldu) | 15 Eki 2026 | ○ |

> **Dikkat:** ES7+ snippets 2022'den beri güncellenmiyor; çalışıyor ama öğrenirken bileşeni elle yazmak daha öğretici. "React Native Tools" (`msjsdiag.vscode-react-native`) da Mart 2024'ten beri güncellenmedi; Expo Tools yeterli.

### Kurulum komutu (öneri)

```
code --install-extension dbaeumer.vscode-eslint
code --install-extension esbenp.prettier-vscode
code --install-extension bradlc.vscode-tailwindcss
code --install-extension yoavbls.pretty-ts-errors
code --install-extension usernamehw.errorlens
code --install-extension expo.vscode-expo-tools
```

### Önerilen ayar (kullanıcı `settings.json` ya da proje `.vscode/settings.json`)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": { "source.fixAll.eslint": "explicit" },
  "[csharp]": { "editor.defaultFormatter": "ms-dotnettools.csharp" }
}
```

Son satır C# dosyalarının Prettier'a gitmesini engeller (aynı VS Code'da .NET projeleri de açılıyorsa).

## 3. Üç ilk proje: kurulum ve klasör yapısı

> **Özet:** Üç iskelet kuruldu ve çalıştı: `React\ilk-proje` (Vite), `NextJS\ilk-proje` (Next.js 16.4.6), `ReactNative\ilk-proje` (Expo SDK 58). Hepsi tek komutla, soru sormadan kuruldu; derleme ve `npm run dev` → HTTP 200 doğrulandı. Ortak fikir (C#/.NET'ten geliyorsan): `package.json` ≈ `.csproj`, `node_modules` ≈ NuGet önbelleği, `npm run dev` ≈ `dotnet watch`, `npm run build` ≈ `dotnet publish`.

### Doğrulama sonuçları

| İskelet | Derleme | Dev sunucu | Lint / tip |
|---|---|---|---|
| React (Vite) | `npm run build` → `dist/`, 203 ms, JS 222 kB (gzip 69 kB) | :5173 → 200 (1,2 sn) | eslint temiz |
| Next.js | `npm run build` → "Compiled successfully in 2.8s", `/` statik; `output:'standalone'` denemesi → `node server.js` 200 | :3000 → 200 (3,6 sn) | eslint temiz |
| Expo | `npx expo export --platform web` → `dist/`; `npx expo-doctor` 20/20 | :8081 → 200 (13 sn, web) | `tsc`: 1 şablon hatası (`app-tabs.web.tsx`, çalışmayı etkilemiyor) |

### 3.1 React + Vite + TypeScript

```
cd React
npx --yes create-vite@latest ilk-proje --template react-ts --eslint --no-immediate --no-interactive
cd ilk-proje
npm install
npm run dev        # http://localhost:5173
```

`--no-interactive` soru sormaz; `--eslint` gerekli çünkü create-vite 9'da React şablonunun varsayılan linter'ı artık Oxlint. Sürümler: vite 8.4, react 19.3.1, TypeScript ~6.0.3 (şablon TS 7'yi seçmiyor).

| Dosya | Görev | .NET karşılığı |
|---|---|---|
| `index.html` | Tek sayfa; `<div id="root">` + betik | Blazor WASM `wwwroot/index.html` |
| `src/main.tsx` | Giriş: `createRoot(...).render(<App/>)` | `Program.cs` |
| `src/App.tsx` | İlk bileşen | `App.razor` |
| `public/` · `src/assets/` | Olduğu gibi kopyalanan / import edilip hash'lenen dosyalar | `wwwroot/` |
| `vite.config.ts` · `tsconfig*.json` · `eslint.config.js` | Derleyici, TS, lint ayarı | `.csproj` ayarları, analizörler |
| `dist/` | Build çıktısı (statik) | `publish/` |

### 3.2 Next.js (App Router)

```
cd NextJS
npx --yes create-next-app@latest ilk-proje --ts --tailwind --eslint --app --src-dir \
  --import-alias "@/*" --use-npm --disable-git --no-agent-feedback --yes
cd ilk-proje
npm run dev        # http://localhost:3000
```

Bayraklar `--help` ile doğrulandı. `--yes` verilmeyenlerde varsayılanı alır: Turbopack, Cache Components (`cacheComponents: true`), Partial Prefetching, AGENTS.md açık; React Compiler kapalı. Tailwind 4.3 artık PostCSS yerine `@tailwindcss/turbopack` yükleyicisiyle geliyor. Kurulumda `eslint@9` "deprecated" uyarısı çıkıyor; engellemez.

| Dosya | Görev | .NET karşılığı |
|---|---|---|
| `src/app/` | Yönlendirme: klasör = URL | `Pages/` |
| `src/app/page.tsx` | `/` sayfası (Server Component) | `Index.cshtml` |
| `src/app/layout.tsx` | `<html>/<body>`, font, metadata | `_Layout.cshtml` |
| `src/app/globals.css` | `@import "tailwindcss"` + genel stil | `site.css` |
| `next.config.ts` | Çerçeve ayarı (output, headers, önbellek) | `Program.cs` yapılandırma |
| `public/` | Statik dosyalar | `wwwroot/` |
| `.next/` · `next-env.d.ts` | Derleme çıktısı / otomatik tipler | `bin/ obj/` |
| `AGENTS.md` | AI asistanına güncel doküman talimatı | — |

İleride: `src/app/randevular/[id]/page.tsx` → `/randevular/42`; `src/app/api/saglik/route.ts` → `GET /api/saglik` (≈ `app.MapGet`).

### 3.3 React Native + Expo

```
mkdir ReactNative && cd ReactNative
npx --yes create-expo-app@latest ilk-proje --yes
cd ilk-proje
npx expo-doctor
npx expo start      # QR → telefonda Expo Go; w → tarayıcı
```

> **Dikkat:** create-expo-app soru sormadan **git deposu açıp ilk commit'i atıyor** ve kapatacak bayrağı yok; istenmiyorsa `.git` klasörü kurulumdan sonra silinir. Ayrıca `.claude/settings.json` (Expo'nun Claude eklentisini açar; istenmezse `--no-agents-md`) ve `.vscode/` ekliyor. `npm audit` 3 orta düzey uyarı veriyor; `npm audit fix --force` **yapma** (expo'yu 52'ye düşürür).

| Dosya | Görev | .NET karşılığı |
|---|---|---|
| `app.json` | Ad, simge, splash, Android/iOS ayarı, eklentiler | MAUI uygulama özellikleri / manifest |
| `src/app/_layout.tsx` | Kök düzen + sekme gezgini (Expo Router) | `AppShell.xaml` |
| `src/app/index.tsx`, `explore.tsx` | Ekranlar (dosya = rota) | `ContentPage` |
| `src/components/*.web.tsx` | Yalnız web'de kullanılan sürüm (platform uzantısı) | `#if ANDROID` benzeri |
| `assets/` | Simge/resim, `@2x/@3x` | `Resources/Images` |
| `scripts/reset-project.js` | Örnek kodu temizler (`npm run reset-project`) | — |

Sürümler: expo ~58.1.0, expo-router ~58.0.33, react-native 0.88.1, react 19.3.0. Paket eklerken `npm install` değil **`npx expo install <paket>`** (SDK'ya uyan sürümü seçer).

## 4. Sık komutlar ve ortam değişkenleri

> **Özet:** `npm run <ad>`, `package.json` içindeki `scripts`'i çalıştırır. Geliştirirken `dev`, yayına hazırlarken `build`, Next'te sunucuyu `start`. Paket eklemek `npm i`; sunucuda/CI'da kilit dosyasına birebir kurmak `npm ci`. Gizli ayarlar `.env.local`'a; tarayıcıya gidecekler özel önekle (`NEXT_PUBLIC_`, `VITE_`, `EXPO_PUBLIC_`) ve bunlar **derleme anında koda gömülür**.

### npm / npx

| Komut | Ne yapar | .NET karşılığı |
|---|---|---|
| `npm run dev` | Geliştirme sunucusu, kaydedince yenilenir (HMR) | `dotnet watch run` |
| `npm run build` | Üretim derlemesi (tip kontrolü + paketleme) | `dotnet publish -c Release` |
| `npm run start` (Next) | Derlenmiş uygulamayı üretim modunda başlatır | `dotnet App.dll` |
| `npm run preview` (Vite) | `dist/`'i yerelde dener; üretim sunucusu değil | — |
| `npm run lint` | ESLint | analizör uyarıları |
| `npm i paket` / `npm i -D paket` | Bağımlılık / yalnız geliştirme bağımlılığı ekler, kilidi günceller | `dotnet add package` |
| `npm ci` | `node_modules`'u silip `package-lock.json`'a **birebir** kurar; kilit uyuşmazsa hata verir. Sunucu, Docker, CI için | `dotnet restore --locked-mode` |
| `npm outdated` / `npm update` | Eski paketleri listeler / izin verilen aralıkta günceller | `dotnet list package --outdated` |
| `npm audit` | Bilinen açıkları listeler (`--force` ile düzeltme kırabilir) | `dotnet list package --vulnerable` |
| `npx araç` | Paketi kurmadan (ya da projedekini) çalıştırır | `dotnet tool run` / `dnx` |
| `npx expo install x` | Expo SDK'ya uyumlu sürümü kurar | — |

> **Kural:** **Sürüm işaretleri:** `^19.3.1` = 19.x içinde yükselebilir · `~6.0.3` = yalnız 6.0.x · `16.4.6` = sabit. `package-lock.json` git'e girer, `node_modules` girmez.

### Ortam değişkenleri (.env)

|  | Next.js | Vite | Expo |
|---|---|---|---|
| Dosyalar | `.env`, `.env.local`, `.env.development`, `.env.production` | aynı adlar | `.env`, `.env.local` |
| Yalnız sunucu | öneksiz: `DATABASE_URL` → `process.env.DATABASE_URL` (Server Component / Route Handler / Server Action) | yok (SPA'da sunucu yok) | yok (uygulama telefonda) |
| Tarayıcıya / uygulamaya gömülen | `NEXT_PUBLIC_…` | `VITE_…` → `import.meta.env.VITE_…` | `EXPO_PUBLIC_…` |
| Ne zaman okunur | Öneksiz: çalışma anında · NEXT_PUBLIC: **build** anında | build anında | paketleme anında |

> **Dikkat:** Önekli değişkenler son kullanıcının indirdiği JS'e açık metin olarak girer: API anahtarı, veritabanı şifresi, WhatsApp token'ı asla `NEXT_PUBLIC_/VITE_/EXPO_PUBLIC_` ile yazılmaz. `.env*.local` git'e girmez (şablonların `.gitignore`'u bunu zaten yapıyor). Sunucuda değerler dosya yerine servis/konteyner ortam değişkeni olarak verilir.

## 5. Sunucuya kurulum / yayınlama

> **Özet:** Next.js bir **Node.js uygulamasıdır**: sunucuda `node server.js` olarak çalışır ve 3000 gibi bir portu dinler; önüne **Nginx** (Linux) ya da **IIS** (Windows) ters vekil (reverse proxy) konur, HTTPS orada biter. Süreci ayakta tutmak için **PM2**, systemd ya da **Docker**. Örneklerdeki senaryo: bir kurumun (ör. bir hastanenin) kendi sunucusunda çalışan iç uygulaması; adlar ve alan adı yer tutucudur. Vite SPA ise yalnız statik dosyadır (`dist/`), Node gerekmez. Expo mobil uygulaması sunucuya değil telefona gider: **EAS Build** ile APK/AAB. .NET'ten geliyorsan karşılığı: Kestrel = `next start`, Nginx/IIS önde, systemd/Windows Service = PM2.

### 5.1 Seçenekler (nextjs.org/docs/app/getting-started/deploying, 6 Ağu 2026)

| Yol | Özellik desteği | Örnek senaryo (kurum içi uygulama) |
|---|---|---|
| Node.js sunucusu (`next build` + `next start` ya da standalone) | Hepsi | ★ Kendi sunucusu, en basit |
| Docker konteyneri | Hepsi | ◆ Birden çok ortam/sunucu varsa |
| Statik export (`output: 'export'`) | Sınırlı: sunucu gerektiren özellikler (Server Action, Route Handler'ın dinamiği, ISR) yok | Yalnız salt-statik site |
| Adaptörler (Vercel, Bun; Cloudflare/Netlify kendi entegrasyonu) | Değişir | Hassas veri (ör. hasta verisi) için dış bulut tercih edilmeyebilir |

### 5.2 Standalone çıktı (önerilen paket biçimi)

```ts
// next.config.ts
const nextConfig: NextConfig = {
  output: "standalone",
};
```

`next build` → `.next/standalone/` oluşur: küçük bir `server.js` + yalnız gereken `node_modules` parçası (denenen boş iskelette 24 MB). `public/` ve `.next/static/` **kopyalanmaz**, elle kopyalanır:

```
npm ci
npm run build
cp -r public .next/standalone/
cp -r .next/static .next/standalone/.next/
PORT=3000 HOSTNAME=127.0.0.1 node .next/standalone/server.js
```

Windows'ta denendi: PowerShell ile `$env:PORT="3100"` → `node server.js` → HTTP 200, `/next.svg` 200. `.env` ve `.env.production` standalone klasörüne kopyalanır; gizli değerleri başlatırken ortam değişkeniyle ver ve kopyaları sil (resmî doküman böyle öneriyor).

> **Dikkat:** Windows'ta standalone derlemesi dizin sembolik bağı (symlink) oluşturur; yönetici hakkı ya da Geliştirici Modu gerekebilir, aksi halde junction'a düşer ve çıktı "taşınamaz" olur (resmî doküman). Çözüm: derlemeyi hedef sunucuda yap, ya da Linux/Docker içinde derle.

### 5.3 Linux: PM2 + Nginx

**PM2** (7.1.2) Node süreç yöneticisidir: çökerse yeniden başlatır, log tutar, açılışta başlatır (≈ Windows Service / systemd).

```
# sunucuda (global kurulum — sunucu yöneticisiyle karar)
npm install pm2@latest -g
pm2 start .next/standalone/server.js --name kurum-web
pm2 save          # süreç listesini dondur
pm2 startup       # açılışta başlatma betiğini üretir (systemd)
pm2 logs kurum-web --lines 200    # loglar: ~/.pm2/logs
```

```js
// ecosystem.config.js (tekrarlanabilir ayar)
module.exports = {
  apps: [{
    name: "kurum-web",
    script: ".next/standalone/server.js",
    env_production: { NODE_ENV: "production", PORT: 3000, HOSTNAME: "127.0.0.1" },
  }],
};
// pm2 start ecosystem.config.js --env production
```

**Nginx** dış dünyadan 443'ü alır, Next'e iletir. Resmî doküman Next'i doğrudan açmak yerine önüne Nginx koymayı önerir (hatalı istek, yavaş bağlantı saldırısı, boyut sınırı, hız sınırı için).

```nginx
# /etc/nginx/sites-available/kurum
server {
    listen 443 ssl;
    server_name portal.example.com;
    ssl_certificate     /etc/letsencrypt/live/portal.example.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/portal.example.com/privkey.pem;
    client_max_body_size 10m;

    location /_next/static/ {            # derlemede hash'li, uzun önbellek güvenli
        proxy_pass http://127.0.0.1:3000;
        add_header Cache-Control "public, max-age=31536000, immutable";
    }
    location / {
        proxy_pass http://127.0.0.1:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_set_header Upgrade $http_upgrade;    # WebSocket (ör. canlı panel)
        proxy_set_header Connection "upgrade";
    }
}
server { listen 80; server_name portal.example.com; return 301 https://$host$request_uri; }
```

**Streaming** (loading.tsx, Suspense) için Nginx tamponlamayı kapatmalı; resmî öneri yanıta `X-Accel-Buffering: no` başlığı eklemek:

```ts
// next.config.ts
async headers() {
  return [{ source: "/:path*{/}?", headers: [{ key: "X-Accel-Buffering", value: "no" }] }];
}
```

**HTTPS:** Let's Encrypt, `sudo certbot --nginx -d portal.example.com` (sertifikayı alır, Nginx'e yazar, yenilemeyi zamanlar). Yalnız iç ağdaysa kurumun kendi sertifikası kullanılır (Let's Encrypt dışarıdan erişilebilir alan adı ister).

### 5.4 Docker (resmî örnek: `vercel/next.js/examples/with-docker`)

Resmî Dockerfile üç aşamalı ve `output: "standalone"` ister. Mantığı (sadeleştirilmiş):

```dockerfile
ARG NODE_VERSION=24.13.0-slim
FROM node:${NODE_VERSION} AS dependencies
WORKDIR /app
COPY package.json package-lock.json ./
RUN npm ci

FROM node:${NODE_VERSION} AS builder
WORKDIR /app
COPY --from=dependencies /app/node_modules ./node_modules
COPY . .
ENV NODE_ENV=production
RUN npm run build

FROM node:${NODE_VERSION} AS runner
WORKDIR /app
ENV NODE_ENV=production PORT=3000 HOSTNAME="0.0.0.0"
COPY --from=builder /app/public ./public
COPY --from=builder --chown=node:node /app/.next/standalone ./
COPY --from=builder --chown=node:node /app/.next/static ./.next/static
USER node
EXPOSE 3000
CMD ["node", "server.js"]
```

```
docker build -t kurum-web .
docker run -d --name kurum-web -p 3000:3000 --restart unless-stopped \
  -e DATABASE_URL="..." kurum-web
docker logs -f kurum-web
```

Örnekteki Node 24 imajını kendi sürümünle (ör. `26-slim`) değiştirebilirsin. `.env` `.dockerignore` ile dışarıda tutulur; gizli değer `-e` ile çalışma anında verilir. `NEXT_PUBLIC_*` build anında gömüldüğü için `--build-arg` ister; gizli değeri build-arg ile verme. Nginx yine önde durur.

### 5.5 Windows Server + IIS

Sunucu Windows/IIS ise iki yol:

| Yol | Nasıl | Not |
|---|---|---|
| **A. IIS ters vekil** (önerilen) | Next'i Windows hizmeti olarak çalıştır (PM2 + `pm2-installer`, ya da WinSW/NSSM gibi bir hizmet sarmalayıcı); IIS'e **URL Rewrite + Application Request Routing (ARR)** kur, tüm istekleri `http://127.0.0.1:3000`'e yönlendir | Nginx yapısının aynısı; IIS sertifikayı ve 443'ü tutar |
| **B. HttpPlatformHandler** | IIS'in kendisi `node.exe server.js`'yi başlatır, port verir, istekleri iletir (IIS 8+ modülü) | Süreç yönetimi IIS'te; ayrı hizmet gerekmez. Resmî Node örneği yok (aşağıdaki şablon **doğrulanmadı**) |

```xml
<!-- B yolu, .next\standalone\web.config (doğrulanmadı) -->
<configuration>
  <system.webServer>
    <handlers>
      <add name="httpplatformhandler" path="*" verb="*" modules="httpPlatformHandler" resourceType="Unspecified" />
    </handlers>
    <httpPlatform processPath="C:\Program Files\nodejs\node.exe" arguments="server.js"
                  stdoutLogEnabled="true" stdoutLogFile=".\logs\node" startupTimeLimit="60">
      <environmentVariables>
        <environmentVariable name="PORT" value="%HTTP_PLATFORM_PORT%" />
        <environmentVariable name="HOSTNAME" value="127.0.0.1" />
        <environmentVariable name="NODE_ENV" value="production" />
      </environmentVariables>
    </httpPlatform>
  </system.webServer>
</configuration>
```

> **Dikkat:** **iisnode kullanma:** `Azure/iisnode` deposunun son commit'i 24 Oca 2023 (GitHub API, 26 Kas 2026); arşivlenmemiş ama bakımsız. `pm2 startup` Windows'u desteklemiyor; PM2 dokümanı Windows için üçüncü taraf `pm2-installer`'ı gösteriyor. IIS'te HTTPS için **win-acme** (v2.4.1, 10 Kas 2026) Let's Encrypt sertifikasını alıp IIS bağlamasına yazar ve yeniler.

### 5.6 Birden çok sunucu, sürüm, kapanış

- Önbellek (ISR, `'use cache'`) varsayılan olarak **sunucunun diskinde + bellekte** (50 MB). Birden çok örnek varsa ortak `cacheHandler` (Redis vb.) ve tüm örneklerde aynı `NEXT_SERVER_ACTIONS_ENCRYPTION_KEY` gerekir.
- Aynı build'i her yerde kullan; gerekiyorsa `generateBuildId` ve `deploymentId` (sürüm kayması olunca tarayıcı tam yeniler).
- SIGTERM gelince Next eldeki istekleri ve `after()` işlerini bitirir; resmî öneri 10–30 sn boşaltma süresi.
- `next/image` `next start`/standalone ile ayarsız çalışır.
- **Loglar:** Next stdout/stderr'e yazar → PM2 (`~/.pm2/logs`), `docker logs`, HttpPlatformHandler `stdoutLogFile`, ya da `journalctl`. Kişisel/hassas veriyi (ör. hasta verisi) loga yazma.

### 5.7 Vite SPA'nın yayını

`npm run build` → `dist/` (index.html + hash'li JS/CSS). Node gerekmez; Nginx/IIS dosyaları doğrudan sunar. `vite preview` resmî dokümana göre üretim sunucusu **değildir**. React Router kullanılıyorsa bilinmeyen yollar `index.html`'e döndürülmeli:

```
# Nginx
location / { root /var/www/kurum-spa; try_files $uri $uri/ /index.html; }

<!-- IIS web.config (URL Rewrite modülü gerekir) -->
<rewrite><rules>
  <rule name="SPA" stopProcessing="true">
    <match url=".*" />
    <conditions logicalGrouping="MatchAll">
      <add input="{REQUEST_FILENAME}" matchType="IsFile" negate="true" />
      <add input="{REQUEST_FILENAME}" matchType="IsDirectory" negate="true" />
    </conditions>
    <action type="Rewrite" url="/index.html" />
  </rule>
</rules></rewrite>
```

SPA + .NET API birlikteyse `dist/` doğrudan ASP.NET Core'un `wwwroot`'una da konabilir (`UseStaticFiles` + `MapFallbackToFile("index.html")`); böylece CORS da gerekmez.

### 5.8 Expo: APK ve mağaza (EAS Build)

```
npx eas-cli@latest login            # Expo hesabı gerekir (ücretsiz plan da yeterli)
npx eas-cli@latest build:configure  # eas.json oluşturur
npx eas-cli@latest build -p android --profile preview
```

```
// eas.json — "preview" profilini APK yap (varsayılan çıktı AAB, doğrudan kurulamaz)
{ "build": { "preview": { "android": { "buildType": "apk" } } } }
```

Derleme Expo'nun bulutunda yapılır, makinede Android SDK gerekmez; çıkan APK bağlantıyla indirilip telefona kurulur (`adb install dosya.apk` ya da `eas build:run -p android`). Play Store için AAB + Google Play hesabı (tek sefer 25 $), App Store için Apple Developer (yıllık 99 $). Yerel derleme (`npx expo run:android`) Android Studio + SDK 36 + JDK 17 ister. Uygulamanın konuşacağı API adresi `EXPO_PUBLIC_API_URL` ile verilir.

### Kaynaklar (26 Kas 2026'da okundu)

- nextjs.org/docs/app/getting-started/deploying (güncelleme 6 Ağu 2026)
- nextjs.org/docs/app/guides/self-hosting (15 Eki 2026)
- nextjs.org/docs/app/api-reference/config/next-config-js/output (18 Kas 2026)
- github.com/vercel/next.js/tree/canary/examples/with-docker
- pm2.keymetrics.io/docs/usage/quick-start/ · …/startup/ · …/log-management/
- learn.microsoft.com/en-us/iis/extensions/httpplatformhandler/httpplatformhandler-configuration-reference
- vite.dev/guide/static-deploy · docs.expo.dev/build/setup/ · docs.expo.dev/build-reference/apk/
- github.com/win-acme/win-acme · github.com/Azure/iisnode (bakım durumu)

## 6. Sorun giderme

> **Özet:** En sık dört dert: **port dolu** (eski süreç açık kalmış), **izin hatası** (EACCES/EPERM: dosya kilitli ya da global kurulum), **Windows yol uzunluğu / Türkçe karakter** ve **telefonun Expo dev sunucusuna bağlanamaması**. Önce hata mesajının ilk satırını oku, sonra bu tabloya bak.

| Belirti | Neden | Çözüm |
|---|---|---|
| `EADDRINUSE: address already in use :::3000`; ya da dev sunucusu beklenmedik portta (3001, 5174) açıldı | Önceki süreç kapanmamış. Dev modunda Next ve Vite dolu portu atlayıp sonrakine geçer; `next start`/`server.js` ise hata verir | Hangi süreç: `Get-NetTCPConnection -LocalPort 3000 -State Listen` → `Stop-Process -Id <OwningProcess>`. Ya da port ver: `npm run dev -- -p 3001` (Next), `-- --port 5174` (Vite), `PORT=3001` (server.js) |
| `EPERM: operation not permitted, rename/unlink … node_modules` | Windows'ta dosya kilitli: açık dev sunucusu, VS Code, antivirüs | Dev sunucusunu durdur, tekrar `npm install`. Sürerse proje klasörünü Defender taramasından hariç tutmayı değerlendir (yönetici yetkisi gerektirir) |
| `EACCES` / global kurulumda izin hatası | Global klasöre yazma izni | Global kurma, `npx` kullan. Yönetici terminali ile `npm -g` yapma |
| Uzun yol hatası (`ENAMETOOLONG`, Gradle/Android'de "path too long") | Windows 260 karakter sınırı; `node_modules` derin | Projeyi kısa yola koy (ör. `C:\dev\proje`); Windows uzun yol desteği (`LongPathsEnabled` kayıt değeri) ve `git config core.longpaths true` — sistem ayarıdır, yönetici yetkisi gerektirir |
| Garip araç hataları, Android derlemesinde yol sorunu | Yolda boşluk ve Türkçe karakter (ör. "Çalışma Klasörü") | Vite, Next ve Expo web böyle bir yolda sorunsuz çalıştı. Android yerel derleme (Gradle) için projeyi ASCII ve boşluksuz kısa yola kopyalamak daha güvenli (denenmedi) |
| Telefonda Expo Go: "Could not connect to development server" | Telefon ve PC aynı ağda değil, Windows Güvenlik Duvarı 8081'i engelliyor, misafir Wi-Fi istemci yalıtımı | Aynı Wi-Fi; ilk `expo start`'ta Windows "erişime izin ver" sorusunu **Özel ağ** için onayla; olmazsa `npx expo start --tunnel` |
| Expo Go "project is incompatible with this version" | Telefondaki Expo Go başka SDK için | Expo Go'yu güncelle; SDK 58 projesi SDK 58 Expo Go ister |
| Expo'da paket sürüm uyarıları | `npm install` ile SDK dışı sürüm kurulmuş | `npx expo install --fix`, sonra `npx expo-doctor` |
| Next: "Module not found: Can't resolve '@/...'" | `@/` kısayolu `src/`'u gösterir | Dosya `src/` altında mı, `tsconfig.json` `paths` doğru mu bak; VS Code'da "TypeScript: Restart TS Server" |
| Next: "You're importing a component that needs useState…" | Hook Server Component'te kullanılmış | Dosyanın en üstüne `'use client'`; ya da etkileşimli parçayı ayrı bileşene ayır |
| Değişiklik görünmüyor / eski sayfa | Önbellek | Dev sunucusunu durdur, `.next/` (Next) ya da `npx expo start -c` (Expo, Metro önbelleği) ile temizle |
| `npm audit` uyarıları | Alt bağımlılıkta bilinen açık | Önce oku; `--force` ana paketi eski sürüme düşürebilir (Expo şablonunda 58 → 52 öneriyor) |
| Sunucuda 502 Bad Gateway | Node süreci kapalı ya da yanlış porta yönlendirme | `pm2 status` / `docker ps`, `pm2 logs`; Nginx `proxy_pass` portu = `PORT` |

**Soru:** `npm i` ile `npm ci` farkı nedir, sunucuda hangisi?

**Cevap:** `npm ci`: kilit dosyasına birebir, temiz kurulum, kilidi değiştirmez → sunucu/Docker/CI. `npm i`: geliştirirken paket eklemek için, kilidi günceller.

**Soru:** Next uygulamasını neden doğrudan 80/443'te açmıyoruz?

**Cevap:** Resmî öneri önüne Nginx/IIS koymak: HTTPS, hatalı/yavaş istek koruması, boyut ve hız sınırı, statik dosya önbelleği orada yapılır. .NET'te Kestrel'in önüne IIS/Nginx koymanın aynısı.

**Soru:** `NEXT_PUBLIC_API_URL`'i sunucuda değiştirdim, tarayıcı eski adresi kullanıyor. Neden?

**Cevap:** `NEXT_PUBLIC_` değerleri `next build` anında JS'e gömülür; değiştirince yeniden derlemek gerekir. Öneksiz (sunucu) değişkenler çalışma anında okunur.

## Kaynakça

Kaynak bölümlerde adresler düz metin olarak geçer (bağlantı etiketi yoktur); aşağıda aynı adresler bağlantı biçiminde listelenmiştir.

- [nextjs.org/docs/app/getting-started/deploying](https://nextjs.org/docs/app/getting-started/deploying) (güncelleme 6 Ağu 2026)
- [nextjs.org/docs/app/guides/self-hosting](https://nextjs.org/docs/app/guides/self-hosting) (15 Eki 2026)
- [nextjs.org/docs/app/api-reference/config/next-config-js/output](https://nextjs.org/docs/app/api-reference/config/next-config-js/output) (18 Kas 2026)
- [github.com/vercel/next.js/tree/canary/examples/with-docker](https://github.com/vercel/next.js/tree/canary/examples/with-docker)
- [pm2.keymetrics.io/docs/usage/quick-start/](https://pm2.keymetrics.io/docs/usage/quick-start/)
- [pm2.keymetrics.io/docs/usage/startup/](https://pm2.keymetrics.io/docs/usage/startup/)
- [pm2.keymetrics.io/docs/usage/log-management/](https://pm2.keymetrics.io/docs/usage/log-management/)
- [learn.microsoft.com/en-us/iis/extensions/httpplatformhandler/httpplatformhandler-configuration-reference](https://learn.microsoft.com/en-us/iis/extensions/httpplatformhandler/httpplatformhandler-configuration-reference)
- [vite.dev/guide/static-deploy](https://vite.dev/guide/static-deploy)
- [docs.expo.dev/build/setup/](https://docs.expo.dev/build/setup/)
- [docs.expo.dev/build-reference/apk/](https://docs.expo.dev/build-reference/apk/)
- [github.com/win-acme/win-acme](https://github.com/win-acme/win-acme)
- [github.com/Azure/iisnode](https://github.com/Azure/iisnode) (bakım durumu)
- [nodejs.org/dist/index.json](https://nodejs.org/dist/index.json)
- [nodejs.org](https://nodejs.org)
- [docker.com](https://docker.com)
- [developer.android.com/studio](https://developer.android.com/studio)
