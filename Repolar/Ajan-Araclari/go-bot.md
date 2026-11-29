# go-bot (xyc999-ai/go-bot)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif, çok erken sürüm (v0.0.5)

| Künye | |
|---|---|
| Bağlantı | [github.com/xyc999-ai/go-bot](https://github.com/xyc999-ai/go-bot) |
| Kategori | Ajan araçları (kendi sunucunda çalışan kişisel yapay zekâ ajanı) |
| Lisans | MIT (paketlenen üçüncü taraf bileşenler ayrı lisanslı; bkz. `THIRD_PARTY_NOTICES.md`) |
| Ücret | Ücretsiz (model, arama ve görsel API'leri kendi hesabından; bulut kurulumunda altyapı ücreti) |
| Yerel mi | Kendi makinende Docker ile (AMD64 / ARM64) ya da Alibaba Cloud ECI'de · istemciler: Web, macOS, Windows, Android, iOS; model dışarıdaki bir API'den çağrılır |
| Popülerlik | ≈870 yıldız, 30 fork (29.11.2026) |

## Ne yapar

Go ile yazılmış bir ajan çalıştırma sistemi ("Harness") ve kendi barındırdığın kişisel ajandır; README kendini Meta Muse, OpenAI dots ve Grok Bot'a açık kaynak alternatif olarak tanıtır. Chromium ile sayfalarda gezer, form doldurur, ekran görüntüsü alır; Word, PowerPoint ve Excel dosyalarını okur, oluşturur, düzenler ve indirilebilir ek olarak verir; metinden ya da referans görselden görsel üretir; hesap başına tercih ve not saklar, gerektiğinde geçmiş konuşmalarda arar; zamanlanmış görev çalıştırır. Örnek (README'deki tanıtım kaydı): ajan bir sektör raporundaki verileri Chromium'da doğrular, ardından OfficeCLI ile bir Word özeti ve üç slaytlık bir PowerPoint hazırlayıp isteğe göre düzeltir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Kapalı kişisel ajan ürünlerinin yaptığını, modeli kendin seçerek ve veriyi kendi makinende / kendi bulut hesabında tutarak yapmak. Ekipler için de bir temel sunar: Alibaba Cloud ECI üstünde her hesaba ayrı bir "Host" verilerek kendi kişisel ajan ürününü kurmak; arayüzü HTTP + SSE API'siyle kendin yazmak. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Üç parça: **Controller** (Web arayüzünü ve HTTP API'yi sunar, Host'ları yönetir, HTTP/SSE iletir), **Redis** (hesaplar, ayarlar, Host durumu), **Host** (Go ajanını çalıştırır; model sağlayıcısını doğrudan çağırır; araçları, oturum günlüklerini, hafızayı, zamanlamaları, ekleri ve çalışma alanını yönetir).
- Her hesabın kendi Host'u vardır; hesap açılınca ayrı bir Docker konteyneri olarak başlar. Yerel Docker'da veri hesaba ait adlandırılmış birimde (`/root/harness`) kalır; "Stop Host" konteyneri durdurur, dosyaları saklar.
- Host imajında Chromium, Python, Node.js ve belge ortamı bulunur. Yeni hesaplara **agent-browser** (tarayıcı otomasyonu) ve **OfficeCLI** (Word / PowerPoint / Excel) eklentileri kendiliğinden kurulur; ilk kurulum ağ erişimi ister.
- Model: "OpenAI Responses" ya da "Anthropic Messages" protokolüyle uç nokta adresi + API anahtarı + en az bir model kimliği girilir.
- Web araması ayrı bir sağlayıcı ister (DeepSeek, Zhipu, Doubao, Tavily, Brave Search, Firecrawl; Keenable anahtarsız). Görsel üretimi ve öteki Gemini medya yetenekleri için eklenti pazarından **Gemini API CLI** kurulup kendi anahtarı girilir.
- **Proaktif yardım** varsayılan olarak kapalıdır; açılırsa ajan kendi başına araştırıp bulduklarını ana sohbete yazar ve bunu senin model / servis kotandan harcar.
- Eklentiler ayrı depoda (`go-bot-plugins`) yayımlanır; çekirdek Go'da kalır, eklentiler Cordis tabanlı ayrı bir çalışma zamanında koşar.
- Üst kaynaklar: Go uygulaması DeepSeek Harness'e dayanır; hafıza tasarımı Hermes Agent'tan esinlenmiştir.

## Kurulum / kullanım

Gerekenler: Docker Engine ya da Docker Desktop (Compose eklentisiyle), curl ve Bash. Kaynak kodu indirmek ya da Go kurmak gerekmez.

```sh
curl -fsSL https://raw.githubusercontent.com/xyc999-ai/go-bot/main/scripts/install.sh | bash
cd go-bot
docker compose up -d
```

Sonra tarayıcıdan `http://127.0.0.1:8080` açılır (ya da macOS / Windows masaüstü istemcisi kurulur), adla bir hesap oluşturulur ve **Model settings** bölümünde model tanımlanır. Telefondan erişim için README Tailscale'i anlatır:

```sh
tailscale serve --bg --http=8081 http://127.0.0.1:8080
```

Not: ilk komut internetten indirilen bir betiği doğrudan kabukta çalıştırır; çalıştırmadan önce betiği okumak iyi bir alışkanlıktır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Araştırma + belge üretimi (Word / PowerPoint / Excel) işlerini kendi makinendeki bir ajana yaptırmak; hazır HTTP/SSE API üstüne kendi sohbet arayüzünü yazmak; Go ile ajan çalıştırma sistemi mimarisini incelemek.
- **İşe yaramaz / sınırlar:**
  - Çok genç proje: depo 15.11.2026'da açılmış, ilk sürüm v0.0.1 17.11.2026, on iki günde beş sürüm. Son 20 commit'in 18'i tek hesaptan.
  - **Kimlik doğrulama yok:** hesap yalnızca bir adla açılır; README Controller'ı kurumun kendi kimlik doğrulamalı erişim katmanının arkasında tutmayı söyler. Controller'ı doğrudan internete açmak, ajanın tarayıcısına, dosyalarına ve kayıtlı API anahtarlarına erişim vermek demektir.
  - Model yerelde çalışmaz; "kendi sunucunda" olan ajan ve verisidir. İstemler ve belge içerikleri seçtiğin model sağlayıcısına gider.
  - Görsel üretimi çekirdekte değil, ayrı eklenti + ayrı Google API anahtarı gerektirir.
  - Bulut tarafı yalnız Alibaba Cloud ECI için hazırlanmış; önbellek ve örnekler ücretlidir, kullanılmayan Host'u durdurmak gerekir.
  - iOS istemcisi tanıtım kayıtlarında geçiyor, ama indirme rozetleri yalnız macOS, Windows ve Android için; iOS dağıtımı README'de anlatılmıyor.
  - Masaüstü / Android paketlerinin imza durumu README'de geçmiyor.
  - Karşılaştırıldığı kapalı ürünlerle eşdeğerlik README'nin kendi iddiasıdır; bağımsız karşılaştırma bulunamadı.

## Alternatifler

- [Pi Bot](pibot.md) — sunucu yerine masaüstünde çalışan çok ajanlı ekip; Apache-2.0.
- Hermes Agent (NousResearch) — hafıza tasarımına esin veren kişisel ajan (lisans bu kayıtta doğrulanmadı).
- DeepSeek Harness — bu projenin dayandığı üst proje (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Çok kullanıcılı ajan servisi tasarlayanlar için desen: hafif bir denetleyici + kullanıcı başına yalıtılmış konteyner (Host) + HTTP/SSE üzerinden ince istemciler.

## Keşif kaynağı

Instagram gönderisi (@githubsignals), 21.11.2026. 29.11.2026'da okundu. Gönderideki iddialar (Go ile yazılmış, Docker'da kendi sunucunda, Chromium ile web gezme, Word / PowerPoint düzenleme, görsel üretme, oturumlar arası hafıza) README ile örtüşüyor; yalnız görsel üretimi ayrı bir eklenti ve API anahtarı gerektiriyor.

## Kaynaklar

- [go-bot GitHub README](https://raw.githubusercontent.com/xyc999-ai/go-bot/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/xyc999-ai/go-bot/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/xyc999-ai/go-bot/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/xyc999-ai/go-bot/releases) — v0.0.5, 29.11.2026; v0.0.1, 17.11.2026 [RESMÎ]
- [Eklenti deposu](https://github.com/xyc999-ai/go-bot-plugins) — bu kayıtta okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
