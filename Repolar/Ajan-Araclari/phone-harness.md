# phone-harness (phone-harness/phone-harness)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/phone-harness/phone-harness](https://github.com/phone-harness/phone-harness) |
| Kategori | Ajan araçları (kodlama ajanına gerçek telefonu kullandırma) |
| Lisans | MIT. Bulut hizmeti ayrı ve ticari |
| Ücret | Yerel kullanım ücretsiz; bulut Android emülatörü 20 $'lık planda, bulut iPhone için telefon başına 20 $ depozito |
| Yerel mi | İkisi · iPhone: macOS 15+ ve iOS 18+ (iPhone Mirroring); Android: adb (macOS, Linux, Windows); uv + Python 3.12 |
| Popülerlik | ≈5,7k yıldız (25.11.2026) |

## Ne yapar

Kodlama ajanının (Claude Code, Codex vb.) gerçek bir telefonu kullanmasını sağlar: dokunma, kaydırma, yazma ve ekranı okuma. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Ajanın masaüstü ve tarayıcıyla sınırlı kalmasını aşıp mobil uygulama akışlarını ajana yaptırmak.

## Nasıl çalışır

- Ajan Python betikleri yazar; hazır yardımcılar (`helpers.py`) yüklüdür, kendi yardımcılarını `~/.phone-harness/agent-workspace` altına kaydeder.
- iPhone: iPhone Mirroring penceresini yakalar, Apple Vision OCR ile okur, girdi olayları gönderir; Erişilebilirlik ve Ekran Kaydı izni ister.
- Android: adb ile ekran görüntüsü ve girdi; metin erişilebilirlik ağacından okunur; USB ya da Wi-Fi.
- Etiketsiz simgeler için görsel yetenekli model gerekir. MCP adresi şimdilik yalnız bulut cihazlarla çalışır.
- Kısıtlar: kilit açılınca iPhone yansıtması durur; PIN'li Android kullanıcı ister; çoklu dokunma, kamera ve Face ID yok; DRM'li video siyah görünür. [RESMÎ — README]

## Kurulum / kullanım

README'deki uv kurulumu; iPhone için Mac'te iPhone Mirroring, Android için adb bağlantısı açık olmalı. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kendi mobil uygulamanın uçtan uca testini ajana yaptırmak; tekrarlayan telefon işlerini otomatikleştirmek.
- **İşe yaramaz / sınırlar:** Resmî API'si olmayan sosyal platformlarda paylaşım ya da "hesap ısıtma" gibi kullanımlar platform şartlarına aykırıdır ve hesap kapatma riski taşır; README bulut hizmetini "stealth, real numbers, 2FA" diye tanıtıyor ve hesap/ToS uyarısı içermiyor.

## Alternatifler

- Appium, Maestro — klasik mobil test otomasyonu (bu kayıtta lisansları doğrulanmadı).

## Projelerle ilgisi

Mobil uygulama geliştirenler için ajanla uçtan uca test yöntemi (Android'de adb + erişilebilirlik ağacı, iOS'ta yansıtma + OCR); sosyal medya otomasyonu için değil.

## Keşif kaynağı

Instagram gönderisi (@githubsignals), ≈20.11.2026; bir yorumcu "IG/TikTok hesabı ısıtmak için" kullanmayı sormuş. 25.11.2026'da okundu. Ayrıca X gönderisi (@GithubProjects), 28.11.2026; 29.11.2026'da görüldü (kayıt yeniden doğrulanmadı).

## Kaynaklar

- [phone-harness GitHub README](https://raw.githubusercontent.com/phone-harness/phone-harness/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/phone-harness/phone-harness/main/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/phone-harness/phone-harness/commits/main.atom) — son commit 21.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
