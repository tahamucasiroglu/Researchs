# Motion Capture (shubhamgtm/Motion-Capture-By-Shubham)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif (çok yeni; ilk sürüm v1.0.0)

| Künye | |
|---|---|
| Bağlantı | [github.com/shubhamgtm/Motion-Capture-By-Shubham](https://github.com/shubhamgtm/Motion-Capture-By-Shubham) |
| Kategori | Masaüstü araçları (Windows ekran kaydedici) |
| Lisans | MIT (yalnız uygulamanın kendi kodu; birlikte kullanılan FFmpeg GPL derlemesi ayrı lisanslıdır). LICENSE dosyasına eklenen FFmpeg notu yüzünden GitHub lisansı otomatik tanımıyor, "Other" gösteriyor |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Windows 10+ (64 bit); yanında ya da PATH'te x264 içeren `ffmpeg.exe` gerekir (pencere kipi için FFmpeg 5.0+) |
| Popülerlik | ≈54 yıldız, 0 fork (27.11.2026) |

## Ne yapar

Windows'ta tüm ekranı ya da tek bir pencereyi MP4 (H.264) olarak kaydeden küçük bir masaüstü uygulaması. Örnek: "Window" kipini seçip listeden bir uygulamayı işaretler, 30 FPS ve "Balanced" kaliteyle Start'a basarsın; Stop'tan sonra video `Videos\MotionCapture` klasörüne `motioncapture_YYYYAAGG_SSDDSS.mp4` adıyla düşer. Birden çok monitörden birini seçme, canlı önizleme, 15/30/60 FPS, üç kalite düzeyi (High / Balanced / Compact), fare imlecini gösterme-gizleme, kayıt listesi (Play / Open folder), boş disk alanı ve süre göstergesi var. [RESMÎ — README]

**Ses kaydı yok, duraklatma yok, bölge seçimi yok, genel kısayol tuşu yok**; bunlar README'de "ileride" başlığı altında. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Kurulum, çalışma zamanı ve çatı (framework) gerektirmeyen, tek küçük exe'lik sade bir ekran kaydedici isteyenler için; ağır kayıt programlarının yerine "aç, seç, Start'a bas" akışı. Aynı zamanda saf C + Win32 ile arayüz yazmanın ve FFmpeg'i dış süreç olarak sürmenin kısa bir örneği.

## Nasıl çalışır

- Arayüz düz Win32 API ile C'de yazılmış; tüm uygulama tek dosya (`motioncapture.c`, ≈530 satır). [RESMÎ — kaynak kod]
- Kaydı uygulama kendisi yapmaz: `ffmpeg.exe`'yi gizli bir alt süreç olarak başlatır. Komut `-f gdigrab` (GDI ekran yakalama) + `-c:v libx264 -preset veryfast -crf N -pix_fmt yuv420p -movflags +faststart` biçimindedir. [RESMÎ — kaynak kod]
- Kalite düzeyleri CRF değerine karşılık gelir: High 18, Balanced 23, Compact 28. [RESMÎ — kaynak kod]
- Tam ekranda seçilen monitörün konumu ve boyutu (`-offset_x/-offset_y/-video_size`) verilir; boyut çift sayıya indirilir. Pencere kipinde `hwnd=` ile pencere tutamacı geçirilir ve görüntü `-vf scale=trunc(iw/2)*2:trunc(ih/2)*2` süzgeciyle çift boyuta ölçeklenir (x264 çift boyut ister). [RESMÎ — kaynak kod]
- Stop'a basınca FFmpeg'in standart girdisine `q` yazılır, dosyanın düzgün kapanması için 15 saniyeye kadar beklenir ("Finalizing"); süre dolarsa süreç zorla sonlandırılır. Bu yüzden "Finalizing" bitmeden uygulamayı kapatmak videoyu bozabilir. [RESMÎ — README + kaynak kod]
- Donanım hızlandırmalı kodlama (NVENC vb.) ya da modern yakalama API'si (Windows Graphics Capture / Desktop Duplication) kullanılmıyor; yük işlemcide. [RESMÎ — kaynak kod] Yüksek çözünürlükte 60 FPS'in akıcı olup olmayacağı ölçülmedi. [TAHMİN]

## Kurulum / kullanım

Hazır exe: README `MotionCapture.exe`'yi açmayı anlatıyor, ancak v1.0.0 sürümünde (etiket adı `Screen-Recorder`) yalnızca kaynak arşivleri var, derlenmiş exe eki yok (27.11.2026'da bakıldı). Repodaki `download` adlı öğe klasör değil, içinde `.gitignore` kuralları duran küçük bir metin dosyası. Yani exe'yi kaynaktan derlemek gerekiyor; README'deki komutlar:

```bash
# MSYS2 UCRT64 kabuğunda
pacman -S mingw-w64-ucrt-x86_64-gcc mingw-w64-ucrt-x86_64-binutils
./build.sh            # ya da gcc PATH'teyse build.bat; çıktı dist/ altında
```

Ardından x264 içeren bir FFmpeg derlemesini (**GPL static**; LGPL ya da "shared" değil) `MotionCapture.exe`'nin yanına koy. `ffmpeg -version` çıktısında `--enable-libx264` görünmeli. [RESMÎ — README]

**Dikkat — betikler repodaki haliyle çalışmaz:** README ve betikler dosya düzenini `src/motioncapture.c`, `assets/app.ico`, `third_party/ffmpeg/README.txt` diye varsayıyor; repoda ise tüm dosyalar kök dizinde (`motioncapture.c`, `app.ico`, `README.txt`). `build.sh` / `build.bat` `src/motioncapture.c`'yi, `app.rc` de `assets/app.ico`'yu arar ve bulamaz. [ÇELİŞKİLİ — README ile repo içeriği] Derlemeden önce `motioncapture.c`'yi `src/` altına, `app.ico`'yu `assets/` altına taşımak (ya da betikteki ve `app.rc`'deki yolları düzeltmek) gerekir; bu düzeltme README'de yazmaz, denenmedi. [TAHMİN]

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Sessiz ekran kaydı (hata tekrarı, kısa arayüz gösterimi); kurulum yapılamayan makinede tek exe + ffmpeg ile kayıt; Win32 arayüz ve FFmpeg alt süreç yönetimini kısa bir koddan öğrenmek.
- **İşe yaramaz / sınırlar:**
  - Ses kaydetmez; anlatımlı eğitim videosu ya da oyun kaydı için tek başına yetmez.
  - Pencere kipinde GPU ile çizilen uygulamalar ve oyunlar siyah çıkabilir; pencere küçültülmemeli ve kayıt sırasında boyutu değiştirilmemeli. [RESMÎ — README]
  - Duraklatma, bölge seçimi, kısayol yok; kayıt sürerken ayar değişmez.
  - Proje 23.11.2026'da açılmış, tüm commit'ler aynı güne ait, tek geliştirici, 0 fork; uzun süreli bakım belirsiz.
  - Exe kod imzalı değil; Windows SmartScreen uyarısı verir. [RESMÎ — README] İmzasız, az bilinen bir exe'yi çalıştırmadan önce kaynağı okuyup kendin derlemek daha güvenlidir; uygulama kendi klasöründe, çalışma dizininde ya da PATH'te bulduğu `ffmpeg.exe`'yi çalıştırdığı için o dosyanın da güvenilir kaynaktan gelmesi gerekir.
  - Uygulamayı `ffmpeg.exe` ile birlikte dağıtırsan FFmpeg'in GPL koşulları (lisans dosyası, kaynak adresi) geçerli olur. [RESMÎ — README]

## Alternatifler

- OBS Studio — ses, sahne, donanım kodlama dahil tam donanımlı kayıt/yayın programı (lisans bu kayıtta doğrulanmadı).
- ShareX — ekran görüntüsü ve ekran kaydı, bölge seçimiyle (lisans bu kayıtta doğrulanmadı).
- Doğrudan FFmpeg komutu — `ffmpeg -f gdigrab -framerate 30 -i desktop -c:v libx264 cikti.mp4`; bu aracın arka planda yaptığı işin arayüzsüz hali.
- Windows'un yerleşik araçları (Ekran Alıntısı Aracı, Game Bar) — kurulum gerektirmez; ayar seçenekleri daha sınırlıdır.

## Projelerle ilgisi

Masaüstü uygulamasından FFmpeg'i alt süreç olarak başlatıp `q` ile düzgün kapatma deseni, ekran kaydı ya da video dönüştürme özelliği eklenecek araçlar için küçük ve okunaklı bir örnek.

## Keşif kaynağı

Instagram gönderisi (@gittrend.io, 25.11.2026); 27.11.2026'da okundu. Gönderideki iddialar (C + düz Win32, tam ekran ya da tek pencere, FFmpeg ile MP4, 15/30/60 FPS, üç kalite düzeyi) README ve kaynak kodla birebir örtüşüyor; gönderi ses kaydı ve duraklatmanın olmadığını söylemiyor.

## Kaynaklar

- [GitHub README](https://raw.githubusercontent.com/shubhamgtm/Motion-Capture-By-Shubham/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/shubhamgtm/Motion-Capture-By-Shubham/main/LICENSE) — MIT; FFmpeg'i kapsamadığı notu var [RESMÎ]
- [motioncapture.c](https://raw.githubusercontent.com/shubhamgtm/Motion-Capture-By-Shubham/main/motioncapture.c) — FFmpeg komut satırı ve CRF değerleri [RESMÎ]
- [Commit akışı](https://github.com/shubhamgtm/Motion-Capture-By-Shubham/commits/main.atom) — son commit 23.11.2026 [RESMÎ]
- [Sürümler](https://github.com/shubhamgtm/Motion-Capture-By-Shubham/releases) — v1.0.0 (etiket `Screen-Recorder`), 23.11.2026; yalnız kaynak arşivleri [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
