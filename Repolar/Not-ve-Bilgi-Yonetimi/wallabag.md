# wallabag (wallabag/wallabag)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (olgun; 2013'ten beri)

| Künye | |
|---|---|
| Bağlantı | [github.com/wallabag/wallabag](https://github.com/wallabag/wallabag) |
| Kategori | Not ve bilgi yönetimi (sonra-oku: web sayfalarını kaydedip sade biçimde okuma) |
| Lisans | MIT |
| Ücret | Kendi sunucunda ücretsiz; wallabag.it barındırılan hizmet seçeneği (fiyat bu kayıtta doğrulanmadı) |
| Yerel mi | Kendi sunucunda (PHP web uygulaması, `composer.json`'a göre PHP ≥ 8.2) ya da wallabag.it · Android, iOS uygulamaları ve tarayıcı eklentisi |
| Popülerlik | ≈13,1k yıldız, ≈920 fork (29.11.2026) |

## Ne yapar

Web sayfalarını sonra okumak üzere kaydeden web uygulamasıdır. Sayfanın asıl içeriğini çıkarır; açılır pencereler ve dikkat dağıtan ögeler olmadan okursun. Örnek: tarayıcı eklentisiyle uzun bir makaleyi tek tıkla kaydedersin; wallabag metni ayıklayıp saklar, sonra telefondaki uygulamadan sade görünümde okursun. Makaleler sınıflandırılabilir. [RESMÎ — README, depo açıklaması]

Adı her zaman küçük harfle yazılır: **wallabag**. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Okuma listesini üçüncü taraf bir hizmete bağlamadan kendi sunucunda tutmak. Kapanan ya da koşulları değişen sonra-oku hizmetlerinde biriken arşivin kaybolma riskini ortadan kaldırır. [TAHMİN — genel değerlendirme]

## Nasıl çalışır

- PHP (Symfony) web uygulaması. İçerik çıkarma Graby, php-readability ve ftr-site-config (site başına ayıklama kuralları) üzerine kuruludur. [RESMÎ — README, composer.json]
- Ekosistem ayrı depolardadır: Android uygulaması (`wallabag/android-app`), iOS uygulaması (`wallabag/ios-app`), tarayıcı eklentisi (`wallabag/wallabagger`); GNOME uygulaması proje tarafından sürdürülmez. [RESMÎ — README]
- Belgeler doc.wallabag.org'da, kaynakları depodaki `doc/` klasöründedir. Veritabanı seçenekleri ve diğer kurulum yolları (Docker vb.) README'de değil, kurulum belgesindedir; bu kayıtta ayrıca doğrulanmadı.

## Kurulum / kullanım

Önce [gereksinim belgesine](https://doc.wallabag.org/en/admin/installation/requirements.html) bakılır, sonra:

```bash
git clone https://github.com/wallabag/wallabag.git
cd wallabag && make install
```

Sistemdeki varsayılan `make` GNU make değilse `gmake install`. Ardından web sunucusunda bir sanal konak (virtual host) tanımlanır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Okuma arşivini kendi sunucunda tutmak isteyenler; reklam ve açılır pencere olmadan uzun yazı okumak; araştırma için kaynak biriktirmek.
- **İşe yaramaz / sınırlar:**
  - Tek ikili değil: PHP, web sunucusu ve veritabanı kurup güncel tutmak gerekir; güncelleme ve yedek kullanıcıya kalır.
  - İçerik ayıklama her sitede çalışmaz: JavaScript ile yüklenen ya da ödeme duvarı arkasındaki sayfalarda eksik / boş metin gelebilir; site kuralları (ftr-site-config) topluluk bakımındadır. [TAHMİN — genel değerlendirme]
  - Kaydedilen metin başkalarının telifli içeriğidir; kişisel okuma arşivi olarak kullanılır, herkese açık yeniden yayımlamak ayrı bir hukuki konudur. [TAHMİN]
  - Kararlı sürüm 2.6.19 (24.11.2026); 2.7.0 hâlâ alfa (2.7.0-alpha.2, 24.11.2026). Depoda 740 açık issue / PR var.
  - İnternete açık kurulumda sunucu güvenliği (HTTPS, güncelleme, kayıt açık / kapalı ayarı) kullanıcının sorumluluğundadır.

## Alternatifler

- Readeck, linkding, Karakeep — kendi sunucunda barındırılan yer imi / sonra-oku araçları (lisans bu kayıtta doğrulanmadı).
- Tarayıcının okuma listesi / okuyucu görünümü — kurulum yok; arşiv ve eşitleme sınırlı.

## Projelerle ilgisi

Araştırma sırasında okunacak kaynakları kalıcı ve aranabilir biçimde biriktirmek; Graby tabanlı içerik çıkarma, makale metni ayıklayan başka araçlar için de örnek.

## Keşif kaynağı

Instagram gönderisi (@githubfinds.ai), 26.11.2026. 29.11.2026'da okundu. Gönderideki iddia (web sayfalarını kaydetmek için ücretsiz, kendi sunucunda barındırılabilen çözüm) README ile uyuşuyor.

## Kaynaklar

- [README](https://raw.githubusercontent.com/wallabag/wallabag/master/README.md) [RESMÎ]
- [COPYING.md](https://raw.githubusercontent.com/wallabag/wallabag/master/COPYING.md) — MIT (depoda `LICENSE` adlı dosya yok) [RESMÎ]
- [composer.json](https://raw.githubusercontent.com/wallabag/wallabag/master/composer.json) — PHP ≥ 8.2 [RESMÎ]
- [Commit akışı](https://github.com/wallabag/wallabag/commits/master.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/wallabag/wallabag/releases) — 2.6.19, 24.11.2026 [RESMÎ]
- [Belgeler](https://doc.wallabag.org) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
