# Klip Üretimi

Uzun bir videodan (podcast, yayın, VOD, röportaj) kısa dikey klipler (Shorts, Reels, TikTok) çıkaran araçlar. Ortak akış: deşifre (Whisper ya da bulut servis) → yapay zekâ en iyi anları seçer ve puanlar → yüzü ya da konuşanı takip eden 9:16 kırpma → kelime eşlemeli altyazı → isteğe paylaşım. Farkları: yerel mi bulut mu, hangi lisans, hangi platformlardan video alıyor, konuşan kişiyi nasıl buluyor.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [OpenShorts](openshorts.md) | Docker ile kendin kurduğun klipçi; yüz takibi, sahneye göre düzen, dublaj, MCP/REST. | MIT (bulut klasörü ticari) | Ücretsiz / bulut 12 $/ay'dan | 24.11.2026 |
| [SupoClip](supoclip.md) | Kick/Twitch/YouTube VOD'dan puanlı klip, performans döngüsü; AssemblyAI ile deşifre. | Ticari olmayan kaynak lisansı | Ücretsiz (bireysel) | 24.11.2026 |
| [Cutawan](cutawan.md) | Docker'sız masaüstü uygulaması; konuşan kişi takibi (YuNet + LR-ASD), 17 altyazı stili. | MIT | Ücretsiz + API kullanımı | 24.11.2026 |
| [Clips Kitty](clips-kitty.md) | Windows'ta tamamen yerel (Whisper + Ollama) yayın klipçisi; 19 dil, dublaj, MCP, eklentiler. | AGPL-3.0 | Ücretsiz | 24.11.2026 |
| [SPclips](spclips.md) | Twitch/Kick klibini tarayıcıda kamera + oyun düzeninde dikey videoya çeviren SaaS; karaoke altyazı, sohbet katmanı. | Kapalı | 0 / 4,99 / 9,99 €/ay | 25.11.2026 |
| [Void Studio](void-studio.md) | Klipleme, kayıt, gürültü temizleme ve kapağı toplayan yerel Windows uygulaması; çok erken sürüm. | Kapalı | Ücretsiz katman / 25 $ ömür boyu | 25.11.2026 |
| [AutoClip](autoclip.md) | Uzun videodan, bağlantıdan veya canlı yayın tekrarından en iyi anları bulup altyazılı, yeniden çerçevelenmiş kısa klipler üreten yerel öncelikli araç. | MIT | Ücretsiz; bulut model API'si kendi hesabından | 01.12.2026 |

## Bu kategoride dikkat edilecekler

- **Küçük yerel modeller** (3–4B) çoğu zaman geçerli JSON döndürmez; araçların çoğu 7–8B ve 16k bağlam önerir.
- **YOLOv8 AGPL-3.0'dır**; onu kullanan kod kapalı bir ürüne alınamaz.
- **Paylaşım** çoğunlukla Upload-Post / WoopSocial gibi aracı servislerle yapılıyor (ayrı ücret ve hesap).
- **Kick'te sohbet** yayından sonra alınamadığı için sohbet sinyali kullanan araçlar Kick'te bu sinyalden yoksun kalıyor.

## İlgili konular

- [Video Üretimi](../Video-Uretimi/) — sıfırdan video üretmek.
- [Altyazı](../Altyazi/) — altyazı eşitleme.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
