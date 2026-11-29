# FreeCut (walterlow/freecut)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/walterlow/freecut](https://github.com/walterlow/freecut) |
| Kategori | Video düzenleme (tarayıcıda çalışan çok izli video editörü) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Yerel (tarayıcı içinde; medya yüklenmez) · WebGPU destekli Chromium tabanlı tarayıcı (Chrome / Edge 113+ önerilir) |
| Popülerlik | ≈2,4k yıldız, 375 fork (29.11.2026) |

## Ne yapar

Tarayıcı sekmesinde çalışan çok izli bir video editörüdür: kurulum yoktur, dosyalar bir sunucuya yüklenmez; düzenleme, önizleme, analiz, transkripsiyon ve dışa aktarım tarayıcının içinde yapılır. Örnek (kurgusal senaryo): freecut.net'i açıp diskte bir çalışma klasörü seçersin, yeşil perde önünde çekilmiş bir klibi zaman çizelgesine sürükler, chroma key ile arka planı düşürür, cihazda transkripsiyonla altyazı üretir, Kokoro ile kısa bir seslendirme ekler ve MP4 olarak dışa aktarırsın. [RESMÎ — README]

Öne çıkan özellikler [RESMÎ — README]:

- Video, ses, metin, görsel, şekil, maske, Lottie ve bileşik klip içeren çok izli zaman çizelgesi; proje başına birden çok sekans; split, ripple, rolling, slip, slide araçları.
- Bezier eğri editörü ve dopesheet ile keyframe animasyonu; hazır easing ön ayarları.
- Efektler: bulanıklık, renk (eğriler, renk tekerlekleri, `.cube` LUT), bozulma, stilize; tolerans / yumuşaklık / taşma bastırma ayarlı chroma key; 25 karışım modu; maskeler.
- Geçişler: fade, wipe, slide, 3B çevirme, dissolve, glitch vb.
- Ses: klip / iz / ana çıkış seviyesi, fade, perde kaydırma, altı bantlı EQ.
- Yerel yapay zekâ: Parakeet motoruyla (Whisper yedekli) transkripsiyon ve altyazı, yerel görsel-dil modeliyle sahne açıklaması ve anlamsal sahne arama, sahne algılama, Kokoro TTS seslendirme, MusicGen ile müzik üretimi.
- Dışa aktarım: MP4, WebM, MOV, MKV kapsayıcıları; H.264, H.265, VP8, VP9, AV1 (tarayıcı kodlayıcı sunuyorsa); altyazı gömme, yan dosya ya da yumuşak iz.

## Ne çözer (ne için yazıldı)

Masaüstü editör kurmadan ve videoyu bulut editörüne yüklemeden düzenleme yapmak. Proje, küçük resimler, dalga biçimleri, transkriptler ve önbellekler seçilen klasöre düz dosya olarak yazılır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Efekt, birleştirme, geçiş, maske ve renk skopları WebGPU üzerinde çalışır; bazı yollarda Canvas 2D yedeği vardır.
- Önizleme ve dışa aktarım WebCodecs ile yapılır; ağır işler Web Worker ve AudioWorklet'lerde yürür.
- Kalıcılık File System Access API + OPFS ile sağlanır; özgün medya kopyalanmaz, bağlantılanır.
- Yerel modeller Transformers.js ve Kokoro.js ile tarayıcıda çalışır; medya çözme için Mediabunny kullanılır.
- Yığın: React 19, TypeScript, Vite, Zustand, TanStack Router, Tailwind CSS 4.

## Kurulum / kullanım

Kurulumsuz kullanım: [freecut.net](http://freecut.net/) adresini Chromium tabanlı bir tarayıcıda açmak. Yerelde çalıştırmak için (Node.js 22+ önerilir, npm 11+):

```bash
git clone https://github.com/walterlow/freecut.git
cd freecut
npm install
npm run dev
```

Ardından `http://localhost:5173` Chrome, Edge, Brave ya da Arc'ta açılır. Brave'de File System Access API kapalı olabilir; `brave://flags/#file-system-access-api` üzerinden açılır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kurulum yapılamayan bilgisayarda hızlı kurgu; videoyu buluta yüklemek istemeyenler; WebGPU + WebCodecs ile tarayıcıda video işleme mimarisini incelemek (MIT lisansı kodu yeniden kullanmaya uygun).
- **İşe yaramaz / sınırlar:**
  - README tam iş akışı için "modern bir Chromium tarayıcı" şart koşar; Firefox ve Safari desteği anlatılmıyor.
  - Kodek seçenekleri tarayıcının sunduğu kodlayıcıya bağlıdır; aynı proje her makinede aynı biçimde dışa aktarılamayabilir.
  - Uzun ve yüksek çözünürlüklü projelerde tarayıcı belleği ve GPU sınırları belirleyici olur; README bir üst sınır ya da performans ölçümü vermiyor. [TAHMİN — genel değerlendirme]
  - Yapay zekâ modelleri ilk kullanımda indirilir; "kurulum yok" ifadesi model indirmesini kapsamaz. Model ağırlıklarının lisansları ayrıdır (bu kayıtta doğrulanmadı). [TAHMİN — README'deki "model cache" ifadesinden çıkarım]
  - Depo Kasım 2025'te açılmış; son 20 commit'in 19'u tek kişiden. Etiketli sürüm (release) yok; ana daldaki son commit 29.10.2026.

## Alternatifler

- [Concat](concat.md) — masaüstü ve Android'de yerel çalışan editör (AGPL-3.0).
- [Editroom](editroom.md) — yalnız macOS, yerel uygulama (MIT).
- Kdenlive, Shotcut — olgun masaüstü açık kaynak editörler (lisans bu kayıtta doğrulanmadı).
- Kısa klip üretimi için: [Klip üretimi](../Klip-Uretimi/); yeşil ekran ve maskeleme araçları için: [Yeşil ekran ve maskeleme](../Yesil-Ekran-ve-Maskeleme/).

## Projelerle ilgisi

Tarayıcıda çalışan medya araçları için başvuru: WebCodecs ile dışa aktarım, WebGPU ile efekt ve OPFS / File System Access ile yerel proje saklama desenleri.

## Keşif kaynağı

Instagram gönderisi (@video.repos), 29.11.2026; 29.11.2026'da okundu. Gönderideki iddialar (tarayıcıda çalışma, çok izli zaman çizelgesi, keyframe, geçiş, LUT, chroma key, cihazda transkripsiyon, Kokoro TTS, MP4/WebM/MOV/MKV dışa aktarım, 2,3k+ yıldız) README ile örtüşüyor.

## Kaynaklar

- [FreeCut GitHub README](https://raw.githubusercontent.com/walterlow/freecut/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/walterlow/freecut/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/walterlow/freecut/commits/main.atom) — son commit 29.10.2026 [RESMÎ]
- [Kullanıcı kılavuzu](https://freecut.net/docs) — bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
