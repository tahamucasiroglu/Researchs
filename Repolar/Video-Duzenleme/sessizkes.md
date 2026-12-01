# sessizkes (avenoxai/sessizkes)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: bakımsız (sürüm 0.1.0; tek commit, 15.07.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/avenoxai/sessizkes](https://github.com/avenoxai/sessizkes) |
| Kategori | Video düzenleme (konuşma videolarındaki sessiz bölümleri kesen masaüstü uygulaması) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · yalnız macOS hedefleniyor; FFmpeg ve FFprobe PATH'te olmalı; hazır sürüm (release) yok, kaynaktan derlenir |
| Popülerlik | ≈8 yıldız, 0 fork (1.12.2026) |

## Ne yapar

Konuşma ağırlıklı videolardaki (anlatım, ders, podcast kaydı) sessiz aralıkları bulup kesen bir masaüstü uygulaması. Örnek (kurgusal senaryo): 40 dakikalık bir ders kaydını açarsın, uygulama ffmpeg ile sessiz aralıkları bulur, dalga formu üzerinde gösterir; aralıkları gözden geçirip dışa aktardığında boşlukları atılmış tek bir video elde edersin. [RESMÎ — README/kod]

## Ne çözer (ne için yazıldı)

Konuşma kayıtlarında boşlukları elle kesmenin zahmetini ortadan kaldırmak. Depo, bir içerik üreticisi hesabının video eki niteliğindeki açık depolarından biri ("Initial open-source release"). [RESMÎ — API]

## Nasıl çalışır

[RESMÎ — kod: `src-tauri/src/lib.rs`]

- **Yığın:** Tauri 2 + React 19 + WaveSurfer.js arayüz, Rust arka uç, Bun.
- **Algılama (`detect_silence`):** ffmpeg'in `silencedetect=noise=<dB>:d=<saniye>` filtresi çalıştırılıyor; stderr çıktısındaki `silence_start` / `silence_end` satırları ayrıştırılarak sessiz aralıklar çıkarılıyor.
- **Düzenleme:** Arayüzde dalga formu (WaveSurfer.js) üzerinde aralıklar gösteriliyor.
- **Dışa aktarma (`export_video`, `create_concat_manifests`):** Her klip için bir FFconcat listesi yazılıyor (`inpoint`/`outpoint` satırlarıyla). ffmpeg'e sabit boyutlu bir filtre grafiği veriliyor; yüzlerce kesit ayrı filtre dallarına bölünmüyor. Bu, çok kesitli uzun kayıtlarda filtre grafiğinin şişmesini ve bellek kullanımını önleyen akıllıca bir yöntem.
- **Kodlayıcı:** macOS'ta `h264_videotoolbox` (donanım), değilse `libx264 -preset veryfast -crf 19`.
- **Güvenli yazma:** Çıktı önce geçici dosyaya yazılıyor, bitince hedefin yerine konuyor.
- **Test:** Gerçek ffmpeg ile çalışan iki entegrasyon testi var.

## Kurulum / kullanım

Hazır paket yok; yalnız kaynak kod. Tauri 2 + Bun projesi olarak kaynaktan derlenir, FFmpeg ve FFprobe'un PATH'te olması gerekir. Derleme adımları bu kayıtta denenmedi; deponun README'sine bakılmalı. [RESMÎ — README]

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Uzun yayın ya da konuşma kaydından boşlukları atmak; ffmpeg `silencedetect` + FFconcat kesim listesi tekniğini öğrenmek için okunabilir, küçük bir örnek.
- **İşe yaramaz / sınırlar:**
  - Yalnız macOS hedefleniyor. Windows'ta derlense de VideoToolbox olmadığı için yazılımsal libx264'e düşer. [TAHMİN — denenmedi]
  - Tek commit'lik (15.07.2026), bakımı süren bir proje değil; hazır sürüm yok.
  - `tauri.conf.json` içinde `csp: null` ve asset kapsamı `**` (bütün dosya sistemi). Yerel uygulama için düşük risk ama gevşek yapılandırma. [RESMÎ — kod]
  - Ağ isteği atmadığını söylüyor; `lib.rs`'te http/reqwest kullanımı yok (kısmen doğrulandı, `App.tsx` taranmadı).

## Alternatifler

- auto-editor — sessizlik kesimi yapan komut satırı aracı; [avenox-video-kurgu-notlari](avenox-video-kurgu-notlari.md) kaydındaki araç listesinde geçiyor (bu kayıtta ayrıca incelenmedi).
- Doğrudan FFmpeg `silencedetect` filtresi + FFconcat listesi — aynı tekniği kendi betiğinle uygulamak.
- Genel amaçlı editörler: [FreeCut](freecut.md), [Concat](concat.md), [Editroom](editroom.md) (macOS).

## Projelerle ilgisi

Uzun yayın ya da konuşma kaydından klip çıkaran bir video hattı için fikir kaynağı: `silencedetect` ile sessizlik bulma ve çok kesitli kurguyu FFconcat listesiyle sabit boyutlu filtre grafiğine indirme. Kod Rust ve macOS'a özel; doğrudan alınacak bir kütüphane değil.

## Keşif kaynağı

GitHub hesabı ([github.com/avenoxai](https://github.com/avenoxai)) ve depo bağlantıları; kamuya açık içerik üreticisi hesabı. 1.12.2026'da GitHub üzerinden salt okunur incelendi (GitHub REST API ve raw dosyalar); klonlanmadı, derlenmedi, çalıştırılmadı. Aynı hesabın diğer depoları için bkz. [AvenoxBeyin → Aynı hesabın diğer depoları](../Ajan-Araclari/avenoxbeyin.md#aynı-hesabın-diğer-depoları).

## Kaynaklar

- [sessizkes GitHub deposu](https://github.com/avenoxai/sessizkes) [RESMÎ]
- [src-tauri/src/lib.rs](https://github.com/avenoxai/sessizkes/blob/main/src-tauri/src/lib.rs) — algılama ve dışa aktarma kodu [RESMÎ]
- [FFmpeg filtre belgeleri — silencedetect](https://ffmpeg.org/ffmpeg-filters.html#silencedetect) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
