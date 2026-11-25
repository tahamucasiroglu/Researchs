# SupoClip (FujiwaraChoki/supoclip)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/FujiwaraChoki/supoclip](https://github.com/FujiwaraChoki/supoclip) · [supoclip.com](https://supoclip.com) |
| Kategori | Klip üretimi (uzun videodan dikey shorts) |
| Lisans | **SupoClip Noncommercial Source License v1.1** (Shiori LLC): bireysel içerik üreticisi kendi (para kazanan) kanalı için kurabilir; şirket, ajans, ekip ve ücretli barındırma yazılı izin ister. Açık kaynak sayılmaz |
| Ücret | Kendin kurarsan ücretsiz; AssemblyAI ve model kullanımı kendi hesabından. supoclip.com ve iOS uygulaması ayrı abonelik |
| Yerel mi | Kendi sunucunda (Docker); deşifre varsayılan bulutta (AssemblyAI), Soniox / yerel Whisper / YouTube altyazısı da seçilebilir |
| Popülerlik | ≈4,2k yıldız, ≈1,0k çatal (25.11.2026) |

## Ne yapar

YouTube, Twitch ya da Kick VOD'u veya dosya verirsin; yapay zekâ 3–7 klip seçer, her birine kanca / ilgi / değer / paylaşılabilirlik puanı verir, yüze ortalı 9:16 kırpar, şablonlu kelime eşlemeli altyazı, kanca başlığı, isteğe Pexels B-roll ve klip içinde seyrek, kurallı geçiş ekler (klipler arası geçiş kapalı); YouTube, TikTok ve Instagram'a doğrudan yükler. "Performans döngüsü": platformdaki sonuçları sonraki klip seçimine geri besler.

## Ne çözer (ne için yazıldı)

"OpusClip'in açık kaynak alternatifi" olarak başladı; şimdi kaynak-açık, ticari olmayan lisanslı bir ürün ve barındırılan ücretli sürümün temeli.

## Nasıl çalışır

Deşifre varsayılan AssemblyAI (kelime zamanlı); 23.11.2026'dan beri `TRANSCRIPTION_PROVIDER` = assemblyai / soniox / whisper / youtube_captions; seçim Gemini, GPT, Claude ya da yerel Ollama; FastAPI + ARQ iş kuyruğu, Next.js arayüz, Docker Compose. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `a9205cd` sürümünde yalnız okundu. Lisans iş amaçlı değerlendirmeyi bile izne bağladığı için burada yalnız yöntem özetlenir.

- **Puan şeması:** kanca, ilgi, değer, paylaşılabilirlik her biri 0–25, toplam 0–100, ayrıca `hook_type` (question / statement / statistic / story / contrast / none). Her alt puan için dört bantlı cetvel; açılış cümlesi bağlam gerektiriyorsa kanca puanı düşer (`backend/src/ai.py:167-435`). [RESMÎ — kod]
- **Model öncesi sinyal:** tetik kelime, soru/ünlem, kısa satır, duraklama, hızlı konuşmacı değişimi ve ses enerjisi tepesi (`astats`) satır satır puanlanır; en iyi 12 satır "yalnız ipucu" olarak isteme girer (`backend/src/media/timeline.py:771-884`). [RESMÎ — kod]
- **Karşılaştırmalı yeniden sıralama:** ayrı ayrı puanlanan adaylar tek çağrıda yan yana sıralanır ("en iyisi 80–95, zayıf 50 altı"), sonra kod puanı sıraya göre azalan olmaya zorlar; hata olursa ilk sıra korunur (`ai.py:634-653`, `1458-1526`). [RESMÎ — kod]
- **Kırpma:** 3 fps / 480 px tek geçiş, YuNet yüz bulucu, %5 ölü bölge, kritik sönümlü yay (0,9 sn, saniyede genişliğin en çok %40'ı), en çok 90 anahtar kare; yüzsüz içerikte bulanık arka planlı tam kare. Oyun modu HUD'u (örneklerin ≥%60'ında sabit kenar pikseli) ve web kamerasını (≥%50 aynı yerde) bulur; varsayılan kapalı (`backend/src/media/reframing.py`, `gaming_layout.py`). [RESMÎ — kod]
- **Altyazı:** etkin kelime yalnız renkle ayrılır, büyütülmez (büyütme ortalı satırı titretir); satıra 140 ms'lik %92→%100 giriş; grup 0,25 sn duraklamada ve bağlaçtan önce kırılır; kelime duyulmadan 1 kare önce gösterilir (`captions.py:1040-1060`, `docs/dynamic-edits.md`). [RESMÎ — kod/belge]
- **Geçiş:** 26 referans klibin incelemesi "kesimlerin %98–100'ü sert" diyor; geçiş yalnız gerçek kesimde, 3 karelik beyaz flaş ya da ışık sızması, 20–40 sn'de en çok bir, flaştan 2 kare önce "whoosh" (`docs/dynamic-edits.md:246-345`). [RESMÎ — belge]
- **Performans döngüsü:** YouTube `statistics`, TikTok `video/query`, Instagram insights sayaçları saat başı cron ile (gönderi başına 6 saatte bir, 60 güne kadar) çekilir; klibin özellikleri yükleme anında anlık görüntü olarak saklanır. Etkisi ağırlık değil: `hook_type` ve süre kovasına göre özet, ≥3 ölçülmüş gönderiden sonra ≤2000 karakterlik düz metin olarak isteme "eşitlik bozucu" diye eklenir (`social_service.py`, `ai.py:787-798`). [RESMÎ — kod]
- **Döngünün zayıf yanları:** yaş normalleştirmesi yok (2 saatlik ile 50 günlük gönderi kıyaslanıyor), platformlar aynı ortalamada, keşif payı yok, modelin tahmin puanı gerçek sonuçla kıyaslanmıyor. Daha sağlam tasarım: hesap ve platform başına sabit yaşta (ör. 72 saat) "izlenme / hesabın medyanı" oranı, Bayes küçültmeli küçük bir sayısal düzeltme ve adayların bir kısmını düzeltmesiz bırakma. [TAHMİN — değerlendirme]

## Kurulum / kullanım

```bash
git clone https://github.com/FujiwaraChoki/supoclip
cd supoclip
docker compose up     # .env: AssemblyAI anahtarı + bir model anahtarı (ya da Ollama)
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Tek kişilik içerik üreticisi, kendi kanalı; Kick VOD'unu da alabilmesi; puanlama ve performans döngüsü fikri.
- **İşe yaramaz / sınırlar:** Canlı yayın yok; varsayılan deşifre bulutta (yerel Whisper seçeneği yeni); şirket ya da ajans kullanımı izne bağlı; kodu ve istem metinleri başka ürüne alınamaz.

## Alternatifler

- [OpenShorts](openshorts.md) (MIT çekirdek), [Cutawan](cutawan.md) (MIT), [Clips Kitty](clips-kitty.md) (AGPL).
- OpusClip, Klap, Vizard (ücretli bulut).

## Projelerle ilgisi

Klip araçları için "adayları yan yana karşılaştırıp yeniden sıralama" ve "yayın sonrası performansla öğrenme" fikirlerinin kaynağı; kod alınamaz.

## Keşif kaynağı

Instagram karusel gönderisi (@ai.byarsh), 24.11.2026. Gönderide lisans "AGPL-3.0" yazıyor; depo şu an ticari olmayan kaynak lisansında [ÇELİŞKİLİ]. 25.11.2026'da aynı gönderi yeniden görüldü.

**25.11.2026 notları:**

- Lisans dosyasının başlığı "Version 1.1 (November 19, 2026)"; README "önceki sürümler yayımlandıkları lisansla kalır" diyor, yani gönderideki AGPL-3.0 eski bir sürüme ait olabilir (hangi commit'e kadar AGPL olduğu doğrulanmadı). [RESMÎ — LICENSE, README]
- PR #573 (24.11.2026): ana ekranda "Pebble" adlı sohbet ajanı (Claude Sonnet 5.5; SupoClip'in kendi rotalarını kullanıcı adına çağırır, Free planda kilitli), ilk klip ücretsiz önizlemeli karşılama, paylaşım takvimi ve sürükle-bırak yeniden zamanlama. [RESMÎ — commit akışı]

## Kaynaklar

- [SupoClip GitHub README ve LICENSE](https://github.com/FujiwaraChoki/supoclip) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
