# PI-Desktop (vastsa/PI-Desktop)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (0.24.x sürüm hattı; son sürümler beta etiketli)

| Künye | |
|---|---|
| Bağlantı | [github.com/vastsa/PI-Desktop](https://github.com/vastsa/PI-Desktop) |
| Kategori | Ajan araçları (kodlama ajanları için eklentili masaüstü çalışma alanı) |
| Lisans | LGPL-3.0 |
| Ücret | Ücretsiz (model/API kullanımı kendi sağlayıcı hesabından) |
| Yerel mi | Yerel öncelikli masaüstü uygulaması · macOS (Apple Silicon / Intel), Windows x64, Linux x64 / ARM64 (glibc 2.35+); model bulutta ya da yerelde (Ollama, LM Studio) olabilir |
| Popülerlik | ≈8,3k yıldız, 838 fork (29.11.2026) |

## Ne yapar

Yapay zekâ kodlama ajanlarını bir IDE'ye ya da terminale bağlı kalmadan çalıştıran masaüstü uygulamasıdır: projeler, oturumlar, diff incelemesi, komut çıktısı ve ajanlar tek pencerede durur; oturum uygulama kapatılıp açılınca kaldığı yerden sürer. Üç çalışma biçimi vardır: **Agent** (görevi ver, çalışsın), **Plan** (önce uygulama planını göster, onaydan sonra yürüt), **Goal** (hedef ve kabul ölçütünü sabitle, yolu ajan seçsin). Örnek (kurgusal senaryo): yerel bir depoyu açıp Plan kipinde "kimlik doğrulama modülünü yeniden düzenle" dersin; ajan projeyi inceleyip plan çıkarır, onaylayınca ana oturum işi ön yüz / arka uç / test için ayrı Worker oturumlarına böler, sen de her birinin dökümünü ayrı ayrı açıp bakarsın. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Terminal ajanları tek seferlik sohbetler üretir, IDE ajanları belirli bir editöre bağlıdır. PI-Desktop "Proje → Oturum → Ajan → İş" düzeniyle uzun süren işi kalıcı kılmayı ve model sağlayıcısını iş akışını bozmadan değiştirebilmeyi hedefler. Claude Code, Codex, OpenCode ve Pi'nin yerel oturumlarını içe aktarabilir. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README, depo açıklaması]

- Yığın: Electron arayüz + Rust ile yazılmış "host core" + Pi ajan çekirdeği (`pi-ai`, `pi-agent-core`, `pi-coding-agent`). Ajan motoru Pi'den gelir; oturum, izin, eklenti ve orkestrasyon katmanı PI-Desktop'ındır.
- Eklentiler yalnız ajana araç eklemez; masaüstünün kendisini de genişletir: komut, panel, sağ taraftaki Work Panel görünümü, yüzen widget, ajan aracı, Skill, tema, MCP sunucusu, arka plan servisi, eklentiler arası mesaj yolu. `.piplug` paketi olarak ya da uygulama içi pazardan kurulur.
- Görev devri iki düzeyde: **Subagent** (kendi bağlamında çalışıp sonucu üst ajana bildirir) ve **Session Orchestrator** (tam, ayrı ayrı incelenebilir Worker oturumları).
- Yetkili işlemler (dosya yazma, komut çalıştırma, araç çağırma) izin katmanından geçer: İzin ver / Sor / Reddet; özerklik oturum başına ayarlanır.
- Modeller: OpenAI, Anthropic, OpenAI uyumlu API'ler, özel ağ geçitleri, Ollama, LM Studio. Oturum ortasında model değiştirilebilir.
- Veri: projeler, oturumlar, ayarlar ve günlükler yerelde; API anahtarları işletim sisteminin anahtar zincirinde; telemetri yok; zorunlu hesap ya da aktarma sunucusu yok. Uzak model kullanılırsa istek bağlamı doğrudan o sağlayıcıya gider.
- **LAN WebUI** (varsayılan kapalı): aynı ağdaki telefon ya da başka bilgisayarın tarayıcısından QR ya da 6 haneli kodla eşleşip oturumu sürdürme; güvenilen cihaza Bash / Write / Edit istekleri için "bir kez izin ver / reddet" yetkisi verilebilir.

## Kurulum / kullanım

Hazır paketler Releases sayfasında: macOS `.dmg` / `.zip` (README'ye göre Developer ID imzalı ve Apple noter onaylı), Windows kurulum dosyası / `.zip`, Linux `.AppImage` / `.deb` / `.rpm` / `.asar`. Adımlar: indir → sağlayıcı (model) bağla → yerel depoyu aç → Agent / Plan / Goal ile çalış.

```bash
# Kaynaktan çalıştırma (Node.js >=22.19, pnpm >=10, kararlı Rust araç zinciri)
git clone https://github.com/vastsa/PI-Desktop.git
cd PI-Desktop

pnpm install

cargo build -p host-core
pnpm build:js

pnpm dev
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Birden çok projede uzun süren ajan işlerini tek yerden izlemek; modeli sık değiştirenler; kendi panelini / aracını eklenti olarak yazmak isteyenler; Pi için yazılmış eklentileri masaüstünde kullanmak.
- **İşe yaramaz / sınırlar:**
  - Hızlı değişen proje: 14–27.11.2026 arasında on sürüm çıkmış, son altısı `0.24.0-beta` etiketli; 294 açık issue (29.11.2026). Arayüz ve eklenti API'si değişebilir. [TAHMİN — sürüm sıklığından çıkarım]
  - LAN WebUI trafiği yerel ağda **şifresiz HTTP** ile gider (README); ortak ya da güvenilmeyen ağlarda açık bırakmamak gerekir.
  - Ajan dosya düzenler ve komut çalıştırır; izin katmanı "Sor"dan "İzin ver"e çekilirse hata riski kullanıcıdadır. Pazardan kurulan eklentiler arka plan servisi ve MCP sunucusu çalıştırabilir; eklentilerin nasıl denetlendiği README'de anlatılmıyor.
  - LGPL-3.0: kullanmak ve eklenti yazmak serbest; uygulamanın kendisini değiştirip dağıtırsan değişikliklerin kaynağını aynı lisansla açman gerekir.
  - Depo GitHub'da 2023'te açılmış görünüyor, ama Pi tabanlı masaüstü uygulaması çok daha yeni; depo adının ya da içeriğinin sonradan değiştiği anlaşılıyor, eski hâli bu kayıtta incelenmedi. [TAHMİN]
  - "27 milyar token ile geliştirildi" ifadesi README'nin kendi beyanıdır; kodun büyük bölümü modellerle yazılmıştır, bağımsız kalite denetimi bulunamadı.
  - Son 20 commit'in 16'sı tek hesaptan; çekirdek fiilen tek bakımcıya dayanıyor.

## Alternatifler

- [PiBot](pibot.md) — aynı Pi çekirdeği üstünde, kodlamadan çok genel masaüstü işi ve çok ajanlı grup sohbeti; Apache-2.0.
- Pi (terminal kodlama ajanı) — PI-Desktop'ın üstüne kurulduğu çekirdek; arayüzsüz kullanım (lisans bu kayıtta doğrulanmadı).
- Claude Code, Codex, OpenCode — terminal ajanları; PI-Desktop bunların oturumlarını içe aktarabiliyor (lisanslar bu kayıtta doğrulanmadı).
- Aynı adı taşıyan başka depolar da var (ör. `tanRdev/pi-desktop`, `LCorleone/pi-desktop`); bunlar farklı projelerdir, bu kayıtta incelenmedi.

## Projelerle ilgisi

Ajanlı geliştirme ortamı kuran projeler için örnek mimari: ajan çekirdeğini arayüzden ayırmak, izin katmanını tek noktada toplamak ve arayüzü eklentiyle genişletilebilir kılmak. İlgili kayıtlar: [pi-agent-computer-use](pi-agent-computer-use.md) (Pi eklentisi), [coucou](coucou.md) (ajan oturumlarını izleme).

## Keşif kaynağı

Instagram gönderisi (@sudipchaudharynp), 28.11.2026; depo bağlantısı gönderide yoktu, ad üzerinden bulundu. 29.11.2026'da okundu. Gönderideki cümle ("projeleri, ajanları, modelleri, eklentileri ve iş akışlarını tek kalıcı masaüstü ortamında toplar") README'nin başlık cümlesiyle birebir örtüşüyor.

## Kaynaklar

- [PI-Desktop GitHub README](https://raw.githubusercontent.com/vastsa/PI-Desktop/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/vastsa/PI-Desktop/main/LICENSE) — LGPL-3.0 [RESMÎ]
- [Commit akışı](https://github.com/vastsa/PI-Desktop/commits/main.atom) — son commit 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/vastsa/PI-Desktop/releases) — v0.24.0-beta.6, 27.11.2026; son kararlı etiket v0.23.0, 19.11.2026 [RESMÎ]
- [Belgeler](https://pi-docs.aiuo.net/) — bu kayıtta okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
