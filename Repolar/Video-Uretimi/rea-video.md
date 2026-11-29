# rea-video (JuneYaooo/rea-video)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/JuneYaooo/rea-video](https://github.com/JuneYaooo/rea-video) |
| Kategori | Video üretimi (var olan videoyu çekim çekim çözümleyip yeniden yapım planı çıkarma) |
| Lisans | Apache-2.0 (LICENSE + `pyproject.toml`). İlk kullanımda inen ses ayırma modelleri ayrı: BandIt v2 ağırlıkları CC BY-SA 4.0 (README beyanı), UVR MDX-Net ağırlık lisansı bulunamadı (doğrulanmadı) |
| Ücret | Ücretsiz; isteğe bağlı görsel model (Gemini / Doubao) kendi anahtarınla |
| Yerel mi | Yerel (Python ≥3.10, ffmpeg); isteğe bağlı bulut görsel model |
| Popülerlik | ≈13,0k yıldız, ≈1,9k çatal (25.11.2026) |

## Ne yapar

Bir reels / kısa video verirsin; program onu çekimlere böler ve her çekim için "gerçek çekim mi, yapay zekâ mı, 3B mi, kodla yapılmış (kinetik yazı, arayüz, grafik) mı, ekran kaydı mı" kararını kanıtıyla verir. Yapay zekâ çekimlerinin istemini (prompt) tersine çıkarır; kesim temposunu, altyazının zamanını ve stilini, sticker / PiP katmanlarını, ses katmanlarını (konuşma, müzik, efekt) ve BPM'i döker. Sonunda bir **yeniden yapım planı** yazar: çekim listesi, istemler, hangi video modeline kaç üretimde bölüneceği. Çıktı: insan için `report.html`, ajan için katmanlı `VIDEO.md`. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

"Bu video nasıl yapılmış, ben nasıl yeniden yaparım?" sorusunu ölçülebilir bir yapıya çevirmek. README'deki doğruluk tablosu (yazarın kendi ölçümü, bağımsız doğrulanmadı): yalnız çevrimdışı araçlarla %98,3; platformdan inmiş videolarda %88,6, görsel modelle %99,6; ölçüm kümeleri küçük (9 + 7 video). [RESMÎ — README, yazar ölçümü]

## Nasıl çalışır

- Python CLI; bağımlılıklar numpy, opencv-python-headless, Pillow, PyYAML, videomd, onnxruntime; isteğe bağlı rapidocr (OCR) ve sherpa-onnx (konuşma tanıma). [RESMÎ — pyproject]
- Ses ayırma için UVR MDX-Net (~67 MB) ve BandIt v2 (~149 MB) ilk çalıştırmada iner. [RESMÎ — pyproject yorumu]
- Kodla yapılmış çekimler "Remotion projesi olarak yeniden kurulabilir" diye işaretlenir; model yetenek tabloları `rea_video/capabilities/` altında. [RESMÎ — README]
- 21.11.2026'dan beri yeniden yapım planları varsayılan olarak MiniMax H3 özelliklerine göre yazılır; başka model adı verilirse ona uyar. 19.11.2026'da sihirbazlık videolarında hilenin göründüğü kareyi bulma özelliği eklendi. [RESMÎ — README]
- Çıktı biçimi VIDEO.md ayrı bir açık biçim ([videomd](https://github.com/videomd/videomd), Apache-2.0).

## Kurulum / kullanım

Claude Code ya da Codex eklentisi olarak kurulur; adımlar README'nin kurulum bölümünde. (Bu kayıt için çalıştırılmadı.)

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Bir videonun temposunu, çekim türlerini ve ses katmanlarını sayılarla çıkarmak; "bu videonun havasında yap" isteğini ajana verilebilir plana çevirmek; bir videonun yapay zekâ ile üretilip üretilmediğine kanıt toplamak.
- **İşe yaramaz / sınırlar:** Doğruluk rakamları yazarın küçük kümelerinde ölçülmüş. Varsayılan hedef model bölge kısıtlı bir lisansla gelir ([MiniMax H3](minimax-h3.md)); plan başka modele göre istenmeli. BandIt v2 ağırlıkları CC BY-SA (paylaşım-benzer): bir ürünle birlikte dağıtılırsa aynı lisans gerekir; kullanıcı tarafında indirmek daha temiz.

## Alternatifler

- [ReelMimic](reelmimic.md) — referansın temposunu ölçüp özgün 2B animasyon üretir (MIT + Apache).
- Kardeş proje rea-toon — **PolyForm Noncommercial 1.0.0**; ticari kullanım yasak.
- Kardeş proje [capsule-cinema](https://github.com/JuneYaooo/capsule-cinema) — otomatik yeniden yapım (Apache-2.0).

## Projelerle ilgisi

Konseptten ya da referans videodan video üreten araçlar için çekim listesi, tempo, altyazı stili ve "kodla mı modelle mi" kararının yapılandırılmış biçimi (VIDEO.md); Apache-2.0 olduğu için lisans metni ve NOTICE korunarak kullanılabilir.

## Keşif kaynağı

X gönderisi (@yigitguldall), 04.11.2026; 25.11.2026'da okundu. Aynı gönderi 29.11.2026'da yeniden görüldü (kayıt yeniden doğrulanmadı).

## Kaynaklar

- [rea-video GitHub README](https://github.com/JuneYaooo/rea-video) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/JuneYaooo/rea-video/main/LICENSE), [pyproject.toml](https://raw.githubusercontent.com/JuneYaooo/rea-video/main/pyproject.toml) [RESMÎ]
- [videomd LICENSE](https://raw.githubusercontent.com/videomd/videomd/main/LICENSE), [capsule-cinema LICENSE](https://raw.githubusercontent.com/JuneYaooo/capsule-cinema/main/LICENSE), [rea-toon LICENSE](https://raw.githubusercontent.com/JuneYaooo/rea-toon/main/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/JuneYaooo/rea-video/commits.atom) — son commit 24.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
