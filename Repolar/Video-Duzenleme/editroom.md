# Editroom (robbietilton/Editroom)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (çok yeni)

| Künye | |
|---|---|
| Bağlantı | [github.com/robbietilton/Editroom](https://github.com/robbietilton/Editroom) |
| Kategori | Video düzenleme (macOS için yapay zekâ ajanlarıyla da kullanılabilen video editörü) |
| Lisans | MIT (birlikte gelen FFmpeg LGPL 2.1+) |
| Ücret | Ücretsiz; Claude / ChatGPT ile düzenleme kendi aboneliğinden |
| Yerel mi | Yerel · yalnız macOS 14+ ve Apple silicon; "Local" yapay zekâ seçeneği macOS 26+ ve Apple Intelligence ister |
| Popülerlik | ≈1,2k yıldız, 179 fork (29.11.2026) |

## Ne yapar

Mac için küçük boyutlu, yerel bir video editörüdür: renk düzenleme, hız rampası, geçişler, ses miksajı, ses yüksekliği hedefleri ve farklı en-boy oranlarında dışa aktarım sunar; ayrıca düzenlemeyi yazıyla tarif edip bir yapay zekâya yaptırmaya izin verir. Örnek (README'deki istek): "En iyi anlardan bir giriş montajı yap. Kesimleri ritme oturt. `@birthday-party` klibinde pasta atılırken ağır çekim." yazıp işi Claude'a, ChatGPT'ye ya da Mac'teki yerel modele verirsin; her "Magic" düzenlemesi geri alınabilir. [RESMÎ — README]

Öne çıkan özellikler [RESMÎ — README]:

- 4K'yı proxy olmadan gerçek zamanlı oynatma iddiası; iPhone, Canon, Sony, Nikon, Fuji görüntüleri ve macOS'un kendi açamadığı biçimler (MXF, MKV, WebM…).
- Bölme, ripple silme, boşluk kapatma, sesi ayırma, kare dondurma, ters oynatma; metin ve düz renk katmanları; istenen sayıda video ve ses izi.
- Renk: kendi LUT'unu yükleme ya da hazır görünüm, pozlama / kontrast / beyaz dengesi / doygunluk; bir klibin rengini diğerlerine yapıştırma.
- Hız rampası; dissolve, siyaha geçiş, wipe; eğri seçenekli fade.
- Ses: müziğin ritmine otomatik kesim, iz başına solo / sessiz / seviye, klipler arası seviye eşitleme.
- Dışa aktarım: ses yüksekliği hedefleri (-14 LUFS vb.), tek kurgudan dikey / kare / portre çıktı.
- Arama: klipteki kişi, yer ve nesnelere göre arama; her klip yazıya döküldüğü için söylenene göre arama.
- Ajanlar: Claude ve ChatGPT açık projeyi MCP üzerinden, zaman çizelgesinde kendi imleçleriyle düzenleyebilir; API anahtarı gerekmez.

## Ne çözer (ne için yazıldı)

Büyük kurgu programlarının ağırlığı olmadan Mac'te hızlı kurgu yapmak ve kurguyu doğal dille bir yapay zekâ ajanına devredebilmek. [RESMÎ — README]

## Nasıl çalışır

- Swift ile yazılmış yerel macOS uygulaması; Xcode projesi olarak dağıtılır (GitHub dil bilgisi: Swift). [RESMÎ — depo]
- macOS'un açamadığı biçimler için FFmpeg ayrı bir program olarak çalıştırılır (kütüphane olarak bağlanmaz). Güncellemeler Sparkle ile gelir. [RESMÎ — README]
- "Magic" üç yoldan çalışır: Claude (Claude uygulaması üzerinden, kendi planınla), ChatGPT (ChatGPT ya da Codex üzerinden, kendi planınla), Local (Apple'ın cihaz üstü modeli; hiçbir şey dışarı gönderilmez). [RESMÎ — README]
- Ajan bağlantısı MCP ile kurulur; Settings › Magic bölümünden açılır. README MCP araç listesini ya da protokol ayrıntısını vermiyor. [RESMÎ — README]
- İçerik araması ve transkripsiyonun hangi modelle yapıldığı README'de yazmıyor. [TAHMİN — cihaz üstü Apple çatıları olabilir; doğrulanmadı]

## Kurulum / kullanım

GitHub Releases'ten son sürümün DMG dosyası indirilir, Editroom Applications klasörüne sürüklenir. Uygulama güncellemeleri kendisi denetler (Editroom › Check for Updates…). README'ye göre sürümler Developer ID ile imzalanıp noter onayından geçirilir.

Kaynaktan derleme (Xcode 26+): `Editroom.xcodeproj` açılır ve **Editroom** şeması çalıştırılır.

Güncel sürüm 1.1.4 (29.11.2026).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Apple silicon Mac'te hızlı sosyal medya / vlog kurgusu; bir ajanın zaman çizelgesini MCP üzerinden nasıl düzenlediğini incelemek; MIT lisansıyla kendi özelliğini eklemek.
- **İşe yaramaz / sınırlar:**
  - Yalnız macOS 14+ ve Apple silicon; Windows, Linux ve Intel Mac desteklenmez (bir topluluk "Windows fork"u görünüyor, bu kayıtta incelenmedi).
  - Claude / ChatGPT seçeneklerinde istek ve proje bağlamı ilgili şirketin hizmetine gider ve o planın kota / kullanım koşullarına tabidir; tamamen yerel kalan yalnız "Local" seçeneğidir ve macOS 26 + Apple Intelligence ister.
  - Çok genç proje: depo 16.11.2026'da açılmış (bu kayıt yazılırken ≈2 haftalık), commit akışındaki tüm commit'ler tek geliştiriciden; sürüm akışındaki son 10 sürüm (1.0.8 → 1.1.4) 26–29.11.2026 arasında, yani dört günde çıkmış; uygulama çok hızlı değişiyor. Uzun vadeli bakım belirsiz.
  - Boyut iddiası tutarsız: gönderi "23 MB" diyor, README "7.5 MB app" diyor. [ÇELİŞKİLİ — biri indirme (DMG, birlikte gelen FFmpeg dahil) boyutu, diğeri uygulamanın kendisi olabilir; ölçülmedi]
  - "4K gerçek zamanlı, proxy'siz" iddiası için README ölçüm ya da donanım koşulu vermiyor. [TAHMİN — doğrulanmadı]
  - Keyframe animasyonu, maske, chroma key gibi özellikler README'de geçmiyor; ağır kompozisyon işi için uygun görünmüyor.

## Alternatifler

- [Concat](concat.md) — macOS / Windows / Linux / Android, yerleşik MCP sunucusu, daha geniş özellik kümesi (AGPL-3.0).
- [FreeCut](freecut.md) — tarayıcıda çalışır, platformdan bağımsız (MIT).
- Palmier Pro — macOS için ajan odaklı editör; üçüncü taraf kaynaklara göre GPLv3 ve üretken özellikleri abonelikli (bu kayıtta doğrulanmadı). [3. TARAF]
- Yapay zekâ ajanlarıyla video üretimi için: [Video üretimi](../Video-Uretimi/).

## Projelerle ilgisi

Bir masaüstü uygulamasını MCP ile ajanlara açma deseni (açık projede ajan imleci, geri alınabilir düzenleme) için küçük ve okunabilir bir Swift örneği.

## Keşif kaynağı

Instagram gönderisi (@learnaifaster), 25.11.2026; 29.11.2026'da okundu. Gönderide depo bağlantısı yoktu; GitHub aramasında ada ve tanıma uyan tek aday bu depodur (aynı adlı diğer depolar ilgisiz ya da yıldızsız). Gönderideki iddiaların çoğu (elle ya da Claude / ChatGPT ile düzenleme, LUT, hız rampası, diyalog ve görsel içerikle arama, cihazda yapay zekâ, MCP) README ile örtüşüyor; HDR ve altyazı README'de değil yalnız sürüm notlarında geçiyor, "Log renk" ve "kelime kelime altyazı" doğrulanamadı, "23 MB" ise README'deki "7.5 MB" ile çelişiyor.

## Kaynaklar

- [Editroom GitHub README](https://raw.githubusercontent.com/robbietilton/Editroom/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/robbietilton/Editroom/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/robbietilton/Editroom/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/robbietilton/Editroom/releases) — 1.1.4, 29.11.2026; sürüm notlarında HDR proje desteği ve altyazı (captions) düzeltmeleri geçiyor [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
