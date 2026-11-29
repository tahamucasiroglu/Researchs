# Pi Agent Computer Use (alexshpunt/pi-agent-computer-use)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: aktif, deneysel (README: "experimental and changes often")

| Künye | |
|---|---|
| Bağlantı | [github.com/alexshpunt/pi-agent-computer-use](https://github.com/alexshpunt/pi-agent-computer-use) |
| Kategori | Ajan araçları (Pi kodlama ajanı için Windows'ta bilgisayar kullanma eklentisi) |
| Lisans | MIT (isteğe bağlı `perception` parçasındaki simge algılayıcı AGPL-3.0) |
| Ücret | Ücretsiz (model kullanımı kendi hesabından) |
| Yerel mi | Yerel · yalnız Windows 11 x64; Pi Windows'ta ya da WSL'de, aynı makinede ya da SSH ile başka makinede çalışabilir. Linux ve macOS desteklenmez |
| Popülerlik | ≈110 yıldız, 9 fork (29.11.2026) |

## Ne yapar

Pi kodlama ajanına Windows uygulamalarını ve tarayıcıları kullanma yeteneği ekleyen pakettir: ajan pencereyi bulur, denetimlerini ve ekran görüntüsünü okur, tıklar, yazar, sürükler ya da çizer, sonra sonucu yeniden okuyup işe yarayıp yaramadığına bakar. Örnek (README'deki gösterim): ajana bir referans resim ve GIMP'te boş bir tuval verilir; ajan seçim doldurma, yumuşak gölgeleme, incelen kalem darbeleri ve tarama ile resmi kendisi boyar, arada tuvali referansla karşılaştırıp en büyük farkları düzeltir. Aynı görev farklı modellerle 14–82 dakika ve 0,25–5,04 dolar arasında sürmüş. [RESMÎ — README; süre ve maliyetler geliştiricinin kendi çalıştırmaları]

## Ne çözer (ne için yazıldı)

Yalnız ekran görüntüsüne bakıp koordinat tahmin eden "bilgisayar kullanma" yaklaşımı kırılgandır. Bu eklenti uygulamanın gerçek arayüz ağacını (Windows UI Automation: rol, ad, değer, etkin olma durumu, sınırlar) okur; her öğeye `1:a` gibi kısa bir ipucu verir ve aynı ipuçlarını ekran görüntüsüne de çizer, böylece ajan düğmeyi koordinat tahmin ederek değil ipucuyla gösterir. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Yerel yakalama ve girdi, geliştiricinin **Cua Driver** çatalından (`alexshpunt/cua`) gelir; çatal basılı tutulan fırça yolları, tuş basılı tutma, kalem basıncı ve eğimi içeren girdi zaman çizelgeleri, pencere yönetimi ve katı UI Automation eylemleri ekler. Web sayfaları **Playwright** ile yönetilir.
- Her eylem ayrı, tipli bir araçtır (`computer_open`, `computer_click`, `computer_type`, `computer_wait`, `computer_browser`…); ajan `tool_search` ile aramadıkça araç listesine girmez.
- Girdi çoğunlukla arka planda, pencerenin tanıtıcısına pencere mesajı olarak gider; kullanıcının imleci ve odağı yerinde kalır, birkaç ajan aynı masaüstünde sırayla çalışabilir. Uygulama bu mesajları yok sayarsa eylem o an için odağı alarak yinelenir.
- Her eylem bir makbuz döndürür: `delivered` (ulaştı), `refused` (hiçbir şey gönderilmedi), `unknown` (ulaşmış olabilir; ajan yinelemeden önce yeniden okur). Makbuz pencerede neyin değiştiğini de söyler.
- Ek görünümler: tuval ve oyunlar için OCR, yalnız değişen kısmı okuma, tek öğeyi tam çözünürlükte kırpma, kısa kare dizisi kaydetme.
- Tarayıcı: kendi Chrome / Edge / Firefox'unu geçici profille açar ya da çalışan Chrome / Edge'e (izin verirsen kendi profiline) bağlanır; Electron, CEF ve WebView2 uygulamalarının içindeki tarayıcıya da bağlanabilir.
- Yalıtım seçenekleri: Windows Sandbox (tek kullanımlık masaüstü), yalıtılmış ajan oturumu (aynı makinede geçici Windows kullanıcısı; Windows 11 24H2+), SSH ile başka bir Windows makinesi.
- İki kip: **YOLO** (varsayılan; ajan gösterdiğin her pencereyi okuyup kullanabilir, tüm ekranı okuyabilir, çalışan tarayıcılara bağlanabilir, programı yoluyla başlatabilir, panoyu okuyup yazabilir) ve **Safe** (`/computer-mode safe`; ajan yalnız kendi açtığı pencereleri görür).
- Acil durdurma: bir saniye içinde üç kez Escape (varsayılan açık).

## Kurulum / kullanım

Önce Pi kurulur (Windows'ta ya da WSL'de), sonra paket:

```bash
pi install npm:pi-agent-computer-use
```

```bash
# Doğrudan GitHub'dan
pi install git:github.com/alexshpunt/pi-agent-computer-use

# Ayarları değiştirmeden tek oturumluk deneme
pi -e npm:pi-agent-computer-use
```

İsteğe bağlı parçalar `/computer-setup PART [MACHINE]` ile kurulur: `firefox`, `perception` (≈420 MB), `mxc` (yalıtılmış oturumlar), `vscode-bridge`. Ayarlar `/computer-settings` ile açılır.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** API'si olmayan Windows masaüstü uygulamalarını ajana kullandırmak; arayüz testlerini ajanla sürmek; arayüz ağacı + ekran görüntüsü + makbuz yaklaşımını incelemek.
- **İşe yaramaz / sınırlar:**
  - Yalnız Windows 11 x64. Linux ve macOS'ta eklenti açık bir iletiyle çalışmayı reddeder.
  - **Varsayılan kip YOLO'dur:** ajan senin tıklayıp yazabildiğin her yere tıklayıp yazabilir. README'nin kendi uyarısı: yanlış bir tıklamanın zarar vereceği durumda Safe kipine geç ya da ajana kum havuzu ver. Safe kip işletim sistemi düzeyinde bir güvenlik sınırı değildir; kabuk araçlarını, dosyaları, ağı ve panoyu kısıtlamaz.
  - Pi paketleri kullanıcının tam sistem yetkisiyle çalışır; README kurmadan önce kodu okumayı söyler.
  - Windows ikilileri **kod imzalı değil**; antivirüs, Smart App Control ya da kurum politikası engelleyebilir (her dosya sabitlenmiş SHA-256 ile denetlenir).
  - Kendi tarayıcı profiline bağlanma izni verirsen ajan oturum açık olduğun sitelerde senin adına işlem yapabilir. [TAHMİN — README'den çıkarım]
  - Gönderideki "gerçek fare" ifadesi ayrıntı ister: girdi varsayılan olarak arka planda pencere mesajıyla gider, gerektiğinde ön plana geçer; kalem basıncı girdi zaman çizelgesiyle üretilir. Yalıtılmış oturumlarda işaretçi aygıtı olmadığından tıklama ve sürükleme çoğu zaman uygulamaya ulaşmaz.
  - GIMP gösterimi geliştiricinin hazırladığı bir boyama skill'i ve GIMP araç setiyle yapılmıştır; süre, maliyet ve sonuç kalitesi bağımsız doğrulanmadı.
  - Genç ve tek geliştiricili proje: depo 02.10.2026'da açılmış; README geliştiricinin yalnız kendi makine ve uygulamalarında sınayabildiğini belirtir. Commit'ler bir otomasyon hesabı adıyla atılıyor.

## Alternatifler

- Cua (trycua/cua) — bu eklentinin sürücüsünün çatallandığı üst proje; Linux ve macOS'u da hedefler (lisans bu kayıtta doğrulanmadı).
- Playwright — yalnız web sayfaları için otomasyon; masaüstü uygulamalarını kapsamaz (lisans bu kayıtta doğrulanmadı).
- [Pi Bot](pibot.md) — bilgisayar kullanma yeteneği gömülü, çok ajanlı masaüstü uygulaması; Apache-2.0.
- [phone-harness](phone-harness.md) — aynı fikrin telefon tarafı: kodlama ajanına gerçek telefonu kullandırır; MIT.

## Projelerle ilgisi

Masaüstü otomasyonu yapan ajanlar için desen: ekran görüntüsü yerine erişilebilirlik ağacını birincil kaynak almak ve her eylemi "ulaştı / reddedildi / bilinmiyor" makbuzuyla doğrulamak. Pi tabanlı öteki kayıtlar: [PI-Desktop](pi-desktop.md).

## Keşif kaynağı

Instagram gönderisi (@githubsignals), 14.11.2026. 29.11.2026'da okundu. Gönderideki iddialar (Windows uygulamalarının gerçek arayüz yapısını okuma, GIMP'te basınçlı çizim, referansla karşılaştırıp düzeltme) README ile örtüşüyor; "gerçek fare" kısmı README'de daha ayrıntılı ve koşullu anlatılıyor.

## Kaynaklar

- [Pi Agent Computer Use GitHub README](https://raw.githubusercontent.com/alexshpunt/pi-agent-computer-use/develop/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/alexshpunt/pi-agent-computer-use/develop/LICENSE) — MIT [RESMÎ]
- [Commit akışı](https://github.com/alexshpunt/pi-agent-computer-use/commits/develop.atom) — son commit 29.11.2026 (varsayılan dal `develop`) [RESMÎ]
- [Sürümler](https://github.com/alexshpunt/pi-agent-computer-use/releases) — 0.2.4, 29.11.2026; akıştaki en eski sürüm 0.1.1, 01.11.2026 [RESMÎ]
- [Cua çatalındaki değişiklik listesi (FORK.md)](https://github.com/alexshpunt/cua/blob/pi-computer-use/FORK.md) — bu kayıtta okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
