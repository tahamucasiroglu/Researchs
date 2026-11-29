# kimi-k3-in-c (FareedKhan-dev/kimi-k3-in-c)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (depo 01.08.2026; son sürüm v2.0.0, 15.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/FareedKhan-dev/kimi-k3-in-c](https://github.com/FareedKhan-dev/kimi-k3-in-c) |
| Kategori | Yerel model çalıştırma (tek model için saf C99 çıkarım motoru; uzmanları ve gövdeyi diskten akıtma) |
| Lisans | Kod Apache-2.0 (+ NOTICE). **Depoda model ağırlığı yok.** Kimi K3 ağırlıkları ayrı: Moonshot AI "Kimi K3 License" (MIT benzeri + iki ek koşul, aşağıda) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Linux x86-64 (başvuru), macOS arm64, Windows (MSYS2 MinGW-w64); AVX2 + FMA ya da NEON; 8 GB+ RAM; **≈1,7 TB boş disk** (hızlı yerel NVMe); GPU kullanılmaz |
| Popülerlik | ≈12,8k yıldız, ≈2k çatal (29.11.2026) |

## Ne yapar

Moonshot AI'ın 2,78 trilyon parametreli Kimi K3 modelini (diskte 1,56 TB) tek CPU'da, ölçülmüş 8,24 GB tepe bellekle çalıştıran C99 motoru: BLAS yok, çatı yok, GPU yok; derlenmiş motor 179.736 bayt (176 KB). Örnek (README): `--preset laptop` ile "The capital of France is" istemine 8 token üretimi 261,5 sn sürüyor (32,69 sn/token), tepe bellek 8,24 GB. Metin sohbeti (`--chat`, resmî XTML biçimi, düşünme açık / kapalı) var; araç çağrısı, görsel girdi ve HTTP sunucusu yok. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Modelin her parametresi bf16 olarak bellekte tutulsa 5,56 TB gerekir. Motor bunu "baytların nerede duracağına dair dört karar"la 8 GB'a indirir ve çıktının her bellek bütçesinde bayt bayt aynı kaldığını gösterir. README amacı açıkça yazıyor: mesele hız değil, modelin sığması ve doğru (aynı) çıktıyı vermesi. Aynı zamanda adım adım anlatılmış bir öğretici: README ≈164 KB, her bileşeni sıfırdan kuruyor. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Seyreklik:** Kimi K3 93 katmanlı bir MoE; 92 katmanın her biri token başına 896 uzmandan 16'sını seçer. Bir token için parametrelerin yalnız ≈%3,7'si (≈104 milyar) etkin.
- **Uzmanlar hiç bellekte durmaz:** 82.432 yönlendirilen uzman (her biri tam 17.547.264 bayt, toplam 1,447 TB — dosyanın %93'ü) diskten `O_DIRECT` ile okunur ve paketli 4 bit (MXFP4) biçiminden doğrudan çarpılır; küçük bir LRU önbelleği vardır.
- **Gövde (trunk) ayarlanabilir:** Her zaman etkin kısım 113,49 GB'tır (108,81 GB katman gövdesi + 4,70 GB gömme tablosu ve çıktı başlığı). `pack-trunk.sh` 93 yoğun katmanı tek 109 GB'lık dosyaya dizer; motor bütçeye göre **kaç katmanın bellekte sabit kalacağına, kaçının her adımda diskten akıtılacağına** karar verir. Gönderideki "hangi bölümlerin bellekte kalacağına karar verme" budur. Gövde nicemlenmez.
- Hazır bütçeler (gövde / uzman önbelleği GB): `ultra` 2,5 / 0,31 · `laptop` 3 / 1 (8,2 GB tepe) · `desktop` 16 / 10 (31,9 GB) · `workstation` 60 / 30 (95,5 GB) · `server` 110 / 13 (≈128 GB, 93 katmanın 90'ı sabit) · `max` 110 / 109 (≈224 GB).
- Doğrulama: ağırlıksız test paketi (`make test`) motoru, aynı tensör grafiğine sahip 13 katmanlı küçük bir modelde PyTorch başvurusuyla **tam eşitlik** üzerinden sınar; BLAS kullanılmamasının gerekçesi toplama sırasını sabitleyip bit düzeyinde aynı sonucu almak.

**Hız (yazarın ölçümleri; tek makine, 124 çekirdek, hızlı NVMe):**

| Bellek | Token başına süre | Yaklaşık tok/sn |
|---|---|---|
| 8 GB | 26,5 sn (v2.0.0 tablosu) · 32,69 sn (bellek sınırı cgroup ile zorlanmış ilk ölçüm) | ≈0,03–0,04 |
| 32 GB | 24,2 sn | ≈0,04 |
| 64 GB | 19,8 sn | ≈0,05 |
| 128 GB+ | 5,6 sn (model tümüyle bellekte) · eski demo 10,69 sn | ≈0,09–0,18 |

Yani 8 GB'ta 100 tokenlik bir yanıt ≈45–55 dakika sürer [TAHMİN — tablodan hesap]. Sürenin %41–61'i disk beklemesidir; ağ diskinde aynı çalışma 2,2 kat yavaş (31,71'e karşı 70,62 sn/token). İlk ölçüm merdiveninde 8 GB'tan 224 GB'a çıkmak (28 kat bellek) yalnız 1,70 kat hız kazandırmış. Sohbette düşünme açıkken beş kelimelik bir yanıtın 150 tokeninden 119'u düşünme bloğu çıkmış; `--no-think` en büyük hız kazancı.

**Disk:** 1,56 TB model (96 parça, 1.560.936.091.448 bayt) + 109 GB paketlenmiş gövde ≈ 1,7 TB boş alan. İndirme saatler sürer; Hugging Face belirteci ister.

**Model ağırlıklarının lisansı (Kimi K3 License, Hugging Face `moonshotai/Kimi-K3`, `license: other`):** Kullanma, değiştirme, dağıtma, satma serbest (MIT kalıbı), şu koşullarla: (1) telif ve izin notu korunur; (2) üçüncü taraflara model erişimi satan bir "Model as a Service" işi yürüten ve bağlı şirketleriyle herhangi 12 ayda toplam geliri 20 milyon ABD dolarını aşanlar, ticari kullanımdan önce Moonshot AI ile ayrı anlaşma yapmalı; (3) aylık 100 milyondan çok etkin kullanıcısı ya da aylık 20 milyon dolardan çok geliri olan ticari üründe arayüzde "Kimi K3" belirgin gösterilmeli. İç kullanım (2) ve (3)'ten muaf. Hukuki yorum değildir; kullanmadan önce lisans metni okunmalı. [RESMÎ — model deposundaki LICENSE]

## colibrì ile ilişkisi

- **Aynı fikir, ayrı depo.** İkisi de MoE uzmanlarını bellekte tutmayıp diskten okuyan saf C motoru. kimi-k3-in-c GitHub'da çatal (fork) olarak işaretli değil; README'si [colibri](colibri.md)'yi anmıyor. [RESMÎ — GitHub API, README]
- **Kapsam farkı:** colibrì çok modelli (GLM, DeepSeek, Qwen, Kimi K3 dahil), CUDA / Vulkan arka uçlu ve kurulum sihirbazlı bir araç; kimi-k3-in-c tek modele adanmış, yalnız CPU, öğretici ve bit düzeyinde doğrulama odaklı. Ayrıca gövdeyi de akıtarak tabanı 8 GB'a indiriyor; colibrì README'si Kimi K3 için 32 / 64 GB bellek ve "token başına ≈9,4 sn" yazıyor (farklı donanım, doğrudan kıyas değil). [RESMÎ — iki README]
- **Ortak kod izi:** kimi-k3-in-c'nin `third_party/tok.h` ve `json.h` dosyaları "dış projeden alınmış" olarak NOTICE'ta geçiyor ama kaynak proje adı yazmıyor; NOTICE "yorumlar İngilizceye çevrildi, başlık özgün yazıldığı model yerine genel anlatacak biçimde yeniden yazıldı" diyor. colibrì'deki `c/tok.h` aynı API'yi (`tok_load` / `tok_encode` / `tok_decode`) ve aynı başlık maddelerini İtalyanca, "Tokenizer GLM-5.2" başlığıyla taşıyor. Bu yüzden tokenizer ve JSON okuyucunun colibrì'den alındığı kuvvetle muhtemel; motorun geri kalanı (çekirdekler, gövde akıtma) README'ye göre özgün. [TAHMİN — iki dosyanın başlık karşılaştırması]

## Kurulum / kullanım

Model indirmeden derleme ve test (≈1 dakika):

```bash
git clone https://github.com/FareedKhan-dev/kimi-k3-in-c.git
cd kimi-k3-in-c

make -j            # seconds. Seven C files, a compiler and OpenMP
make test          # under a minute
```

Tam yol:

```bash
./scripts/k3-doctor.sh
export HF_TOKEN=hf_your_token_here          # read from the environment, never echoed
./scripts/download-model.sh ~/k3model       # resumable, re-run to continue
./scripts/pack-trunk.sh ~/k3model ~/k3trunk
./bin/k3 ~/k3model --trunk ~/k3trunk --preset workstation \
         --tok ~/k3model --prompt "The capital of France is" --gen 8 --incremental
```

`--trunk` verilmezse gövdenin tamamı (≈113,5 GB) belleğe yüklenir; bütçeler yalnız `--trunk` ile anlamlıdır. Sohbet geçmişi (`--history`) düz JSONL'dir ve tüm iletileri içerir. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** MoE çıkarımının, MXFP4 çekirdeklerinin, diskten akıtma ve önbellek boyutlandırmanın nasıl yazıldığını kaynak kodla öğrenmek; "ölçümü nasıl dürüst yaparsın" (cgroup ile bellek sınırı, gürültü tabanı, aynı ikiliyle A/B) örneği; 128 GB+ bellekli ve hızlı NVMe'li makinede modeli toplu / gecelik işte denemek.
- **İşe yaramaz / sınırlar:**
  - Etkileşimli kullanım değil: 8 GB'ta token başına ≈yarım dakika; en iyi durumda bile ≈0,18 tok/sn. Gönderinin "8 GB'lık CPU'da çalışıyor" cümlesi doğru ama hızı ve 1,7 TB disk şartını söylemeden yanıltıcı.
  - Hız ölçümleri tek, 124 çekirdekli makineden; sıradan dizüstü işlemci ve SATA / yavaş SSD'de daha kötü olur [TAHMİN]. README kendi ölçümlerinde %33 gürültü tabanı bildiriyor.
  - Kalite ölçümü yok (perplexity ya da görev değerlendirmesi yapılmamış); doğruluk iddiası "başvuruyla aynı token" düzeyinde.
  - Tek model; OpenAI uyumlu sunucu, araç çağrısı, görsel girdi yok. İstem tavanı 32.768, üretim tavanı 4.096 token.
  - Depo tek kişinin hesabında; README'ye göre 2.0.0'daki işlerin çoğu (macOS / Windows / NEON portları, sohbet kipi, `ultra` bütçesi) dış katkıcılardan geldi. README'de yazarın iş arayışı notu bulunuyor — proje aynı zamanda bir vitrin.

## Alternatifler

- [colibri](colibri.md) — aynı fikir, çok model, GPU arka uçları (Apache-2.0).
- [Edge0](edge0.md) — uzmanları SSD'den akıtıp önceden tahmin eder; kendi modelleri kısıtlı lisanslı.
- [FreeToken](freetoken.md) — NVIDIA kartta CPU–GPU birlikte yürütme (Apache-2.0).
- [openset-llm](openset-llm.md) — 8 GB CPU'da gerçekten kullanılabilir hız isteyen için: 27B model, 17–20 tok/sn (MIT).

## Projelerle ilgisi

Doğrudan ürüne bağlanacak bir bileşen değil; büyük dosyadan ofsetle okuma, LRU önbellek boyutunu kayıtlı izden (trace) hesaplama ve "çıktı her yapılandırmada aynı mı" sınaması gibi desenler başka veri ağırlıklı araçlara taşınabilir.

## Keşif kaynağı

X gönderisi (@simplifyinAI), 25.11.2026; depo bağlantısı gönderide. 29.11.2026'da okundu. Gönderideki rakamlar (2,78 trilyon parametre, ≈8 GB RAM, 176 KB, tek CPU, saf C) README ile uyuşuyor; gönderi hızı (token başına ≈27–33 sn) ve 1,7 TB disk ihtiyacını öne çıkarmıyor.

## Kaynaklar

- [kimi-k3-in-c GitHub README](https://raw.githubusercontent.com/FareedKhan-dev/kimi-k3-in-c/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/FareedKhan-dev/kimi-k3-in-c/main/LICENSE) — Apache-2.0 [RESMÎ]
- [NOTICE](https://raw.githubusercontent.com/FareedKhan-dev/kimi-k3-in-c/main/NOTICE) — alınan dosyalar, "ağırlık yok" notu [RESMÎ]
- [Sürüm akışı](https://github.com/FareedKhan-dev/kimi-k3-in-c/releases.atom) — v2.0.0, 15.11.2026; son commit 16.11.2026 [RESMÎ]
- [moonshotai/Kimi-K3 (Hugging Face)](https://huggingface.co/moonshotai/Kimi-K3) — model ve [Kimi K3 License](https://huggingface.co/moonshotai/Kimi-K3/blob/main/LICENSE) [RESMÎ]
- [colibri `c/tok.h`](https://github.com/JustVugg/colibri/blob/main/c/tok.h) — tokenizer karşılaştırması için [RESMÎ]
- [Yazarın Medium yazısı](https://medium.com/@fareedkhandev/building-kimi-k3-in-c-to-run-a-2-8t-model-on-consumer-hardware-a5792cbf3b59) — depo ana sayfa bağlantısı (bu kayıt için okunmadı) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
