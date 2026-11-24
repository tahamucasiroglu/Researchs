# Ghost Downloader 3 (XiaoYouChR/Ghost-Downloader-3)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/XiaoYouChR/Ghost-Downloader-3](https://github.com/XiaoYouChR/Ghost-Downloader-3) |
| Kategori | İndirme yöneticisi (çok protokollü) |
| Lisans | GPL-3.0 |
| Ücret | Ücretsiz |
| Yerel mi | Masaüstü + mobil · Windows 10+, macOS 13+, Linux (glibc 2.35+), Android 9+ (arm64); Qt 6.6 AVX'li işlemci ister |
| Popülerlik | ≈16,3k yıldız (Kasım 2026) |

## Ne yapar

Tek pencerede HTTP dosyası, torrent / magnet, FTP, eD2k, YouTube / Bilibili videosu ve canlı yayın akışı (M3U8, MPEG-DASH) indirir; GitHub ve HuggingFace indirmelerinde ayna ile hızlandırma yapar. Örnek: canlı yayının M3U8 adresini verirsin, kaydeder; Android'de de aynı program.

## Ne çözer (ne için yazıldı)

Ayrı ayrı kullanılan indiricileri (IDM, qBittorrent, eMule, video indirici) tek programda toplamak.

## Nasıl çalışır

Python + PySide6 (Qt) arayüz, Nuitka ile derlenmiş; M3U8 için [N_m3u8DL-RE](n-m3u8dl-re.md), torrent için libtorrent, video sitelerinde yt-dlp. Tarayıcı eklentisi videoların üstüne indirme düğmesi koyar, oturum bilgisini programa taşır. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `79cccbdb` sürümünde okundu. Canlı akış kaydını kendisi yapmaz, [N_m3u8DL-RE](n-m3u8dl-re.md)'ye devreder: canlı görevde `--live-real-time-merge`, `--live-keep-segments`, `--live-pipe-mux` ve isteğe `--live-wait-time / --live-take-count / --live-record-limit` geçer (`features/m3u8_pack/task.py:275-287`); N_m3u8DL-RE ikilisini GitHub'dan kendisi indirir (`features/m3u8_pack/config.py`). [RESMÎ — kod]

## Kurulum / kullanım

GitHub Releases'tan (ya da Arch Linux AUR: `ghost-downloader-bin`). Komut satırı aracı: Ayarlar → Komut Satırı Aracı, sonra:

```bash
ghd probe "https://example.com/a.torrent"
ghd add "https://example.com/a.torrent" --select 0,3 -o ./indirilenler
ghd wait tsk_0123
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Her türü tek yerde isteyen; Android'de de aynı programı isteyen; canlı akış kaydı.
- **İşe yaramaz / sınırlar:** Eski (AVX'siz) işlemcide çalışmaz; README'nin başında ücretli proxy reklamı var; "beş indiricinin yerine geçer" pazarlama cümlesi.

## Alternatifler

- Motrix, Gopeed, JDownloader; qBittorrent + yt-dlp.
- [Mister Download Manager](mister-download-manager.md) — Rust, IDM benzeri.
- Yalnız canlı akış için [N_m3u8DL-RE](n-m3u8dl-re.md).

## Projelerle ilgisi

Kişisel indirme aracı; içinde kullandığı N_m3u8DL-RE canlı akış indirmesi yapan projeler için ayrıca ilginç.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh), 24.11.2026.

## Kaynaklar

- [Ghost Downloader 3 GitHub README](https://github.com/XiaoYouChR/Ghost-Downloader-3) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
