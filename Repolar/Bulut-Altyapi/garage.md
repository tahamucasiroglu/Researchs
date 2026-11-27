# Garage (Deuxfleurs/garage)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [git.deuxfleurs.fr/Deuxfleurs/garage](https://git.deuxfleurs.fr/Deuxfleurs/garage) (asıl depo) · [github.com/deuxfleurs-org/garage](https://github.com/deuxfleurs-org/garage) (ayna) |
| Kategori | Bulut altyapı (kendi sunucunda barındırılan, S3 uyumlu dağıtık nesne depolama) |
| Lisans | AGPL-3.0 |
| Ücret | Ücretsiz (özgür yazılım); donanım ve bant genişliği kendi cebinden |
| Yerel mi | Yerel / kendi sunucuların · tek ikili dosya ya da Docker; resmî hazır ikili dosyalar yalnız Linux (amd64, arm64, arm, 386), diğer sistemlerde Docker ya da kaynaktan derleme; gerçek kullanımda en az 3 makine önerilir |
| Popülerlik | ≈4,9k yıldız (27.11.2026, GitHub aynası; asıl depo Deuxfleurs'ün kendi Git sunucusunda) |

## Ne yapar

Amazon S3 protokolüyle konuşan bir nesne deposunu kendi makinelerinde çalıştırır: fotoğraf, video, belge, yedek gibi büyük dosyaları "bucket"lara koyarsın, S3 bilen her araç (awscli, rclone, restic, Nextcloud, PeerTube, Mastodon…) ona AWS'ye bağlanır gibi bağlanır. Asıl farkı, düğümlerin **farklı fiziksel konumlarda** (ev, ofis, veri merkezi) olmasını varsayması ve verinin kopyalarını bu konumlara dağıtmasıdır. [RESMÎ — README ve belgeler; araç adları README'de değil, belgelerde geçer]

Örnek: üç ayrı konumda birer küçük sunucu var. Üçüne Garage kurup `replication_factor = 3` verirsin; `restic` yedeğini S3 uç noktasına yollar, her dosya parçası üç konuma da yazılır. Konumlardan biri elektrik ya da internet kesintisiyle düşse bile depo okunup yazılmaya devam eder. [RESMÎ — belgeler]

Ek olarak bir bucket'ı doğrudan statik web sitesi olarak yayınlayabilir (alan adı → bucket adı). [RESMÎ — belgeler]

## Ne çözer (ne için yazıldı)

Büyük bulut sağlayıcısına bağlı kalmadan, sıradan internet bağlantılı ve birbirinden uzak birkaç makineyle dayanıklı depolama kurmak. Fransa'da faaliyet gösteren, kâr amacı gütmeyen deneysel barındırma derneği Deuxfleurs tarafından geliştiriliyor ("kâr amacı gütmeyen" nitelemesi belgelerde, dernek ve Fransa bilgisi deuxfleurs.fr'de geçer; README yalnızca "deneysel, küçük ölçekli, kendi kendini barındıran servis sağlayıcı" der); README'ye göre 2020'deki ilk sürümden beri kendi üretim ortamlarında kullanıyorlar (belgelere göre 3 konumda 9 düğüm). Belgelerde ikinci bir kullanıcı olarak Triplebit (3 konumda 15 depolama düğümü) anılıyor. [RESMÎ — README ve belgeler]

## Nasıl çalışır

[RESMÎ — belgeler]

- **Kopyalama, erasure coding değil:** Veri düz çoğaltılır; varsayılan öneri 3 kopya. Garage her düğümün kapasitesini ve "zone" (konum) bilgisini bilir, kopyaları farklı konumlara yerleştiren bir yerleşim planı (layout) hesaplar. Düğüm eklenip çıkarılınca veriyi kendisi yeniden dengeler.
- **Parçalama ve tekilleştirme:** Yüklenen nesneler sabit boyutlu bloklara bölünür; blok özeti hem hangi düğüme gideceğini belirler hem aynı bloğun iki kez saklanmasını önler. İsteğe bağlı Zstd sıkıştırma.
- **Raft / lider yok:** İstekleri sıralamak için konsensüs algoritması kullanmaz; her istek bağımsız işlenir. Belgeler bunun düğümler arası gecikme yüksekken hız kazandırdığını söylüyor (kendi kıyaslamalarına dayanıyor, bu kayıtta bağımsız doğrulanmadı).
- **Kendi kendine yeten tek süreç:** Dış servis (ayrı veritabanı, koordinatör) gerekmez; meta veri yerel bir gömülü veritabanında (hızlı başlangıçta SQLite) tutulur.
- **Bağlantı noktaları (hızlı başlangıç ayarı):** 3900 S3 API, 3901 düğümler arası RPC (ortak `rpc_secret` ile), 3902 statik web, 3903 yönetim API'si ve v2.6.0'dan beri gömülü web yönetim arayüzü.
- **Diğer:** Prometheus metrikleri, OpenTelemetry izleri, Kubernetes ve Nomad/Consul ile düğüm keşfi, değişen IP adreslerine tolerans, deneysel K2V anahtar-değer API'si.
- Dil: Rust.

## Kurulum / kullanım

Tek düğümlü deneme (veri yedekli **değildir**, üretimde kullanılmaz) [RESMÎ — hızlı başlangıç]:

```bash
# garage.toml: metadata_dir, data_dir, db_engine = "sqlite", replication_factor = 1,
# rpc_secret = $(openssl rand -hex 32), [s3_api] 3900, [s3_web] 3902, [admin] 3903 + admin_token

export GARAGE_CONFIG_FILE=$(pwd)/garage.toml
export GARAGE_DEFAULT_ACCESS_KEY="GK$(openssl rand -hex 16)"
export GARAGE_DEFAULT_SECRET_KEY="$(openssl rand -hex 32)"
export GARAGE_DEFAULT_BUCKET="default-bucket"

garage server --single-node --default-bucket
garage status

# S3 istemcisiyle kullanım
export AWS_ENDPOINT_URL='http://localhost:3900'
export AWS_DEFAULT_REGION='garage'
# Belgede bu iki satır tek tırnakla yazılı; değişkenin açılması için burada çift tırnak kullanıldı
export AWS_ACCESS_KEY_ID="$GARAGE_DEFAULT_ACCESS_KEY"
export AWS_SECRET_ACCESS_KEY="$GARAGE_DEFAULT_SECRET_KEY"
aws s3 ls
```

İkili dosya resmî indirme sayfasından (yalnız Linux derlemeleri) ya da dağıtım paketinden alınır, yoksa kaynaktan derlenir; Docker imajı `dxflrs/garage`. Hızlı başlangıçtaki `garage.toml` verileri `/tmp` altına yazar, yeniden başlatmada silinir; kalıcı olması için `metadata_dir` ve `data_dir` değiştirilir. Çok düğümlü kurulum için "Deployment on a cluster" sayfası izlenir: en az 3 makine, her biri diğerlerinden doğrudan erişilebilir olmalı (NAT arkasındaysa IPv6 ya da bir mesh VPN önerilir).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Birkaç konuma dağılmış küçük-orta ölçekli kendi depolaman (homelab, küçük kurum, topluluk barındırması); yedek hedefi (restic, rclone); Nextcloud / PeerTube / Mastodon / Matrix medya deposu; statik site barındırma; S3 kullanan bir uygulamayı AWS'siz yerelde denemek.
- **İşe yaramaz / sınırlar:**
  - Tek makinede kurarsan yedeklilik yoktur; vaat edilen dayanıklılık ancak farklı konumlarda en az 3 düğümle gelir. [RESMÎ]
  - Erasure coding yok: 3 kopya = ham diskin en fazla üçte biri kullanılabilir (basit hesap); kapasite en küçük konumla sınırlanır (belgedeki 3 konumlu örnekte toplam 6,5 TB diskten 1,5 TB kullanılabiliyor). [RESMÎ — örnek rakamlar; üçte bir oranı çıkarım]
  - S3'ün tamamı yok: nesne sürümleme (versioning), bucket policy ve ACL yazma uç noktaları eksik; eksik uç noktalar 501 döner. Sürümlemeye dayanan "silinmeye karşı koruma" senaryoları kurulamaz. [RESMÎ — S3 uyumluluk sayfası]
  - Proje açıkça "aşırı performans", "özellik zenginliği" ve POSIX dosya sistemi uyumunu hedef dışı sayıyor. [RESMÎ]
  - AGPL-3.0: değiştirip ağ üzerinden hizmet olarak sunarsan değişikliklerin kaynağını da açman gerekir; kapalı kaynak ürüne gömmeden önce lisans değerlendirilmeli.
  - Güvenlik: yönetim arayüzü/API'si (3903) ve RPC portu (3901) internete açık bırakılmamalı; `admin_token` ve `rpc_secret` kümenin tam kontrolünü verir. Varsayılan hızlı başlangıç HTTP'dir, TLS için önüne ters vekil konur. [TAHMİN — belgedeki ayarlardan çıkarım]
  - Kâr amacı gütmeyen küçük bir barındırma derneği geliştiriyor; ticari destek sözleşmesi sunulduğuna dair bir bilgi README'de yok. v3.0.0 şu an beta; kararlı sürüm v2.6.0.

## Alternatifler

- MinIO — tek ikili dosyalı, yaygın S3 uyumlu depo (lisans bu kayıtta doğrulanmadı).
- Ceph (RADOS Gateway) — büyük ölçekli, erasure coding destekli; kurulumu ve işletmesi çok daha ağır (lisans bu kayıtta doğrulanmadı).
- SeaweedFS — çok sayıda küçük dosyaya odaklı dağıtık depo, S3 arayüzü var (lisans bu kayıtta doğrulanmadı).
- Yönetilen hizmetler (AWS S3, Cloudflare R2, Backblaze B2) — işletme yükü yok, ama ücretli ve veri üçüncü tarafta.

## Projelerle ilgisi

S3 arayüzü üzerinden dosya saklayan ya da yedek alan her projede, bulut sağlayıcısı yerine kendi donanımında çalışan depolama katmanı olarak kullanılabilir.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh, 26.11.2026); 27.11.2026'da okundu. Gönderideki iddialar (ücretsiz, kendi sunucunda, S3 uyumlu, Rust, veriyi konumlar arasında çoğaltır, homelab/yedek için) README ve belgelerle örtüşüyor; gönderinin söylemediği şey, çoğaltmanın ancak birden çok konumda en az 3 düğümle anlam kazandığı, S3 özelliklerinin bir kısmının eksik olduğu ve lisansın AGPL olduğu.

## Kaynaklar

- [README (GitHub aynası, main-v2)](https://raw.githubusercontent.com/deuxfleurs-org/garage/main-v2/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/deuxfleurs-org/garage/main-v2/LICENSE) — GNU AGPL v3 [RESMÎ]
- [Asıl depo](https://git.deuxfleurs.fr/Deuxfleurs/garage) [RESMÎ]
- [Hedefler ve kullanım örnekleri](https://garagehq.deuxfleurs.fr/documentation/design/goals/) [RESMÎ]
- [Özellik listesi](https://garagehq.deuxfleurs.fr/documentation/reference-manual/features/) [RESMÎ]
- [Hızlı başlangıç](https://garagehq.deuxfleurs.fr/documentation/quick-start/) [RESMÎ]
- [Küme kurulumu](https://garagehq.deuxfleurs.fr/documentation/cookbook/real-world/) [RESMÎ]
- [S3 uyumluluk tablosu](https://garagehq.deuxfleurs.fr/documentation/reference-manual/s3-compatibility/) [RESMÎ]
- [Deuxfleurs](https://deuxfleurs.fr/) — geliştiren dernek [RESMÎ]
- [Commit akışı](https://github.com/deuxfleurs-org/garage/commits/main-v2.atom) — son commit 25.11.2026 (UTC) [RESMÎ]
- [Sürümler](https://garagehq.deuxfleurs.fr/_releases.html) — v2.6.0 (24.11.2026), v3.0.0-beta1 etiketi (25.11.2026) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
