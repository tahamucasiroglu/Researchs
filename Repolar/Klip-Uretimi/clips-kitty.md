# Clips Kitty / Clips Studio (ColinGPT9/clips-studio)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif (1.1.3'e kadar adı Clips Studio; 2.1.0'dan beri eklenti sistemi)

| Künye | |
|---|---|
| Bağlantı | [github.com/ColinGPT9/clips-studio](https://github.com/ColinGPT9/clips-studio) |
| Kategori | Klip üretimi (yerel, Windows, yayın / VOD odaklı) |
| Lisans | Uygulama AGPL-3.0-or-later; eklenti SDK'sı ve örnek eklentiler MIT; katalog dosyası CC0-1.0 |
| Ücret | Ücretsiz; bulut model ve paylaşım servisleri kullanılırsa kendi hesabından |
| Yerel mi | Yerel · Windows 10/11 · en az RTX 2060 6 GB, 16 GB RAM, ≈20 GB disk (önerilen RTX 3060 12 GB) |
| Popülerlik | ≈658 yıldız, 142 çatal (25.11.2026; Ekim başında 93) |

## Ne yapar

Yayın, VOD, podcast ya da dosyadan en iyi anları bulur, 9:16 kırpar, kelime eşlemeli altyazı gömer, başlık / açıklama / etiket yazar; 19 dile çeviri, altyazı ve dublaj; YouTube'a doğrudan, diğer 8 platforma aracı servisle (WoopSocial, Upload-Post) gönderim. Kick ve Twitch VOD'u alır.

## Ne çözer (ne için yazıldı)

Opus Clip, Klap, Vizard gibi kredili bulut servislerin ücretsiz, kendi bilgisayarında çalışan karşılığı; özellikle yayıncılar ve oyun içeriği (oyun + kamera düzenleri).

## Nasıl çalışır

Python motoru + Windows uygulaması. faster-whisper (large-v3-turbo) deşifre; Ollama ile yerel model (varsayılan gemma:7b; Gemma 3/4, Qwen3, Mistral Nemo, Phi-4) ya da OpenRouter ve doğrudan bulut API'leri; YOLOv8 + OpenCV + TalkNet-ASD ile takip. Yerel HTTP API (127.0.0.1:8765, kimliksiz) ve MCP sunucusu; eklenti SDK'sı. Twitch'te sohbet tekrarını izleyici sinyali olarak kullanır. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `bd39d8b` (2.1.0) sürümünde yalnız okundu (AGPL: yalnız yöntem).

- **YouTube bağlama:** paylaşılan OAuth istemcisi yok; kullanıcı Google Cloud projesi açıp istemci kimliği ve sırrı yapıştırır; uygulama içi 10 adımlık sihirbaz, "Publish app" vurgusu (yoksa oturum 7 günde düşer), anlaşılır hata iletileri (`publish/oauth.py`). Yükleme sonrası gizlilik geri okunur; yerel kota sayacı Pasifik gece yarısı sıfırlanır (`publish/quota.py`). [RESMÎ — kod]
- **Kota gerçeği:** `videos.insert` Haziran 2026'dan beri ayrı kovada, proje başına günde 100 yükleme (Google belgesi). Araçtaki "denetimsiz projeden yüklenen video kalıcı özel olur" notu eskimiş; güncel belge bu kısıtın kalktığını söylüyor. [RESMÎ — Google belgesi]
- **Çeviri (19 dil):** ayrı çeviri modeli yok, aynı LLM; 7B modelde JSON yerine **numaralı satır** ("12: metin"), altyazı parçaları cümleye birleştirilip çevrilir ve uzunluk oranıyla eski zaman yuvalarına geri dağıtılır; istem uzunluğu, küfrün şiddetini ve özel adları korur (`multilingual/translate.py`). [RESMÎ — kod]
- **Dublaj:** Piper; her cümle sentezlenip ölçülür, süre ±%10 dışındaysa `length_scale` (0,72–1,45) ile yeniden sentezlenir (sonradan hızlandırmadan daha doğal); özgün ses %12'ye kısılır, kaynak ayrıştırma yok (`multilingual/dub.py`). [RESMÎ — kod]
- **Başlık/açıklama:** klip seçildikten sonra ayrı istem, 8'li toplu ve "her başlık farklı"; gemma3:4b `format` ile döngüye girdiği için ikinci denemede `format` kaldırılır, `num_ctx=8192` açıkça verilir; başarısızlıkta açıklama boş bırakılır (kalıp yedek metin TikTok'ta "özgün olmayan içerik" işaretine yol açmış) (`analysis/metadata.py`, `llm/ollama_backend.py`). [RESMÎ — kod]
- **Deşifre:** faster-whisper, `beam_size=1` ("beam 5'ten ~2,4 kat hızlı, çıktı neredeyse aynı"), `condition_on_previous_text=False`, `hotwords`; kelime zamanı Whisper'ın kendisinden (wav2vec2 hizalaması yok). [RESMÎ — kod]
- **Dağıtım:** Microsoft Store MSIX paketi imzasız yüklenir, Store sertifikasyondan sonra imzalar → SmartScreen uyarısı çıkmaz; bireysel geliştirici hesabı ücretsiz. Ret sebepleri: arama terimlerinde platform markası (10.1.3), önerilen ile kurulu modelin uyuşmaması. Model ağırlığı "veri, kod değil" diye sertifika notunda açıklanır (`docs/MSSTORE.md`). [RESMÎ — belge]
- **Disk/model:** LLM paketlenmez; ekran kartı belleğine göre tek model seçilir (VRAM yok → 4B, ≥16 GB → 27B); eksik model işi çökertmez, özellik zayıflar; temizlik sayfası sahipsiz dosyaları siler, kullanılan kaynak videoyu asla otomatik silmez (`llm/manager.py`, `core/housekeeping.py`). [RESMÎ — kod]

## Kurulum / kullanım

Microsoft Store, Web Setup ya da `winget` ile kurulur; Ollama ve modeller kurulum sırasında gelir. Motor Docker ile de çalıştırılabilir.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** GPU'lu, ücretsiz ve yerel çalışmak isteyen yayıncı; çok dilli dublaj; ajanla (MCP) otomasyon.
- **İşe yaramaz / sınırlar:** Canlı yayın yok; Kick'te sohbet sinyali yok ("Kick yayın bitince sohbeti siliyor"); Türkçe arayüz eksik (≈68 metin İngilizce); Mac sürümü yok; yerel API kimliksiz (aynı makinedeki her program erişebilir); AGPL olduğu için kodu kapalı bir ürüne alınamaz.

## Alternatifler

- [OpenShorts](openshorts.md), [Cutawan](cutawan.md), [SupoClip](supoclip.md).
- Ücretli: Eklipse, Cut.Pro, OpusClip.

## Projelerle ilgisi

Yerelde, yayın VOD'undan klip çıkaran araçlar için en yakın açık kaynak rakip; düzen, eklenti ve MCP yaklaşımı örneği.

## Keşif kaynağı

Instagram karusel gönderisi (@ai.byarsh), 24.11.2026; 25.11.2026'da aynı gönderi yeniden görüldü.

**25.11.2026 notları:**

- Son sürüm "2.1: Basketball, and a Marketplace for new pipelines"; yakın commitler: MCP'ye `start_queue` ve `clip_posts` araçları (#288), FFmpeg 9 ile klip üretimi ve "bütün klipler başarısızsa işi başarısız say" (#286). [RESMÎ — commit akışı]
- NOTICE: ultralytics/YOLOv8 AGPL-3.0, TalkNet-ASD MIT, faster-whisper MIT; basketbol modeli E-BARD (YOLOv8n) CC BY 4.0, ultralytics ile çalıştığı için YOLOv8 ağırlıklarına AGPL koşulları uygulanıyor. Yeşil ekran / chroma key özelliği yok. [RESMÎ — NOTICE, README]

## Kaynaklar

- [Clips Kitty GitHub README](https://github.com/ColinGPT9/clips-studio) [RESMÎ]
- [Clips Kitty sitesi](https://colingpt9-clips-studio.static.hf.space/) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
