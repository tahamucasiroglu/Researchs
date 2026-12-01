# Drift (CutWire-Studios/Drift)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/CutWire-Studios/Drift](https://github.com/CutWire-Studios/Drift) |
| Kategori | Video düzenleme (açık kaynak masaüstü editör, MCP ile sürülebilir) |
| Lisans | GPL-3.0 (varlık deposu Drift-Assets: CC0-1.0) |
| Ücret | Ücretsiz; gönderiye göre filigransız ve aboneliksiz |
| Yerel mi | Yerel · Linux, Windows, macOS, Android |
| Popülerlik | ≈2,5k yıldız (1.12.2026) |

## Ne yapar

Qt 6 ve FFmpeg tabanlı, C++ ile yazılmış bir masaüstü video editörüdür. Reels, Shorts ve oyun klipleri gibi kısa içerik düzenlemeye uygun özellikler sunar. [RESMÎ — README]

- Zaman çizelgesi, 150'den fazla geçiş, 40'tan fazla efekt, keyframe, LUT.
- Cihaz üzerinde otomatik altyazı (elle düzenlenebilir) ve tek tıkla nesneyi ayrı klibe ayırma.
- Maskeleme ve takip, yüz bulanıklaştırma, 3B ve gaussian splat, Lottie.
- TTS ve ses klonlama.
- Önizlemeyle birebir MP4 dışa aktarım (gönderideki iddia).

Altyazı motorunun ve ayırma modelinin adı README'de geçmiyor.

## Ne çözer (ne için yazıldı)

Abonelik ve filigran olmadan, açık kaynak bir masaüstü editörle kısa içerik kurgusu. Ek olarak düzenleyiciyi **pencere olmadan** süren bir MCP arayüzü var (`docs/MCP.md`): bir yapay zekâ ajanı kurguyu programla yapabilir. [RESMÎ — README]

## Nasıl çalışır

Qt 6 arayüzü ve FFmpeg çözme/kodlama üzerine kurulu. Ekosistem depoları: Drift-Addons, Drift-SKILL (ajan becerisi), [Drift-Assets](https://github.com/CutWire-Studios/Drift-Assets) (Lottie dosyaları ve 3B efektler, CC0-1.0), FFmpeg-Builds. Derleme ayrıntıları `docs/BUILDING.md`'de. [RESMÎ — README]

## Kurulum / kullanım

README'ye göre hazır derlemeler: Linux için Flathub ve AppImage, Windows için Microsoft Store / kurulum dosyası / taşınabilir zip, macOS için Homebrew tap ve `.dmg`, Android için Google Play ve APK.

```bash
flatpak install flathub org.cutwire.Drift            # Linux
brew install --cask cutwire-studios/tap/drift        # macOS
```

macOS derlemesi ad-hoc imzalı, Apple tarafından notarize edilmemiş; Gatekeeper ilk açılışta engelleyebilir. [RESMÎ — README] Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ücretsiz, çok platformlu kısa içerik kurgusu; ajanın MCP veya başsız mod üzerinden video kurgulaması; altyazı, efekt yığınları ve keyframe özellikleri için kıyaslama ve fikir kaynağı. Drift-Assets (CC0) varlıkları serbestçe kullanılabilir.
- **İşe yaramaz / sınırlar:**
  - GPL-3.0: kodu kapalı bir ürüne gömmek mümkün değil; yalnız ayrı süreç olarak (MCP / başsız mod) kullanılabilir.
  - Altyazı ve nesne ayırma modellerinin adı belirtilmediği için model lisansları bu kayıtta doğrulanamadı.
  - Gönderideki iddialar README ile büyük ölçüde tutarlı; kalite ve kararlılık bu kayıtta denenmedi.

## Alternatifler

- [FreeCut](freecut.md) — tarayıcıda çalışan çok izli editör (MIT).
- [Concat](concat.md) — masaüstü ve Android'de yerel editör (AGPL-3.0).
- [Editroom](editroom.md) — yalnız macOS (MIT).
- Uzun videodan otomatik kısa klip için: [Klip üretimi](../Klip-Uretimi/).

## Projelerle ilgisi

Konseptten video üreten bir hatta ajanın MCP ile kurgu yapabildiği ayrı süreç bir editör örneği; Lottie ve 3B efekt varlıkları (CC0) hatta kullanılabilir.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DgWhuWpMe1R/) (@sahni.ai); 1.12.2026'da okundu, etkileşim yapılmadı. Bağlantı gönderide "yorum karşılığında" veriliyor; depo adresi videoda görünüyor.

## Kaynaklar

- [Drift GitHub README](https://github.com/CutWire-Studios/Drift) [RESMÎ]
- [Drift MCP belgesi](https://github.com/CutWire-Studios/Drift/blob/HEAD/docs/MCP.md) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [Drift-Assets](https://github.com/CutWire-Studios/Drift-Assets) — CC0-1.0 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
