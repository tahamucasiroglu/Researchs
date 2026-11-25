# OpenTerminal (ErTasselli/OpenTerminal)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif (son commit 06.10.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/ErTasselli/OpenTerminal](https://github.com/ErTasselli/OpenTerminal) |
| Kategori | Finans (kendi sunucunda çalışan borsa / piyasa paneli) |
| Lisans | MIT |
| Ücret | Ücretsiz; isteğe bağlı yapay zekâ penceresi kendi Anthropic anahtarınla |
| Yerel mi | Kendi sunucunda / bilgisayarında |
| Popülerlik | ≈2,5k yıldız, 423 çatal (25.11.2026) |

## Ne yapar

Koyu, klavyeyle kullanılan terminal görünümlü piyasa paneli: anlık fiyat, mum grafik ve göstergeler, haber akışı, hisse tarayıcı, sektör ısı haritası, opsiyon zinciri, kripto, makro panel (Hazine getirileri, VIX), SQLite'ta portföy ve kâr/zarar, ekonomik takvim, isteğe bağlı Claude asistanı. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Ücretli terminal ve abonelik yerine API anahtarı gerektirmeden kişisel piyasa takibi ("Zero paid API keys, zero subscriptions"). README, verilerin resmî lisanslı akış değil herkese açık uç noktalardan geldiğini ve fiyatların gecikmeli / gösterge niteliğinde sayılması gerektiğini açıkça yazıyor. [RESMÎ — README]

## Nasıl çalışır

TypeScript; Next.js + Express. Pencereler react-grid-layout ile sürüklenip boyutlanır, düzen yerelde saklanır; ⌘K komut paleti, ⌥1–⌥9 pencere ekleme. Veri: Nasdaq herkese açık uç noktaları, yedek olarak Yahoo Finance → Stooq; FRED (makro), Forex Factory akışı. Yapay zekâ penceresi `ANTHROPIC_API_KEY` ister; `ANTHROPIC_BASE_URL` ve `ANTHROPIC_MODEL` ile değiştirilebilir, anahtar yoksa uygulamanın geri kalanı çalışır. [RESMÎ — README]

## Kurulum / kullanım

README'deki adımlarla Node.js projesi olarak kurulup çalıştırılır. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kişisel piyasa takibi; sürüklenip boyutlanan pencere düzeni + komut paleti arayüz örneği.
- **İşe yaramaz / sınırlar:** Gerçek zamanlı ve lisanslı veri yok; resmî olmayan uç noktalar her an değişebilir; yatırım kararı için kaynak değildir.

## Alternatifler

- Türkiye ve dünya piyasa verisi için resmî kaynaklar: [API/Finans-ve-Ekonomi](../../API/Finans-ve-Ekonomi/).

## Projelerle ilgisi

Panel tipi web uygulamaları için arayüz fikri: pencere düzeni, ⌘K komut paleti, düzenin yerelde saklanması; yapay zekâ özelliğinin isteğe bağlı tutulması.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh), 25.11.2026 (video, README görüntüleriyle anlatılıyor; bağlantı yorumlarda değil DM ile veriliyor).

## Kaynaklar

- [OpenTerminal GitHub README](https://github.com/ErTasselli/OpenTerminal) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/ErTasselli/OpenTerminal/main/LICENSE) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
