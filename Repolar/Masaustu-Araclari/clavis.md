# Clavis Shell (StatIndet/quickshell)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif geliştirme (README: "under active development")

| Künye | |
|---|---|
| Bağlantı | [github.com/StatIndet/quickshell](https://github.com/StatIndet/quickshell) |
| Kategori | Masaüstü araçları (Linux / Wayland masaüstü kabuğu) |
| Lisans | GPL-3.0 (üçüncü taraf parçaların lisans notları `licenses/` klasöründe; ör. hava durumu animasyonu MIT lisanslı bir web projesinden uyarlanmış) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · yalnız Linux; niri Wayland pencere yöneticisi gerekir; tek komutlu kurulum Arch tabanlı x86_64 sistemleri hedefler; Qt 6.8+, Quickshell |
| Popülerlik | ≈950 yıldız, 58 fork (02.12.2026) |

## Ne yapar

[niri](https://github.com/YaLTeR/niri) (kaydırmalı döşeme yapan bir Wayland pencere yöneticisi) için yazılmış hazır bir masaüstü kabuğudur: üst çubuk, dock, uygulama başlatıcı/arama, kenar çubukları, hızlı ayarlar ve kontrol merkezi (ses, ağ, Bluetooth gibi sistem kontrolleri), sistem/medya kartları, hava durumu, kilit ekranı, güç menüsü, ekran bölgesi seçici, duvar kâğıdı ve duvar kâğıdından türetilen dinamik renk teması. Kendi masaüstü öğelerini tek tek yazmak yerine, niri'nin üstüne bütünlüklü bir arayüz koyarsın. [RESMÎ — README, depo yapısı ve belgeler]

Örnek: niri kullanan biri Clavis'i kurup niri kullanıcı servisiyle başlatır; duvar kâğıdını değiştirdiğinde çubuk, kenar çubukları ve kartların renkleri matugen ile yeni duvar kâğıdından türetilir; kenar çubuğunda animasyonlu güncel hava durumu ve çalan müziğin kontrolleri görünür. [RESMÎ — README ekran görüntüleri ve belgeler; akış özetlendi]

## Ne çözer (ne için yazıldı)

niri yalnız bir pencere yöneticisidir; çubuk, bildirim, başlatıcı, kilit ekranı gibi parçalar ayrı ayrı kurulup ayarlanır. Quickshell, bu parçaları QML ile yazmaya yarayan bir araç takımıdır; Clavis da onun üzerine niri'ye özel, hazır ve tutarlı görünümlü bir kabuk sunar. Linux masaüstünü kişiselleştirme ("rice") topluluğuna yönelik bir projedir. [RESMÎ — README / depo konuları]

## Nasıl çalışır

[RESMÎ — README ve docs/]

- [Quickshell](https://quickshell.org/) + QML + Qt 6 arayüzü; performans ya da sistem erişimi gereken yerlerde yerel C++ modülleri (CMake ile derlenir; PipeWire, libcava ses görselleştirme, libudev, xkbcommon vb.).
- Klasörler: `Modules/` (Bar, ControlCenter, Dock, Launcher, Lock, QuickSettings, Sidebars, Wallpaper, Map, PowerMenu…), `Services/`, `Widgets/`, `matugen/` (dinamik tema), `i18n/` (çeviriler), `tests/`.
- Kurulumda iki proje birlikte gelir: `clavis-shell` (kabuk) ve `key-cli` (sistem ölçümleri ve yardımcı komut aracı). Kurulum betiği en son tarihli sürümü seçer, sürümün `SHA256SUMS` listesine göre denetler, `PKGBUILD`'leri kullanıcı olarak derleyip pacman ile kurar; AUR yardımcı aracı gerekmez ama `libcava`, `qt6-m3shapes-git` gibi bağımlılıklar AUR'dan gelir.
- Kurulumda beş tercih sorulur (varsayılan `[Y/n]`): klavye erişimi, CPU güç sensörü erişimi, kabuğu niri servisiyle açmak, pano geçmişi izleyicisini açmak, servisleri hemen başlatmak.
- Esin aldığı/parça aldığı projeler README'de listelenmiş: end-4/dots-hyprland, DankMaterialShell, Caelestia Shell, qml-niri, Breezy Weather, Zen Browser (renk paleti algoritmaları), m3shapes.

## Kurulum / kullanım

Belgeye (`docs/installation.md`) göre, Arch uyumlu x86_64 sistemde, root olarak değil masaüstü kullanıcısı olarak:

```bash
# Önce ne kurulacağını görmek için (kurulum yapmaz)
curl -fsSL https://raw.githubusercontent.com/StatIndet/quickshell/main/install.sh | bash -s -- --dry-run

# Kurulum
curl -fsSL https://raw.githubusercontent.com/StatIndet/quickshell/main/install.sh | bash
```

`curl | bash` kalıbı, indirilen betiği okumadan çalıştırmak demektir; önce betiği ve `--dry-run` çıktısını incelemek iyi olur. Kurulum ilk adımda `pacman -Syu` ile sistemi günceller.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Zaten niri kullanan ya da niri'ye geçmek isteyen, Arch tabanlı dağıtımda hazır, şık bir kabuk isteyen; Quickshell/QML ile kabuk yazmayı büyük, modüler bir örnek üzerinden öğrenmek isteyen.
- **İşe yaramaz / sınırlar:**
  - Yalnız Linux; Windows ve macOS yok. niri dışındaki pencere yöneticileri (Hyprland, Sway, GNOME, KDE) için yazılmamış.
  - Tek komutlu kurulum yalnız Arch uyumlu x86_64 sistemleri hedefler; diğer dağıtımlarda bağımlılıkları elle derlemek gerekir.
  - Klavye erişimi izni, etkin yerel kullanıcılara eşleşen klavye aygıtlarının **ham tuş vuruşlarına** erişim verir (belge bunu açıkça yazıyor; yalnız Caps Lock ışığını okumaktan daha geniştir). Pano geçmişi izleyicisi de kopyaladığın her şeyi (parolalar dahil) saklayabilir. İhtiyacın yoksa bu iki seçeneğe "hayır" demek mantıklıdır. [TAHMİN — belgeden çıkarılan güvenlik değerlendirmesi]
  - Tek geliştiricili proje: son 20 commit'in hepsi depo sahibinden; depo açıklaması "Works on my machine." Kurulum betiğindeki not, geliştiricinin tek tıkla kurulumu ve sürümü henüz test etmediğini ve projeyi kişisel bir "oyuncak proje" olarak sürdürdüğünü söylüyor; destek ve geriye uyumluluk sözü verilmiyor. [RESMÎ — install.sh yorumu]
  - Sürümler: v2026.9.12 ve v2026.9.25; son commit 12.11.2026, 13 açık issue (02.12.2026). Geri alma (rollback) yöneticisi yok; kaldırma pacman ile yapılır.
  - GPL-3.0: kodu alıp değiştirerek dağıtırsan türev işini de GPL-3.0 ile açman gerekir.

## Alternatifler

- [DankMaterialShell](https://github.com/AvengeMedia/DankMaterialShell) — Quickshell tabanlı başka bir hazır kabuk; Clavis esin aldığı projeler arasında sayıyor (desteklediği pencere yöneticileri ve lisans bu kayıtta doğrulanmadı).
- [Caelestia Shell](https://github.com/caelestia-dots/shell) — Quickshell tabanlı başka bir kabuk; Clavis esin aldığı projeler arasında sayıyor (desteklediği pencere yöneticileri ve lisans bu kayıtta doğrulanmadı).
- [end-4/dots-hyprland](https://github.com/end-4/dots-hyprland) — Hyprland için Quickshell tabanlı yapılandırma (lisans bu kayıtta doğrulanmadı).
- Waybar + fuzzel + mako gibi ayrı araçlar — daha hafif, parça parça kurulur, tek tema yok (lisanslar bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Qt/QML ile Wayland masaüstü bileşeni (çubuk, başlatıcı, bildirim, kilit ekranı) yazmak isteyen projeler için kapsamlı, modüler bir örnek; dinamik tema (matugen) ve yerel C++ modülü ile QML'i birleştirme deseni.

## Keşif kaynağı

Instagram gönderisi (@catnologix, 13.09.2026); 02.12.2026'da okundu. Gönderideki iddialar (niri için Quickshell tabanlı kabuk, sistem kontrolleri, kenar çubukları, hava durumu, medya, arama, dinamik tema, yalnız Linux) README, depo yapısı ve kurulum belgesiyle örtüşüyor; README'nin kendisi kısa, ayrıntılar `docs/` altında.

## Kaynaklar

- [Clavis GitHub README](https://raw.githubusercontent.com/StatIndet/quickshell/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/StatIndet/quickshell/main/LICENSE) — GPL-3.0 [RESMÎ]
- [Kurulum belgesi (docs/installation.md)](https://github.com/StatIndet/quickshell/blob/main/docs/installation.md) [RESMÎ]
- [Bağımlılıklar (docs/dependencies.md)](https://github.com/StatIndet/quickshell/blob/main/docs/dependencies.md) [RESMÎ]
- [install.sh](https://raw.githubusercontent.com/StatIndet/quickshell/main/install.sh) [RESMÎ]
- [Commit akışı](https://github.com/StatIndet/quickshell/commits/main.atom) — son commit 12.11.2026 [RESMÎ]
- [Sürümler](https://github.com/StatIndet/quickshell/releases) — v2026.9.25 [RESMÎ]
- [Quickshell](https://quickshell.org/) · [niri](https://github.com/YaLTeR/niri) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
