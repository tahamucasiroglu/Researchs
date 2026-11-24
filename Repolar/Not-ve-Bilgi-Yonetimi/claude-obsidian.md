# claude-obsidian (AgriciDaniel/claude-obsidian)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif (v3.0.1)

| Künye | |
|---|---|
| Bağlantı | [github.com/AgriciDaniel/claude-obsidian](https://github.com/AgriciDaniel/claude-obsidian) |
| Kategori | Not ve bilgi yönetimi (yapay zekâ destekli "ikinci beyin") |
| Lisans | MIT |
| Ücret | Ücretsiz; Claude (ya da diğer ajan) kullanımı kendi aboneliğinden |
| Yerel mi | Yerel, düz Markdown dosyaları · Python 3.11+, güncel Claude Code (ya da Agent Skills destekleyen başka araç), Obsidian (isteğe bağlı) · Windows'ta kasaya yazan işler WSL içinde |
| Popülerlik | ≈16,7k yıldız (Kasım 2026) |

## Ne yapar

`inbox/` klasörüne makale, video deşifresi, araştırma ya da kendi notunu atarsın; Claude okur, kaynağını gösteren özet notlar yazar, notlar arasında bağlantılar ve "içerik haritaları" kurar, hepsini Obsidian'ın grafik görünümünde gezilebilen tek bir bilgi ağına dizer. Sonra "X hakkında ne biliyorum?" diye sorarsın; kasadaki notlardan, kaynak göstererek cevap verir. Örnek: dağınık 30 araştırma notunu at → konu başlıklarına ayrılmış, birbirine bağlı bir wiki.

## Ne çözer (ne için yazıldı)

Okunan şeylerin unutulup dağılması. Andrej Karpathy'nin "LLM Wiki" fikri: yapay zekâ kara kutu bir veritabanı değil, insanın okuyup denetleyebildiği bir wiki tutsun.

## Nasıl çalışır

15 beceri (çekirdek: `wiki`, `wiki-ingest`, `wiki-query`, `save`, `wiki-lint`; ek: `autoresearch`, `canvas`, `wiki-retrieve`…), 3 salt okunur ajan (`wiki-ingest`, `wiki-lint`, `verifier`). Kasaya yalnız "işlem çekirdeği" yazar: değiştirmeden önce notun özetini (hash) alır, bütün değişiklikleri tek işlemde yazar, yarıda kesilirse günlükten kurtarır; sen o sırada notu değiştirdiysen üstüne yazmaz. `wiki-lint` kopuk bağlantı, yetim sayfa, eksik üst bilgi ve boş bölüm bulur. Dosyalama kipleri: Genel, LYT (içerik haritaları), PARA (Projeler / Alanlar / Kaynaklar / Arşiv), Zettelkasten. [RESMÎ — README]

## Kurulum / kullanım

```bash
claude plugin marketplace add AgriciDaniel/claude-obsidian
claude plugin install claude-obsidian@agricidaniel-claude-obsidian
# kasa klasöründe `claude` başlat, sonra:
/claude-obsidian:wiki          # kasayı kur (önce önizleme gösterir)
/claude-obsidian:wiki-ingest   # inbox/ → bağlantılı notlar
/claude-obsidian:wiki-query    # notlardan kaynaklı cevap
/claude-obsidian:save          # iyi bir cevabı not olarak sakla
/claude-obsidian:wiki-lint     # sağlık denetimi
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Dağınık araştırma notları, okuma listesi, bir konuyu öğrenirken not biriktirmek; çıktı düz Markdown olduğu için yapay zekâsız da okunur.
- **İşe yaramaz / sınırlar:** PDF/EPUB'ın yalnız üst bilgisini alır (metin çıkarma yok); web sayfası çekmek ve OCR için ayrı araç gerekir; doğruluk denetçisi değildir; yedeğin yerine geçmez; kilit yalnız aynı makinedeki uyumlu yazarlar için çalışır; Windows'ta WSL gerekir.

## Alternatifler

- Obsidian Smart Connections — notlar arası anlamsal bağlantı eklentisi.
- Khoj (açık kaynak), Google NotebookLM (bulut) — notlara soru sorma.
- Logseq — açık kaynak, bağlantılı not uygulaması.
- Elle düzen: Markdown + klasör README zinciri + Claude Code (bu depodaki gibi).

## Projelerle ilgisi

Araştırma notlarını konu konu ayrıştırma işini otomatikleştirebilecek bir araç; elle tutulan README zinciri düzeninin otomatik karşılığı.

## Keşif kaynağı

Instagram gönderisi (@aiwithbibek), 24.11.2026.

## Kaynaklar

- [claude-obsidian GitHub README](https://github.com/AgriciDaniel/claude-obsidian) [RESMÎ]
- [Obsidian](https://obsidian.md) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
