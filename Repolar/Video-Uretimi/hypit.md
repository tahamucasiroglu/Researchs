# Hypit (hypit-ai/hypit)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (v0.3.6, 30.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/hypit-ai/hypit](https://github.com/hypit-ai/hypit) · [hypit.ai](https://hypit.ai) |
| Kategori | Video üretimi (viral videonun yapısını ajanla "iş akışı" olarak klonlama, çoklu varyant) |
| Lisans | **"Hypit Open Source License"**: değiştirilmiş Apache-2.0. Kendi kurumunda ticari kullanım serbest; çok kiracılı hizmet / SaaS olarak sunmak ve ticari yeniden dağıtım yazılı izin ister; CLI ve raporlardaki ad / logo kaldırılamaz. Çıktı videolar senindir |
| Ücret | Hypit ücretsiz (koltuk, render ücreti, filigran yok); kodlama ajanı ve üretken model servisleri kendi hesabından (README örnekleri ≈1,1 $ / video) |
| Yerel mi | İkisi: derleme ve render yerel (başsız Chromium), görsel / video / ses üretimi seçtiğin servise (bulut ya da yerel model) · Node.js 22.15+ |
| Popülerlik | ≈32,1k yıldız, ≈3,8k fork (02.12.2026) |

## Ne yapar

Kodlama ajanlarına (Claude Code, Codex…) video yapmak için bir dil (SVML) ve sistem verir. Bir video bırakırsın, ajan onu yalnız senaryo dökümü olarak değil, tam bir iş akışı olarak klonlar: çekimler, altyazılar, B-roll ve efektler saniyeye değil kelimelere bağlanır; sonra sunucuyu, metni, ürünü, dili ya da en-boy oranını değiştirip aynı yapıdan çok sayıda varyant üretirsin. Örnek (README'den uyarlanmış): `/hypit Clone this video: /path/to/video.mp4, and replace the ranking content with …` yazarsın; ajan ortamı denetler, gereken anahtarları ister, değişen parçaları üretir ve bitmiş kompozisyonu kurar. Referans olmadan da başlanabilir ("bir sıralama videosu yap"). [RESMÎ — README]

README'deki üç örnek: 20 saniyelik futbol "tier list" UGC videosu (1,15 $), 18 saniyelik podcast klibi (1,07 $), 26 saniyelik sokak röportajı (1,09 $); her birinden üç klon (sunucu, sıralama ya da ürün değiştirilmiş). [RESMÎ — README]

## Ne çözer (ne için yazıldı)

İşe yarayan bir kısa video formatını (reklam, TikTok Shop ürünü, UGC, podcast klibi, röportaj) şablona çevirip her gün yeni ürün, yeni kanca ya da yeni dille yeniden çıkarmak; reklam yorulunca yalnız açılışı değiştirip yeniden üretmek. README hedef kitleyi açıkça ücretli sosyal medya reklamı ve satış ortaklığı (affiliate) videosu yapanlar olarak gösteriyor. [RESMÎ — README]

## Nasıl çalışır

- **SVML kaynağı:** video, kelime zamanlarına bağlı bir kaynak dosyası olarak yazılır (`examples/*/reference.svml`); bir satırı yeniden yazınca zamanlama kendiliğinden yeniden akar. [RESMÎ — README]
- **Bileşenler:** sunucu, altyazı, B-roll gibi parçalar takılıp çıkarılabilir paketlerdir; birini değiştirmek diğerlerine dokunmaz. Paketler npm kapsamında ya da özel kayıtta paylaşılabilir. [RESMÎ — README]
- **Yerel paketler:** derleyici, çalıştırıcı, çalışma alanı, tarayıcı yakalama, WhisperX kelime hizalama, yt-dlp ile referans indirme, yerel medya araçları ve stüdyo (`package.json` bağımlılıkları). README örneklerinde render 64 paralel başsız Chromium süreciyle yapılıyor. [RESMÎ — depo]
- **Render katmanı:** sürüm notlarında `@hyperframes/engine` ve `@hyperframes/producer` paketlerinin hazır olup olmadığının denetlendiği geçiyor; yani kareler HyperFrames ile çizilip kodlanıyor. Gönderideki "HyperFrames render eder" iddiası bununla uyumlu. [RESMÎ — sürüm notları]
- **Model servisleri isteğe bağlı:** altyazı, hareketli grafik ve kodla çizilen görsellerden oluşan bir akış hiç üretken model çağırmadan bitmiş video verebilir. Önerilen barındırılan servis HypiHub; kendi API'n ya da yerel modeller de bağlanabilir. [RESMÎ — README]

## Kurulum / kullanım

```bash
npx skills add hypit-ai/hypit -g
```

Bu yalnız beceriyi kurar; ilk kullanımda ajan Hypit çalıştırılabilirini denetleyip gerekirse hazırlar. Sonra herhangi bir klasörde ajanı açıp `/hypit …` ile istekte bulunursun. Geliştirme ortamı ve depo düzeni: [Development Guide](https://hypit.ai/guide/develop/).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Aynı formatta çok sayıda reklam / ürün videosu; bir videonun çok dilli sürümleri; kelime zamanlı altyazı ve konuşmacıya göre yerleşim gerektiren podcast / röportaj klipleri; "video kaynağını bileşenlere ayırma" tasarımını incelemek.
- **İşe yaramaz / sınırlar:**
  - **Lisans tam açık kaynak değil:** Hypit'i başkalarına barındırılan hizmet olarak sunmak (iki ve daha fazla dış tarafın ayrı çalışma alanı = çok kiracılı) ya da ücretli bir ürünle birlikte dağıtmak yazılı ticari lisans ister; katkı verenler üreticinin lisansı ileride sıkılaştırabileceğini kabul eder. Kendi kurumunda ve müşteri işi için kullanmak serbest. [RESMÎ — LICENSE]
  - **Hukuki risk:** başkasının viral videosunu "klonlamak", yt-dlp ile platformdan indirmek ve yüz / ses / sunucu değiştirmek telif, kişilik hakkı ve platform koşulları açısından sorun çıkarabilir; gerçek kişileri (örneklerdeki ünlü sporcu adları gibi) ya da tanınmış karakterleri kullanmak ayrıca risklidir. Kendi ürettiğin ya da kullanım hakkın olan referansla çalışmak gerekir. [TAHMİN — genel hukuki değerlendirme, hukuki tavsiye değildir]
  - Örneklerdeki ≈1 $ maliyet üretken model çağrılarıdır; kodlama ajanının token maliyeti ayrıca. README çok sayıda ücretli API ortağının bağlantısını (bazıları yönlendirme / satış ortaklığı parametreli) listeliyor; bunlar tarafsız öneri sayılmamalı. [TAHMİN]
  - README'deki "100 ücretsiz yapay zekâ avatarı" bağlantısı bir Google Drive klasörüne gidiyor; içeriği ve lisansı doğrulanmadı.
  - Gönderideki "kendi sesin" iddiası README'de açıkça geçmiyor; README sunucuyu / sesi değiştirmekten söz ediyor. Gönderideki "22.943 yıldız" gönderi tarihindeki rakam olabilir; 02.12.2026'da ≈32,1k. Depo 29.07.2026'da açıldı, 0.x sürümlerinde ve 0.3'te geçiş kılavuzu gerektiren değişiklikler var.

## Alternatifler

- [OpenMontage](openmontage.md) — referans videodan konsept ve maliyet tahmini çıkaran, araştırmadan render'a ajan hattı; AGPL-3.0.
- [OpenMotion](openmotion.md) — referansı marka varlıklarıyla HTML olarak yeniden kuran stüdyo; Apache-2.0.
- [rea-video](rea-video.md) — videoyu çekim çekim çözümleyip yeniden yapım planı yazar; Apache-2.0.
- [ReelMimic](reelmimic.md) — referansın temposundan özgün 2B animasyon; MIT.
- [Starpop](starpop.md) — "reklam klonlama" yapan kapalı, ücretli servis.
- [HyperFrames](hyperframes.md) — Hypit'in render katmanı; Apache-2.0.

## Projelerle ilgisi

Bir kısa video formatını parametreli şablona çevirip toplu varyant üreten içerik / reklam projelerinde örnek; "zamanlamayı saniyeye değil kelimeye bağlama" fikri altyazılı her video hattında işe yarar.

## Keşif kaynağı

Instagram gönderisi (@charlieautomates), 17.10.2026; gönderide depo adı yoktu ("yorum yaz, kaynakları göndereyim" türü), hypit-ai/hypit WebSearch ile bulundu ve README ile eşleştirildi. 02.12.2026'da okundu. Gönderideki iddialar (viral videonun formatını ajanlarla klonlama, Claude Code ile kurulum, HyperFrames ile render) README ve sürüm notlarıyla uyuşuyor; "kendi sesin" README'de geçmiyor.

## Kaynaklar

- [Hypit GitHub README](https://raw.githubusercontent.com/hypit-ai/hypit/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/hypit-ai/hypit/main/LICENSE) — Hypit Open Source License (değiştirilmiş Apache-2.0) [RESMÎ]
- [package.json](https://raw.githubusercontent.com/hypit-ai/hypit/main/package.json) — v0.3.6, Node ≥22.15 [RESMÎ]
- [Sürümler](https://github.com/hypit-ai/hypit/releases) — v0.3.6, 30.11.2026; HyperFrames paketlerine atıf sürüm notlarında [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/hypit-ai/hypit) — oluşturulma 29.07.2026, yıldız ve fork sayısı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
