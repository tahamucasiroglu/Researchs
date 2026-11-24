# ReelMimic (edenfunf/reelmimic)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/edenfunf/reelmimic](https://github.com/edenfunf/reelmimic) |
| Kategori | Video üretimi (referans videodan üslup çıkarıp 2B animasyon üretme) |
| Lisans | Kod MIT; bazı beceri klasörleri Apache-2.0 (© HeyGen: hyperframes*, media-use, embedded-captions, music-to-video, faceless-explainer, motion-doctrine, cut-the-curve); yazı tipleri OFL 1.1 (`THIRD_PARTY_NOTICES.md`) |
| Ücret | Ücretsiz; Claude Code ya da Codex kullanım hakkından harcar |
| Yerel mi | Yerel; model ağırlığı yok, ekran kartı istemiyor · Node.js 22.18+, Python 3.10+, ffmpeg, Chrome, giriş yapılmış Claude Code / Codex CLI |
| Popülerlik | ≈2,1k yıldız (sayaç 20 Ekim 2026'da depo kısa süre gizlenince sıfırlanmış) |

## Ne yapar

Beğendiğin bir videoyu verirsin (dosya, telefon kaydı ya da YouTube bağlantısı) ve tek cümlelik bir konu yazarsın. Program referansın temposunu, çekim sürelerini, geçişlerini, kadrajını, renklerini, kamera hareketlerini ve doruk anlarını ölçer; sonra aynı üslupta, özgün karakter ve hikâyeyle yeni bir 2B animasyon üretir. Çıktı: video + referansın dökümü (çekim sayısı, BPM, geçişler) + storyboard + onay için stil kareleri + her çekimin denetim görüntüleri.

## Ne çözer (ne için yazıldı)

"Şu videonun havasında bir şey yap" isteğini ölçülebilir hale getirmek: üslubu sözle tarif etmek yerine sayılarla (tempo, çekim süresi, renk) çıkarıp yapay zekâ ajanlarına uygulatmak.

## Nasıl çalışır

Kodun çoğu Claude Code beceri dosyaları; her adımı ayrı bir ajan yapar, bir TypeScript sunucusu (`app/server/`) ve web arayüzü sıraya koyar. Bir adım ancak beklenen dosya diske yazılınca bitmiş sayılır.

1. Referans: yt-dlp ile indirilir ya da dosya verilir.
2. Ölçüm (Python: OpenCV, PySceneDetect, librosa, scipy): `analyze.py` → `report.json`, `fingerprint.py` → kamera, tempo, renk, doruk.
3. Stil özeti: ajan kare sayfasına bakıp `STYLE.md`, `peaks.json` yazar.
4. Plan + kullanıcı onayı: `plan.json`, storyboard; plan denetimi hızı ölçer.
5. Ön hazırlık (karakterler, varlıklar, stil kareleri) → bağımsız karakter denetçisi.
6. Paralel yapım (varsayılan 6 yapımcı) → her çekime ayrı denetçi (öncesi/sonrası kanıtı).
7. Son eleştirmen: 13 başlık, 1–5 puan, 4'ün altı geçmez → `out/video.mp4`.

Öğrenmeye değer fikirler: bulguları "blocker" (normal hızda görülen) ve "polish" (yalnız büyütünce görülen) diye ayırmak; her kapıda tur sınırı; fast / standard / fine kalite kipleri; "yalnız komut metninde duran kural bir dilektir" ilkesiyle kuralların betikle ölçülmesi (ör. aynı mekân ve açı videonun %40'ını geçemez). Çizim: HyperFrames (HTML + SVG + GSAP) ve Canvas tabanlı motorlar (vektör, sulu boya, boya kalemi, piksel, kâğıt kesik, beyaz tahta, anime).

## Kurulum / kullanım

```bash
git clone https://github.com/edenfunf/reelmimic.git && cd reelmimic
./install.sh        # Windows: install.bat
./start.sh          # Windows: start.bat
# tarayıcıda http://localhost:4318
cd app && npm run doctor   # kurulum denetimi
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Belirli bir video üslubunda özgün 2B animasyon; ajan tabanlı bir video hattının nasıl denetleneceğini öğrenmek (kapılar, eleştirmen, tur sınırı).
- **İşe yaramaz / sınırlar:** Yavaş: README'ye göre 30–60 sn'lik video tipik 1–3,5 saat; kendi ölçümlerinde 30 sn için fast 60–90 dk, fine 170–230 dk. Yalnız animasyon, gerçek görüntü yok. Yeni motorlar az denenmiş. Başkasının videosunu referans almak telif ve platform kuralları açısından kullanıcının sorumluluğunda.

## Alternatifler

- HyperFrames (HeyGen) becerileri — ReelMimic'in çizim yolu.
- [Remotion Agent Skills](remotion-skills.md) — referanssız, kodla video.
- [Starpop](starpop.md) — ücretli, video modelleriyle "reklam klonlama".

## Projelerle ilgisi

Konseptten video üreten araçlar için tempo ölçümü, denetim kapıları ve kalite kipi fikirlerinin kaynağı (MIT kısımlar serbest; Apache kısımlarda atıf ve değişiklik notu gerekir).

## Keşif kaynağı

GitHub üzerinden ayrı bir depo incelemesi, 24.11.2026 (yalnız okundu, çalıştırılmadı).

## Kaynaklar

- [ReelMimic GitHub README](https://github.com/edenfunf/reelmimic) [RESMÎ]
- Depodaki `THIRD_PARTY_NOTICES.md` ve `.claude/skills/video-clone/docs/COMPILER.md` [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
