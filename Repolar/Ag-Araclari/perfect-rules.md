# Perfect-Rules (n0de-sudo/Perfect-Rules)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (son push 07.10.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/n0de-sudo/Perfect-Rules](https://github.com/n0de-sudo/Perfect-Rules) |
| Kategori | Ağ araçları (proxy trafik ayırma ve reklam engelleme kural seti) |
| Lisans | Yok (belirtilmemiş) |
| Ücret | Kural seti ücretsiz; README'de ücretli proxy hizmeti reklamı var |
| Yerel mi | Yerel · bir proxy istemcisi gerekir (Clash/Mihomo, V2rayN, Shadowrocket, Clash Mi, Karing) |
| Popülerlik | ≈3,3k yıldız (01.12.2026) |

## Ne yapar

Proxy istemcileri için hazır yönlendirme kuralları sunar: "yerel" siteleri doğrudan, yabancı siteleri proxy üzerinden gönderir ve reklam alan adlarını engeller. README'de Shadowrocket, Clash Mi, Clash/Mihomo ve V2rayN için yapılandırma dosyaları tablosu bulunur. Buradaki "yerel" trafik Çin içi siteleri kasteder. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Trafik ayırma kurallarını elle yazmak yerine hazır, güncel bir kural dosyası kullanmak. Depo açıklaması (Çince): V2rayN, Clash ve Karing için ayrıştırma kural dosyaları. [RESMÎ — GitHub API]

## Nasıl çalışır

Depo yapılandırma/kural dosyalarından oluşur; GitHub dil etiketi JavaScript. Proxy istemcisi bu dosyaları içe aktarıp alan adı/IP kurallarına göre bağlantıyı doğrudan, proxy ya da engelle olarak yönlendirir. [RESMÎ — GitHub API, README]

## Kurulum / kullanım

README'deki tabloda istemciye uygun yapılandırma dosyası seçilip istemciye içe aktarılır. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Clash/V2rayN kural sözdizimini ve trafik ayırma mantığını incelemek.
- **İşe yaramaz / sınırlar:**
  - Kurallar Çin merkezli ağ koşullarına göre hazırlanmıştır; başka ülkelerde "yerel/yabancı" ayrımı uymaz.
  - Lisans yok: içerik yasal olarak yeniden kullanılamaz ya da dağıtılamaz.
  - README'nin en üstünde indirimli ücretli proxy hizmeti reklamı ve indirim kodu var; ücretsiz kural seti, bir ticari proxy servisine yönlendiren tanıtım gibi duruyor. [TAHMİN — README'den çıkarım]
  - Proxy ve trafik yönlendirme araçlarının kullanımı ülkeye göre hukuken farklı değerlendirilebilir. [TAHMİN — genel değerlendirme]

## Alternatifler

- [FlClash](flclash.md) — kuralların içe aktarılabileceği çok platformlu Clash istemcisi (GPL-3.0).
- İstemcilerin kendi varsayılan kural setleri — üçüncü taraf reklam bağlantısı içermez.

## Projelerle ilgisi

Konu dışı; uygulamaların kendisine değil kullanıcının ağ yapılandırmasına ait.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh): [instagram.com/p/DgX9MawBUq8](https://www.instagram.com/p/DgX9MawBUq8/); 1.12.2026'da okundu, etkileşim yapılmadı. Videoda depo README'si görünüyor.

## Kaynaklar

- [Perfect-Rules GitHub](https://github.com/n0de-sudo/Perfect-Rules) [RESMÎ]
- GitHub API (01.12.2026): lisans yok, yıldız, son push 07.10.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
