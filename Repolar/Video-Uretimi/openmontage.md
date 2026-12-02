# OpenMontage (OpenMontageInc/OpenMontage)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/OpenMontageInc/OpenMontage](https://github.com/OpenMontageInc/OpenMontage) (eski adres `calesthio/OpenMontage` buraya yönleniyor) · [openmontage.video](https://www.openmontage.video/) |
| Kategori | Video üretimi (kodlama ajanını uçtan uca video yapım hattına çeviren sistem) |
| Lisans | **AGPL-3.0** (ağ üzerinden hizmet olarak sunarsan kaynak kodu paylaşma yükümlülüğü). Remotion bileşeni, modeller, stok medya ve müzik kendi lisans / koşullarında |
| Ücret | Yazılım ücretsiz; anahtarsız yol (Piper TTS, açık arşiv ve stok görüntü, Remotion / HyperFrames) ücretsiz; üretken görsel / video / ses modelleri kendi hesabından (README örnekleri 1–5 $ arası) |
| Yerel mi | Yerel (ajan senin makinende yönetir); model çağrıları buluta gider, GPU varsa yerel video modelleri (WAN, Hunyuan, LTX, CogVideo) · Python 3.10+, FFmpeg, Node.js 22.23.4+ / 24.22.1+ / 26.12.1+ |
| Popülerlik | ≈85,0k yıldız, ≈11,6k fork (02.12.2026) |

## Ne yapar

Claude Code, Cursor, Copilot, Windsurf, Codex gibi bir kodlama ajanını "video yapım stüdyosuna" çevirir: düz dille istediğin videoyu tarif edersin, ajan web araştırması, senaryo, sahne planı, varlık üretimi, kurgu ve son kompozisyonu sırayla yapar; her yaratıcı kararda onayını ister. Örnek (README'deki istemden): "Sevdiğim bu YouTube Short'a benzer bir şey yap ama kuantum bilgisayar hakkında" dersin; ajan referansın dökümünü, temposunu, sahnelerini ve anahtar karelerini çözümler, 2–3 farklı konsept, hangi araçla yapılacağı ve hedef süre için maliyet tahmini sunar, tam üretimden önce bir örnek gösterir. [RESMÎ — README]

Ücretli model olmadan "gerçek görüntülü" video da yapabilir: belgesel montaj hattı Archive.org, NASA, Wikimedia Commons ve (ücretsiz anahtarla) Pexels / Pixabay / Unsplash'ten CLIP ile aranabilir bir görüntü havuzu kurup gerçek hareketli klipleri kurgular. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Tek istemden tek klip veren yapay zekâ araçları yerine, bir yapım ekibinin süreçlerini (araştırma → öneri → senaryo → sahne planı → varlık → kurgu → kompozisyon) ajanla otomatikleştirmek; durağan görselleri canlandırıp "video" diye sunan slayt gösterisi çıktılarını kalite kapılarıyla engellemek; sağlayıcıya bağlı kalmadan maliyeti baştan görmek. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- **Ajan-öncelikli mimari:** ayrı bir orkestratör kodu yok; ajanın kendisi orkestratör. Ajan YAML hat tanımını (`pipeline_defs/`) ve aşama yönetmeni Markdown becerilerini (`skills/pipelines/`) okur, Python araçlarını çağırır, kendini gözden geçirir, durumu JSON'a kaydeder (kaldığı yerden sürdürülebilir).
- **Hatlar:** Animasyonlu açıklayıcı, Animasyon, Avatar sözcü, Sinematik, Klip fabrikası (uzun kaynaktan kısa klipler), Belgesel montaj, Hibrit, Yerelleştirme ve dublaj, Podcast'ten video, Ekran demosu, Konuşan kafa, karakter animasyonu. README "100+ araç, 60+ sağlayıcı, 700+ beceri dosyası" diyor (tek tek doğrulanmadı).
- **Sağlayıcı seçimi:** her araç seçimi 7 boyutta puanlanır (görev uyumu %30, kalite %20, kontrol %15, güvenilirlik %15, maliyet %10, gecikme %5, süreklilik %5); seçim ve alternatifler karar kaydına yazılır.
- **Render:** öneri aşamasında Remotion (React; veri odaklı açıklayıcılar için varsayılan) ya da HyperFrames (HTML + GSAP; hareketli grafik ve SVG karakter animasyonu için varsayılan) seçilip kilitlenir; FFmpeg kodlama, altyazı yakma, miks ve renk düzeltmesi yapar. Blender ile 3B sahne örnekleri de var.
- **Kalite kapıları:** render öncesi "teslim vaadi" ve slayt gösterisi riski denetimi; render sonrası ffprobe, 4 noktadan kare çıkarma (siyah kare, bozuk katman), ses seviyesi ve altyazı kontrolü. Başarısızsa video sunulmaz.
- **Bütçe:** önce tahmin, sonra rezerv ve mutabakat; `observe` / `warn` / `cap` kipleri; varsayılan işlem başına 0,50 $ üstü onay ve toplam 10 $ tavan.
- **Backlot:** üretim sürerken kendini dolduran yerel "canlı storyboard" panosu; varlık üretimi sahne sahne bir onay sayfasında durur (çekimler, istemler, varlık başına maliyet).

## Kurulum / kullanım

```bash
git clone https://github.com/calesthio/OpenMontage.git
cd OpenMontage
make setup
```

Sonra depoyu ajanda açıp isteğini yazarsın (ör. "Make a 60-second animated explainer about how neural networks learn"). Anahtarlar `.env` dosyasına, hepsi isteğe bağlı (`FAL_KEY`, `ELEVENLABS_API_KEY`, `PEXELS_API_KEY`…). GPU'lu yerel video üretimi için `make install-gpu` ve `.env`'de `VIDEO_GEN_LOCAL_ENABLED=true`. `make` yoksa README'de macOS/Linux ve Windows PowerShell için tek satırlık elle kurulum var. Anahtarsız demo: `make demo`.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Araştırmaya dayalı açıklayıcı ve belgesel tarzı video; açık arşiv görüntüsüyle model ücreti olmadan montaj; uzun podcast / videodan kısa klip seti; dublaj ve çok dilli sürüm; maliyetin baştan görülmesi gereken ekipler; ajan tabanlı bir yapım hattının nasıl kurulacağını incelemek.
- **İşe yaramaz / sınırlar:**
  - **AGPL-3.0:** kendi makinende kullanıp video üretmek serbest; ama değiştirip ağ üzerinden hizmet (SaaS) olarak sunarsan tüm kaynak kodunu AGPL ile açman gerekir. Kapalı ticari ürünün içine gömmek için uygun değil. [TAHMİN — lisans metninden genel yorum, hukuki tavsiye değildir]
  - Remotion yolunu seçen projelerde Remotion'ın kendi lisansı geçerlidir (belirli büyüklüğün üstündeki şirketlere ücretli); HyperFrames yolu Apache-2.0. [TAHMİN — Remotion lisansı bu kayıtta yeniden doğrulanmadı]
  - "Ücretsiz" olan yazılım ve anahtarsız yoldur; üretken video / görsel / müzik (Kling, Veo, Seedance, Runway, Suno, ElevenLabs…) her çağrıda ücretlidir. README'deki maliyetler (ör. 60 sn animasyon 1,33 $) örnek çalıştırmalardır; ajanın kendi token kullanımı bu rakamlara dahil görünmüyor. [TAHMİN]
  - Referans video "benzerini yap" akışı içeriği kopyalamaz, yapıyı alır; yine de bir başkasının videosunun kurgusunu, metnini ya da marka öğelerini fazla yakından taklit etmek telif ve marka riski taşır. [TAHMİN — genel hukuki değerlendirme, hukuki tavsiye değildir]
  - Kurulum ağır: Python sanal ortamı, Node bağımlılıkları, Remotion bestecisi, Piper TTS; Windows'ta `npm install` hatası için README ayrı geçici çözüm veriyor.
  - Yerel dil modeliyle (Ollama, LM Studio) çalışma "yakında"; şimdilik bulut tabanlı bir kodlama ajanı gerekiyor.
  - Gönderideki "81K+ yıldız" doğru mertebede (02.12.2026'da ≈85,0k). Depo 29.03.2026'da açıldı; bu hızda büyüme ilgiyi gösterir, olgunluğu değil. README'nin bir bölümü doğrudan yapay zekâ ajanlarına hitap ediyor ve ekip yeni bir ürün için erken kullanıcı arıyor. [TAHMİN]

## Alternatifler

- [OpenMotion](openmotion.md) — referans videoyu marka varlıklarıyla HTML olarak yeniden kuran, zaman çizelgesi editörlü stüdyo; Apache-2.0.
- [Hypit](hypit.md) — viral videoyu "iş akışı" olarak klonlayıp çok sayıda varyant üreten ajan sistemi; değiştirilmiş Apache-2.0 (çok kiracılı hizmet ve ticari yeniden dağıtım kısıtlı).
- [cinecode](cinecode.md) — model kullanmadan, kodla çizilmiş film becerisi; MIT.
- [HyperFrames](hyperframes.md) — OpenMontage'ın HTML render yolunda kullandığı motor; Apache-2.0.
- [Remotion Agent Skills](remotion-skills.md) — React tabanlı kodla video becerileri.

## Projelerle ilgisi

Araştırmadan render'a kadar adımları denetlenebilir bir hatta bağlamak isteyen içerik projelerinde örnek mimari: "YAML hat tanımı + Markdown aşama becerileri + puanlı sağlayıcı seçimi + bütçe kapısı" deseni başka ajan projelerine de taşınabilir.

## Keşif kaynağı

Instagram gönderisi (@video.repos), 17.11.2026; 02.12.2026'da okundu. Gönderideki iddialar (kodlama ajanını araştırma–senaryo–varlık–kurgu–render stüdyosuna çevirme, beğenilen Short / Reel / TikTok'tan maliyet tahminli yeni konseptler, ücretsiz stok ve açık arşiv ya da ücretli modeller) README ile örtüşüyor; AGPL lisansı gönderide geçmiyor.

## Kaynaklar

- [OpenMontage GitHub README](https://raw.githubusercontent.com/OpenMontageInc/OpenMontage/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/OpenMontageInc/OpenMontage/main/LICENSE) — GNU AGPL-3.0 [RESMÎ]
- [Commit akışı](https://github.com/OpenMontageInc/OpenMontage/commits/main.atom) — son commit 01.12.2026 [RESMÎ]
- [GitHub API depo kaydı](https://api.github.com/repos/OpenMontageInc/OpenMontage) — oluşturulma 29.03.2026, yıldız ve fork sayısı [RESMÎ]
- [Sağlayıcı rehberi](https://github.com/OpenMontageInc/OpenMontage/blob/main/docs/PROVIDERS.md) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
