# OpenWA (rmyndharis/OpenWA)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (0.x sürümleri, çok sık yayın)

| Künye | |
|---|---|
| Bağlantı | [github.com/rmyndharis/OpenWA](https://github.com/rmyndharis/OpenWA) |
| Kategori | Mesajlaşma (kendi sunucunda barındırılan, **resmî olmayan** WhatsApp API ağ geçidi) |
| Lisans | MIT |
| Ücret | Ücretsiz (bağış bağlantısı var); sunucu maliyeti sende |
| Yerel mi | Kendi sunucunda (Docker ya da Node.js 22 LTS) · `whatsapp-web.js` motoru oturum başına ≈300–500 MB RAM, `baileys` ≈30–80 MB (README) |
| Popülerlik | ≈17,5k yıldız, ≈4,1k fork (29.11.2026) |

## Ne yapar

Bir WhatsApp numarasını QR kodla bağlayıp o numara üzerinden mesaj gönderip almayı REST API, webhook ve web paneli olarak sunan ağ geçididir. Örnek (kurgusal senaryo): küçük bir iç araç, sipariş durumunu zaten haber bekleyen müşteriye iletmek için ağ geçidinin "metin gönder" uç noktasına HTTP isteği atar; gelen yanıtlar HMAC imzalı webhook ile aracın sunucusuna düşer. Çoklu oturum, medya, gruplar, kanallar, etiketler, toplu gönderim, oturuma ve sohbete göre kısıtlanabilen API anahtarları, n8n düğümleri ve yapay zekâ ajanları için isteğe bağlı MCP sunucusu (varsayılan kapalı, açılınca salt okunur 25 araç; yazma açılırsa 52) vardır. [RESMÎ — README]

**Bu resmî WhatsApp API'si değildir.** README'nin kendi ifadesiyle OpenWA, Meta'nın Cloud API'sine değil, tersine mühendislikle yazılmış istemcilere bağlanır. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Resmî WhatsApp Business Platform işletme doğrulaması, şablon onayı ve mesaj başı ücret ister; kişisel proje, iç araç ya da öğrenme amacıyla "kendi numaramdan API ile mesaj atayım" diyenler için bu yol ağırdır. OpenWA bunu tek bir Docker komutuyla, satıcıya bağlanmadan ve ücretli özellik kilidi olmadan verir. README hedef kitleyi kişisel projeler, iç araçlar, otomasyon meraklıları ve öğrenme olarak sayar; düzenlemeye tabi ortamlar için resmî API'yi önerir. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Dayandığı kütüphaneler:** iki motor, `ENGINE_TYPE` ile seçilir. Varsayılan `whatsapp-web.js` (başsız Chromium ile gerçek WhatsApp Web'i sürer); diğeri `@whiskeysockets/baileys` (çoklu cihaz WebSocket protokolünü doğrudan konuşur).
- README'nin kendi değerlendirmesi: `whatsapp-web.js` gerçek tarayıcı trafiğine benzediği için kapatılma riski daha düşük ama bellek tüketimi yüksek; `baileys` hafif ama WhatsApp'ın parmak izini çıkarması daha kolay, risk daha yüksek.
- Yığın: NestJS 11, TypeScript, TypeORM; veritabanı SQLite (ayarsız) ya da PostgreSQL; medya deposu yerel disk ya da S3 / MinIO; isteğe bağlı Redis (kuyruk, hız sınırı, WebSocket yayını). Bunlar kod değiştirmeden ayarla seçilir.
- Panel React ile yazılmış, API imajına gömülü ve aynı porttan (2785) sunulur. İlk açılışta yönetici API anahtarı üretilir.
- Gönderim temposu: `SEND_PACING_ENABLED` (varsayılan **kapalı**) oturum yaşına göre büyüyen günlük üst sınır, yeni sohbetlere ayrı sınır ve art arda hata kesicisi getirir. README bunları "garanti değil, korkuluk" diye niteler.
- Üretim imajında Node süreci root olarak çalışmaz; Docker soketi uygulamaya doğrudan verilmez (isteğe bağlı soket vekili). README, vekil açıldığında ele geçirilmiş bir API kapsayıcısının yine de ana makinede root'a eşdeğer olacağını açıkça yazar.

## Kurulum / kullanım

```bash
git clone https://github.com/rmyndharis/OpenWA.git
cd OpenWA
docker compose -f docker-compose.dev.yml up -d

# Panel: http://localhost:2785
# API: http://localhost:2785/api
# Swagger: http://localhost:2785/api/docs
```

İlk açılışta üretilen yönetici anahtarı `docker exec openwa-api cat /app/data/.api-key` ile okunur ve isteklerde `X-API-Key` başlığında kullanılır. Üretim için kökteki `docker-compose.yml` ve `postgres` / `redis` / `minio` / `full` profilleri vardır; hazır imaj `ghcr.io/rmyndharis/openwa` (linux/amd64 ve arm64). Kaynaktan çalıştırma: `npm ci` ve `npm run dev` (Linux'ta glibc 2.34+).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kaybetmeyi göze alabileceğin **ayrı bir numarayla** kişisel otomasyon, iç bildirim, öğrenme; zaten senden haber bekleyen kişilere yanıt ve bildirim; WhatsApp ağ geçidi mimarisini (motor soyutlaması, kapsamlı anahtar, webhook imzası) örnek olarak incelemek.
- **İşe yaramaz / sınırlar:**
  - **WhatsApp koşullarına aykırıdır, numara kapatılabilir.** Resmî olmayan istemciyle otomasyon WhatsApp Hizmet Şartları'na aykırıdır; README "kısıtlama ya da kapatma riski her zaman sıfırdan büyüktür, kod kalitesi bunu sıfırlayamaz" der ve asıl kişisel ya da iş numarasının bağlanmamasını ister. Kapatılan numarayı proje geri açtıramaz. [RESMÎ — README]
  - **"Güvenli gönderim" ayarları garanti değildir.** Isınma, tempo ve vekil sunucu önerileri riski azaltmayı hedefler; kapatılmayı önlediğine dair bağımsız kanıt yoktur. [RESMÎ — README + TAHMİN]
  - **Toplu / izinsiz mesaj spam'dir.** Toplu gönderim özelliği vardır, ama tanımadığın numaralara ilk mesajı topluca atmak hem README'ye göre en hızlı kısıtlanma yoludur hem de hukuken sorunludur: Türkiye'de ticari elektronik ileti önceden onay ve İYS kaydı ister (6563 sayılı Kanun); telefon numarası ve mesaj içeriği kişisel veridir (KVKK). Bunlar araçtan bağımsız, gönderenin sorumluluğudur. [TAHMİN — genel hukuki çerçeve, hukuki görüş değildir]
  - **Uyum gereken işte kullanılmaz.** README sağlık, finans, büyük ölçekli ticari mesajlaşma ve AB kullanıcılarına dokunan işler için OpenWA'yı "onaylı değil" sayıp resmî Cloud API'ye yönlendirir. Giriş kodu gibi kritik akışlar yalnız buna bağlanmamalıdır.
  - Platform davranışları: yeni kişiye atılan ilk mesaj bazen hiç ulaşmaz (API yine "başarılı" döner); bazı hesaplarda cihaz bağlama geçiş anahtarı (passkey) adımına takılır ve iki motor da bunu aşamaz. [RESMÎ — README]
  - WhatsApp protokolü değişince dayandığı kütüphaneler ve dolayısıyla ağ geçidi bozulabilir. [TAHMİN]
  - Genç proje: depo Şubat 2026'da açılmış, sürüm 0.33.0 (29.11.2026); commit akışındaki son 20 commit tek bakımcıdan. Yıldız sayısı yüksek olsa da 0.x sürümlerinde arayüz değişebilir.
  - MCP uç noktası kimlik doğrulayan bir vekil olmadan internete açılmamalıdır (README; OAuth 2.1 henüz yok).

## Alternatifler

- **WhatsApp Business Platform (Cloud API)** — resmî ve koşullara uygun tek yol; işletme doğrulaması ve mesaj başı ücret ister. Depoda: [API → WhatsApp](../../API/Mesajlasma/WhatsApp.md), [Rehberler → Mesajlaşma Altyapıları](../../Rehberler/Mesajlasma-Altyapilari/) (02 · WhatsApp Business API sayfası).
- [WA-AKG](wa-akg.md) — aynı fikrin yalnız Baileys'e dayanan, Next.js tabanlı daha küçük örneği (MIT).
- [Evolution API](evolution-api.md) — benzer ağ geçidi; Apache-2.0 + ek koşullar (logo/telif koruma, kullanım bildirimi); resmî Cloud API desteği de var. WAHA — benzer resmî olmayan ağ geçidi (lisans bu kayıtta doğrulanmadı). Resmî olmayan kipte aynı riskleri taşırlar.
- Doğrudan `whatsapp-web.js` ya da Baileys — ağ geçidi katmanı olmadan kütüphane olarak (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Mesajlaşma kanalı ekleyen iç araçlar ve ajan projeleri için başvuru: motoru soyutlayan mimari, oturuma ve sohbete göre kısıtlı API anahtarı ve salt okunur varsayılanlı MCP yüzeyi iyi tasarım örnekleridir; gerçek müşteriye dönük işte resmî API seçilir.

## Keşif kaynağı

Instagram gönderisi (@mahanaicoach), 26.11.2026; videoda README görünüyor. 29.11.2026'da okundu. Gönderideki tanım ("ücretsiz, açık kaynak, satıcıya bağımlılık olmadan tam denetim") README'nin açılış cümlesiyle birebir örtüşüyor; README'nin hemen ardından gelen "resmî değil, numara kapatılabilir" uyarısı ise bu tanımın ayrılmaz parçasıdır.

## Kaynaklar

- [OpenWA GitHub README](https://raw.githubusercontent.com/rmyndharis/OpenWA/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/rmyndharis/OpenWA/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/rmyndharis/OpenWA/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/rmyndharis/OpenWA/releases) — v0.33.0, 29.11.2026 [RESMÎ]
- [Risk yönetimi belgesi (docs/16)](https://github.com/rmyndharis/OpenWA/blob/main/docs/16-risk-management.md) — README'nin atıf yaptığı bakımcı tarafı risk analizi; bu kayıtta ayrıca okunmadı [RESMÎ]
- [WhatsApp Cloud API belgeleri](https://developers.facebook.com/docs/whatsapp/cloud-api) — resmî yol [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
