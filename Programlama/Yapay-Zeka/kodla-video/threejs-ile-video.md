# Three.js ile video üretimi ve 3B hareketli grafik

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Bu araştırmada hiçbir şey derlenmedi ya da çalıştırılmadı; yalnız belgeler ve gönderiler okundu.

- **Tür:** Gönderi araştırması (iki X gönderisi) + genel teknik araştırma
- **Kaynaklar:** https://x.com/theozguratillay/status/2127462676272222493 · https://x.com/Avenoxai/status/2127399788845130172
- **Araştırma tarihi:** 1 Aralık 2026 (yalnız okuma; hiçbir etkileşim yapılmadı)
- **Soru:** Yapay zekâ görselleriyle video üreten bir programa Three.js ile 3B sahne ya da kamera katmanı eklemek değer mi, hangi yolla? Örnek senaryo olarak masaüstünde çalışan, ffmpeg ile video çıkaran bir program (ör. .NET ile yazılmış) alındı; Node/tarayıcı tabanlı bir hatta B rotası ya da Remotion doğrudan kullanılabilir.

## X gönderileri

### 1. @theozguratillay (Özgür Atilla), 30 Kas 2026, yaklaşık 211 bin görüntülenme

8 saniyelik video. Aynı Galata Kulesi sahnesi Claude'a dört ayrı araçla yaptırılmış ve sonuçlar yan yana konmuş. Videodaki etiketler (ekran görüntüsüyle doğrulandı):

- **Python:** matplotlib ile düz 2B çizim. Grafik ve şema için uygun.
- **Remotion:** React + SVG vektör animasyonu. Aynı şablondan çok sayıda video üretmek için.
- **Three.js:** tarayıcıda gerçek zamanlı 3B. Kiremit çatılar, taş doku, Haliç ve gün ışığı var. Gözle bakınca Blender'a çok yakın.
- **Blender:** Cycles render, kare başına ~20 sn. En gerçekçisi ama en yavaşı.

Gönderinin ana fikri: kaliteyi istemin değil aracın belirlediği.

**Doğrulanamayanlar:** Gönderide depo, istem, Three.js sürümü, React Three Fiber kullanılıp kullanılmadığı yok. Three.js görüntüsünün videoya nasıl aktarıldığı (ekran kaydı mı, kare kare yakalama mı) da yazmıyor.

**Çıkarım:** Görsel olarak Three.js ile Blender arasındaki fark küçük, Three.js ise hızlı ve gerçek zamanlı. En dikkat çekici bulgu bu.

### 2. @Avenoxai, 30 Kas 2026, yaklaşık 41 bin görüntülenme

Gönderide **"Ücretli iş ortaklığı" etiketi var**, yani reklam. 17 yaşındaki bir geliştiricinin TikTok slayt gösterileriyle 28 günde 4,1 milyon görüntülenme ve 2.740 müşteri aldığını söylüyor (doğrulanamaz). Asıl içerik alıntılanan makalede (@GeorgeLampro20, "Making TikTok Slideshows Is Dead…"); makale Postiz'in tanıtımı.

Three.js, Remotion ya da 3B yok. Akış:

1. Dil modeli 30 slayt gösterisini katı bir JSON şemasıyla yazar (kanca, çağrı-eylem kuralları, kelime sınırları, yasak iddialar listesi).
2. Modele yazdırılmış bir Python/Pillow betiği bunları 1080x1920 slaytlara çizer (kırpma, yazı, kenar çizgisi, gradyan, çağrı-eylem yerleşimi).
3. Model çıkan slaytları kendisi denetler; yalnız sorunlu slaytlar yeniden çizilir.
4. Postiz bunları TikTok'a taslak olarak zamanlar. Ses insan tarafından eklenir.

Asıl ders şu kalıp: **model yalnız JSON yazıyor, çizimi sabit bir program yapıyor.** Aşağıda önerilen yaklaşımla aynı.

Makalenin sonundaki "AGENT yaz, DM atayım" yönlendirmesi uygulanmadı.

**Postiz** ([katalog kaydı](../../../Repolar/Paylasim/postiz.md), `gitroomhq/postiz-app`), açık kaynak sosyal medya zamanlayıcısı. Lisansı AGPL-3.0, yaklaşık 42,8 bin yıldız, son push 1 Ara 2026 (GitHub API ile doğrulandı). İçerik ayrıca incelenmedi.

## Rotalar

| # | Rota | Nasıl çalışır | Artı | Eksi |
|---|---|---|---|---|
| A | **Remotion + @remotion/three** | React Three Fiber sahnesi `<ThreeCanvas>` içinde, `useCurrentFrame()` ile kareye bağlı. `renderMedia()` başsız Chromium'da (Chrome Headless Shell) kare kare çizer, sonra kodlar | Kare kesinliği hazır, ses ve altyazı katmanları, Studio önizlemesi | Lisans (aşağıda). Node ve npm çalışma zamanı gerekir. Three.js için `gl: "angle"` şart. Başsız kipte ekran kartı varsayılan olarak kapalı (`--gl` ile açılır). Chrome Headless Shell ilk kullanımda indiriliyor |
| B | **Kendi şablonu: Three.js sayfası + Playwright/Puppeteer, kareler ffmpeg'e** | Sayfa `window.renderFrame(t)` sunar. Sürücü her karede çağırır, kanvası PNG ya da ham piksel olarak alır, ffmpeg `-f image2pipe` ile okur | Tamamen MIT/Apache. Zaman yönetimi programda, kare kesinliği garanti | Kare yakalama hattı, ses ve bağımlılık paketlemesi elle yazılır |
| B′ | **B'nin .NET programları için hali: sistemdeki Edge ya da WebView2** | Playwright for .NET `channel: "msedge"` ile Windows 10/11'de hazır gelen Edge'i sürer, ya da gizli bir WebView2 aynı sayfayı açar | Chromium paketlemeye gerek yok (Edge zaten kurulu). Masaüstü programı .NET içinde kalır | Çıkarım, ölçülmedi. Başsız Edge'de WebGL'in ekran kartı mı yoksa SwiftShader ile işlemci mi kullandığı denenmeli |
| C | **three.js + headless-gl (`gl` paketi) + node-canvas** | Tarayıcı olmadan Node içinde WebGL | Küçük, Chromium yok | WebGL2 yöntemleri uyumluluk testinden geçmemiş; Three.js'in yeni sürümleri WebGL2 istiyor. DOM `<img>` ve `<video>` doku olarak kullanılamıyor. Kırılgan, önerilmez |
| D | **WebGPU (`WebGPURenderer`, başsız Chromium bayrakları)** | Three.js WebGPU çizicisi | Yeni gölgelendirici (TSL) özellikleri | Başsız ortamda WebGPU desteği değişken. İlk deneme için gereksiz; WebGL yeter |
| E | **Model her seferinde ham kod yazar** | Model, Galata örneğindeki gibi sahne kodunu yazar | En yüksek esneklik, gönderideki kalite | Her çalıştırmada farklı hata riski. Kodu çalıştırmak güvenlik yüzeyi açar (dosya ve ağ erişimi). Kalite tutarsız. Son kullanıcı ürününde kabul edilemez |
| F | **Model yalnız sahne JSON'u yazar, sabit şablon çizer** | Şema: kamera hareketi, ışık saati, parçacık, yazı animasyonu, görsel katmanları. Şablonlar elle yazılır ve test edilir | Güvenli, tekrarlanabilir, test edilebilir. "İstem → sahne" yapısına uyar. Avenox makalesindeki kalıbın aynısı | Şablonun izin verdiği kadar çeşitlilik olur |
| G | **Daha basit seçenekler** | Lottie (SkiaSharp.Skottie ile .NET içinde kare kare çizim) · Skia ile 2.5B · Motion Canvas · Revideo | Skottie doğrudan .NET'te çalışır, tarayıcı gerekmez | Lottie yalnız 2B vektör. Motion Canvas ve Revideo da başsız tarayıcı ister ve 3B'de Three.js'in yerini tutmaz |

### 2.5B paralaks fikri (öneri, denenmedi)

Yapay zekâyla üretilmiş sahne görselleri derinlik haritasıyla Three.js'te yer değiştirmeli bir düzleme dönüştürülür. Sonra kamera kayması ve dolly, ışık, sis, parçacık (toz, kar, yağmur) eklenir. Böylece mevcut görsel üretim hattı korunur ve sahneler belirgin biçimde 3B görünür; tam 3B modelleme gerekmez. Derinlik modeli olarak Depth Anything V2 Small kullanılabilir (Small'un Apache-2.0, Base ve Large'ın CC-BY-NC olduğu hatırlanıyor; doğrulanmadı).

### Maliyet (ölçüm yok, yalnız hesap)

- 1 dakika, 30 fps = 1.800 kare.
- Blender'da kare başına 20 sn (gönderideki değer) ≈ 10 saat. Bu tür bir program için uygun değil.
- Three.js'te çizim ekran kartında milisaniyeler sürer. Asıl darboğaz kare yakalama ve aktarım (1080x1920 PNG kodlama, CDP aktarımı). Kare başına onlarca milisaniye, yani dakika başına birkaç dakika bekleniyor. Tahmin; ilk denemede ölçülmeli.
- Başsız kipte ekran kartı kapalı kalırsa SwiftShader devreye girer ve süre katlanır.

### Chromium paketleme

- Chrome Headless Shell win64 boyutu bulunamadı. Linux sürümünün zip'i yaklaşık 115 MB, açılmış hali daha büyük.
- Remotion bunu `node_modules/.remotion/...` altına ilk kullanımda indiriyor. Node da eklenince yüzlerce MB tutar.
- B′ rotasında (sistem Edge'i ya da WebView2) bu yük sıfıra yakın.

## Lisanslar

| Bileşen | Lisans | Not |
|---|---|---|
| three.js | **MIT** | Sorun yok |
| Remotion (ve @remotion/three) | **Kaynağı açık ama OSI açık kaynak değil; tescilli Remotion License** | Bireyler ve en çok 3 kişilik şirketler ticari kullanım dahil ücretsiz. 4 ve daha fazla kişi Company License gerektirir (Creators koltuk başına aylık 25 $; Automators render başına 0,01 $, en az aylık 100 $). Remotion'ı ürün olarak satmak yasak. Dağıtılan bir uygulamanın son kullanıcılarının durumu SSS'de yazmıyor ("bize yazın"). Remotion 5.0'da Automators için telemetri zorunlu oluyor |
| headless-gl | Sayfada lisans adı geçmiyor ("See LICENSES") | Doğrulanmadı |
| Motion Canvas | MIT | Son sürüm tarihi doğrulanamadı |
| Revideo | MIT | Son push 24 Şub 2025 (ecosyste.ms kaydı); bakımı yavaşlamış görünüyor |
| SkiaSharp.Skottie | SkiaSharp ailesi (MIT) | NuGet'te 2.88.5 sürümü görüldü |
| rlottie | Kaynaklar çelişiyor (MIT ağırlıklı, bazı parçalar farklı) | COPYING dosyası okunamadı |
| Playwright / Puppeteer | Apache-2.0 | Bilinen bilgi, bu araştırmada yeniden doğrulanmadı |
| Chromium / Edge | Chromium BSD ve karışık; Edge sistemde kurulu | Edge paketlenmiyor |

**Sonuç:** Açık kaynak (MIT) dağıtılacak bir programa Remotion koymak, 4 ve daha fazla kişilik şirket kullanıcılarına lisans yükü getirir ve "açık kaynak" niteliğini bulandırır. Satılan bir programda da son kullanıcı tarafı belirsiz. Bu yüzden dağıtılan ya da satılan bir programda **Remotion'dan kaçınıp MIT/Apache bileşenleriyle B ya da B′ + F rotası** daha güvenli. Kişisel kullanım ya da en çok 3 kişilik ekip için Remotion ücretsizdir ve A rotası en hızlı yoldur.

## Durum → Öneri

### Durum 1: yapay zekâ görselleriyle konseptten video üreten program

- **Değer: evet**, ama tam 3B sahne üretimi olarak değil; **mevcut yapay zekâ görsellerinin üstüne 3B kamera ve atmosfer katmanı** olarak.
- **Rota:** B′ + F. Sabit Three.js şablonları: paralaks ya da derinlikli düzlem; ışık, sis ve parçacık; 3B başlık yazısı. Model yalnız sahne JSON'u seçer (şablon kimliği, kamera yolu, süre, renk/ışık parametreleri). Kareler ffmpeg'e gider; altyazı, müzik ve seslendirme mevcut hatta kalır.
- Model her seferinde ham Three.js kodu yazmaz. İsteğe bağlı bir "deneysel" kip olabilir ama ayrı bir sandbox ve açık uyarı ister.
- **Riskler:** başsız Edge'de ekran kartının devreye girmemesi; kare yakalama hızı; derinlik haritası kenarlarında yırtılma; paketleme (tarayıcı indirmeden sistem Edge ile çalışabilmeli); şablon dilinin bakım maliyeti.

### Durum 2: gerçek videodan (ör. yayın kaydı) klip çıkaran program

- **Değer: düşük.** Malzeme gerçek video; Three.js oraya az şey katar.
- Mantıklı tek kullanım: **kısa 3B giriş/çıkış ya da başlık kartları** (logo, kanal adı, "en iyi anlar" kartı). Bir kez ön-render edilip şablon video olarak saklanabilir; kişiselleştirme gerekirse aynı B′ + F altyapısıyla.
- Daha basit yol: program zaten Skia ile çiziyorsa **SkiaSharp.Skottie (Lottie)** eklemek. Tarayıcı gerekmez.
- Önce konsept-video tarafında kanıtlanması, sonra yalnız başlık kartı olarak alınması mantıklı. Risk: klip başına render süresinin artması ve gereksiz bir bağımlılık.

## İlk deneme önerisi

1. Tek bir `paralaks.html`: Three.js ile bir görsel ve derinlik haritası yer değiştirmeli bir düzleme bağlanır; yavaş dolly ve sis eklenir. Dışarıya `renderFrame(t)` fonksiyonu verilir.
2. Küçük bir konsol programı (örnekte C# + Playwright .NET; Node'da Playwright/Puppeteer aynı işi görür) ile sistem Edge'ini (`channel: msedge`, başsız) açar, 5 sn × 30 fps = 150 kare yakalar ve ffmpeg'e boru ile verir; 1080x1920 H.264 MP4 çıkar.
3. Ölçülecekler: kare başına süre (ekran kartı açık ve kapalı); WebGL'in ekran kartı mı SwiftShader mı kullandığı (`chrome://gpu` eşdeğeri); bellek; aynı sahnenin Ken Burns sürümüyle yan yana görsel karşılaştırma.
4. Başarı ölçütü: Ken Burns'e göre belirgin kalite farkı, makul render süresi, ek tarayıcı paketi olmaması. Olmazsa Skia ve Lottie gibi daha basit yollarda kalınır.


## İlgili kayıtlar

- [Galata Kulesi (Three.js gösterisi)](../../../Repolar/3B-Grafik/sonnet-next-galata-tower.md): aynı X dizisinde paylaşılan, tek istemle kodla üretildiği söylenen Three.js sahnesi ve tanıtım videosu; sayfa kaynağının incelemesi.
- [HyperFrames](../../../Repolar/Video-Uretimi/hyperframes.md), [Lemo-Opuscar](../../../Repolar/Video-Uretimi/lemo.md), [LumReels](../../../Repolar/Video-Uretimi/lumreels.md): HTML/WebGL sahnesini başsız tarayıcıda kare kare MP4'e çeviren hazır araçlar (B rotasının örnekleri).
- [motionmaxxing](../../../Repolar/Video-Uretimi/motionmaxxing.md): HTML + GSAP + Three.js r186 ile Chrome'da deterministik kare kare render; B rotasının hazır bir örneği (GSAP açık kaynak değil).
- [ManimGX](../../../Repolar/Video-Uretimi/manimgx.md): tarayıcısız, Rust/wgpu ile 3B animasyon; Python 3.13+, wheel'ler GPL (x264).
- [Drift](../../../Repolar/Video-Duzenleme/drift.md): Lottie ve 3B efekt varlıkları (Drift-Assets, CC0).

## Kaynaklar

- https://x.com/theozguratillay/status/2127462676272222493
- https://x.com/Avenoxai/status/2127399788845130172
- https://x.com/GeorgeLampro20/status/2127395094579790247 (alıntılanan makale, ücretli iş ortaklığı)
- https://www.remotion.dev/docs/license/faq
- https://github.com/remotion-dev/remotion/blob/main/LICENSE.md
- https://www.remotion.dev/docs/pricing
- https://www.remotion.dev/docs/three
- https://www.remotion.dev/docs/gpu
- https://www.remotion.dev/docs/miscellaneous/chrome-headless-shell
- https://developer.chrome.com/blog/chrome-headless-shell
- https://github.com/mrdoob/three.js/blob/dev/LICENSE
- https://github.com/stackgl/headless-gl
- https://github.com/motion-canvas/motion-canvas
- https://github.com/redotvideo/revideo
- https://awesome.ecosyste.ms/projects/github.com%2Fredotvideo%2Frevideo
- https://learn.microsoft.com/dotnet/api/skiasharp.skottie.animation
- https://packages.nuget.org/packages/SkiaSharp.Skottie/2.88.5
- https://mono.github.io/SkiaSharp.Extended/staging/365/docs/lottie-player.html
- https://github.com/Samsung/rlottie
- https://github.com/gitroomhq/postiz-app (Postiz; AGPL-3.0, GitHub API ile doğrulandı) — katalog kaydı: [Postiz](../../../Repolar/Paylasim/postiz.md)


---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../../README.md)
