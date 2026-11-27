# klad (klad-app/klad)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif (erken dönem; 1.0.0 sürümü 26.11.2026, aynı gün 1.0.2)

| Künye | |
|---|---|
| Bağlantı | [github.com/klad-app/klad](https://github.com/klad-app/klad) |
| Kategori | Ajan araçları (kodlama ajanıyla ortak kullanılan 2B boyama ve animasyon uygulaması) |
| Lisans | Kaynağı açık ama **açık kaynak değil**: PolyForm Internal Use 1.0.0 + ek izinler ve şirket sınırı; dosya biçimi, CLI başvurusu, ajan skill'leri ve `klad-client` MIT |
| Ücret | Kaynaktan derleyip kişisel kullanım ücretsiz; yıllık cirosu 500.000 avronun altındaki şirket içinde de ücretsiz; 500.000 avro ve üstündeki şirketlerde kişi başı yıllık abonelik; imzalı hazır Mac uygulaması ücretli (fiyat bu kayıtta doğrulanmadı) |
| Yerel mi | Yerel · macOS (asıl hedef, kalem basıncı ve eğimi); Linux ve Windows'ta kaynaktan derlenir · çizim CPU'da üretilir (GPU yalnızca ekrana basar); donanım gereksinimi README'de belirtilmemiş |
| Popülerlik | ≈346 yıldız, 24 fork (27.11.2026) |

## Ne yapar

İnsanla kodlama ajanının aynı çizim üzerinde birlikte çalıştığı bir 2B boyama ve animasyon uygulaması. Sen editörde kalemle çizersin; ajan (Claude Code, Codex, MCP konuşan herhangi bir istemci) aynı çizime `klad` komut satırıyla, aynı fırçalarla boyar ve iki taraf birbirinin darbelerini anında görür. İçinde görüntü üreten bir model yoktur: ne çizileceğine ajan karar verir, klad yalnızca fırça, katman ve zaman çizelgesi sağlar. [RESMÎ — README]

Örnek: ajana "han için bir fener çiz, soldan aydınlatılmış, kendi katmanında" dersin; ajan `klad stroke art.klad l4 --brush oil --path '...'` gibi komutlarla darbe darbe boyar. Bir yaprak kötü durduysa görseli baştan ürettirmezsin; o darbeyi seçip rengini, kalınlığını ya da yolunu değiştirirsin (`klad set art.klad c4:s12 size=3.5 color=#3355aa`). [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Görüntü üreticiler piksel verir; beğenmediğin yeri düzeltmenin tek yolu yeniden üretmektir. klad her darbeyi ve dolguyu veri olarak saklar (yol, basınç, fırça, renk), böylece saatler sonra bile tek bir darbe düzenlenebilir. Oyun varlıkları (eşya, karakter, arka plan, kare kare animasyon, piksel sanatı) hedeflenmiş; tasarım belgesi uygulamayı "önce ajanlar, sonra insanlar için" diye tanımlıyor. [RESMÎ — README, docs/DESIGN.md]

## Nasıl çalışır

[RESMÎ — README, docs/DESIGN.md]

- Çizim, diskte sıradan dosyalardan oluşan bir klasördür (`.klad` paketi). Editör ve CLI aynı klasör üzerinde çalışır; karşı tarafın değişikliği dosya izleme (`notify`) ile yakalanır. Hesap gerekmez; bir düzenleme yalnızca ilgili dosyaları değiştirdiği için çizimler git'te tutulabilir.
- Katman, cel, vektör düğümü ve tek tek darbelerin kimliği vardır (`c4:s12` gibi). Ajan darbeleri JSON olarak okur, adresle değiştirir, toplu düzenlemeyi JSON "op" satırlarıyla uygular; sonucu PNG olarak render edip bakar.
- Ajanın darbeleri kendisine ait diye işaretlenir; her değişiklik ortak geçmişte bir adımdır ve geri alınabilir. İnsan tuvale not iğneleyebilir ya da seçim yapabilir, ajan ikisini de okur.
- Animasyon: zaman çizelgesi, onion skin, klipler, anahtar çizimlerden ara kare üretimi (`klad inbetween`), yay denetimi (`klad arcs --check`), IK'lı kemikler (önizleme aşamasında).
- Piksel sanatı: palete bağlı tam pikseller, döşemeler, palet varyantları, Aseprite içe/dışa aktarma, `klad check` ile hata denetimi. Ajan sprite'ı metinden (piksel başına bir karakter) çizer.
- Dışa aktarma: PNG, JPEG, WebP, TIFF, katmanlı PSD, PDF, SVG, video, sprite sheet, GIF, Godot `SpriteFrames` / `TileSet`.
- Ajan tarafı: üç skill (`klad skill`, `klad skill drawing`, `klad skill pixel`) ve stdio üzerinden MCP sunucusu (`klad mcp`; `look`, `read`, `edit`, `run`, `new`, `note_done` araçları).
- Yığın: Rust; render Skia (yalnız CPU), editör `egui` / `eframe` + `wgpu`. Crate'ler: `core`, `brush`, `render`, `cli`, `app`, `mcp`, `client`.

## Kurulum / kullanım

Mac'te imzalı uygulama klad.studio'dan satın alınır; Windows ve Linux'ta (istersen Mac'te de) kaynaktan derlenir. Gerekenler: Rust (rustup) ve `just`; Linux'ta ek sistem paketleri, Windows'ta Visual Studio Build Tools (C++) ve Git Bash. İlk derleme README'ye göre yaklaşık on dakika. [RESMÎ — README]

```bash
git clone https://github.com/klad-app/klad && cd klad
just compile
target/release/klad open        # Linux: target/linux/release/klad · Windows: target/windows/release/klad.exe
target/release/klad install     # klad'ı PATH'e koyar
```

Sonra ajanı çizimin duracağı klasörde başlatıp `klad skill` ve `klad skill drawing` çıktısını okutursun; ajan `scene.klad` dosyasını oluşturunca başka bir terminalde `klad open scene.klad` ile izleyip birlikte çizersin.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Oyun için eşya, karakter, sprite ve döşeme üretirken ajanın çizdiğini elle düzeltmek istediğinde; çizimi betikle üretmek ya da git'te sürümlemek istediğinde; Godot'a doğrudan aktarım gerektiğinde.
- **İşe yaramaz / sınırlar:**
  - Açık kaynak değil: dağıtmak (kaynak ya da derleme olarak) yasak; büyük şirkette ücretli koltuk gerekir. Katkılar CLA ile sahibine lisanslanır. [RESMÎ — LICENSE, README]
  - Çok yeni: repo 04.11.2026'da açılmış, 1.0.0 sürümü 26.11.2026'da çıkmış; commit akışındaki son 20 commit'te yayıncı dışında yalnızca tek bir geliştirici hesabı görünüyor. Dosya biçimi hâlâ değişiyor (göçle birlikte), kemikler önizleme. [RESMÎ — commit akışı, README]
  - Hazır uygulama yalnızca Mac'te. Linux'ta tablet basıncı henüz yok; Windows sürümü Mac'e göre çok az denenmiş. [RESMÎ — README]
  - Çıktının kalitesi ajana ve ne kadar yönlendirdiğine bağlı; README'deki örnek çizimler tek bir modelle yapılmış vitrin örnekleridir, bağımsız değerlendirme bulunamadı. [TAHMİN]
  - Güvenlik: ajan makinede komut çalıştırır; MCP sunucusunun `run` aracı klad komutlarını yürütür ve bağlantı kurulumu ajan uygulamalarının yapılandırma dosyalarına `klad` girdisi yazar. Uygulama günde bir kez yeni sürüm arar (kapatılabilir); imzalı Mac uygulaması kendini günceller. [RESMÎ — README, docs/DESIGN.md]

## Alternatifler

- Aseprite — piksel sanatı ve sprite animasyonu editörü; klad onun dosyalarını okuyup yazabiliyor (lisans bu kayıtta doğrulanmadı).
- Krita — genel amaçlı boyama ve kare kare animasyon; Python betikleme var, ajanla ortak tuval kurgusu yok (lisans bu kayıtta doğrulanmadı).
- Görüntü üreten modeller — hızlı sonuç verir ama çıktı pikseldir, tek bir çizgi sonradan düzenlenemez.

## Projelerle ilgisi

Ajan destekli oyun geliştirmede sprite, döşeme ve animasyon varlıklarını düzenlenebilir veri olarak üretmek ve sürümlemek için kullanılabilir; "her şey adreslenebilir, her işlemin CLI karşılığı var" tasarımı ajan dostu araç yazanlar için de örnek.

## Keşif kaynağı

Instagram gönderisi (@githubsignals, 13.11.2026); 27.11.2026'da okundu. Gönderideki iddialar (ortak tuval, terminalden gerçek fırça ve katman, darbelerin düzenlenebilir veri kalması, görüntü üretici olmaması, animasyon, oyun varlıkları) README ile örtüşüyor; gönderi lisansın açık kaynak olmadığını ve hazır uygulamanın yalnız Mac'te, ücretli olduğunu söylemiyor.

## Kaynaklar

- [klad GitHub README](https://raw.githubusercontent.com/klad-app/klad/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/klad-app/klad/main/LICENSE) — PolyForm Internal Use 1.0.0 + ek izinler [RESMÎ]
- [docs/DESIGN.md](https://raw.githubusercontent.com/klad-app/klad/main/docs/DESIGN.md) — mimari, bağımlılıklar, MCP sunucusu [RESMÎ]
- [Commit akışı](https://github.com/klad-app/klad/commits/main.atom) — son commit 26.11.2026 [RESMÎ]
- [Sürüm akışı](https://github.com/klad-app/klad/releases.atom) — klad 1.0.2, 26.11.2026 [RESMÎ]
- [GitHub API kaydı](https://api.github.com/repos/klad-app/klad) — yıldız, fork, oluşturulma tarihi (04.11.2026) [RESMÎ]
- [klad.studio](https://klad.studio) — proje sitesi; fiyat sayfası bu kayıtta okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
