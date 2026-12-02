# Ajan Araçları

Yapay zekâ kodlama ajanlarına (Claude Code, Codex vb.) yeni bir yetenek kazandıran araçlar: telefon, tarayıcı ya da başka bir cihazı kullanma, ortak tuvalde çizim, arayüz denetimi yapan beceriler (skill), MCP sunucuları. Bu araçlar güçlüdür ama ajanın eriştiği hesaplar ve cihazlar gerçek olduğu için platform kuralları ve izin sınırları önce okunmalı.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [phone-harness](phone-harness.md) | Ajana gerçek iPhone (yansıtma + OCR) ya da Android (adb) kullandırır; bulut cihaz hizmeti de var. | MIT | Ücretsiz + ücretli bulut | 25.11.2026 |
| [klad](klad.md) | İnsanla kodlama ajanının aynı tuvali paylaştığı 2B boyama ve animasyon uygulaması; ajan terminalden gerçek fırçalarla çizer, her darbe sonradan düzenlenebilir veri olarak kalır. | PolyForm Internal Use (açık kaynak değil) | Kişisel kullanım ücretsiz / büyük şirkete ücretli | 27.11.2026 |
| [unslop-anything](unslop-anything.md) | Kodlama ajanına kurulan beceri ve 33 kurallı çevrimdışı dedektörle mobil/web arayüzdeki 'yapay zekâ üretmiş' görünümünü ve kullanım hatalarını bulup düzeltir. | MIT | Ücretsiz | 27.11.2026 |
| [PI-Desktop](pi-desktop.md) | Kodlama ajanlarını proje, oturum, izin ve eklentilerle tek kalıcı pencerede toplayan, Pi çekirdeği üstüne kurulu yerel öncelikli masaüstü çalışma alanı. | LGPL-3.0 | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [Pi Bot](pibot.md) | Farklı rollerdeki yapay zekâ Bot'larını grup sohbetinde birlikte çalıştıran, riskli her adımı onaya bağlayan yerel öncelikli masaüstü uygulaması. | Apache-2.0 | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [go-bot](go-bot.md) | Go ile yazılmış, Docker'da kendi sunucunda çalışan; web'de gezen, Office belgesi düzenleyen ve oturumlar arası hafıza tutan kişisel yapay zekâ ajanı. | MIT | Ücretsiz (API'ler kendi hesabından) | 29.11.2026 |
| [Pi Agent Computer Use](pi-agent-computer-use.md) | Pi kodlama ajanına Windows uygulamalarını ve tarayıcıları arayüz ağacını okuyarak kullandıran, her eylemi makbuzla doğrulayan bilgisayar kullanma eklentisi. | MIT (isteğe bağlı perception: AGPL-3.0) | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [Coucou](coucou.md) | Mac çentiğinde (Windows ve Linux'ta ekranın üst kenarında) yaşayan Mochi karakteriyle kodlama ajanlarının ne yaptığını gösteren ve izinleri oradan onaylatan uygulama. | Kod MIT; ad, karakter ve sesler saklı | Ücretsiz (sohbet için kendi anahtarın) | 29.11.2026 |
| [API Anything](api-anything.md) | API'si olmayan sitelerin kendi ön yüz isteğini bir kez öğrenip ajanın düz HTTP ile JSON olarak çağırabileceği okuma işlemlerine çeviren MCP sunucusu ve CLI. | MIT | Ücretsiz | 29.11.2026 |
| [Hyperresearch](hyperresearch.md) | Claude Code ya da Codex'i, okuduğu her kaynağı kalıcı bir kasada saklayan ve atıfları denetleyen 16 adımlı derin araştırma ajanına çeviren beceri ve CLI. | MIT | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [improve](improve.md) | Kod tabanını pahalı modelle denetleyip bulgular tablosu çıkaran ve seçilen bulguları ucuz modelin uygulayabileceği kendi içinde eksiksiz planlara çeviren ajan becerisi. | MIT | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [Human Review](human-review.md) | HTML ve Markdown dosyalarını tarayıcıda görsel düzenleyip yorum bırakmayı ve tüm geri bildirimi tek seferde yapay zekâ ajanına göndermeyi sağlayan ajan becerisi. | MIT | Ücretsiz | 29.11.2026 |
| [Claude SEO](claude-seo.md) | Site adresi verilince uzman alt ajanlarla teknik SEO, içerik, yapısal veri, backlink, yerel SEO ve yapay zekâ aramasına hazırlığı denetleyip öncelikli eylem planı çıkaran Claude Code eklentisi. | MIT (FLOW istemleri CC BY 4.0) | Ücretsiz (Claude Code planı gerekir) | 29.11.2026 |
| [mobile-agent-testers](mobile-agent-testers.md) | GitHub Actions üzerinde her biri kendi iOS simülatörü ya da Android emülatörü olan Claude Code ajanlarıyla mobil uygulamayı persona bazlı keşif testinden geçirir. | MIT | Araç ücretsiz; model kullanımı ücretli | 29.11.2026 |
| [Opik](opik.md) | LLM uygulamalarının ve ajanların her adımını iz ağacı olarak kaydeden, puanlayan ve üretimde izleyen, kendi sunucunda barındırılabilen gözlemlenebilirlik ve değerlendirme platformudur. | Apache-2.0 | Kendi sunucunda ücretsiz; bulut planları var | 29.11.2026 |
| [yade-mcp](yade-mcp.md) | Yapay zekâ ajanının sohbet üzerinden YADE ayrık eleman (taneli malzeme) simülasyonu kurup çalıştırmasını sağlayan MCP sunucusudur. | MIT | Ücretsiz | 29.11.2026 |
| [last30days](last30days.md) | Bir konuda Reddit, X, YouTube, HN, Polymarket ve web'de son 30 günü tarayıp etkileşime göre puanlayan ve kaynaklı özet yazan ajan becerisi. | MIT | Ücretsiz; bazı kaynaklar ücretli API anahtarı | 01.12.2026 |
| [Switch](switch.md) | Claude Code, Codex, Cursor gibi kodlama ajanlarını Slack, Teams, Discord, Telegram ve Mattermost kanallarına ekip arkadaşı olarak bağlayan, kendi sunucunda çalışan orkestrasyon aracı. | Apache-2.0 + Commons Clause (OSI değil) | Kendi sunucunda ücretsiz; satış yasak | 01.12.2026 |
| [Nod](nod.md) | n8n ekibinin, gerçek sitelerde kişisel işleri yapan ve beklenmeyen her eylemden önce onay isteyen, kendi bilgisayarında çalışan kişisel ajanı. | Apache-2.0 | Ücretsiz; ChatGPT Plus/Pro ya da API anahtarı | 01.12.2026 |
| [AgentTrail](agenttrail.md) | Claude Code ve Codex oturumlarının planını, araç çağrılarını ve dokunduğu dosyaları proje haritası üzerinde canlı gösteren yerel, salt okunur gözlem panosu. | MIT | Ücretsiz | 01.12.2026 |
| [It](it-ajan-ekranlari.md) | Ajanın kullanıcının dizüstü, telefon ya da TV ekranına beyaz tahta, plan ya da inceleme panosu gibi canlı sayfa koyup her dokunuşu konuşmaya geri taşıdığı yerel araç. | Source-available (OSI değil) | Ücretsiz | 01.12.2026 |
| [AvenoxBeyin](avenoxbeyin.md) | Obsidian uyumlu bir Markdown klasörünü hook'larla Claude Code, Codex ve benzeri kodlama ajanlarının oturumlar arası kalıcı hafızası yapar. | MIT | Ücretsiz; bağlam token maliyeti artırır | 02.12.2026 |
| [PPT Master](ppt-master.md) | Kodlama ajanının içinden PDF, Word ya da metinden yerel şekil, grafik ve tablolarla düzenlenebilir PowerPoint sunumu ve konuşmacı notlarından sesli anlatım üreten iş akışıdır. | MIT (isteğe bağlı PyMuPDF: AGPL-3.0) | Ücretsiz (model API'si kendi hesabından) | 02.12.2026 |
| [SkillOpt](skillopt.md) | Ajan beceri dosyasını model ağırlıklarına dokunmadan, doğrulama kapısından geçen ekle/sil/değiştir düzenlemeleriyle eğitip tek bir best_skill.md üreten Microsoft Research optimizer'ıdır. | MIT | Ücretsiz (model çağrıları kendi hesabından) | 02.12.2026 |

## İlgili konular

- [3B Grafik](../3B-Grafik/) — ajanın sürdüğü editörler (Crucible, Estella).
- [Güvenlik](../Guvenlik/) — ajan çatılarında kapsam kancası örneği.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
