# Mesajlaşma

WhatsApp ve SMS üzerinden mesaj gönderip almak için kendi sunucunda çalıştırılan ağ geçitleri. **Resmî olmayan WhatsApp ağ geçitleri WhatsApp koşullarına aykırıdır ve numaranın kapatılmasına yol açabilir**; "anti-ban" iddiaları garanti değildir. Toplu ve izinsiz ileti ayrıca spam ve mevzuat (Türkiye'de İYS, KVKK) sorunudur. Resmî yol WhatsApp Business Platform'dur.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [OpenWA](openwa.md) | Bir WhatsApp numarasını QR ile bağlayıp REST API, webhook ve web paneliyle yöneten, kendi sunucunda çalışan resmî olmayan ağ geçidi (whatsapp-web.js ya da Baileys motoru). | MIT | Ücretsiz (sunucu maliyeti sende) | 29.11.2026 |
| [WA-AKG](wa-akg.md) | Baileys üzerine kurulu, çoklu hesap, zamanlanmış mesaj, gecikmeli toplu yayın, otomatik yanıt, webhook ve n8n düğümleri sunan kendi sunucunda çalışan resmî olmayan WhatsApp ağ geçidi ve paneli. | MIT | Ücretsiz (sunucu maliyeti sende) | 29.11.2026 |
| [httpSMS](httpsms.md) | Android telefonu, HTTP API ile SMS gönderen ve gelen SMS'leri webhook'a ileten bir SMS ağ geçidine çevirir. | AGPL-3.0 | Kod ücretsiz; SMS ücreti kendi hattından | 29.11.2026 |
| [Evolution API](evolution-api.md) | WhatsApp numarasını QR ile resmî olmayan Baileys kipinde ya da resmî Cloud API ile bağlayıp REST API, webhook ve Typebot, Chatwoot, n8n, Dify, OpenAI entegrasyonları sunan kendi sunucunda çalışan ağ geçidi. | Apache-2.0 + ek koşullar (bildirim, logo) | Ücretsiz (sunucu ve Cloud API ücreti sende) | 02.12.2026 |

## İlgili konular

- [API / Mesajlaşma](../../API/Mesajlasma/) — WhatsApp, Telegram ve SMS için resmî API başvuruları.
- [Mesajlaşma Altyapıları rehberi](../../Rehberler/Mesajlasma-Altyapilari/) — kurallar, ücretler ve riskler.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
