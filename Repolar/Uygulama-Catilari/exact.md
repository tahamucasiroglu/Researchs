# Exact (expo/exact)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: beta (1.0 öncesi, her gün değişiyor)

| Künye | |
|---|---|
| Bağlantı | [github.com/expo/exact](https://github.com/expo/exact) |
| Kategori | Uygulama çatıları (tek kaynaktan web, iOS, macOS, Android, Linux uygulaması; yapay zekâ ajanlarının sürebileceği biçimde tasarlanmış) |
| Lisans | MIT (telif: 650 Industries, Inc. — Expo) |
| Ücret | Ücretsiz; paketlenmiş sürüm yok, depo klonlanıp kaynaktan derlenir |
| Yerel mi | Yerel · hızlı başlangıç Apple Silicon macOS'u hedefler (Rust, Bun 1.4.2, Apple derlemeleri için Xcode / Swift 6.4+); Linux ve Windows'ta web döngüsü ve kendi ana makineleri çalışır |
| Popülerlik | ≈5,2k yıldız, 166 çatal (27.11.2026); depo 02.11.2026'da açılmış |

## Ne yapar

Uygulamayı bir kez yazarsın; aynı kaynak web'de tarayıcının kendi DOM'u, iOS'ta UIKit, macOS'ta AppKit, Android'de Material 3 görünümlü donanım hızlandırmalı Canvas ve yerel `EditText`, Linux ve Windows'ta Exact'in kendi çizicisi ile çalışır. [RESMÎ — README]

Örnek: README'deki yapılacaklar listesi üç dosyadan oluşur — `app.contract` (arayüz), `app.ts` (veri), `app.test.contract` (test). Arayüz dosyasında renk ya da kontrol ölçüsü yazılmaz; her platform kendi düğmesini, onay kutusunu ve listesini çizer. Aynı test dosyası web, macOS ve iOS Simülatörü'nde değiştirilmeden çalışır. [RESMÎ — README]

README "cross-platform" yerine "all-platform" der: ortak en küçük paydaya inmek yerine her platformu kendi araçlarıyla doğru yapmayı hedeflediğini söyler. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

README üç öncelik sayar: [RESMÎ — README]

- **Ajan dostu olmak:** Kodlama ajanının (ve onu yöneten kişinin) uygulamayı derleyip çalıştırması, ekranı görmesi, dokunup yazması ve sonucu doğrulaması tek bir komut yüzeyinden yapılır; platform başına ayrı araç gerekmez.
- **Hız:** Soğuk açılışta ilk etkileşimli kare için 100 ms, kaydetten ekrana yansımaya 100 ms hedefi; ilk pikselden önce uygulama JavaScript'i çalışmaz.
- **Ödün vermemek:** Görünüm belirtilmezse platformun kendi kontrolleri; belirtilirse web standardı yerleşim, SVG, Canvas 2D, yay fiziği ve `wgpu` gölgelendiricileri.

## Nasıl çalışır

[RESMÎ — README]

- **Contract dili:** Arayüz, sıkı tipli ve gizli yan etkisi olmayan bir bildirim dilinde yazılır (`shape`, `component`, `state`, `derive`, `action`, `view`, `routes`…). Yerleşim ve özellik adları CSS'tekilerle aynıdır. Görünümlerde JavaScript ya da G/Ç olmaz; eylemlerde döngü ve `await` yoktur.
- **Derleyici → plan:** Dört geçişli derleyici (sözdizimi → tipler → analiz → indirgeme) `.contract` dosyalarını tablo ve bytecode'dan oluşan bir "plan"a çevirir; sabit veriler derleme anında plana gömülür.
- **Web:** Plan, ≈20 KB'lık bir DOM çalışma zamanı üzerinde tek bir ES modülüne derlenir; yerleşim ve boyamayı tarayıcı yapar.
- **Yerel:** Rust ile yazılmış bir sanal makine planı çalıştırır; yerleşimi yamalanmış Taffy hesaplar. Apple'da AppKit / UIKit sunum katmanları (presenter), Android'de HWUI `RenderNode`, Linux / Windows'ta ortak çizici kullanılır. Webview ve arayüz köprüsü yoktur.
- **Veri katmanı:** Uygulama mantığı TypeScript (yerelde önceden derlenmiş Hermes bytecode'u, web'de tarayıcı motoru) ya da Rust ile yazılır; tek bir HTTP / GraphQL isteği yetiyorsa doğrudan Contract içinde tanımlanır ve yerel derlemeye JavaScript motoru bağlanmaz. Ağ, dosya, SQLite, kamera ve gizli anahtar erişimi "grant" adlı izinlerle sınırlanır.
- **Ajan sürücüsü:** `scripts/agent.mjs` her platformu aynı 10 işlemle sürer: `tree`, `screenshot`, `tap`, `type`, `state`, `layout`, `logs`, `clock`, `prefer`, `perf`. Sürülen modda zaman yalnızca sürücü saati ilerletince akar (`clock +60000`); testler animasyon beklemek için `sleep` kullanmaz.
- **Tek komutla doğrulama:** `bun exact.mjs verify` derler, testleri çalıştırır; açık / koyu tema, farklı genişlikler, erişilebilirlik ağacı ve büyük yazı taşmalarını tek raporda denetler.
- **Paketler:** `packages/` altında 60'tan fazla birinci taraf paket (kamera, passkey, bildirim, konum, harita, ödeme, sağlık…); Swift / Kotlin / Rust ile yerel modül ve gerçek platform nesnesine erişim (`hatch`) vardır.

Depo yapısına bakıldığında ana dil Rust'tır; GitHub da depoyu Rust olarak etiketler. [RESMÎ — GitHub API]

## Kurulum / kullanım

Apple Silicon macOS için adımlar (README'den): [RESMÎ — README]

```bash
git clone https://github.com/expo/exact.git
cd exact
bun scripts/exact.mjs setup            # tek seferlik: Rust hedefleri, wasm-bindgen, Binaryen, Playwright Chromium, Hermes

bun scripts/exact.mjs new ../hello     # yeni uygulama iskeleti
cd ../hello
bun exact.mjs contract types app.contract -o app.contract.d.ts
bun exact.mjs web                      # geliştirme sunucusu: http://127.0.0.1:8765/
bun exact.mjs test web                 # *.test.contract dosyalarını çalıştırır
bun exact.mjs mac --run                # yerel macOS uygulaması
bun exact.mjs ios --run                # iOS Simülatörü
```

- Gerekenler: rustup ile Rust, Bun 1.4.2 (Node / npm gerekmez), Apple derlemeleri için Xcode ve Swift 6.4+. Chromium'u `setup` Playwright üzerinden kendisi indirir.
- İlk web çalıştırması araç zincirini birkaç dakikada derler; ilk yerel macOS / iOS derlemesi dizüstünde 10–15 dakika, sonrakiler 1–2 dakika sürer.
- Android için Android SDK ve ilgili Rust hedefi gerekir (`bun exact.mjs android`).
- iOS paketleri Linux ya da WSL 2 üzerinde Xcode çalıştırmadan derlenip imzalanabilir (Swift, xtool, LLVM 23, apple-codesign ile); çalıştırmak için yine macOS'ta Simülatör ya da gerçek iPhone gerekir.
- `setup --check` makinede değişiklik yapmadan ön koşulları denetler.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Aynı uygulamayı web ve yerel platformlara tek kaynaktan çıkarmak isteyen, işin büyük kısmını kodlama ajanına yaptırıp sonucu ekran görüntüsü ve testle doğrulatmak isteyenler; deterministik saat, ajan sürücüsü, bildirimsel arayüz dili gibi tasarım fikirlerini incelemek isteyenler.
- **İşe yaramaz / sınırlar:**
  - **Çok yeni ve kararsız:** Depo 02.11.2026'da açılmış; README "1.0 öncesi, her gün değişiyor" diyor. Paketlenmiş sürüm, API kararlılığı güvencesi ve geriye dönük uyumluluk katmanı yok; GitHub'da yayımlanmış sürüm (release) da yok. [RESMÎ — README, releases.atom]
  - **React / JSX yok:** React Native ve Flutter eklentileri çalışmaz; yeni bir dil (Contract) öğrenmek gerekir. Veri modülleri yalnızca saf JavaScript npm paketlerini içe aktarabilir. [RESMÎ — README]
  - **Platformlar eşit olgunlukta değil:** Windows "erken" aşamada (kontroller nötr görünümle çiziliyor, havadan güncelleme yok); Android'de Material 3 eşliği ve TalkBack doğrulaması sürüyor; Linux ve Windows'ta yerel kontrol yerine çizim kullanılıyor. [RESMÎ — README]
  - **Performans rakamları bağımsız doğrulanmadı:** 100 ms soğuk açılış, ≈20 KB çalışma zamanı, Android'de ≈90 ms ortanca açılış ve React 19 karşılaştırması (26 KB'a karşı 81 KB) projenin kendi ölçümleridir. [RESMÎ — README; bağımsız ölçüm bu kayıtta bulunmadı]
  - **Apple tarafı büyük ölçüde Mac ister:** macOS uygulaması ve iOS Simülatörü için Mac ve Xcode gerekir (Linux / WSL 2'de derlenen iOS paketini çalıştırmak için de macOS'taki Simülatör ya da gerçek bir iPhone gerekir); ilk yerel derlemeler 10–15 dakika sürer. [RESMÎ — README]
  - **Güvenlik:** `setup` makineye araç zincirleri, Chromium ve Hermes paketleri indirir. README'nin önerdiği akışta bir kodlama ajanı depoyu klonlayıp komut çalıştırır ve simülatörü ya da bağlı telefonu sürer. Geliştirme sunucusu `--lan` ile yerel ağa açılabilir. Ajanın tuttuğu "sürtünme notları" yerelde kalır, Expo'ya gönderim isteğe bağlıdır (`EXACT_FEEDBACK=0` ile makine genelinde kapatılır). [RESMÎ — README] Bu akışı güvenilen bir makinede ve ajanın izinlerini bilerek yürütmek gerekir. [bu kaydın değerlendirmesi]
  - **Mimari kararların bir bölümü kapalı:** Tasarım belgeleri (LLP) özel `expo/exact-llp` deposunda tutuluyor; isteğe bağlı Snapback istemcisi bu depoda yok. [RESMÎ — README]

Son commit'ler aynı gün içinde birden çok katkıcıdan geliyor; tek kişilik bir proje değil, Expo kuruluşunun deposu. [RESMÎ — commit akışı]

## Alternatifler

- React Native / Expo — JavaScript ve React ile yerel görünümler; olgun ekosistem ve sürümlü yayınlar (lisans bu kayıtta doğrulanmadı).
- Flutter — Dart ile kendi çizim motoru; her platformda kendi çizdiği bileşenler (lisans bu kayıtta doğrulanmadı).
- Tauri — web arayüzünü sistem webview'inde çalıştıran, Rust tabanlı masaüstü / mobil kabuk (lisans bu kayıtta doğrulanmadı).
- Kotlin Multiplatform / Compose Multiplatform — Kotlin ile ortak mantık ve arayüz (lisans bu kayıtta doğrulanmadı).

README'nin kendi karşılaştırması da React Native ve Flutter'ın olgun, sürümlü ve geniş eklenti havuzlu olduğunu açıkça kabul eder. [RESMÎ — README]

## Projelerle ilgisi

Aynı uygulamayı web ve birden çok yerel platforma çıkarması gereken, geliştirme ve testi yapay zekâ ajanına yaptırmak isteyen projelerde denenebilir; kararlı sürüm çıkana kadar üretim işi için risklidir.

## Keşif kaynağı

Instagram gönderisi (@gittrend.io, 16.11.2026); 27.11.2026'da okundu. Gönderideki iddialar (tek kaynak, web / macOS / iOS / Linux'ta yerel çalışma, ajanın derleyip çalıştırıp görüp test etmesi, Mac'te Xcode + Rust + Bun + Chrome, MIT, Expo kuruluşu) README ile örtüşüyor; README bugün Android'i de çalışan platformlar arasında sayıyor, Chrome'u ayrıca kurmak gerekmiyor (`setup` Playwright'ın Chromium'unu indiriyor; `CHROME` değişkeniyle başka bir tarayıcı gösterilebiliyor) ve gönderi projenin 1.0 öncesi, sürümsüz olduğunu belirtmiyor.

## Kaynaklar

- [Exact GitHub README](https://raw.githubusercontent.com/expo/exact/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/expo/exact/main/LICENSE) — MIT, © 2026 650 Industries, Inc. (Expo) [RESMÎ]
- [Commit akışı](https://github.com/expo/exact/commits/main.atom) — son commit 27.11.2026 [RESMÎ]
- [Sürüm akışı](https://github.com/expo/exact/releases.atom) — yayımlanmış sürüm yok (27.11.2026) [RESMÎ]
- [GitHub API depo bilgisi](https://api.github.com/repos/expo/exact) — yıldız, çatal, oluşturulma tarihi [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
