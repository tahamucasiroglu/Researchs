# UYARI: güvenilmez depo — DOOM Engine Windows (Kite725/doom-engine-windows)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: erişilemiyor (depo ve hesap 404)

> **Uyarı:** Bu kayıt bir araç önerisi değildir. Gönderide tanıtılan depo da, sahibi olan hesap da 02.12.2026'da GitHub'da bulunamadı (404). "Klasik oyunun Windows portu" diye tanıtılan, kısa süre içinde kaybolan depolar sık görülen bir kötü amaçlı yazılım dağıtma kalıbıdır. Bu adla ya da başka bir adla yeniden ortaya çıkan aynı depodan/hesaptan **hiçbir .exe/.zip indirme ve çalıştırma**. Klasik DOOM oynamak için aşağıdaki, yıllardır kaynak kodu açık olan bilinen kaynak portlarını kullan. Bu kayıtta kurulum adımı verilmez.

| Künye | |
|---|---|
| Bağlantı | github.com/Kite725/doom-engine-windows (02.12.2026: depo 404, kullanıcı profili 404) — bağlantı bilerek tıklanabilir verilmedi |
| Kategori | Oyun geliştirme (DOOM kaynak portu olduğu iddia edilen depo) |
| Lisans | Doğrulanamadı (gönderideki videoda "MIT" etiketi görünüyor; depo erişilemediği için LICENSE okunamadı) |
| Ücret | Doğrulanamadı |
| Yerel mi | İddiaya göre Windows masaüstü · doğrulanamadı |
| Popülerlik | Doğrulanamadı (depo erişilemiyor) |

## Ne yapar

Gönderideki iddia: klasik DOOM'u modern Windows'a getiren, mod ve betik (scripting) destekli açık kaynak bir motor. Videoda başlık "DOOM Engine Windows Gaming Port" ve MIT etiketi görünüyor. [3. TARAF — gönderi]

İncelemede bulunan: 02.12.2026'da `github.com/Kite725/doom-engine-windows`, `github.com/Kite725` profili ve depodan beklenen `README.md` ham dosyası 404 döndü; GitHub API "Not Found" yanıtı verdi; Internet Archive'da (Wayback Machine) depo ya da hesap için kayıt yok; web aramasında bu ada/hesaba ait bağımsız bir sayfa, tartışma ya da bilinen bir topluluk projesi bulunamadı. Bu nedenle kaynak kodunun gerçekten var olup olmadığı, yalnızca README + indirme bağlantısı mı olduğu, hesap yaşı, commit geçmişi ve sürüm dosyaları **doğrulanamadı**. [RESMÎ — GitHub 404 yanıtları]

Somut örnek (riskin nasıl işlediğine dair genel kalıp): kullanıcı "DOOM Windows port" diye arar, yıldızlı görünen bir depoda "Download" düğmesiyle bir `.zip` bulur; içindeki `.exe` oyun yerine bilgi çalan bir yazılım kurar; depo şikâyetler üzerine birkaç gün içinde kapatılır ve başka bir hesapla aynı adla yeniden açılır. [TAHMİN — genel kalıp, bu depo için kanıtlanmadı]

## Ne çözer (ne için yazıldı)

Doğrulanamadı. Klasik DOOM'u modern Windows'ta mod desteğiyle oynatma ihtiyacı gerçektir, ancak bu ihtiyaç uzun süredir bilinen açık kaynak portlarla zaten karşılanmaktadır (aşağıdaki Alternatifler). Yeni, tanınmayan bir hesabın aynı işi "sıfırdan" yaptığını iddia etmesi tek başına şüphe nedenidir. [TAHMİN]

## Nasıl çalışır

Bilinmiyor; kaynak kodu incelenemedi. Gönderideki "mod destekli, betik destekli motor" özellikleri GZDoom/UZDoom gibi mevcut portların tanıtım cümlelerine çok benziyor; gerçek bir kopya mı, yeniden paketlenmiş bir derleme mi, yoksa yalnızca tuzak sayfa mı olduğu söylenemez. [TAHMİN]

## Kurulum / kullanım

Kurulum adımı verilmez. Bu depodan ya da aynı adla yeniden açılan bir kopyasından dosya indirme/çalıştırma önerilmez.

Benzer bir depoyla karşılaşırsan, **dosya indirmeden** bakılacak işaretler:

- Depoda gerçek kaynak dosyası (`src/`, `.c`/`.cpp`, derleme dosyaları) var mı, yoksa yalnız README + "Releases"/harici indirme bağlantısı mı?
- Hesap ne zaman açılmış, başka projesi var mı, commit geçmişi tek bir "initial commit"ten mi ibaret?
- Yıldız sayısı commit/issue etkinliğiyle orantılı mı (kısa sürede çok yıldız, sıfır issue = şişirme işareti)?
- README başka bir projenin metnini mi kopyalıyor; lisansı ve asıl yazarları anıyor mu?
- Sürüm dosyası parola korumalı arşiv mi ("şifre: 1234" gibi) — bu, virüs taramasını atlatmak için kullanılan yaygın bir yöntemdir.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Yok; depo erişilemez durumda.
- **İşe yaramaz / sınırlar:**
  - Depo ve hesap 404: ya sahibi sildi ya da GitHub kaldırdı; nedeni dışarıdan bilinemez. [RESMÎ — 404 yanıtları; neden: TAHMİN]
  - "Windows port" + hazır indirilebilir sürüm + yeni hesap kalıbı kötü amaçlı yazılım riskiyle örtüşür; bu kayıt kötü amaçlı olduğunu **kanıtlamaz**, ama güvenilir olduğunu gösteren hiçbir iz de bulunamadı.
  - DOOM'un oyun verisi (IWAD, ör. `DOOM.WAD`) ticari üründür ve kaynak portlarıyla birlikte dağıtılmaz; "oyun dahil" diye sunulan paketler hem hukuki hem güvenlik açısından ayrıca şüphelidir. [TAHMİN — genel bilgi]

## Alternatifler

Aşağıdakiler yıllardır geliştirilen, kaynak kodu açık DOOM kaynak portlarıdır. Lisanslar 02.12.2026'da GitHub depo sayfası/lisans dosyasından kontrol edildi. Hepsi oyun verisi (IWAD) gerektirir: satın alınmış DOOM ya da ücretsiz Freedoom (Freedoom'un lisansı bu kayıtta doğrulanmadı).

- [UZDoom](https://github.com/UZDoom/UZDoom) — GZDoom tabanlı, gelişmiş çizici ve güçlü betik desteği olan, tüm DOOM motoru oyunları için özellik odaklı port (depo açıklaması); mod/betik isteyen için gönderideki iddianın meşru karşılığı; GPL-3.0 veya sonrası.
- [GZDoom](https://github.com/ZDoom/gzdoom) — UZDoom'un dayandığı köklü port; GPL-3.0.
- [Chocolate Doom](https://github.com/chocolate-doom/chocolate-doom) — 1990'lardaki orijinal davranışa sadık, sade port; GPL-2.0.
- [DSDA-Doom](https://github.com/dsda-org/dsda-doom) — PrBoom+ halefi, demo kaydı/speedrun odaklı; GPL-2.0.
- [Woof!](https://github.com/fabiangreffrath/woof) — Boom/MBF uyumlu, modern ama klasik görünümlü port; GPL-2.0.
- [Doom Retro](https://github.com/bradharding/doomretro) — klasik görünümü koruyan, Windows odaklı port; GPL-3.0.

GPL lisanslı bir portu değiştirip dağıtırsan değiştirdiğin kaynak kodunu da aynı lisansla vermen gerekir.

## Projelerle ilgisi

Doğrudan kullanılacak bir şey yok; GitHub'dan hazır oyun/araç indirmeden önce depo güvenilirliğini kontrol etmek için örnek vaka.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh, https://www.instagram.com/p/DgbJJU6Rfxo/); 02.12.2026'da okundu. Gönderideki iddia (mod ve betik destekli, MIT lisanslı DOOM Windows portu) doğrulanamadı: depo ve hesap 404, arşiv kaydı yok.

## Kaynaklar

- github.com/Kite725/doom-engine-windows ve github.com/Kite725 — 02.12.2026'da 404 [RESMÎ — GitHub yanıtı]
- [UZDoom deposu](https://github.com/UZDoom/UZDoom) — GPL-3.0+ [RESMÎ]
- [GZDoom deposu](https://github.com/ZDoom/gzdoom) — GPL-3.0 [RESMÎ]
- [Chocolate Doom deposu](https://github.com/chocolate-doom/chocolate-doom) — GPL-2.0 [RESMÎ]
- [DSDA-Doom deposu](https://github.com/dsda-org/dsda-doom) — GPL-2.0 (`prboom2/COPYING`) [RESMÎ]
- [Woof! deposu](https://github.com/fabiangreffrath/woof) — GPL-2.0 [RESMÎ]
- [Doom Retro deposu](https://github.com/bradharding/doomretro) — GPL-3.0 [RESMÎ]
- [GitHub Docs: kötü amaçlı yazılım ve kötüye kullanım bildirme](https://docs.github.com/en/communities/maintaining-your-safety-on-github/reporting-abuse-or-spam) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
