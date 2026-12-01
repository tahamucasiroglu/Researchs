# AutoSocial Studio (Katzca/AutoSocial)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: durgun (son push 10.06.2026; ≈6 aydır etkinlik yok)

| Künye | |
|---|---|
| Bağlantı | [github.com/Katzca/AutoSocial](https://github.com/Katzca/AutoSocial) |
| Kategori | Paylaşım (TikTok, Instagram, YouTube'a yerel kısa video zamanlama ve yükleme) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Yerel (yalnız 127.0.0.1, kimlik doğrulamasız panel) · Node.js 18+, Playwright Chromium, PATH'te ffmpeg ve ffprobe, isteğe bağlı yt-dlp.exe; birincil hedef Windows |
| Popülerlik | ≈1,5k yıldız (1.12.2026) |

> **Hesap ve platform riski:** Yüklemeler platformların resmî API'si ile değil, **Playwright ile tarayıcı otomasyonu** üzerinden yapılır. Bu yöntem ve araçtaki video "benzersizleştirici" (uniquifier), TikTok, Instagram ve YouTube'un kullanım koşullarıyla ve bot tespitiyle çatışabilir; hesap kısıtlaması ya da kapatılması riski taşır. README sorumluluğu kullanıcıya bırakıyor. [RESMÎ — README; risk değerlendirmesi TAHMİN]

## Ne yapar

Kendi bilgisayarında çalışan, çok hesaplı bir kısa video paneli: videolar hesap ve platform başına kuyruğa alınır, zamanlanır ve tarayıcı otomasyonuyla TikTok, Instagram ve YouTube'a yüklenir. Gönderide "kendi sunucunda Hootsuite alternatifi" diye tanıtılıyor. [RESMÎ — README]

- Her hesap ve platform için `pending`, `posted`, `failed` klasörleri.
- Zamanlama: cron ifadesi, günlük saat ya da anında gönderim.
- Oturumlar `.profiles/` altında saklanır.
- yt-dlp ile TikTok kanalından video indirme.
- FFmpeg tabanlı "video benzersizleştirici" (uniquifier), isteğe bağlı logo bindirme.

## Ne çözer (ne için yazıldı)

README'ye göre ürün çıkaran bağımsız geliştiricilerin tanıtım klipleri, demolar ve ürün güncellemeleri için tekrarlanabilir, yerel bir paylaşım iş akışı kurması; hesap oturumlarını barındırılan bir servise vermeden. README amacın "toplu gönderim ya da etkileşim spamı olmadığını" belirtiyor. [RESMÎ — README]

## Nasıl çalışır

Yerel bir Express paneli; Playwright ile kaydedilmiş tarayıcı oturumları üzerinden platformların web arayüzüne yükleme yapar. Resmî API entegrasyonu yol haritasında bekliyor. [RESMÎ — README]

## Kurulum / kullanım

README'deki hızlı başlangıç:

```bash
git clone https://github.com/Katzca/AutoSocial.git
cd AutoSocial
npm ci
npx playwright install chromium
npm run doctor      # bağımlılık denetimi
npm run dashboard   # paneli açar
```

Bu kayıt için çalıştırılmadı; platformlara gerçekten gönderip göndermediği denenmedi.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kuyruk klasör düzeni ve hesap başına oturum fikrini incelemek; kısa video yükleme/zamanlama yapan bir uygulamayla karşılaştırma.
- **İşe yaramaz / sınırlar:**
  - Tarayıcı otomasyonuyla yükleme ve uniquifier platform koşullarıyla çatışabilir ve bot tespitine takılabilir: **hesap riski**. Resmî API kullanan bir yapı için örnek alınmamalı. [TAHMİN]
  - Panel kimlik doğrulamasızdır; yalnız yerel makinede (127.0.0.1) çalıştırılmak üzere tasarlanmış. Oturum dosyaları `.profiles/` altında durduğu için bu klasör hesap erişimi demektir. [RESMÎ — README; ikinci cümle TAHMİN]
  - TikTok'tan başkasının videosunu indirip yeniden paylaşmak telif ve platform kuralları sorunudur. [TAHMİN]
  - Proje Mart 2026'da açılmış, son push 10.06.2026; birden çok fork var.

## Alternatifler

- [Postiz](postiz.md) — resmî platform API'leri ve geliştirici uygulamalarıyla çalışan, kendin barındırılabilen zamanlama aracı (AGPL-3.0).
- Hootsuite gibi ticari paylaşım servisleri — resmî API, ücretli.

## Projelerle ilgisi

Kısa video yükleyip zamanlayan bir uygulama için karşılaştırma noktası (kuyruk ve hesap başına oturum düzeni); yükleme katmanı için ise resmî API yolu tercih edilmeli.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DbLROjmkXwp/) (@gittrend.io, 24.07 tarihli Reels); 1.12.2026'da okundu, etkileşim yapılmadı. Videoda README gösteriliyor; yorumların neredeyse tamamı bağlantı isteme kalıbı.

## Kaynaklar

- [AutoSocial GitHub README](https://github.com/Katzca/AutoSocial) [RESMÎ]
- İlgili API başvuruları: [API/Sosyal-Medya](../../API/Sosyal-Medya/)

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
