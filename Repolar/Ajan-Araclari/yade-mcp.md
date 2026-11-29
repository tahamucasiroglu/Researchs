# yade-mcp (yusong652/yade-mcp)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (küçük, araştırma amaçlı)

| Künye | |
|---|---|
| Bağlantı | [github.com/yusong652/yade-mcp](https://github.com/yusong652/yade-mcp) |
| Kategori | Ajan araçları (bilimsel simülatöre MCP köprüsü: ayrık eleman yöntemi) |
| Lisans | MIT (YADE'nin kendi lisansı ayrıdır; bu kayıtta doğrulanmadı) |
| Ücret | Ücretsiz; bağlanan yapay zekâ ajanının kullanımı kendi hesabından |
| Yerel mi | Yerel · YADE kurulu makine (YADE paketleri Debian / Ubuntu için), `uv`, Python 3.10+ ve MCP destekli bir ajan |
| Popülerlik | ≈23 yıldız, 2 fork (29.11.2026) |

## Ne yapar

Yapay zekâ ajanını YADE'ye bağlayan MCP sunucusudur. YADE, taneli malzemeleri (kum, çakıl, toz) tek tek parçacık olarak modelleyen açık kaynak ayrık eleman yöntemi (DEM) motorudur. Ajan YADE API'sini tarar, canlı YADE oturumunda Python çalıştırır, uzun simülasyonları arka plan görevi olarak başlatır ve YADE konsoluna yazdıklarını okur. Örnek istem (README'den): "Sıkı bir dizilimde üç eksenli basınç deneyi kur ve sapma gerilmesini eksenel birim şekil değiştirmeye karşı çiz." [RESMÎ — README]

## Ne çözer (ne için yazıldı)

DEM simülasyonu kurmak YADE'nin Python API'sini ve motor sırasını bilmeyi gerektirir. Bu köprü, ajanın API belgesine bakıp kodu yazmasını, çalıştırmasını, çalışırken ara sonuçlara bakmasını ve hata verince düzeltip yeniden göndermesini sağlar. Hedef kitle geoteknik / taneli malzeme araştırmacılarıdır; yazarların bir arXiv makalesi var. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- İki parça: ajanın `uvx yade-mcp` ile başlattığı MCP sunucusu ve YADE'nin kendi Python yorumlayıcısına kurulan `yade-mcp-bridge` paketi. Köprü YADE konsolundan başlatılır ve varsayılan olarak `http://localhost:9002` üzerinde dinler.
- Yedi araç: iki belge aracı köprü gerektirmez (`yade_browse_api` sınıf ağacı, `yade_query_api` BM25 anahtar sözcük araması); beş yürütme aracı köprü ister (`yade_execute_code`, `yade_execute_task`, `yade_check_task_status`, `yade_interrupt_task`, `yade_list_tasks`).
- `yade_execute_code` oturumun kendi ad alanında çalışır; durum çağrılar arasında korunur ve bir görev sürerken de yanıt verir (simülasyonu durdurmadan ara sonuç okunur).
- Görevler sıraya girer, teker teker çalışır, yineleme sınırında durdurulabilir; her görevin betiği, çıktısı ve son durumu kayıtta kalır, yeni ajan oturumu kaldığı yerden devam eder.
- Köprünün YADE'nin kendisine dahil edilmesi önerilmiş (yade-dev/trunk !1187); kabul edilirse ayrı kurulum adımı kalkar.

## Kurulum / kullanım

```bash
# Claude Code
claude mcp add yade-mcp -- uvx yade-mcp

# Codex CLI
codex mcp add yade-mcp -- uvx yade-mcp

# Gemini CLI
gemini mcp add yade-mcp uvx yade-mcp
```

YADE konsolunda köprüyü kur (bir kez), YADE'yi yeniden başlat, sonra her oturumda köprüyü başlat:

```python
import sys, subprocess
subprocess.check_call([sys.executable, "-m", "pip", "install", "--user", "yade-mcp-bridge"])
```

```python
import yade_mcp_bridge
yade_mcp_bridge.start()
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** YADE kullanan araştırmacı / öğrenci için deney kurma, parametre tarama ve hata ayıklamayı sohbetle hızlandırmak; "çalışan bilimsel programa canlı REPL köprüsü" deseni için örnek.
- **İşe yaramaz / sınırlar:**
  - Çok dar alan: YADE kurulu değilse yalnız iki belge aracı çalışır.
  - `yade_execute_code` ajana YADE sürecinin yetkisiyle keyfî Python çalıştırma imkânı verir; bu, kullanıcının dosyalarına erişim demektir. README köprü için kimlik doğrulamadan söz etmiyor. Konteyner kullanımında önerilen `host="0.0.0.0"` köprüyü ağa açar; güvenilmeyen ağda kullanılmamalıdır. [TAHMİN — README'den çıkarım]
  - README'nin "önerilen" kurulumu ajana uzaktaki bir yönergeyi indirip uygulatmaktır; ajana dış kaynaktan talimat yürütmek yerine elle kurulum adımları daha denetlenebilir. [TAHMİN — genel güvenlik değerlendirmesi]
  - Ajanın kurduğu simülasyon fiziksel olarak yanlış olabilir (zaman adımı, temas modeli, sınır koşulu); sonuçlar uzmanca doğrulanmadan yayına / tasarıma esas alınmamalı. [TAHMİN]
  - Debian 12 / Ubuntu 23.04 ve sonrasında köprü kurulumu `--break-system-packages` gerektirebilir (README).
  - Küçük ve tek bakımcılı: ≈23 yıldız, commit akışındaki tüm commit'ler tek kişiden; depo 30.03.2026'da açılmış.

## Alternatifler

- YADE'yi doğrudan Python betiğiyle kullanmak — ajan yok, tam denetim.
- Genel amaçlı kod çalıştıran ajan (kabuktan `yade` çağırmak) — canlı oturum durumu ve görev geçmişi olmaz.

## Projelerle ilgisi

Uzun süren hesaplama çalıştıran araçlara ajan bağlamak için desen: belge araması + canlı oturumda kod + sıraya alınan arka plan görevi + oturumlar arası görev geçmişi.

## Keşif kaynağı

Instagram gönderisi (@githubsignals), 27.11.2026. 29.11.2026'da okundu. Gönderideki iddia (asistanın sohbetle YADE simülasyonu kurup çalıştırması) README ile uyuşuyor.

## Kaynaklar

- [README](https://raw.githubusercontent.com/yusong652/yade-mcp/master/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/yusong652/yade-mcp/master/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/yusong652/yade-mcp/commits/master.atom) — son commit 26.11.2026 [RESMÎ]
- [Sürümler](https://github.com/yusong652/yade-mcp/releases) — v0.11.2 (22.10.2026), bridge-v0.10.1 (02.11.2026) [RESMÎ]
- [YADE](https://yade-dem.org/) [RESMÎ]
- [arXiv:2611.33926](https://arxiv.org/abs/2611.33926) — README'de atıf verilen makale; içeriği bu kayıtta okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
