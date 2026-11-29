# API Anything (goodnight000/api-anything)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (genç proje, v0.5.0)

| Künye | |
|---|---|
| Bağlantı | [github.com/goodnight000/api-anything](https://github.com/goodnight000/api-anything) |
| Kategori | Ajan araçları (API'si olmayan siteleri ajanın çağırabileceği okuma işlemlerine çeviren MCP sunucusu + CLI) |
| Lisans | MIT |
| Ücret | Ücretsiz; hesap ve API anahtarı gerekmez (ajanın model kullanımı kendi hesabından) |
| Yerel mi | Yerel (çağrılar kendi makinenden ve kendi ağından çıkar) · Node 22.13+; öğrenme ve yedek katmanlar için başsız tarayıcı. Paylaşımlı katalog bulutta, isteğe bağlı |
| Popülerlik | ≈4,0k yıldız, 517 fork (29.11.2026) |

## Ne yapar

Resmî API'si olmayan bir sitenin kendi ön yüzünün attığı isteği bir kez "öğrenir", sonra aynı okumayı tarayıcı sürmeden düz HTTP ile JSON olarak döndürür. MCP sunucusu, CLI, TypeScript/Python kütüphanesi ve yerel HTTP sunucusu olarak kullanılabilir. README'ye göre 114 site ve 323 okuma işlemi paketle birlikte gelir. [RESMÎ — README]

Örnek (README'deki komut): `npx -y api-anything call hacker-news search query=sqlite --fields title,url --max-tier 1` çağrısı, Hacker News'te "sqlite" aramasının sonuçlarını yalnız başlık ve bağlantı alanlarıyla JSON olarak verir; çıktıdaki `tier: 1` isteğin tarayıcısız, düz HTTP ile yapıldığını gösterir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Ajanın her okuma için tarayıcı açıp sayfayı gezmesi yavaş ve pahalıdır (çok adım, çok token). Aynı veriyi sitenin kendi arka uç isteğinden almak hem hızlıdır hem de ajana daha az metin okutur (`--fields` ile alan seçimi, çıktı sınırı). [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Öğrenme:** Başsız tarayıcı sayfayı iki örnek girdiyle yükler. İki yükleme arasında değişen kısım parametre olur, gerisi bayt bayt korunur, çerezler değer olarak değil **referans** olarak saklanır. Bu adımda LLM kullanılmaz.
- **Çağrı (3 katman):** 1) Node `fetch` ile düz HTTP; 2) site bunu engellerse isteği bir tarayıcı sayfasının içinden atar; 3) okumalar için son çare olarak sayfayı çalıştırıp yanıtını okur.
- **Onarım:** Yanıt uymamaya başlarsa katalogdaki güncel işlem denenir ya da yeniden öğrenilir; onarılan işlem yalnız başarılı bir tekrar oynatmadan sonra kaydedilir.
- **Paylaşımlı katalog:** Öğrenilmiş işlemler (ve sitelerin kendi MCP sunucusu / OpenAPI belgesi) aranabilir. Paylaşıma katılmak isteğe bağlıdır; paylaşılan işlemler yayına girmeden önce başka kurulumların çağrılarıyla doğrulanır. Katalog çağrıları vekil olarak iletmez.
- **Makineden ne çıkar:** Arama yapınca arama sözcükleri, alan adı ya da URL kataloğa gider (README "arama sözcükleri saklanmaz" diyor). Paylaşım açıkken herkese açık sayfalardan öğrenilen işlemler, onarımlar ve raporlar (sürüm, sonuç, katman, zaman) paylaşılır; argümanlar ve veri paylaşılmaz. Oturum açıkken öğrenilen işlem ancak sen onaylarsan ya da 3 ayrı ağdaki 3 kurulum aynısını öğrendiyse gider. `--local-only` ya da paylaşım kapalıyken hiçbir şey paylaşılmaz.
- **Yazma işlemleri** varsayılan olarak kapalıdır; paketle gelen yazma işlemi yoktur.
- Hız iddiası: Netflix'te 3 bölüm sorgusu tarayıcı ajanıyla 22,3 sn, API Anything ile 9,6 sn (medyan, görev başına 5 çalıştırma, Claude Opus 5.5 ile; süre yalnız site çağrısını değil ajanın tüm çalışmasını kapsar). README bunların "geçmiş 2026 medyanları, güncel sürümün süreleri değil" olduğunu söylüyor; ölçüm geliştiricinin kendi kıyaslamasıdır, bağımsız doğrulama bulunamadı. [TAHMİN — geliştirici ölçümü]

## Kurulum / kullanım

```bash
# Tek bir okuma dene (tarayıcı, hesap, anahtar gerekmez)
npx -y api-anything call hacker-news search query=sqlite --fields title,url --max-tier 1

# Ajanına bağla (istemciyi seç, yeniden başlat)
npx -y api-anything setup
# Paylaşımlı kataloğu hiç kullanmamak için: --local-only

# Katalogda olmayan bir okumayı öğret (iki örnek + bir doğrulama değeri)
api-anything learn 'https://lobste.rs/domains/{domain}' \
  --args domain=github.com --args2 domain=arxiv.org --args3 domain=youtube.com
```

`setup` şu istemcileri destekler: Claude Code, Codex, Cursor, Claude Desktop, Gemini CLI, VS Code (`--agents hermes` ile Hermes). [RESMÎ — README]

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ajanın sık sık aynı siteden okuma yaptığı işler (fiyat, puan, arama sonucu, bahsedilme takibi); `--changes` ile değişiklik izleme; "ön yüz isteğini öğren, parametreleştir, tekrar oynat" tasarımını incelemek.
- **İşe yaramaz / sınırlar:**
  - Yalnız birinin öğrettiği işlemleri bilir; README kataloğun "genç" olduğunu, paketteki sitelerin tüm siteyi değil seçilmiş özellikleri kapsadığını söylüyor.
  - Başkasında çalışan işlem sende çalışmayabilir (bölge, ağ engeli). README'deki 22 Kasım ölçümünde Reddit beş çalıştırmanın beşinde `blocked` dönmüş. CAPTCHA çözülmez; geçilemeyen doğrulama `blocked` olarak raporlanır. [RESMÎ — README]
  - **Site kullanım koşulları:** Bu araç sitelerin belgelenmemiş iç uç noktalarını otomatik çağırır. Birçok sitenin koşulları otomatik erişimi ve kazımayı yasaklar; sonuç IP/hesap engeli ya da hukuki ihtilaf olabilir. README sorumluluğu açıkça kullanıcıya bırakır ("her sitenin koşullarını oku"). Oturum açılarak yapılan çağrılar kendi hesabınla yapıldığı için hesap kapatma riski de sana aittir. [TAHMİN — genel hukuk/koşul değerlendirmesi]
  - **Paylaşımlı katalog riski:** Çalıştırdığın istek tanımı başka kurulumların öğrendiği bir tanım olabilir; doğrulama "başka kurulumların oyu" ile yapılır, bu da tedarik zinciri tarzı bir güven varsayımıdır. Ayrıca katalog araması, hangi siteyle ilgilendiğini katalog sunucusuna bildirir. Çerez/token değerlerinin tanımdan ayıklandığı README'nin beyanıdır; bu kayıtta kaynak koddan doğrulanmadı. Hassas işlerde `--local-only` daha güvenli seçenektir. [TAHMİN — README'den çıkarım]
  - Genç proje: depo 27.09.2026'da açılmış (≈2 ay), sürüm v0.5.0; commit akışındaki son 20 commit'in 16'sı tek kişiden. Sürümler arası kırıcı değişiklik beklenebilir.
  - Hız tabloları yerel test sunucularına ya da geçmiş sürümlere aittir; kendi sitende aynı kazancı garanti etmez.

## Alternatifler

- Tarayıcı süren ajan araçları (ör. Playwright MCP) — her sitede çalışır ama her okumada tarayıcı açar; daha yavaş (lisans bu kayıtta doğrulanmadı).
- Sitenin resmî API'si ya da resmî MCP sunucusu — varsa her zaman ilk tercih; koşullara uygun ve kararlı.
- Ücretli kazıma API'leri — engel aşma ve vekil ağı sunar; ücretli, veri üçüncü taraftan geçer.

## Projelerle ilgisi

Ajanın web'den düzenli veri okuduğu projelerde (izleme, karşılaştırma, araştırma) tarayıcı otomasyonu yerine hafif bir okuma katmanı; resmî API'si olan platformlarda resmî API tercih edilmelidir.

## Keşif kaynağı

Instagram gönderisi (@aiwithbibek), 07.11.2026. 29.11.2026'da okundu. Gönderideki iddialar (ücretsiz MCP + CLI, isteği bir kez öğrenip düz HTTP ile çağırma, çerez/token ayıklanmış paylaşımlı katalog, desteklenen istemciler, Netflix 9,6 sn / 22,3 sn, Reddit engeli) README ile uyuşuyor; hız rakamı geliştiricinin geçmiş sürüme ait kendi ölçümüdür.

## Kaynaklar

- [API Anything GitHub README](https://raw.githubusercontent.com/goodnight000/api-anything/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/goodnight000/api-anything/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/goodnight000/api-anything/commits/main.atom) — son commit 28.11.2026 [RESMÎ]
- [Sürümler](https://github.com/goodnight000/api-anything/releases) — v0.5.0, 22.11.2026 [RESMÎ]
- [Kıyaslama ayrıntıları (bench/README.md)](https://github.com/goodnight000/api-anything/blob/main/bench/README.md) — bu kayıtta yalnız README'deki özet okundu [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
