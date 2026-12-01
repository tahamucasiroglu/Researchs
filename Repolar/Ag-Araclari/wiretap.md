# Wiretap (aixisstudio/Wiretap)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (sürüm v1.9.0)

| Künye | |
|---|---|
| Bağlantı | [github.com/aixisstudio/Wiretap](https://github.com/aixisstudio/Wiretap) |
| Kategori | Ağ araçları (yerel ağ izleyici, isteğe bağlı engelleme) |
| Lisans | AGPL-3.0 |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · yönetici/root yetkisi; Windows'ta Npcap; kaynaktan derlemek için Python 3.11+ ve Node 18+ |
| Popülerlik | ≈896 yıldız (01.12.2026) |

## Ne yapar

Bilgisayardan dışarı giden ağ trafiğini izleyen yerel bir araçtır; asıl farkı, veri dışarı çıktığı anda kullanıcının bilgisayar başında olup olmadığına bakmasıdır. İşletim sisteminin boşta kalma süresini okuyarak, kimse başında değilken giden hassas veriyi `UNATTENDED_EXFIL` olarak işaretler. Örnek (kurgusal senaryo): gece kimse bilgisayar başında değilken bir süreç dışarıya büyük miktarda veri gönderirse bu bağlantı ayrıca işaretlenir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Kullanıcı başında değilken arka planda gerçekleşen veri sızmasını (exfiltration) fark etmek. Gönderide "ücretsiz, yerel çalışan güvenlik duvarı" diye tanıtılıyor; README'ye göre ise esas olarak bir ağ izleyicidir, engelleme isteğe bağlı bir katmandır. [RESMÎ — README] / [3. TARAF — gönderi]

## Nasıl çalışır

[RESMÎ — README]

- Paketleri yakalar (Windows'ta Npcap ile), bu yüzden yönetici yetkisi ister.
- İşletim sisteminin boşta kalma süresiyle giden trafiği eşleştirir; başında kimse yokken giden hassas veriyi işaretler.
- İsteğe bağlı engelleme: netsh, iptables ve pf ile kural yazma, IP engelleme, süreci öldürme, kilitleme modu ve DNS güvenlik duvarı.
- Depo dili Python; kaynaktan derlemede Node 18+ da gerekir. [RESMÎ — GitHub API]

## Kurulum / kullanım

Hazır sürümler GitHub Releases sayfasında (v1.9.0); kaynaktan derleme için Python 3.11+ ve Node 18+ gerekir, Windows'ta ayrıca Npcap kurulmalıdır. Ayrıntılı adımlar README'dedir; bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Geliştirme ya da kişisel makinede hangi sürecin, kullanıcı yokken dışarıya ne gönderdiğini görmek; ağ izleme ve veri sızması tespiti kavramlarını öğrenmek.
- **İşe yaramaz / sınırlar:**
  - "Firewall" iddiası kısmen doğru: yazarın DEV yazısında engelleme "yalnız görselleştirme" diye geçiyor; tam bir güvenlik duvarı olup olmadığı belirsiz. [ÇELİŞKİLİ — README / yazarın DEV yazısı]
  - macOS ve Windows sürümleri imzasız ya da noter onaysız; işletim sistemi uyarı verir, indirilen ikilinin kaynağına güvenmek kullanıcıya kalır. [RESMÎ — README]
  - Yönetici/root yetkisiyle tüm trafiği gören bir araçtır; gönderi yorumlarında, Wiretap'in kendisinin dışarıya bağlantı kurup kurmadığının başka bir araçla kontrol edilmesi önerilmiş. [3. TARAF — gönderi yorumu]
  - Depo yeni: 1 Ekim 2026'da açıldı. [RESMÎ — GitHub API]
  - AGPL-3.0: kodu değiştirip ağ üzerinden hizmet olarak sunanların kaynak kodu paylaşması gerekir.

## Alternatifler

- İşletim sisteminin kendi güvenlik duvarı (Windows Defender Firewall, `iptables`/`nftables`, macOS `pf`) — Wiretap'in engelleme katmanı da bunları kullanır.
- Giden bağlantıları süreç bazında soran uygulama güvenlik duvarları (ör. OpenSnitch, Little Snitch) — farklı yaklaşım; lisans ve özellikleri bu kayıtta doğrulanmadı.
- Ağ araçlarının geri kalanı: [Ağ araçları](./).

## Projelerle ilgisi

Doğrudan ilgisi yok; en fazla geliştirme makinesinde ağ izleme aracı olarak kullanılabilir.

## Keşif kaynağı

Instagram gönderisi (@gittrend.io): [instagram.com/p/DgYyY8duY2t](https://www.instagram.com/p/DgYyY8duY2t/); 1.12.2026'da okundu, etkileşim yapılmadı. Videoda README görünüyor; açıklamadaki "veri dışarı çıktığında başında olup olmadığını bilen güvenlik duvarı" iddiası README ile kısmen örtüşüyor.

## Kaynaklar

- [Wiretap GitHub](https://github.com/aixisstudio/Wiretap) — README, sürümler [RESMÎ]
- GitHub API (01.12.2026): lisans, yıldız, oluşturulma 01.10.2026, son push 01.12.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
