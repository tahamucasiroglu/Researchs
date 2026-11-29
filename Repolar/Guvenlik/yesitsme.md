# yesitsme (0x0be/yesitsme)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: bakımsız görünüyor (commit akışında tek commit, Aralık 2021)

| Künye | |
|---|---|
| Bağlantı | [github.com/0x0be/yesitsme](https://github.com/0x0be/yesitsme) (eski adres `blackeko/yesitsme` buraya yönleniyor) |
| Kategori | Güvenlik (OSINT: ad ve kısmi iletişim bilgisinden Instagram hesabı eşleştirme; savunma tarafında "hesabım ne sızdırıyor" farkındalığı) |
| Lisans | Görünmüyor (depoda LICENSE dosyası yok; GitHub lisans alanı boş) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel Python 3 betiği · çalışırken Instagram'a ve üçüncü taraf bir dizin sitesine istek atar |
| Popülerlik | ≈3,2k yıldız, ≈330 fork (29.11.2026) |

## Ne yapar

Bir ad-soyad ile bir e-postanın ya da telefonun **bilinen parçalarını** (ör. ilk ve son harf, numaranın son iki hanesi) alır; o ada sahip Instagram hesaplarını toplar ve her hesabın Instagram tarafından maskeli gösterilen iletişim bilgisiyle karşılaştırır. Sonucu üç düzeyde verir: **HIGH** (ad, e-posta ve telefon uyuşuyor), **MEDIUM** (bir kısmı uyuşuyor), **LOW** (yalnız biri uyuşuyor). Örnek (savunma senaryosu, kurgusal): kendi adını ve kendi e-postanın bildiğin parçalarını verdiğinde hesabın HIGH olarak çıkıyorsa, seni yalnızca adından ve e-postanın birkaç harfinden tanıyan biri de hesabını aynı kesinlikle bulabilir demektir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

README aracı "çevrim içi araştırmalarda zaman kazandıran basit bir OSINT betiği" olarak tanımlar: aynı adı taşıyan onlarca hesabı elle tek tek karşılaştırma işini otomatikleştirir. [RESMÎ — README]

**Savunma / farkındalık değeri:** Hesabı gizliye almak gönderileri gizler, ama hesabın *var olduğunu* ve kime ait olduğunu gizlemez. Instagram'ın hesap kurtarma akışı, hesaba bağlı e-posta ve telefonun maskeli hâlini gösterir; bu kırıntılar ad ile birleşince hesap sahibine bağlanabilir. Araç bu sızıntının ne kadar belirleyici olduğunu somut gösterir. Korunma tarafı: Instagram ayarlarında telefon ve e-posta ile bulunabilirliği ve rehber eşitlemeyi kapatmak, hesapta gerçek ad-soyad yerine takma ad kullanmayı düşünmek, hesaba özel (başka yerde kullanılmayan) bir e-posta adresi bağlamak. [TAHMİN — genel gizlilik değerlendirmesi]

## Nasıl çalışır

[RESMÎ — README]

- Ada göre kullanıcı adı listesi, Instagram içeriğini dizinleyen üçüncü taraf bir siteden (dumpor.com) alınır.
- Her aday hesap için maskeli e-posta / telefon bilgisi, başka bir açık kaynak OSINT aracı olan Toutatis'in yöntemiyle Instagram'dan çekilir; bunun için bir Instagram oturumu gerekir.
- Maskeli değerler, kullanıcının verdiği parçalarla karşılaştırılıp üç düzeyli eşleşme üretilir. Sayısal bir puan yoktur; "güven puanı" denen şey bu üç düzeydir.
- Bağımlılıklar: `httpx`, `requests`, `beautifulsoup4`, `colorama` (hepsi 2021 sürümlerine sabitlenmiş).

## Kurulum / kullanım

```bash
git clone https://github.com/blackeko/yesitsme/
cd yesitsme
pip3 install -r requirements.txt
```

Betik komut satırından çalışır; parametreler README'de açıklanır. Bu kayıt, başkasını aramaya yönelik adım adım kullanım anlatmaz.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** **Kendi** hesabının ad + kısmi iletişim bilgisiyle ne kadar kolay bulunduğunu görmek; gizlilik eğitimi ve farkındalık sunumu; yazılı izinle yapılan kurumsal sosyal mühendislik / OSINT değerlendirmesi; "maskeli alan da kişisel veri sızdırır" konusunu tasarım dersi olarak incelemek.
- **İşe yaramaz / sınırlar:**
  - **Başkasının hesabını izinsiz araştırmak hukuken ve etik olarak sorunludur.** Bir kişinin adı, kullanıcı adı, e-postası ve telefonu kişisel veridir; bunları rızası olmadan toplayıp eşleştirmek KVKK kapsamında hukuka aykırı veri işleme sayılabilir, ısrarlı takip ve taciz gibi sonuçları ayrıca suç oluşturabilir. [TAHMİN — genel hukuki çerçeve, hukuki görüş değildir]
  - **Platform koşulları.** Instagram verisini otomatik araçla toplamak platform koşullarına aykırıdır; kullanılan hesap kısıtlanabilir ya da kapatılabilir. README'nin kendisi "tespit edilmemek için" istekler arasına bekleme koymayı ve ayrı (sahte) bir hesap kullanmayı önerir; bu, aracın koşullara aykırı çalıştığının yazarı tarafından da bilindiğini gösterir. [RESMÎ — README + TAHMİN]
  - **Eşleşme kanıt değildir.** Maskeli alanlar yalnızca birkaç karakter gösterir; aynı adı taşıyan ve aynı harflerle başlayıp biten e-postası olan başka biri de HIGH çıkabilir. Yanlış kişiyi "buldum" sanmak gerçek zarara yol açar. [TAHMİN]
  - **Büyük olasılıkla artık çalışmıyor.** Commit akışında tek commit var (23.12.2021); depoya son itme 17.08.2024. Araç, üçüncü taraf bir dizin sitesine ve Instagram'ın o günkü iç davranışına bağlı; ikisi de yıllar içinde değişmiş olabilir, 26 açık issue var. Bu kayıtta çalıştırılıp denenmedi. [TAHMİN]
  - Oturum çerezini bir betiğe vermek o hesaba tam erişim vermek demektir; kendi asıl hesabının çerezini üçüncü taraf koda vermek ayrı bir güvenlik riskidir. [TAHMİN]
  - Lisans dosyası yok: açık bir lisans verilmediği için kodu kopyalama, değiştirme ve yeniden dağıtma hakkı varsayılamaz.

## Alternatifler

- Instagram'ın kendi gizlilik ayarları ve "hesap bilgilerini indir" özelliği — kendi hesabının ne tuttuğunu görmenin resmî yolu.
- Toutatis — bu aracın dayandığı, tek bir hesabın maskeli iletişim bilgisini gösteren OSINT aracı (lisans bu kayıtta doğrulanmadı); aynı hukuki ve platform sınırları geçerlidir.
- Have I Been Pwned gibi sızıntı sorgulama hizmetleri — kendi e-postanın hangi veri ihlallerinde geçtiğini görmek için; farklı bir soruyu yanıtlar.

## Projelerle ilgisi

Hesap kurtarma ekranı tasarlayan her proje için ders: maskeli e-posta / telefon göstermek hesap sayımına ve kimlik eşleştirmeye kapı açar; kurtarma akışında hesabın var olup olmadığını ve bağlı iletişim bilgisinin parçalarını açığa vurmamak gerekir.

## Keşif kaynağı

Instagram gönderisi (@simplifyinai), 17.11.2026. 29.11.2026'da okundu. Gönderideki iddia (iletişim bilgisinden olası profil eşleşmeleri ve güven düzeyi) README ile örtüşüyor; ancak README "gizli profil"den özel olarak söz etmez, "güven puanı" sayısal değil üç düzeyli bir etikettir ve gönderi aracın 2021'den beri güncellenmediğini belirtmez.

## Kaynaklar

- [yesitsme GitHub README](https://raw.githubusercontent.com/0x0be/yesitsme/main/README.md) [RESMÎ]
- [Commit akışı](https://github.com/0x0be/yesitsme/commits/main.atom) — tek commit, 23.12.2021 [RESMÎ]
- [requirements.txt](https://raw.githubusercontent.com/0x0be/yesitsme/main/requirements.txt) [RESMÎ]
- Depo üst verisi (GitHub API, 29.11.2026): lisans alanı boş, son itme 17.08.2024, 26 açık issue [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
