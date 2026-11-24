# N_m3u8DL-RE (nilaoda/N_m3u8DL-RE)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/nilaoda/N_m3u8DL-RE](https://github.com/nilaoda/N_m3u8DL-RE) |
| Kategori | İndirme yöneticisi (HLS / DASH akış indirici, komut satırı) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Yerel, komut satırı (.NET ile yazılmış; Windows, Linux, macOS) |
| Popülerlik | ≈9,1k yıldız (Kasım 2026) |

## Ne yapar

Parçalı video akışlarını (HLS `.m3u8`, DASH `.mpd`, MSS) indirip tek dosyada birleştirir; canlı yayını kaydeder. Örnek: bir yayının `.m3u8` adresini verirsin, istediğin ses / görüntü / altyazı izini seçersin, parçaları aynı anda indirip ffmpeg ile MP4/MKV yapar.

## Ne çözer (ne için yazıldı)

Akış sitelerinin videoyu yüzlerce küçük parçaya bölerek sunması; tarayıcıdan indirilemeyen bu akışları hızlı ve izi seçerek indirmek.

## Nasıl çalışır

Oynatma listesini çözer, parçaları eşzamanlı indirir, izleri regex filtresiyle seçtirir; ffmpeg ya da mkvmerge ile birleştirir. Canlı akışta belirli süre geriye dönük kayıt yapabilir. Çerez, proxy ve şifre çözme anahtarı alır. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `739eb857` sürümünde okundu.

- **Canlı kayıt yayın sürerken iner:** bir üretici döngü medya listesini yeniden okur, `LiveSegmentTracker` bir önceki son parçayı bulup yalnız yeni parçaları ayıklar, reklam parçalarını süzer, yenileri kuyruğa (`BufferBlock`) koyar, tüketici indirir; `#EXT-X-ENDLIST` ya da süre sınırında durur (`src/N_m3u8DL-RE/DownloadManager/SimpleLiveRecordManager2.cs`). [RESMÎ — kod]
- **Yenileme aralığı:** liste süresinin yarısı eksi 2 sn, en az 1 sn (`LiveRefreshInterval.cs`); ilk seferde son 16 parça alınır (`--live-take-count`). [RESMÎ — kod]
- **Geri sarma:** `--live-catchup 01:00:00` yalnız tamamlanmış parçaları `#EXT-X-PROGRAM-DATE-TIME` saatine göre süzer; sunucunun listede tuttuğu pencereden fazla geri gidemez (`LiveCatchupWindow.cs`). [RESMÎ — kod]
- **Birleştirme:** `--live-real-time-merge` parçaları tek dosyaya ekler; `--live-pipe-mux` isimli boru + ffmpeg ile TS'ye çevirir. Ağ hatasında hızlı yeniden deneme, `--live-idle-timeout` ile boşta kalma zaman aşımı. [RESMÎ — kod]

## Kurulum / kullanım

GitHub Releases'tan tek dosya indirilir (ffmpeg ayrıca gerekir). Temel kullanım:

```bash
N_m3u8DL-RE "https://example.com/video.m3u8" --save-name video
```

Seçenekler (iz seçimi, canlı kayıt süresi, eşzamanlılık) için `--help`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** HLS/DASH VOD ve canlı yayın kaydı; ses ve altyazı izlerini ayrı seçmek; .NET projesinden çağrılabilir bir araç arayanlar.
- **İşe yaramaz / sınırlar:** Site bağlantısından (sayfa adresinden) akışı kendisi bulmaz; `.m3u8` adresi gerekir (bunu yt-dlp yapar). DRM'li içerikte anahtar olmadan çalışmaz ve DRM kırmak birçok ülkede yasaktır.

## Alternatifler

- yt-dlp (Unlicense) — sayfa adresinden akışı bulur ve indirir; aria2 ile hızlandırılabilir.
- ffmpeg (`-i video.m3u8 -c copy`) — en basit yol, tek bağlantı.
- streamlink — canlı yayınları oynatıcıya ya da dosyaya aktarır.

## Projelerle ilgisi

Canlı yayın ya da VOD indiren .NET projeleri için MIT lisanslı yedek indirici adayı.

## Keşif kaynağı

[Ghost Downloader 3](ghost-downloader-3.md) README'sinde kullanılan bileşen olarak, 24.11.2026.

## Kaynaklar

- [N_m3u8DL-RE GitHub README](https://github.com/nilaoda/N_m3u8DL-RE) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
