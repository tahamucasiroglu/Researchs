# Remotion Agent Skills (remotion-dev/skills)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/remotion-dev/skills](https://github.com/remotion-dev/skills) |
| Kategori | Video üretimi (kodla video, yapay zekâ ajan becerisi) |
| Lisans | Depo lisansı sayfada yazmıyor; Remotion'un kendisi bireyler ve küçük şirketler için ücretsiz, büyük şirketler şirket lisansı alır |
| Ücret | Beceriler ücretsiz; model kullanımı kendi hesabından |
| Yerel mi | Yerel (Node.js, ffmpeg, Chrome) |

## Ne yapar

Claude Code gibi kodlama ajanlarına Remotion ile video yazmayı öğreten 13 hazır "beceri" (skill): `/remotion-create`, `/remotion-render`, `/remotion-captions`, `/remotion-maps` vb. Örnek: `/remotion-maps` ile "Lizbon'dan New York'a rotayı canlandır" dersin; ajan haritayı, rotayı ve kamerayı kodlar, MP4 render eder. Instagram'da "Claude'a tek konu ver, 1 saatlik harita belgeseli al" diye gösterilen akış bu türden bir düzen.

## Ne çözer (ne için yazıldı)

Remotion'da (React ile video) ajanların sık yaptığı hataları azaltmak ve tekrar eden işleri (harita animasyonu, altyazı, render, lisans soruları) tek komuta indirmek için Remotion ekibinin yazdığı resmî beceriler.

## Nasıl çalışır

Video = her kare için çizilen bir React bileşeni; Remotion kareleri headless Chrome'da çeker, ffmpeg ile birleştirir. `/remotion-maps` her çekim için harita tekniği seçer (düz harita, MapLibre, Mapbox, MapTiler, CesiumJS), rotayı GeoJSON'da tutar, kamerayı uçurur, durağan kareyle denetleyip render eder. [3. TARAF — YouMind örnek sayfası]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Depo `89c8afa` sürümünde okundu.

- 13 beceri klasörü; büyükleri `remotion-markup` ≈202 KB, `remotion-maps` ≈70 KB, `remotion-best-practices` ≈363 KB (diğerlerinin kopyalarını da içeriyor); toplam ≈90 bin jeton, tek bir isteme sığmaz. Biçim açık Agent Skills (`SKILL.md` + ön bilgi); Codex için `agents/openai.yaml` de var; içerik düz Markdown olduğu için istem metni olarak her modelde okunur. [RESMÎ — depo]
- **Harita becerisi:** "çekim başına tek teknik seç, yalnız onun TECHNIQUE.md'sini yükle" (static, Mapbox, MapLibre, MapTiler, CesiumJS). Kurallar: coğrafi hesap için `@turf/turf`, kamera varsayılan sabit, animasyonu `useCurrentFrame()` sürer, özel/tartışmalı coğrafyanın kaynağı ve tarihi kaydedilir, sağlayıcı atfı görünür kalır (`skills/remotion-maps/techniques/maplibre/TECHNIQUE.md`). [RESMÎ — depo]
- **Kararlı render:** "sabit harita plakası": harita bir kez en büyük yakınlıkta çizilir, her karede yalnız CSS `translate + scale` değişir; hedef rota ile kamera rotası ayrı tutulur ve aynı ilerleme değeriyle okunur (`references/render-stability.md`). [RESMÎ — depo]
- **Lisans:** depoda LICENSE yok, `package.json` `"private": true`; içerik Remotion ana deposundan üretiliyor ve Remotion Lisansı yeniden lisanslamayı yasaklıyor → metni başka lisanslı bir projeye kopyalamak sorunlu; yöntemi kendi sözlerinle yazmak serbest. HyperFrames'in kendi becerileri (Apache-2.0) bir Remotion → HyperFrames karşılık tablosu içeriyor. [RESMÎ — depo]

## Kurulum / kullanım

```bash
npx create-video@latest
npx skills add remotion-dev/skills
# Claude Code içinde:
/remotion-maps
```

MapLibre anahtarsız çalışır; Mapbox jeton, CesiumJS şehir uçuşları Google Map Tiles anahtarı ister.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Tarih, coğrafya, rota anlatımları; açıklayıcı (explainer) videolar; tek cümleyle bütün videoyu değiştirmek (renk, gece görünümü, tempo).
- **İşe yaramaz / sınırlar:** Model araştırması denetimsiz güvenilmez (tarih, sınır, yıl hataları). Bugünün harita verisi tarihî sınır çizmez, ayrı veri gerekir ([Cliopatria](../Harita-Verisi/cliopatria.md)). Uzun videoda (1 saat) render süresi ve model ücreti büyür. YouTube, şablonla seri üretilen içeriğe ("inauthentic content", 15 Temmuz 2025) para ödemez.

## Alternatifler

- HyperFrames (HeyGen, Apache-2.0) — HTML tabanlı kodla video, harita blokları var.
- Revideo (MIT) — Remotion benzeri açık motor.
- [raea](raea.md) — tarayıcısız, GPU'da çizen yeni motor (FSL lisansı).

## Projelerle ilgisi

Konsept ya da senaryodan çizim-animasyon video üreten araçlar için harita sahnesi ve ajanla video yazma örneği.

## Keşif kaynağı

Instagram karusel gönderisi (@classified.ai, "Make 1-hour documentaries with Claude Code"), 24.11.2026.

## Kaynaklar

- [remotion-dev/skills](https://github.com/remotion-dev/skills) [RESMÎ]
- [Remotion lisansı](https://www.remotion.dev/license) [RESMÎ]
- [YouMind: map animation studio örneği](https://youmind.com/video-prompts/map-animation-studio-remotion-13031) [3. TARAF]
- [YouTube "inauthentic content" politikası](https://support.google.com/youtube/answer/1311392?hl=en) [RESMÎ]
- İlgili: [Kodla video (Remotion) araştırması](../../Programlama/Yapay-Zeka/kodla-video/)

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
