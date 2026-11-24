# raea — Render Anything Engine (shinyobjectz/raea)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: çok yeni (0.1.6, 17 Kasım 2026; ilk sürüm 11 Kasım 2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/shinyobjectz/raea](https://github.com/shinyobjectz/raea) · [raea.io](https://raea.io) |
| Kategori | Video üretimi (kodla video, 3B, oyun) |
| Lisans | **FSL-1.1-ALv2**: açık kaynak sayılmaz; "raea ile rekabet eden ürün" yasak; her sürüm 2 yıl sonra Apache-2.0 olur |
| Ücret | Uygulama ve motor ücretsiz; Pro / Team ücretli (bulut depolama, yayımlama, çok koltuk) |
| Yerel mi | Yerel, kendi GPU'nda (Windows'ta DirectX 12 ya da Vulkan sürücüsü) · macOS Apple Silicon, Linux x86_64, Windows x86_64 |
| Popülerlik | ≈4,7k yıldız (Kasım 2026) |

## Ne yapar

Yapay zekâya "bir kuşun klavyenin üstünden uçtuğu 10 saniyelik 3B sahne yap" dersin; yapay zekâ raea'nın React/TypeScript kodunu yazar, raea bunu ekran kartında çizer ve MP4 verir. Aynı kodla 2B hareketli grafik, 3B sahne ya da oynanabilir oyun yapılır.

## Ne çözer (ne için yazıldı)

Kodla video yapan araçların (Remotion gibi) tarayıcıda kare kare ekran görüntüsü almaya dayanması yavaş. raea tarayıcısız, oyun motoru üzerinde GPU'da çizerek "oynatmaktan hızlı render" hedefliyor. Ajanın ürettiği sonucun hemen izlenip işaretlenip geri gönderildiği bir masaüstü uygulaması da var.

## Nasıl çalışır

Rust + Bevy 0.20 oyun motoru; sahne, verilen an için kareyi çizen bir React bileşeni; kendi çekirdek dili WGSL gölgelendiricilere derlenir; JS macOS'ta JavaScriptCore, diğerlerinde QuickJS ile çalışır. Ses karıştırıcı, enstrüman ve yerel foley modelleri var; konuşma sesi (TTS) belgelenmemiş. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `66eb154` sürümünde okundu (çalıştırılmadı).

- **İki giriş biçimi:** `raea render EDIT.tsx` (kendi React/TS API'si) ve `raea render PAGE.html` — "an HTML composition" (`engine/cli/src/cli.rs:378`). HTML yolu HyperFrames'in `core` / `producer` paketlerinden aktarılmış (`NOTICE`): aynı `data-start` / `data-duration` zamanlaması, sayfa betiklerinin `window.__timelines["main"] = tl` kaydı (`sdk/ui/src/html/page/load.ts`), kök `data-composition-id` ile bulunur. Yani HyperFrames biçiminde yazılmış bir kompozisyon raea'da kod değişmeden çizilebilir. [RESMÎ — kod; denenmedi]
- **Çizim:** HTML sayfası Chrome'da değil, Blitz (yerleşim) + Vello (GPU vektör çizimi) ile "Chrome'un çizeceği gibi" çizilir (`engine/page/src/html.rs`); CSS filtreleri, karışım kipleri ve yazı tiplerinde Chrome'dan farklılık beklenmeli. [TAHMİN]
- **Ağ:** `RAEA_OFFLINE=1` kompozisyonun kendi `fetch()` çağrısı dahil her ağ isteğini reddeder (`docs/settings.md`). [RESMÎ — belge]
- **Kurulum betiği:** resmî `install.ps1` motoru kullanıcı klasörüne kurar, PATH'e ekler ve ajan becerisini kullanıcının Claude beceri klasörüne kopyalar (`docs/manual/start/install.md`); bir uygulamaya gömülecekse betik yerine sabit sürüm zip + SHA-256 daha denetimli. Sürüm v0.1.9 (22.11.2026), Windows zip ≈341 MB; Linux arm64 derlemesi yok. [RESMÎ — GitHub sürümleri]
- **Lisans ayrıntısı:** FSL-1.1-ALv2'deki "Competing Use", yazılımı başkalarına **ticari ürün ya da hizmet** içinde sunmak demek (`LICENSE`); ücretsiz, açık kaynak bir programın kullanıcının onayıyla resmî sürümü indirmesi bu tanıma girmez, satılan bir ürüne gömmek girebilir. [TAHMİN — lisans okuması]

## Kurulum / kullanım

Uygulama [raea.io](https://raea.io)'dan indirilir. Motor komutları:

```bash
raea render           # MP4
raea render --frame   # tek PNG
raea check            # kalite denetimi
raea play             # oyunu canlı çalıştır
```

Hesap gerekmez, telemetri yok; `RAEA_OFFLINE=1` ağ erişimini kapatır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** 3B ya da efekt ağır kısa videolar, oyun prototipi, hızlı yerel render.
- **İşe yaramaz / sınırlar:** Çok yeni, sık değişiyor; README'ye göre Windows en az denenen platform. Remotion kodu çalışmaz, taşıma yeniden yazımdır (ama HyperFrames biçimindeki HTML kompozisyonlarını çizebilir). "Rakip ürün" yasağı yüzünden yapay zekâdan video üreten bir ürünün içine konması lisans açısından belirsiz.

## Alternatifler

- Remotion (React, tarayıcıda render) — bkz. [Remotion Agent Skills](remotion-skills.md).
- HyperFrames (HTML, Apache-2.0), Revideo (MIT), Motion Canvas (MIT).
- 3B için Godot, Blender; ajanla web 3B için [Crucible](../3B-Grafik/crucible.md).

## Projelerle ilgisi

Kodla video üreten bir araçta hızlı yerel render motoru adayı; lisansı netleşene kadar izlenir.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh), 24.11.2026. Gönderideki "Remotion'un ücretsiz yerel alternatifi" ifadesi README'de geçmiyor [ÇELİŞKİLİ].

## Kaynaklar

- [raea GitHub README](https://github.com/shinyobjectz/raea) [RESMÎ]
- [Functional Source License](https://fsl.software/) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
