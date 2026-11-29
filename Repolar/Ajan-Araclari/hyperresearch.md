# Hyperresearch (jordan-gibbs/hyperresearch)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (v0.13.3)

| Künye | |
|---|---|
| Bağlantı | [github.com/jordan-gibbs/hyperresearch](https://github.com/jordan-gibbs/hyperresearch) |
| Kategori | Ajan araçları (Claude Code / Codex'i kaynak doğrulamalı derin araştırma ajanına çeviren beceri + CLI) |
| Lisans | MIT |
| Ücret | Ücretsiz (yerel sürüm); model kullanımı kendi Claude Code / Codex hesabından. Barındırılan sürüm (hyperresearch.ai) ayrı bir hizmet; fiyatı bu kayıtta doğrulanmadı |
| Yerel mi | Yerel (Python 3.11–3.14 + Claude Code ya da OpenAI Codex CLI); modeller bulutta. Bazı arama sağlayıcıları ve kaynaklar API anahtarı ister |
| Popülerlik | ≈5,2k yıldız, 528 fork (29.11.2026) |

## Ne yapar

Tek bir soruyu alıp web'i ve akademik kaynakları tarayan, okuduğu her kaynağı kalıcı bir "kasa"ya (vault) kaydeden ve sonunda kaynak gösterimli, eleştirmen ajanlardan geçmiş bir rapor yazan araştırma hattıdır. Claude Code'da `/hyperresearch <soru>`, Codex'te `$hyperresearch <soru>` ile çalışır. [RESMÎ — README]

Örnek (kurgusal senaryo): `/hyperresearch` ile "iki veri ambarı ürününü ilk yıl maliyeti açısından karşılaştır" diye sorarsın; hat soruyu alt maddelere böler, onlarca kaynağı `research/notes/` altına Markdown not olarak indirir, taslak yazar, dört eleştirmen ajanla taslağı sınar, her atıfın cümlesini gerçekten destekleyip desteklemediğini denetler ve `final_report.md` üretir. Sonraki araştırma, yeni bir şey indirmeden önce bu kasayı arar.

## Ne çözer (ne için yazıldı)

Hazır "derin araştırma" özellikleri tek seferliktir (rapor çıkar, okunanlar atılır) ve atıfların cümleyi gerçekten destekleyip desteklemediği denetlenmez. Hyperresearch okunanı saklar, atıfları sevk öncesi denetler ve aynı basın bülteninin beş kopyasını tek kaynak sayar. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **16 adımlı hat:** Giriş becerisi ince bir yönlendiricidir; her adımın talimatı yalnız o adım çalışırken bağlama yüklenir (uzun hatta adım atlamayı önlemek için). Adımlar: ayrıştırma → geniş tarama → çelişki grafiği → derinlik incelemesi → üç paralel taslak → sentez → 4 eleştirmen → eksik kaynak getirme → yamalama → atıf denetimi → cila → okunabilirlik.
- **Katmanlar:** `light` (sınırlı sorular, 5 adım, ≈30–40 dk), `full` (varsayılan, 16 adım, ≈1,5–2,5 saat), `dissertation` (deneysel, 300–450 kaynak, ≈4–8 saat). "Vites" profilleri kaynak hedefini belirler: `full` 55–80, `premier` 100–130 kaynak.
- **"Yamala, yeniden yazma":** Sentezden sonra rapor yalnız küçük `Edit` parçalarıyla değişir. Yamacı ve cila ajanı Claude Code'da araç izin listesiyle `[Read, Edit]`'e kilitlidir; Codex'te bu kilit yalnız talimattır, zorlanmaz.
- **Alt ajanlar:** 16 rol; getirme/analiz işleri varsayılan olarak Sonnet, taslak/sentez/eleştiri Opus. Modeller `.hyperresearch/config.toml` profilinden değiştirilebilir.
- **Kasa:** Notlar YAML ön bilgili düz Markdown (`research/notes/`), SQLite yalnız yeniden üretilebilir dizin. Tam metin arama, geri bağlantılar, PageRank, kopya kümeleme, not yaşam döngüsü (draft → evergreen → archive). İsteğe bağlı MCP sunucusu (13 araç) ve yerel web arayüzü (port 8080).
- **Akademik kaynaklar:** `hpr scholar search` tek sorguda OpenAlex, Crossref, CORE, DOAB, ClinicalTrials.gov, SEC EDGAR ve FRED'i sorgulayıp DOI/başlığa göre tekilleştirir. Ücret duvarlı makale için Unpaywall, Europe PMC ve CORE'dan yasal açık erişim kopyası aranır; yer değiştirme notta dört ayrı yerde belirtilir.
- **Sevk kapısı:** Tırnak içindeki her alıntının kasadaki bir notta birebir bulunması, geri çekilmiş (retracted) kaynağın belirtilmeden kullanılmaması, sayıların kanıta izlenebilmesi denetlenir.
- **Güvenlik:** Web'den gelen metin `<untrusted-source>` çitiyle sarılır (prompt injection'a karşı); CAPTCHA, 2FA ve giriş otomatik çözülmez, kullanıcıya bırakılır.
- **Web sağlayıcıları:** `builtin` (varsayılan; düz HTTP, arama yok), `crawl4ai` (hattın ayarlandığı başsız tarayıcı), `exa`, `tavily`, `serply` (API anahtarı), `parallel`, `keenable` (anahtarsız kullanılabilir).

## Kurulum / kullanım

```bash
cd your-project
pip install hyperresearch

hyperresearch install                    # Claude Code, then: /hyperresearch <anything>
hyperresearch install . --target codex   # OpenAI Codex, then: $hyperresearch <anything>

# Codex oturumu yazma ve ağ izniyle başlatılmalı
codex --sandbox workspace-write -c sandbox_workspace_write.network_access=true

# Eklenti olarak (Claude Code)
/plugin marketplace add jordan-gibbs/hyperresearch
/plugin install hyperresearch@hyperresearch

# Ölçek ve durum
hyperresearch profile use premier
hyperresearch run status -j
hyperresearch run resume -j
```

README'ye göre Codex desteği "bir sonraki PyPI sürümüyle" gelir; o zamana dek `pip install git+https://github.com/jordan-gibbs/hyperresearch` önerilir. [RESMÎ — README]

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kaynakların ve atıfların önemli olduğu uzun araştırmalar (pazar/rakip analizi, literatür taraması); aynı alanda tekrar tekrar araştırma yapıp birikim oluşturmak; çok adımlı ajan hattı tasarımını (adım başına beceri, araç kilidi, sevk kapısı) örnek olarak incelemek.
- **İşe yaramaz / sınırlar:**
  - **Maliyet ve süre:** Varsayılan `full` katmanı saatler sürer ve çok sayıda Opus/Sonnet alt ajanı çalıştırır; abonelik kotasını ya da API bütçesini hızla tüketebilir. `run init --budget` ile tavan konabilir. Kısa, olgusal sorular için ağır kaçar.
  - **Kıyaslama iddiası:** "DRACO'da 77,7 ile 1." sonucu yalnız 10 görev üzerindedir, **barındırılan** Hyperresearch Deep sürümüne aittir ve geliştiricinin kendi sayfasında yayımlanmıştır; yerel açık kaynak kurulumun aynı sonucu verdiğinin bağımsız doğrulaması bulunamadı. [TAHMİN — geliştirici beyanı]
  - README'nin kendi uyarısı: sevk kapısı **yapısal** hataları yakalar, olgusal doğruluğu garanti etmez; atıf denetimi örneklem üzerinden yapılır. Raporu yine de okuyup doğrulamak gerekir.
  - Codex portu yeni ve kıyaslanmamış; tarayıcı şeridi yok, araç kilitleri zorlanmıyor. `dissertation` katmanı deneysel (uzunluk/atıf hedefleri henüz bağlanmamış).
  - Varsayılan `builtin` sağlayıcıda arama yoktur; tam hat için `crawl4ai` ya da anahtarlı bir sağlayıcı kurmak gerekir. CORE ve FRED anahtar, SEC EDGAR ve Unpaywall iletişim e-postası ister.
  - Giriş yapılmış tarayıcı profiliyle sosyal ağ ve ücret duvarlı site taraması mümkündür; bu, ilgili sitelerin kullanım koşullarına aykırı olabilir ve hesabı riske atar. [TAHMİN — genel koşul değerlendirmesi]
  - Depo Nisan 2026'da açılmış; 21 açık issue. Ana geliştirici tek kişi, son commit'lerde çeşitli katkıcılar var. README barındırılan ücretli hizmeti de tanıtıyor (ticari teşvik).

## Alternatifler

- Claude, ChatGPT, Gemini ve Perplexity'nin yerleşik "derin araştırma" özellikleri — kurulum yok, tek seferlik rapor; kapalı kaynak, abonelikle.
- GPT Researcher — açık kaynak araştırma ajanı (lisans bu kayıtta doğrulanmadı).
- Elle araştırma + Zotero / Obsidian — tam denetim, otomasyon yok.

## Projelerle ilgisi

Kaynaklı araştırma raporu gerektiren her projede (rehber, pazar analizi, teknik karşılaştırma) hazırlık aşamasını otomatikleştirir; kasası düz Markdown olduğu için bir not/bilgi deposuna doğrudan eklenebilir.

## Keşif kaynağı

Instagram gönderisi (@githubprojects), 09.11.2026. 29.11.2026'da okundu. Gönderideki iddia (Claude Code ya da Codex'i derin araştırma ajanına çevirir) README'nin ilk cümlesiyle uyuşuyor; "en güçlü" nitelemesi geliştiricinin kendi kıyaslamasına dayanır.

## Kaynaklar

- [Hyperresearch GitHub README](https://raw.githubusercontent.com/jordan-gibbs/hyperresearch/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/jordan-gibbs/hyperresearch/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/jordan-gibbs/hyperresearch/commits/main.atom) — ana dalda son commit 17.11.2026 [RESMÎ]
- [Sürümler](https://github.com/jordan-gibbs/hyperresearch/releases) — v0.13.3, 16.11.2026 [RESMÎ]
- [DRACO kıyaslama sayfası](https://hyperresearch.ai/benchmarks/draco) — geliştiricinin kendi sayfası; bu kayıtta yalnız README'deki özet okundu [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
