# Cliopatria (Seshat Global History Databank)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif (Zenodo v0.0.1, Ağustos 2024; Seshat güncel sürümü kullanır)

| Künye | |
|---|---|
| Bağlantı | [Zenodo kaydı](https://zenodo.org/records/13363121) · [Seshat belgesi](https://seshat-global-history-databank.github.io/seshat/researcher/cliopatria.html) |
| Kategori | Harita verisi (tarihî siyasi sınırlar) |
| Lisans | CC BY 4.0 (atıf şartıyla her amaçla kullanılabilir) |
| Ücret | Ücretsiz |
| Yerel mi | Veri dosyası (tek GeoJSON) |

## Ne yapar

MÖ 3400'den MS 2024'e kadar dünya üzerindeki 1.800'den fazla siyasi birimin (devlet, imparatorluk, beylik) sınırlarını farklı zaman adımlarında veren açık bir coğrafi veri seti. Örnek: "1453'te Osmanlı'nın sınırı" ya da "1683'te Avrupa'daki devletler" haritasını çizmek için gereken çokgenleri verir.

## Ne çözer (ne için yazıldı)

Tarih araştırmacılarının (Seshat projesi) toplumları zamana ve mekâna bağlaması için yazıldı. Yaygın harita verileri (Natural Earth vb.) bugünün sınırlarını verdiği için tarihî harita çizmek isteyen herkesin ihtiyacını karşılar.

## Nasıl çalışır

Her kayıt bir siyasi birimin belli bir zaman aralığındaki sınır çokgeni; GeoJSON içinde ad ve yıl aralığı alanlarıyla. Bir yıl için harita = o yılı kapsayan kayıtların süzülmesi. Harita kütüphanesi (MapLibre, d3-geo, Leaflet) ya da kodla video aracıyla çizilir.

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

v0.2.1 (03.10.2026) zip'i içinden `python -I` ile sayıldı.

| Ölçü | Değer |
|---|---|
| Dosya | `cliopatria.geojson.zip` 46.005.176 bayt → `cliopatria_polities_only_v021.geojson` 172.854.269 bayt, CRS84 |
| Satır | 13.797 (13.412 POLITY, 385 RELATION); 1.637 farklı ad |
| Geometri | 6.530 Polygon, 7.267 MultiPolygon; ≈3,8 milyon nokta |
| Alanlar | `Name, FromYear, ToYear, Area, Type, Wikipedia, Wikidata, SeshatID, Components, MemberOf` |
| 1453 kesiti | 140 satır, 135 siyasi varlık, 18.223 nokta (0,1° sadeleştirmeyle 9.782) |

- Bir satır, varlığın `FromYear–ToYear` aralığındaki hâli; belli bir yıl için "yılı aralığa düşen satırlar" alınır. Tek bir yıl kesiti, bugünkü dünya ülkeleri haritasıyla (≈10 bin nokta) aynı ölçekte; tarayıcıda çizmek için ağır sadeleştirme gerekmez. [RESMÎ — veri; ölçüm kendi]
- Örnek: Osmanlı satırları 1305'te başlıyor (popüler anlatımdaki 1299 değil); sınırlar bir yorumdur (README). [RESMÎ — veri]
- Atıf önerisi: "Chalstrey, E., Bennett, J., & Mutch, E. — Cliopatria (Seshat Global History Databank), v0.2.1, CC BY 4.0, doi:10.5281/zenodo.13363121; sadeleştirildi." [RESMÎ — lisans şartı]

## Kurulum / kullanım

Zenodo'dan ya da projenin GitHub deposundan GeoJSON indirilir; örnek süzme (Python, geopandas):

```python
import geopandas as gpd
df = gpd.read_file("cliopatria.geojson")
yil = 1453
harita = df[(df["FromYear"] <= yil) & (df["ToYear"] >= yil)]
harita.plot()
```

(Alan adları sürüme göre değişebilir; dosyadaki sütun adlarına bakılmalı.)

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Tarih anlatımlı videolar ve haritalar, "sınırlar nasıl genişledi" animasyonları, eğitim içeriği.
- **İşe yaramaz / sınırlar:** Tarihî sınırlar tartışmalıdır ve kaynağa göre değişir; sabit sınır kavramı her dönem için anlamlı değildir. Kıyı çizgisi ve nehirler bugünkü gibidir. Ayrıntı düzeyi bölgeye ve döneme göre değişir.

## Alternatifler

- [historical-basemaps](historical-basemaps.md) (GPL-3.0) — yıl başına ayrı dosyalar.
- Natural Earth (kamu malı) — yalnız bugünün sınırları, ama gölgeli kabartma raster'ı ve kıyı çizgileri için iyi.

## Projelerle ilgisi

Tarih şablonlu, harita sahneli video üreten araçlar için lisansı uygun (CC BY, atıfla) tarihî sınır kaynağı.

## Keşif kaynağı

Instagram'daki "Claude ile 1 saatlik harita belgeseli" gönderisi incelenirken eksik veri olarak araştırıldı, 24.11.2026.

## Kaynaklar

- [Cliopatria, Zenodo (CC BY 4.0)](https://zenodo.org/records/13363121) [RESMÎ]
- [Seshat: Cliopatria polity borders dataset](https://seshat-global-history-databank.github.io/seshat/researcher/cliopatria.html) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
