# MiniMax H3'ü düşük bellekle yerelde çalıştırma — iddia doğrulaması

> Araştırma tarihi: 30 Kasım 2026 · Yöntem: yalnız web okuma (X gönderileri bir ayna API'si üzerinden, GitHub README / sorunlar / sürümler, Hugging Face model kartları ve lisans dosyaları, haber ve topluluk yazıları). Hiçbir dosya ya da model indirilmedi, hiçbir şey çalıştırılmadı.
> Güven etiketleri: **[RESMÎ]** üreticinin ya da projenin kendi belgesi · **[3. TARAF]** haber, topluluk yazısı, kullanıcı raporu · **[TAHMİN]** bu araştırmadaki hesap ya da çıkarım · **[ÇELİŞKİLİ]** kaynaklar birbirini tutmuyor.
> Lisans özetleri hukuki görüş değildir.

İlgili kayıtlar: [MiniMax H3 (Repolar)](../../../Repolar/Video-Uretimi/minimax-h3.md) — lisans maddeleri tek tek · [h3-ncnn-vulkan (Repolar)](../../../Repolar/Video-Uretimi/h3-ncnn-vulkan.md) · [VideoTurko](../../../Repolar/Video-Uretimi/videoturko.md) · [FreeVideo](../../../Repolar/Video-Uretimi/freevideo.md) · [H3-Tiny](../../../Repolar/Video-Uretimi/minimax-h3-tiny.md)

---

## 1. Kısa sonuç

İddia (Türkçe, paylaşıldığı biçimiyle): *"Yalnızca 4GB RAM + 6GB VRAM ile MiniMax H3'ün nicelenmemiş sürümünü yerel olarak çalıştırıp hem video hem de stereo ses oluşturabilirsiniz!"*

**Hüküm: KISMEN DOĞRU (abartılı).**

| Parça | Hüküm | Dayanak |
|---|---|---|
| MiniMax H3 var ve açık ağırlıklı | ✅ DOĞRU | HF `MiniMaxAI/MiniMax-H3`, 33B Transformer, 28.07.2026'da açılmış [RESMÎ] |
| Video ile birlikte stereo ses üretir | ✅ DOĞRU | 32 kHz stereo, video ve ses gizil (latent) uzayı birlikte tahmin ediliyor [RESMÎ] |
| "Nicelenmemiş" | ✅ DOĞRU | h3-ncnn-vulkan'da metin kodlayıcı ve DiT BF16, görsel kodlayıcı ve VAE'ler FP32 [RESMÎ] |
| "6 GB VRAM yeter" | ⚠ KISMEN | README'nin bellek **planı** 832×480 / 124 kare için ≈4,9 GiB VRAM diyor; bu, ağırlıkları RAM'den ve diskten **akıtarak** (weight streaming) elde ediliyor. 6 GB kartta başarılı bağımsız rapor bulunamadı; Windows'ta 8 GB kartla 5 deneme metin kodlayıcı yüklenirken çöktü (sorun #11, açık) [RESMÎ + 3. TARAF] |
| "4 GB RAM yeter" | ❌ YANILTICI | README'deki ≈1,6 GiB bir **planlama bütçesi**; eşlenen (mmap) ağırlık sayfaları süreç belleğini bunun üstüne çıkarır. Sorun #11'de 4 GiB bütçeyle süreç ≈20 GB çalışma kümesine çıktı [RESMÎ + 3. TARAF] |
| Gönderide söylenmeyenler | ❌ EKSİK | T2VA ağırlıkları ≈128 GB, bütün klasör ≈206 GB; akıtma için ayrıca on GiB'larca geçici alan (metin kodlayıcı için ≈38,7 GB). Hız: RTX 3060'ta 832×480 / 124 karede adım başına ≈139 sn → 49 adımda yalnız DiT ≈1 sa 53 dk (README tablosundan hesap) [RESMÎ + TAHMİN] |
| Kimin işi | ℹ | MiniMax'ın değil; ncnn'in yazarı **nihui**'nin bağımsız portu `nihui/h3-ncnn-vulkan` (Apache-2.0 kod, ilk sürüm 27.11.2026) [RESMÎ] |

**Lisans:** Ağırlıklar **MiniMax H3 Community License** (2 Ağustos 2026). "Ticari olmayan" bir lisans değil: ticari kullanıma izin veriyor (yıllık gelir 20 M$ üstü önceden yazılı izin, ticari üründe arayüzde "MiniMax H3" yazma şartı). Ama **bölge kısıtlı**: AB, Birleşik Krallık, Güney Kore ve ABD'de model, türevleri **ve çıktıları** kullanılamaz, dağıtılamaz, **gösterilemez** (V.4). Kamuya açık içerikte makine üretimi olduğunu açıkça belirtme zorunlu (Ek A md. 12). [RESMÎ — LICENSE]

**Hepsi bir arada araç olur mu?** Kısmen. Tek model **sesli video**, **metinden video** ve **iki görsel arası geçiş (ilk/son kare)** yapıyor. **Görsel üretmiyor** (kardeş model MiniMax-H3-Image ayrı, 33B, kendi lisansı, h3-ncnn-vulkan desteklemiyor), **yalnız ses / müzik / TTS çıkışı yok**, klip 4–15 sn, **Türkçe diyalog resmî 11 dil arasında değil**.

---

## 2. X gönderileri ne diyor

X doğrudan okumayı engelledi (HTTP 402); metinler `api.fxtwitter.com` aynası üzerinden okundu (30.11.2026).

### 2.1 @oliviscusAI — 29.11.2026 (status 2126923903138226401)

**Konu MiniMax H3 değil.** Ant Group'un robotik ekibi Robbyant'ın **LingBot-Map** modelini anlatıyor: tek kameralı videodan canlı 3B harita (akışlı 3B yeniden yapılandırma), LiDAR yok; tek GPU'da ≈20 FPS, 10.000+ kare izleme, iç mekân / sürüş / drone videosu; klasik SLAM'ı ölçütlerde geçtiği; kod ve ağırlıklar Apache-2.0. 7,9 sn'lik video ekli.

Hızlı doğrulama: resmî depo `github.com/Robbyant/lingbot-map`, arXiv 2604.14141, HF `robbyant/lingbot-map`; README Apache-2.0 diyor; 518×378'de ≈20 FPS, 10.000+ kare; ETH3D'de F1 86,80. İlk açılış 16 Nisan 2026 — gönderi yeni bir şey değil, aylar önce açılmış bir modeli anlatıyor. [3. TARAF arama özeti; model kartı ayrıca açılmadı]

Bu araştırmanın konusuyla (video + ses üretimi) ilgisi yok.

### 2.2 @HeLi8866 — 29.11.2026 (status 2127016217055732062)

Çince gönderi. Özeti: açık kaynak geliştirici nihui, MiniMax H3'ün **ncnn Vulkan** çıkarım sürümünü yayımladı; **4 GB RAM ve 6 GB VRAM** ile **nicelenmemiş** modeli yerelde çalıştırıp **stereo sesli** video üretebilirsin. Maddeler: BF16 korunuyor (niceleme / damıtma yok); Vulkan olduğu için NVIDIA şart değil (AMD, Intel); CUDA / PyTorch / Python / FFmpeg gerekmez; metinden sesli video, ilk-son kare, çok kipli referans; LoRA ve "Pika Turbo", 2 ve 4 adımlı hızlandırma; Windows / Linux / macOS. Kurulum: GitHub Releases'tan taşınabilir paket, model dosyaları `models/h3` altına, örnek `h3-ncnn-vulkan -p "istem" -s 640,352 -f 124 -o output.webm`. **Gönderinin kendi uyarısı:** temel model ≈128 GB disk ister, **düşük VRAM hızlı üretim demek değildir**. İki ekran görüntüsü var (içeriği görülmedi).

Türkçe iddia bu gönderinin çevirisidir; gönderideki disk ve hız uyarısı çeviride düşmüş.

---

## 3. MiniMax H3 — birincil kaynaklardan

| Özellik | Değer | Kaynak |
|---|---|---|
| Açılış | HF deposu 28.07.2026; lisans tarihi 02.08.2026; haberlerde ağırlıklar 3 Ağustos | [RESMÎ] / [3. TARAF] |
| Mimari | 33B yoğun, tek akışlı "H3-Omni-Transformer"; ≈13B'si AdaLN dalları (yalnız çıkarımda önceden hesaplanıp yüklenmeyebilir); H3-VisualVAE (16× uzamsal, 4× zamansal), H3-AudioVAE | [RESMÎ — model kartı] |
| Metin kodlayıcı | Qwen3-VL-32B tabanlı H3-Encoder (BF16 ≈66,7 GB) | [RESMÎ] |
| Kipler | **FL2VA**: metinden sesli video + ilk kare / son kare / ilk ve son kare (0–2 görsel). **Ref2VA**: en çok 9 görsel, 3 video, 3 ses (toplam ≤12 dosya) | [RESMÎ] |
| Çıktı | 4–15 sn, 24 FPS, kısa kenar 768p (21:9 … 9:16); ses 32 kHz stereo. 2K yalnız açılmamış H3-Regenerate-2K ile (API) | [RESMÎ] |
| Açılmayanlar | H3-Context-IR (kaliteye kritik girdi ön işleme, yalnız API), H3-Regenerate-2K, seyrek dikkat ("sonra"), eğitim verisi, teknik rapor | [RESMÎ] + [3. TARAF — The Batch] |
| Diller | Kararlı diyalog 11 dil: Arapça, Çince, İngilizce, Fransızca, Almanca, İtalyanca, Japonca, Korece, Portekizce, Rusça, İspanyolca. **Türkçe listede yok** | [RESMÎ] |
| Resmî çalışma yolları | Diffusers (`DiffusionPipeline`, `ModularPipeline`), SGLang (örnek 4 GPU), vLLM, ComfyUI (`Comfy-Org/MiniMax-H3`, T2V ve R2V şablonları) | [RESMÎ] |
| Resmî donanım | Model kartında VRAM / hız rakamı **yok**; örnekler sunucu sınıfı çoklu GPU | [RESMÎ] |
| Kalite | Artificial Analysis'te video düzenlemede 1., metinden videoda 2., görselden videoda 3. (ya da hata payı içinde 1.); açık modeller arasında HunyuanVideo 1.5'in ≈280 Arena puanı üstünde | [3. TARAF — The Batch, the-decoder, cryptobriefing; liderlik tablosu doğrudan açılmadı] |

**Not:** Yerelde çalışan sürüm, kalite tablolarındaki API sürümüyle aynı değil: H3-Context-IR (istem/girdi ön işleme) ve 2K yeniden üretim yerelde yok. Model kartı bunun yerine "Prompting Guidance" veriyor. [RESMÎ]

### 3.1 Kardeş model: MiniMax-H3-Image

| Özellik | Değer |
|---|---|
| Ne | Metinden görsel + görsel düzenleme tek denetim noktasında; 6 adıma damıtılmış, CFG yok; düzenlemede en çok 16 referans |
| Boyut | DiT 33,1B (BF16 ≈68,65 GB) + aynı Qwen3-VL metin kodlayıcı (≈66,7 GB) + isteğe bağlı istem genişletici (NVFP4 17,9 GB) |
| Çıktı | ≈16 MP (4096×4096 … 6272×2688); en küçük üretim alanı 2048×2048 |
| Lisans | **MiniMax-H3-Image Community License** (10.11.2026): aynı bölge kısıtı ve çıktı gösterim yasağı (V.4); ama ticari eşik **yıllık 1 M$** ya da **barındırılan hizmet** (Hosted Service) → önceden yazılı izin; arayüzde "MiniMax-H3-Image" yazma şartı |
| Tüketici kartı | Model kartında VRAM rakamı yok; denenen hızlandırıcılar H200, RTX PRO 6000, MI350X |

[RESMÎ — model kartı ve LICENSE] h3-ncnn-vulkan bu modeli **desteklemiyor** (README'de görsel üretimi yok).

---

## 4. h3-ncnn-vulkan — iddianın asıl kaynağı

| Künye | |
|---|---|
| Depo | `github.com/nihui/h3-ncnn-vulkan` — açılış 19.11.2026, tek sürüm `20261127` (27.11.2026; Windows / Linux / macOS zip ≈13–20 MB, sürüm notu boş); 254 yıldız, 39 çatal, 6 açık sorun (30.11.2026) |
| Kod lisansı | Apache-2.0; ağırlıklar MiniMax H3 Community License |
| Ağırlıklar | HF `nihui-szyl/h3-ncnn` (ncnn biçimine çevrilmiş); T2VA kümesi ≈128 GB, bütün klasör ≈206 GB; `hf` CLI ile `--include` süzgeçleri |
| Çalışma | Tek yürütülebilir dosya; Vulkan GPU + sürücü; CUDA / PyTorch / Python / FFmpeg yok. Çıktı `.webm` (VP9 + Opus) ya da kayıpsız `.mkv` |
| Kipler | `-t t2va` / `fl2va` (bir ya da iki ana kare, ara ana karelerle çok parçalı uzun video) / `ref2va` (`<Picture i>`, `<Video i>`, `<Audio i>`) |
| Varsayılanlar | 124 kare / 24 FPS (VAE 17n+5'e yuvarlar; parça başına 22–345 kare), 50 zamanlayıcı noktası = 49 DiT ileri geçişi, tohum 42 |
| Hızlandırma | LoRA'lar (Orbit, Character Swap, Fight Flow, Larry Turbo, Pika Flex Turbo, pi-H3, Extreme Realism; adaptör başına lisans yazılmamış); Pika Flex Turbo 2/4/8 geçiş, pi-H3 2 ve 4 adımlı adaptörler; `--rough-mode 0–3` (K/V yeniden kullanımı; **hareket ve sesi değiştirebilir**) |
| Bellek | `--ram-budget`, `--vram-budget` (0 = otomatik), `--estimate-memory` (çalıştırmadan tepe tahmini), ağırlık akıtma + isteğe bağlı disk sayfalama (`H3_WEIGHT_TMPDIR`), karolu video VAE |

[RESMÎ — README, GitHub API]

### 4.1 README'nin bellek planı (seçme satırlar)

| Çözünürlük / kare | RAM planı | VRAM planı |
|---|---|---|
| 832×480 / 124 | ≈1664 MiB | ≈4992 MiB |
| 1280×736 / 243 | — | ≈19328 MiB |
| 1920×1088 / 124 | 3072–3200 MiB | ≈21760 MiB |

README'nin kendi uyarıları: işletim sistemi ve Vulkan sürücüsü ek pay ister; **eşlenen ağırlık sayfaları süreç RAM'ini planın üstüne çıkarabilir**; akıtma on GiB'larca boş disk ister; daha büyük bütçe = daha çok ağırlık yerinde = daha hızlı. [RESMÎ]

Bakımcının sorun #9'daki cevabı (29.11.2026): günlükteki rakamlar "otomatik bütçe altında tahmini tepe, en az ihtiyaç değil"; aşamalar sırayla çalışır, toplanmaz; **"README'deki düşük bellek rakamları kısıtlı bütçelerle ağırlık akıtmadan geliyor."** [RESMÎ — bakımcı]

### 4.2 Hız (README tablosu, yalnız DiT, adım başına saniye)

| Uygulama | RX 9060 XT | RTX 3060 |
|---|---|---|
| stable-diffusion.cpp (Vulkan) 20261127 | 83,81 | 375,59 |
| h3-ncnn-vulkan 20261127 | 59,98 | 138,93 |

Koşul: T2VA, 832×480, 124 kare (≈5 sn video), **14 GiB RAM bütçesi**. FL2VA 832×480 / 56 karede RX 9060 XT: 30,97 sn (rough 0) → 23,96 sn (rough 3). [RESMÎ]

Hesap [TAHMİN]:
- 49 ileri geçiş × 138,93 sn ≈ **6.808 sn ≈ 1 sa 53 dk** (RTX 3060, yalnız DiT; metin kodlayıcı, VAE ve dosya yazma hariç).
- pi-H3 4 adımlı adaptörle 4 × 138,93 ≈ **9,3 dk** DiT (kalite farkı ölçülmedi).
- 6 GB kart + 4 GiB RAM bütçesinde ağırlıkların çoğu her geçişte diskten okunur. BF16 DiT'in AdaLN dışı ≈20B parametresi ≈40 GB eder; sorun #9'daki kullanıcının ölçtüğü ≈400 MB/sn akıtma hızıyla bu, **geçiş başına yalnız okuma için ≈100 sn** demek. Yani 6 GB'lık yol README tablosundaki 14 GiB'lık koşuldan yavaş olur.

### 4.3 Kullanıcı raporları (GitHub sorunları, 29.11.2026)

| Sorun | Donanım | Sonuç |
|---|---|---|
| #11 (açık) | Windows 11, RTX 3060 Ti **8 GB**, 32 GB RAM, sürüm 20261127 | 384×256/56 ve 832×480/124, 50 ve 4 adım, `--ram-budget 4096 --vram-budget 6144` dahil 5 deneme: hepsi ≈3–4 dk sonra **metin kodlayıcı yüklenirken** "kullanılabilir VRAM gereken çalışma alanının altına düştü" ya da `VK_ERROR_DEVICE_LOST`. `--estimate-memory` 6139/6144 MiB "sığar" demiş, nvidia-smi ≈7980 MiB görmüş; süreç **≈20 GB** RAM'e çıkmış. Metin kodlayıcı sayfalaması ≈38,7 GB geçici alan istemiş. Bakımcı cevabı yok |
| #9 (açık) | RTX 3090 24 GB | Otomatik bütçe kartın sınırına çok yakın seçilip çöktü; bakımcı `--ram-budget 32768 --vram-budget 16384` önerdi. Başka kullanıcı: 384×256 / 56 kare, 16 GB VRAM bütçesi, RTX 3090: DiT 195 sn + VAE/çıktı 31 sn, toplam ≈509 sn (yükleme ve metin koşullama hariç); akıtma SSD bant genişliğinin ≈%5'ini (≈400 MB/sn) kullanıyor |
| #10 (açık) | Radeon RX 9070 (RDNA4) | Metin kodlayıcı başlarken AMD Vulkan sürücüsünde erişim ihlali |

**6 GB kartta uçtan uca başarılı üretim bildiren bağımsız rapor bulunamadı.** [3. TARAF]

### 4.4 Diğer düşük VRAM yolları (karşılaştırma)

| Yol | Ne | En az | Not |
|---|---|---|---|
| h3-ncnn-vulkan | BF16, ağırlık akıtma, Vulkan | Plan ≈5 GiB VRAM (832×480) | Yukarıda |
| [VideoTurko](../../../Repolar/Video-Uretimi/videoturko.md) | Yamalı stable-diffusion.cpp, Windows betikleri | 4 GB (GTX 1050 Ti, yazar ölçümü: 209 kare 57 dk) | RAM tepe ≈11 GB |
| [FreeVideo](../../../Repolar/Video-Uretimi/freevideo.md) | ComfyUI düğümü, 8 adımlı VDN-H3, int8/FP8 | 8 GB + 16 GB RAM, RTX 30+ | GPL ve ticari olmayan bileşenler |
| GGUF nicelemeler | Q3_K_M 8,9 GB (≈12 GB VRAM) … Q8_0 21,6 GB | ≈12 GB | [3. TARAF — haber] |
| [H3-Tiny](../../../Repolar/Video-Uretimi/minimax-h3-tiny.md) | 33B → 17B / 14B budama | INT8 DiT ≈17 GB | Tüketici kartı iddiası yok |
| Topluluk anekdotu | RTX 2060 6 GB, üretim başına ≈12 dk | — | [3. TARAF, doğrulanmadı; hangi niceleme / damıtma olduğu belirsiz] |

---

## 5. Lisans: kimin için ne demek

Kaynak: `MiniMaxAI/MiniMax-H3/LICENSE` (02.08.2026) ve Lisans Q&A. Maddelerin tamamı [MiniMax H3 kaydında](../../../Repolar/Video-Uretimi/minimax-h3.md).

| Madde | Özü |
|---|---|
| I.3, I.5, II | Hak yalnız "Applicable Territory"de: dünya eksi AB, Birleşik Krallık, Güney Kore, ABD |
| V.4 | Model, türevleri ve **çıktıları** bu bölgelerde kullanılamaz, çoğaltılamaz, dağıtılamaz, **gösterilemez** |
| I.9 | Lisans "her amaç ve her alan" için verilir → ticari kullanım **dahil** (koşullu) |
| IV.1 | Ticari ürün/hizmet yıllık 20 M$ üstü gelirde önceden yazılı izin |
| IV.2 | Ticari ürünün arayüzünde "MiniMax H3" belirgin yazılır |
| V.2, III | Yeniden dağıtımda lisans kopyası, değişiklik notu, NOTICE; alıcıyı aynı kısıtlara bağlama |
| V.3 | Çıktılarla H3 dışı model geliştirme yasak |
| Ek A md. 12 | Kamuya açık içerikte makine üretimi olduğu açıkça belirtilmeden yayılamaz |
| Q&A | Açık ağırlık bu dört bölgede "henüz değil"; kuruluşlar `platform.minimax.io/h3-license` formuyla başvurabilir; **API küresel** |

**Ticari mi, ticari olmayan mı?** Lisans ticari kullanımı yasaklamıyor; ama küresel platformlarda (YouTube, TikTok, Instagram) yayımlanan bir video ABD ve AB'de de **gösterilir**. V.4 bu gösterimi yetkisiz sayıyor. Pratikte:

| Durum | Sonuç |
|---|---|
| Kişisel / araştırma denemesi, hariç bölge dışında, çıktı yayımlanmıyor | Lisansa uygun |
| Ticari olmayan açık kaynak programa **kullanıcının seçip indirdiği** model olarak eklemek | Mümkün; kullanıcıya bölge ve çıktı kısıtı açıkça gösterilip onay alınmalı; çıktısı küresel platforma gidecekse kullanıcı lisansı ihlal edebilir |
| Ücretli, kapalı ürüne gömmek / ürünle dağıtmak | Ticari koşullar (IV.2 arayüz adı, V.2, V.5 şikâyet düzeneği) + müşterilerin bölgesi + müşterilerin içeriği küresel platformda yayımlaması → **uygun değil**; bu durumda çevrimiçi MiniMax API'si (ayrı, küresel şartlar) ya da bölge kısıtsız modeller düşünülür |
| AB / BK / Güney Kore / ABD'de yaşayan kullanıcı | Yerel ağırlık kullanamaz (MiniMax'tan ayrı lisans gerekir) |

### 5.1 Alternatiflerin lisansı (kısa)

| Model | Ses | Lisans | Doğrulama |
|---|---|---|---|
| Wan 2.1 / 2.2 | Yok | Apache-2.0 | Bu araştırmada yeniden açılmadı |
| LTX-2 / 2.x (Lightricks) | Var (sesli video) | LTX-2 Community License: yıllık geliri ≥10 M$ olan kuruluşa ücretli lisans; altı ücretsiz ticari; OSI onaylı değil | [3. TARAF arama özeti; sürüm başına koşullar ÇELİŞKİLİ] |
| HunyuanVideo 1.5 | Yok | Tencent Hunyuan Community License (bölge kısıtları olduğu biliniyor) | Bu araştırmada doğrulanmadı |

---

## 6. Hepsi bir arada araç olarak (ses / görsel / video / iki görsel arası geçiş)

| İhtiyaç | H3 (h3-ncnn-vulkan) | Not |
|---|---|---|
| Metinden video | ✅ T2VA | 4–15 sn, 24 FPS |
| Görselden video | ✅ FL2VA (ilk kare) | |
| **İki görsel arası geçiş** | ✅ FL2VA (ilk + son kare); ara ana karelerle çok parçalı | En güçlü kullanım; ama her geçiş ayrı bir üretim (saatler / düşük adımda dakikalar) |
| Videoya uygun ortam sesi / efekt | ✅ birlikte üretilir (32 kHz stereo) | Ayrı ses dosyası olarak alınabilir (Opus/MKV'den çıkarma) |
| Diyalog / anlatım | ⚠ 11 dil, Türkçe yok; ≤15 sn | Uzun anlatım için TTS yerine geçmez |
| Yalnız ses, müzik, TTS | ❌ | Çıktı her zaman video + ses |
| Görsel üretimi | ❌ | MiniMax-H3-Image ayrı model; h3-ncnn-vulkan desteklemiyor; tüketici kartı için ayrı bir yol gerekir |
| Referansla tutarlı karakter | ✅ Ref2VA | En çok 9 görsel / 3 video / 3 ses |

**Sonuç:** "Tek araç" olarak yalnız **video + o videoya ait ses + geçiş** işini birleştirir. Görsel, müzik ve anlatım için ayrı modeller gerekir.

---

## 7. Bir masaüstü video programına ekleme (genel tasarım)

Bu bölüm, sahne görsellerini yerel ya da çevrimiçi modelle üretip videoyu kodla (Remotion / HyperFrames vb.) kuran, yerel modelleri **arayüz → soyut taban → mühürlü sınıf** düzeninde ve bağımlılık enjeksiyonuyla (DI) tutan bir masaüstü programı varsayar. Ürün adı ve iç sınıf adları yazılmamıştır; ilke düzeyindedir.

### 7.1 Neden ncnn yolu

- Tek yürütülebilir dosya, Python / PyTorch / CUDA yok → Python ortamı (uv) gerektirmez; `stable-diffusion.cpp`'nin `sd-cli`'si ya da `Real-ESRGAN-ncnn-vulkan` gibi **süreç olarak çağrılan araç** düzenine oturur.
- Vulkan → NVIDIA dışı kartlar da çalışır ("CUDA yok" hatası verilmez).
- Her üretim tek süreç; iş bitince süreç kapanır → "modeli boşalt" adımı süreç sonlandırmadır.
- Yedek yol: stable-diffusion.cpp zaten H3'ü çalıştırıyor (aynı tabloda RTX 3060'ta ≈2,7× daha yavaş); programda sd.cpp varsa ikinci arka uç olarak eklenebilir.

### 7.2 Parçalar

| Parça | Ne yapar |
|---|---|
| Yeni yetenek bayrağı ("video klip") | Model kataloğunda görsel/ses/müzik yanında yeni yetenek; bayrak enum'una sona eklenir |
| Video klip motoru arayüzü (görsel motoru arayüzünün eşi) | `GenerateAsync(istek)` (kip: t2va / fl2va / ref2va, ilk ve son kare, istem, boyut, kare, tohum, çıktı) + `Problem(model)` (ücretli adımdan önce ucuz denetim) |
| Soyut yerel taban → mühürlü H3-ncnn sınıfı | Komut satırını kurar, `--estimate-memory` ile bellek planını alır, `--ram-budget` / `--vram-budget`'i programın bellek planlayıcısından verir, ilerlemeyi okur, iptalde süreci öldürür |
| Yerel model kaydı (GPU kilidi içinde) | Ekran kartında aynı anda tek model; önceki model boşaltılıp bellek ölçülür; karta sığmazsa önce RAM, sonra disk (sessizce başka modele geçmeden) + sarı uyarı |
| Araç bileşeni | GitHub sürüm zip'i sabitlenmiş SHA-256 ile; yalnız kullanıcı seçince iner |
| Ağırlık bileşeni | HF'den yalnız gereken küme (T2VA / FL2VA); indirmeden önce disk denetimi (≈128 GB + ≈40 GB geçici); `H3_WEIGHT_TMPDIR` programın veri klasörüne |
| Uygunluk sınıfı (model fit) | Kırmızı: disk yetmiyor ya da tahmini tepe kartı aşıyor; sarı: "çok yavaş, klip başına saatler"; donanım ölçümüne göre önerilen çözünürlük / adım |
| Lisans onayı sınıfı | Bölge kısıtını, çıktının ABD/AB/BK/Güney Kore'de **gösterilemeyeceğini** ve "makine üretimi" beyan şartını açıkça yazan tek seferlik onay; "MiniMax H3" adını arayüzde gösterir |
| Video adımı (sahne geçiş klibi) | İki sahne görselinin arasına FL2VA klibi üretir; adım DI'dan, kendi ilerleme satırlarıyla; kapalıysa adım yok sayılır (hata değil) |
| Birleştirme parçası | Klibin sesini kapat / karıştır seçeneğiyle ffmpeg filtre grafiğine yeni katman |
| Varsayılan model yok | Listede kendiliğinden seçilmez; kullanıcı seçmeden adım çalışmaz |

### 7.3 Riskler

1. **6 GB'ta çalıştığı kanıtlanmadı**; Windows 8 GB raporu açık ve cevapsız (#11). Program "deneysel" etiketiyle sunmalı.
2. **Disk:** 128–206 GB + ≈40 GB geçici; çoğu kullanıcı için engel.
3. **Süre:** tüketici kartında klip başına saatler (düşük adım adaptörleriyle dakikalar, kalite bedeli bilinmiyor) → yalnız gece kuyruğuna uygun.
4. **Lisans:** küresel platformlarda yayın, çıktı gösterim yasağıyla çatışır; kullanıcının bölgesi.
5. **Olgunluk:** depo 11 günlük, tek sürüm, tek bakımcı; ağırlıklar üçüncü kişinin çevirisi (`nihui-szyl/h3-ncnn`) — biçim değişirse araç ve ağırlık birlikte sabitlenmeli.
6. **Kalite:** yerelde H3-Context-IR ve 2K yok; rough modları hareket ve sesi değiştirir; LoRA lisansları belirsiz.
7. **Dil:** Türkçe diyalog yok; ses yalnız ortam / efekt olarak güvenilir.

### 7.4 Durum → öneri

| Durum | Öneri |
|---|---|
| Ticari olmayan modelleri onayla kabul eden açık kaynak program, güçlü kart (≥16–24 GB) ve geniş disk | Deneysel "geçiş klibi" adımı olarak eklenebilir (lisans onayı + kırmızı/sarı uygunluk) |
| Aynı program, 6–8 GB kart | Eklenebilir ama "deneysel, saatler sürer, kanıtlanmadı" uyarısıyla; varsayılan olmaz |
| Ücretli kapalı ürün | Yerel H3 eklenmez; gerekirse çevrimiçi MiniMax API (ayrı şartlar) ya da bölge kısıtsız model (Wan 2.x Apache-2.0; LTX-2 gelir eşiğiyle) |
| Görsel / müzik / anlatım | H3 yerine geçmez; mevcut görsel, müzik ve TTS modelleri kalır |

---

## 8. Kaynakça

**X gönderileri (ayna üzerinden)**
- https://x.com/oliviscusAI/status/2126923903138226401 — https://api.fxtwitter.com/oliviscusAI/status/2126923903138226401
- https://x.com/HeLi8866/status/2127016217055732062 — https://api.fxtwitter.com/HeLi8866/status/2127016217055732062

**h3-ncnn-vulkan**
- https://github.com/nihui/h3-ncnn-vulkan [RESMÎ]
- https://raw.githubusercontent.com/nihui/h3-ncnn-vulkan/master/README.md [RESMÎ]
- https://api.github.com/repos/nihui/h3-ncnn-vulkan/releases [RESMÎ]
- https://github.com/nihui/h3-ncnn-vulkan/issues/11 [3. TARAF]
- https://github.com/nihui/h3-ncnn-vulkan/issues/9 [RESMÎ bakımcı cevabı + 3. TARAF]
- https://github.com/nihui/h3-ncnn-vulkan/issues/10 [3. TARAF]
- https://huggingface.co/nihui-szyl/h3-ncnn [RESMÎ]

**MiniMax H3 ve H3-Image**
- https://huggingface.co/MiniMaxAI/MiniMax-H3 [RESMÎ]
- https://huggingface.co/MiniMaxAI/MiniMax-H3/raw/main/LICENSE [RESMÎ]
- https://huggingface.co/MiniMaxAI/MiniMax-H3/blob/main/docs/QA-about-License.md [RESMÎ]
- https://platform.minimax.io/h3-license [RESMÎ]
- https://huggingface.co/MiniMaxAI/MiniMax-H3-Image [RESMÎ]
- https://huggingface.co/MiniMaxAI/MiniMax-H3-Image/raw/main/LICENSE [RESMÎ]
- https://huggingface.co/Comfy-Org/MiniMax-H3 [RESMÎ]

**Haber ve topluluk**
- https://www.deeplearning.ai/the-batch/minimaxs-state-of-the-art-video-model-is-only-minimally-open [3. TARAF]
- https://the-decoder.com/chinas-minimax-h3-is-the-first-open-model-to-top-an-ai-video-ranking/ [3. TARAF]
- https://cryptobriefing.com/minimax-h3-outperforms-hunyuanvideo/ [3. TARAF]
- https://hermes-ai.net/news/minimax-h3-shrinks-to-8-9-gb-so-consumer-gpus-can-run-it/ [3. TARAF]
- https://www.mindstudio.ai/blog/minimax-h3-run-locally-guide [3. TARAF]
- https://dev.to/tf6cool/i-compared-minimax-h3-runs-from-6gb-to-20gb-vram-heres-what-i-learned-2jpj [3. TARAF]
- https://huggingface.co/Comfy-Org/MiniMax-H3/discussions/38 [3. TARAF]

**LingBot-Map (1. gönderi)**
- https://github.com/Robbyant/lingbot-map [RESMÎ]
- https://arxiv.org/pdf/2604.14141 [RESMÎ]
- https://huggingface.co/robbyant/lingbot-map [RESMÎ]

**Alternatif lisanslar**
- https://huggingface.co/Lightricks/LTX-2.3/blob/main/LICENSE [RESMÎ, açılmadı]
- https://ltx.io/model/license [RESMÎ, açılmadı]
