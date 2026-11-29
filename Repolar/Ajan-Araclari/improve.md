# improve (shadcn/improve)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (son commit 12.09.2026; etiketli sürüm yok)

| Künye | |
|---|---|
| Bağlantı | [github.com/shadcn/improve](https://github.com/shadcn/improve) |
| Kategori | Ajan araçları (kod tabanını denetleyip ucuz modelin uygulayacağı planları yazan ajan becerisi) |
| Lisans | MIT |
| Ücret | Ücretsiz; model kullanımı kendi ajan hesabından |
| Yerel mi | Yerel (Agent Skills biçimini destekleyen bir kodlama ajanının içinde çalışır); modeller bulutta. Kurulum için Node (`npx`) |
| Popülerlik | ≈12,2k yıldız, 498 fork (29.11.2026) |

## Ne yapar

Bir depoda `/improve` komutu çalıştırıldığında kod tabanını denetler, bulguları öncelik sırasına göre bir tabloda gösterir ve seçtiğin bulguları `plans/` klasörüne, başka (daha ucuz) bir modelin tek başına uygulayabileceği kendi içinde eksiksiz planlar olarak yazar. Beceri kodu kendisi **değiştirmez**; README'nin ifadesiyle "ürün plandır". [RESMÎ — README]

Örnek (README'deki çalıştırma): shadcn/ui deposunda `/improve`, "shadow-config iki dosyada kopyalanmış ve kopyalar ayrışmış (tech-debt, efor M, güven HIGH)" ve "ikon geçişinde O(n²) döngü (perf, efor S, güven HIGH)" gibi bulgular döndürmüş; "plan 1" denince `plans/001-…md` dosyası üretilmiş. Bir "SSRF" bulgusu ise gerekçesiyle reddedilip kayda geçirilmiş, böylece sonraki çalıştırmada tekrar gelmiyor. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

En yetenekli (ve pahalı) modeli zekânın en çok fark yarattığı yerde kullanmak: kod tabanını anlamak, neyin yapılmaya değer olduğuna karar vermek ve şartnameyi yazmak. Uygulama işi daha ucuz modellere devredilir. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Keşif:** Depoyu haritalar (yığın, kurallar, gerçek build/test/lint komutları). ADR, PRD, `CONTEXT.md`, `DESIGN.md` gibi belgeleri okur; böylece bilinçli alınmış kararlar bulgu olarak işaretlenmez.
- **Denetim:** Dokuz kategoride paralel alt ajanlar çalışır: doğruluk, güvenlik, performans, test kapsamı, teknik borç, bağımlılıklar ve geçişler, geliştirici deneyimi, belgeler, yön (özellik önerileri). Her bulgu `dosya:satır` kanıtı, etki, efor ve güven taşır.
- **Eleme:** Alt ajanlar fazla raporladığı için danışman model her atıf yapılan yeri kendisi yeniden okur; yanlış pozitifler atılır, retler kaydedilir.
- **Önceliklendirme:** Tablo kaldıraca göre sıralanır (etki ÷ efor, güvenle ağırlıklı).
- **Plan:** Seçilen bulgu başına bir dosya + dizin, öncelik sırası, bağımlılık grafiği. Planlar "en zayıf olası uygulayıcı" için yazılır: tüm bağlam içeride (dosya yolları, mevcut kod alıntıları), her adım bir komut ve beklenen çıktıyla biter (doğrulama kapısı), kapsam dışı listesi ve "X olursa dur ve raporla" koşulları vardır. Plan, yazıldığı git commit'ini de damgalar (sapma denetimi için).
- **Döngüyü kapatma:** `execute` planı yalıtılmış bir git worktree'de daha ucuz bir alt ajana verir, sonucu plana göre inceler (onay / en çok 2 tur düzeltme / engelle); birleştirme kararı kullanıcıda kalır. `reconcile` bekleyen planları tazeler. `--issues` planları GitHub issue olarak yayımlar.
- **Katı kurallar:** Yalnız `plans/` altına yazar; çalışma ağacını değiştiren komut çalıştırmaz; gizli değerleri (secret) yeniden üretmez, yalnız yerini ve türünü bildirir.

## Kurulum / kullanım

```bash
npx skills add shadcn/improve
```

```
/improve                        full audit → prioritized findings → plans
/improve quick                  cheap pass: hotspots, top findings only
/improve deep                   exhaustive: every package, every category
/improve security               focused audit (also: perf, tests, bugs, ...)
/improve branch                 audit only what the current branch changes
/improve next                   feature suggestions — where to take the project
/improve plan <description>     skip the audit, spec one thing
/improve review-plan <file>     critique and tighten an existing plan
/improve execute <plan>         dispatch a cheaper executor, review its work
/improve reconcile              refresh the backlog: verify, unblock, retire
/improve ... --issues           also publish plans as GitHub issues
```

Tipik akış: `/improve` (ya da ucuz tutmak için `/improve quick`) → tablodan seç ("plan 1, 3 and 5") → `plans/` altındaki dosyaları oku → bir ajana ver ya da `/improve execute 001`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Devralınan ya da uzun süredir bakılmayan bir kod tabanında "önce neyi düzeltmeli" sorusu; PR öncesi `/improve branch`; pahalı model + ucuz model iş bölümünü denemek; plan dosyası biçimini (doğrulama kapıları, DUR koşulları) kendi ajan iş akışına örnek almak.
- **İşe yaramaz / sınırlar:**
  - Tam denetim, dokuz kategoride paralel alt ajan + pahalı modelin her bulguyu yeniden okuması demektir; büyük depoda token maliyeti yüksek olabilir. README maliyet rakamı vermiyor; "ucuz modelle uygulama" tasarrufu ölçülmüş bir sonuç değil, tasarım iddiasıdır. [TAHMİN — README'den çıkarım]
  - Bulgular LLM yargısıdır: eleme adımı yanlış pozitifleri azaltır ama sıfırlamaz; güvenlik denetimi bir güvenlik testinin ya da statik analiz aracının yerini tutmaz. Planları uygulamadan önce okumak gerekir (README de "incelenmek üzere yazıldılar" diyor).
  - `execute`, alt ajan ve git worktree desteği olan ajanlarda anlamlıdır; her Agent Skills uyumlu ajanda aynı davranış beklenmemeli. README hangi ajanlarda sınandığını listelemiyor. [TAHMİN]
  - "Kaynağı değiştirmez" kuralı beceri talimatıdır; teknik bir kilit olarak zorlandığı README'de belirtilmiyor. [TAHMİN — README'den çıkarım]
  - Depo Haziran 2026'da açılmış; son commit 12.09.2026 (≈2,5 aydır yeni commit yok), etiketli sürüm yok, 20 açık issue. Son 20 commit'in 15'i tek kişiden. Depo yalnız Markdown beceri dosyalarından oluşur (derlenecek kod yok).

## Alternatifler

- Kodlama ajanlarının yerleşik plan modu / kod inceleme komutları — ek kurulum yok; kalıcı, başka modele devredilebilir plan dosyası üretmez.
- Statik analiz ve linter araçları (ör. SonarQube, Semgrep) — deterministik bulgular, plan yazmaz (lisans bu kayıtta doğrulanmadı).
- Elle yazılmış görev şartnamesi + ucuz modele devretme — aynı fikir, otomasyonsuz.

## Projelerle ilgisi

Birden çok küçük kod projesi barındıran depolarda dönemsel "bakım turu" için: pahalı modelle bir kez denetle, planları dosya olarak sakla, uygulamayı ucuz modele ya da sonraki oturuma bırak.

## Keşif kaynağı

Instagram gönderisi (@githubprojects), 13.11.2026; gönderideki `osp.fyi/improve` kısa bağlantısı shadcn/improve deposunu tanıtan bir sayfaya çıkıyor. 29.11.2026'da okundu. Gönderideki iddia (`/improve` çalıştır, bulgular tablosu, seçilenler ucuz modelin uygulayacağı planlara dönüşür) README ile uyuşuyor.

## Kaynaklar

- [improve GitHub README](https://raw.githubusercontent.com/shadcn/improve/main/README.md) [RESMÎ]
- [LICENSE.md](https://raw.githubusercontent.com/shadcn/improve/main/LICENSE.md) — MIT (GitHub depo sayfası ve API de MIT gösteriyor) [RESMÎ]
- [Commit akışı](https://github.com/shadcn/improve/commits/main.atom) — son commit 12.09.2026 [RESMÎ]
- [Örnek plan](https://github.com/shadcn/improve/blob/main/examples/001-extract-shadow-config-resolution.md) — bu kayıtta içeriği okunmadı [RESMÎ]
- [osp.fyi/improve](https://osp.fyi/improve) — kısa bağlantının açtığı tanıtım sayfası [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
