# ABot-Recon (amap-cvlab/ABot-Recon)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (araştırma kodu)

| Künye | |
|---|---|
| Bağlantı | [github.com/amap-cvlab/ABot-Recon](https://github.com/amap-cvlab/ABot-Recon) |
| Kategori | 3B grafik (videodan akış hâlinde 3B yeniden kurma: kamera yörüngesi + nokta bulutu) |
| Lisans | Kod Apache-2.0; **model ağırlıkları CC BY-NC 4.0** (ticari kullanım yok) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Linux, Python 3.10+, PyTorch 2.5.1, CUDA 12.1; NVIDIA GPU (A100'de doğrulanmış, hız ölçümü H100'de). Hugging Face ve ModelScope'ta çevrimiçi demo var |
| Popülerlik | ≈1,5k yıldız, 92 fork (29.11.2026) |

## Ne yapar

Alibaba'nın harita birimi Amap'in CV laboratuvarından bir araştırma modeli: derinlik sensörü ve kamera parametresi olmadan, düz RGB video karelerinden **kamera hareketini ve sahne geometrisini akış hâlinde** (kare geldikçe) kestirir. Yalnızca 12 karelik sabit bir yerel bağlam tutar; buna rağmen çok uzun dizileri işler (varsayılan üst sınır `--max-frames 22000`). Örnek: sıfır dolgulu adlandırılmış (`000001.jpg`, `000002.jpg`, …) bir yürüyüş videosu karelerini `demo.py`'ye verirsin; çıktı olarak kamera yörüngesi (`camera_poses.npy`), kare başına nokta haritaları ve güven haritaları yazılır, bir betikle renkli nokta bulutu (`.ply`) ve kuş bakışı yörünge görseli alınır. [RESMÎ — README]

Çıktı **nokta bulutu ve kamera pozlarıdır**; üçgen ağ (mesh), doku ya da oyun motoruna hazır 3B varlık üretmez.

## Ne çözer (ne için yazıldı)

Uzun videolarda akış hâlinde 3B yeniden kurma genellikle giderek büyüyen ya da karmaşıklaşan uzun menzilli bellek gerektirir. ABot-Recon belleği ve kare başına hesabı dizi uzunluğundan bağımsız tutar: her adımda aynı sınırlı problemi çözer. [RESMÎ — README] Değerlendirme veri kümeleri (KITTI sürüş dizileri, Oxford Spires, VBR) uzun yörüngeli dış mekân ve gezinme sahnelerine işaret ediyor; robotik ve haritalama doğal kullanım alanlarıdır. [TAHMİN — veri kümelerinden çıkarım]

## Nasıl çalışır

[RESMÎ — README ve makale özeti]

- Her zaman adımında önceki 11 karenin KV özniteliklerini önbellekte tutar (toplam 12 karelik pencere).
- Geçerli kameranın koordinat sisteminde bir nokta haritası ve komşu kareye göre bağıl poz kestirir.
- Küresel yörünge ve nokta bulutu, bu yerel kestirimlerin sırayla birleştirilmesiyle (pose composition) elde edilir.
- Birikimli kaymayı sınırlamak için hafif bir dönme iyileştirici ve birleştirmeyi dikkate alan bir poz kaybı kullanılır.
- İsteğe bağlı döngü kapama (loop closure): DINOv2-SALAD tanımlayıcılarıyla aday kare çiftleri bulunur, poz çizgesi eniyilemesiyle yörünge düzeltilir. Öğrenilmiş model buna bağlı değildir; ek bağımlılık ve denetim noktası ister.
- Pi3 üzerine kuruludur; ağırlıklar Pi3 ağırlıklarından başlatılarak eğitilmiştir.

Bildirilen sonuçlar (yazarların kendi ölçümü): Oxford Spires'ta ATE 4,35 m, RPE-R 0,12° (döngü kapama yok); yoğun yeniden kurmada CD 1,37 m, F1 %91,81; KITTI-02'de 504×280 çözünürlükte NVIDIA H100 üzerinde 24,45 FPS ve 6,71 GiB tepe bellek (girdi depolaması hariç). Makale özeti Oxford Spires'ta iki hatanın da önceki en iyi sonuca göre yaklaşık %40 azaldığını söylüyor. [RESMÎ — README; bağımsız doğrulama bulunamadı]

## Kurulum / kullanım

```bash
conda create -n abot-recon python=3.11 -y
conda activate abot-recon

pip install torch==2.5.1 torchvision==0.20.1 \
  --index-url https://download.pytorch.org/whl/cu121
pip install -e .

python demo.py \
  --image-dir examples/images \
  --output-dir outputs/demo \
  --attention-backend auto \
  --no-loop-closure

python scripts/export_reconstruction_ply.py \
  --poses outputs/demo/camera_poses.npy \
  --points outputs/demo/local_points.pt \
  --colors outputs/demo/colors.pt \
  --output outputs/demo/reconstruction.ply \
  --bev-output outputs/demo/trajectory_bev.png
```

Denetim noktası ilk çalıştırmada Hugging Face'ten (`acvlab/ABot-Recon`) indirilir. İsteğe bağlı hızlandırma: FlashInfer ve cuRoPE. İnce ayar kodu `train`, değerlendirme protokolleri `eval` dalında.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Uzun bir videodan kamera yörüngesi ve kaba sahne nokta bulutu çıkarmak; SLAM / fotogrametri öncesi hızlı önizleme; sabit bellekli akış mimarisini incelemek; araştırma ve eğitim amaçlı kullanım.
- **İşe yaramaz / sınırlar:**
  - **"Her görseli kullanıma hazır 3B varlığa çevirir" ifadesi yanıltıcı.** Girdi tek görsel değil sıralı video kareleridir; çıktı nokta bulutu ve pozlardır. Oyun ya da render için kullanılabilir bir model elde etmek ayrıca ağ çıkarma, temizleme ve dokulama gerektirir; depo bunları yapmaz. [RESMÎ — README'nin çıktı listesi]
  - **Ağırlıklar ticari kullanılamaz.** `MODEL_LICENSE.md` ağırlıkların CC BY-NC 4.0 olduğunu, kod lisansının ağırlıklara ticari hak vermediğini ve ticari kullanımın ilgili tüm hak sahiplerinden yazılı izin gerektirdiğini söyler; yeniden dağıtımda Pi3 ağırlıklarıyla gelen ek kısıtlar da korunmalıdır. Buna karşılık Hugging Face model kartının lisans etiketi `apache-2.0` yazıyor. Depodaki açık metin esas alınmalı. [ÇELİŞKİLİ — MODEL_LICENSE.md ile Hugging Face etiketi]
  - Ayrı bir "Model Usage Guidelines" belgesi çıktıların kullanımına ek kısıtlar getirir (yürürlükteki mevzuata uyum, başkalarının haklarını ihlal etmeme vb.); kullanmadan önce okunmalıdır.
  - Hız ve bellek rakamları sunucu sınıfı kartta (H100) ve düşük çözünürlükte (504×280) ölçülmüş; tüketici kartındaki performans README'de yok. Bir üçüncü taraf haber, basın duyurusunda geçen daha eski bir kart adıyla ölçümün yapıldığı kartın farklı olduğuna dikkat çekiyor. [3. TARAF]
  - "Tepe bellek benzerlerinin üçte biri" karşılaştırması README metninde ve makale özetinde sayısal olarak geçmiyor (README'de yalnızca 6,71 GiB ve bir karşılaştırma grafiği var); bu kayıtta doğrulanamadı. [3. TARAF — doğrulanmadı]
  - Yalnızca Linux + CUDA hedeflenmiş; Windows ve macOS için yönerge yok.
  - Yerel pozların zincirlenmesi doğası gereği kayma biriktirir; aynı yere dönülen sahnelerde döngü kapama açılmadıkça yörünge kapanmayabilir. [TAHMİN — yöntemden çıkarım]
  - Görece yeni araştırma kodu: depo 27.08.2026'da açılmış, ana dalda son commit 14.10.2026; sürüm (release) etiketi yok.

## Alternatifler

- Pi3 — ABot-Recon'un üzerine kurulduğu temel model (lisans bu kayıtta doğrulanmadı; ABot-Recon lisansı "üst akış Pi3 ağırlıklarıyla gelen ek kısıtlar"dan söz ediyor).
- DUSt3R, VGGT ailesi — poz gerektirmeyen ileri beslemeli 3B yeniden kurma modelleri (lisans bu kayıtta doğrulanmadı).
- COLMAP — klasik, eniyileme tabanlı fotogrametri; akış hâlinde değil toplu çalışır (lisans bu kayıtta doğrulanmadı).
- ABot-Recon-Axera (AXERA-TECH) — modelin AX650N NPU'ya topluluk uyarlaması (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Videodan mekân ölçümü, harita ya da 3B sahne önizlemesi gerektiren araştırma ve hobi projelerinde kullanılabilir; ticari bir ürüne gömülecekse ağırlık lisansı engeldir ve çıktı doğrudan 3B varlık değildir.

## Keşif kaynağı

Instagram gönderisi (@simplifyinai), 07.11.2026; 29.11.2026'da okundu. Gönderideki teknik iddialar (düz RGB videodan akış hâlinde 3B yeniden kurma, 12 karelik pencere, 10.000+ kare) README ile örtüşüyor; "her görseli kullanıma hazır 3B varlığa çevirir" ifadesi README ile uyuşmuyor ve "belleğin üçte biri" karşılaştırması README'de doğrulanamadı.

## Kaynaklar

- [ABot-Recon GitHub README](https://raw.githubusercontent.com/amap-cvlab/ABot-Recon/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/amap-cvlab/ABot-Recon/main/LICENSE) — Apache-2.0 (kod) [RESMÎ]
- [MODEL_LICENSE.md](https://raw.githubusercontent.com/amap-cvlab/ABot-Recon/main/MODEL_LICENSE.md) — ağırlıklar CC BY-NC 4.0 [RESMÎ]
- [MODEL_USAGE_GUIDELINES.md](https://raw.githubusercontent.com/amap-cvlab/ABot-Recon/main/MODEL_USAGE_GUIDELINES.md) [RESMÎ]
- [Commit akışı](https://github.com/amap-cvlab/ABot-Recon/commits/main.atom) — son commit 14.10.2026 [RESMÎ]
- [Hugging Face model kartı](https://huggingface.co/acvlab/ABot-Recon) — lisans etiketi apache-2.0 [RESMÎ]
- [Makale: Revisiting Local Context for Long-Horizon Streaming 3D Reconstruction (arXiv 2608.27529)](https://arxiv.org/abs/2608.27529) [RESMÎ]
- [Proje sayfası](https://amap-cvlab.github.io/ABot-Recon-html/) [RESMÎ]
- [AlphaSignal haberi](https://alphasignal.ai/news/amap-s-abot-recon-rebuilds-3d-worlds-from-live-video-using-under-7gb) — yalnızca arama özeti okundu [3. TARAF]
- [TechNode haberi](https://technode.com/2026/08/31/alibabas-amap-open-sources-3d-reconstruction-model-using-12-frames/) — yalnızca arama özeti okundu [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
