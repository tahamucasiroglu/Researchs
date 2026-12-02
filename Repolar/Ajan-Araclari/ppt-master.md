# PPT Master (hugohe3/ppt-master)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/hugohe3/ppt-master](https://github.com/hugohe3/ppt-master) · [Örnekler](https://hugohe3.github.io/ppt-master-examples/) |
| Kategori | Ajan araçları (kodlama ajanına belgeden düzenlenebilir PowerPoint ürettiren beceri) |
| Lisans | MIT (isteğe bağlı PDF dönüştürücüsü PyMuPDF: AGPL-3.0) |
| Ücret | Ücretsiz; model, görsel üretimi ve isteğe bağlı bulut ses hizmetleri kendi hesabından |
| Yerel mi | İş akışı yerelde çalışır; içeriği üreten yapay zekâ modeli (ve seçilirse görsel arama/üretim, seslendirme) bulut hizmeti · Python 3.10–3.14; eski belge biçimleri için Pandoc |
| Popülerlik | ≈81,9k yıldız, ≈6,4k fork (02.12.2026) |

## Ne yapar

Bir PDF, Word belgesi, web sayfası ya da yapıştırılan metinden, şablon doldurmak yerine sayfa sayfa tasarlanmış ve PowerPoint'te **yerel nesneler** olarak düzenlenebilen bir `.pptx` sunum üretir: gerçek şekiller ve bağlayıcılar, istenirse "Verileri Düzenle" ile açılan gerçek grafik ve tablolar, düzenlenebilir formüller, geçişler/animasyonlar, konuşmacı notlarından üretilen sesli anlatım. Örnek: kaynak raporu `projects/q3-report/sources/report.pdf` altına koyup ajana "Bu PDF'ten bir sunum hazırla" dersin; ajan önce şablon, biçim (16:9) ve sayfa sayısını onaylatır, sonra içeriği analiz edip `exports/` altına düzenlenebilir sunumu yazar. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Yapay zekâ ile üretilen slaytların çoğu zaman düz görsel ya da tek tip şablon olarak çıkması ve sonradan PowerPoint'te düzenlenememesi. Geliştirici, sunum inceleyip düzenleyen biri olarak çıktının PowerPoint'te birinci sınıf nesne olarak kalmasını hedeflediğini yazıyor. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README ve belgeler]

- Bağımsız bir uygulama değil, ajan yeteneği olan herhangi bir araçta (Claude Code, Codex CLI, Gemini CLI, Cursor, Copilot, Cline vb.) çalışan bir iş akışıdır ("skill", `skills/ppt-master/SKILL.md`) + Python betikleri.
- Akış: kaynak dönüştürme → içerik analizi ve argüman yapısı → sayfa sayfa tasarım (SVG olarak) → SVG'den PowerPoint'in DrawingML nesnelerine dışa aktarma. Grafik ve tablolar varsayılan olarak düzenlenebilir şekil; `--native-charts-and-tables` ile veriye bağlı gerçek Chart/Table nesneleri ayrı bir dosyaya yazılır.
- Diğer yollar: referanslardan marka/düzen şablonu çıkarmak, var olan bir `.pptx`'i tasarımını koruyarak yeni içerikle doldurmak, bitmiş desteye geçiş/animasyon/anlatım eklemek.
- Görseller: ajanın kendi görsel aracı ya da `image_gen.py` (sağlayıcı anahtarıyla) veya `image_search.py` (anahtarsız Openverse / Wikimedia Commons; anahtar verilirse Pexels / Pixabay); atıf gerektiren görsele küçük kaynak satırı eklenir.
- Anlatım: konuşmacı notları varsayılan olarak `edge-tts` ile seslendirilip PPTX'e gömülür; PowerPoint'ten senkronlu MP4 alınabilir. İsteğe bağlı bulut sağlayıcılarla (ElevenLabs, MiniMax, Qwen, CosyVoice, OpenAI) klonlanmış ses kullanılabilir.

## Kurulum / kullanım

```bash
git clone https://github.com/hugohe3/ppt-master.git
cd ppt-master
pip install -r requirements.txt

# Ya da yalnız beceri dosyaları (sonra kurulu klasörde yine pip install -r requirements.txt)
npx skills add hugohe3/ppt-master
# Claude Code içinde:
/plugin marketplace add hugohe3/ppt-master
/plugin install ppt-master@ppt-master
```

Sonra klasörü ajan aracında açıp sohbete yaz: `Please create a PPT from projects/q3-report/sources/report.pdf`. Güncelleme: `python3 skills/ppt-master/scripts/update_repo.py`. Windows için ayrı adım adım kurulum rehberi var (`docs/windows-installation.md`).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Rapor, makale ya da notlardan sonradan elle düzeltilecek bir sunum taslağı; kurumsal `.pptx` şablonunu koruyarak içerik doldurma; konuşmacı notlarından sesli sunum/video.
- **İşe yaramaz / sınırlar:**
  - **"Yerel" kısmen doğru:** İş akışı ve dışa aktarma yerelde, ama içeriği üreten büyük dil modeli bulutta çalışır; belge içeriği model sağlayıcısına gider. Varsayılan seslendirme aracı `edge-tts`, Microsoft'un çevrimiçi okuma hizmetini kullanır. [TAHMİN — edge-tts'in genel çalışma biçimi] Gizli belgede bu önemlidir.
  - **Maliyet:** README açıkça "yüksek token kullanımı bu çözümün bedeli" diyor; kalite modelin gücüne bağlı, ucuz modelle belirgin kalite farkı olduğunu ve tek seferde kusursuz deste beklenmemesi gerektiğini yazıyor.
  - README'deki model önerileri ve "sponsor" API aracılarının bağlantıları ortaklık (affiliate) bağlantısıdır; tarafsız öneri olarak okunmamalı.
  - PDF kaynak için kullanılan PyMuPDF AGPL-3.0'dır; onu içeren bir paketi yeniden dağıtırsan AGPL koşulları devreye girer (README uyarıyor).
  - Proje esas olarak tek geliştirici tarafından sürdürülüyor (README); yıldız sayısı çok yüksek ama bu bağımsız kalite ölçümü değil.

## Alternatifler

- Presenton — açık kaynak, yerel çalışabilen yapay zekâ sunum üreticisi (lisans bu kayıtta doğrulanmadı).
- python-pptx — PowerPoint dosyasını koddan üretmek için kütüphane; yapay zekâ içermez (lisans bu kayıtta doğrulanmadı).
- Gamma, Microsoft Copilot (PowerPoint) — ticari, bulut tabanlı sunum üretimi.

## Projelerle ilgisi

Rapor ya da araştırma çıktısını sunuma dönüştürmesi gereken projelerde, kodlama ajanının içinden düzenlenebilir `.pptx` üretmek için hazır bir iş akışı.

## Keşif kaynağı

Instagram gönderisi (@open.source.trend, 10.10.2026); gönderide depo adı yok, açıklamaya göre `hugohe3/ppt-master` olduğu belirlendi. 02.12.2026'da okundu. Gönderideki iddialar (herhangi bir belgeden şablon değil gerçek PowerPoint, yerel şekil/grafik/tablo, konuşmacı notlarından sesli anlatım) README ile örtüşüyor; "yerel çalışır" iddiası ise yalnız iş akışı için geçerli, model çağrıları bulutta.

## Kaynaklar

- [PPT Master GitHub README](https://raw.githubusercontent.com/hugohe3/ppt-master/main/README.md) [RESMÎ]
- [LICENSE](https://github.com/hugohe3/ppt-master/blob/main/LICENSE) — MIT [RESMÎ]
- [Getting Started (anlatım ve ses klonlama bölümleri)](https://github.com/hugohe3/ppt-master/blob/main/docs/getting-started.md) [RESMÎ]
- [Commit akışı](https://github.com/hugohe3/ppt-master/commits/main.atom) — son commit 01.12.2026 [RESMÎ]
- [Sürümler](https://github.com/hugohe3/ppt-master/releases) — v6.10.1 (30.11.2026); depo 10.12.2025'te açılmış [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
