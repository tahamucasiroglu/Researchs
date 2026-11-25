# OpenShorts (mutonby/openshorts)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/mutonby/openshorts](https://github.com/mutonby/openshorts) |
| Kategori | Klip üretimi (uzun videodan dikey shorts) |
| Lisans | Çekirdek MIT; `cloud/` klasörü ayrı "OpenShorts Commercial License" (okunabilir, kendin kullanabilirsin; başkasına ücretli servis olarak sunamazsın) |
| Ücret | Kendin kurarsan ücretsiz (Gemini / fal / ElevenLabs / Upload-Post kullanımı kendi hesabından). Bulut sürümü 12 $/ay'dan; ücretsiz bulut planında filigran |
| Yerel mi | Kendi sunucunda (Docker) · 8 GB+ RAM; NVIDIA kart isteğe bağlı |
| Popülerlik | ≈9,8k yıldız, ≈2,1k çatal (25.11.2026; Ekim'de ≈6,3k) |

## Ne yapar

Podcast, webinar, yayın ya da röportaj videosunu verirsin; 3–15 tane 15–60 sn'lik dikey klip çıkarır: yüzü takip eden 9:16 kırpma, kelime kelime altyazı, kanca yazısı, "viral puanı", platforma göre başlık. Yanında yapay zekâ oyunculu reklam videosu (UGC), 30+ dilde dublaj ve YouTube başlık / küçük resim araçları var.

## Ne çözer (ne için yazıldı)

OpusClip gibi aylık ücretli klip servislerinin kendin barındırdığın ücretsiz karşılığı. Ajanlara MCP sunucusu, REST API, CLI ve webhook ile açılmış.

## Nasıl çalışır

Python 3.11 + FastAPI arka uç, React + Vite önyüz. faster-whisper (GPU'da Parakeet) ile deşifre; Gemini (ya da `LLM_BASE_URL` ile Ollama gibi OpenAI uyumlu yerel model) en iyi anları seçer; MediaPipe + YOLOv8 yüz takibi; sahneye göre düzen: yüz takibi, bulanık arka plan, iki konuşmacı üst üste, ekran kaydı. ffmpeg ve yt-dlp. Paylaşım Upload-Post aracı servisiyle. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `0f91d128` sürümünde yalnız okundu (çalıştırılmadı). Dosya yolları depo köküne göre.

- **Düzen seçimi:** Gemini'ye videodan 12 kare (1024 px) gönderilir ve kapalı bir soru sorulur: `none / screencast / split` (`gemini_worker.py:142-171`). Yorumlarındaki ders: modelden sayı/koordinat istemek tutmamış, kapalı seçim tutmuş; kare çözünürlüğü kare sayısından önemli. [RESMÎ — kod]
- **Sahne başına karar:** TransNetV2 (yedek PySceneDetect) sahne sınırı; sahneden 5 kare, ortalama yüz sayısı 0,5–1,2 ise yüz takibi, değilse bulanık arka planlı tam kare; 2 sn'den kısa sahne komşularına uyar (`main.py:576-650`). [RESMÎ — kod]
- **"Ağır tripod" kamera:** ölü bölge kırpma genişliğinin %25'i, büyük sıçrama 3 ardışık algılamada doğrulanmazsa yok sayılır, sahne kesmesinde yeni yüze anında atlanır (`main.py:116-275`). Yüz seçimi yüz alanına göre, etkin kişi ×3 "yapışkan". [RESMÎ — kod]
- **İki kişi üst üste:** iki yüz örneklerin ≥%50'sinde aynı karede olmalı (aynı kişinin iki çekimini eler); isteğe ağız bölgesi hareketi + ses RMS kapısıyla konuşan kişi (`split_layout.py`, `active_speaker.py`). [RESMÎ — kod]
- **Altyazı:** faster-whisper `condition_on_previous_text=False` (tekrar döngüsüne karşı); kelime başına ASS olayı bir sonraki kelimeye kadar sürer, etkin kelime 110 ms'de %90→%108 "pop"; yazı tipinin gerçek ölçüsüyle satır asla kırılmaz (`subtitles.py`). Büyük harfe `upper()` ile çeviriyor; Türkçe İ/ı için yanlış sonuç verir. Altyazı isteğe bağlıyken kliplerin yalnız %9'u altyazı almış, bu yüzden varsayılan açık (`main.py:1730`). [RESMÎ — kod]
- **"Viral puanı":** hesaplanmıyor, modelin 0–100 tahmini. İstem "tüm aralığı kullan, 70+ yalnız ilk 2 saniyede yakalayana, dolgu 30 altı" diyor; kod puanı yalnız sıralamada kullanır, fazla klibi puana göre budar, klip sayısının alt sınırını kodla zorlar (`clip_selection.py`). Gerekçe olarak verdikleri ölçüm: 1–3 klip alanların %0,4'ü, 4–9 alanların %16,1'i ertesi gün dönmüş. [RESMÎ — kod yorumu]
- **Küçük yerel modelde yapılandırılmış çıktı:** `json_schema` → `json_object` → biçimsiz merdiveni, pydantic doğrulama, varsayılanlı isteğe bağlı alanlar, 3 deneme; yerelde toplu iş 8 pencereden 3'e iner; model zaman değil pencere kimliği döner, zaman kodla ±1,5 sn içindeki kelime sınırına oturtulur (`llm_backend.py`, `clip_selection.py:457-520`). "3B model JSON döndürmüyor" notunun asıl nedeni büyük olasılıkla Ollama'nın 4096 jetonluk varsayılan bağlamında sessiz kesilme. [TAHMİN — kodda bağlam ayarı yok]
- **Dil:** bütün istemler İngilizce; dil `TRANSCRIPT_LANGUAGE` ile her bölümde tekrarlanır, örneklerin dili "these are English PATTERNS" ile etkisizleştirilir; en sağlam yol modelin kelime yerine **kelime indeksi** döndürmesi (`pro_mode.py:504-590`). [RESMÎ — kod]
- **Bilinen hata:** paylaşımda TikTok'a da Instagram açıklaması gidiyor (`app.py:9524`). [RESMÎ — kod]
- **Diğer:** reklam videosu (SaaSShorts) sabit 5 parçalı iskelet (kanca → sorun → çözüm → demo → çağrı), b-roll video modeli yerine görsel + Ken Burns; YouTube başlığı 25 aday → 4 ölçütlü eleştirmen → çeşitlilik; küçük resim yazısını model değil kod basar; üretilen görsele "AI-generated" XMP/EXIF damgası. [RESMÎ — kod]

## Kurulum / kullanım

```bash
git clone https://github.com/mutonby/openshorts
cd openshorts
docker compose up     # .env içine GEMINI_API_KEY (ya da LLM_BASE_URL ile yerel model)
```

Sonra tarayıcıdaki arayüzden video yüklenir ya da bağlantı verilir.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Konuşma ağırlıklı videolar (podcast, röportaj, eğitim); Docker bilen ve bulut ücreti istemeyen kullanıcı.
- **İşe yaramaz / sınırlar:** Kendi notu: 3B yerel modeller geçerli JSON döndürmüyor, 7–8B model ve ≈16k bağlam gerekir. Düzen seçimi, ekrandaki içerik tespiti ve sessiz video Gemini ister. Kendin kurduğunda işler 24 saatte silinir, yükleme 2 GB ile sınırlı. İşlemcide 8 dakikalık video 5–8 dk sürer (GPU'da ≈1 dk). YOLOv8 AGPL-3.0 olduğu için o parça kapalı bir ürüne alınamaz.

## Alternatifler

- [SupoClip](supoclip.md), [Cutawan](cutawan.md), [Clips Kitty](clips-kitty.md) — aynı işi yapan açık / kaynak-açık araçlar.
- OpusClip, Klap, Vizard — ücretli bulut servisler.
- zhouxiaoka/autoclip, FunClip — başka açık kaynak klipçiler.

## Projelerle ilgisi

Uzun yayın ya da videodan klip çıkaran araçlar için doğrudan rakip ve düzen modları (yüz takibi, iki konuşmacı, ekran kaydı) örneği.

## Keşif kaynağı

Instagram karusel gönderisi (@ai.byarsh, "GTA 6 creators, these 4 open-source AI tools…"), 24.11.2026; 25.11.2026'da aynı gönderi yeniden görüldü.

**25.11.2026 notları:**

- GitHub depoyu [kamilstanuch/Autocrop-vertical](https://github.com/kamilstanuch/Autocrop-vertical)'ın çatalı olarak gösteriyor; üst depoda lisans dosyası yok (bütün hakları saklı). OpenShorts'ta o koddan ne kaldığı doğrulanmadı; kırpma kodunu kopyalamadan önce dikkat. [RESMÎ — GitHub sayfası]
- `requirements.txt`'te `ultralytics==8.4.46` (YOLOv8, AGPL-3.0) ve `transnetv2-pytorch==1.0.5` var; README sahne sınırı için yalnız PySceneDetect diyor. [RESMÎ]
- Son commitler (24.11.2026): isteğe bağlı konuşma dili yoklaması; ekran kartı belleği doluyken deşifrenin hata vermek yerine yer açılmasını beklemesi. Yayımlanmış sürüm yok (749 commit). [RESMÎ — commit akışı]

## Kaynaklar

- [OpenShorts GitHub README](https://github.com/mutonby/openshorts) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
