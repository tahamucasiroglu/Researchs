# Unlimited SVG Works (baidu/Unlimited-SVG)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: yeni (ilk sürüm 01.12.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/baidu/Unlimited-SVG](https://github.com/baidu/Unlimited-SVG) · model: [huggingface.co/baidu/Unlimited-SVG](https://huggingface.co/baidu/Unlimited-SVG) |
| Kategori | Görsel işleme (raster görseli düzenlenebilir SVG vektöre çevirme) |
| Lisans | MIT (kod deposu ve Hugging Face model ağırlıkları) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · x86-64 Linux, NVIDIA GPU (BF16 destekli), `uv`; ağırlık dosyası ≈6,7 GB; denemek için Hugging Face Spaces demosu |
| Popülerlik | ≈1,7k yıldız, 120 fork (02.12.2026); Hugging Face'te ≈1,1k beğeni |

## Ne yapar

Fotoğraf, ekran görüntüsü, çizim, diyagram ya da CAD görselini, katmanlı ve düzenlenebilir bir SVG dosyası olarak "yeniden çizer". Klasik iz sürme (tracing) araçları pikselleri renk bölgelerine ayırırken bu model, görseli bir dil modeli gibi okuyup doğrudan SVG kodu üretir. Örnek: bir akış diyagramının PNG ekran görüntüsünü verirsin; çıktı `output.svg` olur, kutular ve oklar ayrı şekiller, üzerindeki küçük yazılar da korunmuş olarak gelir ve Inkscape / Figma'da düzenlenebilir. [RESMÎ — README; yazıların `<text>` öğesi olarak yazılması 3. TARAF haberlerinde geçiyor]

## Ne çözer (ne için yazıldı)

Karmaşık bir görselin tam SVG'si çoğu zaman 10.000 token'ı aşar; büyük modellerle bu uzunlukta çıktı yavaş ve pahalıdır. Unlimited SVG bunu yerelde çalışabilen küçük bir modelle, büyük kapalı API'lere gerek kalmadan yapmayı hedefler. Baidu ERNIE çok kipli ekibi yayımlamıştır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **DeepSeek-OCR** üzerine kuruludur. Giriş tarafında DeepEncoder, 2048 × 2048 görseli yalnızca 1024 görsel token'a sıkıştırır; README bu sırada küçük yazı, ince çizgi ve kesin koordinat gibi ayrıntıların korunduğunu söyler.
- Çözme tarafında karışık uzmanlar (MoE) mimarisi token başına yalnızca ≈0,5 milyar parametreyi etkinleştirir; toplam parametre ≈3,3 milyardır. [3. TARAF — toplam parametre sayısı haberlerden]
- Görsel, en-boy oranı korunarak uzun kenarı 2048 piksele getirilir ve gri bir 2048 × 2048 tuvale ortalanır (parçalara bölünmez); saydam pikseller önce beyaza oturtulur.
- Çıktı için `max_new_tokens=30000` kullanılır; ham metinden `<svg>…</svg>` bloğu ayıklanıp XML olarak doğrulanır, tamamlanmamışsa hata verir.
- Sıcaklık ayarı: CAD, diyagram, grafik için düşük (0–0,3), doğal sahne ve fotoğraf için daha yüksek (0,5–0,8).
- "Gerçek zamanlı üretim" ve küçük yazıyı koruma iddiaları geliştiricinindir; README'de sayısal hız ya da doğruluk ölçümü yok, bağımsız ölçüm bulunamadı.

## Kurulum / kullanım

README iki yol verir: `transformers` ile tek seferlik betik ya da vLLM sunucusu. `transformers` yolu (README'deki gibi; `infer_hf.py` içeriği README'de):

```bash
uv venv .venv-svg-hf --python 3.12
uv pip install --python .venv-svg-hf/bin/python \
  torch==2.6.0 torchvision==0.21.0 transformers==4.46.3 tokenizers==0.20.3 \
  safetensors==0.8.0 pillow==13.0.0 einops==0.8.2 addict==2.4.0 \
  easydict==1.14 accelerate==1.16.0 requests==2.34.2 \
  huggingface_hub==0.36.0

CUDA_VISIBLE_DEVICES=0 .venv-svg-hf/bin/python infer_hf.py /path/to/image.png
```

İlk çalıştırmada ağırlıklar Hugging Face önbelleğine iner. vLLM yolu, kurulu vLLM paketindeki bir işlemci dosyasını betikle yamalamayı da içerir. Kurulum yapmadan denemek için [Hugging Face Spaces demosu](https://huggingface.co/spaces/akhaliq/Unlimited-SVG-ZeroGPU) var.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Logo, ikon, diyagram, grafik, arayüz ekran görüntüsü ve çizimleri düzenlenebilir vektöre çevirmek; yazı içeren görsellerde iz sürme araçlarının bozduğu metni korumak; vektör üretim boru hatlarını yerelde kurmak.
- **İşe yaramaz / sınırlar:**
  - **VRAM gereksinimi README'de yazmıyor.** BF16 ağırlık dosyası ≈6,7 GB; 30.000 token'a varan çıktı için ek bellek gerekir; en az 12–16 GB VRAM'li bir NVIDIA kartı makul başlangıç sayılabilir. [TAHMİN]
  - Yalnızca x86-64 Linux + NVIDIA için belgelenmiş; Windows, macOS ve AMD için resmî yol yok.
  - "Tek komut" değildir: sanal ortam, sabitlenmiş paket sürümleri ve README'deki betiğin dosyaya kaydedilmesi gerekir.
  - Fotoğraflarda sonuç gerçek görüntünün birebir vektörü değil, modelin yeniden çizimidir; karmaşık sahnelerde tekrar döngüsü ve tamamlanmamış SVG olabilir (README sıcaklık ayarını bunun için önerir).
  - `trust_remote_code=True` ile çalışır: model deposundaki Python kodu bilgisayarında çalıştırılır; yalnızca resmî `baidu/Unlimited-SVG` deposundan indir. [TAHMİN — genel güvenlik değerlendirmesi]
  - Çok yeni proje: depo 25.11.2026'da açılmış, ilk duyuru 01.12.2026; 20 açık issue. Kalite iddiaları henüz topluluk tarafından sınanmadı.
  - Başkasına ait logo ya da çizimi vektöre çevirmek telif ve marka haklarını değiştirmez.

## Alternatifler

- VTracer, Potrace — klasik renk bölgesi / kontur iz sürme; hızlı, GPU gerektirmez, yazıyı metin olarak tanımaz (lisans bu kayıtta doğrulanmadı).
- SVGcode (tomayac/SVGcode) — tarayıcıda çalışan Potrace tabanlı dönüştürücü (lisans bu kayıtta doğrulanmadı).
- Ideogram Vector gibi ticari API'ler — açık ağırlık yok, ücretli (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Ekran görüntüsünden düzenlenebilir diyagram, arayüz taslağı ya da logo vektörü üretmesi gereken tasarım ve belge otomasyonu projelerinde yerel bir dönüşüm adımı.

## Keşif kaynağı

Instagram gönderisi (@gitfinds.si), 01.12.2026; depo adı açıklamada yok, videodaki README başlığı ("Unlimited SVG Works", alt başlık "Trace On — Projection of Visual Worlds into SVG-Anything") web aramasıyla Baidu'nun deposuna eşlendi. 02.12.2026'da okundu. Gönderideki iddialar (her görseli düzenlenebilir SVG'ye çevirme, 2048 px, küçük yazıyı koruma, GPU'da yerel çalışma) README ile uyuşuyor; "tek komut" ifadesi ise kurulum adımlarını küçümsüyor.

## Kaynaklar

- [Unlimited-SVG GitHub README](https://raw.githubusercontent.com/baidu/Unlimited-SVG/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/baidu/Unlimited-SVG/main/LICENSE) — MIT [RESMÎ]
- [Hugging Face model kartı](https://huggingface.co/baidu/Unlimited-SVG) — `license: mit`, ağırlık dosyası ≈6,7 GB [RESMÎ]
- [Proje blogu](https://unlimited-svg.github.io/) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [Commit akışı](https://github.com/baidu/Unlimited-SVG/commits/main.atom) — son commit 01.12.2026 [RESMÎ]
- [Pandaily haberi](https://pandaily.com/baidu-unlimited-svg-open-source-image-to-vector) · [i10x haberi](https://i10x.ai/news/baidu-ernie-unlimited-svg-open-source-image-to-svg-model-tested) — toplam parametre ve metin öğesi bilgisi [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
