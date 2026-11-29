# openset-llm (opensetlabs/openset-llm)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif, çok yeni (depo 13.11.2026; son sürüm v0.3.4, 27.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/opensetlabs/openset-llm](https://github.com/opensetlabs/openset-llm) |
| Kategori | Yerel model çalıştırma (yalnız CPU'da 27B dil modeli, OpenAI uyumlu sunucu) |
| Lisans | MIT (ggml yazarlarının telif satırı korunmuş; llama.cpp / PrismML çatalı üzerine yama seti). Model ağırlıkları Apache-2.0 (PrismML Bonsai-2-27B, Qwen3.8-27B, unsloth MTP başlığı); depoda dağıtılmaz, Hugging Face'ten iner |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Linux x86-64 ya da Windows + WSL2; AVX-512 (en hızlı) ya da AVX2 işlemci; en az 8 GB RAM, kurulurken ≈15 GB boş disk. GPU kullanılmaz. Apple Silicon ve Intel Mac desteklenmez |
| Popülerlik | ≈2,5k yıldız, 254 çatal (29.11.2026) |

## Ne yapar

Ekran kartı olmayan, 8 GB bellekli x86 makinede 27 milyar parametreli bir dil modelini çalıştıran çıkarım motoru. **Hangi model:** yalnız bir tane — Qwen3.8-27B'nin PrismML tarafından üçlü (ternary) ağırlıklara indirilmiş hâli, Bonsai-2-27B (5,95 GB dosya; ilk kurulumda ≈7,3 GB iner). **Uyumluluk:** OpenAI uyumlu API (`http://127.0.0.1:8080/v1`, `/v1/chat/completions`) ve deneysel bir sohbet sayfası; `openai` Python istemcisi `base_url` değiştirilerek aynen çalışır. Örnek: `curl ... /v1/chat/completions -d '{"messages":[{"role":"user","content":"Write a haiku about cache misses."}]}'`. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

27B bir modelin standart 4 bit dosyası 16–19 GB'tır; bu yüzden genelde GPU ya da 24–32 GB bellek ister. Üçlü ağırlıklı sürüm 8 GB'a sığar ama mevcut motorlarda yavaştır (aynı kutuda ik_llama.cpp ≈4–4,6, PrismML çatalı ≈2,7–3,2 tok/sn). openset-llm aynı dosyayı aynı makinede 17–20 tok/sn'ye çıkarmayı hedefler. [RESMÎ — README]

## Nasıl çalışır

PrismML'in llama.cpp çatalına (sabitlenmiş commit `e3de715`) `install.sh` ile uygulanan yama seti [RESMÎ — README, NOTICE]:

- Üçlü ağırlıklar için yeni çekirdekler: AVX-512 (VNNI + VBMI) ve o olmayan işlemciler için 256 bit (AVX2 / AVX-VNNI).
- Modelin kendi çok-token tahmin (MTP) başlığıyla spekülatif çözme: birkaç token önden taslak üretilir, tam model her birini denetler. Başlık unsloth'un dosyasından kurulumda yerelde eklenir.
- Uzun bağlamı hızlı tutan birleşik dikkat çekirdeği; `--multi N` ile aynı geçişte birden çok istek; ajan döngüsünde sonu değişen uzun istemi baştan okumak yerine ayrıştığı yerden sürdürme (önek durumları `~/.openset-llm/state` altında diskte, her biri ≈0,3 GB, en çok 8).

**Hız (hepsi yazarın kendi ölçümü, bulut sanal makinelerinde):**

| Makine | Çözme hızı |
|---|---|
| 8 vCPU / 8 GB Intel Ice Lake Xeon, varsayılan (spekülatif) | 17,0–19,7 tok/sn (medyan; iki ayrı ölçüm) |
| Aynı kutu, `--no-spec` (düz çözme) | 9,0–10,0 tok/sn |
| AMD EPYC Zen 4, 8 vCPU / 16 GB | 21,1 tok/sn |
| AMD EPYC Zen 5, 8 vCPU / 16 GB (tek istem) | 35–36 tok/sn |
| AVX-512 kapatılmış Ice Lake (AVX2 yolu), düz çözme | 6,1–7,7 tok/sn; `--spec` ile 7,2–8,7 |
| 16k bağlam, Ice Lake 8 GB | 7,98 tok/sn |

Bellek: 8 GB'ta varsayılan bağlam 4.096 token; dolu bağlamda ≈0,2 GB boş kalır. Daha uzun bağlamda (12 GB altı makinede) spekülasyon kendiliğinden kapanır; `--kv8` / `--kv6` / `--kv5` deneysel küçük önbelleklerle 16k–64k'ya çıkılır. Kalite: hızlandırmalar ölçülebilir kayıp getirmiyor (GSM8K-40 39/40, kodlama pass@1 %83,1; WikiText-2 perplexity 7,5702'ye karşı 7,5699) — bu, motorun modeli bozmadığını gösterir; üçlü modelin tam hassasiyetli Qwen3.8-27B'ye göre kaybı PrismML model kartındadır, bu kayıtta okunmadı.

## Kurulum / kullanım

```sh
curl -fsSL https://raw.githubusercontent.com/opensetlabs/openset-llm/main/get.sh | bash
openset-llm
```

Kaynaktan (git, cmake, C++ derleyici):

```sh
git clone https://github.com/opensetlabs/openset-llm && cd openset-llm
./install.sh --check   # işlemcinin hangi yolu alacağını ve RAM'i denetler
./install.sh           # derler, modeli indirir (~7.3 GB)
./serve                # sohbet http://127.0.0.1:8080, API /v1
./serve --multi 4      # aynı anda 4 istek
./serve --no-webui     # yalnız API
```

Docker: `docker run --rm -p 127.0.0.1:8080:8080 -v openset-llm-models:/data/models ghcr.io/opensetlabs/openset-llm`. Windows'ta WSL2'ye bellek verilmelidir (`.wslconfig` içinde `[wsl2]` / `memory=10GB`) ve depo `/mnt/c` yerine Linux ev dizinine klonlanmalıdır. `curl | bash` kalıbında betiği önce okumak iyi olur ([get.sh](https://github.com/opensetlabs/openset-llm/blob/main/get.sh)). Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** GPU'suz Linux sunucu, ucuz bulut makinesi ya da WSL2'li masaüstünde orta boy bir modeli OpenAI uyumlu uç nokta olarak, token ücreti ödemeden sunmak; ajan döngüleri (istem sürdürme) ve toplu sınıflandırma / çıkarım işleri.
- **İşe yaramaz / sınırlar:**
  - "Sıradan bilgisayar" iddiası koşullu: sayfadaki 17–20 tok/sn **AVX-512'li sunucu işlemcisinde** (Ice Lake Xeon, Zen 4+) ölçülmüş. Çoğu dizüstü ve masaüstü işlemcide (Intel Core 12. nesil ve sonrası, AMD Zen 1–3) AVX-512 yoktur; o yol için rakam 6–9 tok/sn ve README'nin kendi ifadesiyle gerçek bir AVX2 masaüstü / dizüstü yongasında **henüz ölçülmedi** (AVX-512'si kapatılmış sunucuda ölçüldü).
  - Test kutularındaki 8 vCPU, 8 fiziksel çekirdek gibi davranıyor; tipik bulut 8 vCPU'su 4 çekirdektir, hız düşer. [RESMÎ — README]
  - Tek model. "Tam bir yapay zekâ modeli" sözü yanıltıcı olabilir: çalışan şey Qwen3.8-27B'nin kendisi değil, üçlü ağırlığa indirilmiş türevi.
  - 8 GB taban: altında kurulum durur; 8 GB'ta model belleğin neredeyse tamamını alır, başka uygulamaya yer kalmaz. macOS yok; ARM64 yalnız yavaş yedek yolla, denenmemiş.
  - Sunucuda kimlik doğrulama yok; yalnız 127.0.0.1'e bağlanmalı.
  - Depo iki haftalık (13.11.2026), ölçümlerin tamamı tek ekibin; `bench/` ile yeniden üretilebilir deniyor ama kayıtlı ajan oturumu ve geniş istem kümesi yayımlanmamış. Bağımsız doğrulama bu kayıt için bulunmadı.

## Alternatifler

- [colibri](colibri.md) — çok daha büyük MoE modelleri diskten akıtarak çalıştırır; büyük modellerde çok daha yavaş (Apache-2.0).
- [FreeToken](freetoken.md) — NVIDIA kartlı makinede büyük modeller, OpenAI / Anthropic uyumlu (Apache-2.0).
- [Hob](hob.md) — motor değil, hazır masaüstü asistan uygulaması (MIT).
- llama.cpp (MIT), ik_llama.cpp ve PrismML llama.cpp çatalı — aynı model dosyasını çalıştıran, README'de kıyaslanan motorlar (son ikisinin lisansı bu kayıtta doğrulanmadı; NOTICE, PrismML çatalını MIT olarak anıyor).

## Projelerle ilgisi

OpenAI uyumlu uç nokta kabul eden her uygulamaya kod değişikliği olmadan "kullanıcının kendi kurduğu yerel sağlayıcı" olarak bağlanabilir; GPU'suz sunucuda toplu metin işleme (özet, sınıflandırma, çıkarım) için aday. Hem motor (MIT) hem ağırlıklar (Apache-2.0) ticari kullanıma açık lisansta.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh), 27.11.2026; depo arama ile bulundu. 29.11.2026'da okundu. Gönderideki "ekran kartsız 8 GB'ta çalışır, mevcut araçlarla uyumlu" iddiası README ile uyuşuyor; "sıradan bilgisayar" ve "tam model" kısımları yukarıdaki koşullarla (AVX-512 hızı, üçlü ağırlıklı türev) okunmalı.

## Kaynaklar

- [openset-llm GitHub README](https://raw.githubusercontent.com/opensetlabs/openset-llm/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/opensetlabs/openset-llm/main/LICENSE) — MIT [RESMÎ]
- [NOTICE](https://raw.githubusercontent.com/opensetlabs/openset-llm/main/NOTICE) — dayandığı projeler ve model lisansları [RESMÎ]
- [Sürüm akışı](https://github.com/opensetlabs/openset-llm/releases.atom) — v0.3.4, 27.11.2026; son commit 28.11.2026 [RESMÎ]
- [prism-ml/Ternary-Bonsai-2-27B-gguf](https://huggingface.co/prism-ml/Ternary-Bonsai-2-27B-gguf) — model; Hugging Face kaydında lisans apache-2.0 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
