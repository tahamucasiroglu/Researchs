# Opera (MaestroAI-Company/opera)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (erken aşama)

| Künye | |
|---|---|
| Bağlantı | [github.com/MaestroAI-Company/opera](https://github.com/MaestroAI-Company/opera) |
| Kategori | Yerel model çalıştırma (gizlilik öncelikli yapay zekâ asistanı) |
| Lisans | AGPL-3.0 |
| Ücret | Ücretsiz; OpenAI uyumlu bulut uç noktası seçilirse o hizmetin ücreti |
| Yerel mi | İkisi · cihaz üstü model ya da kendi Ollama sunucun; isteğe bağlı OpenAI uyumlu uç nokta · Android, Windows, macOS, Linux, Web |
| Popülerlik | 28 yıldız (01.12.2026) |

## Ne yapar

Telefonda hesap açmadan çalışan, gizlilik öncelikli bir yapay zekâ asistanıdır; kendi "hub"ı üzerinden bilgisayarla eşleşip sohbetleri cihazlar arasında senkronlar. Opera tarayıcısıyla ilgisi yoktur; ad benzerliği gönderi yorumlarında da şaka konusu olmuş. [RESMÎ — README] / [3. TARAF — gönderi]

## Ne çözer (ne için yazıldı)

Bulut hesabına bağlı olmadan, modeli cihazda ya da kendi sunucunda çalıştırarak yapay zekâ asistanı kullanmak.

## Nasıl çalışır

[RESMÎ — README]

- TypeScript, Expo SDK 58 ile çok platformlu uygulama.
- Model kaynakları: Android AICore (Gemini Nano), cihaz üstü LiteRT-LM (`.litertlm`), Ollama veya OpenAI uyumlu uç nokta.
- MCP desteği.
- Cihazlar "Sampler Hub" ile QR kodla eşleşir.

## Kurulum / kullanım

README'deki platforma özel adımlar izlenir; masaüstünde isteğe bağlı olarak Ollama sunucusu kurulur. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Telefonda hesapsız, cihaz üstü ya da evdeki Ollama sunucusuna bağlanan bir asistan denemek; sağlayıcı soyutlaması ve QR ile cihaz eşleme desenlerini incelemek.
- **İşe yaramaz / sınırlar:**
  - Çok küçük ve yeni proje: 28 yıldız (gönderideki ilgiye göre çok az), 16 Ağustos 2026'da açıldı. [RESMÎ — GitHub API]
  - Gönderi iddiaları README ile tutarlı; ancak kalite ve kararlılık doğrulanmadı.
  - Gemini Nano yolu yalnız AICore destekleyen Android cihazlarda anlamlıdır. [TAHMİN — README'den çıkarım]
  - AGPL-3.0: kod başka bir ürüne alınırsa o ürünün kaynağının da AGPL ile açılması gerekir.

## Alternatifler

- [Hob](hob.md) — donanıma göre model seçen çevrimdışı masaüstü asistan (MIT, modeller ayrı).
- Ollama'nın kendisi + herhangi bir OpenAI uyumlu istemci — farklı yaklaşım.

## Projelerle ilgisi

Doğrudan yok. Birden çok model sağlayıcısını (cihaz üstü / Ollama / OpenAI uyumlu) tek arayüzde soyutlama ve QR ile cihaz eşleme deseni fikir olarak incelenebilir; AGPL olduğu için kod kapalı bir ürüne alınamaz.

## Keşif kaynağı

Instagram gönderisi (@gittrend.io): [instagram.com/p/DgXz3MLIL0s](https://www.instagram.com/p/DgXz3MLIL0s/); 1.12.2026'da okundu, etkileşim yapılmadı. Videoda depo README'si görünüyor.

## Kaynaklar

- [Opera GitHub](https://github.com/MaestroAI-Company/opera) [RESMÎ]
- GitHub API (01.12.2026): lisans, yıldız, oluşturulma 16.08.2026, son push 01.12.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
