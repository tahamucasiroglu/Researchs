# Switch (sandbox-quantum/switch)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (genç proje; oluşturulma 16.07.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/sandbox-quantum/switch](https://github.com/sandbox-quantum/switch) |
| Kategori | Ajan araçları (kodlama ajanlarını ekip sohbet kanallarına bağlayan, kendi sunucunda barındırılan çoklu ajan orkestrasyonu) |
| Lisans | Kaynağı açık ama **OSI anlamında açık kaynak değil**: Apache-2.0 + değiştirilmiş Commons Clause (GitHub "NOASSERTION" gösteriyor) |
| Ücret | Kendi sunucunda ücretsiz; yazılımı satmak ya da ücretli hizmet olarak sunmak lisansla yasak; kullanılan ajanlar kendi hesap/anahtarlarıyla |
| Yerel mi | Kendi sunucunda (self-hosted Python servisi) + masaüstü uygulaması (Switch Console: macOS, Windows, Linux); barındırılan Switch Cloud "yakında" |
| Popülerlik | ≈5k yıldız (1.12.2026) |

## Ne yapar

Halihazırda kullanılan kodlama ajanlarını (Claude Code, Codex, Cursor; açıklamaya göre Gemini/Antigravity, GitHub Copilot ve OpenCode da) Slack, Teams, Discord, Telegram ve Mattermost kanallarına getirir; ajanlar ortak bağlam ve ayarlanabilir izinlerle kanalda bir "ekip arkadaşı" gibi çalışır. MCP ve GitHub, Jira, Notion, Linear, Google Workspace bağlantıları da açıklamada geçiyor. [RESMÎ — README / depo açıklaması]

Örnek (README'deki kullanım senaryolarından): bir özellik için kanal açılır; içine ilgili kişiler ve bir Claude Code ajanı eklenir; bir ekip arkadaşı incelemeye çağrıldığında ajanla yapılan işin tüm izi zaten kanaldadır. Daha ileri düzeyde bir "triaj" ajanı hata bildirimlerini toplayıp Jira'ya kayıt açar. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Kodlama ajanları genelde tek kişinin terminalinde, tek soruluk etkileşimle kullanılır. Switch, ajanları ekibin zaten kullandığı sohbet uygulamasına taşıyıp insanlarla ajanların aynı kanalda birlikte çalışmasını hedefler. Kendisi sohbet uygulaması da ajan/model sağlayıcısı da değildir; yalnızca bağlar. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Switch Core**: kendi sunucunda çalışan servis; ajanları, odaları (kanalları) ve izinleri yönetir.
- **Switch Console**: masaüstü uygulaması; içindeki "switch-buddy" asistanı ilk ajanları ve odaları kurmaya, sohbet uygulamasını bağlamaya yardım eder.
- Ajanlar kendi araçlarında (Claude Code, Codex …) çalışmaya devam eder; Switch onları kanallara ve iş akışlarına bağlar.
- Telemetri: Console'da anonim kullanım analitiği **varsayılan açık** (ilk çalıştırmada bildirilir, tek ayarla kapanır); Core'da varsayılan kapalı (`TELEMETRY_ENABLED=true` ile açılır).

## Kurulum / kullanım

README'ye göre iki adım: platformuna uygun Switch Console'u [Releases](https://github.com/sandbox-quantum/switch/releases/latest) sayfasından indir (macOS dmg, Windows exe, Linux AppImage/DEB), aç ve switch-buddy'ye ne istediğini söyle; kendi sunucunu seçerek ilk ajanları ve odaları kur. Ayrıntılı adımlar: [docs.switchagents.ai](https://docs.switchagents.ai/switch-rooms/getting-started/index).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kodlama ajanını Telegram/Discord/Slack üzerinden uzaktan yönetmek; ekipte ajanla yapılan işi kanalda görünür kılmak; hata/özellik talebi triajı gibi tekrar eden akışları ajana devretmek.
- **İşe yaramaz / sınırlar:**
  - **Lisans:** Commons Clause nedeniyle yazılımı satma ya da ücretli hizmet olarak sunma hakkı yoktur ve bu kısıt türevlere de uygulanır; satılan bir ürüne gömülemez. Gönderideki "açık kaynak" ifadesi OSI anlamında tam doğru değil. [RESMÎ — LICENSE]
  - Console telemetrisi varsayılan açıktır; kapatılması gerekir. [RESMÎ — README]
  - Proje Temmuz 2026'da açılmış, genç. [RESMÎ — GitHub API]
  - Ajanlara sohbet kanalından komut verilmesi, kanala erişen herkesin ajan üzerinden kod/araçlara dokunabilmesi demektir; izin ayarları dikkatle yapılmalıdır. [TAHMİN — genel değerlendirme]

## Alternatifler

- [Pi Bot](pibot.md) — farklı rollerdeki botları grup sohbetinde çalıştıran, riskli adımı onaya bağlayan yerel masaüstü uygulaması (Apache-2.0).
- [Nod](nod.md) — Telegram/WhatsApp'tan da yönetilebilen yerel kişisel ajan (Apache-2.0); ekip değil kişisel kullanım odaklı.

## Projelerle ilgisi

Doğrudan ürün bileşeni değil; geliştirme akışında kodlama ajanını sohbet uygulamasından uzaktan yönetmek için kullanılabilir. Lisansı nedeniyle satılan bir ürünün parçası olamaz.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DgXxsudtv07/) (@githubprojects, kamuya açık içerik üreticisi); 1.12.2026'da okundu; etkileşim yapılmadı. Gönderi doğrudan github.com/sandbox-quantum/switch bağlantısını veriyor; anlatılan işlev README ile tutarlı, "açık kaynak" nitelemesi lisans açısından tam doğru değil.

## Kaynaklar

- [Switch GitHub README](https://github.com/sandbox-quantum/switch) [RESMÎ]
- [LICENSE](https://github.com/sandbox-quantum/switch/blob/main/LICENSE) — Apache-2.0 + değiştirilmiş Commons Clause [RESMÎ]
- [Telemetri belgesi](https://github.com/sandbox-quantum/switch/blob/main/docs/TELEMETRY.md) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [Belgeler](https://docs.switchagents.ai/switch-rooms/getting-started/index) — bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
