# Güvenlik

Sızma testi (pentest), zafiyet tarama ve güvenlik otomasyonu araçları; ayrıca savunma tarafı: çalışan sistemi yeniden başlatmadan yamalama ve yazılımı tersine mühendisliğe karşı sertleştirme. Bu araçlar **yalnız sahibi olduğun ya da yazılı izin aldığın** sistemlerde kullanılır; izinsiz tarama ve saldırı birçok ülkede suçtur. İyi bir otomasyonda kapsam (hangi alan adları) dosyayla tanımlanır ve kapsam dışı işlem teknik olarak engellenir.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [Pentest Agent Suite](pentest-agent-suite.md) | Claude Code ve 6 başka ajan aracını bug bounty avcısına çeviren çatı; kapsam kancası, doğrulama kapısı, HackerOne entegrasyonu. | Görünmüyor | Ücretsiz + model kullanımı | 24.11.2026 |
| [BLA](bla.md) | Kendi yazılımının build çıktısına sahte yem veriler (canary, honey tablo/SourceMap) ve analiz limitlerini aşan şişirmeler yerleştirerek AI destekli tersine mühendislik ajanlarını (özellikle REA) zorlaştırmayı hedefleyen MCP + CLI aracı. | MIT | Ücretsiz | 27.11.2026 |
| [shirudo](shirudo.md) | Çalışan Linux çekirdeğine yeniden başlatmadan imzalı eBPF mikro yamaları (upatch) yükleyip açığa giden yolu kapatır ve yüklü yama setini TPM imzalı kanıtla doğrulatır. | BSD-2-Clause | Ücretsiz | 27.11.2026 |

## İlgili konular

- [API](../../API/) — test edilen servislerin resmî API'leri ve sınırları.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
