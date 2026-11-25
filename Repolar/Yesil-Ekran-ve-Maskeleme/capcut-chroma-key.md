# CapCut chroma key (Remove BG → Chroma Key)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif · **Depo değil: kapalı kaynak düzenleyicinin özelliği**

| Künye | |
|---|---|
| Bağlantı | [capcut.com — How to remove green screen](https://www.capcut.com/resource/how-to-remove-green-screen-in-capcut) |
| Kategori | Yeşil ekran ve maskeleme (ticari video düzenleyicinin yerleşik yeşil ekran silme özelliği) |
| Lisans | Tescilli (ByteDance), kaynak yok; kullanım koşulları bu kayıt için okunmadı |
| Ücret | Uygulama içi; plan ayrıntısı bu kayıt için doğrulanmadı |
| Yerel mi | Masaüstü, mobil ve web uygulaması |

## Ne yapar

Yeşil ekranlı bir klibin zeminini siler. Menü yolu masaüstünde "Video → Remove BG → Chroma Key", mobilde "Edit > Remove BG > Chroma Key". Renk damlalıkla seçilir; ayarlar PC'de Strength, Shadow ve Edge Feathering, online ve mobilde Intensity ve Shadow. Ayrı bir araç olarak "Auto cutout (PC)" insan çekimlerinde zemin olmadan özneyi keser; chroma key başarısız olunca kendiliğinden devreye girdiği doğrulanmadı. [RESMÎ — yardım sayfaları]

## Ne çözer (ne için yazıldı)

Hazır ya da kendi çekilmiş yeşil ekran klibini kod yazmadan başka videoya bindirmek.

## Nasıl çalışır

Kapalı kaynak; iç yapısı doğrulanmadı. Yardım sayfasının saydığı başarısızlık nedenleri: düzensiz, kırışık ya da kötü aydınlatılmış zemin; yanlış renk seçimi; kıyafetin zemine benzemesi; düşük çözünürlük ya da sıkıştırma; eski sürüm. [RESMÎ]

## Kurulum / kullanım

Klip zaman çizelgesine konur, Remove BG → Chroma Key seçilir, damlalıkla yeşil alınır, güç / gölge / kenar yumuşatma ayarlanır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Editçilerin en yaygın yeşil ekran akışı; bir yeşil ekran üreticisinin çıktısının (düz yeşil zemin ya da alfa kanallı dosya) uyması gereken hedef.
- **İşe yaramaz / sınırlar:** Otomasyon ve entegrasyon yok (herkese açık API doğrulanmadı).

## Alternatifler

- [ffmpeg anahtarlama süzgeçleri](ffmpeg-anahtarlama.md) — `chromakey` + `despill` + `overlay`, otomatikleştirilebilir.

## Projelerle ilgisi

Yeşil ekran aracı tasarımında arayüz örneği: damlalık, benzerlik / güç, kenar yumuşatma, renk taşması giderme ve anahtarlama tutmazsa segmentasyonla kesme seçeneği.

## Keşif kaynağı

X gönderisi (@MurdoinkGS, yeşil ekran klipleri), 19.11.2026 — kliplerin kullanıldığı araç olarak; 25.11.2026.

## Kaynaklar

- [CapCut chroma key yardım sayfası](https://www.capcut.com/help/chroma-key-feature) [RESMÎ]
- [How to remove green screen in CapCut](https://www.capcut.com/resource/how-to-remove-green-screen-in-capcut) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
