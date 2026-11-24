# Astryx (meta/astryx)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: beta

| Künye | |
|---|---|
| Bağlantı | [github.com/meta/astryx](https://github.com/meta/astryx) · [belgeler](https://astryx.atmeta.com) |
| Kategori | Arayüz / tasarım sistemi (React) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Kütüphane (npm) · React 19+, CLI için Node.js 22.13+ |
| Popülerlik | ≈32,6k yıldız (Kasım 2026) |

## Ne yapar

Web arayüzü için hazır parça kutusu: düğme, tablo, form, menü, pencere, 150+ erişilebilir bileşen, 7 tema, karanlık mod, hazır şablonlar. Örnek: React ile bir yönetim paneli yazıyorsun; her düğmeyi sıfırdan çizmek yerine Astryx parçalarını kullanırsın, bütün sayfalar aynı görünür.

## Ne çözer (ne için yazıldı)

Meta içinde yıllardır kullanılan tasarım sistemi dışarı açıldı (kendi beyanı: 8 yıl, 13.000+ uygulama). Farkı yapay zekâ ajanlarını hedeflemesi: CLI'si ajan için rehberi `AGENTS.md` / `CLAUDE.md`'ye yazar, böylece Claude ya da Cursor kod yazarken doğru parçayı seçer.

## Nasıl çalışır

React 19 bileşenleri; stiller Meta'nın StyleX'iyle önceden derlenmiş CSS olarak gelir (derleme eklentisi gerekmez); temalar ayrı paketler (`@astryxdesign/theme-*`); bir bileşenin içini projene kopyalayıp ("swizzle") değiştirebilirsin. CLI bileşen belgesi, şablon, iskelet ve codemod verir. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `720c1745` sürümünde okundu. React dışı projelere de taşınabilecek asıl değer, **yapay zekâ ajanının tutarlı çıktı vermesini sağlayan yöntem**:

1. Bileşen başına tipli belge (`{Name}.doc.mjs`): ad, kategori, yap/yapma listesi, prop'lar, örnek; aynı dosyada kısa **yoğun** sürüm (ör. "action trigger w/ 4 variants, 3 sizes, loading state") modelin bağlamını az doldurmak için. [RESMÎ — kod]
2. Kademeli açılan CLI (`--dense`, `--index`, `--detail brief`): ajana önce dizin, ayrıntı gerekince; "ajan her baytı okur" ilkesi (`AGENTS.md`). [RESMÎ — kod]
3. Projenin `AGENTS.md` / `CLAUDE.md` dosyasına işaretli blok; sıra iş akışı → kurallar → başvuru; sürüm yükselince tazelenir. [RESMÎ — kod]
4. "Her sayfaya sıfırdan değil şablondan başla." [RESMÎ — kod]
5. Kısa kurallar + sona tek **öz denetim** satırı ("dosyayı yeniden oku, ham `<div>` / hex / px kalmasın"); kod yorumundaki ölçüm: kurallar tek başına koşuların ~%11–13'ünde ham CSS bırakıyor, öz denetim bunu ~4 kat azaltıyor. [RESMÎ — kod yorumu]
6. "Vibe test" bataryası: aynı istemler farklı sistemlere, beklenen bileşenler modelden saklı, kör değerlendirme, "kaçış" sayısı, 10 turluk bozulma testi (`internal/vibe-tests/README.md`). [RESMÎ — kod]

## Kurulum / kullanım

```bash
npm install @astryxdesign/core @astryxdesign/theme-neutral @stylexjs/stylex
npm install -D @astryxdesign/cli
npx @astryxdesign/cli init      # ajan rehberini AGENTS.md / CLAUDE.md'ye yazar
npx @astryxdesign/cli component --list
```

Next.js, Vite, Tailwind ve CDN kurulumları için `packages/core/README.md` hızlı başlangıç.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** React ile yeni web uygulaması, yönetim paneli, iç araç; yapay zekâyla tutarlı arayüz yazdırmak.
- **İşe yaramaz / sınırlar:** React dışı çatılar (Blazor, Avalonia, Vue, Svelte); beta olduğu için sürümler arası kırılma beklenir.

## Alternatifler

- shadcn/ui (MIT) — kopyala-yapıştır React bileşenleri.
- MUI, Chakra UI, Radix, Microsoft Fluent UI.

## Projelerle ilgisi

React ile yazılacak bir site ya da panelde ilk bakılacak hazır tasarım sistemlerinden biri; .NET arayüzlerine doğrudan uymaz.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh), 24.11.2026. Ekrandaki "license invalid" rozeti yalnız rozet hatası; depoda MIT lisans dosyası var.

## Kaynaklar

- [Astryx GitHub README](https://github.com/meta/astryx) [RESMÎ]
- [Astryx belgeleri](https://astryx.atmeta.com) [RESMÎ]
- İlgili: [JavaScript / TypeScript](../../Programlama/JavaScript-TypeScript/)

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
