# Jantt (AhmadHassan-BTed/Jantt)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (genç proje; v1.1.0)

| Künye | |
|---|---|
| Bağlantı | [github.com/AhmadHassan-BTed/Jantt](https://github.com/AhmadHassan-BTed/Jantt) |
| Kategori | Arayüz ve tasarım sistemleri (JSON'dan etkileşimli Gantt şeması bileşeni + hazır web uygulaması) |
| Lisans | MIT |
| Ücret | Ücretsiz; yapay zekâ yardımcısı kendi API anahtarınla (BYOK) ya da yerel Ollama ile |
| Yerel mi | İkisi · tarayıcıda yerel (hesapsız) çalışır; isteğe bağlı bulut odaları geliştiricinin Firebase altyapısında |
| Popülerlik | ≈6,2k yıldız, 25 fork (29.11.2026) |

## Ne yapar

Bir proje planını tek bir JSON belgesinden etkileşimli Gantt şemasına çevirir: çubukları sürükleyip taşır, kenarından uzatır, görevler arasında bağımlılık oku çekersin; bağımlı görevler kendiliğinden kayar ve kritik yol işaretlenir. Örnek (README'deki şablondan): `t1` "Architecture RFC" 1–14 Eylül, `t2` "Core Implementation" `dependsOn: "t1"`; `t1`'in bitişini sürükleyip uzatınca `t2` de ileri kayar ve değişmiş JSON `onCommit` ile geri verilir. [RESMÎ — README]

Aynı plan altı eşzamanlı görünümde açılır: Gantt zaman çizelgesi, Canvas görünümü, Kanban panosu, görev listesi, sağlık / proje panosu, notlar. Dışa / içe aktarma: JSON, CSV, Microsoft Project `.xml`, Primavera P6 `.xer`, SVG, HTML / PDF rapor. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

README'nin çerçevesi: tablolar bir tarih kayınca bozulur, ticari Gantt araçları temel özellikleri kullanıcı başına aylık ücretin arkasına koyar, sohbet botuna HTML / Mermaid şema yazdırmak ise sürüklenemeyen durağan bir resim verir. Jantt'ta model React / SVG kodu yerine şemaya uygun JSON üretir; şema bu JSON'dan çizilir. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Monorepo. `@jantt/core` TypeScript çekirdeği: şema ve döngü doğrulayıcı → çizelge çözücü → yerleşim motoru → DOM / SVG çizim → işaretçi olaylarını yöneten denetleyici; her değişiklik değişmez (immutable) bir JSON commit'i olarak geri döner.
- Bağımlılık türleri FS / SS / FF / SF, gecikme ve öne alma (`"t1:FS+2d"`), kilitli kilometre taşları; döngüler Tarjan SCC + topolojik sıralama ile yakalanır.
- Kritik yol (CPM) çalışma takvimine göre hesaplanır (hafta içi, 4 günlük hafta, 7/24, bölgesel resmî tatiller, kişiye özel takvim). Ek çözümler: kaynak dengeleme, kazanılmış değer (EVM), DCMA-14 denetimi, PERT, Web Worker'da Monte Carlo benzetimi.
- Paketler: `@jantt/react`, `@jantt/vue`, `@jantt/svelte`, `@jantt/elements` (Web Component), `@jantt/standalone` (script etiketi), `@jantt/render-canvas`, `@jantt/yjs` (CRDT), `@jantt/interop`, `@jantt/cli`, `@jantt/mcp` (6 araçlı MCP sunucusu), Python köprüsü (`pip install jantt`: Jupyter / Streamlit).
- Hazır web uygulamasındaki Copilot, model çıktısını şemaya göre doğrular ve uygulamadan önce eklenen / değişen / silinen farkını gösterir. API anahtarı tarayıcının `localStorage`'ında tutulur, istek tarayıcıdan doğrudan sağlayıcıya gider.
- Bulut odaları: GitHub OAuth (`read:user`) ile giriş, Firebase Realtime Database, sahip / düzenleyici / izleyici rolleri. Salt okunur paylaşım bağlantısı planı `fflate` ile sıkıştırıp URL'ye gömer (sunucu gerekmez).

## Kurulum / kullanım

```bash
npm install @jantt/react @jantt/core
```

```tsx
import { Jantt } from "@jantt/react";
import "@jantt/core/theme.css";

<Jantt data={projectData} themeClassName="jantt-theme-dark" onCommit={(next) => console.log(next)} />
```

```bash
# Diskteki JSON'u tarayıcıda aç; değişiklikler dosyaya geri yazılır
npx @jantt/cli open ./project.json --port 3000
# Çizelge denetimi
npx @jantt/cli audit ./project.json
# MS Project XML'e aktar
npx @jantt/cli export ./project.json --format xml --out ./project.xml
```

Kurulumsuz kullanım: [canlı uygulama](https://ahmadhassan-bted.github.io/Jantt/) (PWA; Android için TWA sarmalayıcı APK).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kendi uygulamana gömülecek MIT lisanslı Gantt bileşeni; yapay zekâya plan ürettirip sürüklenebilir şemada düzeltmek; küçük planlarda hesap açmadan tarayıcıda kullanmak.
- **İşe yaramaz / sınırlar:**
  - **"Sıfır çalışma zamanı bağımlılığı" iddiası güncel README ile tam uyuşmuyor:** README çekirdek için "1 runtime dependency: `fflate`" yazıyor. Çekirdek paket boyutu README'ye göre ≈89 KB JS + 9 KB CSS (gzip). [ÇELİŞKİLİ — gönderi ile README]
  - Çok genç proje: depo 28.08.2026'da açılmış, v1.0.0 02.11.2026, v1.1.0 23.11.2026; commit akışındaki tüm commit'ler tek kişiden. EVM, DCMA-14, Monte Carlo, P6 / MS Project aktarımı gibi "kurumsal" özelliklerin doğruluğu bağımsız olarak sınanmamış; README 1.290+ otomatik testten söz eder. Sözleşmeye / hakedişe esas çizelgede sonuçlar başka bir araçla çapraz denetlenmeli. [TAHMİN]
  - "100.000 görev, 60 FPS" ve "10 kat daha az token" README'nin kendi iddialarıdır; ölçüm yöntemi README'de yok. [TAHMİN — üretici iddiası]
  - 6,2k yıldıza karşılık 25 fork, üç aylık bir depo için alışılmadık bir orandır. README ayrıca varsayılan olarak kapalı, isteğe bağlı bir "GitHub takipçi / yıldız doğrulama kapısı"ndan söz eder. Yıldız sayısı tek başına olgunluk göstergesi sayılmamalı. [TAHMİN]
  - Bulut odaları geliştiricinin Firebase projesinde tutulur; hizmet sürekliliği ve veri konumu güvencesi yoktur. Gizli planlar için yerel kip ya da kendi barındırman gerekir. API anahtarının `localStorage`'da durması, aynı kaynaktaki betiklerin anahtara erişebileceği anlamına gelir. [TAHMİN — genel güvenlik değerlendirmesi]
  - README'deki rakip karşılaştırma tabloları (fiyat, paket boyutu) üreticinin kendi beyanıdır.

## Alternatifler

- Frappe Gantt — küçük, yalın SVG Gantt; README'ye göre MIT (bu kayıtta ayrıca doğrulanmadı).
- Mermaid `gantt` — metinden durağan şema; sürükleme yok (lisans bu kayıtta doğrulanmadı).
- DHTMLX Gantt, Bryntum Gantt — olgun ticari bileşenler; README'ye göre GPL / ticari ve topluluk / ticari (bu kayıtta ayrıca doğrulanmadı).

## Projelerle ilgisi

Yol haritası, üretim takvimi ya da görev bağımlılığı gösteren arayüzlerde gömülü Gantt bileşeni; "model JSON üretir, arayüz çizer" deseni için örnek.

## Keşif kaynağı

Instagram gönderisi (@reporadarai), 18.10.2026. 29.11.2026'da okundu. JSON'dan etkileşimli Gantt, sürüklenebilir zaman çizelgesi, bağımlılıklar ve kritik yol README ile uyuşuyor; "sıfır bağımlılık" ise güncel README'de "tek bağımlılık (`fflate`)" olarak geçiyor ve proje gönderiden sonra yapay zekâ yardımcısı ile bulut odalarına doğru genişlemiş.

## Kaynaklar

- [README](https://raw.githubusercontent.com/AhmadHassan-BTed/Jantt/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/AhmadHassan-BTed/Jantt/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/AhmadHassan-BTed/Jantt/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/AhmadHassan-BTed/Jantt/releases) — v1.1.0, 23.11.2026 [RESMÎ]
- [Canlı uygulama](https://ahmadhassan-bted.github.io/Jantt/) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
