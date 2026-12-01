# ManimGX (academa-labs/manimgx)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (erken; yayımlanmış GitHub sürümü yok)

| Künye | |
|---|---|
| Bağlantı | [github.com/academa-labs/manimgx](https://github.com/academa-labs/manimgx) |
| Kategori | Video üretimi (ajanlar için kodla 2B/3B animasyon ve MP4 render motoru) |
| Lisans | MIT; **x264 içeren yerel wheel paketleri bir bütün olarak GPL-3.0-or-later** |
| Ücret | README'de fiyat bilgisi yok; Hacker News'te kapalı kaynak/ücretli olduğu yönünde eleştiri geçmiş [ÇELİŞKİLİ] |
| Yerel mi | Yerel · Python 3.13+ (Windows, macOS, Linux); GPU yoksa Linux'ta lavapipe ile CPU'da Vulkan; tarayıcı sürümü için WebGPU |
| Popülerlik | ≈3k yıldız (1.12.2026) |

## Ne yapar

Manim Community Edition'ın Python API'sini Rust ve wgpu çekirdeği üzerinde yeniden uygular: kodlama ajanının yazdığı Python sahnesini hızlıca videoya çevirir. Örnek (gönderideki): düz bir ızgara 3B bir araziye dönüşür. [RESMÎ — README]

Öne çıkanlar [RESMÎ — README]:

- 3B: `ThreeDScene`, yüzeyler ve mesh'ler, fiziksel tabanlı malzemeler, IBL, ambient occlusion, bloom, AgX ton eşleme.
- Metin ve matematik Typst ile yazılır; LaTeX kurulumu gerekmez.
- `self.say()` ile animasyon konuşmaya senkronlanır.
- `manimgx inspect` komutu ajana storyboard ve yerleşim denetimi verir.
- Tarayıcıda Pyodide ve WebGPU ile çalışan bir npm paketi de var.

## Ne çözer (ne için yazıldı)

Kodlama ajanlarının 3B görsel üretirken zorlanması; ajanın yazdığı kodla deterministik ve hızlı render. Yazarın kendi benchmark'ına göre Apple M4 Pro'da 36,2 saniyelik 1080p60 video 3,08 saniyede render ediliyor (ManimCE'den 90,6 kat, Blender Workbench'ten 18,7 kat hızlı). [RESMÎ — README; yalnız yazarın ölçümü, bağımsız doğrulanmadı]

## Nasıl çalışır

Python tarafı Manim CE uyumlu API sunar; çizim ve kodlama Rust/wgpu çekirdeğinde yapılır ve MP4 üretilir. Proje etrafında MCP sunucusu ve Claude Code becerisi gibi topluluk depoları var; ör. [manoletre/explainer-video](https://github.com/manoletre/explainer-video) — ManimGX ile makaleleri anlatan, yerelde seslendirilen açıklayıcı video becerisi (MIT, 7 yıldız, topluluk). [RESMÎ — GitHub API]

## Kurulum / kullanım

```bash
pip install manimgx   # Python 3.13+
```

Bu kayıt için çalıştırılmadı. Sürüm sayfasında yayımlanmış bir sürüm görünmedi; PyPI'da 0.1.1 olduğu ikincil kaynakta geçiyor. [3. TARAF]

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Açıklayıcı, matematik veya bilgi videoları, grafikler ve 3B sahneler; seslendirme senkronu ve tarayıcı önizlemesi gereken, ajanın kod yazarak ürettiği deterministik video.
- **İşe yaramaz / sınırlar:**
  - Dağıtılan wheel x264 nedeniyle GPL-3.0+; kapalı ve ticari bir ürüne gömmek için dikkat gerekir. Kodlama ffmpeg ile ayrı yapılırsa sorun aşılabilir, ancak bunun için lisans ayrıca incelenmeli. [TAHMİN]
  - Python 3.13+ şartı.
  - Hız iddiası bağımsız doğrulanmadı; fiyatlandırma/kaynak açıklığı konusunda çelişkili bilgi var. [ÇELİŞKİLİ]

## Alternatifler

- [motionmaxxing](motionmaxxing.md) — HTML + GSAP + Three.js ile Chrome'da kare kare render eden ajan becerisi (Apache-2.0; GSAP açık kaynak değil).
- Manim Community Edition — özgün Python kütüphanesi (lisans bu kayıtta doğrulanmadı).
- Kodla video yaklaşımlarının karşılaştırması: [Yapay-Zeka/kodla-video](../../Programlama/Yapay-Zeka/kodla-video/).

## Projelerle ilgisi

Konseptten video üreten bir hatta açıklayıcı/bilgi videoları ve 3B sahneler için render katmanı; HTML/Three.js tabanlı yaklaşıma alternatif ya da tamamlayıcı.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DgXFBaYP6kZ/) (@one.good.click, yaklaşık 30.11.2026 paylaşımı); 1.12.2026'da okundu, etkileşim yapılmadı. Gönderide bağlantı yok; videoda README ve benchmark grafiği görünüyor.

## Kaynaklar

- [ManimGX GitHub README](https://github.com/academa-labs/manimgx) [RESMÎ]
- [manoletre/explainer-video](https://github.com/manoletre/explainer-video) — topluluk becerisi [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
