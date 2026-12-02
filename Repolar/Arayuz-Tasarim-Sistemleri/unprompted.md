# /unprompted (mocasus/unprompted)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (çok yeni)

| Künye | |
|---|---|
| Bağlantı | [github.com/mocasus/unprompted](https://github.com/mocasus/unprompted) · [Canlı stüdyo](https://mocasus.github.io/unprompted/) |
| Kategori | Arayüz ve tasarım sistemleri (yapay zekâ kod ajanları için "anti-slop" tasarım kuralları ve hazır görsel yönler) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Node.js 20+; denetim araçları çevrimdışı ve npm bağımlılıksız; Claude Code, Codex, Cursor, Gemini CLI, Copilot vb. ajanlara beceri/eklenti olarak kurulur |
| Popülerlik | ≈510 yıldız, 4 fork (02.12.2026) |

## Ne yapar

Yapay zekâ kod ajanlarının kendi hâline bırakıldığında ürettiği "ortalama" arayüzü — mordan pembeye neon gradyanlar, parlayan bulanık küreler, üç özdeş gölgeli kart, düşük kontrastlı gri formlar, mobilde taşan tablolar, her satırı anlatan kod yorumları — engelleyen bir beceri (skill) paketi ve denetim araçları setidir. Örnek (README'deki karşılaştırmadan): aynı "kahve kavurucusu mağaza sayfası" isteği paketsiz verildiğinde neon küreler ve uydurma "%10.000" istatistik kartları çıkıyor; paket + `atelier` arketipi ile sıcak krem zeminli, serif yazılı, sahte rakamsız bir sayfa çıkıyor. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Ajanla hızlı arayüz üretirken her projenin aynı "yapay zekâ yapmış" görünümüne kaymasını, erişilebilirlik hatalarını (odak halkası yok, kontrast yetersiz) ve şişkin kod yorumlarını hem yazım sırasında kurallarla hem de sonradan otomatik denetimle önlemek. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **7 beceri, 40 kural (`U-01`–`U-40`):** `unprompted` (çekirdek kurallar, 3 önem düzeyi, yanıt sonunda zorunlu "UNPROMPTED DELIVERY GATE"), `-direction` (görsel yön), `-ui`, `-copywriting` (somut başlık, dürüst metrik), `-a11y` (WCAG 2.2 kontrast, `:focus-visible`, klavye sırası), `-mobile` (320 px'ten akışkan yerleşim, 44 px dokunma hedefi, tabloyu mobilde listeye çevirme), `-code` (ASCII afiş yorumları, satır satır anlatım, emojili log temizliği).
- **İki kip:** `during` yazarken yönlendirir; `after` önce mevcut kodu `[U-xx] dosya:satır` biçiminde denetler, onay bekler, sonra düzeltir.
- **Görsel yön:** Kendi `DESIGN.md`'n, bir web sayfasından çıkarılan `DESIGN.md` ya da 6 hazır, WCAG'e göre doğrulanmış arketip (`atelier`, `ledger`, `press`, `instrument`, `nordic`, `brutalist`); CSS değişkenleri, Tailwind CSS v4 `@theme` veya shadcn/ui token'ları olarak dışa aktarılır.
- **Deterministik araçlar:** 25 kurallı `slop-audit` tarayıcısı (40 kuralın otomatik denetlenebilen kısmı), `fix` otomatik düzeltici, tonu koruyarak erişilebilir renk öneren `contrast` denetleyicisi, Git pre-commit kancası, GitHub Action ve 5 araçlı stdio MCP sunucusu.

## Kurulum / kullanım

```bash
# Etkileşimli kurucu (yüklü ajanları algılar)
npx github:mocasus/unprompted
# ya da skills.sh dizininden
npx skills add mocasus/unprompted

# Claude Code içinde
/plugin marketplace add https://github.com/mocasus/unprompted
/plugin install unprompted@unprompted

# Denetim ve araçlar
npx github:mocasus/unprompted audit ./src --strict
npx github:mocasus/unprompted fix ./src --dry-run
npx github:mocasus/unprompted init-design --archetype ledger --format tailwind
npx github:mocasus/unprompted contrast --fg "#8e96a4" --bg "#f6f3ec"
npx github:mocasus/unprompted init-hook
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ajanla açılış sayfası, panel, mağaza arayüzü üretirken tutarlı ve "şablon kokmayan" bir görünüm istemek; tasarım sistemi olmayan küçük projelerde hazır arketiple başlamak; CI'da kontrast ve klişe denetimi; kuralları tek dosya (`unprompted.md`) olarak sohbet arayüzüne vermek.
- **İşe yaramaz / sınırlar:**
  - **Çok genç:** Depo 29.11.2026'da açılmış; üç günde v2.0.0'dan v3.1.0'a kadar çok sayıda sürüm çıkmış, commit akışı tek geliştiriciden. Kurallar ve CLI hızla değişebilir.
  - **Sayılar:** "40 kural" ajan için yazılı kural sayısı; otomatik linter 25 kural denetliyor (gönderideki "40 kural + linter" anlatımı bunu ayırmıyor).
  - `npx github:mocasus/unprompted` her çalıştırmada depodaki güncel kodu indirip çalıştırır; sabit bir sürüm etiketine (`@v3.1.0` gibi) bağlamadan CI'da kullanmak tedarik zinciri riski taşır. [TAHMİN — genel güvenlik değerlendirmesi]
  - "Slop" tanımı bir zevk tercihidir; arketipler belirli bir estetiği (editoryal serif, sade palet) öne çıkarır, marka kılavuzu olan projede kendi `DESIGN.md`'n gerekir.
  - Before/after görselleri geliştiricinin kendi örnekleri; bağımsız karşılaştırma bulunamadı. [TAHMİN]

## Alternatifler

- [Astryx](astryx.md) — Meta'nın React tasarım sistemi; ajanlar için rehber yazan CLI'ı var (bu katalogda, MIT).
- [unslop-anything](../Ajan-Araclari/unslop-anything.md) — aynı amaçlı ajan becerisi + 33 kurallı çevrimdışı dedektör; görsel yön/arketip yerine inceleme ve puanlamaya odaklı (bu katalogda, MIT).
- shadcn/ui — hazır bileşenler ve tema token'ları (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Yapay zekâ ajanıyla web arayüzü yazılan projelerde tasarım yönü (`DESIGN.md`) ve commit öncesi kontrast/klişe denetimi için hazır bir başlangıç.

## Keşif kaynağı

Instagram gönderisi (@aiwithbibek, 01.12.2026); 02.12.2026'da okundu. Gönderideki iddialar (Claude Code/Codex/Cursor için ücretsiz beceri paketi, 40 kural, 6 stil ya da kendi `DESIGN.md`'n, bağımlılıksız linter, kontrast denetleyici, pre-commit kancası, MCP sunucusu, iki günlük proje) README ile örtüşüyor; yalnızca otomatik linterin 40 değil 25 kural denetlediği ayrımı gönderide yok.

## Kaynaklar

- [/unprompted GitHub README](https://raw.githubusercontent.com/mocasus/unprompted/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/mocasus/unprompted/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/mocasus/unprompted/commits/main.atom) — son commit 02.12.2026 [RESMÎ]
- [Sürümler](https://github.com/mocasus/unprompted/releases) — v2.0.0 (29.11.2026) → v3.x (01–02.12.2026) [RESMÎ]
- [Canlı stüdyo](https://mocasus.github.io/unprompted/) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
