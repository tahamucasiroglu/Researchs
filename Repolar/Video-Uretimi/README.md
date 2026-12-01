# Video Üretimi

Videoyu kodla, yapay zekâ ajanıyla ya da yapay zekâ video modelleriyle üreten araçlar. "Kodla video" araçlarında video, her karesi bir bileşenle çizilen bir programdır (Remotion, HyperFrames); ajan bu kodu yazar, araç kareleri çizip MP4 yapar. Model tabanlı servislerde ise görüntüyü ücretli video modelleri üretir. Bu ikisinin maliyeti, kontrolü ve lisansı çok farklıdır.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [Remotion Agent Skills](remotion-skills.md) | Claude Code'a Remotion ile video yazdıran resmî beceriler; harita animasyonu (`/remotion-maps`), altyazı, render. | Remotion lisansı | Ücretsiz (büyük şirkete lisans) | 24.11.2026 |
| [raea](raea.md) | Yapay zekânın yazdığı React/TS kodundan GPU'da video, 3B sahne ve oyun çizen yeni motor. | FSL-1.1-ALv2 (rakip ürün yasağı) | Ücretsiz + ücretli Pro/Team | 24.11.2026 |
| [ReelMimic](reelmimic.md) | Referans videonun temposunu ölçüp aynı üslupta özgün 2B animasyon üreten ajan hattı. | MIT + Apache-2.0 klasörler | Ücretsiz | 24.11.2026 |
| [Starpop](starpop.md) | Video modelleriyle reklam / UGC videosu ve "reklam klonlama" yapan ücretli servis. | Kapalı | 50 $/ay'dan | 24.11.2026 |
| [rea-video](rea-video.md) | Videoyu çekim çekim çözümleyip (gerçek / yapay zekâ / kod), istemleri tersine çıkarıp yeniden yapım planı yazan ajan eklentisi. | Apache-2.0 | Ücretsiz | 25.11.2026 |
| [MiniMax H3](minimax-h3.md) | Açık ağırlıklı, yerel sesli video modeli (4–15 sn, ilk/son kare, çoklu referans). | Bölge kısıtlı topluluk lisansı | Ücretsiz (API ücretli) | 25.11.2026 |
| [VideoTurko](videoturko.md) | MiniMax H3'ü 4 GB kartta çalıştıran stable-diffusion.cpp yamaları ve Windows kurulum betikleri. | MIT (model kısıtlı) | Ücretsiz | 25.11.2026 |
| [FreeVideo](freevideo.md) | MiniMax H3'ü 8 GB RTX kartta çalıştıran ComfyUI eklentisi ve başlatıcılar. | Apache-2.0 + GPL/ticari-dışı bileşenler | Ücretsiz | 25.11.2026 |
| [Higgsfield](higgsfield.md) | Birçok video/görsel modelini kredili abonelikte toplayan stüdyo; sınırsız planda otomasyon yasak. | Kapalı | 19 $/ay'dan | 25.11.2026 |
| [cinecode](cinecode.md) | Kodlama ajanına tek fikirden senaryoyu yazdırıp her kareyi headless Chrome'da kodla çizdiren, sesi tasarlayıp MP4 veren film becerisi. | MIT (giren malzeme kendi lisansında) | Ücretsiz (ajan kullanımı kendi hesabından) | 29.11.2026 |
| [OpenMotion](openmotion.md) | Referans videoyu çekim çekim çözümleyip kendi marka varlıklarınla HTML olarak yeniden kuran, zaman çizelgesi editörlü ve MP4 çıkaran ajan stüdyosu. | Apache-2.0 (şablon ve medya ayrı lisanslı) | Ücretsiz (ajan ve model kendi hesabından) | 29.11.2026 |
| [H3-Tiny](minimax-h3-tiny.md) | MiniMax H3 sesli video modelini eğitimsiz yapısal budamayla 33 milyardan 17 milyar parametreye, damıtmayla 14 milyara indirir; ComfyUI dosyaları da var. | Kod Apache-2.0; ağırlıklar bölge kısıtlı | Ücretsiz | 29.11.2026 |
| [h3-ncnn-vulkan](h3-ncnn-vulkan.md) | MiniMax H3'ü Python'suz, Vulkan'lı tek dosyayla BF16 çalıştırır; ağırlık akıtmayla düşük VRAM planı (6 GB iddiası kanıtlanmadı), 128–206 GB disk. | Kod Apache-2.0; ağırlıklar bölge kısıtlı | Ücretsiz | 30.11.2026 |
| [motionmaxxing](motionmaxxing.md) | Ajana HTML, GSAP ve Three.js ile hareketli grafik filmi yazdırıp Chrome ve ffmpeg ile deterministik render eden ve betiklerle denetleyen beceri. | Apache-2.0 (GSAP özel lisanslı) | Ücretsiz; ElevenLabs isteğe bağlı | 01.12.2026 |
| [ManimGX](manimgx.md) | Manim CE uyumlu Python API'sini Rust ve wgpu çekirdeğiyle çalıştırarak ajanın yazdığı 2B/3B sahneyi hızla MP4'e çeviren motor. | MIT (x264'lü wheel GPL-3.0+) | README'de fiyat yok; çelişkili bilgi | 01.12.2026 |

## İlgili konular

- [Kodla video (Remotion) araştırması](../../Programlama/Yapay-Zeka/kodla-video/) — Remotion, yerel TTS ve görsel seçenekleri.
- [Klip Üretimi](../Klip-Uretimi/) — var olan uzun videodan kısa klip çıkarmak.
- [3B Grafik](../3B-Grafik/) — ajanla 3B sahne.
- [Yerel Model Çalıştırma](../Yerel-Model-Calistirma/) — stable-diffusion.cpp ve diğer yerel motorlar.

## Bu kategoride dikkat edilecekler

- **Model lisansı çıktıları da kapsayabilir.** MiniMax H3 lisansı modelin çıktılarının AB, Birleşik Krallık, Güney Kore ve ABD'de gösterilmesini yasaklıyor; küresel platformlarda yayımlanacak içerik için uygun değil.
- Yerel video motorlarının paketlerinde ticari olmayan ya da GPL bileşenler bulunabilir; THIRD_PARTY_NOTICES dosyası okunmadan ürüne alınmaz.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
