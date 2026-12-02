# Klasör yapısı

```
/                         Depo kökü (README.md = ana içindekiler, index.html = HTML ana dizin)
├─ assets/                Tüm HTML sayfalarının ORTAK style.css ve app.js dosyası (tek kopya)
├─ _ayristirilacaklar/    Gelen kutusu. Kullanıcı ham çalışmalarını buraya atar (içeriği git'e girmez)
├─ _sablonlar/            Yeni konu/HTML/README açarken kopyalanacak şablonlar
├─ Dil/
│  ├─ Turkce/             01-temel-kavramlar/ … 09-denklem-ozeti/
│  └─ Ingilizce/          01-temel-denklemler/ … 07-yol-haritasi/, 08-defter-calisma/ (deftere yazarak çalışma rehberi), 09-calisma-kitabi/ (alıştırmalı tek sayfa kitap)
├─ Programlama/
│  ├─ proje-fikirleri/    Seviyelere göre proje fikirleri kataloğu
│  ├─ CSharp-DotNet/      01-csharp-dili/ … 10-kutuphaneler/ (Redis, RabbitMQ… burada alt klasör olur)
│  ├─ Java/
│  ├─ JavaScript-TypeScript/  01…09 (05 yol haritası, 06 Türkçe eğitimler, 07 kurulum ve yayınlama, 08 canlı örnekli web temelleri, 09 çalışma planı) + prova-uygulamasi/ + kutuphaneler/ (npm kütüphane denemeleri ve seçim rehberleri)
│  ├─ HTML-CSS/
│  ├─ Python/  Go/  Rust/
│  ├─ Blockchain/         Dil değil alan; ayrı eğitim gerektirdiği için kendi kategorisi var
│  ├─ Veritabani-SQL/     Dil değil alan; SQL ve ilişkisel veritabanları (sql-mulakat/ …)
│  └─ Yapay-Zeka/         Dil değil alan; hazır modelleri kullanma ve yapay zekâ ajanlarıyla geliştirme (goruntu-netlestirme/, kodla-video/, yerel-tts/, ai-native-engineering-workspace/, minimax-h3-yerel/ …)
├─ API/                 Platform başına Türkçe API başvurusu (.md), kategorilere göre
│  ├─ Sosyal-Medya/  Mesajlasma/  Canli-Yayin-ve-Video/  Gelistirici-Platformlari/  Haber/
│  ├─ Kripto-Borsalari/  Finans-ve-Ekonomi/  Hava-Durumu/  Turkiye-Kamu-ve-Acik-Veri/  API-Kaynaklari/
│  └─ Reklam/  Arama-Motorlari/
├─ Repolar/             Depo/araç kataloğu, kategori başına klasör, araç başına tek .md (şablon: _sablonlar/repo-kaydi.md)
│  ├─ Video-Uretimi/  Klip-Uretimi/  Altyazi/  Indirme-Yoneticileri/  Arayuz-Tasarim-Sistemleri/
│  ├─ Guvenlik/  Not-ve-Bilgi-Yonetimi/  3B-Grafik/  Harita-Verisi/  Ses-Hizalama/
│  └─ Yerel-Model-Calistirma/  Yesil-Ekran-ve-Maskeleme/  Paylasim/  Ajan-Araclari/  Bulut-Altyapi/  Ag-Araclari/  Finans/  Saglik-ve-Spor/  Masaustu-Araclari/  Uygulama-Catilari/  Video-Duzenleme/  Mesajlasma/  Oyun-Gelistirme/  Gorsel-Isleme/
└─ Rehberler/
   ├─ Issizlik/           Türkiye'de işsizlik hakları — genel rehber
   ├─ Sirket-Kurma/       Türkiye'de şirket kurma — genel rehber (+ ödeme/e-fatura ek sayfaları)
   ├─ Mesajlasma-Altyapilari/  Telegram, WhatsApp, BiP, SMS API'leri ve kuralları
   ├─ YouTube-Oyun/       YouTube Playables ve oyun kanalı (index.html + arastirma.md)
   ├─ Google-Play-Oyun/   Google Play'de reklamlı (AdMob) oyun yayınlama
   ├─ Masaustu-Uygulama-Reklam/  Masaüstü uygulamada reklam ve ödüllü reklam
   ├─ Yolculuk-Paylasimi/ Paylaşımlı yolculuk (Martı TAG) hukuku, ceza, vergi
   ├─ SEO/                SEO rehberi (21 bölüm)
   └─ Mulakat-Hazirligi/  .NET / C# backend mülakat hazırlığı
```

## Konu klasörü düzeni (Dil ve Programlama)

Her konu bir klasördür:

```
NN-konu-adi/
├─ index.html     Konunun HTML anlatımı (varsa)
├─ README.md      Kısa açıklama + içindekiler + bağlantılar (zorunlu)
├─ notlar/        Kullanıcının çalışma notları (.md), gerektiğinde açılır
├─ gorseller/     Çalışma kâğıdı fotoğrafları vb., gerektiğinde açılır
└─ <proje>/       Kod denemeleri (ör. Redis/ altında doğrudan proje)
```

- Boş klasör açma (git boş klasörü tutmaz); içerik geldiğinde aç.
- Numara öneki (`01-`, `02-`) yalnızca sıralı öğrenme yolu olan konularda kullanılır. Kütüphane/araç klasörleri numarasızdır: `CSharp-DotNet/10-kutuphaneler/Redis/`.
- Rehberler/ altındaki dosyalar düz HTML sayfalarıdır (`01-cikis-haklari.html`); not/proje eklenmez.

## Kategori kuralları

- Programlama **dile/platforma göre** ayrılır. "Frontend", "Backend", "Diğer diller" gibi katman veya artık kategori **açılmaz**. Bir dil eklenince kendi klasörü olur (`Programlama/Kotlin/`).
- Dil/platformdan bağımsız, ayrı eğitim gerektiren alanlar (Blockchain gibi) kendi kategorisini alabilir. Yeni böyle bir alan (ör. DevOps) açmadan önce kullanıcıya sor.
- Bir teknoloji birden çok dilde kullanılıyorsa (Redis hem .NET hem Java'da), çalışmanın yapıldığı dilin altına konur; diğer yerden README'de bağlantı verilir. Kopyalanmaz.
- Bir çalışma başka bir konuyu da kullanıyorsa (RabbitMQ denemesinde Redis de kullanılmış), ana konuya konur, README'de "ilgili: [Redis](...)" diye karşılıklı bağlantı verilir.
- Yeni dil (insan dili) öğrenilecekse `Dil/<DilAdi>/` açılır (ör. `Dil/Rusca/`), Türkçe/İngilizce düzeni örnek alınır.

## Adlandırma

- ASCII, boşluksuz: Türkçe karakter kullanılmaz (ç→c, ğ→g, ı→i, İ→I, ö→o, ş→s, ü→u). Sebep: URL kodlaması ve macOS/Windows Unicode normalizasyon sorunları.
- Konu klasörleri kebab-case küçük harf (`05-cumle-yapilari`); teknoloji/dil klasörleri resmi yazılışına yakın (`CSharp-DotNet`, `JavaScript-TypeScript`, `Redis`, `RabbitMQ`).
- Görünen başlıklar (README, HTML) Türkçe karakterli ve düzgün yazılır.

## Büyük dosyalar

- GitHub dosya başına 100 MB'ı reddeder, 50 MB üstünde uyarır. Video koyma; gerekiyorsa bağlantı ver ya da kullanıcıya Git LFS'i hatırlat.
- Fotoğrafları gerekirse küçült (uzun kenar ~1600 px, JPEG/WebP). `bin/`, `obj/`, `node_modules/` vb. `.gitignore` ile dışarıda.

## API klasörü

- Her platform/site için tek dosya: `API/<Kategori>/<Platform>.md` (ör. `API/Mesajlasma/WhatsApp.md`). Yalnızca Markdown, Türkçe (resmî dokümandaki İngilizce açıklamalar çevrilir, teknik adlar orijinal kalır).
- Her dosyanın başında **Yazılma tarihi** ve **Son doğrulama** tarihi bulunur; dosya güncellenince "Son doğrulama" değişir.
- Erişim seviyeleri ayrı gösterilir: herkese açık · geliştirici hesabı · işletme/uygulama onayı · ücretli/kurumsal · resmî olmayan (topluluk uç noktaları, ToS riskiyle).
- Başka bir araştırmada bir sitenin API'si çıkarsa: API bilgisi ayrıca `API/` altındaki dosyasına eklenir (yoksa oluşturulur) ve **iki taraflı bağlantı** kurulur (araştırma sayfası → API dosyası, API dosyasının "Depoda ilgili sayfalar" bölümü → araştırma).
- Kategori README'leri ve `API/README.md`'deki takip matrisi yeni platform eklenince güncellenir. "Diğer" kategorisi açılmaz.
