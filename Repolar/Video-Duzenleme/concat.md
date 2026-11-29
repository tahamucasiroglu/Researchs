# Concat (jub0t/Concat)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: beta

| Künye | |
|---|---|
| Bağlantı | [github.com/jub0t/Concat](https://github.com/jub0t/Concat) |
| Kategori | Video düzenleme (yerel çalışan, çok platformlu video editörü; "CapCut alternatifi") |
| Lisans | AGPL-3.0-or-later (kapalı kaynak kullanım için ayrı ticari lisans) |
| Ücret | Ücretsiz (depoda ücretli sponsor reklamı var) |
| Yerel mi | Yerel, çevrimdışı çalışır · macOS (Intel / Apple silicon), Windows x86_64, Linux (x86_64 / ARM), Android; yapay zekâ modelleri bir kez indirilir |
| Popülerlik | ≈23,2k yıldız, ≈2,9k fork (29.11.2026) |

## Ne yapar

Filigran, hesap, abonelik ve yükleme olmadan çalışan bir video editörüdür: otomatik altyazı, ses ayırma, metinden konuşma, arka plan kaldırma, animasyon ve keyframe, efektler, çok izli kurgu ve 4K dışa aktarım sunar. Örnek (kurgusal senaryo): kısa bir dikey videoyu içeri atarsın; konuşma cihazda yazıya dökülüp biçimli altyazı olarak zaman çizelgesine gelir, arkadaki müzikten ses ayrılır, kişinin arka planı kaldırılır ve sonuç filigransız olarak dışa aktarılır. [RESMÎ — README]

Öne çıkan özellikler [RESMÎ — README]:

- Otomatik altyazı (cihazda), ses ayırma (sesi müzikten / gürültüden ayırma), metinden konuşma ve birkaç saniyelik kayıttan ses klonlama (masaüstünde).
- Arka plan kaldırma, chroma key, klip başına keyframe'li maske yığını.
- 100+ efekt, filtre ve geçiş; 25 ses efekti; giriş / çıkış / döngü animasyonları.
- Keyframe (konum, ölçek, dönüş, opaklık, ses, efekt parametreleri) ve eğri editörü; hız rampası, kare dondurma, ters oynatma.
- Görüntü iyileştirme (2K'ya kadar) ve sabitleme; seslendirme kaydı, gürültü azaltma, ses seviyesi dengeleme.
- Çok izli, çok zaman çizelgeli projeler; karışım modları, kırpma.
- Dışa aktarım: H.264, HEVC, AV1; 4K 60'a kadar, 10-bit renk; makinenin kendi kodlayıcısıyla.
- Yerleşik MCP sunucusu (`concat --mcp`) ve betikler için JSON-RPC API; 27 arayüz dili.

## Ne çözer (ne için yazıldı)

Kısa video (TikTok, Reels, Shorts), YouTube, eğitim ve ekran kaydı kurgusunda, popüler ücretsiz editörlerdeki filigran / hesap / bulut yükleme koşulları olmadan aynı işleri yerelde yapmak. [RESMÎ — README]

## Nasıl çalışır

- Rust ile yazılmıştır (GitHub dil bilgisi); FFmpeg 7+ kütüphanelerini kullanır; arayüz Slint ile yapılmıştır (LICENSING.md'de Slint'in GPL-3.0 seçeneği anılır). [RESMÎ — README, LICENSING.md]
- Altyazı, ses ve arka plan kesme modelleri Ayarlar'dan bir kez indirilir, sonra çevrimdışı çalışır. [RESMÎ — README]
- Ağ kullanımı (CODE_SIGNING.md): yalnız sürüm denetimi / güncelleme (GitHub), model indirme ve varsayılan olarak kapalı olan Remote API; telemetri olmadığı belirtilir. [RESMÎ — CODE_SIGNING.md]
- MCP (docs/MCP.md): ajan `concat --mcp` ile başlatır; iki kip vardır. `window` kipinde açık pencerenin sunucusu üzerinden gider (Settings › Automation açıkken), `headless` kipinde motor penceresiz çalışır. Proje klasörleri kilitlenir; ajan pencerede açık olan projeyi düzenleyemez, kendi projelerinde çalışır ("canlı kip" planlanmış). Ajan varsayılan olarak yalnız kullanıcının ev klasörü altına yazar. [RESMÎ — docs/MCP.md]
- Sürümler etiketli commit'ten GitHub Actions ile derlenir. [RESMÎ — CODE_SIGNING.md]

## Kurulum / kullanım

Hazır paketler: proje sitesi ya da GitHub Releases (Windows kurulum / `.msi`; macOS; Linux `.deb`, `.rpm`, `.AppImage`, Arch paketi, topluluk Flatpak'i; Android).

```sh
# macOS imzasız derlemeyi açmayı reddederse (README)
xattr -dr com.apple.quarantine /Applications/Concat.app

# Kaynaktan (Rust 1.93+, FFmpeg 7+ geliştirme kütüphaneleri, cmake, C++ derleyici)
cd src
cargo run -p concat          # the editor window

# Claude Code'a MCP sunucusu olarak ekleme (docs/MCP.md, macOS yolu)
claude mcp add concat -- /Applications/Concat.app/Contents/MacOS/concat --mcp
```

Güncel sürüm v0.2.13 (27.11.2026).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Filigransız ve çevrimdışı kısa video kurgusu; altyazı / ses ayırma / arka plan kaldırmayı buluta göndermeden yapmak; MCP ya da JSON-RPC ile kurguyu betikten ya da ajandan sürmek.
- **İşe yaramaz / sınırlar:**
  - README'nin kendi ifadesiyle **beta**: "çalışıyor ama pürüzleri var"; 346 açık issue (29.11.2026).
  - Çok genç proje: depo 25.08.2026'da açılmış (≈3 ay); commit akışındaki son 20 commit tek geliştiriciden. Üç ayda ≈23 bin yıldız olağandışı hızlı bir büyüme; yıldız sayısı olgunluk göstergesi sayılmamalı. [TAHMİN — değerlendirme]
  - Windows derlemeleri kod imzalı değil: SmartScreen uyarısı çıkar, Smart App Control açıksa hiç çalışmaz (CODE_SIGNING.md). macOS'ta da karantina özniteliğini kaldırmak gerekebilir. Windows ARM derlemeleri durdurulmuş.
  - Lisans: AGPL-3.0-or-later. Değiştirilmiş sürümü dağıtan ya da ağ üzerinden kullandıran, kaynağını aynı lisansla sunmak zorundadır; kapalı kaynak ürüne gömmek yazılı ticari lisans gerektirir. Model ağırlıkları ayrı lisanslıdır (ör. Robust Video Matting ağırlıkları GPL-3.0). Lisans kodek patentlerini (H.264, HEVC, AAC) kapsamaz. Ad ve logo ayrı marka politikasına tabidir. [RESMÎ — LICENSING.md]
  - Ses klonlama: başkasının sesini izinsiz klonlamak kişilik hakları ve kişisel veri mevzuatı açısından sorun doğurur; yalnız kendi sesin ya da açık izinli kayıtlarla kullanılmalı. [TAHMİN — genel hukuki değerlendirme]
  - "Hızlı", "4K akıcı" gibi ifadeler için README ölçüm vermiyor; sistem gereksinimleri ve model boyutları proje sitesinde (bu kayıtta okunmadı). [TAHMİN — doğrulanmadı]
  - README'de ücretli sponsor (reklam) alanı var; sponsor içerikleri bu kayıtta değerlendirilmedi.

## Alternatifler

- [FreeCut](freecut.md) — tarayıcıda çalışır, kurulum yok (MIT).
- [Editroom](editroom.md) — yalnız macOS, MCP ile ajan düzenlemesi (MIT).
- CapCut — karşılaştırılan ticari ürün; kapalı kaynak, bulut hesabı ve ücretli katman.
- Kdenlive, Shotcut — olgun masaüstü açık kaynak editörler (lisans bu kayıtta doğrulanmadı).
- Yalnız arka plan kaldırma / maskeleme gerekiyorsa: [Yeşil ekran ve maskeleme](../Yesil-Ekran-ve-Maskeleme/); otomatik kısa klip üretimi için: [Klip üretimi](../Klip-Uretimi/).

## Projelerle ilgisi

Kurgu adımını otomatikleştirmek isteyen video hatları için aday: aynı motor hem pencereden hem MCP / JSON-RPC üzerinden sürülebiliyor. AGPL koşulu, kodu kapalı bir ürüne gömmeyi engeller; ayrı süreç olarak çağırmak ile gömmek arasındaki fark lisans açısından ayrıca değerlendirilmelidir.

## Keşif kaynağı

Instagram gönderileri (@reporadarai, 27.11.2026 ve @githubprojects, 28.11.2026); 29.11.2026'da okundu. Gönderilerdeki iddialar (açık kaynak CapCut alternatifi, çevrimdışı, yerel yapay zekâ ile otomatik altyazı, ses ayırma, arka plan kaldırma, çok izli düzenleme, filigransız 4K dışa aktarım) README ile örtüşüyor; gönderiler projenin beta olduğunu ve AGPL koşulunu belirtmiyor.

## Kaynaklar

- [Concat GitHub README](https://raw.githubusercontent.com/jub0t/Concat/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/jub0t/Concat/main/LICENSE) — AGPL-3.0 [RESMÎ]
- [LICENSING.md](https://raw.githubusercontent.com/jub0t/Concat/main/LICENSING.md) — çift lisans, üçüncü taraf bileşenler, kodek patentleri [RESMÎ]
- [CODE_SIGNING.md](https://raw.githubusercontent.com/jub0t/Concat/main/CODE_SIGNING.md) — imzalama ve ağ kullanımı [RESMÎ]
- [docs/MCP.md](https://raw.githubusercontent.com/jub0t/Concat/main/docs/MCP.md) — ajan bağlantısı (ilk bölümü okundu) [RESMÎ]
- [Commit akışı](https://github.com/jub0t/Concat/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/jub0t/Concat/releases) — v0.2.13, 27.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
