# Pi Bot (w01fb0ss/PiBot)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: beta (v0.1.x; README v0.1.0'ı "ilk genel beta" diye tanıtıyor)

| Künye | |
|---|---|
| Bağlantı | [github.com/w01fb0ss/PiBot](https://github.com/w01fb0ss/PiBot) |
| Kategori | Ajan araçları (masaüstünde çok ajanlı, onaylı çalışan yapay zekâ ekibi) |
| Lisans | Apache-2.0 |
| Ücret | Ücretsiz (model kullanımı kendi API anahtarın / aboneliğinle ya da yerel modelle) |
| Yerel mi | Yerel öncelikli · macOS 13+, Windows 10 / 11, 64 bit Linux masaüstü uygulaması + Android uygulaması; model Ollama ile yerelde ya da seçtiğin sağlayıcıda |
| Popülerlik | ≈740 yıldız, 105 fork (29.11.2026) |

## Ne yapar

Kendi bilgisayarında çalışan, adlandırılmış "Bot"lardan oluşan bir ekip kurmanı sağlayan masaüstü uygulamasıdır. Her Bot'un adı, rolü (geliştirici, araştırmacı, yazar, çevirmen…), modeli, yetenekleri, izinleri ve hafızası ayrıdır. Bir Bot'la birebir yazışabilir ya da birkaçını grup sohbetine koyabilirsin; Bot'lar plan yapar, komut çalıştırır, dosya düzenler, web'de gezer ve bilgisayarı kullanır, riskli her adım onayını bekler. Örnek (kurgusal senaryo): bir çalışma klasörü verip araştırmacı, yazar ve çevirmen Bot'larını aynı gruba koyarsın; koordinatör işi adımlara böler, planı sana onaylatır, adımları üyelere dağıtır ve sonuçları toplar; yapılan her dosya değişikliği listelenir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Tek bir sohbet ajanına her işi yaptırmak yerine rolleri ayırmak ve ajanların bilgisayardaki işlemlerini tek bir izin / onay mekanizmasından geçirmek. Sohbetler, dosyalar, hafıza ve anahtarlar yerelde kalır; istemleri yalnız seçilen model sağlayıcısı görür. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Ajan çekirdeği **pi**'dir; npm bağımlılığı olarak sabitlenmiş ve yalnız `packages/agent` içinde kullanılır. "Beyin" Electron'a bağımlı değildir, aynı kod arayüzsüz (headless) de çalışır.
- Depo düzeni: `apps/desktop` (Electron), `apps/mobile` (Android; React Native + Expo), `apps/relay` (telefon ve runner bağlantıları için aktarıcı; Cloudflare Worker), `apps/runner` ve `apps/cli` (arayüzsüz çalıştırıcı ve komut satırı), `apps/plugins` (MCP / skill eklentileri).
- Grup sohbetinde bir koordinatör planlar, adımları üyelere verir, sonuçları toplar; plan yürütülmeden önce kullanıcı onaylar.
- Her araç çağrısı tek bir politika motorundan geçer; komutlar kum havuzunda (`@anthropic-ai/sandbox-runtime`) çalışır; onaylar, komutlar ve dışarı gönderilen her şey denetim günlüğüne yazılır.
- Bot'lar seçtiğin klasörlerde çalışır; değişiklikler listelenir ve incelenebilir, macOS'ta otomatik kontrol noktalarından geri yüklenebilir.
- Rutinler: zamanlanmış, klasör tetiklemeli ve bağlantı tetiklemeli görevler. Bağlantılar: uygulamalar, MCP sunucuları, skill'ler, bilgi tabanları. Editörlerden ACP üzerinden kullanım.
- Modeller: Ollama (yerel), OpenRouter, kendi API anahtarların, desteklenen abonelik girişleri.
- Telemetri yok; README'ye göre Pi Bot'un kendi sunucuları sohbet ve dosyaları almaz. Model sağlayıcısı dışında yalnız güncelleme denetimi, Bot'ların kullandığı siteler / aramalar ve senin açtığın özellikler (telefon, runner, bağlantılar) için dışarı bağlanır; tam liste `docs/privacy` altında.

## Kurulum / kullanım

Masaüstü uygulaması pibot.space üzerinden indirilir; ardından depodaki "Getting started" kılavuzu izlenir.

```sh
# Kaynaktan derleme (Node sürümü .nvmrc'den, pnpm 12)
git clone https://github.com/w01fb0ss/PiBot.git
cd PiBot
nvm use
pnpm install
pnpm dev        # start the desktop app in development
```

Geliştirme verisini kurulu sürümden ayırmak için `PIBOT_DATA_DIR` ortam değişkeni kullanılır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Araştırma / yazma / çeviri / kod gibi rolleri ayrı ajanlara bölüp onaylı çalıştırmak; yerel modelle (Ollama) veriyi makinede tutmak; işleri telefondan onaylamak.
- **İşe yaramaz / sınırlar:**
  - Çok genç proje: depo 21.11.2026'da açılmış (bu kayıt yazılırken 8 günlük), ilk genel beta v0.1.0 28.11.2026. ≈740 yıldız bu yaş için hızlı bir artış; olgunluk göstergesi değil.
  - Son 20 commit'in 17'si tek hesaptan; fiilen tek bakımcı.
  - Ajanlar komut çalıştırır, dosya değiştirir ve bilgisayarı kullanır. Kum havuzu ve onay mekanizması README'nin beyanıdır; bağımsız güvenlik incelemesi bulunamadı. Otomatik kontrol noktasından geri yükleme yalnız macOS'ta.
  - "Yerel öncelikli" olması her şeyin yerelde kaldığı anlamına gelmez: bulut modeli seçersen istemler o sağlayıcıya gider; telefon / runner bağlantısı bir aktarıcı (relay) kullanır (kendin barındırabilirsin).
  - "Desteklenen abonelik girişleri"nin hangi sağlayıcıları kapsadığı ve bunların ilgili sağlayıcının kullanım koşullarına uygunluğu README'de açıklanmıyor; kullanmadan önce sağlayıcının koşullarına bakmak gerekir. [TAHMİN — genel uyarı]
  - Windows / Linux paketlerinin imza durumu README'de geçmiyor.
  - Android dışında mobil (iOS) uygulama README'de yok.

## Alternatifler

- [PI-Desktop](pi-desktop.md) — aynı Pi çekirdeği üstünde, kodlama odaklı ve eklentili çalışma alanı; LGPL-3.0.
- [go-bot](go-bot.md) — masaüstünde değil, Docker'da kendi sunucunda çalışan tek kişisel ajan; MIT.
- [pi-agent-computer-use](pi-agent-computer-use.md) — yalnız "bilgisayar kullanma" yeteneğini Pi'ye ekleyen Windows eklentisi; MIT.

## Projelerle ilgisi

Çok ajanlı uygulama tasarlayanlar için desen: koordinatör + rol sahibi üyeler, tek politika motoru, kum havuzunda komut ve denetim günlüğü. Ajana bilgisayar yerine gerçek telefonu kullandıran ayrı bir kayıt: [phone-harness](phone-harness.md).

## Keşif kaynağı

Instagram gönderisi (@githubsignals), 22.11.2026. 29.11.2026'da okundu. Gönderideki iddialar (farklı rollerde ajanların grup sohbeti; dosya, tarayıcı ve uygulamalarda onaylı iş; yerel öncelikli; macOS, Windows, Linux, Android) README ile örtüşüyor.

## Kaynaklar

- [Pi Bot GitHub README](https://raw.githubusercontent.com/w01fb0ss/PiBot/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/w01fb0ss/PiBot/main/LICENSE) — Apache-2.0 [RESMÎ]
- [Commit akışı](https://github.com/w01fb0ss/PiBot/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/w01fb0ss/PiBot/releases) — v0.1.1, 29.11.2026; v0.1.0, 28.11.2026; 0.0.3, 22.11.2026 [RESMÎ]
- [Proje sitesi](https://pibot.space) — indirme ve kılavuzlar; bu kayıtta okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
