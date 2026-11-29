# Pake (tw93/Pake)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/tw93/Pake](https://github.com/tw93/Pake) |
| Kategori | Masaüstü araçları (web sitesini hafif masaüstü uygulamasına paketleme) |
| Lisans | GPL-3.0 + "Pake Output Exception" (ürettiğin uygulama GPL kapsamına girmez) |
| Ücret | CLI ücretsiz; ayrı indirilen "Pake masaüstü uygulaması" ücretli |
| Yerel mi | Yerel · macOS, Windows, Linux; paketleme için Node ve Rust araç zinciri (ya da GitHub Actions ile çevrimiçi derleme) |
| Popülerlik | ≈64,1k yıldız, ≈13,1k fork (29.11.2026) |

## Ne yapar

Tek komutla herhangi bir web sitesini kendi penceresi ve simgesi olan masaüstü uygulamasına çevirir. Örnek (README'den): `pake https://github.com --name GitHub` komutu sitenin simgesini kendisi alır ve "GitHub" adlı bir uygulama üretir. Kısayollar, sürükle-bırak, stil özelleştirme, reklam kaldırma ve çerçevesiz pencere seçenekleri vardır. Hazır paketler de sunulur: ChatGPT, Gemini, YouTube, YouTube Music, Notion, X, Excalidraw, DeepSeek, Grok vb. (Mac `.dmg`, Windows `.msi`, Linux `.deb`). [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Sık kullanılan web uygulamalarını tarayıcı sekmesinden çıkarıp ayrı pencereye almak, bunu yaparken her uygulamaya bir Chromium kopyası gömen Electron paketlerinin boyutundan kaçınmak. README Pake'i Nativefier ve diğer Electron sarmalayıcılarının hafif alternatifi olarak tanımlar. [RESMÎ — README]

## Nasıl çalışır

- Rust + Tauri ile yazılmıştır; paketlenmiş bir Chromium yerine işletim sisteminin WebView'unu kullanır, bu yüzden uygulama kendi tarayıcı motorunu taşımaz. [RESMÎ — README]
- Boyut iddiası: kurulum dosyaları "genelde 10 MB altında, Electron paketlerinden yaklaşık 20 kat küçük". Bu README'nin kendi beyanıdır; ölçüm tablosu yok, ama sistem WebView'u kullanan bir sarmalayıcı için makul bir büyüklüktür. [TAHMİN — üretici iddiası]
- Betik / ajan kullanımı için `--json` çıktısı, `--config app.json` ile bildirimsel tanım ve yerel derleme çıktısını paketleme (`pake ./dist --name MyTool`) desteklenir; Claude Code ve Codex için resmî eklenti vardır. [RESMÎ — README]

## Kurulum / kullanım

```bash
# Install Pake CLI
pnpm install -g pake-cli

# Basic usage, fetches the website icon automatically
pake https://github.com --name GitHub

# Advanced usage, custom options
pake https://weekly.tw93.fun --name Weekly --icon https://cdn.tw93.fun/pake/weekly.icns --width 1200 --height 800 --hide-title-bar
```

İlk derleme ortamı kurduğu için uzun sürer, sonrakiler hızlıdır. Komut satırı istemeyenler için GitHub Actions ile çevrimiçi derleme belgesi vardır. Kaynaktan geliştirme: Rust `>=1.85`, Node `>=22.12`; `pnpm i`, `pnpm run dev`, `pnpm run build`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Sık kullanılan bir web uygulamasını ayrı pencere / dock simgesiyle açmak; kendi web arayüzünü ya da yerel `dist` çıktısını küçük bir kurulum dosyası olarak dağıtmak.
- **İşe yaramaz / sınırlar:**
  - Sonuç bir web sarmalayıcısıdır: site çevrimdışı çalışmıyorsa uygulama da çalışmaz; yerel uygulama özellikleri eklemek için Tauri tarafında geliştirme gerekir.
  - Sistem WebView'u işletim sistemine göre değişir; aynı site platformlar arasında farklı davranabilir ve bazı siteler gömülü WebView'da girişi engelleyebilir. [TAHMİN — Tauri'nin genel özelliği]
  - Başkasının sitesini sarıp **dağıtmak** o sitenin kullanım koşullarına ve marka haklarına takılabilir; reklam kaldırma seçeneği de site koşullarıyla çelişebilir. Kendi kullanımın dışında yayımlamadan önce koşullara bakılmalı. [TAHMİN — genel hukuki değerlendirme]
  - Lisans: Pake'in kendisi GPL-3.0'dır; Pake kaynak kodunu değiştirip dağıtan GPL'e bağlıdır. Standart derleme süreciyle üretilen uygulamalar ise "Pake Output Exception" ile istediğin lisansla (kapalı kaynak dahil) dağıtılabilir. [RESMÎ — LICENSE-EXCEPTION]
  - Depo yalnız CLI'dır; README'de tanıtılan grafik arayüzlü "Pake masaüstü uygulaması" ayrı ve ücretli bir üründür.
  - Hazır paketlerin imza / noter onayı durumu bu kayıtta doğrulanmadı.

## Alternatifler

- Tarayıcının "uygulama olarak yükle" (PWA) özelliği — kurulum gerektirmez; tarayıcıya bağlı kalır.
- Nativefier — Electron tabanlı; README'nin karşılaştırdığı araç (lisans ve bakım durumu bu kayıtta doğrulanmadı).
- Tauri — Pake'in altındaki çatı; sıfırdan kendi masaüstü uygulamanı yazmak için (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Web arayüzü olan bir aracı (pano, yönetim ekranı, yerel web uygulaması) ek kod yazmadan masaüstü kurulum dosyasına çevirmek.

## Keşif kaynağı

Instagram gönderisi (@simplifyinai), 28.10.2026. 29.11.2026'da okundu. Gönderideki iddialar (tek komut, Rust + Tauri, üç platform, genelde 10 MB altı ve Electron'dan ~20 kat küçük, hazır paketler) README ile birebir uyuşuyor; boyut oranı README'nin kendi beyanıdır.

## Kaynaklar

- [README](https://raw.githubusercontent.com/tw93/Pake/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/tw93/Pake/main/LICENSE) — GPL-3.0 [RESMÎ]
- [LICENSE-EXCEPTION](https://raw.githubusercontent.com/tw93/Pake/main/LICENSE-EXCEPTION) — Pake Output Exception [RESMÎ]
- [Commit akışı](https://github.com/tw93/Pake/commits/main.atom) — son commit 28.11.2026 [RESMÎ]
- [Sürümler](https://github.com/tw93/Pake/releases) — V3.21.0, 23.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
