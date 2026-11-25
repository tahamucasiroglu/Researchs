# Edge0 (Edge0-AI/Edge0)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif (ilk açık sürüm 08.09.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/Edge0-AI/Edge0](https://github.com/Edge0-AI/Edge0) |
| Kategori | Yerel model çalıştırma (MoE dil modeli, uzmanları SSD'den akıtma) |
| Lisans | Çerçeve kodu Apache-2.0 (GitHub kenar çubuğu "MIT" gösteriyor, kök LICENSE Apache-2.0 [ÇELİŞKİLİ]); `edge0-strata` alt motoru MIT. **Modeller ayrı: Edge0 Community Model License 1.0 + Qwen Community License** — ticari dağıtım ve ücretli hizmet yazılı izin ister |
| Ücret | Ücretsiz (kişisel / araştırma) |
| Yerel mi | Yerel · 145B/120B için NVIDIA + CUDA 13 ya da Apple Silicon (Metal); 35B için macOS, iOS, Android, Windows |
| Popülerlik | ≈12,3k yıldız (25.11.2026) |

## Ne yapar

Büyük seyrek (MoE) dil modellerini sıradan donanımda çalıştıran açık çıkarım çerçevesi. Üç yol: komut satırı, OpenAI / Anthropic uyumlu yerel sunucu (`edge0-infer serve`, 127.0.0.1:8000) ve "Edge0 Chat" masaüstü uygulaması (Windows, macOS). [RESMÎ — README]

## Ne çözer (ne için yazıldı)

MoE modelinin bütün uzman ağırlıkları RAM'e ya da VRAM'e sığmıyor. Edge0 önbellekte olmayan uzmanları gerektikçe SSD'den okur (`--mmap-experts`), hangi uzmanın gerekeceğini eğitilmiş bir yönlendirme tahminiyle önceden bilir. Teknik rapor: "The Other Half of the Memory Wall: Serving 35B MoEs from SSD with Trained Routing Prediction" (arXiv 2609.18063). [RESMÎ — README]

## Nasıl çalışır

- Latent MoE: her token 512 uzmandan 10'una ve 1 ortak uzmana gider; dikkat tam genişlikte.
- `edge0-strata` motoru 145B ve 120B modelleri (Q3_K, NVFP4) çalıştırır. Ölçüm: 145B Q3_K, RTX 5090 D 24 GB'ta 121,2 tok/sn çözme.
- `edge0-infer` (04.11.2026) GGML tabanlı birleşik motor, eski Python çerçevesinin yerini aldı (eski kod `pre-edge0-infer` etiketinde). İlk sürüm edge0-35b'yi destekliyor. [RESMÎ — README]

## Model lisansı (README'den)

Serbest: kişisel kullanım, araştırma, eğitim, değiştirme, ticari olmayan paylaşım, şirket içi kullanım, **çıktıların ticari kullanımı**. Ayrı yazılı Edge0 izni gerekenler: modeli satmak ya da ücretli dağıtmak; ücret, abonelik, reklam veya sponsorlukla finanse edilen çıkarım/ince ayar hizmeti; bağımsız ticari kodlama veya ofis asistanı. Qwen lisansının atıf ve ticari izin şartları ayrıca geçerli. [RESMÎ — README]

## Kurulum / kullanım

README'deki kurulumla `edge0-infer` kurulur; `edge0-infer serve` OpenAI uyumlu uç nokta açar (`/v1/chat/completions`). Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** RAM'i sınırlı makinede büyük MoE modeli denemek; kişisel ya da şirket içi kullanım.
- **İşe yaramaz / sınırlar:** Modelleri bir ürünle dağıtmak ya da ücretli hizmette sunmak (yazılı izin); Instagram yorumlarında 0,5 tok/sn ve "Colibri kopyası" eleştirisi var (doğrulanmadı; README'deki eski CUDA eksikliği artık giderilmiş); posttaki "2,9 GB tepe bellek" rakamı README'de bulunamadı.

## Alternatifler

- [colibri](colibri.md) — saf C, diskten uzman akıtma, Apache-2.0.
- [FreeToken](freetoken.md) — CPU–GPU birlikte yürütme, Apache-2.0.

## Projelerle ilgisi

OpenAI uyumlu uç noktası sayesinde "kullanıcının kendi kurduğu yerel sağlayıcı" olarak bağlanabilir; modelini ürünle dağıtmak lisans gereği izin ister.

## Keşif kaynağı

Instagram gönderisi (@reporadarai), 31.10.2026; 25.11.2026'da okundu.

## Kaynaklar

- [Edge0 GitHub README](https://github.com/Edge0-AI/Edge0) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/Edge0-AI/Edge0/main/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/Edge0-AI/Edge0/commits/main.atom) — son commit 23.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
