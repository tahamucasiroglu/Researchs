# motionmaxxing (Tejashmakwana/motionmaxxing)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: erken sürüm (README: "geniş test görmedi")

| Künye | |
|---|---|
| Bağlantı | [github.com/Tejashmakwana/motionmaxxing](https://github.com/Tejashmakwana/motionmaxxing) |
| Kategori | Video üretimi (kodla hareketli grafik üreten ajan becerisi) |
| Lisans | Apache-2.0; içindeki GSAP **GreenSock Standard License** (açık kaynak değil), Three.js MIT |
| Ücret | Ücretsiz; isteğe bağlı ses için ElevenLabs anahtarı kendi hesabından |
| Yerel mi | Yerel · Node 22+, Python 3, ffmpeg, Google Chrome; isteğe bağlı ElevenLabs anahtarı ve Codex CLI |
| Popülerlik | ≈1,9k yıldız, 195 fork (1.12.2026) |

## Ne yapar

Bir yapay zekâ ajanına (Claude Code ve `SKILL.md` okuyan diğer ajanlar) verilen bir beceridir: markadan konsept çıkarır, hareketli grafik filmini düz HTML olarak GSAP ve Three.js ile yazar, Chrome ve ffmpeg ile kare kare, deterministik biçimde MP4'e render eder ve sonucu betiklerle denetler. README'deki örnekte (Cluely) aynı model ve aynı brifle üretilen iki video karşılaştırılır; beceriyle üretilen sürüm bir klavye kısayolunu fiziksel tuşlara dönüştürür. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Yapay zekânın ürettiği hareketli grafiklerin "amatör" görünmesi sorunu: ajana zamanlama kuralları ve render edilen videoyu denetleyen betikler vererek tasarımcı kalitesine yaklaştırmayı amaçlar. Zamanlama değerlerinin 53 profesyonel hareket çalışmasından ölçüldüğü söyleniyor. [RESMÎ — README; ölçümün kendisi bağımsız doğrulanmadı]

## Nasıl çalışır

[RESMÎ — README]

- Filmler düz HTML olarak yazılır; `motion.js` adlı küçük bir çalışma zamanı GSAP 3.12.5 üzerine kurulu. İsteğe bağlı 3B "kahraman" nesneler için Three.js r186 gömülü.
- `render.mjs` videoyu Chrome ve ffmpeg ile kare kare, deterministik olarak render eder.
- Ses isteğe bağlıdır: ElevenLabs ile üretilir, `mix.py` ile -14 LUFS'a normalize edilir.
- Kalite kapıları G0–G5: `look.py` ve `lint.mjs` otomatik denetler (ör. donuk kare tespiti, arayüz öğesi lint'i); G1 ve G4 gözle kontrol edilir.

## Kurulum / kullanım

README'deki Claude Code kurulumu:

```bash
git clone https://github.com/Tejashmakwana/motionmaxxing ~/.claude/skills/motionmaxxing
bash ~/.claude/skills/motionmaxxing/install.sh   # gereksinimleri denetler, sistem geneline bir şey kurmaz
```

Diğer ajanlar için klasör (kökünde `SKILL.md`) ajanın beceri klasörüne kopyalanır ve ajana kabuk erişimi verilir. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ajanın kodla yazdığı, deterministik, ucuz ve kontrol edilebilir hareketli grafik (tanıtım filmi, başlık kartı, intro/outro); model tabanlı video üretimine kıyasla tekrar üretilebilir çıktı. Zamanlama kuralları ve otomatik kalite kapıları kendi hattına örnek alınabilir.
- **İşe yaramaz / sınırlar:**
  - GSAP açık kaynak değil (GreenSock Standard License); ticari kullanım için koşullarına bakılmalı. [RESMÎ — README]
  - WebGL render hızı ≈7–11 fps. [RESMÎ — README]
  - README projeyi "erken sürüm, geniş test görmedi" diye tanımlıyor; depo 6 Ekim 2026'da açılmış ve son push da aynı gün (sonradan güncelleme yok görünüyor). [RESMÎ — GitHub API]
  - Üretilen kalite bu kayıtta denenmedi.

## Alternatifler

- [ManimGX](manimgx.md) — ajanın yazdığı Python sahnesini Rust/wgpu çekirdeğiyle render eden 2B/3B animasyon motoru (MIT; x264'lü wheel GPL-3.0+).
- [Remotion becerileri](remotion-skills.md) — React ile kodla video.
- Kodla video yaklaşımlarının genel karşılaştırması: [Yapay-Zeka/kodla-video](../../Programlama/Yapay-Zeka/kodla-video/).

## Projelerle ilgisi

Konseptten video üreten bir hatta hareketli grafik katmanı olarak: ajan HTML + GSAP + Three.js ile sahne yazar, headless Chrome kare kare görüntü alır, ffmpeg MP4'e çevirir. Kısa klip üreten uygulamalarda başlık kartı, intro ve outro üretimi için de kullanılabilir.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DgHrUg7vC6r/) (@one.good.click, yaklaşık 24.11.2026 paylaşımı); 1.12.2026'da okundu, etkileşim yapılmadı. Gönderide bağlantı yok, depo adresi videoda görünüyor. Gönderideki Cluely karşılaştırması README'de de var; iddia README ile tutarlı.

## Kaynaklar

- [motionmaxxing GitHub README](https://github.com/Tejashmakwana/motionmaxxing) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
