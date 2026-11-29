# Hy-MT2 (Tencent-Hunyuan/Hy-MT2)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: yayımlanmış model ailesi (21.05.2026); depoda son commit 26.08.2026

| Künye | |
|---|---|
| Bağlantı | [github.com/Tencent-Hunyuan/Hy-MT2](https://github.com/Tencent-Hunyuan/Hy-MT2) · model: [huggingface.co/tencent/Hy-MT2-1.8B-1.25bit-GGUF](https://huggingface.co/tencent/Hy-MT2-1.8B-1.25bit-GGUF) |
| Kategori | Yerel model çalıştırma (çeviri modeli ailesi; cihazda / çevrimdışı çeviri) |
| Lisans | **Apache-2.0** — hem GitHub deposu (`LICENSE.txt`) hem model ağırlıkları (Hugging Face kartı `license: apache-2.0` + depodaki `LICENSE.txt`); ticari kullanıma izin verir. IFMTBench veri kümesi ayrı: CC-BY-4.0 |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · 1.8B'nin 1,25 bit GGUF dosyası ≈462 MB (README "440 MB"), llama.cpp ile CPU'da; 7B ve 30B-A3B için GPU'lu sunucu (transformers, vLLM, SGLang) |
| Popülerlik | ≈1,8k yıldız, 189 çatal (GitHub, 29.11.2026); 1,25 bit GGUF için Hugging Face'te ≈10,9k indirme |

## Ne yapar

Tencent Hunyuan'ın çok dilli çeviri modeli ailesi: 1.8B, 7B ve 30B-A3B (MoE) olmak üzere üç boy; hepsi 33 dil arasında çevirir ve çeviri yönergelerini izler (terim sözlüğü, üslup, ayırıcıları koruma, JSON gibi yapılı veride yalnız görünen metni çevirme). Örnek istem (README): `Translate the following text into {target_lang}. Note that you should only output the translated result without any additional explanation:` ardından kaynak metin. Bağlam sınırı 8.192 token; varsayılan sistem istemi yok. [RESMÎ — README]

**Türkçe var mı:** Evet. Desteklenen diller tablosunda `Turkish | tr` satırı var; Hugging Face kartının dil listesinde de `tr` geçiyor. Tabloda toplam 38 satır bulunuyor ("33 dil" + Geleneksel Çince, Kantonca, Tibetçe, Kazakça, Moğolca, Uygurca gibi değişke / azınlık dilleri). Türkçeye özel bir kalite ölçümü README'de yok. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Genel amaçlı büyük modelden ya da ücretli çeviri API'sinden daha küçük, hızlı ("fast-thinking", düşünme adımı olmadan) ve yönerge izleyen bir çeviri modeli; en küçüğü cihazda çalışacak kadar sıkıştırılmış.

## Nasıl çalışır

- Model üretken bir dil modelidir (`AutoModelForCausalLM`, sohbet şablonu); çeviri görevi istemle verilir. Önerilen örnekleme 1.8B / 7B için `temperature 0.7, top_p 0.6, top_k 20, repetition_penalty 1.05`. [RESMÎ — README]
- **440 MB rakamı:** Tencent'in [AngelSlim](https://github.com/Tencent/AngelSlim) aracıyla 1,25 bitlik "aşırı nicemleme"; README'ye göre 1.8B modelin depolama ihtiyacını 440 MB'a indirir ve çıkarımı 1,5 kat hızlandırır. Hugging Face'teki `Hy-MT2-1.8B-1.25Bit.gguf` dosyası 461.860.800 bayt (≈462 MB, ≈440 MiB). [RESMÎ — README, Hugging Face dosya listesi]
- **Önemli koşul:** bu GGUF, Tencent'in "STQ kernel"ine bağlıdır; README bunun llama.cpp'ye [PR #22836](https://github.com/ggml-org/llama.cpp/pull/22836) ile sunulduğunu söylüyor. PR'ın ana dala girip girmediği bu kayıtta doğrulanmadı; standart llama.cpp / Ollama / LM Studio sürümüyle dosya açılmayabilir.
- Öteki dosyalar: tam hassasiyet, FP8, standart GGUF ve 2 bit GGUF (1.8B); FP8 ve GGUF (7B); FP8 (30B-A3B). Depoda tam ince ayar ve LoRA eğitim hattı (`train/`) ile IFMTBench kıyas kümesi var.

**Ölçümler kimin:** README'deki bütün başarım iddiaları Tencent'in kendi değerlendirmesidir (teknik rapor arXiv 2605.22064, yazarlar Tencent). İddia aynen: 7B ve 30B-A3B "fast-thinking" kipinde DeepSeek-V4-Pro ve Kimi K2.6 gibi açık modelleri geçer; 1.8B ise Microsoft ve Doubao gibi ticari API'leri "genel olarak" (overall) geçer. Bu, her dil çiftinde ve 440 MB'lık 1,25 bit dosyada da geçtiği anlamına gelmez; README hangi nicemleme düzeyinin kıyaslandığını ve 1,25 bitin kalite kaybını yazmıyor. Bağımsız bir ölçüm bu kayıt için bulunmadı. [RESMÎ — README; yorum TAHMİN]

## Kurulum / kullanım

llama.cpp ile (README'deki gibi; 1,25 bit dosya için STQ çekirdeğini içeren derleme gerekir):

```bash
git clone https://github.com/ggml-org/llama.cpp.git
cd llama.cpp
cmake -B build
cmake --build build --config Release
./build/bin/llama-completion \
  --model model.gguf  \
  -p "Translate the following segment into Chinese, without additional explanation：Hello" \
  --jinja \
  -ngl 0 \
  -n 64 -st
```

Büyük modeller için sunucu: `vllm serve tencent/Hy-MT2-30B-A3B --tensor-parallel-size 1` ya da `python3 -m sglang.launch_server --model tencent/Hy-MT2-30B-A3B --tp 1` (transformers ≥ 5.6.0). Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Metni dışarı göndermeden, ücretsiz ve çevrimdışı çeviri (belge, altyazı, arayüz metni, yapılı veri); terim sözlüğü ya da üslup dayatılan çeviri; kendi alanına LoRA ile uyarlama. Lisans ticari ürüne gömmeye uygun.
- **İşe yaramaz / sınırlar:**
  - "Telefonda çalışır" iddiası README'de **yok**: yalnız "on-device deployment" deniyor; Android / iOS uygulaması, telefon ölçümü ya da bellek / hız rakamı verilmiyor. 1,5 kat hızlanmanın hangi donanımda ölçüldüğü de yazmıyor.
  - "Microsoft çeviri API'sini geçiyor" Tencent'in kendi kıyası ve 1.8B için "genel olarak" denmiş; 440 MB'lık sürüme özgü ya da Türkçeye özgü kanıt yok.
  - 1,25 bit GGUF özel llama.cpp çekirdeği ister (yukarıda).
  - Bağlam 8.192 token: uzun belge parçalanarak çevrilmeli.
  - README'de `trust_remote_code=True` ile yükleniyor; model deposundaki kodu çalıştırır.
  - GitHub API lisans alanı "NOASSERTION" gösteriyor (dosya adı `LICENSE.txt` ve başında Tencent ön notu olduğu için); metin Apache-2.0.

## Alternatifler

- Hy-MT1.5 (aynı ekibin önceki sürümü), NLLB-200, MADLAD-400, Opus-MT / Argos Translate — açık çeviri modelleri (lisansları bu kayıtta doğrulanmadı; NLLB'nin ağırlıkları ticari olmayan lisansla bilinir [TAHMİN]).
- Genel amaçlı küçük dil modeliyle çeviri: [openset-llm](openset-llm.md) (27B, 8 GB CPU) ya da [Hob](hob.md) içindeki Gemma 4.
- Bulut çeviri API'leri (Microsoft Translator, Google, DeepL) — ücretli, metin dışarı gider.

## Projelerle ilgisi

Altyazı, arayüz metni ya da içerik çevirisi yapan araçlarda yerel ve ücretsiz çeviri katmanı olarak kullanılabilir; "yapılı veride yalnız görünen metni çevir, anahtarlara dokunma" istem kalıpları başka modellerle de işe yarar.

## Keşif kaynağı

Instagram gönderisi (@simplifyinai), 11.11.2026; depo ve model kartı arama ile bulundu. 29.11.2026'da okundu. Gönderideki "33 dil, ≈440 MB" README ile uyuşuyor; "telefonda çevrimdışı" README'de yalnız "on-device" olarak geçiyor (telefon kanıtı yok), "Microsoft çeviri API'sini geçiyor" ise Tencent'in kendi, 1.8B için "genel olarak" kaydıyla verdiği iddia.

## Kaynaklar

- [Hy-MT2 GitHub README](https://raw.githubusercontent.com/Tencent-Hunyuan/Hy-MT2/main/README.md) [RESMÎ]
- [LICENSE.txt (GitHub)](https://raw.githubusercontent.com/Tencent-Hunyuan/Hy-MT2/main/LICENSE.txt) — "Hy-MT2 is licensed under the Apache License, Version 2.0" [RESMÎ]
- [LICENSE-IFMTBench.txt](https://raw.githubusercontent.com/Tencent-Hunyuan/Hy-MT2/main/LICENSE-IFMTBench.txt) — CC-BY-4.0 [RESMÎ]
- [tencent/Hy-MT2-1.8B-1.25bit-GGUF](https://huggingface.co/tencent/Hy-MT2-1.8B-1.25bit-GGUF) — model kartı, `LICENSE.txt` (Apache-2.0), dosya boyutu [RESMÎ]
- [tencent/Hy-MT2-1.8B](https://huggingface.co/tencent/Hy-MT2-1.8B) — tam hassasiyetli model; kartta `license: apache-2.0`, dil listesinde `tr` [RESMÎ]
- [Hy-MT2 teknik raporu, arXiv 2605.22064](https://arxiv.org/abs/2605.22064) — ölçümlerin kaynağı (yazarlar Tencent; bu kayıt için tamamı okunmadı) [RESMÎ]
- [Commit akışı](https://github.com/Tencent-Hunyuan/Hy-MT2/commits/main.atom) — son commit 26.08.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
