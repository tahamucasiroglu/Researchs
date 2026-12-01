# avenox-video-kurgu-notlari (avenoxai/avenox-video-kurgu-notlari)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: bakımsız (tek commit, 06.11.2026; kod yok, yalnız Markdown)

| Künye | |
|---|---|
| Bağlantı | [github.com/avenoxai/avenox-video-kurgu-notlari](https://github.com/avenoxai/avenox-video-kurgu-notlari) |
| Kategori | Video düzenleme (kodlama ajanıyla video kurgu için SKILL.md çalışma düzeni ve şablonlar) |
| Lisans | MIT ("Copyright (c) 2026 Avenox") |
| Ücret | Ücretsiz; tarif ettiği üretim hattındaki bazı araçlar ücretli ve sponsorlu (ElevenLabs, Epidemic Sound, Topview üzerinden görsel/video modelleri) |
| Yerel mi | Yerel (Markdown dosyaları; Claude Code ya da Codex skill dizinine kopyalanır) · donanım ihtiyacı kullanılan araçlara bağlı |
| Popülerlik | ≈33 yıldız, 1 fork, 0 açık konu (2.12.2026) |

## Ne yapar

Kurgu programı ya da betik değil; Claude Code ve Codex için yazılmış bir **SKILL.md çalışma düzeni**: rol dağılımı, dosya sözleşmesi, kalite kapıları, marka kilidi ve şablonlar. Depo, "Claude ile Video Yapmanın Sırrı" adlı bir YouTube videosunun not ve skill paketi; README'ye göre yazarın kurgu hattının kendisi değil, o hattın arkasındaki mantık. [RESMÎ — README]

Örnek (kurgusal senaryo): Skill'i ajana tanıtırsın; ajan önce malzeme türünü, markanı, araçlarını, bütçeni ve son sözün kimde olduğunu sorar, cevapları dosyalara yazar. Sonra konuşma kaydını transkript → kesim → pano haritası → brief → üretim → render istasyonlarından geçirir; her istasyonun çıkışında bir kalite kapısı vardır.

Dosya ağacı (42 KB, 22 dosya) [RESMÎ — API]:

- `README.md`, `LICENSE`, `.gitignore`
- `notlar/bolumler.md`: bölüm tablosu ve her bölümün skill'deki karşılığı
- `notlar/transkript.md`: videonun zaman damgalı transkripti (37:40, YouTube altyazısından)
- `skill/ajanla-video-kurgu/SKILL.md`
- `skill/ajanla-video-kurgu/references/`: `01-atolye`, `02-pano-haritasi`, `03-orkestrasyon`, `04-kapilar`, `05-marka-kilidi`, `06-ses-transkript`, `07-uretim`, `08-kisa-form`, `09-pahali-dersler`, `10-baslangic-kiti`
- `skill/ajanla-video-kurgu/templates/`: `marka.md`, `pano-haritasi.md`, `bolum-brief.md`, `teslim-formu.md`, `prompt-sozlesmesi.md`, `begenmeme-defteri.md`

## Ne çözer (ne için yazıldı)

Kodlama ajanlarıyla video kurgularken çıkan tipik hataları (kayma, sahte "bitti", tutarsız görsel, yavaş tempo) dosya sözleşmesi ve kod olarak yazılmış kalite kapılarıyla önlemek. Pano haritası ve kapı fikirleri açıkça `sirioberati/YouTube-AI-Video-Editing-System` deposuna atfediliyor (`references/02`, `04`). Video Topview sponsorluğunda çekilmiş; notların hiçbiri belirli bir araca bağlı değil. [RESMÎ — README/belge]

## Nasıl çalışır

### Ajanın kullanımı

[RESMÎ — `SKILL.md`, `references/03`]

1. **Atölye kurulumu:** Ajan kullanıcıya beş soru sorar ve cevapları tahmin etmez: malzeme türü; marka (hex renkler ve yasaklar); araçlar; bütçe ve hız; son sözün kimde olduğu. Cevaplar `atolye/atolye.md`, `atolye/marka.md` ve `atolye/hatalar.md` dosyalarına yazılır.
2. **Tek şef ve alt ajanlar:**
   - Ortak dosyaları (transkript, kesim listesi, pano haritası, brief) yalnız ana ajan yazar.
   - Alt ajanlar yalnız kendi bölümlerini kurar ve iş bitince `teslim-formu.md`'yi doldurur.
   - Ajanlar birbirleriyle konuşmaz; her şeyi dosyalardan okur. Dosyaya yazılmamış iş bitmiş sayılmaz.
   - Düşen alt ajanın yerine gelen yenisi teslim formundan devam eder.
3. **Render kuyruğu:** Kod paralel yazılır, render ise tek sırada yapılır. Alt ajan render etmez; forma "render hazır" yazar.
4. **Dört parçalı prompt sözleşmesi:** hedef, kısıt, ölçülebilir kalite çıtası ve örnek. Araya bir kontrol noktası konur: önce storyboard çıkar, onaydan sonra üretim başlar.

### Dayandığı araçlar (`references/10`)

| Araç | Rolü |
|---|---|
| Claude Code (ana ajan), Codex (ikinci ajan) | Orkestrasyon. "Opus şart" görüşü yazarın kişisel iddiası; denetlenmedi |
| HyperFrames (heygen-com/hyperframes) | HTML'den video üretir; bütün motion bunun üstünde. Sürümün sabitlenmesi öneriliyor |
| Whisper / mlx-whisper | Yerelde transkript |
| FFmpeg, auto-editor | Kesim, birleştirme, sessizlik kesimi |
| Cap | Ekran kaydı |
| ElevenLabs, Epidemic Sound | Seslendirme; lisanslı müzik ve efekt |
| GPT Image 2.5, Seedance 2.5 (Topview üzerinden) | Görsel ve video üretimi (sponsorlu bölüm) |

Remotion, Three.js, CapCut, DaVinci, Premiere ve Python kütüphaneleri hiç geçmiyor; transkriptte de arandı, bulunmadı.

### Kodladığı kurgu teknikleri

[RESMÎ — `references/02`–`08`; sayılar yazarın kişisel deneyimi]

- **Üç hat:** yalnız ses (her kare kodla üretilir); ekran kaydı (kesime dokunulmaz, üstüne grafik ve zoom bindirilir); kısa form (biten videodan kesit alınır ya da sahne dikey olarak baştan kurulur).
- **Sekiz istasyon:** ses → transkript → kesim → pano haritası → brief → üretim → paralel kurulum → render. Her istasyonun çıkışında bir kapı var.
- **Ses zinciri** (`06`): DPDFNet ile gürültü temizleme (en çok 30 dB bastırma); 80 Hz alt kesim, EQ, de-esser; kompresör 3:1; konuşma -14 LUFS, tepe -1 dBFS; çıktı girdiyle aynı uzunlukta olmalı; müzik "hissedilsin ama fark edilmesin" (ducking için dB değeri verilmiyor).
- **Transkript:** Özel adlar için düzeltme sözlüğü tutulur ("Claude" yerine "cloud" yazılması gibi); kesimden sonra altyazı ve bölüm zamanları kesilmiş videoya göre yeniden üretilir.
- **Kesim:** Boşlukları ve tekrarları ajan keser, sonra elle bir son geçiş yapılır. Kesim bittikten sonra kurgu ajanları ona dokunmaz.
- **Pano haritası** (`02`): Her pasaj için tek soru: "Bunu sadece dinleyen izleyici anlar mı?" Anlıyorsa ekrana ek metin konmaz; anlamıyorsa ekranda ne olacağı yazılır (logo, kaynak kartı, rakam ya da arayüz). Alıntı birebir verilir; doğrulanamayan kaynak gösterilmez. Pasajlar dakikalık değil, çok daha sık bölünür.
- **Tempo** (`04`): 10 saniyede ortalama 10–10,5 hareket hedeflenir; 8 hareket yavaş bulunmuş. Kelimeyle verilen kural ("bir hareket bitmeden yenisi başlamasın") ters tepmiş, sayıyla verilen hedef tutmuş.
- **Görsel ve kod ayrımı** (`07`): Görseli model çizer; yazıyı, rakamı ve logoyu kod basar. Örnek oran: 200 özel görselin 150–160'ı görsel, kalanı kısa klip; klipler parçalanıp videoya serpiştirilir. Önce 480p taslak, beğenilirse 1080p. Etiketli bir kütüphane tutulur; her yeni videoya "rafta ne var?" diye bakarak başlanır.
- **Kısa form** (`08`): Hook önemli; en çok izlenen Reels, uzun videonun ilk 25 saniyesiymiş. Bir ajan kesit adaylarını çıkarır, başka bir ajan "tek başına anlaşılıyor mu, cümle yarım mı" diye denetler. Takvimde aynı güne aynı videodan birden çok kesit konmaz; tutan kesit genişletilir. Yatay görüntü dikeye sıkıştırılmaz, sahne dikey olarak baştan kurulur ve telefonda kontrol edilir.
- **Marka kilidi** (`05`): Her işe aynı iki görsel verilir (kimlik görseli ve oran sayfası). Göz rengi hex koduyla verilir; bu satır yokken görsellerin yarısına yakını farklı göz rengiyle çıkmış. Yasak listesi: neon, mor gradyan, parlama, emoji. Zemin rengi ölçülerek seçilir (kraft zemin ekran ışığını yaklaşık yarıya indirmiş). Kapak kodla kurulur, böylece Türkçe "İ" doğru çıkar; en fazla 4 kelime ve tek jest. Logo hiçbir zaman modele çizdirilmez.

### Kalite kontrolleri (`04-kapilar`, `09-pahali-dersler`)

- **Ana kural:** Aynı hata iki kez yapılırsa nota değil koda yazılır. Kod geçmezse video çıkmaz.
- **Kapı yazma adımları:** (1) hatayı ölçülebilir hale getir; (2) kontrolü kod olarak yaz; (3) kapıyı istasyonun çıkışına koy, iş gerekçesiyle geri dönsün; (4) kapının hangi hatadan doğduğunu bir satırla not et.
- **Örnek kapılar:** ses-görüntü senkronu (verilen "1 kare" eşiği dosyada da "örnek, videoda yok" diye geçiyor); teslim formu var mı ve dolu mu; tempo ölçümü; yasak liste denetimi; kapak yazısı kodla mı dizildi; karakterin yüz kırpımı kimlik görseliyle karşılaştırılıyor mu (dosyada öneri olarak geçiyor).
- **Beğenmeme defteri:** Kullanıcının sözü birebir ve tarihiyle yazılır. Aynı düzeltme ikinci kez gelirse kapıya çevrilir.
- **Arıza kataloğu** (`09`): kayma, limit aşımı, sahte "bitti", tek bağlantı hatasıyla bütün ajanların düşmesi, göz rengi, beyaz ekran, yavaş tempo, çelişkili prompt.

## Kurulum / kullanım

README'ye göre `skill/ajanla-video-kurgu` klasörü `~/.claude/skills/` altına ya da Codex'in skill dizinine kopyalanır. Bu kayıtta kopyalama ve kurulum uygulanmadı. [RESMÎ — README]

```bash
# README'nin tarif ettiği kopyalama (Claude Code için; denenmedi)
git clone https://github.com/avenoxai/avenox-video-kurgu-notlari.git
cp -r avenox-video-kurgu-notlari/skill/ajanla-video-kurgu ~/.claude/skills/
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kodlama ajanlarıyla çok adımlı video üretim hattı kurarken rol dağılımı, dosya sözleşmesi, kalite kapısı ve marka tutarlılığı için hazır bir düşünce çerçevesi; şablonlar (brief, teslim formu, prompt sözleşmesi, beğenmeme defteri) doğrudan uyarlanabilir.
- **İşe yaramaz / sınırlar:**
  - **Çalıştırılabilir hiçbir şey yok.** Hiçbir kapının kodu paylaşılmamış, hepsi tarif düzeyinde.
  - **Sayılar kişisel deneyime dayanıyor.** Hız, görsel sayısı ve tempo hedefi bağımsız olarak ölçülmemiş.
  - **Somut parametresi olmayan konular:** altyazı stili, en-boy değerleri, ducking dB, geçiş türleri, zoom tarifleri.
  - **Üretim tarafı** sponsorlu ve ücretli modellere dayanıyor.
  - **Motion HyperFrames'e bağlı;** ffmpeg ya da kendi çizicisi olan bir hatta yalnız fikir olarak taşınabilir.
  - **Bakım yok.** Tek commit var, issue geçmişi yok. Yazar araç adlarının eskiyeceğini kendisi söylüyor.
  - **Ajana yönelik içerik:** `SKILL.md` doğası gereği ajana talimat veriyor ("kullanıcıdan öğren", "dosyaya yaz"). Gizli ya da kötü niyetli bir talimat bulunmadı; prompt enjeksiyonu bulgusu yok.

## Alternatifler

- `sirioberati/YouTube-AI-Video-Editing-System` — pano haritası ve kapı fikirlerinin atfedildiği kaynak depo (bu kayıtta ayrıca incelenmedi).
- HyperFrames, Remotion gibi kodla video araçları ve video skill'leri: [Video üretimi](../Video-Uretimi/) (ör. [remotion-skills](../Video-Uretimi/remotion-skills.md)).
- Sessizlik kesimi için: [sessizkes](sessizkes.md) (macOS uygulaması, MIT).

## Projelerle ilgisi

Konseptten video üreten (planla, görsel üret, kodla çiz, render et) ya da uzun yayından klip çıkaran bir hat için uyarlanabilecek fikirler [TAHMİN — inceleme değerlendirmesi]:

1. **Dinleyen anlar mı?** Plan isteminde her sahne için bu soru sorulur; ekrandaki ek metin yalnız gerekiyorsa konur.
2. **Görsel ve kod ayrımı:** Rakam, yazı ve logo görsel modele çizdirilmez, bunları kod basar; görsel istemine "metin yok" kuralı eklenir.
3. **Sayısal tempo hedefi:** Tempo, 10 saniyedeki ortalama hareket sayısı olarak ölçülür; kelimeyle verilen kural yerine bu sayı denetlenir.
4. **Yasak stil listesi:** Neon, mor gradyan, parlama ve emoji gibi stiller hem isteme yazılır hem de koddaki renk ve efekt denetimine eklenir.
5. **Ses seviyesi kapısı:** Son karışım -14 LUFS'a getirilir, tepe -1 dBTP ile sınırlanır (kaynak tepeyi -1 dBFS olarak veriyor; true-peak ölçümü daha güvenli), sonra ölçülerek doğrulanır.
6. **Ses-görüntü senkron kapısı:** Birleştirmeden önce akış süreleri karşılaştırılır.
7. **Kesimden sonra altyazı zamanı:** Zamanlar kesilmiş videoya göre yeniden hesaplanır.
8. **Kesit uygunluğu:** Ayrı bir denetim "tek başına anlaşılıyor mu, cümle yarım mı" sorusunu sorar.
9. **Takvim çeşitliliği:** Aynı güne aynı kaynaktan birden çok klip konmaz.
10. **Beğenmeme defteri:** Her düzeltme tarihiyle yazılır; aynı düzeltme ikinci kez gelirse kapıya dönüşür.
11. **Taslak, sonra tam çözünürlük:** Önce 480p taslak; pahalı üretim onaydan sonra.

## Keşif kaynağı

GitHub hesabı ([github.com/avenoxai](https://github.com/avenoxai)) ve depo bağlantıları; kamuya açık içerik üreticisi hesabı. 2.12.2026'da GitHub üzerinden salt okunur incelendi (GitHub REST API ve raw dosyalar); klonlanmadı, çalıştırılmadı, skill kurulmadı. 22 dosyanın hepsi okundu; 53 KB'lık `notlar/transkript.md`'nin yalnız ilk bölümü okunup geri kalanında araç ve teknik adları arandı. `SKILL.md` ile `references/02`, `04`, `05`, `06`, `07` ve `08` ikinci kez okunarak doğrulandı. Aynı hesabın diğer depoları için bkz. [AvenoxBeyin → Aynı hesabın diğer depoları](../Ajan-Araclari/avenoxbeyin.md#aynı-hesabın-diğer-depoları).

## Kaynaklar

- [avenox-video-kurgu-notlari GitHub deposu](https://github.com/avenoxai/avenox-video-kurgu-notlari) [RESMÎ]
- [SKILL.md](https://github.com/avenoxai/avenox-video-kurgu-notlari/blob/main/skill/ajanla-video-kurgu/SKILL.md) ve [references/](https://github.com/avenoxai/avenox-video-kurgu-notlari/tree/main/skill/ajanla-video-kurgu/references) [RESMÎ]
- [LICENSE](https://github.com/avenoxai/avenox-video-kurgu-notlari/blob/main/LICENSE) — MIT [RESMÎ]
- [HyperFrames (heygen-com/hyperframes)](https://github.com/heygen-com/hyperframes) — skill'in motion için dayandığı araç; bu kayıtta incelenmedi [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
