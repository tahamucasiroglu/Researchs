# mobile-agent-testers (pierridotite/mobile-agent-testers)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (çok yeni; v0.2.0)

| Künye | |
|---|---|
| Bağlantı | [github.com/pierridotite/mobile-agent-testers](https://github.com/pierridotite/mobile-agent-testers) |
| Kategori | Ajan araçları (mobil uygulamayı GitHub Actions üzerinde yapay zekâ ajanlarıyla keşif testi) |
| Lisans | MIT |
| Ücret | Araç ücretsiz; GitHub runner'ları yalnız herkese açık depoda ücretsiz; model kullanımı (Claude aboneliği ya da API anahtarı) kullanıcının hesabından |
| Yerel mi | Bulut (GitHub Actions: Android için Linux, iOS için macOS runner) · raporlar yerelde çözülüp özetlenir; Mac gerekmez, `gh` CLI gerekir |
| Popülerlik | ≈2,8k yıldız, 293 fork (29.11.2026) |

## Ne yapar

Test betiği yazmadan, her biri kendi iOS Simulator'ı ya da Android emülatörü olan Claude Code ajanlarını GitHub Actions üzerinde çalıştıran bir iş akışı şablonudur. Her ajan bir "persona" oynar (cihaz, işletim sistemi sürümü, dil, yazı boyutu, koyu mod, konum), uygulamayı yeni bir kullanıcı gibi gezer ve numaralı ekran görüntüleriyle hata raporu yazar. Örnek (README'deki gerçek çalıştırma): açık kaynak LocalSend uygulamasında 20 telefon (10 Android, 10 iOS, 14 dil) 69 dakikada 46 ayrı hata bulmuş; biri engelleyici: İsveççe ve en büyük yazı boyutundaki iPhone SE'de metin mesajı hiç gönderilemiyor. Model kullanımı 4,62 dolar. [RESMÎ — README; geliştiricinin kendi ölçümü]

Desteklenen çatılar: Flutter, React Native, Expo, yerel Kotlin ve Swift, Kotlin Multiplatform, Capacitor, .NET MAUI (beta), NativeScript (beta). Altı kullanım biçimi var: yeni kullanıcı gibi keşif (varsayılan), tek özelliği uçtan uca yürütme, hata raporunu yeniden üretme, iyileştirme raporu, iki sürümü karşılaştırma, bir web sitesini telefon tarayıcısında test etme. [RESMÎ — README, docs/configuration.md]

## Ne çözer (ne için yazıldı)

Maestro ve Appium gibi araçlar yalnız yazdığın testi çalıştırır. Bu ajanlar kimsenin test etmeyi düşünmediği şeyleri arar: kırık akışlar, sessiz hatalar, eksik çeviriler, büyük yazıda taşan düzen, sağdan sola diller, tablet yerleşimi, erişilebilirlik. Sonuç her çalıştırmada farklıdır; README regresyon için betikli testlerin korunmasını söyler. [RESMÎ — docs/faq.md]

## Nasıl çalışır

[RESMÎ — README, docs/faq.md, setup.sh]

- Tek iş akışı uygulamayı derler, sonra persona başına bir emülatör/simülatör ve bir ajan açar. Ajanın üç aracı vardır: ekranı görmek (dokunma koordinatlarıyla), hareketler, yazı yazmak.
- Her ekranda erişilebilirlik denetimi: adsız denetimler ve 48 dp (Android) / 44 pt (iOS) altındaki dokunma hedefleri ajana doğrulatılır.
- Herkese açık deponun günlükleri de herkese açık olduğu için rapor, ekran görüntüsü ve videolar runner'dan çıkmadan kullanıcının anahtarıyla şifrelenir (`setup.sh` 4096 bit RSA anahtar çifti üretir); `scripts/collect.sh` bunları yerelde çözer ve `SUMMARY.md` yazar.
- Telefonların içinde analitik sunucuları engellenir; README gerçek hesap yerine test hesabı kullanılmasını ister.
- Yerel pano (`scripts/dashboard.py`) ulaşılan tüm ekranları tek haritada, her ajanın yolunu ayrı renkte gösterir.
- Android'de ajanın izlediği yol iz olarak saklanır ve `replay_path=true` ile modelsiz yeniden oynatılabilir ("her hata bir teste dönüşür"); README bunu deneysel ve yalnız Android olarak işaretler.
- Varsayılan model `sonnet`; `haiku` ya da Anthropic uyumlu başka bir API (OpenRouter, DeepSeek vb.) seçilebilir. Bulguların kalitesi modelin ekran görüntüsü okuma becerisi kadardır.

## Kurulum / kullanım

```bash
gh repo create my-testers --public --template pierridotite/mobile-agent-testers --clone
cd my-testers && ./setup.sh           # key pair + secrets + Claude token (Windows: .\setup.ps1)
gh workflow run agent-testers.yml     # demo: 2 Android + 2 iOS testers, ~20 min
bash scripts/collect.sh <run id>      # decrypts reports, writes runs/<id>/SUMMARY.md
```

Kendi uygulamanda:

```bash
gh workflow run agent-testers.yml -f source_repo=you/app -f app_id=com.you.app \
  -f android_personas=anna,malik -f ios_personas=clara,jonas
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Sürüm öncesi çok dilli / çok cihazlı keşif testi; açık kaynak mobil uygulamalar (runner maliyeti sıfır); erişilebilirlik ve yerelleştirme hatalarını ucuza yakalamak.
- **İşe yaramaz / sınırlar:**
  - **"Ücretsiz" iddiası kısmen doğru.** Standart GitHub runner'ları yalnız herkese açık depolarda ücretsizdir. Özel depoda Actions dakikaları harcanır ve README'ye göre her macOS dakikası on kat sayılır; GitHub fiyat tablosunda standart macOS runner dakikası 0,062 dolardır. [RESMÎ — README + GitHub Docs]
  - Model ücreti her durumda vardır: README'deki çalıştırmalarda telefon başına 0,15–0,55 dolar, 20 telefon için yaklaşık 5 dolar. Abonelikle çalıştırınca fatura yerine plan kotası harcanır; SSS'ye göre 5 saatlik kullanım sınırı olan planlarda 20 ajan kotayı ≈15 dakikada bitirebilir (6–10'luk gruplar önerilir). [RESMÎ — docs/faq.md; geliştiricinin kendi ölçümü]
  - **"20 telefon paralel" tam paralel değildir.** GitHub Free planında aynı anda en çok 20 iş, bunun en çok 5'i macOS olabilir; 10 iOS ajanı beşerli sırayla çalışır (LocalSend'in 69 dakikasının nedeni). [RESMÎ — GitHub Docs, docs/faq.md]
  - README'nin kendi notu: barındırılan runner'lar deponun kendi projesi içindir; kapalı kaynak uygulama için iş akışı özel depoda ya da kendi Mac'inde çalıştırılmalıdır.
  - Abonelik jetonunu (`claude setup-token`) CI gizli anahtarı olarak kullanmanın sağlayıcı koşullarıyla uyumu bu kayıtta doğrulanmadı; kullanmadan önce güncel koşullara bakılmalı. [TAHMİN]
  - Yanlış pozitif üretir: LocalSend çalıştırmasında 20 ajandan 3'ü simülatörün İngilizce klavyesini uygulama hatası sanmış. Birkaç dakikalık keşif büyük uygulamanın her köşesini kapsamaz.
  - Çok genç proje: depo 16.11.2026'da açılmış, v0.1.0 19.11.2026, v0.2.0 25.11.2026. Tüm rakamlar geliştiricinin kendi çalıştırmalarıdır; bağımsız doğrulama bulunamadı. Aynı adla onlarca şablon kopyası var; asıl depo `pierridotite` hesabındakidir.

## Alternatifler

- Maestro, Appium, Detox — betikli, tekrarlanabilir uçtan uca test (lisans bu kayıtta doğrulanmadı).
- agent-device (callstackincubator) — tek kodlama ajanına tek simülatörde "el" verir; oturum/rapor düzeni kurmaz (lisans bu kayıtta doğrulanmadı).
- Firebase Test Lab Robo — modelsiz otomatik gezinme; bulut hizmeti.

## Projelerle ilgisi

Mobil uygulama yayımlayan projelerde sürüm öncesi dil, yazı boyutu ve cihaz çeşitliliği taraması; "ajan + CI matrisi + şifreli çıktı" deseni başka ajan iş akışlarına da örnek olur.

## Keşif kaynağı

Instagram gönderisi (@simplifyinai), 25.11.2026. 29.11.2026'da okundu. Gönderideki anlatım (ajan başına simülatör/emülatör, personalar, ekran görüntülü raporlar) README ile örtüşüyor; "ücretsiz" ifadesi yalnız herkese açık depodaki runner'lar için geçerli, model kullanımı ücretli ve macOS eşzamanlılığı 5 ile sınırlı.

## Kaynaklar

- [README](https://raw.githubusercontent.com/pierridotite/mobile-agent-testers/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/pierridotite/mobile-agent-testers/main/LICENSE) — MIT [RESMÎ]
- [SSS (maliyet, sınırlar, nasıl çalışır)](https://raw.githubusercontent.com/pierridotite/mobile-agent-testers/main/docs/faq.md) [RESMÎ]
- [Yapılandırma](https://raw.githubusercontent.com/pierridotite/mobile-agent-testers/main/docs/configuration.md) [RESMÎ]
- [Commit akışı](https://github.com/pierridotite/mobile-agent-testers/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/pierridotite/mobile-agent-testers/releases) — v0.2.0, 25.11.2026 [RESMÎ]
- [GitHub Docs: Actions sınırları](https://docs.github.com/en/actions/reference/limits) — Free planda 20 eşzamanlı iş, en çok 5 macOS [3. TARAF]
- [GitHub Docs: runner fiyatları](https://docs.github.com/en/billing/reference/actions-runner-pricing) — standart macOS 0,062 USD/dk [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
