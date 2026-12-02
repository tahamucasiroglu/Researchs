# GameAnything (AetherLabsAI/GameAnything)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (araştırma projesi, çok yeni)

| Künye | |
|---|---|
| Bağlantı | [github.com/AetherLabsAI/GameAnything](https://github.com/AetherLabsAI/GameAnything) |
| Kategori | Oyun geliştirme (kodlama ajanıyla, sahip olunan oyunlara mod üretme) |
| Lisans | Apache-2.0 (komut simgeleri Stardew Valley sprite'larıdır ve Apache-2.0 kapsamında değildir; katkı olarak verilen benchmark görevleri CC BY 4.0) |
| Ücret | Araç ücretsiz; kodlama ajanının aboneliği/API kullanımı ve isteğe bağlı görsel/3B/ses üretim servisleri kendi hesabından ücretli; oyunun kendisini satın almış olmak gerekir |
| Yerel mi | İkisi: dosyalar ve projeler yerelde, model çağrıları seçilen sağlayıcının bulutunda · Python 3.10–3.14 + uv, ffmpeg, oyunun mod yükleyicisi ve derleme araçları; isteğe bağlı Docker sanal ortamı (3B oyunlar için NVIDIA GPU) |
| Popülerlik | ≈78 yıldız, 6 fork (02.12.2026) |

## Ne yapar

Fotoğraf klasörü, roman, film ya da bir anıyı alıp zaten sahip olduğun bir oyunda (Minecraft, Stardew Valley, Cities: Skylines, Slay the Spire, Overcooked! 2…) gezilebilir/oynanabilir bir moda çeviren, kodlama ajanı (Claude Code, Codex, Gemini CLI, OpenCode…) üzerinde çalışan bir araç ve beceri paketidir. Kod yazmazsın: ajanla yerel bir web sayfasında konuşur, gösterdiği kartlardan seçim yapar, test videosunu izleyip ne değişsin istediğini söylersin. [RESMÎ — README]

Örnek (README'deki "Uyarlama" örneği): bir romanın iki bölümünü yüklersin; ajan metinden mekânları, karakterleri ve alıntıları çıkarır, metnin söylemediği ayrıntıları (boyut, çatı biçimi) sana kartlarla sorar, Minecraft'ta bahçeyi kurar, oyunu kendisi oynayıp video çeker; sen "bu insanlar neden havada duruyor?" dersin, sonraki sürümde düzeltilir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Mod yazmak her oyunda farklı yükleyici, dil ve derleme düzeni ister; kod bilmeyen biri için kişisel bir dünyayı oyuna taşımak pratikte imkânsızdır. GameAnything bu işi ajana yaptırır ve "kod derlendi" ile yetinmeyip oyunda test etmeyi otomatikleştirir. Aynı ekibin bir makalesi (arXiv 2611.29238) ve 14 oyunda 205 görevlik bir benchmark'ı (GameAnything-Bench) var; yani bir araştırma projesinin açık kaynak aracıdır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Dört mod: **Anı** (fotoğraf + anlatım → o günün dünyası), **Uyarlama** (roman/film → mekânlar ve sahneler), **Özellik** (tek fikir → yeni yemek, araç, mini oyun), **Oynanış** (bir deneyim → oyunun kendi mekaniklerine).
- `gameanything` komut satırı (Python) materyali yerelde sınıflar (`ingest`), izin kartı onaylanınca modele gösterir (`perceive`), yapım süresi/maliyet tahmini verir (`estimate`), arka planda yapım işlerini yönetir (`build`), oyunun kendi kopyasını yedekler/kurar/başlatır/geri yükler (`native`).
- Yapıcı ajan modu yazar, oyunu çalıştırır, ekran görüntülerini hedef görsellerle karşılaştırır ve sürüm başına **en çok üç tur** düzeltir; her isteğin durumu (tamam / kısmen / henüz değil / bozuk) bir tabloda izlenir, önceden çalışan şeyler yeniden kontrol edilir.
- Notların videodaki kareye bağlanır, sonraki sürüm aynı kareden yeniden çekilir; öğrenilen dersler oyun ve rol bazında, tercihlerin ayrı bir sayfada saklanır.
- İki çalışma yeri: kendi bilgisayarındaki oyun kopyası (Windows/macOS/Linux) ya da Linux üzerinde Docker sanal ortamı (ekranı tarayıcıdan izlenir; oyunu kendi Steam/EA/Microsoft hesabınla içeride indirirsin).
- Gizlilik: dosyalar yalnız okunur; bir fotoğraf/metin modele gitmeden önce izin kartı çıkar ve gönderilen her istek projenin "gizlilik defterine" yazılır; kayıt dosyaları ve mod klasörleri değişiklikten önce yedeklenir.
- Desteklenen oyunlar (02.12.2026): Stardew Valley (SMAPI), Minecraft (Fabric), Cities: Skylines, Slay the Spire (ModTheSpire + BaseMod), Overcooked! 2 (BepInEx 5), The Sims 4, Valheim (BepInEx 5), Kerbal Space Program, Terraria (tModLoader), Civilization VI.

## Kurulum / kullanım

Önkoşul: Python 3.10–3.14 ve uv, PATH'te ffmpeg/ffprobe, bir kodlama ajanı, oyunun kendi kopyası, mod yükleyicisi ve derleme araçları (.NET SDK 6/8 ya da Java 21/11 vb.; `gameanything native doctor` eksikleri söyler). README'deki hızlı başlangıç:

```bash
uv tool install git+https://github.com/AetherLabsAI/GameAnything    # 1. the gameanything command
# 2. add the skill to your agent, e.g. in Claude Code:
#      /plugin marketplace add AetherLabsAI/GameAnything
#      /plugin install gameanything@gameanything
gameanything ui                                                    # 3. open the web page
```

Sonra ajana ne yapmak istediğini söylersin. Diğer ajanlar için kurulum komutları README'deki tabloda (Codex, Gemini CLI, VS Code/Copilot, Cursor, OpenCode, DeepSeek Harness, `npx skills add …`).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Desteklenen bir oyuna kişisel/hayalî bir dünya, yeni bir mekanik ya da içerik eklemek isteyen ama mod yazmayı bilmeyen; "ajan kodu yazsın, oyunda test etsin, videoyla kanıtlasın" döngüsünü incelemek isteyen geliştirici ve araştırmacı.
- **İşe yaramaz / sınırlar:**
  - Çok yeni: depo 23.11.2026'da açılmış, commit akışında yalnız 8 commit ve iki geliştirici görünüyor (02.12.2026). Benchmark sonuçları ve "kendini düzeltir" başarısı makaleye dayanır; bağımsız doğrulama bulunamadı. [TAHMİN — erken aşama]
  - Maliyet: her sürüm birkaç tur ajan çalıştırması demektir; API anahtarı kullanıyorsan token başına ödersin, README en güçlü modelin "açık ara en pahalı" olduğunu söyler. Görsel/3B/ses üretimi (OpenRouter, Meshy, fal, OpenAI) ayrı anahtar ve ayrı ücret ister (her ücretli çağrı onay kartı bekler).
  - Gizlilik: varsayılan yerel olsa da onay verdiğin fotoğraf/metinler seçtiğin model sağlayıcısına gönderilir; aile fotoğrafı ya da başkalarının yüzü gibi içerikte bunu bilerek onaylamak gerekir.
  - Oyunların mod kuralları / EULA: GameAnything hiçbir oyunu dağıtmaz; oyunu satın almış olman gerekir. Mod yapma ve paylaşma izni oyundan oyuna değişir (ör. Minecraft'ın kullanım kuralları ve EULA'sı, Paradox/Firaxis/EA gibi yayıncıların mod politikaları); çok oyunculu ya da çevrim içi oyunlarda modlu istemci kullanmak hesap yaptırımına yol açabilir. Kendi oyununun EULA'sını ve mod politikasını ayrıca oku. [TAHMİN — genel bilgi, oyun oyun doğrulanmadı]
  - Telif: README açıkça uyarıyor — başkasının roman/filminden yapılan mod yalnız kişisel kullanım içindir; hak sahibinin izni olmadan paylaşılamaz, satılamaz. Gerçek kişiler hakkında ajanın yazdığı replikler sen onaylayana kadar taslak işaretlenir.
  - Sanal ortamda kendi Steam/EA/Microsoft hesabına giriş yapılır; bu, oturum bilgisini o sunucuya taşımak demektir — paylaşılan sunucuda dikkat. [TAHMİN]

## Alternatifler

- Oyunların kendi resmî mod araçları (ör. Minecraft için Fabric/Forge geliştirme kiti, Stardew Valley için SMAPI belgeleri) — elle kod yazarak, tam kontrol; lisansları bu kayıtta doğrulanmadı.
- Genel kodlama ajanını (Claude Code, Codex vb.) doğrudan bir mod projesinde kullanmak — GameAnything'in oyunda test etme, video ve kart akışı olmadan.
- [OpenGame](opengame.md) — bu katalogda: kodlama ajanına HTML5/Three.js oyunu üretme, test ve yayın araçları veren stüdyo (mevcut oyuna mod değil, yeni tarayıcı oyunu); Apache-2.0.

## Projelerle ilgisi

Bir ajanın yalnız kod yazmakla kalmayıp sonucu çalıştırıp görsel kanıtla doğruladığı "yap-test et-düzelt" döngüsüne örnek; oyun, mod ya da görsel çıktısı olan her ajan projesi için desen.

## Keşif kaynağı

Instagram gönderisi (@githubsignals, 30.11.2026); 02.12.2026'da okundu. Gönderideki iddialar (fotoğraf/roman/film/anıdan sahip olunan oyunlarda oynanabilir dünya, ajanla sohbet, en çok 3 turda kendini düzeltme, test videosu) README ile örtüşüyor; Hacker News kaydı ekibin kendi gönderisidir (24.11.2026, 3 puan, yorum yok).

## Kaynaklar

- [GameAnything GitHub README](https://raw.githubusercontent.com/AetherLabsAI/GameAnything/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/AetherLabsAI/GameAnything/main/LICENSE) — Apache-2.0 [RESMÎ]
- [Commit akışı](https://github.com/AetherLabsAI/GameAnything/commits/main.atom) — son commit 24.11.2026 [RESMÎ]
- [Makale: arXiv 2611.29238](https://arxiv.org/abs/2611.29238) [RESMÎ]
- [GameAnything-Bench](https://github.com/AetherLabsAI/GameAnything-Bench) [RESMÎ]
- [Proje sayfası (Hugging Face)](https://huggingface.co/spaces/GameAnything/GameAnything) [RESMÎ]
- [Hacker News gönderisi](https://news.ycombinator.com/item?id=50626708) — 24.11.2026 [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
