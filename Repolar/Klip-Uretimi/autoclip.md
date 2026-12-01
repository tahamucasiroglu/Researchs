# AutoClip (zhouxiaoka/autoclip)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (README'de anlatılan sürüm v1.6)

| Künye | |
|---|---|
| Bağlantı | [github.com/zhouxiaoka/autoclip](https://github.com/zhouxiaoka/autoclip) |
| Kategori | Klip üretimi (uzun videodan / canlı yayın tekrarından kısa klip) |
| Lisans | MIT |
| Ücret | Ücretsiz; bulut modelleri kullanılırsa API kullanımı kendi hesabından |
| Yerel mi | İkisi · yerel model (Ollama / LM Studio, Whisper / SenseVoice) seçilirse tamamen çevrimdışı; GPU gereksinimi README'de belirtilmemiş |
| Popülerlik | ≈19,9k yıldız (1.12.2026) |

## Ne yapar

Uzun bir videoyu, bağlantıyı ya da canlı yayın tekrarını alıp en iyi anları bulur ve paylaşıma hazır kısa kliplere çevirir. [RESMÎ — README]

- Konuşmacı takibi, akıllı yeniden çerçeveleme, gömülü altyazı, kapak ve başlık üretimi.
- Live Replay: OBS, Twitch, YouTube, Kick ve Discord desteği; OBS WebSocket ile otomatik kayıt.
- Çıktı hedefleri: TikTok, Shorts, Reels, Douyin, Xiaohongshu, Bilibili.
- AI Style Cloner, 36 şablon, 20 dilli arayüz.

## Ne çözer (ne için yazıldı)

Uzun içerikten ve yayın tekrarlarından kısa klip çıkarmayı, isteyen için tamamen yerel (verisi bilgisayardan çıkmadan) yapmak. Gönderideki "her şey bilgisayarında çalışır" iddiası, yerel model seçildiğinde doğru. [RESMÎ — README]

## Nasıl çalışır

Teknik yığın: FastAPI, React, Tauri, FFmpeg, yt-dlp, Whisper, FunASR. Bulut modelleri kendi API anahtarıyla, çevrimdışı mod Ollama veya LM Studio ile çalışır. Ajanlar için bir MCP sunucusu (`autoclip-mcp`) ve Docker ile kendi sunucunda barındırma seçeneği var. [RESMÎ — README]

## Kurulum / kullanım

Masaüstü sürümü (en kolayı): `.dmg` / `-setup.exe` [autoclip.tv](https://autoclip.tv/) veya GitHub Releases'tan indirilir; Python ve FFmpeg içinde gelir (Windows 10/11 x64, Apple Silicon macOS). CLI/MCP için Python 3.10+ ve FFmpeg gerekir. [RESMÎ — README]

```bash
# MCP sunucusu
pip install autoclip-mcp

# Docker / web
git clone https://github.com/zhouxiaoka/autoclip.git
cd autoclip
cp env.example .env
mkdir -p data logs uploads
docker compose up -d --build   # arayüz: http://localhost:3000
```

Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Yayın tekrarından ve uzun videodan otomatik kısa klip; Kick dahil canlı yayın platformlarından otomatik kayıt; ajanın MCP üzerinden klip üretmesi; MIT lisansı sayesinde yöntem ve kodun incelenmesi.
- **İşe yaramaz / sınırlar:**
  - GPU gereksinimi README'de belirtilmemiş; yerel modellerle hız donanıma bağlıdır. [TAHMİN]
  - Masaüstü paketi yalnız Windows x64 ve Apple Silicon için; diğerleri CLI ya da Docker kullanır.
  - Bağlantıdan indirme (yt-dlp) ve canlı yayın kaydı, kaynak platformun kullanım koşullarına ve içeriğin telif durumuna tabidir. [TAHMİN]
  - Klip kalitesi bu kayıtta denenmedi.

## Alternatifler

- [OpenShorts](openshorts.md), [SupoClip](supoclip.md), [Clips Kitty](clips-kitty.md) — diğer kısa klip araçları (ayrıntı kendi kayıtlarında).
- [artbyjazi/autoclip](https://github.com/artbyjazi/autoclip) — aynı adlı, Whisper ve Ollama ile altyazılı, konuşmacı takipli 9:16 klip üreten benzer yerel klipleyici (MIT, ≈618 yıldız, son etkinlik 1.08.2026); gönderide geçmiyor, aramada çıktı. [RESMÎ — GitHub API]
- Paylaşım/zamanlama tarafı için: [Paylaşım](../Paylasim/).

## Projelerle ilgisi

Yayından ya da uzun videodan klip çıkaran bir uygulama için doğrudan kıyas noktası (canlı yayın tekrarı, OBS WebSocket ile otomatik kayıt, konuşmacı takibi, stil klonlama, şablonlar, MCP ile ajan kullanımı); kapak, başlık ve şablon fikirleri konseptten video üreten bir hatta da işe yarayabilir.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DgViO0ZMtNe/) (@githunt.sh); 1.12.2026'da okundu, etkileşim yapılmadı. Videodaki README'de "live stream replay", "Download AutoClip" ve "Repository Of The Day" rozetleri görünüyor.

## Kaynaklar

- [AutoClip GitHub README](https://github.com/zhouxiaoka/autoclip) [RESMÎ]
- [autoclip.tv](https://autoclip.tv/) — resmî site ve indirme [RESMÎ]
- [artbyjazi/autoclip](https://github.com/artbyjazi/autoclip) — benzer proje [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
