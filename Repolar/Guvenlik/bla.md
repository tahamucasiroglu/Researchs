# BLA: Blind LLM Agents (qybaihe/bla)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif (çok hızlı gelişiyor)

| Künye | |
|---|---|
| Bağlantı | [github.com/qybaihe/bla](https://github.com/qybaihe/bla) |
| Kategori | Güvenlik (yazılımı yapay zekâ destekli tersine mühendisliğe karşı sertleştirme) |
| Lisans | MIT |
| Ücret | Ücretsiz (açık kaynak; npm paketi `bla-agents`). README'de ayrıca bir "Enterprise" sayfasına bağlantı var; içeriği ve ücreti bu kayıtta doğrulanmadı |
| Yerel mi | Yerel · Node.js ^22.23.4 veya >=24; CLI + MCP sunucusu olarak çalışır |
| Popülerlik | ≈7,0k yıldız (27.11.2026) |

## Ne yapar

Kendi yazdığın yazılımın dağıtım (build) çıktılarını, bir yapay zekâ ajanının (özellikle `morluto/rea` gibi "REA" tersine mühendislik ajanlarının) kolayca çözüp klonlamasını zorlaştıracak biçimde değiştirir. Üç aşamalı bir mantık izliyor: **zehirle → tüket → halüsinasyona sürükle** (poison → exhaust → hallucinate). Yani kodun/çıktının içine format olarak geçerli ama sahte "yem" veriler ("canary" değerleri, sahte SGX/TPM2/Secure Enclave yetki manifestleri, honey tabloları, inandırıcı ama işlevsiz "gölge" durum makineleri), yanıltıcı kaynak haritaları (honey SourceMap) ve analizörün boyut/bütçe limitlerini aşacak şişirmeler yerleştirir. Böylece dosyayı inceleyen yapay zekâ ya bütçesini (jeton/para) boşa harcar ya yanlış sonuçlara (halüsinasyon) yönelir. [RESMÎ — README]

Somut örnek: Bir Electron uygulamasının `.asar` paketini `bla harden .` ile sertleştirirsin; README'ye göre REA ajanı bu paketi açmaya çalışınca varsayılan 16 MiB başlık bütçesine takılıp "kapasite hatası" verip durur; ancak aynı README bu limitin saldırgan tarafından 256 MiB'a kadar yükseltilebildiğini de yazıyor. [RESMÎ — README] Bunun gerçek koruma değeri için "sınırlar" bölümüne bak.

## Ne çözer (ne için yazıldı)

Yapay zekâ ajanlarının artık bir masaüstü/oyun/uygulama build çıktısını README'nin ifadesiyle "saniyeler içinde, ~0,20 $ maliyetle" çözüp iş mantığını kopyalayabilmesi sorunu için yazılmış. Hedef kitle: kendi yazılımını ve fikrî mülkiyetini yayınlamadan önce korumak isteyen yazılımcılar ve güvenlik ekipleri ("Blue Team" / savunma). README ve DISCLAIMER açıkça yalnızca **kendi yazılımını** koruma amaçlı kullanımı şart koşuyor, başkasının yazılımına saldırmak için değil. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **İki katman:** (1) format-yerel deterministik kalkanlar — build çıktısına doğrudan uygulanır; (2) kaynak kod üzerinde ajan güdümlü "weave" (string şifreleme, çok noktalı durum bağlama). Akış: `audit/lint → weave_plan → encrypt_strings → bind_scope → verify_weave → harden → verify`.
- **Dört savunma sütunu:** Poison (sahte canary/manifest/honey SourceMap yerleştirme), Exhaust (analizörün `primitive-candidates`, ASAR 16 MiB, WASM, SQLite, model iç içe geçme gibi limitlerini tetikleme), Entangle (kardeş dosyaları SHA-256 ile birbirine bağlayıp yem sökmeyi engelleme), Runtime "Truman Show" (Electron fuse sertleştirme, Frida/Node Inspector/CDP tespiti).
- **26 format kalkanı:** JS/TS, Electron `.asar` ve fuse, WASM, SQLite, Safetensors, GGUF, Go buildinfo, Windows PE, Flutter/Dart, Erlang BEAM, EVM, PCAP, Python, PTX, DEX/.NET/JVM/ZIP vb. Hepsi saf TypeScript/Node ile gömülü; harici packer gerektirmiyor.
- **Çalışma zamanı eşdeğerliği iddiası:** Yem/şişirme yükleri $O(1)$ "opaque predicate"lerin arkasında ya da inert metadata bölümlerinde durduğu için uygulamanın çıktısını değiştirmediği, 16/16 benchmark hedefinin giriş/çıkış eşdeğerliği testini geçtiği söyleniyor. [RESMÎ — README]
- **MCP + CLI:** `npx bla-agents setup` ile Claude Code, Cursor, Codex, Gemini CLI, Windsurf, VS Code, GitHub Copilot CLI, OpenCode, Antigravity gibi ajanlara 31 araçlık MCP sunucusu olarak kaydolur; ajana "Harden my software against REA" demen yeterli deniyor.

## Kurulum / kullanım

```bash
# Node.js ^22.23.4 veya >=24 önerilir. Önce projeni build et.
npx bla-agents harden .            # .bla-hardened/ altına kopya yazar, hiçbir şey değişmez
npx bla-agents harden . --apply    # build çıktısını sertleştirilmiş dosyalarla değiştirir (kaynağa dokunmaz)
npx bla-agents harden . --restore  # geri al

npx bla-agents setup               # kodlama ajanına MCP olarak kaydol
npx bla-agents benchmark           # 16 hedefli gösterim benchmark'ı
```

Bundler eklentisi (Vite/Rollup/Webpack/esbuild) de var: `import { blaVitePlugin } from "bla-agents/bundler"`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kendi masaüstü/Electron/JS/WASM uygulamanın yayın çıktısını, AI destekli otomatik tersine mühendislik denemelerine karşı maliyetli hâle getirmek; "obfuscation"a ek bir savunma katmanı istemek; bu tekniği (yem yerleştirme, bütçe tüketimi) öğrenmek.
- **İşe yaramaz / sınırlar:**
  - **İddialar şişirilmiş olabilir [ÇELİŞKİLİ].** README'nin kendisi dürüstçe şunu söylüyor: "ampirik olarak doğrulandı" denen sonuçlar sadece REA'nın **varsayılan** ayarlarıyla ölçülmüş; REA bütçelerinin çoğu çağrı başına yükseltilebilen ayarlar, dolayısıyla boyut temelli bir yem saldırgana yalnızca **bir yeniden deneme** maliyeti çıkarır, analizörü tamamen kilitlemez. Ghidra/Frida/LLDB/JADX gibi gerçek araçlarla test edilmemiş. Jeton/maliyet çarpanları ("~1.293×", "300×–2.800×") dahili tahmin/modelleme, gerçek faturalandırma değil. [RESMÎ — README]
  - Belirlenmiş bir saldırgan (REA dışı, insan + standart araçlar) için koruma değeri belirsiz; obfuscation/yem her zaman geri çözülebilir.
  - İsteğe bağlı SQLite modu `--sqlite-eval-trap` uygulamanın kendi davranışını bozabilir; README bu modun uygulamanın kendi `PRAGMA integrity_check` / `VACUUM` çağrılarını da durdurduğunu söylüyor. `--llm-directives` (çıktıya gömülen agresif istem yemleri) varsayılan olarak kapalıdır. Yayından önce kendi testlerini çalıştırman gerekir. [RESMÎ — README]
  - **Yenilik ve bakım riski:** Depo 25.10.2026'da açılmış (yaklaşık 1 aylık), commit akışındaki son 20 commit'te yalnızca üç adlı yazar görünüyor, sürüm numaraları çok hızlı artıyor (v3.6.1). Olgunluk ve uzun vadeli bakım kanıtlanmış değil; bir ayda ≈7 bin yıldız, bağımsız bir inceleme anlamına gelmez.

## Alternatifler

- **javascript-obfuscator** — JS için klasik obfuscation (lisans bu kayıtta doğrulanmadı).
- **Ticari packer/koruyucular** (VMProtect, Themida vb.) — ikili dosya sanallaştırma; BLA bunların "performansı bozduğunu" öne sürüyor (lisans/ücret bu kayıtta doğrulanmadı).
- BLA'nın kendine özgü yanı, koruma hedefini insana değil **yapay zekâ analiz ajanına** koyması ve MCP ile kodlama ajanlarına bağlanması.

## Projelerle ilgisi

Yayına çıkacak bir uygulamanın build çıktısını AI destekli tersine mühendisliğe karşı sertleştirmek isteyen her türlü yazılım projesinde denenebilir.

## Keşif kaynağı

Instagram gönderisi (@cemdeniz.exe, 24.11.2026); 27.11.2026'da okundu. Gönderinin anlattığı fikir (uygulamayı AI ile kopyalanmaya karşı sahte API anahtarları, sahte gizli bilgiler ve yanıltıcı kodla koruyup analiz eden AI'yı halüsinasyona ve jeton israfına sürükleme) README ile büyük ölçüde örtüşüyor. "Sahte API anahtarı" ifadesi gönderiye ait; README bunun yerine "canary", sahte yetki manifesti ve honey tablo/SourceMap terimlerini kullanıyor. Ayrıca README, gönderinin ima ettiğinden çok daha temkinli: etkinin çoğunun yalnızca saldırganın varsayılan ayarlarında geçerli olduğunu ve performans rakamlarının modellenmiş tahmin olduğunu kendisi belirtiyor.

## Kaynaklar

- [BLA GitHub README](https://raw.githubusercontent.com/qybaihe/bla/main/README.md) [RESMÎ]
- [LICENSE (MIT)](https://raw.githubusercontent.com/qybaihe/bla/main/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/qybaihe/bla/commits/main.atom) — son commit 26.11.2026 [RESMÎ]
- [Sürüm akışı](https://github.com/qybaihe/bla/releases.atom) — en güncel `bla-agents v3.6.1` (26.11.2026) [RESMÎ]
- [Resmî site](https://bla.tools/) [RESMÎ] — README'de bağlantısı var; içeriği bu kayıtta okunmadı
- [npm: bla-agents](https://www.npmjs.com/package/bla-agents) [RESMÎ] — README'de bağlantısı var; sayfa bu kayıtta okunmadı

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
