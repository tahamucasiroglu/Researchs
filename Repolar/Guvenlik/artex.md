# ARTEX (BaaRai/ARTEX)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (topluluk devamı; özgün depo kapalı)

| Künye | |
|---|---|
| Bağlantı | [github.com/BaaRai/ARTEX](https://github.com/BaaRai/ARTEX) |
| Kategori | Güvenlik (yapay zekâ ajanlı, kendi sunucunda çalışan sızma testi platformu) |
| Lisans | AGPL-3.0 (+ README'de bakımcıların "yalnız izinli kullanım" ek koşulları) |
| Ücret | Ücretsiz; model kullanımı kendi API hesabından (ya da yerel Ollama) |
| Yerel mi | Yerel / kendi sunucun · Docker + PostgreSQL; Go tek ikili, gömülü Next.js arayüzü; isteğe bağlı Ghidra yan konteyneri |
| Popülerlik | ≈29,1k yıldız, ≈10,5k fork (02.12.2026) |

## Ne yapar

Yetkili bir hedef üzerinde sızma testi (penetration test) yürüten, çok ajanlı bir yapay zekâ platformudur. Bir "planlayıcı" ajan verilen hedefi alt amaçlara (intent) böler, "işçi" ajanlar gerçek güvenlik araçlarını çalıştırır, sonuçlar iki bağlantılı grafa yazılır; her bulgu, onu kanıtlayan HTTP isteği/yanıtıyla birlikte saklanır. Örnek (kurgusal senaryo): bir şirketin güvenlik ekibi, kendi test ortamındaki web uygulamasını kapsam olarak tanımlar; ARTEX keşif ve deneme adımlarını onay kapılarından geçirerek yürütür, sonunda her bulgunun yanında kayıtlı trafik kanıtı ve "doğrulandı / doğrulanamadı" durumu olan bir rapor çıkar. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Güvenlik ekiplerinin ve hata ödülü (bug bounty) araştırmacılarının tekrarlayan keşif–deneme–doğrulama işini yapay zekâ ajanlarına yaptırırken, "sohbet kaydı" yerine denetlenebilir kanıt üretmek ve otonom eylemleri kapsam, onay ve bütçe sınırlarıyla frenlemek. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **İki graf:** Görevler arası paylaşılan "varlık grafı" (kök alan adı → alt alan adı → servis → uç nokta) ve göreve özel "keşif grafı" (goal / intent / fact / finding düğümleri). "Çapa" kayıtları ikisini bağlar; varlık bazında test kapsamı buradan hesaplanır.
- **Olay güdümlü döngü:** Graf değişince planlayıcı uyanır, yeni yön varsa intent dağıtır; işçi bir intent'i alır, araçları çalıştırır, sonucu geri yazar.
- **Kanıt:** Kayıt yapan bir MITM proxy ve tarayıcı eklentisi trafiği yakalar; bir bulgu ancak bağlı istek/yanıt ve birebir alıntıyla desteklenirse "verified" olur. Ayrı bir "retester" ajanı bulguyu sonradan yeniden dener.
- **Frenler:** Araç çağrılarına insan onayı kuralları, kapsam/yasak listesi, token ve tur bütçeleri, hedefe giden istek hızını sınırlayan "noise governor", araç çıktısını veri olarak işaretleyen prompt-injection sınırı; ajan komutları varsayılan olarak görev başına atılıp yok edilen konteynerlerde çalışır.
- **Model bağımsız:** Anthropic, OpenAI, OpenAI uyumlu uç noktalar veya anahtarsız yerel Ollama; profil başına yedekleme (failover) ve sıralı dönüşüm.

## Kurulum / kullanım

Bu kayıtta kurulum komutu verilmiyor (aşağıdaki güvenlik ve hukuk notları nedeniyle). Kurulum yolları (Docker Compose, kurulum betiği, hazır ikililer, kaynaktan derleme) depodaki `README.md` ve `INSTALL.md`'de anlatılıyor; hazır sürümler için `SHA256SUMS`, CycloneDX SBOM ve GitHub derleme kanıtı (attestation) eklendiği yazıyor. Yalnızca sahibi olduğun ya da yazılı izinle test etmen istenen sistemlerde, yalıtılmış bir laboratuvarda denenmelidir.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Yetkili hedeflerde (kendi laboratuvarın, kurumunun varlıkları, kapsamı yayımlanmış hata ödülü programları) sistemli test; "her bulgu kanıta bağlı", "kapsam kapısı + insan onayı + bütçe" gibi tasarım fikirleri her güvenlik otomasyonuna örnek olabilir.
- **İşe yaramaz / sınırlar:**
  - **Hukuk:** İzinsiz tarama ve saldırı Türkiye dahil birçok ülkede suçtur (Türkiye'de TCK 243–245, bilişim sistemine girme ve verileri bozma). README de yalnız izinli kullanımı serbest bırakıyor, tüm sorumluluğu kullanıcıya veriyor. [RESMÎ — README]
  - **Kötüye kullanım geçmişi:** Üçüncü taraf güvenlik haberleri ARTEX'in gerçek saldırı kampanyalarında kullanıldığını bildiriyor (Dark Reading, Astra, Help Net Security); Astra 04.11.2026 itibarıyla internete açık 1.465 ARTEX konsolu saydığını yazıyor. Kampanya ölçeği ve tarihleri kaynaktan kaynağa değişiyor. [3. TARAF] [ÇELİŞKİLİ]
  - **Köken belirsizliği:** Özgün `Autumn-27/ARTEX` deposu artık açık değil (adres 404). Kapanışın nedeni ve tarihi kaynaklarda farklı anlatılıyor (Astra: 08.10.2026'da yazar ilgisini reddedip projeyi kapalı kaynağa çekti; Dark Reading: Ekim sonunda kötüye kullanım yüzünden silindi). [ÇELİŞKİLİ] `BaaRai/ARTEX` kendini "aktif bakımlı topluluk devamı" olarak tanıtıyor ve özgünden ayrıştığını söylüyor; depo 08.10.2026'da açılmış, commit akışında görünen son commit'ler tek hesaptan. Bakımcının kim olduğu ve kodun özgünle ilişkisi bu kayıtta bağımsız olarak doğrulanmadı. Aynı adla başka kopyalar da var (ör. `jiwoochris/artex-global`, `MoLeft/ARTEX`, "ARTEX PRO" adlı ticari türev) — kapanmış popüler bir saldırı aracının kopyaları kötü amaçlı kod taşımaya elverişli bir alandır; kaynağı incelemeden ve yalıtılmış ortam dışında çalıştırılmamalı. [TAHMİN — genel güvenlik değerlendirmesi]
  - **Kendi güvenliğin:** Panel internete açılırsa (README varsayılan olarak `127.0.0.1`'e bağlanıyor) başkalarının eline geçen bir saldırı konsoluna dönüşür; Astra'nın saydığı açık konsollar bu riski gösteriyor.
  - **Maliyet:** Otonom ajanlar çok token harcar; bütçe sınırları README'de var ama faturayı kullanıcı öder.
  - **AGPL-3.0:** Değiştirip ağ üzerinden hizmet olarak sunarsan tüm kaynak kodu kullanıcılara açman gerekir.

## Alternatifler

- PentestGPT — yapay zekâ destekli sızma testi yardımcısı (lisans bu kayıtta doğrulanmadı).
- PentAGI — çok ajanlı otonom sızma testi sistemi (lisans bu kayıtta doğrulanmadı).
- OWASP ZAP — web uygulaması tarayıcısı ve proxy (lisans bu kayıtta doğrulanmadı).
- [Pentest Agent Suite](pentest-agent-suite.md) — Claude Code'u hata ödülü ajanına çeviren paket (bu katalogda; lisanssız).

## Projelerle ilgisi

Kendi web uygulamasını yayına almadan önce yetkili güvenlik testi planlayan projeler için yöntem örneği (kapsam kapısı, insan onayı, kanıta bağlı bulgu); doğrudan kullanmak yerine yerleşik ve kökeni net araçlar tercih edilmeli.

## Keşif kaynağı

Instagram gönderisi (@githubrepo.cloud, 01.12.2026); 02.12.2026'da okundu. Gönderi metni kendi içinde çelişkili: başlık ve etiketler "aylık ses yazılımı ödemeyi bırak" gibi müzik/ses yazılımı üzerine, tanım ise ARTEX'in sızma testi açıklaması — ses yazılımıyla ilgisi yok; hesabın aynı şablon metni farklı depolara yapıştırdığı anlaşılıyor (şablon/spam içerik). [ÇELİŞKİLİ] Gönderideki tanım cümlesi `BaaRai/ARTEX`'in GitHub açıklamasıyla birebir aynı; "28,3k yıldız" iddiası 02.12.2026'daki ≈29,1k ile uyumlu.

## Kaynaklar

- [ARTEX GitHub README](https://raw.githubusercontent.com/BaaRai/ARTEX/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/BaaRai/ARTEX/main/LICENSE) — AGPL-3.0 [RESMÎ]
- [Commit akışı](https://github.com/BaaRai/ARTEX/commits/main.atom) — son commit 01.12.2026 [RESMÎ]
- [Sürümler](https://github.com/BaaRai/ARTEX/releases) — v0.7.1, 01.12.2026 [RESMÎ]
- [Astra — "Do You Need to Worry About ARTEX?"](https://www.getastra.com/blog/?p=50078) — köken, kapanış, açık konsol sayısı [3. TARAF]
- [Dark Reading — ARTEX AI pen test tool turns hacker's weapon](https://darkreading.com/cyberattacks-data-breaches/artex-ai-pen-test-tool-hackers-weapon) — kötüye kullanım haberi (sayfa otomatik erişime kapalı, arama özetinden) [3. TARAF]
- [Help Net Security haberinin özeti (AI Weekly)](https://aiweekly.co/alerts/help-net-security-artex-ai-pentest-framework-hits-12k-github-forks-already-used) [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
