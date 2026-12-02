# LumReels (lumtekvn/lumreels)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: çok yeni (v0.2.0, 01.12.2026; depo 27.11.2026'da açıldı)

| Künye | |
|---|---|
| Bağlantı | [github.com/lumtekvn/lumreels](https://github.com/lumtekvn/lumreels) · [reels.lumtek.net](https://reels.lumtek.net) (stil galerisi) |
| Kategori | Video üretimi (metinden stilli dikey video; yapay zekâ sahneyi kodla yazar) |
| Lisans | MIT (kod). Fontlar OFL 1.1; npm'den kurulan HyperFrames Apache-2.0, three.js MIT, GSAP kendi standart lisansı; Kokoro sesi Apache-2.0 |
| Ücret | Ücretsiz; sahneyi yazan yapay zekâ kendi hesabından (Anthropic API anahtarı ya da oturum açılmış Claude Code) |
| Yerel mi | Yerel (render, müzik, ses efekti, seslendirme makinende); sahne yazımı bulut dil modeliyle · Node 22+, ffmpeg, Google Chrome; seslendirme için Python paketleri |
| Popülerlik | 238 yıldız, 113 fork (02.12.2026) |

## Ne yapar

Bir metni 100'ü aşkın görsel stilden birinde 1080×1920 dikey videoya çevirir. Hazır stok görüntü ya da sürükle-bırak şablon yoktur: her stil bir metin dosyasıdır (palet, font, yerleşim, vuruş vuruş zamanlama); Claude bu tanımı okuyup içeriğin için yepyeni bir HTML / SVG / WebGL sahnesi kodlar, önizleme karelerine bakıp gördüğü hataları düzeltir, sonra müzik, ses efekti ve İngilizce ya da Vietnamca seslendirmeyle MP4 verir. Örnek (kurgusal): arayüzde bir "kozmik shader" stilini seçip 30 saniyelik bir bilim metni yapıştırırsın, "Create video"ya basarsın; ya da aynı metni "Pick multiple" ile 12 stile kadar seçip her stil için ayrı video alırsın. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Yüzsüz (faceless) açıklayıcı, reklam ve karma medya kısa videolarını şablon tekrarına düşmeden, ajanla toplu ve zamanlanmış üretmek. MCP sunucusu, CLI ve REST sayesinde bir ajan videoyu oluşturup önizleyip render alabilir, zamanlayabilir ve MP4'ü Google Drive klasörüne bırakabilir. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Akış: içerik + stil → istem (stil rehberi + sahne yazım kuralları) → yapay zekâ `scene/index.html` yazar → 16 karelik önizleme + font denetimi → yapay zekâ düzeltir → **HyperFrames** (başsız Chrome) 1080×1920, 30 fps render eder → müzik, ses efekti, ses miksi → `out.mp4`.
- Her sahne `VideoScene.define({ duration, render(t) })` bildiren bir HTML sayfasıdır; her kare `t`'nin saf fonksiyonu olduğu için DOM, SVG, Canvas, WebGL shader ve Three.js kare-kesin render olur. 3 saniyeden 10 dakikaya kadar süre; uzun videolar sahnelere bölünür.
- Sahneyi yazan: önce Anthropic anahtarı (`api`), yoksa oturum açılmış Claude Code (`claude`), ikisi de yoksa iş, dışarıdaki bir ajanın MCP / REST ile sahne göndermesini bekler (`agent`).
- Ses: 6 müzik stili ve ≈30 ses efekti sentezlenir ve harekete senkronlanır; İngilizce Kokoro, Vietnamca VieNeu (yerel), yedek olarak edge-tts (çevrimiçi); −14 LUFS'e miks. Müzik ya da ses görüntü yeniden render edilmeden değiştirilebilir.
- 25 font ailesi (tam Vietnamca aksanlarıyla); eksik glif, taşan ve çok küçük yazı render öncesi işaretlenir.
- MCP araçları: `list_templates`, `rewrite_script`, `create_video`, `submit_scene`, `preview_job`, `render_job`, `set_audio`.
- Beta: kendi çektiğin konuşan kafa klibini Whisper large-v3 ile döküp duraklamaları ve tekrarları Claude'a kestiren, kelime zamanlı altyazı, yüzü takip eden 9:16 kadraj ve zoom ekleyen düzenleme kipi (Python 3.10–3.12, ≈6 GB konuşma modeli; dökümde Vietnamca belirtiliyor).
- Anahtar `~/.lumreels/credentials.json` dosyasında yalnız kullanıcıya okunur izinle tutulur, arayüzde son 4 karakteri görünür.

## Kurulum / kullanım

> **Önce uyarı:** README'nin Windows için önerdiği yol, depodan bir `.cmd` kurucu indirip çift tıklamak ya da PowerShell'de `-ExecutionPolicy Bypass` ile `irm … | iex` çalıştırmaktır; kurucu winget ile Node, ffmpeg, Chrome ve Git kurar. Hesap ve depo birkaç günlük, tek bakımcılı; uzaktan betiği doğrudan çalıştırmak yerine önce betiği okuyup aşağıdaki elle kurulumu tercih etmek daha güvenlidir. [TAHMİN — genel güvenlik değerlendirmesi]

Elle kurulum (macOS, Linux ya da Windows'ta elle; README'den):

```bash
git clone https://github.com/lumtekvn/lumreels.git
cd lumreels
npm install      # three/gsap ve 25 font ailesini kopyalar
npm start        # http://127.0.0.1:4400 açılır
```

İsteğe bağlı seslendirme:

```bash
pip install kokoro soundfile   # İngilizce, yerel
pip install vieneu             # Vietnamca, yerel
pip install edge-tts           # çevrimiçi yedek
```

Ajana bağlama: MCP istemci ayarında `"lumreels": { "command": "node", "args": ["/path/to/lumreels/mcp/server.mjs"] }`. CLI örneği: `node cli.mjs make --template 009 --content script.txt --duration 30`. `npm start` her açılışta GitHub'da yeni sürüm arar ve güncellemeyi önerir (`LUMREELS_SKIP_UPDATE=1` ile kapatılır).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Yüzsüz açıklayıcı, bilgi kartı, kısa reklam; aynı metni birçok stilde deneyip karşılaştırmak; ajanla zamanlanmış günlük dikey video; HyperFrames üstüne "stil kütüphanesi + önizleme kare denetimi" katmanı nasıl kurulur diye incelemek.
- **İşe yaramaz / sınırlar:**
  - Çok genç: depo 27.11.2026'da açıldı, ilk sürüm 01.12.2026; commit'lerin tamamı tek hesaptan. Fork sayısının yıldıza oranı alışılmadık yüksek (113 / 238); kesin bir işaret değil ama dikkatli olmak gerekir. [TAHMİN — depo verisinden çıkarım]
  - Web arayüzü şimdilik yalnız Vietnamca; ayrıntılı belgeler (`docs/CHI-TIET.md` vb.) da Vietnamca. API, CLI ve MCP her dilde içerikle çalışır.
  - Seslendirme yalnız İngilizce ve Vietnamca; Türkçe ses için yerel seçenek README'de yok (edge-tts çevrimiçi yedek).
  - Sahne yazımı her video için dil modeli çağrısı demek; API anahtarıyla kullanımda token ücreti senin hesabına yazılır. Kendi anahtarsız "agent" kipi dış ajanın sahneyi göndermesine bağlıdır.
  - `npm start`'ın otomatik güncelleme önerisi (`git pull` + `npm install`) yeni gelen kodu çalıştırır; sabit sürümde kalmak istersen kapat.
  - Galerideki stiller "elle yazılmış tanım"; README referans video dağıtmadığını, ekrandaki tüm yazının içerikten geldiğini söylüyor. Kendi `templates/ref/` klasörüne koyduğun referans görüntülerin hakları sende olmalı.

## Alternatifler

- [Lemo-Opuscar](lemo.md) — aynı "stil tanımı + ajan kodla çizer" fikri, 99 film stili, Claude Code eklentisi; kod MIT, stil belgeleri CC BY-NC 4.0. LumReels'in çatalı değil: farklı ekip, kendi render kodu (HyperFrames kullanmıyor), yatay 1920×1080 varsayılan.
- [cinecode](cinecode.md) — fikirden kodla çizilmiş film becerisi; MIT.
- [HyperFrames](hyperframes.md) — LumReels'in render motoru; Apache-2.0.
- [OpenMotion](openmotion.md) — referans videoyu HTML ile yeniden kuran stüdyo; Apache-2.0.

## Projelerle ilgisi

Kısa dikey içerik üreten projelerde "metin → stil tanımı → ajan sahne kodu → otomatik önizleme denetimi → render" hattı ve MCP / REST ile zamanlanmış üretim için örnek.

## Keşif kaynağı

Instagram gönderisi (@aiwithbibek), 01.12.2026; 02.12.2026'da okundu. Gönderideki iddialar (metinden 1080×1920 dikey video, 100+ stil, Claude'un stil tanımından HTML/SVG/WebGL sahne kodlayıp önizleme karelerini denetlemesi, müzik, ≈30 ses efekti, yerel seslendirme, MCP, Vietnamca arayüz, Node 22+ / ffmpeg / Chrome) README ile örtüşüyor.

## Kaynaklar

- [LumReels GitHub README](https://raw.githubusercontent.com/lumtekvn/lumreels/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/lumtekvn/lumreels/main/LICENSE) — MIT + üçüncü taraf bileşen notu [RESMÎ]
- [Sürümler](https://github.com/lumtekvn/lumreels/releases) — v0.2.0 "Windows tek tık kurucu", 01.12.2026 [RESMÎ]
- [Commit akışı](https://github.com/lumtekvn/lumreels/commits/main.atom) — son commit 01.12.2026 [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/lumtekvn/lumreels) — oluşturulma 27.11.2026, yıldız ve fork sayısı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
