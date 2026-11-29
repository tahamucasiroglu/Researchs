# Bulut Altyapı

Kendi donanımı yetmediğinde kiralanan bulut kaynakları: saatlik GPU, serverless işçi, kalıcı disk; ayrıca bulut hizmetinin yerine kendi sunucunda çalıştırılan altyapı yazılımları (S3 uyumlu nesne deposu) ve yerel konteyner çalışma ortamları. Fiyatlar sık değişir; kalıcı disk, veri çıkışı ve boşta bekleyen kaynak ücretleri toplam maliyeti saatlik fiyattan çok daha fazla etkileyebilir. Bir hizmeti başkalarına satılan bir ürünün parçası yapmadan önce sağlayıcının yeniden satış şartları okunmalı.

## İçindekiler

| Kayıt | Ne yapar | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [RunPod](runpod.md) | Saatlik GPU pod'ları, serverless işçiler, kalıcı ağ diski; Python SDK ve CLI. | Ticari hizmet; SDK MIT | 4090 0,34–0,89 $/sa | 25.11.2026 |
| [Garage](garage.md) | Kendi sunucularında çalışan, S3 uyumlu, veriyi farklı fiziksel konumlardaki düğümlere çoğaltan hafif dağıtık nesne deposu (Rust, AGPL-3.0). | AGPL-3.0 | Ücretsiz | 27.11.2026 |
| [Kiri](kiri.md) | Rust ile yazılmış, Docker Engine API'sini konuşarak docker CLI, Compose ve buildx ile aynen çalışan hafif bir Docker Desktop alternatifidir. | Apache-2.0 (ad ve logo hariç) | Ücretsiz | 29.11.2026 |

## İlgili konular

- [Yerel Model Çalıştırma](../Yerel-Model-Calistirma/) — aynı işi kendi kartında yapmak.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../README.md)
