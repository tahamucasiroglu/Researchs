# Galata Kulesi Three.js gösterisi (nolarth/sonnet-next-galata-tower)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: örnek/gösteri (araç değil; tek seferlik yayımlanmış sayfa)

| Künye | |
|---|---|
| Bağlantı | [github.com/nolarth/sonnet-next-galata-tower](https://github.com/nolarth/sonnet-next-galata-tower) · [canlı sayfa](https://nolarth.github.io/sonnet-next-galata-tower/) |
| Kategori | 3B grafik (yapay zekâ modeline tek istemle yazdırıldığı söylenen, varlık dosyasız Three.js sahnesi) |
| Lisans | Lisans dosyası yok — yeniden kullanım izni verilmemiş sayılır (GitHub'da lisanssız kod varsayılan olarak "tüm hakları saklı"dır). Sahnenin çektiği Three.js kütüphanesi ayrıca MIT lisanslıdır |
| Ücret | Ücretsiz izlenir |
| Yerel mi | Tarayıcıda çalışır · WebGL destekli tarayıcı; Three.js CDN'den indirildiği için internet bağlantısı gerekir; yüksek ayarda güçlü GPU iyi olur |
| Popülerlik | ≈1 yıldız, 1 fork (02.12.2026) |

## Ne yapar

İstanbul'daki Galata Kulesi'ni, çevresindeki meydanı, kafeyi, çatıları ve Haliç manzarasını (minareler, köprü, vapurlar, tramvay, martılar) tarayıcıda gezilebilir bir 3B sahne olarak gösterir. Hiçbir doku, model ya da ses dosyası yüklenmez; taşından ışıklı pencerelere kadar her şey kodla üretilir. [RESMÎ — sayfa kaynağı]

Örnek: sayfayı açınca alttaki çubuktan **Tower / Square / Café / Entrance / Gallery / Rooftops / Golden Horn** görünümlerinden birine geçer, **Time** kaydırıcısıyla saati sabahtan (≈06:36) gün batımına, mavi saate ve geceye (21:00) sürersin; **Play the film** düğmesi başlık ve alt yazılarla otomatik bir kamera turu ("film") oynatır; **Still photo**, **Pause life**, **Sound** ve **Detail** (High/Medium/Low) seçenekleri de var. [RESMÎ — sayfa kaynağı]

## Ne çözer (ne için yazıldı)

Bir araç değil, yapay zekâ modelinin kod yazma yeteneğini göstermek için yapılmış bir gösteridir. X'teki yanıt dizisinde yazar, sahnenin ve tanıtım videosunun dış varlık kullanmadan **tek bir istemle**, "Sonnet 5.6 (Next)" adıyla andığı bir modelle üretildiğini söylüyor. Model adı ve sürümü yazarın iddiasıdır; bu kayıtta doğrulanamadı. [3. TARAF — X gönderisi]

Gönderide paylaşılan istem (aynen):

```text
Create a photorealistic 3D scene of İstanbul Galata Tower in three.js in a single HTML container. Make it incredibly detailed in anything. Everything should be created with code, no external assets. Someone looking at the scene should feel that it's almost real.
```

## Nasıl çalışır

[RESMÎ — depo ve sayfa kaynağı, 02.12.2026]

- Depoda yalnız tek dosya var: `index.html` (≈345 KB, ≈6.600 satır). README ve LICENSE yok; 01.12.2026'da iki commit ile yayımlanmış. GitHub Pages'teki sayfa depodaki dosyayla bayt bayt aynı.
- Three.js **0.170.0**, jsDelivr CDN'den bir `importmap` ile çekilir (`three.module.js` ve `OrbitControls`). Yani sahne "tek HTML" olsa da kütüphane ağdan gelir; çevrim dışı açılmaz.
- Kod, yorum başlıklarına göre 13 modülün birleştirilmesinden oluşuyor: `00-core` (yapılandırma, tohumlu rastgelelik, gürültü, geometri araçları), `10-sky`, `20-materials`, `30-tower`, `40-square`, `45-terrain`, `50-city`, `60-landmarks`, `70-life` (martılar, vapurlar, tramvay), `80-post` (son işleme), `85-cinema` (film modu), `86-sound`, `90-app`. Bu bölünme, kodun tek bir yanıtta değil ayrı dosyalarla bir ajan akışında yazılıp sonra birleştirildiğini düşündürüyor. [TAHMİN]
- Ses Web Audio ile sentezlenir; film müziği `OfflineAudioContext` ile çevrim dışı da oluşturulabiliyor ve WAV baytlarına çevrilebiliyor.
- Video nasıl üretilmiş: sayfada `?capture` adres parametresiyle açılan bir yakalama modu var; bu modda arayüz gizlenir, gölge haritası çözünürlüğü yükselir, çizim tamponu korunur ve `window.galata` adıyla dışarıdan çağrılabilen bir arayüz açılır (`still(…)`, film için `frame(…)` gibi kare çizdiren yöntemler). Tanıtım videosunun bu modla, başsız bir tarayıcıda kareler tek tek çizdirilip müzikle birleştirilerek üretildiği anlaşılıyor; ekran kaydı değil. [TAHMİN — kaynak koddan çıkarım; kayıt betiği depoda yok]

## Kurulum / kullanım

Kurulum gerekmez; canlı sayfayı tarayıcıda aç: <https://nolarth.github.io/sonnet-next-galata-tower/>. Yerelde denemek için `index.html` dosyasını bir yerel sunucudan açmak yeterli; ES modülleri ve CDN nedeniyle internet bağlantısı gerekir. Kodu kendi projende kullanmak için lisans yoktur (aşağıya bak).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Prosedürel mimari (kule, çatı, cephe), gökyüzü ve gün döngüsü, Web Audio ile ses sentezi ve "yakalama modu" ile deterministik video üretimi nasıl kurulur, okuyarak öğrenmek; bir modelin uzun, çok parçalı Three.js kodu üretme kapasitesine dair bir örnek görmek.
- **İşe yaramaz / sınırlar:**
  - Lisans dosyası yok: kodu kopyalayıp kendi projende kullanma, değiştirip dağıtma izni yok; yalnız okuyup fikir alabilirsin. İzin için yazarla iletişim gerekir.
  - "Tek istem, tek seferde" iddiası doğrulanamaz: depoda istem geçmişi, ajan günlüğü ya da ara sürüm yok; modülerleşmiş yapı arka planda çok adımlı bir ajan çalışması olabileceğini düşündürüyor. Model adı da doğrulanamaz. [TAHMİN]
  - "Fotogerçekçi" bir hedef ifadesidir; mimari ayrıntıların gerçek yapıyla birebir örtüştüğü bu kayıtta denetlenmedi. Kule ve çevre stilize bir yeniden yorumdur. [TAHMİN]
  - Çevrim dışı çalışmaz (CDN); 1 günlük, 1 yıldızlı, bakımı beklenmeyen bir gösteri.

## Alternatifler

- [three.js resmî örnekleri](https://threejs.org/examples/) — prosedürel gökyüzü, su, son işleme gibi aynı teknikleri lisanslı (MIT) ve belgelenmiş biçimde gösterir.
- [Cold Smoke](../Oyun-Gelistirme/cold-smoke.md) — bu katalogda: aynı "varlık dosyası yok, her şey kodla" fikriyle yapay zekâya yazdırılmış, MIT lisanslı ve kaynağı modüllere ayrılmış bir tarayıcı oyunu.
- Gerçek bina modelleri için fotogrametri/hazır modeller — çok daha gerçekçi ama varlık dosyasına dayalı ve ayrı lisanslı.

## Projelerle ilgisi

Bir yapay zekâ modeline büyük, tek dosyalı WebGL sahnesi yazdırma ve bunu otomatik video üretimine bağlama denemeleri için referans örnek.

## Keşif kaynağı

X gönderisi (@nolarth, https://x.com/nolarth/status/2127732982253252698, 01.12.2026; bir yanıt dizisinin parçası); 02.12.2026'da okundu. Gönderideki iddialar (dış varlık yok, tamamen kodla Three.js, sayfa bağlantısı) sayfa kaynağıyla örtüşüyor; Three.js'in CDN'den çekilmesi dışında dosya yüklenmiyor. "Tek istem" ve model adı iddiaları doğrulanamadı.

## Kaynaklar

- [Depo](https://github.com/nolarth/sonnet-next-galata-tower) — tek `index.html`, README/LICENSE yok [RESMÎ]
- [index.html ham kaynak](https://raw.githubusercontent.com/nolarth/sonnet-next-galata-tower/main/index.html) [RESMÎ]
- [Commit akışı](https://github.com/nolarth/sonnet-next-galata-tower/commits/main.atom) — 2 commit, 01.12.2026 [RESMÎ]
- [Canlı sayfa (GitHub Pages)](https://nolarth.github.io/sonnet-next-galata-tower/) [RESMÎ]
- [X gönderisi](https://x.com/nolarth/status/2127732982253252698) — istem ve model iddiası [3. TARAF]
- [three.js LICENSE](https://github.com/mrdoob/three.js/blob/dev/LICENSE) — MIT [RESMÎ]
- [GitHub Docs: depoya lisans ekleme ("lisans yoksa varsayılan telif kuralları geçerlidir")](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/licensing-a-repository) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
