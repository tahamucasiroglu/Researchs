# goofyfish (nilbuild/goofyfish)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (küçük, genç proje)

| Künye | |
|---|---|
| Bağlantı | [github.com/nilbuild/goofyfish](https://github.com/nilbuild/goofyfish) |
| Kategori | Oyun geliştirme (küçük tarayıcı oyunları koleksiyonu + yeni oyun üreten ajan becerisi) |
| Lisans | MIT |
| Ücret | Ücretsiz; yeni oyun üretmek için Claude Code kullanımı kendi hesabından |
| Yerel mi | Oyunlar tarayıcıda, kurulumsuz (goofyfish.com). Yeni oyun yapmak için yerelde Claude Code, Node ve pnpm |
| Popülerlik | ≈150 yıldız, 34 fork (29.11.2026) |

## Ne yapar

Tarayıcıda oynanan küçük, şakacı oyunlardan oluşan bir koleksiyon ve aynı üslupta yeni oyun ürettiren bir Claude Code becerisidir. Her oyunun kuralı aynı: tek girdi, tek çöp adam, öğrenmesi birkaç saniye, kurulum yok. Örnek (README'den): depoyu klonlayıp `claude` başlatır ve "make a goofyfish game where you keep a balloon in the air" yazarsın; Claude oyunu ev üslubunda klasik çöp adamla kurar, test eder, küçük resmini çizer; beğenince senin adına pull request açar ve birleştirilince oyun siteye girer. [RESMÎ — README]

İnceleme sırasında depoda `public/games/` altında 20 oyun dosyası vardı (29.11.2026).

## Ne çözer (ne için yazıldı)

Ajanla oyun üretiminde en sık görülen sorun dağınık, birbirine benzemeyen ve yarım çalışan çıktılardır. goofyfish kapsamı bilerek daraltır: sabit bir görsel dil, tek girdi ve hazır yapı taşları; böylece her yeni oyun "hep koleksiyonun parçasıymış gibi" durur. Katkı eşiğini de düşürür: kod bilmeyen biri bir cümleyle oyun önerip gönderebilir.

## Nasıl çalışır

[RESMÎ — README ve depodaki `.claude/skills/game/SKILL.md`]

- İyi bir goofyfish oyununun tarifi: tek girdi (dokun, basılı tut, kaydır ya da nişan al ve bırak); bir çöp adamın tek bir fiziksel iş yapması (zıplama, dizme, fırlatma, dengede durma); 3 saniyede oynamaya başlama, bir turun 3 dakikadan kısa sürmesi; 6 yaşındaki için de 40 yaşındaki için de eğlenceli olması.
- Her oyun **kendi kendine yeten tek bir HTML dosyasıdır** (`public/games/<slug>.html`): tam ekran bir `<canvas>`, ortak arayüz parçaları (geri bağlantısı, puan paneli, başlangıç ve bitiş kartları), `localStorage`'da tutulan en iyi skor. Sesler Web Audio ile sentezlenir, ses dosyası yoktur.
- Beceri yeni oyunu çalışan bir şablondan ("Keep Hopping") başlatır ve ortak parçaları (pozlanabilir çöp adam, titrek zemin, parçacıklar, ekran sarsıntısı, ses motoru) `snippets.js`'ten yeniden kullandırır; "kendi çöp adamını çizme" kuralı vardır.
- Beceri önce fikri netleştirir (fikir yoksa üç öneri sunar), var olan oyunlarla çakışmayı denetler ve özgünlük ister: mevcut ticari bir oyunun adı, karakterleri ya da bölümleri yeniden yapılmaz.
- Test kipleri: `?bot` ile oyun kendini "idare eder bir ilk kez oynayan" gibi oynar; `pnpm game:check` Playwright ile tarayıcıyı sürer. Küçük resim ve paylaşım görseli betiklerle üretilir.
- Site Astro + Tailwind ile kurulu.

"Çöp adam fiziği" bir fizik motoru değildir: oyunlar Canvas üzerinde elle yazılmış basit hareket kurallarıyla çalışır. [TAHMİN — beceri dosyasından çıkarım; her oyunun kaynağı tek tek okunmadı]

## Kurulum / kullanım

Oynamak için kurulum gerekmez: [goofyfish.com](https://goofyfish.com). Kendi oyununu yapmak için Claude Code, Node ve pnpm gerekir:

```sh
git clone https://github.com/nilbuild/goofyfish
cd goofyfish && pnpm install
claude
```

Sonra fikri yaz:

```
make a goofyfish game where you keep a balloon in the air
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Tek dosyalı, bağımlılıksız Canvas oyununun nasıl yazıldığını okumak; ajana dar ve tutarlı bir üslup dayatan beceri (skill) tasarımını örnek almak; çocuklara uygun kısa oyunlar; MIT lisansıyla bir oyunu alıp uyarlamak.
- **İşe yaramaz / sınırlar:**
  - Bir oyun motoru ya da genel amaçlı oyun üretici değildir; kapsam bilerek dardır (tek girdi, çöp adam, kısa tur). Farklı türde ya da görsel dilde oyun isteyen için uygun değil.
  - Yeni oyun akışı README'de yalnızca Claude Code için anlatılır; başka ajanlarla çalıştığına dair bir bilgi yok.
  - Akışın sonu ana depoya pull request açmaktır: oyunun siteye girmesi bakımcının onayına bağlıdır ve gönderilen oyun depo lisansıyla (MIT) herkese açık olur. Kendi sitende yayınlamak istiyorsan oyun dosyasını ayrıca barındırman gerekir. [TAHMİN — akıştan çıkarım]
  - Skorlar yalnızca tarayıcının `localStorage`'ında tutulur; README bir sunucu tarafından, hesaplardan ya da çevrimiçi sıralamadan söz etmiyor.
  - Çok genç ve tek bakımcılı: depo 15.11.2026'da açılmış, commit akışındaki 20 commit'in tamamı tek hesaptan, ≈150 yıldız, sürüm (release) yok.
  - README "Made with Claude Code" rozeti taşıyor; kodun büyük kısmı ajanla yazılmış olabilir, bağımsız kalite incelemesi bulunamadı. [TAHMİN]

## Alternatifler

- [OpenGame](opengame.md) — 25 şablon, 3B / dikey mini oyun, otomatik denge simülasyonu ve başsız oynama testiyle çok daha geniş (ve daha karmaşık) ajan oyun stüdyosu; Apache-2.0.
- [Estella](../3B-Grafik/estella.md) — ajanın sürdüğü 2B/3B oyun motoru; motor Apache-2.0, editör kapalı.
- Phaser, Kaboom / Kaplay — tarayıcı için 2B oyun kütüphaneleri; ajan becerisi içermez (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Web sitesine gömülecek küçük etkileşimli oyunlar ya da "bir cümleden oynanabilir şey" üreten ajan iş akışları için sade bir başvuru: sabit şablon + ortak parça kitaplığı + bot ile kendi kendini test.

## Keşif kaynağı

Instagram gönderisi (@githubsignals), 24.11.2026; 29.11.2026'da okundu. Gönderideki iddialar (çöp adamlı küçük tarayıcı oyunları koleksiyonu, tek girdili kısa oyunlar, metin istemiyle yeni oyun üretme) README ile örtüşüyor; "fizik üzerine kurulu" ifadesi bir fizik motoru değil, çöp adamın tek bir fiziksel iş yapması anlamındadır.

## Kaynaklar

- [goofyfish GitHub README](https://raw.githubusercontent.com/nilbuild/goofyfish/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/nilbuild/goofyfish/main/LICENSE) — MIT [RESMÎ]
- [Oyun becerisi (SKILL.md)](https://raw.githubusercontent.com/nilbuild/goofyfish/main/.claude/skills/game/SKILL.md) — ilk bölümü okundu [RESMÎ]
- [package.json](https://raw.githubusercontent.com/nilbuild/goofyfish/main/package.json) — Astro, Tailwind, Playwright [RESMÎ]
- [Commit akışı](https://github.com/nilbuild/goofyfish/commits/main.atom) — son commit 22.11.2026 [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/nilbuild/goofyfish) — oluşturulma 15.11.2026, yıldız ve fork sayısı [RESMÎ]
- [goofyfish.com](https://goofyfish.com) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
