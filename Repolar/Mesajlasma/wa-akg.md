# WA-AKG (mrifqidaffaaditya/WA-AKG)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/mrifqidaffaaditya/WA-AKG](https://github.com/mrifqidaffaaditya/WA-AKG) |
| Kategori | Mesajlaşma (kendi sunucunda barındırılan, **resmî olmayan** WhatsApp ağ geçidi ve otomasyon paneli) |
| Lisans | MIT |
| Ücret | Ücretsiz; sunucu maliyeti sende (çıkartma aracındaki arka plan silme, üçüncü taraf `remove.bg` hizmetine bağlanır) |
| Yerel mi | Kendi sunucunda · Node.js 20+ (22 önerilir), MySQL ya da PostgreSQL, PM2; Docker Compose seçeneği var |
| Popülerlik | ≈920 yıldız, ≈275 fork (29.11.2026) |

## Ne yapar

Bir ya da birden çok WhatsApp hesabını QR kodla bağlayıp REST API ve web paneli üzerinden yönetmeyi sağlar. Örnek (kurgusal senaryo): bir destek ekibi iki numarayı panele bağlar; "çalışma saatleri" anahtar kelimesine otomatik yanıt tanımlar, gelen her mesaj webhook ile bir n8n iş akışına düşer ve akış kayıt açar. Özellikler: çoklu oturum, medya destekli zamanlanmış mesaj, toplu yayın (broadcast), anahtar kelimeye göre otomatik yanıt (grup / özel / hepsi), beyaz ve kara liste, webhook, kişi yönetimi, çıkartma üretici, `/docs` altında Swagger arayüzü (README "109+ uç nokta" diyor), İngilizce / Endonezce / Brezilya Portekizcesi panel ve resmî n8n topluluk düğümleri (`n8n-nodes-wa-akg`: eylem + tetikleyici). [RESMÎ — README]

**Bu resmî WhatsApp API'si değildir**; hesap, tersine mühendislikle yazılmış Baileys kütüphanesi üzerinden bağlanır.

## Ne çözer (ne için yazıldı)

WhatsApp numarasını programlanabilir bir REST API'ye çevirip bot, otomasyon ya da müşteri hizmetleri geçidi kurmak isteyenlere hazır panel ve API verir; n8n ile kod yazmadan iş akışı kurulabilir. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Dayandığı kütüphane:** yalnız `@whiskeysockets/baileys` (WhatsApp'ın çoklu cihaz WebSocket protokolünü doğrudan konuşur; tarayıcı çalıştırmaz).
- Yığın: Next.js 16, React, TypeScript, Prisma; veritabanı MySQL ya da PostgreSQL.
- Akış: uygulama → REST API → ağ geçidi → Baileys → WhatsApp sunucusu; gelen olaylar veritabanına yazılır ve tanımlı webhook adresine iletilir.
- Güvenlik: `X-API-Key` başlığı, üç rol (`SUPERADMIN`, `STAFF`, `USER`), bcrypt ile parola özeti, `AUTH_SECRET` ile imzalı oturum belirteci, kritik uç noktalarda Zod doğrulaması.
- "Safe Broadcast": toplu yayında mesajlar arasına rastgele 10–30 saniye gecikme ve parti parti gönderim. README bunu "anti-ban mekanizması" diye adlandırır.

## Kurulum / kullanım

```bash
git clone https://github.com/mrifqidaffaaditya/WA-AKG.git
cd WA-AKG
npm install

cp .env.example .env
# .env içinde DATABASE_URL, AUTH_SECRET, PORT vb. doldurulur

npm run db:push
npm run make-admin admin@example.com password123   # README'deki örnek değerler; kendi güçlü parolanı kullan

npm run dev
```

Üretim için README PM2'yi önerir (`./start.sh` ya da `npm run build` + `pm2 start ecosystem.config.js`); alternatif olarak `docker compose up -d` MySQL ile birlikte ayağa kaldırır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kaybetmeyi göze alabileceğin ayrı bir numarayla iç bildirim, otomatik yanıt ve n8n akışı denemek; zaten yazışmayı bekleyen, izin vermiş kişilerle sınırlı kullanım.
- **İşe yaramaz / sınırlar:**
  - **WhatsApp koşullarına aykırıdır, numara kapatılabilir.** Resmî olmayan istemciyle otomasyon WhatsApp Hizmet Şartları'na aykırıdır. README'de buna dair bir uyarı ya da sorumluluk reddi **yoktur**; riskin anlatılmaması riskin olmadığı anlamına gelmez. Baileys doğrudan protokol konuştuğu için tarayıcı tabanlı istemcilere göre daha kolay tespit edildiği, benzer bir projenin ([OpenWA](openwa.md)) README'sinde açıkça yazılıdır. [3. TARAF + TAHMİN]
  - **"Anti-ban" bir garanti değildir.** Rastgele 10–30 sn gecikme yalnızca gönderim hızını insan temposuna yaklaştırır; WhatsApp'ın kötüye kullanım tespiti alıcı şikâyetlerine, tanımadığın numaralara ilk mesaja ve hesabın geçmişine de bakar. Kapatılmayı önlediğine dair README'de ölçüm, bağımsız doğrulama da yoktur. [TAHMİN]
  - **Toplu / izinsiz mesaj spam'dir ve mevzuat sorunudur.** Türkiye'de ticari elektronik ileti önceden onay ve İYS kaydı ister (6563 sayılı Kanun); telefon numarası ve mesaj içeriği kişisel veridir, bunları kendi veritabanında tutan kişi KVKK bakımından veri sorumlusu konumuna gelebilir. Gecikme eklemek izinsiz gönderimi hukuka uygun hâle getirmez. [TAHMİN — genel hukuki çerçeve, hukuki görüş değildir]
  - README'nin kendi uyarısı: durum (status / hikâye) güncelleme uç noktası sorunludur, üretimde kullanılmamalıdır. [RESMÎ — README]
  - README'de "sınırsız hesap", "kurumsal", "yüksek hız, kararlı ve güvenli" gibi ifadeler pazarlama dilidir; ölçüm verilmemiştir. [TAHMİN]
  - Genç ve tek bakımcılı proje: depo Ocak 2026'da açılmış, commit akışındaki son 20 commit tek kişiden; sürüm v1.7.1 (23.11.2026). Bağımsız güvenlik denetimi bulunamadı. WhatsApp protokolü değişince Baileys ve dolayısıyla ağ geçidi bozulabilir.
  - Paneli internete açıyorsan hesapların tüm yazışmaları o sunucudadır; sunucu güvenliği senin sorumluluğundadır.

## Alternatifler

- **WhatsApp Business Platform (Cloud API)** — resmî ve koşullara uygun tek yol; işletme doğrulaması ve mesaj başı ücret ister. Depoda: [API → WhatsApp](../../API/Mesajlasma/WhatsApp.md), [Rehberler → Mesajlaşma Altyapıları](../../Rehberler/Mesajlasma-Altyapilari/) (02 · WhatsApp Business API sayfası; İYS ve 6563 için 04 · SMS Hizmetleri sayfası).
- [OpenWA](openwa.md) — iki motorlu (whatsapp-web.js / Baileys), riskleri README'sinde ayrıntılı anlatan daha büyük proje (MIT).
- [Evolution API](evolution-api.md) — benzer ağ geçidi; Apache-2.0 + ek koşullar. WAHA — benzer resmî olmayan ağ geçidi (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

n8n gibi iş akışı araçlarına mesajlaşma kanalı bağlayan denemeler için örnek; müşteriye dönük ya da ticari gönderimde resmî API ve izin yönetimi gerekir.

## Keşif kaynağı

Instagram gönderisi (@ikramrana.ai), 15.09.2026. 29.11.2026'da okundu. Gönderideki iddialar (kendi ağ geçidin ve paneli, çoklu hesap, gecikmeli "anti-ban" toplu yayın, zamanlama, n8n entegrasyonu) README ile örtüşüyor; "anti-ban" README'nin kendi sözüdür ve kanıtlanmış bir koruma değildir.

## Kaynaklar

- [WA-AKG GitHub README](https://raw.githubusercontent.com/mrifqidaffaaditya/WA-AKG/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/mrifqidaffaaditya/WA-AKG/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/mrifqidaffaaditya/WA-AKG/commits/main.atom) — son commit 23.11.2026 [RESMÎ]
- [Sürümler](https://github.com/mrifqidaffaaditya/WA-AKG/releases) — v1.7.1, 23.11.2026 [RESMÎ]
- [n8n-nodes-wa-akg (npm)](https://www.npmjs.com/package/n8n-nodes-wa-akg) — README'nin bağlantı verdiği n8n düğümleri; bu kayıtta ayrıca incelenmedi [RESMÎ]
- [OpenWA README — motorların risk karşılaştırması](https://raw.githubusercontent.com/rmyndharis/OpenWA/main/README.md) [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
