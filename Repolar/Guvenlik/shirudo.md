# shirudo (shirudo-dev/shirudo)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: beta (yayın öncesi; kararlı sürüm yok)

| Künye | |
|---|---|
| Bağlantı | [github.com/shirudo-dev/shirudo](https://github.com/shirudo-dev/shirudo) |
| Kategori | Güvenlik (Linux çekirdeğine yeniden başlatmadan imzalı eBPF "mikro yama" yükleme ve TPM ile kanıtlama) |
| Lisans | BSD-2-Clause (BPF programları BSD/GPL çift lisanslı; ağaçtaki birkaç üçüncü taraf dosya kendi uyumlu lisansını korur) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel (kendi makinelerinde, kendi OCI kayıt defterinle) · yalnız Linux; özel yamalı bpf-next çekirdeği + TPM 2.0 şart; x86-64 ve arm64 (riscv64 denenmemiş) |
| Popülerlik | ≈2,4k yıldız (27.11.2026) |

## Ne yapar

Çalışan bir Linux makinesinin çekirdeğine, makineyi yeniden başlatmadan küçük ve imzalı BPF programları ("upatch") yükler; bu programlar açığın geçtiği çağrıyı çekirdek kancasında reddeder. Örnek: bir çekirdek açığı (CVE) duyuruldu ama düzeltilmiş çekirdeğe geçmek haftalar alacak; operatör birkaç satırlık BPF C ile o yolu kapatan bir upatch yazar, imzalar, kayıt defterine iter; hedef makineler yaklaşık dakikada bir çalışan zamanlayıcıyla çekip yükler ve TPM imzalı kanıtla "şu an tam olarak şunlar yüklü" diye raporlar. [RESMÎ — README, belgeler]

Önemli ayrım: bu, açığı gerçekten **düzeltmez**, açığa giden yolu **kapatır** (mitigation). Belgelerin kendi ifadesiyle çekirdek güncellemesinin yerini almaz; düzeltilmiş çekirdeğe geçene kadarki süreyi örter. [RESMÎ — SSS]

## Ne çözer (ne için yazıldı)

Açık duyurulduktan sonra yamalı çekirdeğin kurulup makinenin yeniden başlatılmasına kadar geçen pencereyi; özellikle güncelleme döngüsü uzun olan gömülü/uç cihazlarda ve yeniden başlatılması pahalı sunucularda. Ek kullanım alanları: süreç/ağ/yetki değişikliği gözlemi (`kernel-obs` paketi), konteyner, Kubernetes Pod ve LLM ajanları için sıkılaştırma politikaları, JVM uygulamaları için imzalı Java ajan yamaları. [RESMÎ — README]

README, projenin OpenAI ve Cisco (Isovalent) bloglarında duyurulduğunu söylüyor ve bağlantı veriyor; bu yazılar bu kayıtta ayrıca okunmadı. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — belgeler: "How it works", SSS]

- **Açılışta kilitleme:** `shirudo init` initrd'den çalışır, güvenilen sertifikaları çekirdeğin `.bpf` anahtarlığına koyup mühürler ve kendi BPF LSM programlarını bağlar. Bundan sonra çekirdek, kullanıcı alanından yalnızca imzalı yükleyiciyle gelen BPF programını kabul eder; imzalama anahtarı olmayan root bile imzasız BPF yükleyemez, korumayı sökemez.
- **İmzalama:** BPF nesnesi yüklenirken değiştiği için doğrudan imzalanamaz; bunun yerine yüklemeyi çekirdek içinde yapan küçük bir yükleyici program üretilir ve o imzalanır. İmza yalnızca ML-DSA-87 (kuantum sonrası) ile atılır; mevcut bir anahtar kullanılamaz.
- **Dağıtım:** Operatör paketi (`.bee`) bir OCI kayıt defterine iter. Hedefler systemd zamanlayıcısıyla yaklaşık dakikada bir çeker (pull; zamanlayıcı önceki çalışma bittikten bir dakika sonra yeniden çalışır). Hedefte sürekli çalışan servis ya da açık port yoktur. Kayıt defterine güvenilmez: yayımlananı alıkoyabilir ya da eski içeriği yeniden sunabilir ama geçerli imza üretemez.
- **Ölçüm ve kanıt:** Her yükleme/kaldırma TPM'deki bir ölçüm yazmacını genişletir ve olay günlüğüne yazılır; `shirudo attest` operatörün çevrimdışı doğrulayabileceği TPM imzalı kanıt döndürür. Ölçüm başarısız olursa yükleme geri alınır; geri alma da başarısız olursa komut bunu bildirir ve durum operatöre kalır.
- **Sınırın kendisi:** Çekirdeğe başka yoldan giren root (çekirdek açığı, güvenilen anahtarla imzalı modül) bütün denetimleri aşar; belgelerde ayrı bir tehdit modeli sayfası var.
- Uygulama C ile yazılmış; clang/LLVM, libbpf, OpenSSL 3.5+, tpm2-tss, LuaJIT kullanıyor.

## Kurulum / kullanım

Kararlı sürüm yok; geliştirme paketleri yalnızca GitHub Actions çalıştırma çıktısı (artifact) olarak sunuluyor [RESMÎ — README]. Denemenin yolu yerel sanal makine (yazılım TPM'li). KVM'li, x86-64 ya da arm64 bir Linux gerekir; macOS'ta Lima VM önerilir. Derleme için clang/LLVM 23, OpenSSL 3.5+ ve test VM araçları (QEMU, swtpm, Docker ya da Podman…) kurulu olmalı. Komutlar Quickstart'tan; `#` açıklamaları bu kayda ait. [RESMÎ — Quickstart]

```bash
testing/vm/kernel-artifact.sh fetch          # test çekirdeğini indir
make                                         # shirudo
make shirudo-build                           # imzalama yardımcısı
export PATH="$PWD:$PWD/tools/shirudo-build:$PATH"
make -C testing vm VM_NAME=quickstart        # korumalı test hedefini başlat
make -C testing vm-ssh VM_NAME=quickstart    # hedefte root kabuğu
```

Sonrası belgelerdeki adımlarla: upatch'i operatör tarafında imzala, hedefte yükle, `attest` ile doğrula, kaldır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kendi çekirdeğini derleyip dağıtabilen ekipler (bulut/altyapı, gömülü cihaz filoları); eBPF, imzalı BPF yükleme, ölçülü açılış ve TPM kanıtlamayı çalışan bir örnek üzerinden öğrenmek; "yeniden başlatmadan önlem" tasarımını incelemek.
- **İşe yaramaz / sınırlar:**
  - Proje kendi SSS'sinde üretime hazır olmadığını söylüyor: kararlı sürüm, desteklenen sürüm dalı yok. Repo 13.10.2026'da açılmış, yani çok yeni.
  - Sıradan bir dağıtım çekirdeğinde çalışmaz: bpf-next'in imzalı yükleyici ABI'si ve projenin taşıdığı ek çekirdek yamaları gerekir; uyumluluk modu ya da eski çekirdek için yedek yol yok. TPM 2.0'sız mod da yok.
  - Cilium, Falco, bpftrace gibi kendi BPF programını yükleyen araçlar aynı makinede olduğu gibi çalışmaz; mantıklarının imzalı upatch olarak paketlenmesi gerekir.
  - Açık başına upatch'i birinin yazması gerekir; hazır, bakımı yapılan resmî bir CVE yama kataloğu README'de yok. Üçüncü tarafların açtığı upatch depoları var ama çok yeni ve denetlenmemiş. [3. TARAF]
  - Yanlış yazılmış bir upatch çekirdek kancasında meşru çağrıları da reddedebilir; imzalama anahtarını kaybetmek ya da sızdırmak bütün filoyu etkiler. [TAHMİN]
  - Güvenlik iddiaları (root'a karşı koruma, kanıtın sağlamlığı) bu kayıtta bağımsız olarak sınanmadı; duyurudan günler sonra "bypass" amaçlı bir üçüncü taraf deposu açılmış, içeriği incelenmedi. [3. TARAF]

## Alternatifler

- kpatch, Ksplice, Canonical Livepatch, SUSE Live Patching — çekirdek fonksiyonunu düzeltilmiş hâliyle değiştiren klasik canlı yamalama; açığı gerçekten düzeltir; shirudo'daki gibi TPM tabanlı kanıtlama katmanı sunup sunmadıkları ve lisansları bu kayıtta doğrulanmadı. [TAHMİN]
- Tetragon, Falco — eBPF ile çalışma zamanı gözlem ve politika uygulama; standart çekirdekte çalışır (lisans bu kayıtta doğrulanmadı). [TAHMİN]
- Yeniden başlatmayı kabul edip düzenli çekirdek güncellemesi — çoğu küçük kurulum için en basit yol.

## Projelerle ilgisi

Kendi sunucusunu işleten küçük projelerde doğrudan kullanılacak bir araç değil; imzalı dağıtım, pull tabanlı güncelleme ve "yapılan her değişikliğin kanıtını tutma" desenleri için iyi bir okuma kaynağı.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh, 25.11.2026); 27.11.2026'da okundu. Gönderinin "yeniden başlatmadan güvenlik açığını kapatır, her değişikliğin kanıtını tutar, ücretsiz ve açık kaynak" iddiası README ile örtüşüyor; ancak gönderi bunun düzeltme değil geçici önlem olduğunu, özel çekirdek + TPM gerektirdiğini ve üretime hazır olmadığını atlıyor.

## Kaynaklar

- [shirudo GitHub README](https://raw.githubusercontent.com/shirudo-dev/shirudo/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/shirudo-dev/shirudo/main/LICENSE) — BSD-2-Clause; BPF çift lisansı ve üçüncü taraf dosyalar README'nin "License" bölümünde [RESMÎ]
- [SSS](https://docs.shirudo.dev/start/faq.html) — üretime hazır değil, çekirdek güncellemesinin yerini almaz, TPM şart [RESMÎ]
- [How it works](https://docs.shirudo.dev/start/how-it-works.html) [RESMÎ]
- [System requirements](https://docs.shirudo.dev/operate/plan/system-requirements.html) — çekirdek ABI'si ve taşınan yamalar [RESMÎ]
- [Quickstart](https://docs.shirudo.dev/start/quickstart.html) [RESMÎ]
- [Commit akışı](https://github.com/shirudo-dev/shirudo/commits/main.atom) — son commit 26.11.2026 (UTC), birden çok katkıcı [RESMÎ]
- [Sürümler](https://github.com/shirudo-dev/shirudo/releases) — yalnız test çekirdeği ön sürümü (23.11.2026), kararlı sürüm yok [RESMÎ]
- [GitHub araması: "shirudo"](https://github.com/search?q=shirudo&type=repositories) — üçüncü taraf upatch ve bypass depoları [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
