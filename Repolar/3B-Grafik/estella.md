# Estella (esengine/estella)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/esengine/estella](https://github.com/esengine/estella) |
| Kategori | 3B grafik (yapay zekâ ajanının görsel editörü sürdüğü 2B/3B oyun motoru) |
| Lisans | **Yalnız motor tarafı Apache-2.0** (çalışma zamanı, SDK, varlık hattı, CLI, şablonlar, editör eklenti API'si). Görsel editör (MCP sunucusu olan kısım) ayrı, ücretsiz ama **kaynağı kapalı**. "Estella"/"ESEngine" adı ve logoları lisans dışı; gömülü Spine Runtimes açık kaynak değil, Spine kullanan oyun kendi Spine lisansını almalı |
| Ücret | Ücretsiz; Tripo AI ile 3B üretim kendi anahtarın ve kredinle |
| Yerel mi | Yerel (masaüstü editör) · web, mini oyun, masaüstü, Android/iOS'a çıktı |
| Popülerlik | ≈1,3k yıldız, 315 çatal (25.11.2026) |

## Ne yapar

TypeScript SDK ve WebAssembly çalışma zamanı olan 2B/3B oyun motoru. Tek projeyi web'e, yedi Çin mini oyun platformuna, tek dosyalık oynanabilir reklama, masaüstüne ve yerel Android/iOS'a çıkarır. Editör MCP konuşur: Claude Code ve benzerleri, editörün kendi arayüzünün kullandığı 181 aracın aynısıyla oyunu kurar; ajan görsel, ses efekti, müzik ve 3B model de üretebilir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Ajanın editörün "içinden" çalışması: her çağrı editörün komut yüzeyinden geçer, ekranda izlenir, geri alınabilir; kullanıcı fareyi istediği an geri alabilir.

## Nasıl çalışır

README'de anlatılan tasarım ilkeleri: [RESMÎ]

- Editör **salt okunur** başlar; "Window → Connect AI Tools…" ile izin verilince yazabilir, bu menü istemcinin MCP ayarını da yazar.
- Oturum ≈50 temel araçla başlar, gerisi gruplar halinde açılır (`enable_tools { groups: ["look"] }`); uzun açıklamalar `tool_guide`, uçtan uca tarifler `skill_guide` ile okunur.
- Geri alma etkinin türüne göre sınıflı: sahne/prefab düzenleme Ctrl+Z geçmişiyle; dosya yazımı saklanan önceki halle; yeni proje, dışa aktarma, çalışan oyunda kod çalıştırma **geri alınamaz ve öyle işaretli**. Bir çağrının dokunduğu her şey tek Undo ile geri alınır.
- Çağrılar şema denetimli ve izin kapılı.

## Kurulum / kullanım

Editör ve motor README'deki bağlantılardan indirilir; ajan "Connect AI Tools…" ile bağlanır. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ajanla oyun prototipi; "editör = MCP sunucusu" tasarımının iyi bir örneği (tek adımlık geri alma, gruplu araç yükleme, salt okunur başlangıç).
- **İşe yaramaz / sınırlar:** İlginç kısım (MCP editörü) kapalı kaynak, kodu okunamaz; Spine parçası açık kaynak değil; "C++ çekirdek" ifadesi README'de görülmedi.

## Alternatifler

- [Crucible](crucible.md) — ajanın sürdüğü web 3B motoru, MIT, editör dahil açık.

## Projelerle ilgisi

Herhangi bir düzenleyiciyi yapay zekâ ajanına araç olarak açarken izlenecek ilkeler: her araç çağrısı tek geri alma adımı, izin verilene kadar salt okunur, geri alınamayan işlemlerin işaretlenmesi.

## Keşif kaynağı

Instagram gönderisi (@githubsignals), 13.11.2026; 25.11.2026'da okundu.

## Kaynaklar

- [Estella GitHub README](https://github.com/esengine/estella) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/esengine/estella/master/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/esengine/estella/commits/master.atom) — son commit 24.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
