# Clipy (clipy-recorder/clipy)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (çok yeni; oluşturulma 22.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/clipy-recorder/clipy](https://github.com/clipy-recorder/clipy) |
| Kategori | Masaüstü araçları (kaydı yapay zekâ ajanının okuyabileceği Markdown'a çeviren ekran kaydedici; Claude Code için /watch eklentisi) |
| Lisans | Apache-2.0 (AREC biçim tanımı CC0, doğrulayıcı MIT; konuşma modelleri ayrı lisanslı: Parakeet CC-BY-4.0, Whisper MIT) |
| Ücret | Depodaki yerel araçlar ücretsiz; barındırılan sürüm (clipy.online, Chrome eklentisi) "ücretsiz başla" (ücretli plan ayrıntısı bu kayıtta doğrulanmadı); bulut döküm/model sağlayıcıları kendi anahtarınla |
| Yerel mi | İkisi · masaüstü uygulaması (Tauri 2) macOS ve Windows; CLI Linux'ta da; döküm ve anahtar an seçimi tamamen yerelde yapılabilir · derlemek için Rust 1.88+, Node 20.19+, pnpm, Windows'ta FFmpeg 7; CLI için ffmpeg; isteğe bağlı Ollama veya LM Studio |
| Popülerlik | ≈1,8k yıldız (1.12.2026) |

## Ne yapar

Ekranı, kamerayı ve sesi kaydeder; kaydı `recording.arec` adlı düz bir Markdown dosyasına çevirir. Dosyada döküm, önemli anlar (tıklama, çizim, imleç durakları), her an için ffmpeg ile alınmış bir ekran görüntüsü ve zaman damgaları bulunur; ajan bu dosyayı okuyarak videoyu "görmüş" olur. Claude Code için `/watch` eklentisi ayrıca YouTube, Loom bağlantısı ya da yerel bir video dosyasını analiz eder. [RESMÎ — README]

Örnek (README'deki örneklerden): `/watch ./demo.mov summarize this` ya da bir YouTube bağlantısıyla "kurulum adımları neler?" diye sorarsın; Claude her iddianın arkasındaki zaman damgasıyla yanıt verir. Bir hatayı göstermek için "Record with Clipy" düğmesiyle ekranı kaydedip konuşursun; "Stop and send" deyince ajan söylediğini, tıkladığın yerleri ve önemli anların ekran görüntülerini alır. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Bir hatayı ya da akışı ajana anlatmak için istem yazmak, ekran görüntüsü yapıştırmak zahmetlidir ve ajanlar videoyu doğrudan izleyemez. Clipy kaydı ajanın okuyabileceği açık bir metin biçimine (AREC) dönüştürür; böylece ekran kaydı herhangi bir ajana ya da sohbet asistanına verilebilir. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

1. **Kaynak:** video dosyası, YouTube/Loom bağlantısı ya da ekran kaydı.
2. **Döküm:** yerelde (macOS'ta Apple speech, diğer platformlarda sherpa-onnx ile Parakeet ya da Whisper) veya YouTube/Loom altyazıları; istenirse kendi anahtarınla bulut sağlayıcılar.
3. **Önemli anlar:** yerelde kurallarla (vurgu, çizim, tıklama, imleç durağı); "bu düğme", "burada bozuluyor" gibi sözlü ipuçları için Ollama, LM Studio ya da barındırılan bir model eklenebilir.
4. **Kareler:** her an için ffmpeg ile bir ekran görüntüsü.
5. **Çıktı:** `recording.arec` — AREC v1.4, açık biçim (tanım CC0, doğrulayıcı MIT).

Veri akışı: model sağlayıcısı ve döküm anahtarı kullanılmazsa makineden hiçbir şey çıkmaz; bulut model sağlayıcısı seçilirse döküm metni ve tıklama etiketleri (video ve ekran görüntüleri değil), bulut döküm seçilirse ses o sağlayıcıya gider.

## Kurulum / kullanım

Claude Code'da `/watch` eklentisi:

```text
/plugin marketplace add clipy-recorder/clipy
/plugin install watch@clipy
/watch https://www.youtube.com/watch?v=<id> what are the setup steps?
```

Tamamen yerel kayıt (CLI):

```bash
npm i -g @clipy/cli
clipy models download english-fast     # cihaz üstü konuşma modeli, bir kez indirilir
clipy speech install                   # motor (~35 MB)
clipy record --local --mic --max 120   # recording.arec yolunu yazdırır
```

Masaüstü uygulamasını depodan derlemek (`desktop/`; Rust 1.88+, Node 20.19+, pnpm): `pnpm install --frozen-lockfile` → `pnpm tauri:build`. README en hızlı deneme yolu olarak Chrome eklentisini öneriyor.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Hata bildirimini ekran kaydıyla ajana vermek; bir eğitim videosunu ya da referans videoyu ajana zaman damgalı özetletmek; video + döküm + anahtar an + ekran görüntüsünü tek Markdown'da birleştirme yaklaşımını incelemek.
- **İşe yaramaz / sınırlar:**
  - Proje çok yeni (Kasım 2026'da açıldı); biçim ve komutlar değişebilir. [RESMÎ — GitHub API]
  - Depo hem açık kaynak yerel araçları hem barındırılan ticari ürünü (clipy.online, mobil uygulamalar, Chrome eklentisi) anlatıyor; hangi parçanın yerel, hangisinin hesaplı/bulut olduğu ayrıca ayırt edilmeli. [TAHMİN — README yapısından çıkarım]
  - Bulut model ya da döküm sağlayıcısı seçilirse döküm/ses o sağlayıcının koşullarına tabidir. [RESMÎ — README]
  - Konuşma modelleri ayrı lisanslıdır (Parakeet CC-BY-4.0 atıf ister). [RESMÎ — README]
  - YouTube/Loom içeriğinin döküm amacıyla işlenmesi ilgili platformun koşullarına takılabilir. [TAHMİN — genel değerlendirme]

## Alternatifler

- [Motion Capture](motion-capture.md) — Windows'ta FFmpeg ile sessiz MP4 kaydeden küçük ekran kaydedici; döküm ya da ajan çıktısı yok.
- Loom gibi barındırılan ekran kaydı hizmetleri — paylaşım kolay, ajan için yapılandırılmış metin çıktısı yok (ücretli planlar).
- Yerel döküm için: [Altyazı](../Altyazi/) kategorisi.

## Projelerle ilgisi

Video, döküm, anahtar an ve ekran görüntüsünü tek Markdown dosyasında birleştiren AREC yaklaşımı, uzun bir kaydı (ör. yayın tekrarı) yapay zekâya analiz için verme biçimine örnek olabilir; yerelde sherpa-onnx ile Parakeet/Whisper kullanımı da kayda değer. Geliştirmede hata bildirimini ajana ekran kaydıyla vermek için de işe yarar.

## Keşif kaynağı

- [Instagram gönderisi](https://www.instagram.com/p/DgYBCUeSikB/) (@githubprojects, kamuya açık içerik üreticisi), tek görselli; 1.12.2026'da okundu; etkileşim yapılmadı. Bağlantı osp.fyi/clipy → opensourceprojects.dev. Gönderideki iddia (ekranı ve sesi kaydedip döküm, tıklama ve ekran görüntüsü içeren AREC dosyası üretmesi) README ile tutarlı.
- [Instagram gönderisi](https://www.instagram.com/p/DgZPMPogsRP/) (@aiwithbibek, kamuya açık içerik üreticisi), 30.11.2026; 2.12.2026'da okundu; etkileşim yapılmadı. Gönderiye göre Claude Code için `/watch` eklentisi YouTube/Loom bağlantısından ya da yerel videodan zaman damgalı yanıt veriyor, altyazı/döküm yerelde alınıyor; proje yaklaşık bir haftalık; tam yerel masaüstü uygulamasını kullanıcı kendisi derliyor; hızlı başlangıç Chrome eklentisi. README ile karşılaştırma: `/watch`, zaman damgalı yanıt ve yerel altyazı/döküm README ile örtüşüyor; proje 22.11.2026'da açıldığı için "bir haftalık" ifadesi tutarlı; yerel masaüstü uygulaması (Clipy Local) gerçekten depodan derleniyor, ancak hazır indirilen bir Clipy masaüstü uygulaması da var (barındırılan ürüne bağlı); README de başlangıç için Chrome eklentisini öneriyor, fakat eklenti yerel değil barındırılan Clipy ürününün parçası.

## Kaynaklar

- [Clipy GitHub README](https://github.com/clipy-recorder/clipy) [RESMÎ]
- [LICENSE](https://github.com/clipy-recorder/clipy/blob/main/LICENSE) — Apache-2.0 [RESMÎ]
- [/watch eklentisi](https://github.com/clipy-recorder/clipy/blob/main/plugins/watch/README.md) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [AREC biçim tanımı](https://arecformat.org/spec) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [Barındırılan ve yerel AREC karşılaştırması](https://github.com/clipy-recorder/clipy/blob/main/docs/hosted-vs-local.md) — bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
