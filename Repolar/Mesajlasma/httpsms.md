# httpSMS (NdoleStudio/httpsms)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/NdoleStudio/httpsms](https://github.com/NdoleStudio/httpsms) |
| Kategori | Mesajlaşma (Android telefonu HTTP API'li SMS ağ geçidine çevirme) |
| Lisans | AGPL-3.0 |
| Ücret | Kod ücretsiz; SMS ücreti kendi hattının tarifesinden. Barındırılan hizmetin (httpsms.com) ücret planı bu kayıtta doğrulanmadı |
| Yerel mi | İkisi: barındırılan hizmet ya da Docker ile kendi sunucun · her durumda SIM kartlı bir Android telefon gerekir; kendi barındırmada Firebase projesi de gerekir |
| Popülerlik | ≈6,7k yıldız, ≈1,2k fork (29.11.2026) |

## Ne yapar

Android telefonuna kurulan bir uygulama sayesinde, basit bir HTTP isteğiyle o telefondan SMS gönderir; telefona gelen SMS'leri de verdiğin webhook adresine iletir. Örnek (kurgusal senaryo): bir randevu hatırlatma betiği API'ye "şu numaraya şu metni gönder" isteği atar, API `202 Accepted` döner, birkaç saniye sonra SMS telefonun kendi hattından çıkar; müşterinin yanıtı webhook ile betiğe geri gelir. Sanal numara satın almak gerekmez, gönderen numara telefonun kendi numarasıdır. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Geliştirici README'de birçok ülkede sanal telefon numarası satın alınamadığını ve telefonla SMS gönderip almayı sade bir HTTP API'ye bağlayan hazır bir çözüm bulamadığını anlatır. Toplu SMS sağlayıcısıyla sözleşme yapmadan, düşük hacimli kişisel ya da iç kullanım bildirimleri için yazılmıştır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Üç parça: Go + Fiber ile yazılmış API (barındırılan sürüm Google Cloud Run üzerinde, CockroachDB ile), Nuxt + Vuetify web arayüzü ve Kotlin ile yazılmış yerel Android uygulaması.
- Gönderim akışı: `/v1/messages/send` çağrılır → API mesajı kuyruğa alıp `202` döner → Firebase Cloud Messaging ile telefona anlık bildirim gider → uygulama mesajı API'den çeker → Android'in SMS API'siyle gönderir → sonuç ve teslim raporu API'ye geri bildirilir.
- **Uçtan uca şifreleme (isteğe bağlı):** AES-256; anahtar yalnız telefonda tutulur, sunucu mesaj içeriğini göremez.
- **Geri basınç (back pressure):** dakikada ör. 3 mesaj gibi hız sınırı; 100 kişiye istek atsan da telefon bu hızla gönderir.
- **Mesaj süresi dolması:** bildirim telefona zamanında ulaşmazsa mesaj belirlenen süre sonunda "süresi doldu" sayılır ve haber verilir.
- İstemci kütüphaneleri: Go (`httpsms-go`) ve JavaScript / TypeScript (`httpsms-node`).

## Kurulum / kullanım

En kısa yol: Android uygulamasını (APK, Releases sayfası) telefona kurmak, httpsms.com'da hesap açıp API anahtarı almak. Kendi sunucunda barındırma README'de sekiz adımdır: Firebase projesi (FCM + e-posta/parola girişi), SMTP sunucusu, Cloudflare Turnstile, ortam değişkenleri, sistem kullanıcısını veritabanına elle ekleme ve Android uygulamasını kendi `google-services.json` dosyanla yeniden derleme.

```bash
git clone https://github.com/NdoleStudio/httpsms.git
cp web/.env.docker web/.env
cp api/.env.docker api/.env
# .env dosyaları Firebase, SMTP ve Turnstile değerleriyle doldurulur
docker compose up --build
# Web arayüzü: http://localhost:3000 · API: http://localhost:8000
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Düşük hacimli, alıcının beklediği bildirimler (kendi cihazlarına uyarı, küçük bir ekibe hatırlatma, IoT / ev otomasyonu alarmı); gelen SMS'i webhook ile işleme; sanal numara alınamayan ülkelerde prototip.
- **İşe yaramaz / sınırlar:**
  - **Operatör koşulları.** SMS bireysel hattan çıkar. Bireysel tarifeler kişisel kullanım içindir; "sınırsız SMS" paketlerinde adil kullanım sınırı bulunur ve otomatik / toplu gönderim hattın kısıtlanmasına ya da kapatılmasına yol açabilir. Kendi operatörünün abonelik sözleşmesine bakmak gerekir. [TAHMİN — genel değerlendirme, operatöre göre değişir]
  - **Toplu ve ticari SMS mevzuatı.** Türkiye'de ticari elektronik ileti önceden onay ve İYS kaydı ister (6563 sayılı Kanun); kurumsal başlıklı toplu SMS BTK kurallarına tabi yetkili sağlayıcılar üzerinden gönderilir. Bireysel hat üzerinden tanıtım / kampanya SMS'i atmak bu çerçevenin dışındadır; alıcının numarası kişisel veridir (KVKK). Ayrıntı: [Rehberler → Mesajlaşma Altyapıları](../../Rehberler/Mesajlasma-Altyapilari/) (04 · SMS Hizmetleri sayfası). [TAHMİN — genel hukuki çerçeve, hukuki görüş değildir]
  - Gönderen her zaman telefon numarasıdır; marka adı (alfanümerik başlık) kullanılamaz.
  - Güvenilirlik telefona bağlıdır: telefon kapalı, çekmiyor ya da pil tasarrufu bildirimi geciktiriyorsa mesaj çıkmaz (README bu yüzden mesaj süresi dolması özelliğini anlatır). Giriş kodu gibi kritik akışlar için tek başına uygun değildir. [RESMÎ — README + TAHMİN]
  - Barındırılan hizmette, uçtan uca şifreleme açılmadıkça mesaj içeriği ve numaralar hizmetin sunucusundan geçer. Kendi barındırmada bile bildirim için Google'ın Firebase altyapısına bağımlılık sürer.
  - README'deki "askerî düzey" şifreleme ifadesi pazarlama dilidir; kastedilen AES-256'dır. Bağımsız güvenlik denetimi bulunamadı. [TAHMİN]
  - AGPL-3.0: kodu değiştirip ağ üzerinden hizmet olarak sunarsan değiştirilmiş kaynak kodu da kullanıcılara açman gerekir.
  - Olgun ama küçük ekipli proje: depo Mayıs 2022'de açılmış; commit akışındaki son 20 commit'in 15'i tek bakımcıdan, 5'i bağımlılık botundan. Son commit 28.11.2026, son sürüm v1.2.1 (23.08.2026).

## Alternatifler

- Yetkili toplu SMS sağlayıcıları — kurumsal başlık, İYS entegrasyonu ve yüksek hacim için doğru yol; depoda [Rehberler → Mesajlaşma Altyapıları](../../Rehberler/Mesajlasma-Altyapilari/) (04 · SMS Hizmetleri) sayfasında anlatılır. `API/Mesajlasma/` altında SMS'e özel bir dosya henüz yok.
- Twilio, Vonage gibi bulut SMS API'leri — sanal numara ve mesaj başı ücret; ülkeye göre kısıtları var (aynı rehber sayfası).
- android-sms-gateway, textbee — telefonu SMS ağ geçidine çeviren benzer açık kaynak projeler (lisans bu kayıtta doğrulanmadı).
- Giriş kodu için: Telegram Gateway ya da WhatsApp authentication şablonu — bkz. [API → Telegram](../../API/Mesajlasma/Telegram.md), [API → WhatsApp](../../API/Mesajlasma/WhatsApp.md).

## Projelerle ilgisi

Düşük hacimli bildirim gereken kişisel araçlar ve prototipler için hızlı SMS kanalı; ayrıca "API → anlık bildirim → telefonda eylem → teslim raporu" deseninin ve geri basınç ile süre dolması tasarımının derli toplu bir örneği.

## Keşif kaynağı

X gönderisi (@tom_doerr), 28.11.2026. 29.11.2026'da okundu. Gönderideki iddia (Android telefonu HTTP API ile SMS gönderip alan ağ geçidine çevirir) README'nin ilk paragrafıyla birebir örtüşüyor.

## Kaynaklar

- [httpSMS GitHub README](https://raw.githubusercontent.com/NdoleStudio/httpsms/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/NdoleStudio/httpsms/main/LICENSE) — AGPL-3.0 [RESMÎ]
- [Commit akışı](https://github.com/NdoleStudio/httpsms/commits/main.atom) — son commit 28.11.2026 [RESMÎ]
- [Sürümler](https://github.com/NdoleStudio/httpsms/releases) — v1.2.1, 23.08.2026 [RESMÎ]
- [Belgeler](https://docs.httpsms.com) ve [API başvurusu](https://api.httpsms.com/index.html) — README'nin bağlantı verdiği sayfalar; bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
