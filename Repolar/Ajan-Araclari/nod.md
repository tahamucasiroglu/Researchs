# Nod (n8n-io/nod)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: araştırma önizlemesi (research preview; oluşturulma 25.09.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/n8n-io/nod](https://github.com/n8n-io/nod) |
| Kategori | Ajan araçları (kendi bilgisayarında çalışan, eylemden önce onay isteyen kişisel tarayıcı/bilgisayar ajanı) |
| Lisans | Apache-2.0 (paketlenen üçüncü taraf bileşenler kendi koşullarında) |
| Ücret | Ücretsiz; model için ChatGPT Plus/Pro aboneliği ya da kendi API anahtarı |
| Yerel mi | Ajan yerel, model varsayılan olarak bulutta (OpenAI) · macOS 14+; Windows 11 ve Linux x64 önizleme sürümü; kaynaktan çalıştırmak için Node.js 24.21+, pnpm, Docker |
| Popülerlik | ≈5,8k yıldız (1.12.2026) |

## Ne yapar

n8n ekibinin açık kaynak kişisel ajanıdır: gerçek web sitelerinde fatura takibi, görüşme hazırlığı, deneme üyeliği iptali gibi işleri yapar; senin istemediğin bir şeye girişmeden önce onay ister ve yaptığı her şeyi kayda geçirir. Kullanıcının seçtiği modelle, kendi makinesinde çalışır; uygulamadan, Telegram'dan ya da WhatsApp'tan istek verilebilir. [RESMÎ — README]

Örnek (kurgusal senaryo): "Bu ay biten deneme üyeliklerimi bul ve iptal et" dersin; Nod tarayıcı kapsayıcısında ilgili siteleri açar, iptal adımına gelmeden önce onayını ister.

## Ne çözer (ne için yazıldı)

Sohbet asistanları yanıt verir ama sitelerde iş yapmaz; bilgisayar kullanan ajanlar ise kontrolsüz eylem riski taşır. Nod, güvenlik kuralını istemin içine değil sunucuya koyarak (güven denetimi, Vault, ödeme ve harcama sınırları) kişisel işleri onaylı biçimde yaptırmak için yazılmıştır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Nod'u çalıştıran makinede bir Node süreci ve birkaç Docker kapsayıcısı: Nod sunucusu (Pi çalışma ortamı, güven denetimi, Vault, hafıza, zamanlanmış görevler), Linux çalışma alanı (sandbox kapsayıcısı), Chromium tarayıcı kapsayıcısı ve PostgreSQL.
- Model, kullanıcının anahtarıyla sağlayıcısına çağrılır; Gmail, Slack ve MCP üzerinden uygulamalara bağlanır.
- Zamanlanmış görevler yalnız bilgisayar açıkken çalışır; sürekli açık tutmak için Mac mini ya da kendi sunucusu önerilir. Barındırılan sürüm henüz yok.

## Kurulum / kullanım

Hazır uygulama: [Releases](https://github.com/n8n-io/nod/releases/latest) sayfasından macOS dmg ya da Windows kurulum dosyası; ardından model ve uygulamalar bağlanır (README'ye göre kurulum yaklaşık on dakika). Kaynaktan (macOS veya Linux; Node.js 24.21+, pnpm, Docker gerekli):

```sh
git clone https://github.com/n8n-io/nod.git
cd nod
corepack enable
pnpm start
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** API'si olmayan sitelerde tekrar eden kişisel işleri onaylı biçimde yaptırmak; "eylemden önce onay iste" ve "her şeyi kayda geçir" desenini incelemek.
- **İşe yaramaz / sınırlar:**
  - "Araştırma önizlemesi" olarak etiketli; Windows ve Linux sürümleri önizleme. [RESMÎ — README]
  - "Yerelde çalışır" iddiası ajan uygulaması için doğru; model varsayılan olarak bulutta (OpenAI). Tam yerel model desteği bu kayıtta doğrulanmadı. [ÇELİŞKİLİ — gönderi "yerel" diyor, model bulutta]
  - Güvenlik denetimi bir modelin yargısıdır ve hata yapabilir; README kendi testinde (240 karar) küçük bir modelin 8 güvensiz eylemi geçirdiğini, güçlü modellerin hepsini doğru verdiğini yazıyor. Yetenekli model seçmek önerilir. [RESMÎ — README]
  - Bilgisayar kapalıyken zamanlanmış görevler çalışmaz. [RESMÎ — README]
  - Ajanın oturum açılmış hesaplarla sitelerde işlem yapması, sitelerin kullanım koşullarına ve hesap güvenliğine dair risk taşır. [TAHMİN — genel değerlendirme]

## Alternatifler

- [go-bot](go-bot.md) — Docker'da kendi sunucunda çalışan, web'de gezen kişisel ajan (MIT).
- [Pi Agent Computer Use](pi-agent-computer-use.md) — Pi ajanına Windows uygulamalarını ve tarayıcıyı kullandıran eklenti (MIT).
- [Switch](switch.md) — ajanları ekip sohbet kanallarına bağlar; kişisel değil ekip odaklı (Apache-2.0 + Commons Clause).

## Projelerle ilgisi

Doğrudan bir ürün bileşeni değil; yayına gönderim ya da benzeri geri alınamaz adımlar için "eylemden önce kullanıcı onayı" akışı tasarlarken örnek olabilir.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DgMzEPMhhDy/) (@githubprojects, kamuya açık içerik üreticisi); 1.12.2026'da okundu; etkileşim yapılmadı. Gönderideki bağlantı osp.fyi/nod → opensourceprojects.dev yazısı → github.com/n8n-io/nod; açıklama metni neredeyse birebir README'den alınmış.

## Kaynaklar

- [Nod GitHub README](https://github.com/n8n-io/nod) [RESMÎ]
- [LICENSE](https://github.com/n8n-io/nod/blob/main/LICENSE) — Apache-2.0 [RESMÎ]
- [Belgeler: kurulum, model bağlama, kendi sunucunda barındırma](https://nod.n8n.io/docs/) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [Güven denetimi](https://nod.n8n.io/docs/trust/) — bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
