# It (Aaryan-Kapoor/it)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (erken dönem; oluşturulma 05.10.2026, eski adı Surface)

| Künye | |
|---|---|
| Bağlantı | [github.com/Aaryan-Kapoor/it](https://github.com/Aaryan-Kapoor/it) · [itcan.do](https://itcan.do) |
| Kategori | Ajan araçları (ajanın kullanıcının ekranlarına canlı, etkileşimli sayfa koyup dokunuşları konuşmaya geri taşıdığı yerel araç) |
| Lisans | Kaynağı açık ama **OSI anlamında açık kaynak değil**: source-available (GitHub "Other / NOASSERTION"); kullanmak ve değiştirmek serbest |
| Ücret | Ücretsiz (ajanın model kullanımı kendi hesabından) |
| Yerel mi | Yerel · bilgisayarın açık olması gerekir; macOS, Linux, Windows; ekranlar ev ağı ya da Tailscale üzerinden bağlanır |
| Popülerlik | ≈183 yıldız (1.12.2026) |

## Ne yapar

Bir yapay zekâ ajanının (Claude Code, Codex, T3 Code, Pi, OpenCode, Hermes Agent) iş için gereken sayfayı (beyaz tahta, kat planı, inceleme panosu gibi) kurup bunu dizüstü, telefon ya da TV ekranına koymasını sağlar. Sayfadaki her dokunuş ajana mesaj olarak geri gider; sohbet kapandıktan saatler sonra sayfaya dokunulunca aynı ajan kaldığı bağlamla yeniden açılır. Sayfa bir ajandan diğerine devredilebilir. [RESMÎ — README]

Örnek (README'deki örnekten): "PR inceleme panosunu TV'ye koy" dersin; pano TV'de açılır, akşam "üçünü de birleştir" düğmesine dokununca Codex geri gelir ve üç PR'ı birleştirir.

## Ne çözer (ne için yazıldı)

Ajanla etkileşim çoğunlukla metin sohbetiyle sınırlıdır. It, ajanın göreve özel küçük bir arayüz kurup kullanıcıyla bu arayüz üzerinde iki yönlü çalışmasını ve bunun sunucu kurmadan, kullanıcının kendi ekranlarında olmasını hedefler. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- It kullanıcının bilgisayarında ajanın yanında çalışır: ajan sayfayı kurar, It onu eşleştirilmiş ekranlarda gösterir, dokunuşları ajana geri iletir.
- Ekranlar ev ağı üzerinden ya da her yerden Tailscale ile katılır; herhangi bir tarayıcı eşleştirilebilir.
- İç mekanizmanın ayrıntısı (MCP mi, yerel sunucu mu) README'de anlatılmıyor; belgelerde ayrıca olabilir, bu kayıtta doğrulanmadı.

## Kurulum / kullanım

Ajana "Install It from https://itcan.do and set it up on this computer." demek ya da kendin kurmak (README'deki tek satırlık betikler):

```text
# macOS ve Linux
curl -fsSL https://github.com/Aaryan-Kapoor/it/releases/latest/download/install.sh | sh
# Windows (PowerShell)
irm https://github.com/Aaryan-Kapoor/it/releases/latest/download/install.ps1 | iex
```

Ardından ajana "Give me the It tour." denir.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ajanla görsel bir şey üzerinde (plan, tahta, inceleme listesi) birlikte çalışmak; onay/seçim gibi adımları telefondan ya da TV'den vermek; ajan için etkileşimli önizleme ekranı fikrini denemek.
- **İşe yaramaz / sınırlar:**
  - Lisans source-available; gönderideki "Open source" ifadesi tam doğru değil. Ürüne gömmeden önce lisans metni okunmalı. [RESMÎ — README]
  - Geliştirici günlük olarak Linux kullanıyor; macOS ve Windows yalnız test makinelerinde denenmiş. [RESMÎ — README]
  - Bilgisayar kapalıyken çalışmaz. [RESMÎ — README]
  - Kurulum, internetten indirilen betiğin doğrudan kabuğa verilmesiyle yapılır; çalıştırmadan önce betiği okumak iyi uygulamadır. [TAHMİN — genel değerlendirme]
  - README "kullanım raporlama" belgesine bağlantı veriyor (It'in gönderdiği sayımlar); neyin gönderildiği bu kayıtta ayrıca okunmadı. [RESMÎ — README]
  - Proje genç, yıldız sayısı düşük. [RESMÎ — GitHub API]

## Alternatifler

- [Human Review](human-review.md) — HTML/Markdown dosyalarını tarayıcıda görsel düzenleyip geri bildirimi tek seferde ajana gönderen beceri (MIT); tek yönlü ve dosya odaklı.
- [Coucou](coucou.md) — ajan durumunu ve izin onaylarını ekranın üst kenarında gösteren uygulama (kod MIT).

## Projelerle ilgisi

Ajan destekli bir üretim hattında kullanıcıya etkileşimli önizleme ya da onay ekranı sunma fikri için ilham olabilir; doğrudan kullanılabilir bir bileşen değil.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DgV00kAKCq6/) (@githubsignals, kamuya açık içerik üreticisi); 1.12.2026'da okundu; etkileşim yapılmadı. Gönderideki işlev anlatımı README ile tutarlı; "açık kaynak" nitelemesi lisans açısından tam doğru değil.

## Kaynaklar

- [It GitHub README](https://github.com/Aaryan-Kapoor/it) [RESMÎ]
- [Lisansın açıklaması](https://github.com/Aaryan-Kapoor/it/blob/main/docs/licensing.md) ve [LICENSE.md](https://github.com/Aaryan-Kapoor/it/blob/main/LICENSE.md) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [Ağ ve gizlilik](https://github.com/Aaryan-Kapoor/it/blob/main/docs/network-and-privacy.md), [Kullanım raporlama](https://github.com/Aaryan-Kapoor/it/blob/main/docs/usage-reporting.md) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [itcan.do](https://itcan.do) — proje sitesi [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
