# zapret (bol-van/zapret)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: **EOL** — yalnız hata düzeltmesi; güncel sürüm [zapret2](https://github.com/bol-van/zapret2)

| Künye | |
|---|---|
| Bağlantı | [github.com/bol-van/zapret](https://github.com/bol-van/zapret) |
| Kategori | Ağ araçları (DPI tabanlı engelleme ve yavaşlatmayı atlatma) |
| Lisans | MIT — dosya kökte değil `docs/LICENSE.txt` içinde, bu yüzden GitHub depo sayfasında lisans rozeti görünmüyor |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · asıl hedef OpenWrt; Linux, FreeBSD, OpenBSD, Windows (özelliklerin çoğu), kısmen macOS, Android |
| Popülerlik | ≈17,6k yıldız, ≈1,3k çatal (25.11.2026) |

## Ne yapar

Üçüncü taraf sunucu ya da VPN gerektirmeden derin paket incelemesine (DPI) karşı çalışır: HTTP(S) engelleme/yavaşlatmayı ve protokol imzasıyla engellemeyi atlatmaya yardım eder. [RESMÎ — docs/readme.en.md]

## Ne çözer (ne için yazıldı)

İnternet servis sağlayıcısı düzeyindeki DPI tabanlı site engelleme ve yavaşlatma.

## Nasıl çalışır

C ile yazılmış araçlar: `nfqws` (NFQUEUE üzerinden paket değiştirici, DPI desenkronizasyonu), `tpws` (saydam proxy), `blockcheck` (hangi yöntemin çalıştığını deneme). Belgede iptables / nftables, OpenWrt, Android ve Windows başlıkları var. README başında dolandırıcı uyarısı: yazılımı yalnız kendi sayfasından ya da kendi kanalından indirmenizi isteyen, telif iddiasıyla bağlantı sildirmeye çalışan biri dolandırıcıdır. [RESMÎ — README]

## Kurulum / kullanım

Platforma göre belgedeki adımlar; önce `blockcheck` ile uygun yöntem bulunur. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kendi ağında, kendi sorumluluğunda erişim sorunu yaşayan ileri düzey kullanıcı; DPI tekniklerini öğrenmek.
- **İşe yaramaz / sınırlar:** Proje EOL, yeni özellik zapret2'de; ağ trafiğini değiştiren bir aracı başka bir ürüne gömmek hukuki ve güvenlik riski taşır; yerel mevzuat ayrıca değerlendirilmeli.

## Alternatifler

- [zapret2](https://github.com/bol-van/zapret2) — aynı yazarın güncel sürümü (lisansı bu kayıtta doğrulanmadı).
- VPN / şifreli DNS — farklı yaklaşım, üçüncü taraf sunucu gerekir.

## Projelerle ilgisi

Konu dışı; uygulamaların kendisine değil kullanıcının ağ yapılandırmasına ait bir araç.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh), 24.11.2026; 25.11.2026'da okundu.

## Kaynaklar

- [zapret GitHub](https://github.com/bol-van/zapret) [RESMÎ]
- [docs/LICENSE.txt](https://raw.githubusercontent.com/bol-van/zapret/master/docs/LICENSE.txt) [RESMÎ]
- [docs/readme.en.md](https://github.com/bol-van/zapret/blob/master/docs/readme.en.md) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
