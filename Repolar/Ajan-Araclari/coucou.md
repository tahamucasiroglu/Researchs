# Coucou (Louis-CFM/coucou)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (macOS 0.7.0; Windows / Linux / Android 0.6.0)

| Künye | |
|---|---|
| Bağlantı | [github.com/Louis-CFM/coucou](https://github.com/Louis-CFM/coucou) |
| Kategori | Ajan araçları (kodlama ajanı oturumlarını çentikten / ekranın üst kenarından izleme ve onaylama) |
| Lisans | Kod MIT; "Coucou" ve "Mochi" adları, karakter, simge, sesler ve görseller tüm hakları saklı (`LICENSE-ASSETS.md`) |
| Ücret | Ücretsiz (sohbet ve sesli asistan için kendi API anahtarın ya da mevcut aboneliğin) |
| Yerel mi | Yerel · macOS 15+, Windows 10 / 11, Linux (AppImage / deb / rpm), iOS 18+ (TestFlight), Android 11+; iPhone eşlemesi kullanıcının kendi iCloud'u üzerinden |
| Popülerlik | ≈7,5k yıldız, ≈1,2k fork (29.11.2026) |

## Ne yapar

Mac'in çentiğinde (Windows ve Linux'ta ekranın üst kenarında) yaşayan "Mochi" adlı animasyonlu küçük bir karakterdir; yapay zekâ kodlama ajanlarının oturumlarını canlı gösterir: ajan hangi dosyayı okuyor, neyi düzenliyor, hangi komutu çalıştırıyor, izin mi bekliyor, bitti mi. İzin isteklerine çentikten **Allow / Deny / Always** ile yanıt verilir. Örnek (kurgusal senaryo): başka bir pencerede çalışırken Claude Code bir komut için izin ister; Mochi çentikten çıkar, komutu gösterir, tek tıkla onaylarsın; ajan işi bitirince Mochi küçük bir sevinç zıplaması yapar ve düzenlenen dosyanın `+N −M` satır sayısına tıklayıp diff'i okursun. [RESMÎ — README]

Desteklenen ajanlar: Claude Code, Cursor, Codex, Gemini CLI, Antigravity, Copilot CLI, Muse Code, OpenCode, Amp, Hermes, Claude Desktop; başka ajanlar `--agent <name>` ile eklenebilir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Ajan arka planda çalışırken "izin mi bekliyor, bitti mi" diye terminale dönüp bakma ihtiyacını kaldırmak. README'ye göre benzer çentik yoldaşı tasarımları stüdyolarca gösterilmiş ama kullanıma açılmamıştı; Coucou bunun açık kaynak sürümü olarak yazıldı. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **macOS:** yerel Swift 6 / SwiftUI / AppKit, üçüncü taraf bağımlılık yok. Ada, çentiğe yapışan kenarlıksız bir `NSPanel`'dir (`hidden → petit → home` durum makinesi). Karakter görsel dosyası olmadan SwiftUI `Canvas` ile 60 fps çizilir.
- **Ajan bağlantısı:** küçük bir `nb-hook` betiği ajanın hook olaylarını alır ve Unix soketi üzerinden uygulamaya iletir; onay gerektiğinde tıklamanı bekler, sonra hook'u yanıtlar. Coucou çalışmıyorsa hook hemen çıkar, ajan engellenmez. Hook kurulurken `~/.claude/settings.json` yedeklenir ve yazmadan önce fark gösterilir. OpenCode, Amp ve Hermes hook yerine eklenti dosyasıyla bağlanır.
- **Windows / Linux:** Tauri 2 (Rust + TypeScript); ada odağı çalmayan, her zaman üstte duran saydam bir penceredir. Hook'lar `coucou-hook` üzerinden Windows'ta adlandırılmış kanal, Linux'ta Unix soketi kullanır. GNOME'da layer-shell olmadığından XWayland üzerinden çalışır.
- **iPhone:** Mac, oturumları kullanıcının özel CloudKit alanına yazar (hassas alanlar iCloud anahtarlarıyla şifreli); telefon kararları geri yazar, Mac yalnız beklediği istekle eşleşeni uygular. Canlı Etkinlikler, APNs anahtarını tutan durumsuz bir Cloudflare Worker aktarıcısından geçer; aktarıcı yalnız ajanın adını ve durumunu görür.
- **Android:** Kotlin + Jetpack Compose; telefon bağlantısı Windows / Linux uygulamasında (macOS'ta 0.6.0+) isteğe bağlı açılan, yalnız yerel ağda çalışan, eşleştirmede sertifikası sabitlenen TLS sunucusudur; varsayılan kapalı.
- Anahtarlar macOS Keychain / Windows Credential Manager / Linux Secret Service'te saklanır; telemetri ve hesap yok.

Proje ajan izlemenin çok ötesine büyümüştür: her yerde basılı tut-konuş dikte (çevrimdışı Parakeet, ≈650 MB, yalnız Apple silicon), toplantıya bot sokmadan görüşme kaydı ve özeti, « OK Coucou » sesli asistanı, çentikte e-posta, Stripe / GitHub / Vercel / n8n / Notion / Cal.com / Resend hapları, Spotify ve Apple Music denetimi, kripto portföyü, deneysel WhatsApp. Birçoğu yalnız macOS'un GitHub derlemesindedir. [RESMÎ — README]

## Kurulum / kullanım

```bash
# macOS (Homebrew)
brew tap louis-cfm/coucou https://github.com/Louis-CFM/coucou
brew install --cask coucou
```

- macOS: ya da Releases'tan `Coucou.zip` indirilip `Coucou.app` `/Applications`'a taşınır (README'ye göre imzalı ve noter onaylı derleme).
- Windows: `Coucou-Windows.msi` ya da `Coucou-Windows-setup.exe`.
- Linux: AppImage (`chmod +x Coucou-Linux-*.AppImage`), `sudo apt install ./Coucou-Linux-*.deb`, `sudo dnf install ./Coucou-Linux-*.rpm`; NixOS için `nix run github:Louis-CFM/coucou`.
- Kurulumdan sonra: Ayarlar → Claude Code → **Install hooks** (öteki ajanlar için ilgili bölüm).
- Ajan ya da anahtar olmadan denemek için: Settings → General → Demo → **Try demo mode**.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Birkaç kodlama ajanını arka planda çalıştırıp izin ve bitiş anlarını kaçırmamak; onayı masadan uzaktayken telefondan vermek; SwiftUI ile çentik arayüzü ya da hook tabanlı ajan izleme örneği incelemek.
- **İşe yaramaz / sınırlar:**
  - Genç ve çok hızlı büyüyen proje: ilk sürüm 27.09.2026, iki ayda 0.7.0'a kadar yirmiyi aşkın sürüm; 483 açık kayıt (issue + PR, 29.11.2026). Kapsam ajan izlemeden dikte, e-posta, portföy ve mesajlaşmaya genişlemiş; bu, bakım yükünü ve hata yüzeyini büyütür. [TAHMİN — değerlendirme]
  - Kod büyük ölçüde yapay zekâ ile yazılıyor: README "Claude Code ile yapıldı" der ve akıştaki son 20 commit'in 17'si `claude` yazar adıyla atılmış. Bağımsız güvenlik incelemesi bulunamadı.
  - **Windows kurulum dosyası kod imzalı değil**; SmartScreen "bilinmeyen yayıncı" uyarısı verir.
  - Uygulama ajanların ayar dosyalarına hook yazar (yedek alarak) ve onay kararlarını ajan adına iletir; telefondan verilen bir "Allow" bilgisayarda komut çalıştırır. Telefon bağlantısını yalnız güvendiğin ağda açmak gerekir.
  - **WhatsApp özelliği resmî değildir:** WhatsApp Web protokolünü konuşan topluluk ağ geçitleri (GOWA / OpenWA) üzerinden çalışır. README'nin kendi uyarısı: yalnız kendi hesabında kullan, WhatsApp kötüye kullanılan hesabı kısıtlayabilir. Resmî olmayan istemciler platform koşullarına aykırı sayılabilir ve hesap kısıtlama / kapatma riski taşır. [TAHMİN — genel risk değerlendirmesi]
  - Görüşme kaydı: karşı tarafa haber vermeden kayıt birçok ülkede hukuka aykırıdır; README de katılımcılara bildirmeyi söyler.
  - "Aboneliğinle sohbet" özelliği, zaten ödediğin resmî terminal aracını kendi hesabınla çağırır; bunun ilgili sağlayıcının kullanım koşullarına uygunluğu bu kayıtta doğrulanmadı.
  - Özelliklerin çoğu yalnız macOS'ta (çoğu da yalnız GitHub derlemesinde; App Store derlemesi kum havuzu nedeniyle kısıtlı). iPhone uygulaması TestFlight betasında.
  - Lisans: kodu çatallayıp dağıtabilirsin, ama kendi adın, simgen, karakterin ve seslerinle; "Coucou" / "Mochi" adı ve varlıkları yazılı izin olmadan dağıtılamaz.
  - "No telemetry" ve "anahtarlar cihazdan çıkmaz" README beyanıdır; bağımsız doğrulanmadı.

## Alternatifler

- [KuroCat](../Masaustu-Araclari/kurocat.md) — klavye ve fareye tepki veren şeffaf masaüstü kedisi; kodlama ajanı durum göstergesi olarak da kullanılıyor, çentikten onay verme tarafı yok; MIT.
- Ajanların kendi bildirimleri (terminal zili, sistem bildirimi) — ek uygulama gerektirmez; çentikten onay ya da canlı adım görünümü yoktur.
- [PI-Desktop](pi-desktop.md) — ajan oturumlarını ayrı bir yoldaşla değil, ajanı barındıran masaüstü uygulamasının içinden izleme; LGPL-3.0.

## Projelerle ilgisi

Ajan durumu gösteren yardımcı araçlar için desen: ajanın hook mekanizmasına küçük bir aktarıcı takıp olayları yerel soketten arayüze taşımak ve onayı aynı kanaldan geri döndürmek.
## Keşif kaynağı

Instagram gönderisi (@githubsignals), 29.09.2026. 29.11.2026'da okundu. Gönderideki iddia (Mac çentiğinde yaşayan Mochi; ajanın ne yaptığını, izin bekleyip beklemediğini ve bitip bitmediğini gösterir) README ile örtüşüyor; proje o tarihten sonra Windows, Linux, iPhone ve Android'e ve pek çok ek özelliğe genişlemiş.

## Kaynaklar

- [Coucou GitHub README](https://raw.githubusercontent.com/Louis-CFM/coucou/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/Louis-CFM/coucou/main/LICENSE) — MIT (kod) [RESMÎ]
- [LICENSE-ASSETS.md](https://raw.githubusercontent.com/Louis-CFM/coucou/main/LICENSE-ASSETS.md) — ad, karakter, simge, ses ve görsellerin kapsam dışı olduğu [RESMÎ]
- [Commit akışı](https://github.com/Louis-CFM/coucou/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/Louis-CFM/coucou/releases) — macOS 0.7.0, 29.11.2026; Windows / Linux / Android 0.6.0, 21.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
