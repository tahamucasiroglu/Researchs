# Crucible (codepawl/crucible, eski adı 67js)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: 1.0 öncesi, haftalık sürüm (ekranda v0.21.0)

| Künye | |
|---|---|
| Bağlantı | [github.com/codepawl/crucible](https://github.com/codepawl/crucible) |
| Kategori | 3B grafik (yapay zekâ ajanının sürdüğü web 3B motoru) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Kütüphane (npm, ESM) + MCP sunucusu · Node.js 20.19+, WebGL2 tarayıcı; MCP için yerel Chrome |
| Popülerlik | ≈910 yıldız (Kasım 2026) |

## Ne yapar

"Akşam ışığında eski bir sınıf, sıralar, kara tahta" dersin; ajan sahneyi JSON tarifi olarak kurar, ışık ve sis ayarlar, glTF/GLB modelleri yerleştirir, hareket ekler, sana PNG önizleme gösterir (dört açıyı yan yana karşılaştırabilir), beğenince durağan kare ya da MP4 render eder.

## Ne çözer (ne için yazıldı)

three.js ile 3B sahne kurmak çok kod ister. Crucible sahneyi "düz veri" (her parça: geometri + matris + malzeme) yapar ve ajanın kolayca kurabileceği bir MCP arayüzü verir. Hedef: web için küçük ve hızlı bir 3B motor.

## Nasıl çalışır

- Glaze: WebGL2 gerçek zamanlı çizici.
- Cook: ışın izleyici (işlemci, WebGL2, Vulkan, WebGPU).
- Arazi, karakter, fizik, ses eklentileri; ışık pişirme (lightmap).
- `crucible-mcp` yerel Chrome'da kalıcı bir çizici açar; ajana rastgele kod çalıştırma ya da uzak dosya izni vermez.
- Video headless Chrome'da kare kare akıtılarak çıkar. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `6aedf6d5` (0.22.0) sürümünde okundu.

- **Sahne düz veri:** `format: 'crucible.scene'`, geometri / malzeme / düğüm + isteğe kamera, ortam, efekt, hareket; bütün nesneler bilinmeyen anahtarı reddeder, girdi döngüsüz JSON (`docs/agent-scene.md`). Atomik düzenleme `scene.apply(ops, {expectedRevision})`, eski revizyonla gelen düzenleme bütünüyle reddedilir. [RESMÎ — belge]
- **Görünüm:** `daylight / overcast / sunset / studio` hazır ışık, fiziksel gök, HDRI, sis, bloom; toon çizgi (`environment.lines`) "3B ama çizim gibi" görünüm; harf harf yükselen 3B kinetik yazı. [RESMÎ — belge]
- **Belirlenimci zaman:** "aynı zaman aynı kareyi ve aynı PNG baytlarını verir"; bu yüzden HTML'i kare kare yakalayan video araçlarının içinde bir `<canvas>` katmanı olarak da kullanılabilir. [RESMÎ — belge]
- **Hız (kendi ölçümleri, RTX 3060):** 960×540'ta kare başına ≈1 ms; 720p 4.488 karelik videoda tarayıcı içi kodlama 20,6 sn, ekran görüntüsüyle 139,6 sn; işlemcide ışın izleme 1080p 64 örnekte 585,9 sn. Yazılımsal WebGL (SwiftShader) hızı belgelenmemiş. [RESMÎ — README]
- **Model bağımsızlığı:** MCP araç seti yalnız Claude Sonnet ve Haiku ile denenmiş; OpenAI `strict: true` şemalarını reddediyor (`docs/mcp.md:124-129`). Ajan döngüsü yerine "model küçük bir sahne planı yazar, program tarife çevirir" yolu her modelde daha güvenli. [RESMÎ — belge; öneri TAHMİN]
- **Kardeş proje viz3d** (MIT, arşiv): plan → model edin → kur → kendi karelerini 3 tura kadar denetle → düşük önizleme → onaydan sonra tam render; ölçülen kapılar: tek düz renk karenin ¼'ünden fazlası ya da konu ⅓'ünden azsa kare reddedilir. [RESMÎ — README]

## Kurulum / kullanım

```bash
npm install crucible@npm:@codepawlhq/crucible
npx crucible-mcp --backend gpu       # ajanı bağla (yerel Chrome gerekir)
npm run render                       # PNG ya da MP4 dışa aktarım
# Claude Code eklentisi:
/plugin marketplace add codepawl/crucible
/plugin install crucible@crucible
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ürün görseli, 3B sahne önizlemesi, web sayfasında 3B gösterim, kısa 3B video; ajana 3B iş yaptırmayı öğrenmek.
- **İşe yaramaz / sınırlar:** 1.0 öncesi, her hafta API değişebilir; gerçek zamanlı ışın izleme deneysel; kendi notuna göre ölçümler three.js'e genel hız üstünlüğü ya da Blender kalitesi göstermez.

## Alternatifler

- three.js (MIT), Babylon.js (Apache-2.0), PlayCanvas — olgun web 3B motorları.
- Blender + MCP köprüsü — ajanla masaüstü 3B.
- [raea](../Video-Uretimi/raea.md) — yerel GPU'da 3B video / oyun (FSL lisansı).

## Projelerle ilgisi

Kodla video üreten araçlara 3B sahne eklemek istenirse MIT lisanslı aday; HTML tabanlı video motorlarıyla aynı headless Chrome ortamında çalışır.

## Keşif kaynağı

Instagram gönderisi (@githubsignals, "Crucible: The 3D Engine for AI Agents"), 24.11.2026.

## Kaynaklar

- [Crucible GitHub README](https://github.com/codepawl/crucible) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
