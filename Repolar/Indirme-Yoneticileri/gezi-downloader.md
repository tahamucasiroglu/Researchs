# GeZi (huaotem-bot/GeZi-downloader)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/huaotem-bot/GeZi-downloader](https://github.com/huaotem-bot/GeZi-downloader) |
| Kategori | İndirme yöneticileri (Çin bulut diskleri için) |
| Lisans | AGPL-3.0 |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Windows, .NET Framework 4.8 |
| Popülerlik | ≈3,3k yıldız (01.12.2026) |

## Ne yapar

"Güvercin İndirici" (GeZi) adlı Windows uygulaması; Quark, UC, Aliyun (Alibaba Cloud Drive) ve Xunlei bulut disklerinde paylaşılan dosyaları, önce kendi diskine kaydetmeden (aktarmasız) indirir. README'ye göre dosya başına 4096'ya kadar bağlantı, kesintide kaldığı yerden devam, indirirken oynatma ve çoklu hesap desteği vardır. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Çin bulut disklerinden paylaşılan dosyayı hızlı indirmek; paylaşımı önce kendi hesabına kopyalama adımını atlamak. Gönderi iddiaları README ile uyumlu. [3. TARAF — gönderi]

## Nasıl çalışır

C# ile .NET Framework 4.8 + WPF masaüstü uygulaması; dosyayı çok sayıda paralel bağlantıya bölerek indirir. [RESMÎ — GitHub API, README]

## Kurulum / kullanım

GitHub sayfasındaki Windows sürümü indirilip çalıştırılır; .NET Framework 4.8 gerekir. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Bu dört Çin bulut diskinden içerik indirmesi gerekenler; paralel bağlantılı indirmenin nasıl yapıldığını incelemek.
- **İşe yaramaz / sınırlar:**
  - Bu disklerin hız sınırlarını aşmaya yönelik bir araç; hizmet koşullarına aykırı olabilir, hesap kısıtlaması riski kullanıcıya aittir. [TAHMİN — çıkarım]
  - Yalnız Windows.
  - Depo yeni: 4 Ekim 2026'da açıldı. [RESMÎ — GitHub API]
  - Bulut disk hesap bilgileri üçüncü taraf bir uygulamaya verilir; güven değerlendirmesi kullanıcıya kalır. [TAHMİN — genel değerlendirme]

## Alternatifler

- [Ghost Downloader 3](ghost-downloader-3.md) — genel amaçlı çok protokollü indirici (GPL-3.0).
- [Prism](prism.md) — 32 paralel bağlantılı, kaldığı yerden süren masaüstü indirici (MIT).
- [Mister Download Manager](mister-download-manager.md) — Rust ile IDM benzeri yönetici (GPL-3.0+).

## Projelerle ilgisi

Konu dışı; belirli bulut disk hizmetlerine özel bir son kullanıcı aracı.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh): [instagram.com/p/DgXx3iVNIlh](https://www.instagram.com/p/DgXx3iVNIlh/); 1.12.2026'da okundu, etkileşim yapılmadı. Videoda depo README'si görünüyor.

## Kaynaklar

- [GeZi-downloader GitHub](https://github.com/huaotem-bot/GeZi-downloader) [RESMÎ]
- GitHub API (01.12.2026): lisans, yıldız, oluşturulma 04.10.2026, son push 15.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
