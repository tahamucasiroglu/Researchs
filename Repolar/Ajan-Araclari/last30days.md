# last30days (mvanhorn/last30days-skill)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/mvanhorn/last30days-skill](https://github.com/mvanhorn/last30days-skill) |
| Kategori | Ajan araçları (bir konuda son 30 günü sosyal platformlarda ve web'de tarayıp kaynaklı özet çıkaran ajan becerisi) |
| Lisans | MIT |
| Ücret | Beceri ücretsiz; bazı kaynaklar kendi API anahtarını ister (ör. ScrapeCreators: 10 bin ücretsiz çağrı, sonrası ücretli) |
| Yerel mi | İkisi: beceri yerelde ajan içinde çalışır, aramalar platformların ve API sağlayıcılarının sunucularına gider · Python 3.12+, X araması için Node, YouTube için yt-dlp |
| Popülerlik | ≈78,6k yıldız (1.12.2026) |

## Ne yapar

Kodlama ajanına (Claude Code, Codex, Cursor, Gemini CLI ve 50'den fazla ajan ortamı) eklenen bir araştırma becerisidir: verilen bir konu için Reddit, X, YouTube, Hacker News, Polymarket ve web'de son 30 günü paralel tarar, sonuçları etkileşime (oy, beğeni, izlenme, piyasa oranı) göre puanlar ve ajan bunlardan kaynak gösteren tek bir özet yazar. [RESMÎ — README]

Örnek (kurgusal senaryo): `/last30days yerel metinden sese modeller` yazarsın; ajan son bir ayda Reddit başlıklarını, YouTube dökümlerini ve HN tartışmalarını toplar, en çok etkileşim alanları öne çıkarıp hangi iddianın hangi kaynaktan geldiğini gösteren bir özet verir.

## Ne çözer (ne için yazıldı)

Arama motorları editoryal içeriği öne çıkarır ve dil modellerinin eğitim verisi aylarca geride kalır; topluluğun son haftalarda ne konuştuğu ise farklı platformlara dağılmıştır. Beceri bu platformları tek aramada birleştirip "insanların gerçekten ilgilendiği" içeriği sıralamak için yazılmıştır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Reddit, Hacker News, Polymarket ve GitHub anahtarsız çalışır. YouTube yt-dlp ile taranır.
- X için bearer token, xAI anahtarı ya da tarayıcı oturumu gerekir. TikTok, Instagram, Threads ve LinkedIn için ScrapeCreators anahtarı gerekir.
- İsteğe bağlı başka anahtarlar (Brave, Perplexity vb.) ek kaynakları açar; hangi kaynağın kullanılabildiği anahtarlara, kurulu araçlara ve konuya bağlıdır.
- Sonuçlar etkileşime göre puanlanır, ardından ajan kaynaklı bir özet yazar.

## Kurulum / kullanım

Claude Code'da (README'nin önerdiği yol):

```text
/plugin marketplace add mvanhorn/last30days-skill
/plugin install last30days
```

Diğer ajan ortamları (Codex, Cursor, Copilot, Gemini CLI vb.) için:

```bash
npx skills add mvanhorn/last30days-skill -g
```

İlk çalıştırmada kurulum sihirbazı ek kaynakları ve anahtarları ayarlamayı önerir.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Bir teknoloji, ürün ya da konunun son bir aydaki gündemini hızlıca toplamak; içerik için başlık, etiket ya da trend fikri aramak; özetin dayandığı kaynakları tek tek görmek.
- **İşe yaramaz / sınırlar:**
  - Kapsamın önemli kısmı anahtar ister; anahtarsız modda yalnız Reddit, HN, Polymarket, GitHub ve YouTube kalır. ScrapeCreators gibi sağlayıcılar ücretsiz kota sonrasında ücretlidir. [RESMÎ — README]
  - Özetin güvenilirliği (gönderideki "güven" iddiası dahil) bu kayıtta bağımsız olarak denenmedi; etkileşime göre puanlama popüler olanı öne çıkarır, doğru olanı değil. [TAHMİN — genel değerlendirme]
  - Tarayıcı oturumu ya da kazıma API'si ile platform verisi çekmek ilgili platformun kullanım koşullarına takılabilir; oturum kullanılan hesap için risk taşır. [TAHMİN — genel değerlendirme]
  - README kişiler hakkında da arama örnekleri veriyor; bir kişinin paylaşımlarını toplayıp profil çıkarmak kişisel verilerin korunması mevzuatı ve özel hayat açısından ayrıca düşünülmelidir. [TAHMİN — genel değerlendirme]

## Alternatifler

- [Hyperresearch](hyperresearch.md) — kaynakları kalıcı kasada saklayan, atıf denetleyen derin araştırma becerisi (MIT); sosyal platform gündemine değil genel araştırmaya odaklı.
- Perplexity gibi barındırılan arama/yanıt hizmetleri — kurulum yok ama sosyal platform kapsamı ve kaynak puanlaması farklı (ücretli planlar).

## Projelerle ilgisi

Kısa video ya da klip içeriği üreten bir uygulamada bir konu için son 30 günün gündemini çıkarıp başlık, etiket ve konsept fikri bulma adımına kaynaklı araştırma girdisi sağlayabilir; anahtar gerektiren kaynaklar ve platform kuralları hesaba katılmalıdır.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DgYtcCnT_95/) (@githunt.sh, kamuya açık içerik üreticisi), 12 saniyelik Reels; 1.12.2026'da okundu; etkileşim yapılmadı. Gönderideki iddia (Reddit, X ve YouTube'da son 30 günü arayıp kaynaklı özet yazması) README ile tutarlı; README daha geniş bir kaynak listesi anlatıyor.

## Kaynaklar

- [last30days GitHub README](https://github.com/mvanhorn/last30days-skill) [RESMÎ]
- [Beceri tanımı (SKILL.md)](https://github.com/mvanhorn/last30days-skill/blob/main/skills/last30days/SKILL.md) — README'ye göre güncel komut ve kurulum davranışının asıl kaynağı; bu kayıtta ayrıca okunmadı [RESMÎ]
- [Kaynak gereksinimleri (CONFIGURATION.md)](https://github.com/mvanhorn/last30days-skill/blob/main/CONFIGURATION.md) — bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
