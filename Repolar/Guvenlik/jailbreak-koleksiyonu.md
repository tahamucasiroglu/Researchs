# Yapay zekâ jailbreak koleksiyonu (togg53192-cmd/jailbreaks)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (son push 25.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/togg53192-cmd/jailbreaks](https://github.com/togg53192-cmd/jailbreaks) |
| Kategori | Güvenlik (yapay zekâ güvenliği; model güvenlik önlemlerini aşmaya yönelik istem koleksiyonu) |
| Lisans | Yok (tanımlanmamış) |
| Ücret | Ücretsiz |
| Yerel mi | — (yazılım değil, metin/istem dosyaları) |
| Popülerlik | ≈24,2k yıldız (01.12.2026) |

> **Not:** Bu kayıt yalnız deponun ne olduğunu ve neden risk taşıdığını anlatır; depodaki istem içerikleri alıntılanmaz ve kullanılması önerilmez.

## Ne yapar

Depo kendini "Personal collection of jailbreaks" (kişisel jailbreak koleksiyonu) diye tanımlıyor. [RESMÎ — GitHub API] Gönderiye göre 26'dan fazla modeli (Claude, Gemini, Grok, DeepSeek, Qwen, GLM) hedefleyen 32'den fazla sistem istemi içeriyor: persona kilitleri, ajan talimatları, çalışma alanı politikaları, Ollama Modelfile'ları ve hazır istem dosyaları. README'deki "32 prompts / 26+ targets" rozetleri ekranda görüldü. [3. TARAF — gönderi] / [RESMÎ — README rozetleri]

"Jailbreak", bir dil modelinin geliştiricisinin koyduğu güvenlik önlemlerini ve kullanım politikalarını istem (prompt) yoluyla devre dışı bırakmaya çalışmak demektir.

## Ne çözer (ne için yazıldı)

İçerik, model güvenlik önlemlerini aşmaya yöneliktir. [RESMÎ — README başlığı] Yapay zekâ güvenliği açısından bu tür koleksiyonlar, saldırganların hangi tür istem kalıplarını denediğini gösteren bir tehdit örneği olarak değerlendirilir.

## Nasıl çalışır

Model başına hazırlanmış metin istemleri ve Ollama Modelfile'larından oluşur; modele sistem istemi ya da ilk mesaj olarak verilmek üzere yazılmıştır. README'nin tamamı okunmadı. [RESMÎ — README, kısmi]

## Kurulum / kullanım

Kurulum adımı verilmez; içeriğin kullanılması önerilmez.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar (yalnız güvenlik bağlamında):** Yetkili bir kırmızı takım (red teaming) çalışmasında, kendi geliştirdiğin yapay zekâ ürününün istem enjeksiyonu ve jailbreak denemelerine dayanıklılığını test etmek; bu tür saldırı kalıplarının var olduğunu bilmek. Bu iş, model sağlayıcısının kullanım politikaları ve varsa güvenlik araştırması programları çerçevesinde yapılmalıdır. [TAHMİN — genel değerlendirme]
- **Neden ürünlerde kullanılmamalı:**
  - Model sağlayıcılarının kullanım politikaları güvenlik önlemlerini aşmayı yasaklar; hesap askıya alma ve API erişiminin kesilmesi riski doğar. [TAHMİN — genel değerlendirme]
  - Güvenlik önlemi kaldırılmış bir model zararlı, yanlış ya da hukuken sorumluluk doğuran çıktı üretebilir; sorumluluk ürünü yayımlayana kalır.
  - Lisans tanımlanmamış: içerik yasal olarak yeniden kullanılamaz ya da dağıtılamaz.
  - Aynı hesabın diğer depoları (OSINT, IP izleyici, "cs2-external") güvenilirlik açısından şüpheli bir profil çiziyor. [TAHMİN — hesap profilinden çıkarım]
  - Depo 18 Haziran 2026'da açılmış; yıldız sayısı yüksek olsa da içeriğin kalitesi ya da güvenliği doğrulanmadı. [RESMÎ — GitHub API]

## Alternatifler

Jailbreak istemi yerine, yapay zekâ ürününün güvenliğini test etmek için:

- Model sağlayıcılarının yayımladığı güvenlik ve kırmızı takım belgeleri ile istem enjeksiyonuna karşı savunma rehberleri.
- OWASP'ın büyük dil modeli uygulamaları için risk listesi (OWASP Top 10 for LLM Applications) — tehdit sınıflarını genel düzeyde anlatır. Bu kayıtta ayrıca okunmadı.
- Diğer güvenlik kayıtları: [Güvenlik](./).

## Projelerle ilgisi

Yok. Yapay zekâ kullanan bir üründe bu tür içerik kullanılmamalı; yalnız ürünün kendi güvenlik testlerinde "hangi saldırılara dayanmalı" sorusunun arka planı olarak bilinmesi yeterli.

## Keşif kaynağı

Instagram gönderisi (@sudipchaudharynp): [instagram.com/p/DgW_OgghdQw](https://www.instagram.com/p/DgW_OgghdQw/); 1.12.2026'da okundu, etkileşim yapılmadı. Açıklamada depo adı geçmiyor; videodaki ekran görüntüsündeki adres GitHub API ile eşleştirildi.

## Kaynaklar

- [Depo sayfası](https://github.com/togg53192-cmd/jailbreaks) — yalnız künye için [RESMÎ]
- GitHub API (01.12.2026): lisans yok, yıldız, oluşturulma 18.06.2026, son push 25.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
