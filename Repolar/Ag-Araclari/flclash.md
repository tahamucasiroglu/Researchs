# FlClash (concord-net/FlClash)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/concord-net/FlClash](https://github.com/concord-net/FlClash) |
| Kategori | Ağ araçları (proxy istemcisi) |
| Lisans | GPL-3.0 |
| Ücret | Ücretsiz (reklamsız); proxy sunucusu/aboneliği ayrıca gerekir |
| Yerel mi | Yerel · Android, Windows, macOS, Linux |
| Popülerlik | ≈66,8k yıldız (01.12.2026) |

## Ne yapar

ClashMeta (mihomo) çekirdeği üzerine Flutter ile yazılmış, çok platformlu bir proxy istemcisidir. Depo açıklaması: "ClashMeta tabanlı çok platformlu proxy istemcisi, reklamsız". [RESMÎ — GitHub API] Gönderiye göre tek bir abonelik bağlantısı içe aktarılır ve yalnız seçilen trafik proxy'den geçirilir. [3. TARAF — gönderi]

## Ne çözer (ne için yazıldı)

Clash biçimindeki proxy yapılandırmalarını ve kural tabanlı trafik ayırmayı (hangi alan adının doğrudan, hangisinin proxy üzerinden gideceği) tek bir arayüzle, birden çok işletim sisteminde kullanmak.

## Nasıl çalışır

Çekirdek ClashMeta (mihomo), arayüz Flutter'dır. [RESMÎ — GitHub API] Gönderideki platform ve seçmeli yönlendirme iddiaları Clash'in kural tabanlı yapısıyla uyumlu; README ayrıntılı okunmadı. [TAHMİN — çıkarım]

## Kurulum / kullanım

Platforma göre GitHub Releases sayfasındaki paket kurulur, ardından proxy sağlayıcısının verdiği abonelik bağlantısı içe aktarılır. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Zaten bir proxy sunucusu/aboneliği olan ve Clash kurallarını birden çok cihazda aynı arayüzle kullanmak isteyenler.
- **İşe yaramaz / sınırlar:**
  - Kendi başına bir VPN/proxy hizmeti değildir; sunucuyu kullanıcı getirir.
  - Depo daha önce farklı bir sahip adı altındaydı; taşınıp taşınmadığı doğrulanmadı. [RESMÎ — GitHub API, ayrıntı doğrulanmadı]
  - GitHub aramasında FlClash adını kullanan ve "ücretsiz node" dağıtan lisanssız tanıtım depoları da çıkıyor; bunlar güvenilmez. İndirme yalnız asıl depodan yapılmalı.
  - Proxy ve trafik yönlendirme araçlarının kullanımı ülkeye göre hukuken farklı değerlendirilebilir; yerel mevzuat ayrıca kontrol edilmeli. [TAHMİN — genel değerlendirme]

## Alternatifler

- [Perfect-Rules](perfect-rules.md) — Clash/Mihomo ve V2rayN için hazır trafik ayırma kuralları (istemci değil, kural seti).
- [zapret](zapret.md) — proxy olmadan DPI tabanlı engellemeyi atlatma; farklı yaklaşım (MIT).

## Projelerle ilgisi

Konu dışı; uygulamaların kendisine değil kullanıcının ağ yapılandırmasına ait bir araç.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh): [instagram.com/p/DgZEYX_ONmA](https://www.instagram.com/p/DgZEYX_ONmA/); 1.12.2026'da okundu, etkileşim yapılmadı. Gönderide depo bağlantısı yok; asıl depo GitHub aramasında en çok yıldızlı sonuç olarak bulundu.

## Kaynaklar

- [FlClash GitHub](https://github.com/concord-net/FlClash) [RESMÎ]
- GitHub API (01.12.2026): lisans, yıldız, son push 26.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
