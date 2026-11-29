# H3-Tiny (fuyi25/MiniMax-H3-Tiny)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (çok yeni; makale ve eğitim kodu henüz yok)

| Künye | |
|---|---|
| Bağlantı | [github.com/fuyi25/MiniMax-H3-Tiny](https://github.com/fuyi25/MiniMax-H3-Tiny) |
| Kategori | Video üretimi (model budama: MiniMax H3'ün küçültülmüş türevleri) |
| Lisans | Kod Apache-2.0; **ağırlıklar MiniMax H3 Community License** (bölge kısıtlı, ana modelle aynı) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · sunucu sınıfı GPU (README: `--offload` ≈110 GB altındaki GPU'lar için; budama için ≈80 GB'lık tek GPU); ComfyUI INT8 dosyalarıyla DiT ≈17 GB VRAM |
| Popülerlik | ≈110 yıldız, 7 fork (29.11.2026) |

## Ne yapar

[MiniMax H3](minimax-h3.md) sesli video modelinin 33 milyar parametreli Transformer'ını yapısal budamayla (structured pruning) yaklaşık yarıya indirir: 33B → 17B → 14B. 17B sürüm **hiç eğitim yapılmadan** elde edilir; 14B sürüm 33B öğretmenden damıtmayla (OKD) toparlanır. Örnek: resmî H3 denetim noktasının yanına `MiniMax-H3-Tiny-17B-FewStep-Ref2VA-v0.1` ağırlığını koyup tek bir referans görsel ve `<Picture 1> ...` biçimli istemle 124 karelik sesli klibi 50 adım yerine 6 adımda örneklersin. [RESMÎ — README]

Yayımlanan denetim noktaları: 17B budanmış Ref2VA, 17B budanmış FL2VA / T2VA (ilk-son kare ve yalnız metin), 17B az adımlı (varsayılan 6, en az 4 adım), 14B OKD. 14B az adımlı sürüm "yakında". [RESMÎ — README]

## Ne çözer (ne için yazıldı)

H3'ün boyutunu ve bellek ihtiyacını, modeli baştan eğitmeden düşürmek; ayrıca az adımlı örneklemeyle üretim süresini kısaltmak. Hedef kitle, H3'ü kendi donanımında çalıştıran araştırmacılar ve ComfyUI kullanıcıları.

## Nasıl çalışır

[RESMÎ — README]

1. **AdaLN düşük rank:** blok başına AdaLN projeksiyonları 33,1B parametrenin 13,0B'sini tutar. Girdileri zaman adımının sabit bir fonksiyonu olduğu için, veri kullanmadan doğrudan o girdi üzerinde rank-8 yaklaşımı oturtulur.
2. **Blok çıkarma:** her bloğun video ve ses belirteçlerini ne kadar değiştirdiği ölçülür, sesin en çok dayandığı bloklar korunur, 50 bloktan 8'i (6–11, 13 ve 15) çıkarılır → 17B.
3. **FFN daraltma:** 14B için her FFN 14336 kanaldan 9792'sini tutar, çıkış projeksiyonu yeniden oturtulur, ardından 33B'den damıtılan kısa bir toparlama eğitimi yapılır.

Çıkarım hattı, resmî diffusers MiniMax H3 iş akışının H3-Tiny Transformer'ı ve adım takvimiyle çalışan hâlidir. Metin kodlayıcı, VAE'ler ve işlemciler için resmî H3 denetim noktası yine gerekir; yani H3-Tiny tek başına çalışmaz. Kalibrasyonda 24, ayarda 8 klip kullanılmış.

## Kurulum / kullanım

```bash
pip install -e .        # torch>=2.6, torchaudio, diffusers>=0.42, safetensors, transformers

python scripts/infer.py --weights ckpt/MiniMax-H3-Tiny-17B-FewStep-Ref2VA-v0.1 --base-model /models/MiniMax-H3 \
    --prompt "<Picture 1> ..." --references ref1.png --num-frames 124 --out outputs/

# Kendin budamak için: 33B → 17B (≈80 GB'lık tek GPU)
python scripts/prune_depth.py --base /models/MiniMax-H3/transformer_ref \
    --calibration cache/calibration --tuning cache/tuning --out ckpt/h3tiny-17b
# or reuse the released plan, which needs no clips:  --drop 6 7 8 9 10 11 13 15
```

ComfyUI: tek dosyalı ağırlıklar Hugging Face'teki `H3-Tiny/MiniMax-H3-Tiny-ComfyUI` deposunda; dosya `ComfyUI/models/diffusion_models/` altına konur, metin kodlayıcı ve VAE'ler `Comfy-Org/MiniMax-H3`'ten alınır. Az adımlı sürüm için deponun `comfyui` klasörü özel düğüm olarak bağlanır.

## Ana modelin lisansı türev için ne anlama geliyor

Deponun `NOTICE` dosyası ve README'si açık: H3-Tiny ağırlıkları MiniMax H3'ün **"Model Derivative"**idir ve MiniMax H3 Community License Agreement altında dağıtılır; kullanım o sözleşmenin bölge kapsamına ve kabul edilebilir kullanım politikasına uymak zorundadır. [RESMÎ — README, NOTICE] Lisansın maddeleri [MiniMax H3 kaydında](minimax-h3.md) tek tek özetlenmiştir; türev için pratik sonuçları:

- **Bölge kısıtı aynen geçerli:** hak yalnızca AB, Birleşik Krallık, Güney Kore ve ABD dışındaki bölgede verilir; model, türevleri **ve çıktıları** bu dört bölgede kullanılamaz, dağıtılamaz, gösterilemez (ana kayıttaki I.3, II, V.4). Küçültülmüş olması bunu değiştirmez.
- Budanmış ve damıtılmış modeller türev sayılır (I.11); H3-Tiny'yi yeniden dağıtan kişi lisans kopyasını, değişiklik notunu ve NOTICE'ı eklemek, alıcıları en az aynı kısıtlara bağlamak zorundadır (III, V.2).
- Ticari üründe "MiniMax H3" adının arayüzde belirgin yazılması (IV.2), yıllık geliri 20 M$'ı aşan ürün için önceden yazılı izin (IV.1) ve çıktılarla H3 dışı model geliştirme yasağı (V.3) türev için de geçerlidir.
- **Apache-2.0 yalnızca koddur** (budama ve çıkarım betikleri). Kodun serbest lisansı ağırlıklara ticari ya da bölgesel hak vermez.
- Proje bağımsızdır; README MiniMax ile bağlantılı ya da onaylı olmadığını belirtir.

Bu bölüm lisansın ana kayıttaki özetine dayanır; hukuki tavsiye değildir.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** H3'ü daha az bellekle ve daha az adımla denemek; "eğitimsiz budama" yöntemini (zaman adımına bağlı projeksiyonları düşük ranka indirme, blok etkisini ölçüp çıkarma) incelemek; ComfyUI'da hazır tek dosyalı ağırlık kullanmak.
- **İşe yaramaz / sınırlar:**
  - "Küçük" görecelidir: 17B hâlâ sunucu sınıfı donanım ister. README'nin tek bellek rakamı INT8 için: 1344×768, 243 kare, tek H200'de DiT ≈17 GB (bf16'da 33 GB); INT8 dosyaları 15–18 GB. Tüketici kartında çalıştığına dair bir iddia README'de yok.
  - Kalite kaybı sayısal olarak verilmemiş: README "17B budamadan hemen sonra iyi çalışıyor" diyor ve örnek görseller gösteriyor, ama 33B ile karşılaştırmalı ölçüm tablosu yok; makale "arXiv coming soon". Bağımsız değerlendirme bulunamadı. [TAHMİN — doğrulanamayan kalite iddiası]
  - OKD toparlama ve az adımlı damıtma **eğitim kodu henüz yayımlanmadı**; 14B'yi kendin yeniden üretemezsin, yalnızca hazır ağırlığı kullanırsın.
  - Çok genç ve küçük proje: depo 19.11.2026'da açılmış, ≈110 yıldız, commit akışındaki 13 commit'in 12'si tek kişiden, sürüm yok; ağırlık adları üç gün içinde bir kez değişmiş.
  - Lisans: yukarıdaki bölge ve çıktı kısıtı nedeniyle küresel platformlara (YouTube, TikTok, Instagram) gidecek içerikte varsayılan model olarak uygun değil.
  - Ana modeldeki gibi Türkçe diyalog desteği listede yok (bkz. ana kayıt).

## Alternatifler

- [MiniMax H3](minimax-h3.md) — budanmamış ana model; aynı lisans.
- [FreeVideo](freevideo.md) (≥8 GB) ve [VideoTurko](videoturko.md) (4 GB iddiası) — H3'ü küçültmek yerine niceleme ve bellek yönetimiyle tüketici kartına sığdıran topluluk yolları; model kısıtı aynı.
- OpenVDN VDN-H3 — 8 adımlı damıtılmış H3; aynı lisansa tabi (ana kayıt).
- Wan 2.x — bölge kısıtı olmayan açık video modeli ailesi (lisans bu kayıtta doğrulanmadı); sesli değil.

## Projelerle ilgisi

Büyük bir difüzyon Transformer'ını eğitimsiz küçültme tekniklerini öğrenmek isteyen projeler için okunabilir bir örnek; üretimde kullanmadan önce ana modelin bölge ve çıktı kısıtı hesaba katılmalı.

## Keşif kaynağı

Instagram gönderisi (@githubsignals), 25.11.2026; 29.11.2026'da okundu. Gönderideki iddialar (33B → 17B eğitimsiz, 13 milyarlık blok projeksiyonlarını düşük ranka indirme + 50 bloktan 8'ini çıkarma, 14B'nin damıtmayla elde edilmesi) README ile örtüşüyor; gönderi ağırlıkların bölge kısıtlı lisansından söz etmiyor.

## Kaynaklar

- [H3-Tiny GitHub README](https://raw.githubusercontent.com/fuyi25/MiniMax-H3-Tiny/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/fuyi25/MiniMax-H3-Tiny/main/LICENSE) — Apache-2.0 (kod) [RESMÎ]
- [NOTICE](https://raw.githubusercontent.com/fuyi25/MiniMax-H3-Tiny/main/NOTICE) — ağırlıklar "Model Derivative" [RESMÎ]
- [LICENSE-MiniMax-H3](https://raw.githubusercontent.com/fuyi25/MiniMax-H3-Tiny/main/LICENSE-MiniMax-H3) — ağırlık lisansı [RESMÎ]
- [Commit akışı](https://github.com/fuyi25/MiniMax-H3-Tiny/commits/main.atom) — son commit 24.11.2026 [RESMÎ]
- [Hugging Face: H3-Tiny](https://huggingface.co/H3-Tiny) — denetim noktaları [RESMÎ]
- [Proje sayfası](https://fuyi25.github.io/MiniMax-H3-Tiny/) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
