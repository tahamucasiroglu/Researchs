# Cutawan (JeremySNR/cutawan)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif, küçük ve yeni

| Künye | |
|---|---|
| Bağlantı | [github.com/JeremySNR/cutawan](https://github.com/JeremySNR/cutawan) |
| Kategori | Klip üretimi (masaüstü, konuşan kişi takipli shorts) |
| Lisans | MIT |
| Ücret | Ücretsiz; API kullanımı kendi hesabından (README tahmini: video saati başına ≈0,36 $ Whisper deşifresi + birkaç sent model) |
| Yerel mi | Masaüstü (Windows `.exe`, macOS Apple Silicon, Linux AppImage); deşifre API ya da yerel faster-whisper; an seçimi API ister |
| Popülerlik | ≈97 yıldız, 24 çatal (25.11.2026); son sürüm v0.16.0 (22.11.2026) |

## Ne yapar

Docker'sız bir masaüstü uygulaması: uzun videodan altyazılı dikey klipler çıkarır; **konuşan kişiyi** takip eden 9:16 kırpma yapar (iki kişilik podcast'te kadraj konuşana kayar); 12 karaoke + 5 animasyonlu altyazı stili sunar.

## Ne çözer (ne için yazıldı)

OpenShorts / SupoClip gibi Docker ve sunucu kurmak istemeyen içerik üreticisine kur-çalıştır bir program vermek.

## Nasıl çalışır

Electron + React + TypeScript; ffmpeg gömülü. Deşifre Whisper API ya da yerel faster-whisper (Python). Yüz bulma **YuNet** (UltraFace yalnız yedek; kodda doğrulandı), konuşan kişi tespiti **LR-ASD** (Active Speaker Detection), ikisi de ONNX Runtime ile cihazda. An seçimi OpenAI uyumlu API, OpenRouter ya da beta "ChatGPT/Codex" yolu. Analizde yalnız metin ve örnek kareler gönderilir, videonun tamamı yüklenmez. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `861ab2a` sürümünde yalnız okundu (MIT).

- **Hat (klip başına, işlemcide, ONNX Runtime):** 25 fps; kare farkı >24 sahne kesmesi; yüz her 5. karede (YuNet); yüz izleri IoU ≥0,25 ile, 0,6 sn'ye kadar kayıp kapatılır, 0,4 sn'den kısa iz atılır (`src/main/pipeline/asd.ts`, `facetracks.ts`). [RESMÎ — kod]
- **Konuşan kişi (LR-ASD):** yüzden ağza ortalı 112×112 gri kırpma + 13 katsayılı MFCC; ön uç ve arka uç iki ONNX; arka uç 1–6 sn pencerelerle çalışıp ortalanır; logit >0 "konuşuyor". Model yoksa yedek: ağız bölgesi hareketi eksi üst yüz hareketi. [RESMÎ — kod]
- **Geçiş kuralları (`speaker.ts:311-454`):** rakip 0,4 sn kesintisiz konuşmadıkça geçiş yok; ikisi de konuşuyorsa rakip 1 logit önde olmalı; geçişten sonra 1 sn bekleme; değişim kayma değil **kesme**. Pratikte en kısa çekim ≈1,4 sn. [RESMÎ — kod]
- **Bölünmüş ekran:** iki kişi ±2,5 sn içinde ≥0,6 sn konuşuyorsa üst/alt; en kısa 3 sn, büyütme ≤3,2×, soldaki üstte (`speakerSplit.ts`). [RESMÎ — kod]
- **Sanal kamera:** yüz kırpma genişliğinin ±%20 bandında kaldıkça kamera durur; kaydırma saniyede 0,9 genişlik, 0,5–1,4 sn; ölçümleri "yüz merkezden uzakta" süresini %2,2'den %0,4'e indirmiş (`src/shared/cameraPath.ts`, `docs/speed-and-framing-validation.md`). Küçük yüzlü çekimlerde (karelerin %30'undan azı kullanılabilir) kırpma yerine sığdırma. [RESMÎ — kod/belge]
- **Altyazı:** 12 libass stili (etkin kelime 70 ms'de %109) ve 5 animasyonlu stil; animasyonlular Canvas 2D ile gizli Chromium'da kare kare çizilip ffmpeg'e ham RGBA olarak verilir, aynı kare bir kez çizilir; hareket sönümlü yay (ör. ω=32, ζ=0,55). [RESMÎ — kod]
- **İstem:** satırlar konuşmacı etiketli; "cevaba dayanan klip onu doğuran soruyu da içermeli" ve podcast türünde "konuk tanıtımı, sponsor okuması tek başına klip olmaz" kuralları (`highlights.ts:419`, `videoTypePrompt.ts:16`). [RESMÎ — kod]
- **Ağırlık lisansı:** LR-ASD kodu MIT, ama eğitim verisi TalkSet (VoxCeleb2 + LRS3); LRS3 lisansı TED şartları ve CC BY-NC-ND'ye uyulmasını istiyor → ticari kullanımda belirsiz. YuNet/UltraFace eğitim verisi WIDER FACE. [3. TARAF — veri seti lisansları]

## Kurulum / kullanım

GitHub Releases'tan işletim sistemine göre kurulum dosyası indirilir; ilk açılışta API anahtarı (ya da Codex girişi) girilir, video seçilir, klipler önizlenip dışa aktarılır. macOS sürümü imzasız, ilk açılışta Sistem Ayarları'ndan onay ister.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Podcast ve röportaj (2–3 konuşmacı); kurulum bilmeyen kullanıcı; konuşan kişi tespitinin nasıl yapıldığını öğrenmek (MIT kod).
- **İşe yaramaz / sınırlar:** Deşifre varsayılanı İngilizce; yapay zekâ an seçimi bağlantısız çalışmaz; doğrudan TikTok / YouTube yükleme yok (yol haritasında); Claude aboneliğiyle değil yalnız API ya da OpenRouter ile çalışır; birkaç özellik beta.

## Alternatifler

- [Clips Kitty](clips-kitty.md) — Windows, tamamen yerel, TalkNet-ASD ile konuşan kişi takibi (AGPL).
- [OpenShorts](openshorts.md), [SupoClip](supoclip.md).

## Projelerle ilgisi

Otomatik shorts düzeni (konuşanı büyüt, birden çok kamera) yapan araçlar için MIT lisanslı konuşan kişi takibi örneği; model ağırlıklarının lisansı ayrıca denetlenmeli.

## Keşif kaynağı

Instagram karusel gönderisi (@ai.byarsh), 24.11.2026. Gönderide "12 caption styles" yazıyor; toplam 17 (12 karaoke + 5 animasyonlu). 25.11.2026'da aynı gönderi yeniden görüldü.

**25.11.2026 notları:**

- LR-ASD README'sine göre ağırlıklar **AVA-ActiveSpeaker** verisinde eğitilmiş (TalkSet / LRS3 TalkNet'e ait); yukarıdaki "TalkSet (VoxCeleb2 + LRS3)" notu bu kaynakla çelişiyor [ÇELİŞKİLİ]. LR-ASD kodu MIT (Copyright 2025); AVA-ActiveSpeaker veri lisansı doğrulanmadı. [RESMÎ — LR-ASD README, LICENSE]
- README yüz bulucu olarak yalnız UltraFace'i anıyor; YuNet kod okumasından. [RESMÎ — README]
- `docs/speaker-diarization.md`: konuşmacı ayrıştırma 3D-Speaker CAM++ (belgeye göre Apache-2.0, sherpa-onnx ONNX; boyut + SHA-256 sabitli); 1,5 sn pencere, 0,75 sn adım, kosinüs uzaklığında kümeleme (kesim 0,6). Modelsiz tepki tespiti: çarpma, alkış, kahkaha, müzik (50 ms karede ses yüksekliği, spektral akı ve düzlük). Belge "gerçek kayıtlarda doğrulanmadı" diyor. [RESMÎ]

## Kaynaklar

- [Cutawan GitHub README](https://github.com/JeremySNR/cutawan) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
