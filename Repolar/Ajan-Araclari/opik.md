# Opik (comet-ml/opik)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/comet-ml/opik](https://github.com/comet-ml/opik) |
| Kategori | Ajan araçları (LLM / ajan gözlemlenebilirliği, değerlendirme, izleme) |
| Lisans | Apache-2.0 (sunucu, web arayüzü ve SDK dahil tüm platform) |
| Ücret | Kendi sunucunda ücretsiz; Comet bulutunda ücretsiz katman + ücretli planlar; yargıç model çağrıları kendi hesabından |
| Yerel mi | İkisi · kendi sunucunda Docker Compose (yerel) ya da Kubernetes / Helm; ya da Comet bulutu |
| Popülerlik | ≈23,5k yıldız, ≈2k fork (29.11.2026) |

## Ne yapar

LLM uygulamalarının ve ajanların her adımını (model çağrısı, araç çağrısı, getirme adımı) iz ağacı olarak kaydeden, bunları puanlayan ve üretimde izleyen açık kaynak platformdur. Örnek: bir fonksiyonun üstüne `@track` yazarsın; fonksiyon ve içinden çağırdığı diğer izlenen fonksiyonlar her çağrıda girdi/çıktılarıyla Opik'e kaydedilir, panoda çok adımlı ajan çalıştırmasını dal dal görürsün. [RESMÎ — README]

Diğer parçalar: veri kümeleri ve deneyler, LLM-yargıç metrikleri (halüsinasyon, moderasyon, RAG için yanıt ilgisi ve bağlam kesinliği), istem (prompt) yönetimi ve Prompt Playground, çevrimiçi değerlendirme kuralları, Agent Optimizer SDK, Guardrails, PyTest ile CI/CD değerlendirmesi, kodlama ajanları için MCP sunucusu. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Ajan yanlış cevap verdiğinde "hangi adımda, hangi girdiyle bozuldu" sorusunu yanıtlamak ve düzeltmenin geri bozulmadığını ölçmek. README hedef kitleyi şöyle tanımlar: LLM tabanlı ajan geliştiren ML mühendisleri, prototipten üretime geçen ekipler ve veriyi kendi altyapısında tutmak isteyenler. Geliştiren şirket Comet'tir.

## Nasıl çalışır

- SDK'lar: Python ve TypeScript; ayrıca OpenTelemetry desteği sayesinde OTel SDK'sı olan her dil (Java, Ruby, .NET) iz gönderebilir. REST API vardır. [RESMÎ — README]
- Entegrasyon tablosunda 60'tan fazla satır bulunur (LangChain, LangGraph, LlamaIndex, CrewAI, OpenAI Agents, Pydantic AI, Vercel AI SDK, Ollama, n8n, Dify, Claude Code, Cursor…). [RESMÎ — README]
- Kendi sunucunda kurulumda `./opik.sh` altyapı servislerini (veritabanları, önbellekler), backend'i ve arayüzü Docker Compose ile ayağa kaldırır; arayüz `localhost:5173`'te açılır. Konteynerler root olmayan kullanıcıyla çalışır. [RESMÎ — README]
- README "günde 40 milyondan fazla iz" ölçeği için tasarlandığını söyler; bağımsız doğrulama bulunamadı. [TAHMİN — üretici iddiası]
- **Ollie**: Opik'e gömülü yardımcı. Belgelere göre iz ağacını okuyup kök nedeni arar; yerelde `opik connect` çalışıyorsa kaynak dosyaları okur, değişikliği diff olarak önerir (onay verilmeden dosya değişmez), ajanı yeniden çalıştırır ve başarısız izi bir test paketine (Test Suite) ekleyerek regresyon testi oluşturur. README'de Ollie geçmez; bilgi resmî belge sitesindendir. [RESMÎ — belgeler]

## Kurulum / kullanım

```bash
# Sunucu (Linux / macOS)
git clone https://github.com/comet-ml/opik.git
cd opik
./opik.sh

# Windows
powershell -ExecutionPolicy ByPass -c ".\\opik.ps1"

# SDK
pip install opik
opik configure
```

```python
from opik import track

@track
def my_function(input: str) -> str:
    return input
```

```bash
# Kodlama ajanını bağlamak (uv gerekir)
uvx opik mcp configure

# Durdurma / tüm veriyi silme (DİKKAT: --clean bütün Opik verisini siler)
./opik.sh --stop
./opik.sh --clean
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Çok adımlı ajan ya da RAG uygulamasında hata ayıklama; istem / model değişikliğini veri kümesiyle karşılaştırma; izleri kendi altyapında tutma zorunluluğu olan işler.
- **İşe yaramaz / sınırlar:**
  - Kendi sunucunda barındırma tek ikili değil, çok konteynerli bir yığındır; README Docker Compose'u "yerel geliştirme ve test" için, üretim için Kubernetes / Helm'i gösterir. Bakım, yedek ve yükseltme kullanıcıya kalır.
  - İzler istemleri ve model çıktılarının tamamını içerir; kullanıcı verisi geçiyorsa saklama süresi, erişim ve maskeleme ayrıca planlanmalıdır (kişisel veri mevzuatı). [TAHMİN — genel değerlendirme]
  - LLM-yargıç metrikleri ek model çağrısı demektir: ücret ve gecikme ekler, yargıcın kendisi de yanılabilir.
  - Ollie'nin kendi sunucunda barındırılan açık kaynak sürümde hangi model / hangi koşulla çalıştığı bu kayıtta doğrulanmadı; README'deki hızlı kurulum rozetleri Opik Cloud'u hedefler. [TAHMİN]
  - README'deki rakip karşılaştırma tablosu üreticinin kendi görüşüdür; rakiplerin lisans ve plan bilgileri bu kayıtta ayrıca doğrulanmadı.
  - README'deki "Last updated" satırı 17.07.2026; depo ise günlük commit alıyor (son sürüm 2.3.8, 27.11.2026).

## Alternatifler

- Langfuse — açık kaynak çekirdekli gözlemlenebilirlik; README'ye göre çekirdek MIT, kurumsal modüller ticari (bu kayıtta ayrıca doğrulanmadı).
- Arize Phoenix — README'ye göre kaynağı açık ama Elastic License 2.0 (bu kayıtta ayrıca doğrulanmadı).
- LangSmith, Braintrust, Weights & Biases Weave — kapalı ya da kurumsal lisanslı platformlar (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

LLM çağıran ya da ajan çalıştıran her projede "ne oldu, neden bozuldu, düzeldi mi" döngüsü için iz + değerlendirme katmanı.

## Keşif kaynağı

Instagram gönderisi (@dailydoseofds_), 23.11.2026. 29.11.2026'da okundu. Gönderideki iddialar (kendi sunucunda barındırma, tek dekoratörle izleme, 50+ çerçeve) README ile uyuşuyor; "Ollie" ve hatalardan regresyon testi paketi README'de değil, resmî belge sitesinde doğrulandı.

## Kaynaklar

- [README](https://raw.githubusercontent.com/comet-ml/opik/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/comet-ml/opik/main/LICENSE) — Apache-2.0 [RESMÎ]
- [Commit akışı](https://github.com/comet-ml/opik/commits/main.atom) — `main` dalında son commit 27.11.2026; depoya son itme 29.11.2026 [RESMÎ]
- [Sürümler](https://github.com/comet-ml/opik/releases) — 2.3.8, 27.11.2026 [RESMÎ]
- [Ollie belgesi](https://www.comet.com/docs/opik/ollie) [RESMÎ]
- [Ollie ile ajan hata ayıklama](https://www.comet.com/docs/opik/tracing/debug-agents) [RESMÎ]
- [Belge dizini (llms.txt)](https://www.comet.com/docs/opik/llms.txt) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
