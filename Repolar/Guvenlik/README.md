# Güvenlik

Sızma testi (pentest), zafiyet tarama ve güvenlik otomasyonu araçları; ayrıca savunma tarafı: çalışan sistemi yeniden başlatmadan yamalama ve yazılımı tersine mühendisliğe karşı sertleştirme; açık kaynak istihbaratı (OSINT) ve yapay zekâ filigranı araştırmaları. OSINT ve filigran kayıtları aracın ne olduğunu ve riskini anlatır; başkasını izinsiz araştırmak ya da filigran kaldırmak için yönerge içermez. Bu araçlar **yalnız sahibi olduğun ya da yazılı izin aldığın** sistemlerde kullanılır; izinsiz tarama ve saldırı birçok ülkede suçtur. İyi bir otomasyonda kapsam (hangi alan adları) dosyayla tanımlanır ve kapsam dışı işlem teknik olarak engellenir.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [Pentest Agent Suite](pentest-agent-suite.md) | Claude Code ve 6 başka ajan aracını bug bounty avcısına çeviren çatı; kapsam kancası, doğrulama kapısı, HackerOne entegrasyonu. | Görünmüyor | Ücretsiz + model kullanımı | 24.11.2026 |
| [BLA](bla.md) | Kendi yazılımının build çıktısına sahte yem veriler (canary, honey tablo/SourceMap) ve analiz limitlerini aşan şişirmeler yerleştirerek AI destekli tersine mühendislik ajanlarını (özellikle REA) zorlaştırmayı hedefleyen MCP + CLI aracı. | MIT | Ücretsiz | 27.11.2026 |
| [shirudo](shirudo.md) | Çalışan Linux çekirdeğine yeniden başlatmadan imzalı eBPF mikro yamaları (upatch) yükleyip açığa giden yolu kapatır ve yüklü yama setini TPM imzalı kanıtla doğrulatır. | BSD-2-Clause | Ücretsiz | 27.11.2026 |
| [yesitsme](yesitsme.md) | Ad ile e-posta ya da telefonun bilinen parçalarından olası Instagram hesaplarını üç düzeyli eşleşmeyle listeleyen, hesabın ne kadar bilgi sızdırdığını gösteren OSINT betiği. | Görünmüyor (LICENSE dosyası yok) | Ücretsiz | 29.11.2026 |
| [Dorks Eye](dorks-eye.md) | Verilen dork sorgusunu beş arama motorunda çalıştırıp sonuç bağlantılarını listeleyen ve dosyaya kaydeden Python 3 betiği. | AGPL-3.0 | Ücretsiz | 29.11.2026 |
| [reverse-SynthID](reverse-synthid.md) | Google SynthID görsel filigranının yapısını sinyal işlemeyle inceleyen ve buna dayalı bir dedektör sunan bağımsız araştırma projesi. | Özel araştırma lisansı (ticari olmayan) | Ücretsiz (ticari kullanım ayrı lisans) | 29.11.2026 |
| [CloakBrowser](cloakbrowser.md) | Otomasyonla sürülen tarayıcının bot tespit sistemlerine gerçek kullanıcı gibi görünmesi için parmak izi yamalı kapalı bir Chromium ikilisi ve Python/JS/.NET sarmalayıcısı. | Sarmalayıcı MIT; Chromium ikilisi kısıtlı | Ücretsiz anahtar tek oturum; fazlası ücretli | 01.12.2026 |
| [Yapay zekâ jailbreak koleksiyonu (togg53192-cmd/jailbreaks)](jailbreak-koleksiyonu.md) | Çok sayıda dil modelinin güvenlik önlemlerini istem yoluyla aşmaya yönelik sistem istemi ve Modelfile koleksiyonu; yalnız yapay zekâ güvenliği bağlamında bilinmesi gereken bir tehdit örneği. | Yok (tanımlanmamış) | Ücretsiz | 01.12.2026 |
| [ARTEX](artex.md) | Kendi sunucunda çalışan, planlayıcı ve işçi ajanlarla yetkili hedefte sızma testi yürütüp her bulguyu kayıtlı HTTP trafiğiyle kanıtlayan yapay zekâ platformudur. | AGPL-3.0 (+ yalnız izinli kullanım koşulu) | Ücretsiz (model API'si kendi hesabından) | 02.12.2026 |

## İlgili konular

- [API](../../API/) — test edilen servislerin resmî API'leri ve sınırları.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
