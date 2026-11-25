# SPclips (spclips.com)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif (v2.8; Kasım'da 7 değişiklik kaydı) · **Depo değil: kapalı, ücretli servis**

| Künye | |
|---|---|
| Bağlantı | [spclips.com](https://spclips.com) |
| Kategori | Klip üretimi (Twitch/Kick klibini tarayıcıda dikey videoya çeviren SaaS) |
| Lisans | Kapalı kaynak, ticari ("© 2026 SPclips. All rights reserved."); Fransa'da kayıtlı bir şahıs işletmesi, Fransız hukuku. Koşullara göre dönüştürülen kliplerin hakları ve platform kuralları kullanıcının sorumluluğunda |
| Ücret | Free 0 € (720p, filigranlı); Light 4,99 €/ay (720p, filigransız); Pro 9,99 €/ay ya da 79,99 €/yıl (1080p, yapay zekâ başlık, konuşanı izleyen kamera, FR⇄EN çeviri). Her planda 3 gün deneme [RESMÎ — site] |
| Yerel mi | Tarayıcıda (render sunucusu yok); iPhone uygulaması henüz App Store'da yok |

## Ne yapar

Twitch ya da Kick klip bağlantısını veya yüklenen bir videoyu 9:16 TikTok / Shorts / Reels videosuna çevirir (YouTube bağlantıları henüz yok). Web kamerasını yüz tespitiyle bulur, kamerayı oyun görüntüsünden ayırıp dikey kadraj kurar. Yerleşimler: Cam on top, Cam at bottom, Floating cam, Round cam, Face tracking, Podcast duo (arayüzde Podcast trio da geçiyor), Full frame. Kelime kelime karaoke altyazı ve küfür gizleme; "Tighten the clip" (sessizlik/duraksama kesme: Gentle / Normal / Tight); "One-tap edit" (sessizlik kesme, kahkaha ve çığlıkta zoom, geçiş seçimi); başlık (hook) metni, sohbet kutusu katmanı, stil kopyalama, toplu dışa aktarma, derleme, bitiş ekranı. [RESMÎ — site ve arayüz metinleri]

## Ne çözer (ne için yazıldı)

Yayın klipçisinin elle yaptığı işi otomatikleştirmek; kurulum ya da render sunucusu gerektirmeden.

## Nasıl çalışır

Next.js web uygulaması; Vercel, Neon, Stripe, Resend (altbilgi). Kadraj ve dışa aktarma tarayıcıda; Twitch kısıtları yüzünden klip sunucu üzerinden çekiliyor. Yüz tespiti webde MediaPipe, iPhone'da Apple Vision. Altbilgide AssemblyAI adı geçiyor; sesin deşifre için buluta gittiği kuvvetle olası [TAHMİN]. Ayrıntılı algoritma yayımlanmamış. [RESMÎ — site SSS, altbilgi]

## Kurulum / kullanım

Kurulum yok; sitede hesap açılır, klip bağlantısı yapıştırılır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kurulumsuz, ucuz Kick/Twitch klip → dikey video; yerleşim seti ve kanal başına kamera ön ayarı.
- **İşe yaramaz / sınırlar:** Kapalı kaynak; YouTube bağlantısı yok; uzun VOD'dan an seçimi değil, var olan klibi çeviriyor; telif sorumluluğu tamamen kullanıcıda.

## Alternatifler

- [Clips Kitty](clips-kitty.md) — yerel, uzun VOD'dan an seçimi (AGPL).
- [OpenShorts](openshorts.md) — kendin kurduğun, sahne başına düzen (MIT).

## Projelerle ilgisi

Yayın klibi araçları için ürün kıyası: yerleşim seti, sohbet katmanı, sessizlik kesme düzeyleri, küfür gizleyen altyazı ve aylık 5 / 10 € fiyat basamakları.

## Keşif kaynağı

Instagram karusel gönderisi (@ai.byarsh, "GTA 6 için açık kaynak klip araçları"), ≈21.11.2026; 25.11.2026'da okundu.

## Kaynaklar

- [spclips.com](https://spclips.com) [RESMÎ]
- [Satış koşulları](https://spclips.com/legal/terms) [RESMÎ]
- [Değişiklik günlüğü](https://spclips.com/changelog) — son kayıt 20.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
