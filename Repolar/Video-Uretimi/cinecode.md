# cinecode (sarpstar/cinecode)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (genç proje)

| Künye | |
|---|---|
| Bağlantı | [github.com/sarpstar/cinecode](https://github.com/sarpstar/cinecode) |
| Kategori | Video üretimi (kodlama ajanı becerisi: fikirden kodla çizilmiş film) |
| Lisans | MIT (kit). Filme giren font, müzik, görsel ve sesler kendi lisanslarında |
| Ücret | Ücretsiz; ajan kullanımı kendi hesabından, dış ses isteğe bağlı (kendi Gemini / ElevenLabs anahtarın ya da ücretsiz yerel sesler) |
| Yerel mi | Yerel · Node.js 22+, Python 3.9+, ffmpeg, Chrome / Chromium / Edge, Chrome'un kullanabildiği bir GPU; araç çalıştırabilen bir kodlama ajanı şart |
| Popülerlik | ≈3,2k yıldız, 533 fork (29.11.2026) |

## Ne yapar

Claude Code, Cursor ve benzeri kodlama ajanlarına kurulan bir beceridir (skill): tek cümlelik fikri alır, ajan senaryoyu yazar, her kareyi kodla kurar, sesi tasarlar ve bitmiş bir MP4 verir. Görüntüyü bir video modeli üretmez; kareler başsız (headless) Chrome'da koddan çizilir. Örnek (kurgusal): boş bir klasörde ajana "cinecode ile bir film yapalım: gökyüzü neden mavi, 45 saniye, Instagram dikey" yazarsın; ajan birkaç soru sorar (filmin neyden yapılacağı, süre, ses), saniye saniye planı gösterir, önce iki sahneyi kare olarak onayına sunar, sonra yarım boy taslağı ve en sonunda tam boy `<başlık>.mp4` dosyasını üretir. [RESMÎ — README]

Kısa film, 10 dakikayı aşan YouTube videosu, reklam / ürün filmi, dikey açıklayıcı ve kendi şarkına müzik videosu hedeflenir. Malzeme seçenekleri: gerçek ışıklı 3B, 2B animasyon, boya, mürekkep, kâğıt, kil, hareketli grafik, piksel. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Ücretli video modeli ya da kurgu programı olmadan, yalnızca bir kodlama ajanıyla baştan sona film çıkarmak. Model maliyeti yoktur, her kare zamanın saf fonksiyonu olduğu için yeniden render birebir aynıdır ve tek bir sahne, filmin geri kalanına dokunmadan düzeltilebilir. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- İki mod: **Hızlı mod** tüm filmi tek bir `film.html` dosyasında kurar (Canvas 2D ya da three.js / WebGL, ses Web Audio ile aynı dosyada), yaklaşık 3 dakikaya kadar, 1–2 revizyon turu. **Film modu** altı onaylı adımla ilerler (görüşme, yol haritası, senaryo, stil karesi, animatik, render) ve sekiz görünüm ön ayarlı three.js sahneleri kullanır.
- İki amaç: sinematik film ya da reklam ve ürün (9:16, 1:1, 16:9 sürümler güvenli alanlarıyla).
- `scripts/capture.mjs` kareleri başsız Chrome'da tek tek yakalar, ffmpeg MP4'e çevirir; `mix.py` ve `master_audio.py` sesi karıştırıp −14 LUFS'e getirir; `qc.py` kalite kontrollerini yapar (ilk 2 saniyede hareket, ses yüksekliği, okunurluk, tekrar).
- Betikler yalnızca Python standart kütüphanesi ve Node kullanır; three.js sabitlenmiş sürümle CDN'den yüklenir, pakete dahil değildir.
- Claude Code'da üç kancayla çalışan bir "bekçi" (`guard.py`) kuralları anında uygular: sohbet büyüyünce hatırlatma, yardımcı ajan başına 25 adım sınırı, anahtar dosyasının kapalı kalması. Bekçi yalnızca Claude Code'da çalışır (2.1.295 ve sonrası).
- Dışarıdan giren her dosya (açık arşiv görseli, CC0 / CC BY müzik, font) indirildiği anda `LICENSES.csv`'ye yazılır; final filmin yanına `<film adı>-credits.txt` bırakılır.
- API anahtarları film klasörüne değil `~/.cinecode/keys.env` dosyasına girer.

## Kurulum / kullanım

Claude Code'da "cinecode skill'ini https://github.com/sarpstar/cinecode adresinden kur" demek yeterli; elle:

```bash
# Claude Code
git clone https://github.com/sarpstar/cinecode.git ~/.claude/skills/cinecode

# Cursor
git clone https://github.com/sarpstar/cinecode.git ~/.cursor/skills/cinecode

# Sonra boş bir klasörde
mkdir filmim && cd filmim && claude
# ve: "Kısa film yapmak istiyorum"
```

Yalnızca tek bir yere kurulur; ajan iki kopya görmemelidir. Eksik araçları (Node, ffmpeg, git) ajan onay alarak kurar.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Hareketli grafik, açıklayıcı, veri belgeseli, stilize kısa film; video modeline para vermeden tekrarlanabilir üretim; Türkçe anlatım (README Türkçe, yasaklı klişe listesi ve font denetimleri Türkçe için de var).
- **İşe yaramaz / sınırlar:**
  - Fotogerçekçi insan yüzü ve canlı çekim görünümü hedef değildir; README yakın plan yüzlerin en iyi stilize ya da siluet olarak çalıştığını söyler.
  - Ücretsiz olan kittir; ajan kullanımı ücretsiz değildir. README Hızlı modda 30–60 saniyelik bir filmin genellikle 100–250 ajan adımı sürdüğünü, film uzadıkça zaman ve kullanımın arttığını belirtir.
  - Windows'ta testler çalışıyor ama README'ye göre "baştan sona bir film henüz denenmedi". Codex ve Antigravity'de çalıştığı kullanıcı bildirimidir; önerilen ortam Claude Code.
  - GPU yoksa render işlemciye düşer: test için yeter, tüm film için yavaştır.
  - Arama, referans, müzik ve ilk font indirmeleri ağ ister; render ve miks çevrimdışı çalışır.
  - Çok genç proje: depo 03.11.2026'da açılmış, commit akışında 9 commit var, sürüm (release) yayımlanmamış, tek bakımcı. 26 günde ≈3,2k yıldız ilgiyi gösterir, olgunluğu değil. [TAHMİN — depo verisinden çıkarım]
  - Ticari kullanım kit açısından serbest (MIT), ama filme giren üçüncü taraf malzemenin lisansından yayınlayan sorumludur; README bunun hukuki tavsiye olmadığını açıkça yazar. CC BY malzeme kullanıldıysa kredi dosyası video açıklamasına konmalıdır.
  - Gerçek kişi ve olay anlatan belgesellerde "her iddia kaynağıyla" yazılır deniyor; kaynakların doğruluğunu yine de insan denetlemelidir. [TAHMİN — genel değerlendirme]

## Alternatifler

- [Remotion Agent Skills](remotion-skills.md) — aynı "kodla video" fikri, React bileşenleriyle; Remotion'ın kendi lisansı var.
- [OpenMotion](openmotion.md) — referans videoyu HTML ile yeniden kuran stüdyo ve zaman çizelgesi editörü; Apache-2.0.
- [ReelMimic](reelmimic.md) — referans videonun temposundan özgün 2B animasyon.
- [raea](raea.md) — React/TS kodundan GPU'da video çizen motor; FSL-1.1 (rakip ürün yasağı).

## Projelerle ilgisi

Sosyal medya açıklayıcısı, ürün tanıtımı ya da belgesel tarzı içerik üreten projelerde model maliyeti olmayan bir üretim hattı; ayrıca "ajan becerisi + bekçi kancaları + lisans kaydı" tasarımı kendi başına incelenmeye değer bir desen.

## Keşif kaynağı

Instagram gönderisi (@aiwithbibek), 06.11.2026; 29.11.2026'da okundu. Gönderideki iddialar (tek fikirden film, headless Chrome'da kodla çizim, ses tasarımı, MP4, malzeme seçenekleri, ilk iki sahne onayı, Node.js 22+ / Python / ffmpeg / Chrome) README ile örtüşüyor.

## Kaynaklar

- [cinecode GitHub README](https://raw.githubusercontent.com/sarpstar/cinecode/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/sarpstar/cinecode/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/sarpstar/cinecode/commits/main.atom) — son commit 12.11.2026 [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/sarpstar/cinecode) — oluşturulma 03.11.2026, yıldız ve fork sayısı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
