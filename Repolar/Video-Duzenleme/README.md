# Video Düzenleme

Çekilmiş videoyu düzenleyen araçlar: zaman çizelgeli editörler, sabitleme (stabilizasyon), sahne tespiti ve sıkıştırma. Çoğu arka planda FFmpeg kullanır; fark arayüzde, yerel yapay zekâ özelliklerinde (altyazı, ses ayırma) ve dışa aktarım seçeneklerindedir. "Ücretsiz CapCut / Premiere alternatifi" iddiaları proje olgunluğuna göre değerlendirilmelidir.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [FreeCut](freecut.md) | Kurulum ve yükleme gerektirmeden tarayıcıda çalışan, keyframe, LUT, chroma key ve yerel yapay zekâ altyazısı sunan çok izli video editörü. | MIT | Ücretsiz | 29.11.2026 |
| [Gyroflow](gyroflow.md) | Kameranın kaydettiği jiroskop verisini kullanarak videoyu sabitleyen ve rolling shutter düzelten çok platformlu uygulama. | GPL-3.0 (ek izinlerle) | Ücretsiz | 29.11.2026 |
| [Editroom](editroom.md) | Elle ya da MCP üzerinden Claude ve ChatGPT gibi ajanlarla kurgu yapılabilen, yalnız Apple silicon Mac'lerde çalışan küçük boyutlu video editörü. | MIT (FFmpeg LGPL ayrı) | Ücretsiz; Claude/ChatGPT kendi planından | 29.11.2026 |
| [Concat](concat.md) | Çevrimdışı çalışan, yerel yapay zekâ ile altyazı, ses ayırma ve arka plan kaldırma yapan, filigransız 4K dışa aktaran çok platformlu video editörü. | AGPL-3.0-or-later (ticari lisans ayrı) | Ücretsiz | 29.11.2026 |
| [PySceneDetect](pyscenedetect.md) | Videodaki kesimleri bulup sahne listesini çıkaran, videoyu sahnelere bölen ve her sahneden kare kaydeden komut satırı aracı ve Python kütüphanesi. | BSD-3-Clause | Ücretsiz | 29.11.2026 |
| [CompressO](compresso.md) | Video, görsel ve ses dosyalarını kalite düzeyine ya da hedef boyuta göre çevrimdışı sıkıştıran, CLI ve MCP sunucusu da olan masaüstü uygulaması. | AGPL-3.0 | Ücretsiz | 29.11.2026 |
| [Drift](drift.md) | Qt 6 ve FFmpeg tabanlı, cihazda altyazı ve nesne ayırma sunan, MCP ile pencere olmadan sürülebilen açık kaynak masaüstü video editörü. | GPL-3.0 | Ücretsiz | 01.12.2026 |
| [sessizkes](sessizkes.md) | Konuşma videolarındaki sessiz aralıkları ffmpeg silencedetect ile bulup dalga formunda gösteren ve keserek dışa aktaran macOS uygulaması. | MIT | Ücretsiz | 02.12.2026 |
| [avenox-video-kurgu-notlari](avenox-video-kurgu-notlari.md) | Claude Code ve Codex ile video kurgu için rol dağılımı, kalite kapıları, pano haritası ve marka kilidi tarif eden kod içermeyen bir SKILL.md paketi. | MIT | Ücretsiz; tarif ettiği bazı araçlar ücretli | 02.12.2026 |
| [Video2X](video2x.md) | Videoyu Real-ESRGAN, Real-CUGAN ve Anime4K ile büyüten, RIFE ile ara kare üreten, Vulkan destekli her GPU'da çalışan Windows ve Linux uygulaması. | AGPL-3.0 (motorlar MIT, FFmpeg LGPL) | Ücretsiz | 02.12.2026 |
| [NTSCRT](ntscrt.md) | Video ve görselleri simüle edilmiş kamera, NTSC sinyali, VHS kaset, TV ve CRT ekrandan geçirip anahtar kareli retro efekt veren, MCP ile yapay zekâdan yönetilebilen Mac ve Windows uygulaması. | MIT (gömülü shader'lar kısmen GPL) | Ücretsiz | 02.12.2026 |

## İlgili konular

- [Klip Üretimi](../Klip-Uretimi/) — uzun videodan otomatik dikey klip çıkaran araçlar.
- [Video Üretimi](../Video-Uretimi/) — kodla ve yapay zekâ ile video üretimi.
- [Yeşil Ekran ve Maskeleme](../Yesil-Ekran-ve-Maskeleme/) — chroma key ve arka plan kaldırma.
- [Altyazı](../Altyazi/) · [Ses Hizalama](../Ses-Hizalama/)

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
