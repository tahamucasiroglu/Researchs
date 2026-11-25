# ffmpeg anahtarlama süzgeçleri (chromakey, colorkey, hsvkey, despill, backgroundkey, alphamerge, overlay)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif · **Depo değil: ffmpeg'in resmî süzgeç belgesi**

| Künye | |
|---|---|
| Bağlantı | [ffmpeg.org/ffmpeg-filters.html#chromakey](https://ffmpeg.org/ffmpeg-filters.html#chromakey) |
| Kategori | Yeşil ekran ve maskeleme (yeşil ekranı silme, renk taşmasını giderme, bindirme) |
| Lisans | FFmpeg LGPL-2.1-or-later; GPL parçalarla derlenirse bütün ikili GPL olur. Aşağıdaki süzgeçler GPL listesinde **değil**; ama `perspective` **yalnız GPL** derlemede var |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · CPU; `chromakey_cuda`, `colorkey_opencl` GPU sürümleri |

## Ne yapar

| Süzgeç (belge bölümü) | İş |
|---|---|
| `chromakey` (11.23) | YUV'de verilen renge benzeyen pikselleri saydam yapar (`color`, `similarity`, `blend`, `yuv`). `similarity` 0.01 yalnız tam renk, 1.0 her şey. |
| `colorkey` (11.34) | Aynısı RGB'de (8 bit). |
| `hsvkey` (11.130) | HSV uzayında anahtarlar. |
| `despill` (11.66) | Yeşil/mavi zeminden yansıyan renk taşmasını giderir (`type`, `mix`, `expand`, …). |
| `backgroundkey` (11.8) | Sabit arka plan karesine göre saydamlaştırır. |
| `alphamerge` (11.3) | Ayrı bir maske videosunu alfa kanalı yapar (model maskesini bağlamak için). |
| `overlay` (11.190) | Katmanı ana videonun üstüne bindirir. |
| `chromakey_cuda` (12.3), `colorkey_opencl` (13.3) | GPU sürümleri; hazır ikililerde bulunmayabilir. |

[RESMÎ — ffmpeg-filters, 25.11.2026]

## Ne çözer (ne için yazıldı)

Yeşil ekranlı bir klibi başka videoya bindirmek ve bir modelin ürettiği maskeyi videoya gömüp düz yeşil ya da saydam çıktı üretmek; ek bağımlılık olmadan.

## Nasıl çalışır (örnek grafikler — çalıştırılmadı, değerler örnektir)

```text
# Bindirme: yeşil ekranlı katmanı ana videonun ortasına
[1:v]chromakey=0x00FF00:0.12:0.08,despill=type=green[fg];[0:v][fg]overlay=(W-w)/2:(H-h)/2

# Maskeden düz yeşil zemin
[0:v][1:v]alphamerge[a];color=c=0x00FF00:s=1080x1920[bg];[bg][a]overlay=shortest=1

# Saydam çıktı
-c:v libvpx-vp9 -pix_fmt yuva420p            (WebM)
-c:v prores_ks -profile:v 4444 -pix_fmt yuva444p10le   (MOV)
```

`despill`'in `type=green` değeri bir okumada belgede listelenmiş, diğerinde görülmemiştir; kullanmadan önce kendi ffmpeg sürümünde `ffmpeg -h filter=despill` ile denetleyin.

## Kurulum / kullanım

ffmpeg'in çoğu hazır derlemesinde bu süzgeçler bulunur. Ürünle ffmpeg ikilisi dağıtılacaksa [legal.html](https://ffmpeg.org/legal.html)'deki LGPL kontrol listesi uygulanır ve `--enable-gpl`'siz bir derleme seçilir.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Düzgün aydınlatılmış yeşil/mavi zemin; model maskesiyle birleştirme; toplu ve sunucuda işleme.
- **İşe yaramaz / sınırlar:** Kırışık, kötü ışıklı zemin ya da zemine benzer kıyafet; telefon/TV ekranı değiştirmede `perspective` GPL'dir (LGPL derlemede yok), perspektif dönüşümü başka yolla (kendi homografi kodu, OpenCV — Apache-2.0, bu kayıtta doğrulanmadı) yapılmalı; hareketli ekran köşe takibi ister.

## Alternatifler

- [CapCut chroma key](capcut-chroma-key.md) — elle, kapalı kaynak.
- [SAM 2](sam2.md) + [BiRefNet](birefnet.md) — zemin yeşil değilse önce maske üretmek için.

## Yasal yeşil ekran varlık kaynakları

- **Pexels** ([lisans](https://www.pexels.com/license/)): ücretsiz, ama "Don't sell unaltered copies" ve "Don't redistribute or sell the photos and videos on other stock photo or wallpaper platforms" [RESMÎ].
- **Pixabay** ([lisans özeti](https://pixabay.com/service/license-summary/)): atıf istemiyor; içerik "Standalone" (yaratıcı emek katmadan) satılamaz/dağıtılamaz; tanınabilir marka/logo içeren içerik ticari kullanılamaz [RESMÎ — bir okumada doğrulandı, ikinci okumada sayfa bot engeline takıldı].
- **Wikimedia Commons** "Green screens (chroma key)" kategorisinde 190 dosya; lisans dosyadan dosyaya değişir, yalnız CC0 / kamu malı olanlar paketlenebilir [RESMÎ].
- Film, dizi, oyun, maç ve haber kesitleri hak sahiplerinindir; keylemek alttaki görüntü için lisans doğurmaz ([Murdoink dizini](murdoink-green.md)).

## Projelerle ilgisi

Video düzenleme hattına yeni bağımlılık eklemeden yeşil ekran bindirme ve yeşil / alfa katman üretimi; `perspective` süzgecinin GPL olduğuna dikkat.

## Keşif kaynağı

X gönderisi (@MurdoinkGS, yeşil ekran klipleri), 19.11.2026 ve Instagram gönderisi (@marc.kaz, openGym tanıtımı: konuşan kişi yeşil ekranla kesilip README görüntüsünün önüne konmuş), 21.10.2026; 25.11.2026.

## Kaynaklar

- [FFmpeg Filters Documentation](https://ffmpeg.org/ffmpeg-filters.html) [RESMÎ]
- [FFmpeg legal](https://ffmpeg.org/legal.html), [LICENSE.md](https://raw.githubusercontent.com/FFmpeg/FFmpeg/master/LICENSE.md), [configure](https://raw.githubusercontent.com/FFmpeg/FFmpeg/master/configure) [RESMÎ]
- [Wikimedia Commons: Chroma key](https://commons.wikimedia.org/wiki/Category:Chroma_key) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
