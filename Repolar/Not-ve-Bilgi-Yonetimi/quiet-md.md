# Quiet.md (s1dashu/quiet-md)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: beta

| Künye | |
|---|---|
| Bağlantı | [github.com/s1dashu/quiet-md](https://github.com/s1dashu/quiet-md) |
| Kategori | Not ve bilgi yönetimi (yerel dosyalarla çalışan yerel/native not uygulaması) |
| Lisans | MIT (kod); Nucleo ikonları, "Quiet.md" adı ve uygulama simgesi MIT kapsamında değil |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · macOS 13+ (Apple Silicon / Intel), Windows 10 1809+ (x64), Linux x86_64 (deneysel AppImage, glibc 2.35+); GPU ile çizim |
| Popülerlik | ≈3,0k yıldız, ≈250 fork (27.11.2026) |

## Ne yapar

Notları bilgisayardaki gerçek klasörlerde düz dosya olarak tutan, arayüzü Rust + GPUI ile GPU'da çizilen bir not uygulamasıdır; Electron ya da WebView kullanmaz. Örnek: `#`, `-`, `[]` ya da `>` yazınca satır kendiliğinden başlığa, listeye, yapılacaklar kutusuna ya da alıntıya döner; notun ortasına bir beyaz tahta (Excalidraw'dan uyarlanmış) koyup şekil ve ok çizebilirsin. Tablolar, kod vurgulama, LaTeX, Mermaid diyagramları, notlar arası bağlantı ve geri bağlantılar, filtrelenip sıralanabilen veri tabloları, sürüm geçmişi ve PDF / Markdown dışa aktarma vardır. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Hesap ve bulut gerektirmeyen, çok uzun belgelerde de takılmayan, dosyaları uygulamaya kilitlemeyen bir not uygulaması ihtiyacı. Obsidian, Logseq, iA Writer ve Typora kütüphanelerini ilk açılışta bulup kopyalar (asılları yerinde kalır); Obsidian `[[wikilink]]` bağlantıları çalışmaya devam eder. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Kenar çubuğundaki her klasör diskte gerçek bir klasör; her not başlığıyla adlandırılmış bir dosya: Markdown notlar `.md`, zengin belgeler `.xml` (Feishu / Lark DocxXML biçimi), tahtalar `.excalidraw`. Eşitleme uygulamanın işi değil; iCloud, Git ya da başka bir araçla yapılır.
- Arayüzün tamamı GPUI ile GPU'da çizilir; arka plan servisi yok. İndirme boyutu macOS ≈18 MB, Windows ≈14 MB.
- Ağ trafiği: varsayılan olarak güncelleme denetimi, **anonim günlük kullanım sayıları** (uygulama ve `quiet` komutu; ayarlardan, `quiet telemetry off` ya da `DO_NOT_TRACK=1` ile kapatılır) ve seçilen yazı tiplerinin indirilmesi. Yani "hiçbir şey ağa çıkmaz" değil; telemetri açık gelir, not içeriği gönderilmediği belirtilir.
- `quiet` komut satırı aracı uygulamayla birlikte gelir: bir yapay zekâ ajanı (Claude Code, Codex vb.) aynı kütüphaneyi okuyup arayabilir ve düzenleyebilir; okuduktan sonra kullanıcı değiştirdiyse üzerine yazmayı reddeder, her kayıt önceki metni sürüm olarak saklar, `quiet run` bir JavaScript betiğini tek değişiklik olarak uygular.
- Güncellemeler uygulama içinden, imza doğrulandıktan sonra kurulur. macOS paketi Apple tarafından imzalı ve onaylı (notarized); Windows'ta SmartScreen uyarısı çıkabileceği README'de yazıyor.
- Hız iddiası: 1 milyon karakterlik, 549 bölümlü belgede yazma P50 5,06 ms / P95 5,78 ms, kaydırma P50 2,08 ms (120 Hz ekranda kare bütçesi 8,3 ms). Ölçüm geliştiricinin kendi makinesinde (Apple M5 Pro, 48 GiB) yapılmış; yöntem ve betikler `docs/PERFORMANCE.md`'de. Bağımsız doğrulama bu kayıtta yapılmadı. [TAHMİN — yalnız geliştirici ölçümü]

## Kurulum / kullanım

Hazır paketler [Releases](https://github.com/s1dashu/quiet-md/releases) sayfasında, SHA-256 özetleriyle birlikte:

- **macOS:** `.dmg` açılır, uygulama Applications'a sürüklenir.
- **Windows:** kurulum dosyası çalıştırılır; varsayılan olarak yalnız geçerli kullanıcıya kurar, kaldırınca notları silmez.
- **Linux (deneysel):**

```bash
chmod +x quiet-md-*.AppImage
./quiet-md-*.AppImage            # FUSE yoksa: --appimage-extract-and-run
```

Ajan kullanımı için (Node.js gerekir):

```bash
npx skills add s1dashu/quiet-md -g -y -a claude-code
quiet ls        # Quiet.md'nin açık tuttuğu klasörleri listeler
```

`quiet ls` çalışmadan önce `quiet` komutunun PATH'te olması gerekir: macOS'ta uygulamada Settings › Agent Connector › Install Command (ya da `ln -sf /Applications/quiet.md.app/Contents/MacOS/quiet ~/.local/bin/quiet`), Windows'ta kurulum dosyası PATH'e kendisi ekler (yeni terminal açılır), Linux'ta AppImage'a `quiet` adında bir bağlantı verilir. Linux bloğundaki ikinci satır README'de komut olarak değil "run it" diye geçer.

İlk açılışta arayüz dili (Türkçe dahil dokuz dil), kütüphane konumu ve hızlı not kısayolu sorulur.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Notları düz dosya olarak kendi diskinde tutmak isteyenler; Electron tabanlı uygulamaları ağır bulanlar; çok uzun belgelerle çalışanlar; not ile çizimi aynı yerde isteyenler; notlarını bir yapay zekâ ajanına komut satırından açmak isteyenler.
- **İşe yaramaz / sınırlar:**
  - Çok yeni: depo 1 Kasım 2026'da açılmış, sürüm 0.1.x ve README "beta, hızlı değişiyor" diyor; ≈70 açık kayıt (issue / PR) var. Dosya düzeni 0.1.11'de bir kez değişmiş (otomatik taşıma + yedekle).
  - Commit akışındaki son 20 commit'in (26–27.11.2026) tamamı tek kişiden; README'de katkıcılar bölümü olsa da uzun vadeli bakım belirsiz. [TAHMİN]
  - Zengin belgeler Feishu DocxXML ile `.xml` olarak saklanır; düz metin olsa da bu biçimi okuyan başka yaygın uygulama yoktur, taşınabilirlik için Markdown notlar ya da Markdown dışa aktarma gerekir. [TAHMİN]
  - Yerleşik eşitleme yok (README eşitlemeyi iCloud / Git gibi araçlara bırakıyor); mobil uygulama ve eklenti sistemi README'de geçmiyor.
  - Linux desteği deneysel; etkileşimli test yalnız tek bir dağıtım / Wayland üzerinde yapılmış.
  - Anonim kullanım istatistikleri açık gelir; istemeyen kapatmalıdır.
  - `quiet` aracı bir ajana not kütüphanesinde yazma ve betik çalıştırma yetkisi verir; güvenilmeyen bir ajana ya da içeriği dışarıdan gelen notlara karşı dikkat gerekir.
  - Çatallayan (fork) biri ikonları, adı ve simgeyi değiştirmek zorundadır.

## Alternatifler

- Obsidian — yerel Markdown klasörüyle çalışan, eklenti ekosistemi geniş not uygulaması (lisans bu kayıtta doğrulanmadı).
- Logseq — yerel dosyalı, anahat (outliner) odaklı not uygulaması (lisans bu kayıtta doğrulanmadı).
- Typora, iA Writer — sade Markdown düzenleyiciler (lisans bu kayıtta doğrulanmadı).
- Excalidraw — yalnız beyaz tahta tarafı için (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Rust + GPUI ile WebView'sız masaüstü arayüzü yazmak ve bir uygulamayı ajanlara güvenli biçimde açan komut satırı aracı (çakışma denetimi, sürüm saklama, tek seferde uygulanan betik) tasarlamak için örnek.

## Keşif kaynağı

Instagram gönderisi (@gittrend.io, 24.11.2026); 27.11.2026'da okundu. Gönderideki iddialar (Rust + GPUI, yerel notlar, Feishu DocxXML, 1 milyon karakterde hız, MIT) README ile örtüşüyor; eksik kalan noktalar: Markdown notlar `.md` olarak saklanır (XML yalnız zengin belgeler için), deneysel Linux paketi de var, telemetri açık gelir ve hız rakamı yalnız geliştiricinin ölçümüdür.

## Kaynaklar

- [Quiet.md GitHub README](https://raw.githubusercontent.com/s1dashu/quiet-md/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/s1dashu/quiet-md/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/s1dashu/quiet-md/commits/main.atom) — son commit 27.11.2026 [RESMÎ]
- [Sürümler](https://github.com/s1dashu/quiet-md/releases) — son sürüm 0.1.14 (22.11.2026) [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/s1dashu/quiet-md) — oluşturulma 01.11.2026, yıldız / fork sayıları [RESMÎ]
- [Proje sitesi](https://quiet.md/?lang=en) [RESMÎ — bu kayıtta ayrıca okunmadı]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
