# Lemo-Opuscar (lemomo-ai/lemo-opuscar)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (2.0.0, 12.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/lemomo-ai/lemo-opuscar](https://github.com/lemomo-ai/lemo-opuscar) · [galeri](https://lemomo-ai.github.io/lemo-opuscar/) |
| Kategori | Video üretimi (Claude Code için kodla film stilleri kütüphanesi ve becerisi) |
| Lisans | **Karma:** kod MIT; stil belgeleri ve rehberler (tüm `.md`, `STYLE.md`) CC BY-NC 4.0 + kendi filmlerin için ek izin; demo filmler CC BY 4.0. Üçüncü taraf malzeme, 6 seslendirme kaydı ve Anthropic'in "Clawd" karakteri hariç. Ürettiğin filmler senindir |
| Ücret | Ücretsiz; ajan kullanımı kendi hesabından (README: film başına 30–60 dakika ve "epey token"). Belgelerin ürün içinde ticari kullanımı ücretli lisans ister |
| Yerel mi | Yerel · Node 20+, ffmpeg 7+, Python 3.11+ (ya da uv); macOS'ta geliştirilmiş, Linux "çalışmalı", Windows'ta Git Bash ya da WSL; 3B ve shader ağır stiller GPU ister |
| Popülerlik | ≈23,9k yıldız, ≈3,2k fork (02.12.2026) |

## Ne yapar

Kodlama ajanına 99 hazır film stili verir: bir stil seçersin, hikâyeni söylersin, ajan filmi baştan sona kodla yapar. Video modeli ve stok görüntü kullanılmaz: kareler Canvas ve WebGL sayfalarında zamanın fonksiyonu olarak çizilip başsız Chrome'da tek tek yakalanır, müzik ücretsiz örnek kütüphanelerinden kodla bestelenir, anlatım metinden sese (TTS) üretilir, hepsi ffmpeg ile birleştirilir. Örnek (README'den): "Make a 45-second film in the watercolor style about the coffee farm my family runs. Warm female narrator." Ajan konu hakkında karar veremediği noktaları, kendi ses / müzik / malzemen olup olmadığını ve önce storyboard görmek isteyip istemediğini bir kez sorar, sonra filmi üretir. [RESMÎ — README]

Stiller 15 kategoride (kurgu ve belgesel, resim, eskiz, geleneksel el sanatları, baskı, grafik ve tipografi, çizgi diyagram, çizgi film, oyun, film ve bant, ekran ve arayüz, ışık, 3B ve minyatür, ölçüm ve kanıt, veri ve harita); her stilin kodla yapılmış bir demo filmi ve galeride bir sayfası var. "Make a style your own" akışıyla bir stili kendi marka renklerine, logona, karakterlerine göre değiştirip `~/lemo-my-styles/` altında saklayabilir ya da boş sayfadan yeni stil kurabilirsin. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Ücretli video modeli olmadan, stil tutarlılığı yüksek kısa film / açıklayıcı / lansman / haber / müzik videosu üretmek. Asıl değer kod değil stil istemleridir: her `STYLE.md` bir görsel dilin paletini, malzemesini, kamera dilini ve sesini ajanın uygulayacağı biçimde tarif eder. README stillerin Claude ile ayarlandığını, Claude Fable, Opus ve Sonnet'te çalıştığını, başka modellerin iyi sonuç vermeyebileceğini söylüyor (Claude Code'da `/effort high` öneriliyor). [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README ve TECHNIQUE.md]

- Ajan üç rehber okur: `DIRECTOR.md` (hikâye, ses, ritim, kamera, öz denetim), `TECHNIQUE.md` (kare kare render, ses, müzik, miks), `styles/<stil>/STYLE.md` (stilin görünüşü ve sesi).
- **Görüntü:** `window.render = (t) => {…}` ile her kare deterministik çizilir (`Date.now()` yok, tohumsuz rastgelelik yok); `core/render/video.mjs` kareleri başsız Chrome'da paralel işçilerle yakalar, `still.mjs` inceleme kareleri, `readcheck.mjs` ekrandaki yazının okunacak kadar kaldığını denetler. Varsayılan 1920×1080, 24 fps; dikey için `--size 1080x1920`. HyperFrames ya da Remotion kullanmaz, kendi yakalayıcısı var.
- **Ses:** anlatım varsayılan olarak Kokoro (İngilizce, yerel); Çince için edge-tts (çevrimiçi); faster-whisper ile ses kontrolü ve kelime zamanları. Müzik sentezlenir ya da `sampler.py` gereken örnek kütüphanelerini indirir. Miks iki geçişli loudnorm ile −14 LUFS.
- Kurulum katmanlı: çekirdek (npm paketleri, başsız tarayıcı, Python ortamı) ≈350 MB; ses katmanı ≈0,55 GB + Whisper modeli.
- Üç stil (Manga Panels, Text Flash Cuts, Comic History Cartoon) karakterleri senin getirdiğin bir görsel üreticiyle çizer (ör. görsel üretebilen bir Codex CLI hesabı); diğerleri yalnız kodla çalışır.
- Üçüncü taraf malzeme (Poly Haven CC0 modeller, OFL fontlar, örnek kütüphaneleri) her demonun `CREDITS` dosyasında ve `REUSE.toml`'da kayıtlı.

## Kurulum / kullanım

```sh
# Beceri (önerilen)
claude plugin marketplace add lemomo-ai/lemo-opuscar
claude plugin install lemo-opuscar@lemolab

# ya da depoyu klonla
git clone https://github.com/lemomo-ai/lemo-opuscar.git
cd lemo-opuscar
claude
```

Beceri ilk kullanımda rehberleri, araçları ve stil istemlerini `~/lemo-opuscar` klasörüne indirir; her filmin projesi başladığın klasöre yazılır. Başka ajanlar için `plugin/skills/lemo-opuscar/` beceri klasörüne kopyalanır. Kararsızsan `/lemo-opuscar:lemo-opuscar` yazınca dil ve ne yapmak istediğin sorulur. Ubuntu 24.04'ün ffmpeg 6.1'i eski kalır; README statik derleme öneriyor.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Stilize açıklayıcı, belgesel kesiti, ürün lansmanı, veri / harita filmi, müzik videosu; model ücreti olmadan tekrar üretilebilir film; kendi kanalına ait bir görsel dili "stil dosyası" olarak saklayıp her videoda tutarlı kullanmak; iyi yazılmış stil istemlerinin nasıl göründüğünü incelemek.
- **İşe yaramaz / sınırlar:**
  - **Lisans tuzağı:** kod MIT olsa da asıl değer olan stil belgeleri 2.0.0'dan beri CC BY-NC 4.0. Kendi filmlerinde (ticari ve müşteri filmleri dahil) kullanmak ek izinle serbest; ama belgeleri ya da uyarlamalarını ticari bir ürün / servisin içine koymak, satmak ya da başkalarıyla paylaşmak ticari lisans ister. README bunu stillerin ücretli ürünlerde yeniden paketlenip satılmasına tepki olarak açıklıyor. 2.0.0 öncesi sürümler ve onlardan alınan çatallar eski lisanslarında kalır. [RESMÎ — LICENSE]
  - Demo filmlerdeki Anthropic karakteri Clawd, Claude arayüzü ve diğer markalar, 6 seslendirme kaydı (Edge TTS, Doubao TTS) ve yeniden yaratılmış film sahneleri hiçbir lisansla verilmiyor; demo filmleri yeniden kullanırken bunlara dikkat. [RESMÎ — LICENSE]
  - Ağır ve pahalı: film başına 30–60 dakika ajan çalışması; stiller Claude için ayarlandığından başka modellerle kalite düşebilir.
  - Windows birincil hedef değil (Git Bash / WSL); 3B ve shader stilleri GPU olmadan yavaş. [RESMÎ — TECHNIQUE.md]
  - Türkçe anlatım için yerel bir varsayılan ses yok (Kokoro İngilizce, edge-tts çevrimiçi); kendi sesin ya da hakkını aldığın bir ses gerekir. [TAHMİN — README'deki ses listesinden çıkarım]
  - Gönderideki "99 stil" doğru (README ve depo açıklaması 99 diyor; 12.11.2026'da 33 stil eklenmiş). Eski README kopyalarında ve üçüncü taraf yazılarda 43, OPUSCAR 98 filminde 98 stil geçtiği için sayılar kaynaktan kaynağa değişiyor. Depo 26.09.2026'da açıldı; telif hakkı 23.11.2026'dan beri bir şirkete (LemoLab) devredilmiş.

## Alternatifler

- [LumReels](lumreels.md) — aynı "stil metni + ajan sahneyi kodlar" fikri, 100+ stil, dikey 1080×1920, web arayüzü ve MCP; MIT. Lemo-Opuscar ile ilişkisi yok: farklı ekip, LumReels HyperFrames ile render ediyor, çatal değil.
- [cinecode](cinecode.md) — fikirden kodla çizilmiş film becerisi, malzeme seçenekleri (3B, boya, kil, piksel…); MIT.
- [Remotion Agent Skills](remotion-skills.md) — React tabanlı kodla video.
- [HyperFrames](hyperframes.md) — HTML'den deterministik video motoru; Apache-2.0.
- [raea](raea.md) — GPU'da çizen kodla video motoru; FSL-1.1.

## Projelerle ilgisi

Video modeline para vermeden stil tutarlı içerik üreten projelerde hazır stil kütüphanesi; ayrıca "bir görsel dili ajanın uygulayacağı metin olarak yazma" ve `REUSE.toml` ile dosya bazında lisans kaydı tutma desenleri kendi başına örnek alınabilir (stil metinlerini kopyalamadan, yöntem olarak).

## Keşif kaynağı

Instagram gönderisi (@open.source.trend), 30.11.2026; gönderide depo adı yoktu, #lemoopuscar etiketinden WebSearch ile lemomo-ai/lemo-opuscar bulundu. 02.12.2026'da okundu. Gönderideki iddialar (video modeli değil kodla film stüdyosu, 99 hazır stil + kendi stilin, hikâyeni ver Claude Code filmi yapsın, WebGL, ffmpeg) README ile örtüşüyor; stil belgelerinin ticari olmayan lisansı gönderide geçmiyor.

## Kaynaklar

- [Lemo-Opuscar GitHub README](https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/main/LICENSE) — kod MIT, belgeler CC BY-NC 4.0, filmler CC BY 4.0 [RESMÎ]
- [TECHNIQUE.md](https://raw.githubusercontent.com/lemomo-ai/lemo-opuscar/main/TECHNIQUE.md) — gereksinimler, render ve ses hattı [RESMÎ]
- [Sürümler](https://github.com/lemomo-ai/lemo-opuscar/releases) — 2.0.0, 12.11.2026 [RESMÎ]
- [Commit akışı](https://github.com/lemomo-ai/lemo-opuscar/commits/main.atom) — son commit 26.11.2026 [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/lemomo-ai/lemo-opuscar) — oluşturulma 26.09.2026, yıldız ve fork sayısı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
