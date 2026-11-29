# CompressO (codeforreal1/compressO)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/codeforreal1/compressO](https://github.com/codeforreal1/compressO) |
| Kategori | Video düzenleme (çevrimdışı video / görsel / ses sıkıştırma uygulaması) |
| Lisans | AGPL-3.0 (birlikte gelen FFmpeg, pngquant vb. kendi lisanslarıyla) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel, çevrimdışı · Windows (64 bit), macOS (Apple silicon / Intel), Linux (`.deb`, AppImage) |
| Popülerlik | ≈5,0k yıldız, 388 fork (29.11.2026) |

## Ne yapar

Video, görsel ve ses dosyalarını küçülten masaüstü uygulamasıdır; aynı işi `compresso` komutuyla terminalden ve MCP sunucusuyla yapay zekâ ajanlarından da yapar. Sıkıştırma kalite düzeyine, hedef dosya boyutuna ya da kayıpsız kipe göre ayarlanır. Örnek (kurgusal senaryo): bir ekran kaydını pencereye bırakıp "Web" ön ayarını seçersin, dosya daha küçük bir MP4 olarak çıkar; aynı işi `compresso clip.mov --contract=web.json --cpu-threads=4` ile terminalden de yaparsın. [RESMÎ — README]

Öne çıkan özellikler [RESMÎ — README]:

- Sıkıştırma kipleri: `quality`, `targetSize`, `lossless`, `none`; hız, kodek, çözünürlük, FPS, HDR, ses (kodek, kanal, bit hızı, ses yüksekliği) ayarları.
- Meta veriyi silme ya da koruma; etiket değeri yazma, küçük resim ve altyazı gömme (tek seferlik işlerde).
- Ön ayarlar (preset) ve toplu sıkıştırma; kuyruk ve geçmiş.
- İzlenen klasörler: uygulama çalışırken klasöre düşen yeni medya atanmış ön ayarla sıkıştırılır.
- Ekran görüntülerine göre kırpma / bölme (trim / split) arayüzü de vardır.

## Ne çözer (ne için yazıldı)

FFmpeg parametrelerini ezberlemeden ve dosyayı çevrimiçi bir sıkıştırma sitesine yüklemeden, paylaşım / yükleme sınırlarına sığacak boyutta dosya üretmek. [RESMÎ — README; amaç ifadesi TAHMİN]

## Nasıl çalışır

[RESMÎ — README]

- Tauri (Rust) masaüstü kabuğu + React / Vite arayüz.
- Sıkıştırmayı kendisi yapmaz; platforma özgü hazır ikililer olarak gelen üçüncü taraf araçları çalıştırır: FFmpeg, pngquant, jpegoptim, gifski vb.
- Tamamen çevrimdışı çalışır; README'ye göre yerleşik uygulama güncellemesi dışında ağ isteği yapılmaz.
- CLI ve MCP, masaüstü uygulamasının ön ayar ve çıktı ayarlarını kullanır ("medya pencereye bırakılmış gibi"). İşler "CompressO JSON contract" (`video`, `image`, `audio`) dosyalarıyla tanımlanır.
- MCP sunucusu stdio üzerinden çalışır; `compress`, ön ayar yönetimi, `inspect_media`, kuyruk / geçmiş ve izlenen klasör araçları sunar.

## Kurulum / kullanım

Kurulum dosyaları Releases sayfasında: `CompressO_x64.msi` (Windows), `CompressO_aarch64.dmg` / `CompressO_x64.dmg` (macOS), `CompressO_amd64.deb` / `CompressO_amd64.AppImage` (Linux).

```bash
# macOS (Homebrew)
brew install --cask codeforreal1/tap/compresso

# macOS: DMG ile kurulumda "damaged" uyarısı çıkarsa (README)
xattr -cr /Applications/CompressO.app

# Terminalden kullanım
compresso contract schema video
compresso presets create web.json
compresso clip.mov --contract=web.json --cpu-threads=4
compresso inspect clip.mov

# İzlenen klasör
compresso watch list
compresso watch add ~/Downloads/photos --video-preset="2 clips"
```

MCP yapılandırması:

```json
{ "mcpServers": { "compresso": { "command": "compresso", "args": ["mcp"] } } }
```

`compresso` komutu Windows'ta kurulumla PATH'e eklenir; macOS'ta ve AppImage'da Settings > CLI & AI Agents > Install ile kurulur; `.deb` paketiyle birlikte gelir. Güncel sürüm 4.3.0 (26.11.2026).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Büyük video / görsel / ses dosyalarını yüklemeden küçültmek; hedef boyuta göre sıkıştırma; bir klasörü sürekli izleyip otomatik sıkıştırma; ajan ya da betikten toplu sıkıştırma.
- **İşe yaramaz / sınırlar:**
  - macOS paketi noter onaylı değil; DMG ile kurulumda karantina özniteliğini kaldırmak gerekir (Homebrew kurulumu bunu kendisi yapar). Windows'ta SmartScreen uyarısı çıkar. İmzasız ikili çalıştırmak kullanıcının güven kararını gerektirir.
  - Kalite / boyut sonucu altta çalışan FFmpeg ve diğer araçların sonucudur; README sıkıştırma oranı ya da hız ölçümü vermiyor. [TAHMİN — doğrulanmadı]
  - JSON contract'ta dosya başına kırpma (trim), serbest piksel kırpma, eğim düzeltme, tam `genişlik × yükseklik` ve ses izi seçimi yok (README tablosu); bunlar yalnız arayüzde.
  - İzlenen klasörler yalnız uygulama çalışırken işlenir.
  - Lisans: AGPL-3.0; kodu ürününe gömüp dağıtan ya da ağ üzerinden hizmet olarak sunan, kaynağını aynı lisansla açmak zorundadır. Birlikte gelen üçüncü taraf araçların lisansları `THIRD_PARTY_NOTICES.md` dosyasındadır (bu kayıtta okunmadı).
  - Commit akışındaki son 20 commit tek geliştiriciden; proje 2023'ten beri sürüyor.
  - Linux AppImage bazı sistemlerde açılışta çöker ya da beyaz ekran gösterir; README `WEBKIT_DISABLE_DMABUF_RENDERER=1` ya da `WEBKIT_DISABLE_COMPOSITING_MODE=1` önerir.

## Alternatifler

- HandBrake — olgun açık kaynak video dönüştürücü; görsel / ses sıkıştırma yok (lisans bu kayıtta doğrulanmadı).
- FFmpeg (doğrudan) — en esnek yol; arayüz yok.
- Editörün kendi dışa aktarımı: [FreeCut](freecut.md), [Concat](concat.md) — kurgu gerekiyorsa.

## Projelerle ilgisi

Video üretim hattının son adımı (yükleme öncesi boyut küçültme) için hazır araç; ayrıca bir masaüstü uygulamasına CLI + MCP yüzü ekleme ve işi JSON sözleşmesiyle tanımlama deseni.

## Keşif kaynağı

Instagram gönderisi (@video.repos), 26.11.2026; 29.11.2026'da okundu. Gönderideki iddialar (çevrimdışı video / görsel / ses sıkıştırıcı, kalite düzeyi ya da hedef dosya boyutu, Mac / Windows / Linux, izlenen klasörler ve ön ayarlar, 4,9k+ yıldız) README ile örtüşüyor.

## Kaynaklar

- [CompressO GitHub README](https://raw.githubusercontent.com/codeforreal1/compressO/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/codeforreal1/compressO/main/LICENSE) — AGPL-3.0 [RESMÎ]
- [Commit akışı](https://github.com/codeforreal1/compressO/commits/main.atom) — son commit 26.11.2026 [RESMÎ]
- [Sürümler](https://github.com/codeforreal1/compressO/releases) — 4.3.0, 26.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
