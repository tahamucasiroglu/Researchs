# historical-basemaps (aourednik/historical-basemaps)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif, "yapım aşamasında" (kendi notu)

| Künye | |
|---|---|
| Bağlantı | [github.com/aourednik/historical-basemaps](https://github.com/aourednik/historical-basemaps) |
| Kategori | Harita verisi (tarihî dünya haritaları) |
| Lisans | GPL-3.0 |
| Ücret | Ücretsiz |
| Yerel mi | Veri dosyaları (yıl başına GeoJSON, WGS 84) + SVG sürümleri |

## Ne yapar

Belirli yıllar için dünya siyasi haritalarını ayrı GeoJSON dosyaları olarak verir (ör. `world_1492.geojson`); `index.json` her yılı ve içindeki ülkeleri listeler. Ayrıca yerleşim noktaları (`places.geojson`, kuruluş ve terk yılıyla).

## Ne çözer (ne için yazıldı)

Tarih öğretimi ve dijital beşerî bilimler için "şu yılın dünya haritası" ihtiyacını hazır vektör veriyle karşılamak.

## Nasıl çalışır

Her çokgende ad, bağlı olduğu üst birim (SUBJECTO, PARTOF) ve sınır kesinliği (BORDERPRECISION, 1–3) alanları var. Dosyalar her commit'te `index.json` ile yeniden dizinlenir.

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

GitHub API ile bakıldı (24.11.2026): `geojson/` altında ≈55 anlık görüntü yılı (ör. `world_1400`, `world_1492`, `world_1500`; dosya başına 0,7–3,7 MB) + `places.geojson`; alanlar `NAME`, `SUBJECTO` (sömürge sahibi), `PARTOF`, `BORDERPRECISION` (1 yaklaşık, 2 orta, 3 hukuken belirlenmiş). [RESMÎ — depo]

- **Zaman modeli:** yalnız anlık görüntü; 1453 için ya 1400 ya 1492 gösterilir, en yakın yılın kullanıldığı ekranda yazılmalı. Sürekli aralık isteyen iş için [Cliopatria](cliopatria.md) daha uygun. [TAHMİN — karşılaştırma]
- **Çıktı lisansı:** GPL-3.0 §2 programın çıktısını, çıktı "kapsanan eserin içeriğini" içeriyorsa kapsar; sınırları bu veriden çizilmiş bir video veriyi içerdiği için kapsanan eser sayılabilir, yani videonun kendisi GPL yükümlülüğü taşıyabilir. CC BY 4.0'da bu belirsizlik yok, atıf yeter. [TAHMİN — lisans okuması]

## Kurulum / kullanım

Depodan istenen yılın dosyası indirilir ve harita kütüphanesinde açılır (QGIS, MapLibre, d3-geo, geopandas).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Belirli bir yılın genel dünya haritası, eğitim içeriği, SVG üzerinden elle düzenleme.
- **İşe yaramaz / sınırlar:** Yalnız seçilmiş yıllar (her yıl yok); kendi uyarısı: sınırlar tartışmalı, akademik kullanımda başka kaynakla doğrulanmalı; yerleşim dosyası taslak. GPL-3.0 verisini kapalı ya da farklı lisanslı bir programın içine gömmek lisans sorunu doğurur.

## Alternatifler

- [Cliopatria](cliopatria.md) (CC BY 4.0) — daha geniş zaman aralığı, tek dosya, atıfla serbest.
- Natural Earth (kamu malı) — bugünün sınırları.

## Projelerle ilgisi

Tarihî harita gereken projelerde ikinci seçenek; MIT ya da kapalı lisanslı bir programa gömülecekse Cliopatria tercih edilir.

## Keşif kaynağı

Tarihî sınır verisi araştırılırken, 24.11.2026.

## Kaynaklar

- [historical-basemaps GitHub README](https://github.com/aourednik/historical-basemaps) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
