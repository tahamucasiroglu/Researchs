# GLM-ASR (zai-org/GLM-ASR)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif ama sakin (son commit 06.03.2026; model GLM-ASR-Nano-2512)

| Künye | |
|---|---|
| Bağlantı | [github.com/zai-org/GLM-ASR](https://github.com/zai-org/GLM-ASR) · model: [huggingface.co/zai-org/GLM-ASR-Nano-2512](https://huggingface.co/zai-org/GLM-ASR-Nano-2512) |
| Kategori | Altyazı (konuşma tanıma / ses → metin modeli) |
| Lisans | Kod: Apache-2.0 · Model ağırlıkları: MIT (Hugging Face model kartı) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · 1,5 milyar parametre, BF16; CUDA GPU önerilir (CPU'ya düşer), Python + `transformers` ya da SGLang sunucusu, ffmpeg |
| Popülerlik | ≈870 yıldız, 81 fork (02.12.2026); Hugging Face'te ≈390 beğeni |

## Ne yapar

Ses kaydını yazıya döken açık ağırlıklı bir konuşma tanıma (ASR) modelidir; Zhipu AI'ın (Z.ai) GLM ekibi yayımlamıştır. Örnek: bir `.wav` dosyasını modele "Please transcribe this audio into text" komutuyla verirsin, model metni döndürür; README'deki Çince örnek, çok kısık sesle söylenmiş bir cümlenin doğru yazıya döküldüğünü gösterir. Çıktı düz metindir; zaman damgalı altyazı (SRT) üretimi README'de anlatılmıyor. [RESMÎ — README]

**Türkçe desteği yok.** README'deki "17 desteklenen dil" görseli (FLEURS ölçümü) İtalyanca, İngilizce, Katalanca, Ukraynaca, Hollandaca, İspanyolca, Almanca, Mandarin (WER < %10) ile Japonca, Fransızca, Rusça, Portekizce, Malayca, Endonezce, Norveççe, Litvanca, Slovence'yi (WER ≤ %20) sayar; Türkçe listede yoktur. Hugging Face model kartının dil etiketleri yalnızca `en` ve `zh`'dir. [RESMÎ — README görseli + model kartı]

## Ne çözer (ne için yazıldı)

Whisper gibi genel modellerin zorlandığı üç durumu hedefler: Kantonca ve diğer Çin lehçeleri, çok kısık / fısıltı hâlinde konuşma ve gürültülü, üst üste konuşulan toplantı kayıtları. Küçük boyutuyla (1,5B) cihazda ya da tek GPU'da çalıştırılabilecek bir model olarak sunulur; şirketin "AutoGLM Autotyper" sesle yazma ürününe bağlıdır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Büyük dil modeli tarzı bir ses-metin modelidir: ses ve metin talimatı sohbet şablonuyla verilir, model metni üretir (`AutoModel` + `AutoProcessor`, `apply_chat_template`, `generate`).
- Çıkarım yolları: `transformers` 5.0.0 (kaynaktan kurulum), SGLang geliştirme imajıyla OpenAI uyumlu sunucu, ya da eski ağırlık biçimi için `transformers` 4.51.3 + `inference.py`. 27.12.2025 öncesi indirilen ağırlıkların biçimi değişti; yeniden indirilmesi gerekir.
- **Kıyas tablosunu kimin ölçtüğü:** README'deki benchmark görseli geliştiricinin kendi değerlendirmesidir; Seed-ASR sonuçları FunAudio-ASR teknik raporundan alınmıştır. Bağımsız bir ölçüm bulunamadı. [RESMÎ — README görseli]
- Aynı tablodaki rakamlar (hata oranı, düşük daha iyi): ortalama GLM-ASR-Nano 4,10 · Whisper V3 6,93 · FireRed ASR 4,53 · kapalı kaynak FunAudio-ASR 3,67. Fark büyük ölçüde Çince setlerden gelir (Wenet Meeting 6,73'e karşı Whisper 18,39; Aishell-1 1,81'e karşı 4,72). **İngilizce LibriSpeech'te Whisper V3 daha iyidir** (Libri Clean 1,86'ya karşı 2,00; Libri Other 3,43'e karşı 4,19); Fleurs EN'de GLM-ASR biraz önde (5,78'e karşı 6,23). Kantonca ve fısıltı iddiası için tabloda ayrı sayı yoktur. [RESMÎ — README görseli]

## Kurulum / kullanım

```bash
pip install -r requirements.txt
sudo apt install ffmpeg

# eski ağırlık biçimiyle (transformers 4.51.3) örnek çalıştırma
python inference.py --checkpoint_dir zai-org/GLM-ASR-Nano-2512 --audio examples/example_en.wav
```

SGLang sunucusu (README'deki gibi; geliştirme imajı içinde):

```bash
docker pull lmsysorg/sglang:dev
pip install git+https://github.com/huggingface/transformers
python3 -m sglang.launch_server --model-path zai-org/GLM-ASR-Nano-2512 --served-model-name glm-asr --host 0.0.0.0 --port 8000
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Mandarin / Kantonca kayıtlar; kısık sesli ya da gürültülü Çince toplantı kayıtları; desteklenen Avrupa dillerinde yerel, ücretsiz deşifre; ASR modelini uygulamaya gömmek isteyenler için izin verici lisans (kod Apache-2.0, ağırlık MIT).
- **İşe yaramaz / sınırlar:**
  - **Türkçe için uygun değil** (desteklenen 17 dil arasında yok). Türkçe altyazı / deşifre için Whisper ailesi gibi çok dilli modeller tercih edilir.
  - "Whisper katili" iddiası abartılıdır: geliştiricinin kendi tablosunda bile İngilizce LibriSpeech'te Whisper V3 öndedir; üstünlük ağırlıkla Çince setlerdedir ve ölçüm bağımsız değildir.
  - Zaman damgası, konuşmacı ayrımı (diarization) ve SRT çıktısı README'de yok; altyazı için ek bir hizalama adımı gerekir. [TAHMİN — README'de geçmemesinden çıkarım]
  - Kurulum hassas: `transformers` 5.0.0 kaynaktan, SGLang için kararlı sürüm yok (geliştirme imajı); ağırlık biçimi bir kez değişti.
  - GPU bellek ihtiyacı README'de yazmıyor; 1,5B parametre BF16'da ağırlık için ≈3 GB eder, uzun kayıtlarda daha fazlası gerekir. [TAHMİN]
  - Depoda Mart 2026'dan beri commit yok; commit akışındaki son commit'ler tek kişiden.

## Alternatifler

- OpenAI Whisper (large-v3 / turbo) — Türkçe dahil çok dilli, zaman damgalı çıktı (lisans bu kayıtta doğrulanmadı).
- faster-whisper / whisper.cpp — Whisper'ın hızlı yerel çıkarım uygulamaları (lisans bu kayıtta doğrulanmadı).
- FireRedASR, FunAudio-ASR — README kıyasındaki Çince odaklı modeller (lisans bu kayıtta doğrulanmadı).
- [FFsubsync](ffsubsync.md) — tanıma değil, hazır altyazıyı sese eşitleme (MIT).

## Projelerle ilgisi

Çince ya da desteklenen Avrupa dillerinde ses → metin adımı gereken altyazı, toplantı notu ve sesli komut projelerinde Whisper'a yerel bir alternatif; Türkçe içerikli projelerde kullanılmaz.

## Keşif kaynağı

Instagram gönderisi (@github_dev), 28.11.2026; 02.12.2026'da okundu. Gönderideki "fısıltı / kısık ses, gürültülü toplantı, Mandarin ve Kantonca" iddiaları README ile uyuşuyor; "Whisper katili" ifadesi README'nin kendi tablosuyla bile tam desteklenmiyor (İngilizce LibriSpeech'te Whisper önde) ve Türkçe desteklenmiyor.

## Kaynaklar

- [GLM-ASR GitHub README](https://raw.githubusercontent.com/zai-org/GLM-ASR/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/zai-org/GLM-ASR/main/LICENSE) — Apache-2.0 (kod) [RESMÎ]
- [GLM-ASR-Nano-2512 model kartı](https://huggingface.co/zai-org/GLM-ASR-Nano-2512) — `license: mit`, dil etiketleri `en`, `zh` [RESMÎ]
- [Benchmark görseli](https://raw.githubusercontent.com/zai-org/GLM-ASR/main/resources/bench.png) · [Desteklenen diller görseli](https://raw.githubusercontent.com/zai-org/GLM-ASR/main/resources/languages.png) [RESMÎ]
- [Commit akışı](https://github.com/zai-org/GLM-ASR/commits/main.atom) — son commit 06.03.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
