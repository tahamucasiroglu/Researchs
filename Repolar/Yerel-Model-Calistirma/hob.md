# Hob (FrigadeHQ/hob)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif ama çok yeni (ilk sürüm 0.2.0, 26.10.2026; son sürüm 0.2.6, 30.10.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/FrigadeHQ/hob](https://github.com/FrigadeHQ/hob) |
| Kategori | Yerel model çalıştırma (hazır masaüstü asistan uygulaması; modeli kendisi seçip indirir) |
| Lisans | MIT (uygulama). İndirdiği modeller (Gemma 4, gpt-oss 120B, Qwen3-VL) kendi lisanslarında; bu kayıtta doğrulanmadı |
| Ücret | Ücretsiz; hesap ve abonelik yok |
| Yerel mi | Yerel · macOS (Apple Silicon, DMG), Windows x64 (EXE), Linux x86_64 (AppImage); en küçük model 8 GB bellekli Mac için, büyükleri 16 / 24 GB+ ister |
| Popülerlik | ≈607 yıldız, 51 çatal (29.11.2026) |

## Ne yapar

Claude ve ChatGPT masaüstü uygulamalarının yaptığını (dosya üzerinde çalışma, kod çalıştırma, web araması, değişiklikten önce onay isteme) açık ağırlıklı modellerle tamamen kendi bilgisayarında yapan masaüstü uygulaması. Örnek (README ekran görüntüsü): bir projedeki satış tablosunu okuyup bölgelere göre gelir grafiği çizer ve öne çıkanları özetler. Öteki yetenekler: PDF okuma (taranmış dahil) ve form doldurma (yalnız Mac), fotoğraf / ekran görüntüsü okuma, sohbet içinde etkileşimli grafik, yerelde konuşmadan yazıya, 32 arayüz dili. [RESMÎ — README, docs/README.md]

## Ne çözer (ne için yazıldı)

Yerel model araçlarının çoğu "araçsız ham sohbet penceresi" sunuyor ve hangi modelin hangi donanıma uyduğunu kullanıcının bilmesini istiyor. Hob donanımı denetleyip iyi çalışacak en iyi modeli kendisi indirir; hesap ya da model bilgisi gerekmez. [RESMÎ — docs/README.md]

## Nasıl çalışır

[RESMÎ — docs/README.md]

- Model [llama.cpp](https://github.com/ggml-org/llama.cpp) ile çalışır (Mac'te Metal, ötekilerde CUDA ya da Vulkan); daha hızlıysa ekran kartı belleği ile sistem belleği arasında bölünür.
- Model listesi seçilmiş: çoğu bilgisayar için Google Gemma 4 (8 GB Mac'te E4B Compact, 16 GB'ta E4B, 24 GB'tan itibaren 26B), iş istasyonları için OpenAI gpt-oss 120B. Görsel okuma için ana modelden sonra küçük bir Qwen3-VL indirilir. Model sonradan değiştirilebilir.
- Kod (Python; pandas, numpy, openpyxl, python-docx, pypdf, Pillow ve gerekirse PyPI paketleri) sohbetin klasörüyle sınırlı bir sandbox'ta çalışır; klasörde değişiklikten önce onay, her görev için geri alma var.
- Web araması bilgisayarda çalışan bir meta arama motoru üzerinden yapılır.
- Eklentiler: `hob-plugin.json` içeren klasör; Agent Skills biçiminde beceri, Python aracı ve MCP bağlayıcısı (`.mcpb` dahil) ekler. Web, kod ve PDF özellikleri de eklenti olarak yazılmış.
- Gizlilik: sohbetler ve dosyalar makinede kalır, telemetri yok. Ağa yalnız model indirmek / yeni model denetlemek için ve "Web access" açıkken (arama, kodun veri çekmesi, PyPI) çıkar; eklenen bağlayıcılar da ağa çıkar.

## Kurulum / kullanım

Hazır kurulum dosyası [sürümler sayfasından](https://github.com/FrigadeHQ/hob/releases/latest) indirilir. Kaynaktan (Node.js 24 ve pnpm 10 gerekir):

```sh
pnpm install
pnpm dev              # run Hob
pnpm -C app dist      # installer for this computer
```

Modeller birkaç gigabayttır; Windows ve Linux'ta ilk ekranda başka sürücü seçilebilir. Kaldırma: Settings → Files & storage → Remove Hob. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Komut satırına girmeden, verisini dışarı göndermeden belge / tablo / PDF üzerinde çalışan bir asistan isteyen; MCP ve beceri eklentili yerel ajan uygulamasının nasıl kurulduğunu incelemek isteyen.
- **İşe yaramaz / sınırlar:** Proje 14.10.2026'da açılmış, 0.2.x sürümünde ve son commit 30.10.2026 — bir aylık sessizlik var, bakım sürekliliği belirsiz. README kıyas ölçümü, hız rakamı ya da Windows / Linux için ayrı bellek eşiği vermiyor (eşikler Mac örneğiyle yazılmış); "Claude ve ChatGPT ile aynı kalite" hedef olarak yazılmış, ölçülmemiş. Küçük yerel model (Gemma 4 E4B) çok adımlı işlerde bulut modellerinin gerisinde kalır [TAHMİN]. "Tamamen çevrimdışı" yalnız Web access kapalıyken ve model indirildikten sonra geçerli. PDF form doldurma yalnız Mac'te. OpenAI uyumlu uç nokta açtığına dair bilgi README'de yok; başka uygulamaya sağlayıcı olarak bağlanmaz.

## Alternatifler

- [openset-llm](openset-llm.md) — uygulama değil motor: 27B modeli 8 GB'lık CPU'da OpenAI uyumlu sunar (MIT).
- [FreeToken](freetoken.md) — güçlü NVIDIA kartta büyük modelleri sunan yerel sunucu (Apache-2.0).
- Off Grid AI Desktop, LM Studio, Jan, Ollama — benzer yerel sohbet uygulamaları (lisansları bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Yerel modelle çalışan "dosya üzerinde iş yapan asistan" arayüzü için başvuru örneği: donanıma göre model seçme, onay + geri alma, sandbox'ta kod ve eklenti (beceri / MCP) düzeni.

## Keşif kaynağı

Instagram gönderisi (@gittrend.io), 28.11.2026; depo arama ile bulundu. 29.11.2026'da okundu. Gönderideki "ücretsiz, açık kaynak, yerel / çevrimdışı Claude ve ChatGPT alternatifi" iddiası README ile uyuşuyor; "alternatif" sözü depo sahibinin kendi tanımı, kalite kıyası yok.

## Kaynaklar

- [Hob GitHub README](https://raw.githubusercontent.com/FrigadeHQ/hob/main/README.md) [RESMÎ]
- [docs/README.md](https://raw.githubusercontent.com/FrigadeHQ/hob/main/docs/README.md) — modeller, gizlilik, eklentiler, derleme [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/FrigadeHQ/hob/main/LICENSE) — MIT, © 2026 Frigade [RESMÎ]
- [Sürüm akışı](https://github.com/FrigadeHQ/hob/releases.atom) — 0.2.0 (26.10.2026) … 0.2.6 (30.10.2026); son commit 30.10.2026 [RESMÎ]
- [hob.chat](https://hob.chat) — ürün sitesi (bu kayıt için okunmadı) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
