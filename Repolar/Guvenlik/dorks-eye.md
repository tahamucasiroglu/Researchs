# Dorks Eye (BullsEye0/dorks-eye)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (v2.0)

| Künye | |
|---|---|
| Bağlantı | [github.com/BullsEye0/dorks-eye](https://github.com/BullsEye0/dorks-eye) |
| Kategori | Güvenlik (arama motoru "dork" sorgularının sonuç bağlantılarını toplayan betik; savunma tarafında kendi alan adının arama motorlarına ne sızdırdığını görme) |
| Lisans | AGPL-3.0 |
| Ücret | Ücretsiz (bağış / sponsorluk ve yazarın ücretli kursuna bağlantılar var) |
| Yerel mi | Yerel Python 3 betiği · arama motorlarına istek atar; Kali Linux, Parrot Security OS, BlackArch ve Termux'ta denenmiş (README) |
| Popülerlik | ≈950 yıldız, ≈170 fork (29.11.2026) |

## Ne yapar

"Dork", arama motorlarının gelişmiş operatörleriyle (belirli bir siteyle sınırlama, dosya türüne ya da başlığa göre süzme gibi) yazılmış, normalde gözden kaçan sayfaları öne çıkaran sorgudur. Dorks Eye, verdiğin sorguyu seçtiğin arama motorunda çalıştırır ve yalnızca sonuç bağlantılarını (reklamsız) listeler; kaç sonuç istediğini sen belirlersin ve çıktıyı dosyaya kaydedebilirsin. v2.0 ile beş motor desteklenir: DuckDuckGo, Bing, Google, Brave Search, Yandex; hepsinde birden arama seçeneği de vardır. Örnek (savunma senaryosu, kurgusal): bir site sahibi, kendi alan adıyla sınırlı sorgular çalıştırarak arama motorlarının dizine eklediği, aslında açıkta olmaması gereken sayfa ve dosyaların bağlantı listesini çıkarır ve bunları kapatır. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Arama motorlarında elle tek tek sorgu çalıştırıp sonuç sayfalarından bağlantı kopyalama işini otomatikleştirir. README, v2.0'ın nedenini açıkça yazar: Google otomatik aramaları giderek daha sert engellediği için dört motor daha eklenmiştir. [RESMÎ — README]

**Savunma / farkındalık değeri:** Arama motorları, yanlış yapılandırılmış sunucuların açıkta bıraktığı şeyleri (yönetim girişleri, yedek ve yapılandırma dosyaları, dizin listeleri, belgeler) dizine ekler. Bir saldırgan bunları hiç hedefe dokunmadan, yalnızca arama yaparak bulabilir. Aynı yöntemi kendi alan adın için uygulamak, sızıntıyı başkasından önce görmenin ucuz bir yoludur; düzeltme tarafı erişim denetimi, hassas dosyaları web kökünden çıkarma ve arama motorlarının kaldırma araçlarıdır (`robots.txt` tek başına koruma değildir, yalnızca dizine eklemeyi rica eder). [TAHMİN — genel güvenlik değerlendirmesi]

## Nasıl çalışır

[RESMÎ — README + requirements.txt]

- Tek dosyalık etkileşimli Python 3 betiği; açılışta arama motoru sorulur (tek motor ya da hepsi).
- Bağımlılıklar: `ddgs`, `googlesearch-python`, `requests`, `beautifulsoup4`; yani motorların resmî API'leri değil, sonuç sayfalarını kazıyan kütüphaneler kullanılır.
- Betik sayfaları ziyaret edip zafiyet taraması yapmaz; yalnızca arama motorunun döndürdüğü bağlantıları listeler. README'deki "potansiyel olarak zafiyetli sayfaları toplar" ifadesi sorgunun niteliğine bağlıdır, aracın bir zafiyet doğrulaması yoktur. [TAHMİN — README ve bağımlılıklardan çıkarım; kaynak kod satır satır incelenmedi]
- Yazar ayrı bir depoda hazır sorgu derlemesi de yayımlar (README'ye göre 13.760 sorgu).

## Kurulum / kullanım

```bash
git clone https://github.com/BullsEye0/dorks-eye.git
cd dorks-eye
python3 -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip3 install -r requirements.txt
python3 dorks-eye.py
```

Betik etkileşimlidir; arama motorunu, sorguyu ve sonuç sayısını sorar. Bu kayıt sorgu örneği vermez.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** **Kendi** alan adlarının ya da yazılı izin ve kapsam tanımı olan bir sızma testinin keşif aşamasında arama motorlarına sızmış içeriği envanterlemek; güvenlik eğitimi; birden çok motorun sonuçlarını tek listede görmek.
- **İşe yaramaz / sınırlar:**
  - **Yalnız izinli ve yasal kullanım.** Arama yapmak tek başına suç değildir; ancak bulunan bağlantılardaki sistemlere izinsiz girmek, açıkta kalmış parola ya da kişisel veriyi indirmek, kullanmak ya da yaymak suçtur (Türkiye'de TCK'nın bilişim sistemine girme ve kişisel verileri hukuka aykırı ele geçirme hükümleri; kişisel veri bakımından ayrıca KVKK). "Zafiyetli hedef listesi toplamak" izinli bir kapsam olmadan meşru bir kullanım değildir. [TAHMİN — genel hukuki çerçeve, hukuki görüş değildir]
  - README'nin "dork'larla neler bulunur" listesi (kullanıcı adı ve parolalar, banka bilgileri, devlet / askerî veri…) aracın saldırı amaçlı da tanıtıldığını gösterir; README'de izin, kapsam ya da yasal kullanım uyarısı **yoktur**. Kullanım sınırını çizmek tamamen kullanıcıya kalır. [RESMÎ — README]
  - **Arama motorlarının koşulları.** Otomatik sorgu ve sonuç kazıma, arama motorlarının kullanım koşullarına genellikle aykırıdır; README de çok istek atınca CAPTCHA ve IP engeli geldiğini, Google'ın çoğu zaman engellediğini söyler. Sonuçlar bu yüzden eksik ve tutarsız olabilir. [RESMÎ — README + TAHMİN]
  - Bir bağlantının listede çıkması o sayfanın zafiyetli olduğunu göstermez; arama dizini eski de olabilir. Bulguyu doğrulamak ayrı ve izin gerektiren bir iştir.
  - Kazıma kütüphanelerine dayandığı için arama motoru sayfa yapısını değiştirince bozulur. [TAHMİN]
  - Tek bakımcılı proje: depo Nisan 2020'de açılmış, commit akışındaki son 20 commit tek kişiden; son commit 01.10.2026. Sürüm etiketi yayımlanmamış, "v2.0" README'deki addır.
  - AGPL-3.0: değiştirip ağ üzerinden hizmet olarak sunarsan kaynak kodu açman gerekir.

## Alternatifler

- Google Search Console ve Bing Webmaster Tools — kendi sitenin dizine eklenen sayfalarını görmenin ve kaldırma istemenin resmî yolu.
- Google Hacking Database (Exploit-DB) — sorgu kalıplarının herkese açık, belgelenmiş kataloğu; savunmacılar hangi tür sızıntıların arandığını buradan öğrenir.
- Arama motorlarının resmî arama API'leri — koşullara uygun otomatik sorgu; kotalı ve çoğu ücretli.
- pagodo — benzer amaçlı açık kaynak betik (lisans bu kayıtta doğrulanmadı); aynı sınırlar geçerlidir.

## Projelerle ilgisi

Web'e açık her proje için kontrol listesi maddesi: yayına almadan önce yedek, yapılandırma ve yönetim sayfalarının arama motorlarınca dizine eklenip eklenmediğini kendi alan adın üzerinde denetlemek.

## Keşif kaynağı

Instagram gönderisi (@dayofexploits), 20.11.2026. 29.11.2026'da okundu. Gönderideki iddia (Python 3 betiği "Dorks Eye v2.0", dork sorgularıyla potansiyel olarak zafiyetli sayfaları toplar) README'nin kendi tanımıyla örtüşüyor; aracın yaptığı iş bağlantı listelemektir, zafiyet doğrulaması yapmaz.

## Kaynaklar

- [Dorks Eye GitHub README](https://raw.githubusercontent.com/BullsEye0/dorks-eye/master/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/BullsEye0/dorks-eye/master/LICENSE) — AGPL-3.0 [RESMÎ]
- [requirements.txt](https://raw.githubusercontent.com/BullsEye0/dorks-eye/master/requirements.txt) [RESMÎ]
- [Commit akışı](https://github.com/BullsEye0/dorks-eye/commits/master.atom) — son commit 01.10.2026 [RESMÎ]
- [Yazarın tanıtım yazısı](https://hackingpassion.com/dorks-eye-google-hacking-dork-scraping-and-searching-script/) — README'nin bağlantı verdiği yazı; bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
