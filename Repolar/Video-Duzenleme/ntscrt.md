# NTSCRT (finnmckenty/NTSCRT)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (0.x sürümleri, Windows sürümü "önizleme")

| Künye | |
|---|---|
| Bağlantı | [github.com/finnmckenty/NTSCRT](https://github.com/finnmckenty/NTSCRT) |
| Kategori | Video düzenleme (VHS, CRT, NTSC ve glitch efekti; analog cihaz simülasyonu) |
| Lisans | MIT (gömülü ntsc-rs MIT/ISC/Apache-2.0, librashader MPL-2.0, RetroArch CRT shader'ları çoğunlukla GPL — kendi lisanslarıyla) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · macOS 14+ (Apple Silicon + Intel evrensel ikili), Windows 10/11 64 bit (önizleme, imzasız); 4K kaynakta NTSC aşaması CPU'da yavaşlar |
| Popülerlik | ≈855 yıldız, 44 fork (02.12.2026) |

## Ne yapar

Görüntü ya da videoyu simüle edilmiş eski video donanımından geçirir: dijital kamera ve sıkıştırma (webcam, görüntülü görüşme, MiniDV), NTSC TV sinyali, VCR'daki VHS kaset, glitch'ler için TV devresi ve son olarak CRT ekran. Her parça ayrı simüle edildiği için efektler gerçek cihazlardaki gibi birbirine eklenir. Örnek: bir MP4 klibi açıp VCR bölümünde kaset türünü "Moldy" (küflü), kafayı "Dirty" seçer, CRT'de crt-royale shader'ını açar ve zaman çizelgesinde "iki saniye temiz, sonra görüntü kaysın" diye anahtar kareler koyup MP4 olarak dışa aktarırsın. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

"Retro VHS görünümü" için hazır filtre üst üste koymak yerine, analog zinciri (sinyal → bant → kafa → ekran) parametreleriyle simüle ederek inandırıcı ve ayarlanabilir sonuç almak. Hedef: müzik videosu, sosyal medya içeriği, motion graphics ve oyun görselleri hazırlayanlar. [RESMÎ — README + TAHMİN (hedef kitle)]

## Nasıl çalışır

[RESMÎ — README]

- Boru hattı: kaynak → kırpma → dijital kamera + codec → NTSC/VHS sinyali (tam çözünürlük) → retro çözünürlüğe küçültme (ör. SNES 256 px, VGA 320 px) → VHS bant ve kafa → TV glitch → CRT shader → ekran.
- NTSC aşaması [ntsc-rs](https://github.com/ntsc-rs/ntsc-rs) kütüphanesinin ayarlarını kullanır (≈50 ayar; ön ayarlar ntsc-rs uygulamasıyla iki yönlü kopyalanabilir).
- VCR simülasyonu VHS'in gerçek kayıt biçimine (FM parlaklık, color-under, eğik izler) dayanır; kasetteki kusurlar (çizik, küf, vazelin) bant üzerinde sabit yerde durur, kafalar kirlenir, izleme servosu bandın kenarını takip eder. Sayısal değerler vhs-decode projesinden alınmış (yalnızca sayılar, kod değil).
- Dijital video aşaması gerçek codec'ler çalıştırır; bloklanma ve datamosh sıkıştırmanın kendisinden doğar.
- CRT aşaması RetroArch'ın yedi CRT shader'ını (crt-royale, crt-hyllian, crt-aperture, crt-easymode, iki crtglow, crtsim) librashader ile çalıştırır.
- Zaman çizelgesi: tüm efekt zincirine anahtar kare ve yumuşatma (linear, ease in/out, hold); ön ayarlar JSON dosyası.
- Dışa aktarım: PNG, görünüm (viewport) PNG, H.264 / HEVC `.mp4`, ProRes `.mov` (**yalnızca Mac**), GIF; sesle birlikte.
- Komut satırı (`NTSCRT render`, `describe`, `looks`) ve yerleşik **MCP sunucusu**: Claude Desktop, Claude Code, Cursor gibi MCP istemcileri kare önizleyip ayarları değiştirebilir, anahtar kare koyup videoyu bilgisayarda işleyebilir. Yapay zekâ yalnızca istediği önizleme karelerini görür; işleme yereldir.
- Uygulama günde bir kez GitHub'dan en son sürüm numarasını sorar (Windows'ta kapatılabilir).

## Kurulum / kullanım

- **macOS:** Releases sayfasındaki DMG'yi açıp NTSCRT'yi Uygulamalar klasörüne sürükle.
- **Windows (önizleme):** aynı sürümdeki `NTSCRT-<sürüm>-windows-x64.zip` açılıp `ntscrt.exe` çalıştırılır. Kod imzası olmadığı için Windows SmartScreen uyarı verir; README "More info → Run anyway" der. ProRes dışındaki tüm özellikler var.
- Komut satırı örneği (README'deki gibi):

```sh
/Applications/NTSCRT.app/Contents/MacOS/NTSCRT render clip.mp4 -o out.mp4 --look "90s VHS bootleg"
# Windows:
ntscrt-cli render clip.mp4 -o out.mp4 --look "90s VHS bootleg"
```

- Claude Code'a MCP sunucusu olarak ekleme (README'deki gibi):

```sh
claude mcp add --scope user ntscrt -- /Applications/NTSCRT.app/Contents/MacOS/NTSCRT mcp
```

Uygulama içinde **NTSCRT > Connect to Claude…** (Windows: **Help > Connect to Claude…**) tek tıkla da bağlar; önce Claude ayar dosyasını yedekler. Kaynaktan derleme için `DEVELOPMENT.md` (Swift + Rust).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Retro / VHS / CRT estetiği isteyen video ve görseller; logo ya da çizimden canlı, döngülü GIF; efekt ayarlarını yapay zekâ asistanına doğal dille yaptırmak; analog video simülasyonunu incelemek.
- **İşe yaramaz / sınırlar:**
  - Linux sürümü yok; Windows sürümü önizleme ve imzasız. İmzasız ikili çalıştırmak, dosyayı yalnızca resmî Releases sayfasından indirdiğinde makul bir risktir; yeniden paylaşılmış kopyalardan kaçınılmalı. [TAHMİN — genel güvenlik değerlendirmesi]
  - Geri alma (undo) yok; README "büyük denemeden önce ön ayar kaydet" der.
  - 4K kaynakta NTSC aşaması CPU'da tam çözünürlükte çalıştığı için önizleme yavaşlar; ağır ayarlarda oynatma kare atlar.
  - Intel Mac derlemesi yazar tarafından değil, katkıcı tarafından test edilmiş.
  - Genç ve tek geliştiricili proje: depo Temmuz 2026'da açılmış, commit akışındaki son 20 commit'in tamamı tek kişiden; çok sık sürüm (0.30.2, 02.12.2026).
  - MCP ile bağlanınca asistan bilgisayarındaki dosya yollarını okuyup çıktıyı `~/Movies/NTSCRT` altına yazar; araç izinlerini ilk kullanımda bilerek ver.
  - Gömülü CRT shader'larının bir kısmı GPL'dir; uygulamayı yeniden dağıtacaksan `THIRD_PARTY_NOTICES.md` dosyasına bak.

## Alternatifler

- [ntsc-rs](https://github.com/ntsc-rs/ntsc-rs) — NTSCRT'nin NTSC aşamasının kaynağı; kendi başına uygulama ve video düzenleyici eklentisi (README'ye göre MIT/ISC/Apache-2.0).
- RetroArch CRT shader'ları — oyun emülasyonunda gerçek zamanlı CRT görünümü (çoğunlukla GPL, README'ye göre).
- Video düzenleyicilerdeki hazır VHS eklentileri / LUT'lar — daha hızlı ama simülasyon değil, katman efekti (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Retro estetikli video, klip ve oyun tanıtımı üreten projelerde komut satırı ve MCP üzerinden otomatikleştirilebilir bir efekt adımı.

## Keşif kaynağı

Instagram gönderisi (@video.repos), 01.12.2026; 02.12.2026'da okundu. Gönderideki iddialar (Mac/Windows, VHS-CRT-glitch, analog davranış simülasyonu, anahtar kare, MP4/ProRes(Mac)/GIF/PNG çıktısı, MCP ile Claude, ≈850 yıldız) README ve depo verisiyle uyuşuyor.

## Kaynaklar

- [NTSCRT GitHub README](https://raw.githubusercontent.com/finnmckenty/NTSCRT/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/finnmckenty/NTSCRT/main/LICENSE) — MIT [RESMÎ]
- [Sürümler](https://github.com/finnmckenty/NTSCRT/releases) — 0.30.2 (Windows), 02.12.2026 [RESMÎ]
- [Commit akışı](https://github.com/finnmckenty/NTSCRT/commits/main.atom) — son commit 02.12.2026 [RESMÎ]
- [ntsc-rs](https://github.com/ntsc-rs/ntsc-rs) · [librashader](https://github.com/SnowflakePowered/librashader) — kullanılan kütüphaneler [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
