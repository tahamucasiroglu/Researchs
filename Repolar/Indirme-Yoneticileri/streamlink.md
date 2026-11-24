# Streamlink (streamlink/streamlink)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/streamlink/streamlink](https://github.com/streamlink/streamlink) |
| Kategori | İndirme yöneticileri (canlı akış) |
| Lisans | BSD-2-Clause |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Python; bazı eklentiler (ör. Kick) Chromium tabanlı tarayıcı ister |
| Popülerlik | Uzun ömürlü, yaygın kullanılan proje (yıldız sayısı bu çalışmada doğrulanmadı) |

## Ne yapar

Canlı yayın sitelerinin akışını çözüp video oynatıcına (VLC, mpv) ya da dosyaya aktarır. Örnek: `streamlink twitch.tv/kanal best` yayını reklamsız oynatıcıda açar; `-o kayit.ts` ile kaydeder.

## Ne çözer (ne için yazıldı)

Tarayıcının ağır sayfası yerine yayını doğrudan oynatıcıda izlemek ve kaydetmek; site başına "eklenti" ile akış adresini bulmak.

## Nasıl çalışır

Site başına eklenti akış adresini (çoğunlukla HLS) çözer, genel HLS indiricisi parçaları çeker. `hls-live-edge` canlı uca kaç parça yakın başlanacağını, `hls-live-restart` listedeki pencerenin başından başlamayı belirler; ikisi de sunucunun listede tuttuğu pencereyle sınırlı (`src/streamlink/stream/hls/hls.py`). **Kick eklentisi** başlığında açıkça "JS sınamasını çözmek için tarayıcı gerekir" yazar ve Chromium'u CDP ile sürüp çerez alır (`src/streamlink/plugins/kick.py:1-10, 181-215`); düşük gecikme kipinde `#EXT-X-PREFETCH` parçalarını kullanır. [RESMÎ — kod `34ac0c5f`]

## Kurulum / kullanım

```bash
pip install streamlink          # ya da Windows kurulum paketi
streamlink https://kick.com/kanal best -o kayit.ts
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Birçok sitenin canlı yayınını tek araçla izlemek/kaydetmek; komut satırı ve betikler.
- **İşe yaramaz / sınırlar:** Bazı sitelerde tarayıcı bağımlılığı (Kick); yayının başından kayıt yok (yalnız listedeki pencere); bir uygulamaya gömmek Python + tarayıcı kurulumu ister.

## Alternatifler

- [N_m3u8DL-RE](n-m3u8dl-re.md) — .NET, HLS/DASH canlı kayıt, PDT'ye göre geri sarma.
- yt-dlp — `--live-from-start` yalnız YouTube, Twitch, TVer, mellow-fan'da (`yt_dlp/options.py:512-514`); canlı HLS'yi ffmpeg'e devreder.

## Projelerle ilgisi

Canlı yayın kaydı yapan programlar için başvuru: site değişince ilk kırılan katman akış çözümüdür; tarayıcı sınaması gelen sitelerde kendi indiricini yazmak yerine bu tür eklentilerin durumunu izlemek yararlı.

## Keşif kaynağı

Çok kaynaklı ses eşitleme araştırması sırasında (FFsubsync incelemesinin devamı), 24.11.2026.

## Kaynaklar

- [Streamlink GitHub](https://github.com/streamlink/streamlink) [RESMÎ]
- [Streamlink belgeleri](https://streamlink.github.io/) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
