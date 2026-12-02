# Repolar

Karşılaşılan açık kaynak depoların ve araçların **kategorili, repo repo** kataloğu. Her kayıt tek bir Markdown dosyasıdır ve aynı soruları cevaplar (kaynak kodu okunan araçlarda ayrıca "Kaynak koddan: nasıl çalışıyor" bölümü, dosya:satır kaynaklı): ne yapar (örnekle), ne çözer / ne için yazıldı, nasıl çalışır, nasıl kurulur ve kullanılır, ne zaman işe yarar / yaramaz, alternatifleri, lisans ve ücret, projelerle ilgisi, keşif kaynağı ve kaynaklar. Amaç, bir aracı bir kez araştırıp sonra başka işlerde de hatırlayabilmek. Bilgiler resmî README ve sitelerden okunup **[RESMÎ] / [3. TARAF] / [TAHMİN] / [ÇELİŞKİLİ]** etiketleriyle işaretlenir; sosyal medyada araç hakkında söylenenler ayrıca doğrulanır. Her dosyanın başında **yazılma ve son doğrulama tarihi** bulunur; yıldız sayısı, sürüm ve fiyatlar hızla değişir.

## Nasıl kullanılır

1. Aşağıdaki **Kategoriler** tablosundan ilgili klasöre gir; klasör README'si o kategorideki araçları tek tabloda karşılaştırır.
2. Kayıt dosyasında önce **Künye** tablosuna (lisans, ücret, yerel mi) ve "Son doğrulama" tarihine bak.
3. Kullanmadan önce bağlantısı verilen resmî sayfadan lisans ve sürümü yeniden teyit et.
4. Yeni kayıt eklerken `_sablonlar/repo-kaydi.md` şablonunu kopyala; kategori README'sine ve aşağıdaki **Tüm kayıtlar** tablosuna satır ekle.

## Lisans hatırlatması

| Lisans | Kısaca |
|---|---|
| MIT, Apache-2.0, BSD | Serbest; kapalı bir ürüne de alınabilir. Lisans metni ve (Apache'de) değişiklik notu korunur. |
| GPL-3.0 | Kodu alan program da GPL olarak dağıtılmalı; ayrı süreç olarak çağırmak ile koda gömmek farklıdır. |
| AGPL-3.0 | GPL + ağ üzerinden sunulan hizmeti de kapsar; kapalı ürüne ve SaaS'a alınmaz. |
| CC BY 4.0 | Veri / içerik için; atıfla her amaçla kullanılabilir. |
| FSL, "noncommercial", kaynak-açık lisanslar | Açık kaynak değildir; rekabet ya da ticari kullanım yasağı vardır, metni okunmadan ürüne alınmaz. |
| Lisans yok | Varsayılan olarak bütün haklar saklıdır; kod okunabilir ama kopyalanamaz. |

## Kategoriler

| Kategori | İçerik |
|---|---|
| [Video Üretimi](Video-Uretimi/) | Kodla video, yapay zekâ ajanıyla animasyon ve reklam üretimi, video modelleri: Remotion Agent Skills, raea, ReelMimic, Starpop, rea-video, MiniMax H3, VideoTurko, FreeVideo, Higgsfield, cinecode, OpenMotion, H3-Tiny, h3-ncnn-vulkan, motionmaxxing, ManimGX, OpenMontage, LumReels, Hypit, HyperFrames, Lemo-Opuscar. |
| [Klip Üretimi](Klip-Uretimi/) | Uzun videodan / yayından dikey shorts çıkaran araçlar: OpenShorts, SupoClip, Cutawan, Clips Kitty, SPclips, Void Studio, AutoClip. |
| [Altyazı](Altyazi/) | Altyazı zamanlama ve eşitleme: FFsubsync, GLM-ASR. |
| [İndirme Yöneticileri](Indirme-Yoneticileri/) | Dosya, video, torrent ve canlı akış indiricileri: Mister Download Manager, Ghost Downloader 3, N_m3u8DL-RE, Streamlink, OmniGet, Prism, GeZi (Güvercin İndirici). |
| [Ses Hizalama](Ses-Hizalama/) | Birden çok kaydı sesinden eşitleme: audalign, syncstart, audio-offset-finder. |
| [Arayüz ve Tasarım Sistemleri](Arayuz-Tasarim-Sistemleri/) | Hazır arayüz bileşen kütüphaneleri ve tek işe odaklı bileşenler: Astryx, Jantt, material-expressive-skill, /unprompted. |
| [Güvenlik](Guvenlik/) | Sızma testi, güvenlik otomasyonu, çalışan sistemi yamalama ve tersine mühendisliğe karşı sertleştirme: Pentest Agent Suite, BLA, shirudo, yesitsme, Dorks Eye, reverse-SynthID, CloakBrowser, Yapay zekâ jailbreak koleksiyonu (togg53192-cmd/jailbreaks), ARTEX. |
| [Not ve Bilgi Yönetimi](Not-ve-Bilgi-Yonetimi/) | Not uygulamaları ve notları bağlantılı bilgi tabanına çeviren araçlar: claude-obsidian, Quiet.md, wallabag. |
| [3B Grafik](3B-Grafik/) | 3B motorlar, sahne üretimi ve videodan 3B yeniden kurma: Crucible, Estella, ABot-Recon, Galata Kulesi Three.js gösterisi. |
| [Harita Verisi](Harita-Verisi/) | Harita ve tarihî sınır veri setleri: Cliopatria, historical-basemaps. |
| [Yerel Model Çalıştırma](Yerel-Model-Calistirma/) | Dil, görsel ve video modellerini kendi bilgisayarında çalıştıran motorlar: stable-diffusion.cpp, freeimage-local, FreeToken, Edge0, colibri, Hob, openset-llm, Hy-MT2, kimi-k3-in-c, USB-Uncensored-LLM, Opera (MaestroAI). |
| [Yeşil Ekran ve Maskeleme](Yesil-Ekran-ve-Maskeleme/) | Chroma key, bölütleme ve matting: SAM 2, BiRefNet, rembg, RobustVideoMatting, MatAnyone, ffmpeg süzgeçleri, Murdoink, CapCut. |
| [Sosyal Medya Paylaşımı](Paylasim/) | Çok platforma zamanlı paylaşım: Postiz, AutoSocial Studio. |
| [Ajan Araçları](Ajan-Araclari/) | Kodlama ajanlarına yeni yetenek kazandıran araçlar: phone-harness, klad, unslop-anything, PI-Desktop, Pi Bot, go-bot, Pi Agent Computer Use, Coucou, API Anything, Hyperresearch, improve, Human Review, Claude SEO, mobile-agent-testers, Opik, yade-mcp, last30days, Switch, Nod, AgentTrail, It, AvenoxBeyin, PPT Master, SkillOpt. |
| [Bulut Altyapı](Bulut-Altyapi/) | Saatlik GPU kiralama, kalıcı disk ve kendi sunucunda S3 uyumlu nesne deposu: RunPod, Garage, Kiri. |
| [Ağ Araçları](Ag-Araclari/) | P2P dosya aktarımı, DPI engeli atlatma ve uzak masaüstü: AlterSend, zapret, CrossDesk, Wiretap, FlClash, Perfect-Rules. |
| [Finans](Finans/) | Piyasa takip panelleri: OpenTerminal. |
| [Sağlık ve Spor](Saglik-ve-Spor/) | Antrenman takibi: openGym. |
| [Masaüstü Araçları](Masaustu-Araclari/) | Küçük masaüstü yardımcıları (telefon depolama analizi, ekran kaydı, masaüstü süsü): SocketSweep, Motion Capture, KuroCat, Pake, Clipy, rustyfiles, Clavis Shell. |
| [Uygulama Çatıları](Uygulama-Catilari/) | Tek koddan çok platforma uygulama çatıları: Exact. |
| [Video Düzenleme](Video-Duzenleme/) | Zaman çizelgeli editörler, sabitleme, sahne tespiti ve sıkıştırma: FreeCut, Gyroflow, Editroom, Concat, PySceneDetect, CompressO, Drift, sessizkes, avenox-video-kurgu-notlari, Video2X, NTSCRT. |
| [Mesajlaşma](Mesajlasma/) | Kendi sunucunda WhatsApp ve SMS ağ geçitleri (resmî olmayanlar hesap kapatma riski taşır): OpenWA, WA-AKG, httpSMS, Evolution API. |
| [Oyun Geliştirme](Oyun-Gelistirme/) | Ajanla oyun üretme şablonları ve tarayıcı oyunu koleksiyonları: OpenGame, goofyfish, Cold Smoke, UYARI: DOOM Engine Windows (güvenilmez), GameAnything. |
| [Görsel İşleme](Gorsel-Isleme/) | Bitmap görseli vektöre çevirme gibi görsel dönüştürme araçları: Unlimited SVG Works. |

## Tüm kayıtlar

| Kayıt | Kategori | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [Remotion Agent Skills](Video-Uretimi/remotion-skills.md) | Video Üretimi | Remotion lisansı | Ücretsiz (büyük şirkete lisans) | 24.11.2026 |
| [raea](Video-Uretimi/raea.md) | Video Üretimi | FSL-1.1-ALv2 | Ücretsiz + ücretli Pro/Team | 24.11.2026 |
| [ReelMimic](Video-Uretimi/reelmimic.md) | Video Üretimi | MIT + Apache-2.0 klasörler | Ücretsiz | 24.11.2026 |
| [Starpop](Video-Uretimi/starpop.md) | Video Üretimi | Kapalı servis | 50 $/ay'dan | 24.11.2026 |
| [OpenShorts](Klip-Uretimi/openshorts.md) | Klip Üretimi | MIT (bulut klasörü ticari) | Ücretsiz / bulut 12 $/ay'dan | 24.11.2026 |
| [SupoClip](Klip-Uretimi/supoclip.md) | Klip Üretimi | Ticari olmayan kaynak lisansı | Ücretsiz (bireysel) / bulut ücretli | 24.11.2026 |
| [Cutawan](Klip-Uretimi/cutawan.md) | Klip Üretimi | MIT | Ücretsiz + API kullanımı | 24.11.2026 |
| [Clips Kitty](Klip-Uretimi/clips-kitty.md) | Klip Üretimi | AGPL-3.0 | Ücretsiz | 24.11.2026 |
| [FFsubsync](Altyazi/ffsubsync.md) | Altyazı | MIT | Ücretsiz | 24.11.2026 |
| [Mister Download Manager](Indirme-Yoneticileri/mister-download-manager.md) | İndirme Yöneticileri | GPL-3.0+ | Ücretsiz | 24.11.2026 |
| [Ghost Downloader 3](Indirme-Yoneticileri/ghost-downloader-3.md) | İndirme Yöneticileri | GPL-3.0 | Ücretsiz | 24.11.2026 |
| [N_m3u8DL-RE](Indirme-Yoneticileri/n-m3u8dl-re.md) | İndirme Yöneticileri | MIT | Ücretsiz | 24.11.2026 |
| [Streamlink](Indirme-Yoneticileri/streamlink.md) | İndirme Yöneticileri | BSD-2-Clause | Ücretsiz | 24.11.2026 |
| [audalign](Ses-Hizalama/audalign.md) | Ses Hizalama | MIT | Ücretsiz | 24.11.2026 |
| [syncstart](Ses-Hizalama/syncstart.md) | Ses Hizalama | MIT | Ücretsiz | 24.11.2026 |
| [audio-offset-finder](Ses-Hizalama/audio-offset-finder.md) | Ses Hizalama | Apache-2.0 | Ücretsiz | 24.11.2026 |
| [Astryx](Arayuz-Tasarim-Sistemleri/astryx.md) | Arayüz ve Tasarım Sistemleri | MIT | Ücretsiz | 24.11.2026 |
| [Pentest Agent Suite](Guvenlik/pentest-agent-suite.md) | Güvenlik | Görünmüyor | Ücretsiz + model kullanımı | 24.11.2026 |
| [claude-obsidian](Not-ve-Bilgi-Yonetimi/claude-obsidian.md) | Not ve Bilgi Yönetimi | MIT | Ücretsiz + model kullanımı | 24.11.2026 |
| [Crucible](3B-Grafik/crucible.md) | 3B Grafik | MIT | Ücretsiz | 24.11.2026 |
| [Cliopatria](Harita-Verisi/cliopatria.md) | Harita Verisi | CC BY 4.0 | Ücretsiz | 24.11.2026 |
| [historical-basemaps](Harita-Verisi/historical-basemaps.md) | Harita Verisi | GPL-3.0 | Ücretsiz | 24.11.2026 |
| [rea-video](Video-Uretimi/rea-video.md) | Video Üretimi | Apache-2.0 | Ücretsiz | 25.11.2026 |
| [MiniMax H3](Video-Uretimi/minimax-h3.md) | Video Üretimi | Bölge kısıtlı topluluk lisansı | Ücretsiz (API ücretli) | 25.11.2026 |
| [VideoTurko](Video-Uretimi/videoturko.md) | Video Üretimi | MIT (model kısıtlı) | Ücretsiz | 25.11.2026 |
| [FreeVideo](Video-Uretimi/freevideo.md) | Video Üretimi | Apache-2.0 + GPL/ticari-dışı bileşenler | Ücretsiz | 25.11.2026 |
| [Higgsfield](Video-Uretimi/higgsfield.md) | Video Üretimi | Kapalı servis | 19 $/ay'dan | 25.11.2026 |
| [SPclips](Klip-Uretimi/spclips.md) | Klip Üretimi | Kapalı servis | 0–9,99 €/ay | 25.11.2026 |
| [Void Studio](Klip-Uretimi/void-studio.md) | Klip Üretimi | Kapalı | Ücretsiz katman / 25 $ | 25.11.2026 |
| [Estella](3B-Grafik/estella.md) | 3B Grafik | Motor Apache-2.0, editör kapalı | Ücretsiz | 25.11.2026 |
| [stable-diffusion.cpp](Yerel-Model-Calistirma/stable-diffusion-cpp.md) | Yerel Model Çalıştırma | MIT | Ücretsiz | 25.11.2026 |
| [freeimage-local](Yerel-Model-Calistirma/freeimage-local.md) | Yerel Model Çalıştırma | MIT | Ücretsiz | 25.11.2026 |
| [FreeToken](Yerel-Model-Calistirma/freetoken.md) | Yerel Model Çalıştırma | Apache-2.0 | Ücretsiz | 25.11.2026 |
| [Edge0](Yerel-Model-Calistirma/edge0.md) | Yerel Model Çalıştırma | Apache-2.0 (modeller kısıtlı) | Ücretsiz | 25.11.2026 |
| [colibri](Yerel-Model-Calistirma/colibri.md) | Yerel Model Çalıştırma | Apache-2.0 | Ücretsiz | 25.11.2026 |
| [SAM 2 / 2.1](Yesil-Ekran-ve-Maskeleme/sam2.md) | Yeşil Ekran ve Maskeleme | Apache-2.0 | Ücretsiz | 25.11.2026 |
| [BiRefNet](Yesil-Ekran-ve-Maskeleme/birefnet.md) | Yeşil Ekran ve Maskeleme | MIT | Ücretsiz | 25.11.2026 |
| [rembg](Yesil-Ekran-ve-Maskeleme/rembg.md) | Yeşil Ekran ve Maskeleme | MIT (varsayılan model ticari değil) | Ücretsiz | 25.11.2026 |
| [RobustVideoMatting](Yesil-Ekran-ve-Maskeleme/robustvideomatting.md) | Yeşil Ekran ve Maskeleme | GPL-3.0 | Ücretsiz | 25.11.2026 |
| [MatAnyone / MatAnyone 2](Yesil-Ekran-ve-Maskeleme/matanyone.md) | Yeşil Ekran ve Maskeleme | S-Lab (ticari değil) | Ücretsiz | 25.11.2026 |
| [ffmpeg anahtarlama süzgeçleri](Yesil-Ekran-ve-Maskeleme/ffmpeg-anahtarlama.md) | Yeşil Ekran ve Maskeleme | LGPL (perspective GPL) | Ücretsiz | 25.11.2026 |
| [Murdoink yeşil ekran dizini](Yesil-Ekran-ve-Maskeleme/murdoink-green.md) | Yeşil Ekran ve Maskeleme | Lisans yok | Ücretsiz / sipariş | 25.11.2026 |
| [CapCut chroma key](Yesil-Ekran-ve-Maskeleme/capcut-chroma-key.md) | Yeşil Ekran ve Maskeleme | Tescilli | Uygulama içi | 25.11.2026 |
| [Postiz](Paylasim/postiz.md) | Sosyal Medya Paylaşımı | AGPL-3.0 | Ücretsiz / bulut ücretli | 25.11.2026 |
| [phone-harness](Ajan-Araclari/phone-harness.md) | Ajan Araçları | MIT | Ücretsiz + ücretli bulut | 25.11.2026 |
| [RunPod](Bulut-Altyapi/runpod.md) | Bulut Altyapı | Ticari hizmet; SDK MIT | Saatlik | 25.11.2026 |
| [AlterSend](Ag-Araclari/altersend.md) | Ağ Araçları | Apache-2.0 | Ücretsiz | 25.11.2026 |
| [zapret](Ag-Araclari/zapret.md) | Ağ Araçları | MIT | Ücretsiz | 25.11.2026 |
| [OpenTerminal](Finans/openterminal.md) | Finans | MIT | Ücretsiz | 25.11.2026 |
| [openGym](Saglik-ve-Spor/opengym.md) | Sağlık ve Spor | AGPL-3.0 | Ücretsiz | 25.11.2026 |
| [SocketSweep](Masaustu-Araclari/socketsweep.md) | Masaüstü Araçları | GPL-3.0 | Ücretsiz | 27.11.2026 |
| [OmniGet](Indirme-Yoneticileri/omniget.md) | İndirme Yöneticileri | GPL-3.0 | Ücretsiz | 27.11.2026 |
| [Prism](Indirme-Yoneticileri/prism.md) | İndirme Yöneticileri | MIT | Ücretsiz | 27.11.2026 |
| [Quiet.md](Not-ve-Bilgi-Yonetimi/quiet-md.md) | Not ve Bilgi Yönetimi | MIT (ikonlar ve ad hariç) | Ücretsiz | 27.11.2026 |
| [BLA](Guvenlik/bla.md) | Güvenlik | MIT | Ücretsiz | 27.11.2026 |
| [CrossDesk](Ag-Araclari/crossdesk.md) | Ağ Araçları | GPL-3.0-only | Ücretsiz | 27.11.2026 |
| [Exact](Uygulama-Catilari/exact.md) | Uygulama Çatıları | MIT | Ücretsiz | 27.11.2026 |
| [shirudo](Guvenlik/shirudo.md) | Güvenlik | BSD-2-Clause | Ücretsiz | 27.11.2026 |
| [Motion Capture](Masaustu-Araclari/motion-capture.md) | Masaüstü Araçları | MIT | Ücretsiz | 27.11.2026 |
| [klad](Ajan-Araclari/klad.md) | Ajan Araçları | PolyForm Internal Use (açık kaynak değil) | Kişisel kullanım ücretsiz / büyük şirkete ücretli | 27.11.2026 |
| [unslop-anything](Ajan-Araclari/unslop-anything.md) | Ajan Araçları | MIT | Ücretsiz | 27.11.2026 |
| [Garage](Bulut-Altyapi/garage.md) | Bulut Altyapı | AGPL-3.0 | Ücretsiz | 27.11.2026 |
| [KuroCat](Masaustu-Araclari/kurocat.md) | Masaüstü Araçları | MIT | Ücretsiz | 27.11.2026 |
| [FreeCut](Video-Duzenleme/freecut.md) | Video Düzenleme | MIT | Ücretsiz | 29.11.2026 |
| [Gyroflow](Video-Duzenleme/gyroflow.md) | Video Düzenleme | GPL-3.0 (ek izinlerle) | Ücretsiz | 29.11.2026 |
| [Editroom](Video-Duzenleme/editroom.md) | Video Düzenleme | MIT (FFmpeg LGPL ayrı) | Ücretsiz; Claude/ChatGPT kendi planından | 29.11.2026 |
| [Concat](Video-Duzenleme/concat.md) | Video Düzenleme | AGPL-3.0-or-later (ticari lisans ayrı) | Ücretsiz | 29.11.2026 |
| [PySceneDetect](Video-Duzenleme/pyscenedetect.md) | Video Düzenleme | BSD-3-Clause | Ücretsiz | 29.11.2026 |
| [CompressO](Video-Duzenleme/compresso.md) | Video Düzenleme | AGPL-3.0 | Ücretsiz | 29.11.2026 |
| [cinecode](Video-Uretimi/cinecode.md) | Video Üretimi | MIT (giren malzeme kendi lisansında) | Ücretsiz (ajan kullanımı kendi hesabından) | 29.11.2026 |
| [OpenMotion](Video-Uretimi/openmotion.md) | Video Üretimi | Apache-2.0 (şablon ve medya ayrı lisanslı) | Ücretsiz (ajan ve model kendi hesabından) | 29.11.2026 |
| [H3-Tiny](Video-Uretimi/minimax-h3-tiny.md) | Video Üretimi | Kod Apache-2.0; ağırlıklar bölge kısıtlı | Ücretsiz | 29.11.2026 |
| [ABot-Recon](3B-Grafik/abot-recon.md) | 3B Grafik | Kod Apache-2.0; ağırlıklar CC BY-NC 4.0 | Ücretsiz (ağırlıklar ticari kullanılamaz) | 29.11.2026 |
| [OpenGame](Oyun-Gelistirme/opengame.md) | Oyun Geliştirme | Apache-2.0 (gömülü parçalar ayrı lisanslı) | Ücretsiz (ajan ve model kendi hesabından) | 29.11.2026 |
| [goofyfish](Oyun-Gelistirme/goofyfish.md) | Oyun Geliştirme | MIT | Ücretsiz (oyun üretimi Claude Code ile) | 29.11.2026 |
| [PI-Desktop](Ajan-Araclari/pi-desktop.md) | Ajan Araçları | LGPL-3.0 | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [Pi Bot](Ajan-Araclari/pibot.md) | Ajan Araçları | Apache-2.0 | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [go-bot](Ajan-Araclari/go-bot.md) | Ajan Araçları | MIT | Ücretsiz (API'ler kendi hesabından) | 29.11.2026 |
| [Pi Agent Computer Use](Ajan-Araclari/pi-agent-computer-use.md) | Ajan Araçları | MIT (isteğe bağlı perception: AGPL-3.0) | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [Coucou](Ajan-Araclari/coucou.md) | Ajan Araçları | Kod MIT; ad, karakter ve sesler saklı | Ücretsiz (sohbet için kendi anahtarın) | 29.11.2026 |
| [API Anything](Ajan-Araclari/api-anything.md) | Ajan Araçları | MIT | Ücretsiz | 29.11.2026 |
| [Hyperresearch](Ajan-Araclari/hyperresearch.md) | Ajan Araçları | MIT | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [improve](Ajan-Araclari/improve.md) | Ajan Araçları | MIT | Ücretsiz (model kullanımı kendi hesabından) | 29.11.2026 |
| [Human Review](Ajan-Araclari/human-review.md) | Ajan Araçları | MIT | Ücretsiz | 29.11.2026 |
| [Claude SEO](Ajan-Araclari/claude-seo.md) | Ajan Araçları | MIT (FLOW istemleri CC BY 4.0) | Ücretsiz (Claude Code planı gerekir) | 29.11.2026 |
| [mobile-agent-testers](Ajan-Araclari/mobile-agent-testers.md) | Ajan Araçları | MIT | Araç ücretsiz; model kullanımı ücretli | 29.11.2026 |
| [Opik](Ajan-Araclari/opik.md) | Ajan Araçları | Apache-2.0 | Kendi sunucunda ücretsiz; bulut planları var | 29.11.2026 |
| [yade-mcp](Ajan-Araclari/yade-mcp.md) | Ajan Araçları | MIT | Ücretsiz | 29.11.2026 |
| [Jantt](Arayuz-Tasarim-Sistemleri/jantt.md) | Arayüz ve Tasarım Sistemleri | MIT | Ücretsiz (yapay zekâ: kendi anahtarınla) | 29.11.2026 |
| [wallabag](Not-ve-Bilgi-Yonetimi/wallabag.md) | Not ve Bilgi Yönetimi | MIT | Kendi sunucunda ücretsiz | 29.11.2026 |
| [Pake](Masaustu-Araclari/pake.md) | Masaüstü Araçları | GPL-3.0 + çıktı istisnası | CLI ücretsiz; masaüstü uygulaması ücretli | 29.11.2026 |
| [Kiri](Bulut-Altyapi/kiri.md) | Bulut Altyapı | Apache-2.0 (ad ve logo hariç) | Ücretsiz | 29.11.2026 |
| [Hob](Yerel-Model-Calistirma/hob.md) | Yerel Model Çalıştırma | MIT (modeller ayrı) | Ücretsiz | 29.11.2026 |
| [openset-llm](Yerel-Model-Calistirma/openset-llm.md) | Yerel Model Çalıştırma | MIT (ağırlıklar Apache-2.0) | Ücretsiz | 30.11.2026 |
| [Hy-MT2](Yerel-Model-Calistirma/hy-mt2.md) | Yerel Model Çalıştırma | Apache-2.0 (kod ve ağırlıklar) | Ücretsiz | 29.11.2026 |
| [kimi-k3-in-c](Yerel-Model-Calistirma/kimi-k3-in-c.md) | Yerel Model Çalıştırma | Apache-2.0 (model: Kimi K3 License) | Ücretsiz | 29.11.2026 |
| [OpenWA](Mesajlasma/openwa.md) | Mesajlaşma | MIT | Ücretsiz (sunucu maliyeti sende) | 29.11.2026 |
| [WA-AKG](Mesajlasma/wa-akg.md) | Mesajlaşma | MIT | Ücretsiz (sunucu maliyeti sende) | 29.11.2026 |
| [httpSMS](Mesajlasma/httpsms.md) | Mesajlaşma | AGPL-3.0 | Kod ücretsiz; SMS ücreti kendi hattından | 29.11.2026 |
| [yesitsme](Guvenlik/yesitsme.md) | Güvenlik | Görünmüyor (LICENSE dosyası yok) | Ücretsiz | 29.11.2026 |
| [Dorks Eye](Guvenlik/dorks-eye.md) | Güvenlik | AGPL-3.0 | Ücretsiz | 29.11.2026 |
| [reverse-SynthID](Guvenlik/reverse-synthid.md) | Güvenlik | Özel araştırma lisansı (ticari olmayan) | Ücretsiz (ticari kullanım ayrı lisans) | 29.11.2026 |
| [h3-ncnn-vulkan](Video-Uretimi/h3-ncnn-vulkan.md) | Video Üretimi | Kod Apache-2.0; ağırlıklar bölge kısıtlı | Ücretsiz | 30.11.2026 |
| [USB-Uncensored-LLM](Yerel-Model-Calistirma/usb-uncensored-llm.md) | Yerel Model Çalıştırma | Lisans dosyası yok (modeller kendi lisansında) | Ücretsiz | 30.11.2026 |
| [Drift](Video-Duzenleme/drift.md) | Video Düzenleme | GPL-3.0 | Ücretsiz | 01.12.2026 |
| [motionmaxxing](Video-Uretimi/motionmaxxing.md) | Video Üretimi | Apache-2.0 (GSAP özel lisanslı) | Ücretsiz; ElevenLabs isteğe bağlı | 01.12.2026 |
| [ManimGX](Video-Uretimi/manimgx.md) | Video Üretimi | MIT (x264'lü wheel GPL-3.0+) | README'de fiyat yok; çelişkili bilgi | 01.12.2026 |
| [AutoClip](Klip-Uretimi/autoclip.md) | Klip Üretimi | MIT | Ücretsiz; bulut model API'si kendi hesabından | 01.12.2026 |
| [last30days](Ajan-Araclari/last30days.md) | Ajan Araçları | MIT | Ücretsiz; bazı kaynaklar ücretli API anahtarı | 01.12.2026 |
| [Switch](Ajan-Araclari/switch.md) | Ajan Araçları | Apache-2.0 + Commons Clause (OSI değil) | Kendi sunucunda ücretsiz; satış yasak | 01.12.2026 |
| [Nod](Ajan-Araclari/nod.md) | Ajan Araçları | Apache-2.0 | Ücretsiz; ChatGPT Plus/Pro ya da API anahtarı | 01.12.2026 |
| [AgentTrail](Ajan-Araclari/agenttrail.md) | Ajan Araçları | MIT | Ücretsiz | 01.12.2026 |
| [It](Ajan-Araclari/it-ajan-ekranlari.md) | Ajan Araçları | Source-available (OSI değil) | Ücretsiz | 01.12.2026 |
| [material-expressive-skill](Arayuz-Tasarim-Sistemleri/material-expressive-skill.md) | Arayüz ve Tasarım Sistemleri | MIT | Ücretsiz (model kullanımı kendi hesabından) | 01.12.2026 |
| [Clipy](Masaustu-Araclari/clipy.md) | Masaüstü Araçları | Apache-2.0 (AREC tanımı CC0) | Yerel araçlar ücretsiz; barındırılan sürüm de | 01.12.2026 |
| [rustyfiles](Masaustu-Araclari/rustyfiles.md) | Masaüstü Araçları | MIT | Ücretsiz | 01.12.2026 |
| [Wiretap](Ag-Araclari/wiretap.md) | Ağ Araçları | AGPL-3.0 | Ücretsiz | 01.12.2026 |
| [FlClash](Ag-Araclari/flclash.md) | Ağ Araçları | GPL-3.0 | Ücretsiz (proxy aboneliği ayrı) | 01.12.2026 |
| [Perfect-Rules](Ag-Araclari/perfect-rules.md) | Ağ Araçları | Yok (belirtilmemiş) | Ücretsiz (README'de ücretli proxy reklamı) | 01.12.2026 |
| [CloakBrowser](Guvenlik/cloakbrowser.md) | Güvenlik | Sarmalayıcı MIT; Chromium ikilisi kısıtlı | Ücretsiz anahtar tek oturum; fazlası ücretli | 01.12.2026 |
| [Yapay zekâ jailbreak koleksiyonu (togg53192-cmd/jailbreaks)](Guvenlik/jailbreak-koleksiyonu.md) | Güvenlik | Yok (tanımlanmamış) | Ücretsiz | 01.12.2026 |
| [GeZi (Güvercin İndirici)](Indirme-Yoneticileri/gezi-downloader.md) | İndirme Yöneticileri | AGPL-3.0 | Ücretsiz | 01.12.2026 |
| [Opera (MaestroAI)](Yerel-Model-Calistirma/opera-maestroai.md) | Yerel Model Çalıştırma | AGPL-3.0 | Ücretsiz | 01.12.2026 |
| [AutoSocial Studio](Paylasim/autosocial-studio.md) | Paylaşım | MIT | Ücretsiz | 01.12.2026 |
| [sessizkes](Video-Duzenleme/sessizkes.md) | Video Düzenleme | MIT | Ücretsiz | 02.12.2026 |
| [avenox-video-kurgu-notlari](Video-Duzenleme/avenox-video-kurgu-notlari.md) | Video Düzenleme | MIT | Ücretsiz; tarif ettiği bazı araçlar ücretli | 02.12.2026 |
| [AvenoxBeyin](Ajan-Araclari/avenoxbeyin.md) | Ajan Araçları | MIT | Ücretsiz; bağlam token maliyeti artırır | 02.12.2026 |
| [Video2X](Video-Duzenleme/video2x.md) | Video Düzenleme | AGPL-3.0 (motorlar MIT, FFmpeg LGPL) | Ücretsiz | 02.12.2026 |
| [NTSCRT](Video-Duzenleme/ntscrt.md) | Video Düzenleme | MIT (gömülü shader'lar kısmen GPL) | Ücretsiz | 02.12.2026 |
| [OpenMontage](Video-Uretimi/openmontage.md) | Video Üretimi | AGPL-3.0 | Ücretsiz (modeller kendi hesabından) | 02.12.2026 |
| [LumReels](Video-Uretimi/lumreels.md) | Video Üretimi | MIT | Ücretsiz (Claude kullanımı kendi hesabından) | 02.12.2026 |
| [Hypit](Video-Uretimi/hypit.md) | Video Üretimi | Değiştirilmiş Apache-2.0 (SaaS kısıtlı) | Ücretsiz (modeller kendi hesabından) | 02.12.2026 |
| [HyperFrames](Video-Uretimi/hyperframes.md) | Video Üretimi | Apache-2.0 | Ücretsiz (Studio Pro 25 $/ay isteğe bağlı) | 02.12.2026 |
| [Lemo-Opuscar](Video-Uretimi/lemo.md) | Video Üretimi | Kod MIT; stil belgeleri CC BY-NC 4.0 | Ücretsiz (ajan kullanımı kendi hesabından) | 02.12.2026 |
| [Galata Kulesi Three.js gösterisi](3B-Grafik/sonnet-next-galata-tower.md) | 3B Grafik | Lisans yok (yeniden kullanım izni yok) | Ücretsiz izlenir | 02.12.2026 |
| [Cold Smoke](Oyun-Gelistirme/cold-smoke.md) | Oyun Geliştirme | MIT (yazı tipleri SIL OFL) | Ücretsiz | 02.12.2026 |
| [UYARI: DOOM Engine Windows (güvenilmez)](Oyun-Gelistirme/doom-engine-windows.md) | Oyun Geliştirme | Doğrulanamadı (depo 404) | Doğrulanamadı | 02.12.2026 |
| [GameAnything](Oyun-Gelistirme/gameanything.md) | Oyun Geliştirme | Apache-2.0 | Ücretsiz; ajan ve API kullanımı ücretli | 02.12.2026 |
| [PPT Master](Ajan-Araclari/ppt-master.md) | Ajan Araçları | MIT (isteğe bağlı PyMuPDF: AGPL-3.0) | Ücretsiz (model API'si kendi hesabından) | 02.12.2026 |
| [SkillOpt](Ajan-Araclari/skillopt.md) | Ajan Araçları | MIT | Ücretsiz (model çağrıları kendi hesabından) | 02.12.2026 |
| [/unprompted](Arayuz-Tasarim-Sistemleri/unprompted.md) | Arayüz ve Tasarım Sistemleri | MIT | Ücretsiz | 02.12.2026 |
| [Clavis Shell](Masaustu-Araclari/clavis.md) | Masaüstü Araçları | GPL-3.0 | Ücretsiz | 02.12.2026 |
| [ARTEX](Guvenlik/artex.md) | Güvenlik | AGPL-3.0 (+ yalnız izinli kullanım koşulu) | Ücretsiz (model API'si kendi hesabından) | 02.12.2026 |
| [Evolution API](Mesajlasma/evolution-api.md) | Mesajlaşma | Apache-2.0 + ek koşullar (bildirim, logo) | Ücretsiz (sunucu ve Cloud API ücreti sende) | 02.12.2026 |
| [GLM-ASR](Altyazi/glm-asr.md) | Altyazı | Kod Apache-2.0 · ağırlık MIT | Ücretsiz | 02.12.2026 |
| [Unlimited SVG Works](Gorsel-Isleme/unlimited-svg.md) | Görsel İşleme | MIT (kod ve model ağırlıkları) | Ücretsiz | 02.12.2026 |

## İlgili bölümler

- [Yapay Zekâ](../Programlama/Yapay-Zeka/) — kodla video, yerel TTS, görüntü netleştirme gibi konuların uzun araştırmaları.
- [API](../API/) — platform API'leri (araçların bağlandığı servisler için).

---

⌂ [Ana sayfa](../README.md)
