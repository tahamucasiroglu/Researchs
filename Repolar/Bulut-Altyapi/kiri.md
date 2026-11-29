# Kiri (libracoder/kiri)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (çok yeni; 0.2.2)

| Künye | |
|---|---|
| Bağlantı | [github.com/libracoder/kiri](https://github.com/libracoder/kiri) |
| Kategori | Bulut ve altyapı (Docker Desktop yerine geçen hafif konteyner çalışma zamanı) |
| Lisans | Apache-2.0 (misafir çekirdek Linux, GPL-2.0; "Kiri" adı ve logosu lisans kapsamında değil) |
| Ücret | Ücretsiz (README: iş kullanımında da ücretsiz) |
| Yerel mi | Yerel · macOS 14+ (Apple silicon / Intel), Windows 10–11 (WSL 2; x86-64 / Arm), Linux (`.deb` / `.rpm`) |
| Popülerlik | ≈14,3k yıldız, ≈700 fork (29.11.2026) |

## Ne yapar

Rust ile yazılmış, Docker Desktop'ın yerine geçmeyi hedefleyen küçük bir konteyner çalışma zamanıdır. Docker Engine API'sini konuştuğu için elindeki `docker` CLI, Compose ve buildx aynen çalışır. İlk açılışta bir `kiri` Docker context'i kurar; Docker Desktop'ı kaldırmadan ikisi arasında geçiş yapılır. Örnek: `docker --context kiri run --rm alpine echo hello` aynı imajı Kiri üzerinde çalıştırır; `docker context use kiri` dersen sonraki bütün `docker` komutları Kiri'ye gider. [RESMÎ — README]

Ek özellikler: konteyner başına yerel alan adı (`http://<ad>.kiri.local`, Kiri'nin kendi sertifika otoritesiyle HTTPS), tek komutla tek düğümlü Kubernetes (k3s), Linux makineleri, `kiri share` ile yerel portu internete açma, OrbStack / Docker Desktop'tan içe aktarma (`kiri import`), yerel pencere ve menü çubuğu ögesi (42 dil). [RESMÎ — README]

## Ne çözer (ne için yazıldı)

README'nin gerekçesi: Docker Desktop yavaş açılır ve boştayken ağırdır. Kiri konteynerleri tek küçük bir Linux sanal makinesinde (Linux'ta doğrudan çekirdek üzerinde) çalıştırır; sanal makine 60 saniye boşta kalınca uyur, daemon ≈15 MB bellekte kalır ve ≈0,15 saniyede uyanır. [RESMÎ — README; geliştiricinin kendi ölçümü]

## Nasıl çalışır

[RESMÎ — README]

- Akış: `docker` CLI / Compose / buildx / Kiri arayüzü → Docker Engine API → kiri daemon (sanal makinenin sahibi) → vsock → misafirdeki ajan (PID 1).
- Sanal makine 10 MB'lık özel bir çekirdek kullanır; PID 1 ≈900 KB'lık Rust ajanıdır ve konteyneri tek bir `clone3` çağrısıyla ad alanlarına ve cgroup'a başlatır. runc, shim ve dockerd yoktur.
- Derlemeler BuildKit üzerinden yapılır (boşta durur). Apple silicon'da amd64 imajlar Rosetta ile çalışır.
- Yayımlanan portlar kullanıcı alanında aktarılır; README bunun toplu veri aktarımında yavaş olduğunu kendisi belirtir.
- Kendini günceller; her sürümün SHA-256'sını ve imzasını denetler.

### Hız iddiası: "≈80 kat" neyi ölçüyor

README'nin kendi ölçüm tablosu (medyan, tek makine, tek oturum; `alpine` içinde `true` çalıştırıp silme):

| Ortam | Ölçüm | Kiri | Karşılaştırılan | Oran |
|---|---|---:|---:|---:|
| macOS (Apple silicon), 30 çalıştırma | Docker Engine API, p50 | 2,55 ms | Docker Desktop 213 ms | ≈83× |
| macOS (Apple silicon) | `docker` CLI, p50 | 14,2 ms | Docker Desktop 243 ms | ≈17× |
| Windows 11 (WSL 2) | `docker run --rm alpine true` | 78 ms | Docker Desktop 491 ms | ≈6× |
| Linux (Ubuntu 24.04, 16 çekirdek) | `run --rm alpine true` | 188 ms | Docker Engine 697 ms | README: 3,4× |

- "80 kat" yalnız macOS'ta, CLI'yı atlayıp doğrudan API ile ölçülen, boş bir `alpine` konteynerinin başlat-bitir süresidir. Aynı makinede gerçekte yazılan `docker run` komutu ≈17 kat, Windows'ta ≈6 kat, Linux'ta 3–4 kat hızlıdır. [RESMÎ — README; oranlar tablodan hesaplandı]
- Bu, konteyner **başlatma** gecikmesidir; içindeki uygulamanın (veritabanı, derleme, web sunucusu) hızını göstermez. Linux tablosunda yayımlanan port aktarımında Kiri (10,3 Gbit/s) Docker Engine'in (100,7 Gbit/s) belirgin gerisindedir.
- Projenin sitesinde farklı bir rakam (22 ms'ye karşı 178 ms, "8 kat") geçtiği aktarılıyor; README ile aynı ölçüm değildir. [ÇELİŞKİLİ — 3. TARAF aktarımı]
- Bütün ölçümler geliştiricinindir; bağımsız bir karşılaştırma bulunamadı. `kiri bench` ile kendi makinende yinelenebilir. [TAHMİN — doğrulanmamış üretici ölçümü]

## Kurulum / kullanım

```bash
# macOS
brew install --cask libracoder/kiri/kiri
```

Windows için `.msi`, Linux için `.deb` / `.rpm`, macOS için `.dmg`: [runkiri.com/releases](https://runkiri.com/releases/).

```sh
docker --context kiri run --rm alpine echo hello
docker --context kiri compose up -d
docker context use kiri             # sonraki tüm docker komutları Kiri'ye gider
kiri bench --network bridge --runs 30     # container start, on your machine
kiri doctor                         # kurulum denetimi
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Geliştirme makinesinde Docker Desktop'ın bellek / açılış yükünden kurtulmak; çok sayıda kısa ömürlü konteyner başlatan test döngüleri; Docker Desktop lisans ücretine takılan ekipler için açık kaynak seçenek aramak.
- **İşe yaramaz / sınırlar:**
  - **Çok genç:** depo 02.11.2026'da açılmış (bu kayıt yazılırken 4 haftalık), sürüm 0.2.2 (19.11.2026); commit akışındaki son 20 commit tek kişiden. Yıldız sayısı (≈14,3k) bu yaşa göre çok hızlı büyümüş; olgunluk göstergesi sayılmamalı. [TAHMİN]
  - Docker Engine API'sini yeniden uygular; dockerd değildir. README desteklenen komutları listeler; listede olmayan özellikler (ör. Swarm) ve köşe durumlar için `docs/features.md`'deki bilinen sorunlara bakılmalı. Üretim sunucusu için değil, geliştirici makinesi için konumlanmıştır. [TAHMİN — README'den çıkarım]
  - Güvenlik yüzeyi geniştir: sistem düzeyinde daemon, kendi sertifika otoritesi (HTTPS için sisteme güvenilir kök eklenmesi anlamına gelir), kendi kendini güncelleme, USB aygıt geçişi (beta). Bu kadar yeni bir projede bağımsız güvenlik denetimi bulunamadı. [TAHMİN — genel güvenlik değerlendirmesi]
  - `kiri share` yerel bir portu internete açar; hangi aktarma altyapısından geçtiği ve koşulları bu kayıtta doğrulanmadı. Kimlik doğrulaması olmayan servisler bu yolla açılmamalı.
  - Yayımlanan port üzerinden büyük veri aktarımı Docker Engine'e göre yavaş (README'nin kendi notu).
  - "Kiri" adı ve logosu Apache lisansının dışındadır; çatallar farklı ad ve logo kullanmak zorundadır.

## Alternatifler

- Docker Desktop — README'ye göre kapalı kaynak, büyük şirketler için ücretli (bu kayıtta ayrıca doğrulanmadı).
- OrbStack — yalnız macOS; README'ye göre kapalı kaynak ve ücretli (bu kayıtta ayrıca doğrulanmadı).
- Colima — macOS / Linux, pencere yok; README'ye göre MIT (bu kayıtta ayrıca doğrulanmadı).
- Podman, nerdctl, Linux'ta doğrudan Docker Engine — README'nin Linux ölçümünde karşılaştırılan motorlar (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Yerelde Docker Compose ile bağımlı servis (veritabanı, kuyruk, önbellek) kaldıran her projede geliştirme makinesi tarafındaki çalışma zamanı seçeneği; proje dosyaları (`docker-compose.yml`) değişmeden denenebilir.

## Keşif kaynağı

Instagram gönderisi (@githubprojects), 15.11.2026; gönderideki `osp.fyi/kiri` kısa bağlantısı bir tanıtım sayfasına, o da `libracoder/kiri` deposuna götürüyor. 29.11.2026'da okundu. Gönderideki iddialar (Rust, Docker Desktop alternatifi, docker CLI / Compose / buildx uyumu, `kiri` context'i) README ile uyuşuyor; "≈80 kat" rakamı README'de var ama yalnız macOS'ta API düzeyindeki boş konteyner başlatma ölçümüdür ve geliştiricinin kendi ölçümüdür.

## Kaynaklar

- [README](https://raw.githubusercontent.com/libracoder/kiri/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/libracoder/kiri/main/LICENSE) — Apache-2.0 [RESMÎ]
- [Commit akışı](https://github.com/libracoder/kiri/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/libracoder/kiri/releases) — Kiri 0.2.2, 19.11.2026 [RESMÎ]
- [Tanıtım sayfası (osp.fyi/kiri)](https://osp.fyi/kiri) — gönderinin kısa bağlantısı [3. TARAF]
- [Better Stack: Kiri incelemesi](https://betterstack.com/community/guides/scaling-docker/kiri-container-runtime.md) — arama özetinden; sayfa bu kayıtta tam okunmadı [3. TARAF]
- [zeli.app: "8× faster" başlıklı kayıt](https://zeli.app/story/50504077) — site rakamının aktarımı; arama özetinden [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
