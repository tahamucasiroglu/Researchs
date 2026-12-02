# Evolution API (evolution-foundation/evolution-api)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (v2.3.8, 23.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/evolution-foundation/evolution-api](https://github.com/evolution-foundation/evolution-api) (eski adres `EvolutionAPI/evolution-api` buraya yönlenir) |
| Kategori | Mesajlaşma (kendi sunucunda barındırılan WhatsApp API'si; **resmî olmayan** Baileys kipi + resmî Cloud API kipi) |
| Lisans | Apache-2.0 + **ek koşullar** (logo / telif bilgisini koruma, kullanım bildirimi; aksi hâlde ticari lisans gerekebilir) |
| Ücret | Ücretsiz; sunucu maliyeti sende. Cloud API kipinde Meta'nın mesaj başı ücreti, ses-metin dönüşümünde OpenAI API ücreti sende |
| Yerel mi | Kendi sunucunda (Node.js 20+ ya da Docker) · PostgreSQL veya MySQL, önerilen Redis |
| Popülerlik | ≈10,2k yıldız, ≈7,5k fork (02.12.2026) |

## Ne yapar

Bir ya da daha çok WhatsApp numarasını "instance" olarak bağlayıp mesaj gönderip almayı REST API ve olaylar (webhook, WebSocket, kuyruk) olarak sunar. Örnek (kurgusal senaryo): bir n8n akışı, form dolduran ve bildirim almayı kabul etmiş kişiye Evolution API'nin mesaj gönderme uç noktasıyla "başvurunuz alındı" yazar; kişinin sesli yanıtı gelince OpenAI entegrasyonu sesi metne çevirir ve Chatwoot'taki müşteri hizmetleri ekranına düşer. [RESMÎ — README; senaryo TAHMİN]

İki bağlantı türü vardır:

- **WhatsApp API — Baileys:** WhatsApp Web protokolünü konuşan Baileys kütüphanesine dayanan ücretsiz kip; numara QR kodla bağlanır. **Resmî değildir.** README yalnızca "web sürümüne dayandığı için resmî API'lere göre sınırlamaları olabilir" der; hesap kapatma riskinden söz etmez.
- **WhatsApp Cloud API:** Meta'nın resmî API'si; yüksek hacimli işletmeler için, Meta politikalarına uyum ve mesaj başı ücret gerektirir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

WhatsApp'ı CRM, sohbet botu ve otomasyon araçlarına tek bir API arkasından bağlamak; aynı uygulama kodunu hem ücretsiz (resmî olmayan) hem resmî bağlantıyla çalıştırabilmek. Proje CodeChat'in WhatsApp API'sinden doğmuş; Evolution Foundation ekosisteminin (ör. Evo CRM Community) mesajlaşma motorudur. [RESMÎ — README] Alan adı ve destek adresi `.com.br` olduğundan ekip Brezilya merkezli görünüyor. [TAHMİN]

## Nasıl çalışır

[RESMÎ — README]

- Yığın: Node.js 20+, TypeScript 5+, Express.js; veritabanı Prisma ORM ile PostgreSQL ya da MySQL.
- Kanal katmanı: Baileys ya da Cloud API. Sohbet botu entegrasyonları: Typebot, Chatwoot, OpenAI, Dify, Flowise, n8n. Olay entegrasyonları: WebSocket (Socket.io), RabbitMQ, Apache Kafka, Amazon SQS, NATS, Pusher. Medya: yerel disk ya da S3 / MinIO.
- Kimlik doğrulama: `apikey` başlığındaki genel API anahtarı, instance'a özel token'lar, harici entegrasyonlar için webhook imza doğrulaması.
- Sesli mesajı metne çevirme isteğe bağlıdır ve **OpenAI üzerinden** yapılır; yani ses dosyası OpenAI'a gönderilir, yerel değildir.
- **Telemetri:** README'ye göre proje anonim kullanım verisi (kullanılan rotalar, en çok erişilen rotalar, API sürümü) toplar; "hassas ya da kişisel veri toplanmaz" der. Kapatma yolu README'de anlatılmıyor.

## Kurulum / kullanım

README'deki gibi:

```bash
git clone git@github.com:evolution-foundation/evolution-api.git
cd evolution-api
npm install
cp .env.example .env
# .env içinde veritabanı, Redis ve API anahtarını düzenle

export DATABASE_PROVIDER=postgresql  # ya da mysql
npm run db:generate
npm run db:deploy

npm run dev:server        # geliştirme
npm run build && npm run start:prod   # üretim
```

Docker ile:

```bash
docker pull evoapicloud/evolution-api:latest
docker run -p 8080:8080 --env-file .env evoapicloud/evolution-api:latest
```

Ayrıntılı belgeler: [docs.evolutionfoundation.com.br](https://docs.evolutionfoundation.com.br).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Chatwoot / Typebot / n8n / Dify ile WhatsApp'ı bağlayan iç araçlar ve botlar; kaybetmeyi göze alabileceğin **ayrı bir numarayla** deneme ve öğrenme; aynı entegrasyonu sonra resmî Cloud API'ye taşımak isteyen projeler (iki kip aynı API arkasında).
- **İşe yaramaz / sınırlar:**
  - **Baileys kipi WhatsApp koşullarına aykırıdır, numara kapatılabilir.** Resmî olmayan istemciyle otomasyon WhatsApp Hizmet Şartları'na aykırıdır; README bu riski açıkça yazmaz, ama riskin anlatılmaması olmadığı anlamına gelmez. Asıl kişisel ya da iş numaranı bağlama; yedek numara kullan. Kapatılan numarayı proje geri açtıramaz. [TAHMİN + 3. TARAF — [OpenWA](openwa.md) README'sindeki Baileys risk değerlendirmesi]
  - **Toplu / izinsiz mesaj spam'dir.** Türkiye'de ticari elektronik ileti önceden onay ve İYS kaydı ister (6563 sayılı Kanun); telefon numarası, mesaj ve ses kaydı kişisel veridir (KVKK). Ses kayıtlarını OpenAI'a göndermek ayrıca yurt dışına veri aktarımı demektir. Bunlar araçtan bağımsız, gönderenin sorumluluğudur. [TAHMİN — genel hukuki çerçeve, hukuki görüş değildir]
  - **Lisans saf Apache-2.0 değildir:** ön yüz bileşenlerini kullanırken logo / telif bilgisi kaldırılamaz; Evolution API'yi kapalı kaynak dahil herhangi bir projede kullanıyorsan sistem içinde (yöneticilerin görebileceği belge ya da ayar sayfasında) Evolution API kullanıldığını bildirmen gerekir; aksi hâlde üretici ticari lisans isteyebilir. "Evolution API" adı tescilli marka olarak korunur (TRADEMARKS.md). GitHub lisansı "Other" olarak gösterir. [RESMÎ — LICENSE]
  - Telemetri varsayılan olarak açık görünüyor; kendi sunucunda bile kullanım verisi geliştiriciye gider. [RESMÎ — README + TAHMİN (varsayılan durum)]
  - Kurulum orta zorlukta: veritabanı, Redis ve çok sayıda ortam değişkeni gerekir; 280 açık issue (02.12.2026). README'de "Hosting" bölümü bir barındırma firmasıyla ortaklığa yönlendirir.
  - WhatsApp protokolü değişince Baileys ve dolayısıyla Baileys kipi bozulabilir. [TAHMİN]

## Alternatifler

- **WhatsApp Business Platform (Cloud API)** — resmî ve koşullara uygun yol; Evolution API'nin Cloud API kipiyle de kullanılabilir. Depoda: [API → WhatsApp](../../API/Mesajlasma/WhatsApp.md), [Rehberler → Mesajlaşma Altyapıları](../../Rehberler/Mesajlasma-Altyapilari/).
- [OpenWA](openwa.md) — iki motorlu (whatsapp-web.js / Baileys), riskleri README'sinde ayrıntılı anlatan ağ geçidi (MIT).
- [WA-AKG](wa-akg.md) — Baileys tabanlı, n8n düğümlü daha küçük ağ geçidi (MIT).
- WAHA — benzer resmî olmayan ağ geçidi (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

WhatsApp kanalını CRM / bot / otomasyon akışına bağlayan projelerde, deneme aşamasında Baileys, gerçek müşteriye dönük aşamada Cloud API kipiyle aynı entegrasyonu sürdürmeye izin veren ara katman; ek lisans koşulu ürün içinde bildirim gerektirir.

## Keşif kaynağı

Instagram gönderisi (@amannaqvi217), 24.10.2026; 02.12.2026'da okundu. Gönderideki iddialar (ücretsiz açık kaynak WhatsApp API, QR ile bağlanma, n8n, Typebot / Chatwoot / Dify / OpenAI, sesli notu metne çevirme, Docker, ücretsiz kipin WhatsApp Web'e dayanması, resmî Cloud API desteği) README ile uyuşuyor; yıldız 02.12.2026'da ≈10,2k. "Açık kaynak" ifadesi ek lisans koşullarını, sesli not dönüşümünün OpenAI'a bağlı olduğunu ise söylemiyor.

## Kaynaklar

- [Evolution API GitHub README](https://raw.githubusercontent.com/evolution-foundation/evolution-api/main/README.md) [RESMÎ]
- [LICENSE — Apache-2.0 + ek koşullar](https://raw.githubusercontent.com/evolution-foundation/evolution-api/main/LICENSE) [RESMÎ]
- [Sürümler](https://github.com/evolution-foundation/evolution-api/releases) — v2.3.8, 23.11.2026; 2.4.0-rc2 ön sürümü [RESMÎ]
- [Commit akışı](https://github.com/evolution-foundation/evolution-api/commits/main.atom) — son commit 23.11.2026 [RESMÎ]
- [Belgeler](https://docs.evolutionfoundation.com.br) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [WhatsApp Cloud API belgeleri](https://developers.facebook.com/docs/whatsapp/cloud-api) — resmî yol [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
