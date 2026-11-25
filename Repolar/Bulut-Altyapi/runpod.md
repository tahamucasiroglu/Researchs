# RunPod (runpod.io) ve runpod-python

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif · **Hizmet; SDK deposu ayrı**

| Künye | |
|---|---|
| Bağlantı | [runpod.io/pricing](https://www.runpod.io/pricing) · SDK [github.com/runpod/runpod-python](https://github.com/runpod/runpod-python) |
| Kategori | Bulut altyapı (saatlik GPU kiralama, serverless işçiler, kalıcı ağ diski) |
| Lisans | Hizmet ticari; kullanım ve yeniden satış şartları bu kayıt için okunmadı. SDK MIT |
| Ücret | Pod (saatlik, Secure / Community): RTX 4090 0,89 / 0,34 $; RTX 3090 0,50 / 0,22 $; A5000 0,27 / 0,16 $; L4 0,69 / 0,44 $. Serverless: 24 GB L4/A5000/3090 sınıfı 0,75 $/sa, 24 GB 4090 PRO 1,34 $/sa. Ağ diski ilk 1 TB 0,07 $/GB/ay, sonrası 0,05 $ [RESMÎ — pricing, docs, 25.11.2026] |
| Yerel mi | Bulut |
| Popülerlik | runpod-python ≈320 yıldız (25.11.2026) |

## Ne yapar

Saniye bazlı faturalanan GPU pod'ları (Docker kapsayıcısı) kiralar; boştayken sıfıra inen serverless işçiler ve pod'dan bağımsız kalıcı "network volume" sunar. `runpod-python` REST API sarmalayıcısı ve serverless işçi SDK'sı; kurulunca `rp` CLI'ı da gelir (Python 3.10+). [RESMÎ — README, pricing]

## Ne çözer (ne için yazıldı)

Yerelde yeterli VRAM'i olmayan kullanıcının ağır model işini saatlik kiralık kartta yapması; kalıcı disk sayesinde modelleri her seferinde yeniden kurmaması.

## Nasıl çalışır

Ağ diski kısıtları ([docs](https://docs.runpod.io/storage/network-volumes)): [RESMÎ]

- Ağ diski **yalnız Secure Cloud** pod'larında var; yani "disk kirala, bir kez kur, sonra yalnız üret" deseni en ucuz Community fiyatıyla çalışmaz.
- Disk tek veri merkezine bağlıdır, kullanılabilecek GPU'ları sınırlar; büyütülebilir, küçültülemez.
- Bakiye 0'a düşünce pod durur ama depolama ücreti işlemeye devam eder; ödenmezse disk silinebilir.
- Aynı diske birden çok işçinin aynı anda yazması veriyi bozabilir.
- Veri merkezleri arasında kopyalama S3 uyumlu API ya da `runpodctl` ile.

## Kurulum / kullanım

Web panelinden hesap açılır, şablon seçilip pod başlatılır; programatik kullanım için `pip install runpod`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ara sıra ağır model işi (video/görsel üretimi, ince ayar); bilgisayarı yetmeyen için deneme.
- **İşe yaramaz / sınırlar:** Sürekli iş için aylık maliyet hızla büyür; kalıcı disk Secure Cloud fiyatı ister; başkasına hizmet olarak satmadan önce yeniden satış şartı okunmalı. Posttaki "24 GB kart saatte ≈25 TL" rakamı kur ve plana bağlı (doğrulanmadı).

## Alternatifler

- vast.ai — daha ucuz pazar yeri; şartları başkasına hizmet satmayı kısıtlıyor (bu kayıtta yeniden doğrulanmadı).
- Kendi kartın + [yerel model çalıştırma](../Yerel-Model-Calistirma/) motorları.

## Projelerle ilgisi

Yerel GPU'su olmayan kullanıcıya ağır model işini kiralık kartta yaptırma seçeneği; uygulama tarafında doğrudan HTTP API çağrısı yeter.

## Keşif kaynağı

Instagram gönderisi (@atakantechtr), 24.11.2026; 25.11.2026'da okundu.

## Kaynaklar

- [RunPod fiyatlar](https://www.runpod.io/pricing) [RESMÎ]
- [Network volumes belgesi](https://docs.runpod.io/storage/network-volumes) [RESMÎ]
- [runpod-python LICENSE](https://raw.githubusercontent.com/runpod/runpod-python/main/LICENSE), [commit akışı](https://github.com/runpod/runpod-python/commits/main.atom) — son commit 20.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
