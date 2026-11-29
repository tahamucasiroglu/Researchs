# Human Review (petergyang/human-review)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif (v0.8.2; son commit 17.09.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/petergyang/human-review](https://github.com/petergyang/human-review) |
| Kategori | Ajan araçları (HTML/Markdown dosyalarını tarayıcıda görsel düzenleyip yorumları toplu hâlde ajana gönderen beceri) |
| Lisans | MIT |
| Ücret | Ücretsiz; hesap, bulut hizmeti, veritabanı ya da API anahtarı gerekmez (ajanın model kullanımı kendi hesabından) |
| Yerel mi | Yerel (bilgisayarda küçük bir inceleme sunucusu + tarayıcı) · Node (`npx`) ve bir kodlama ajanı (Claude Code, Codex vb.) |
| Popülerlik | ≈1,5k yıldız, 125 fork (29.11.2026) |

## Ne yapar

Yapay zekâ ajanının ürettiği bir HTML ya da Markdown dosyasını (ya da localhost'ta çalışan bir sayfayı) tarayıcıda açar; metni doğrudan düzeltir, Google Docs'taki gibi seçili metne ya da bir öğeye yorum bırakırsın ve **Send**'e basınca tüm düzeltme ve yorumlar tek paket hâlinde ajana gider. Ajan kaynağı günceller ve sayfayı bir sonraki tur için yeniler. [RESMÎ — README]

Örnek (kurgusal senaryo): ajan bir açılış sayfası taslağı üretir; `/human-review landing.html` yazarsın, tarayıcıda başlıktaki bir cümleyi elle değiştirir, tekrar eden üçüncü kartı silersin, bir görseli köşesinden küçültür ve CTA düğmesine "daha kısa yaz" yorumu bırakırsın. Send'e basınca ajan dört değişikliği birlikte alır; sohbete "üçüncü paragrafta şunu şuna çevir…" diye uzun bir mesaj yazmak gerekmez.

## Ne çözer (ne için yazıldı)

Dosya üzerine geri bildirimi sohbette tarif etmek zahmetlidir ("üçüncü paragrafta X'i Y yap, üçüncü kartı sil, CTA'yı yeniden yaz") ve ajanın her talimatı doğru anlayıp anlamadığını sonradan denetlemek gerekir. Uzun plan, Markdown belge, açılış sayfası ya da çok sayfalı sitede bu daha da zorlaşır. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Ajan becerisi (`SKILL.md`) ajana aracı nasıl kullanacağını öğretir; `cli.js` içinde `human-review`, `poll`, `status`, `setup` komutları vardır.
- `server.js` bilgisayarda yerel bir inceleme oturumu çalıştırır; `sdk.js` düzenleme, yorum, vurgu ve geri bildirimi yönetir; `chrome-client.js` tarayıcıdaki görsel arayüzdür; `markdown.js` Markdown'ı incelemeye uygun biçimde işler.
- **Kaydetme dosya türüne göre değişir:** HTML dosyalarında doğrudan düzenlemeler ve yeniden boyutlandırmalar **otomatik kaydedilir** (sekmeyi kapatmak geri almaz; sonraki açılışta *Discard* ya da inceleme sırasında *Revert all* dosyayı eski hâline döndürür). Markdown ve localhost sayfalarında değişikliği kaynağa ajan uygular; bunun için Send'e basmak gerekir.
- **Bekleme:** Claude Code'da ajan arka planda bekler ve Send'e basıldığı an geri bildirimi alır. Codex ve diğer ajanlarda kendi turu sırasında bekler; tur bittiyse bir mesaj gönderince alır. Gönderilmemiş geri bildirim saklanır, sayfa yeniden açıldığında geri yüklenebilir ya da atılabilir.
- **Arayüzde yapılabilenler:** metin düzenleme ve temel biçim, madde/numara listesi, bağlantı ekleme, görseli boyutlandırma ve taşıma, blokları sürükleyip yeniden sıralama, panodan görsel yapıştırma, metne ya da görsel/grafik/bölüme yorum, öğe silme (geri al ile), gönderilmiş yorumu düzenleme, bağlantıya Command-tık ile birden çok sayfayı inceleme.

## Kurulum / kullanım

Ajanına şu metni yapıştır:

```text
Install the /human-review skill globally from https://github.com/petergyang/human-review
```

ya da:

```sh
npx -y human-review setup --global
```

Kullanım:

```text
/human-review (your file)
/human-review (localhost URL)
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Ajanın yazdığı planı, belgeyi ya da açılış sayfasını gözle düzeltmek; localhost'taki arayüzde "şu metni kısalt, şu bölümü kaldır" türü çok sayıda küçük geri bildirim; yapay zekânın eklediği fazla metni ayıklamak.
- **İşe yaramaz / sınırlar:**
  - Ortak çalışma aracı değildir: hesap ve bulut olmadığı için "Google Docs gibi" benzetmesi yalnız yorum bırakma deneyimini anlatır; başkasıyla paylaşılan, eşzamanlı düzenleme yoktur. [TAHMİN — README'den çıkarım]
  - HTML dosyalarında doğrudan düzenleme dosyaya anında yazılır; dosya git altında değilse ve *Revert/Discard* kullanılmazsa eski hâl kaybolabilir. İncelemeden önce commit almak güvenlidir. [TAHMİN — README'den çıkarım]
  - Markdown ve localhost'ta değişikliği kaynağa ajan uygular; ajanın yorumu doğru uygulayıp uygulamadığını yine denetlemek gerekir (araç bunu kısaltır, ortadan kaldırmaz).
  - Kısayollar README'de yalnız macOS tuşlarıyla (⌘K, ⌘⇧8) anlatılıyor; Windows/Linux karşılıkları ve desteği belgelenmemiş. [TAHMİN — README'de geçmiyor]
  - Karmaşık çatılı (bileşen tabanlı) localhost uygulamalarında görsel düzenlemenin kaynağa ne kadar isabetli çevrildiği ajana bağlıdır; README başarı oranı vermiyor.
  - Genç proje: depo 27.07.2026'da açılmış, sürüm 0.8.x; son commit ve son sürüm 17.09.2026 (≈2,5 aydır yeni commit yok), 37 açık issue; son 20 commit'in 17'si tek kişiden.
  - README, yazarın ücretli beceri/kurs paketine ve bültenine yönlendirme içerir (tanıtım amacı).

## Alternatifler

- Plannotator (backnotprop/plannotator) — plan, şartname, Markdown/HTML ve diff'lere not düşüp ajana gönderme (lisans bu kayıtta doğrulanmadı). [3. TARAF — arama sonucu]
- md-redline, md-review, Crit — Markdown ya da plan/diff üzerine satır içi yorum bırakıp ajana geri bildirim verme araçları (lisansları bu kayıtta doğrulanmadı). [3. TARAF — arama sonucu]
- Sohbete elle geri bildirim yazmak ya da dosyayı editörde kendin düzeltmek — kurulum yok; çok sayıda küçük düzeltmede yavaş.

## Projelerle ilgisi

HTML anlatım sayfaları ve Markdown notlar ajanla birlikte üretilen her projede, "üret → gözle düzelt → toplu geri bildirim" döngüsünü kısaltır.

## Keşif kaynağı

Instagram gönderisi (@gittrend.io), 28.11.2026. 29.11.2026'da okundu. Gönderideki iddia (HTML ve Markdown'ı görsel düzenle, Google Docs gibi yorum bırak, tüm geri bildirimi tek seferde ajana gönder) README'nin açılış cümlesiyle birebir uyuşuyor.

## Kaynaklar

- [Human Review GitHub README](https://raw.githubusercontent.com/petergyang/human-review/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/petergyang/human-review/main/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/petergyang/human-review/commits/main.atom) — son commit 17.09.2026 [RESMÎ]
- [Sürümler](https://github.com/petergyang/human-review/releases) — v0.8.2, 17.09.2026 [RESMÎ]
- [Yazarın tanıtım yazısı](https://creatoreconomy.so/p/use-my-human-review-skill-to-edit-html-markdown-visually) — bu kayıtta içeriği okunmadı, yalnız arama özeti görüldü [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
