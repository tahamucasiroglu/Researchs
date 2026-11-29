# reverse-SynthID (aloshdenny/reverse-SynthID)

> Yazılma tarihi: 29 Kasım 2026 · Son doğrulama: 29 Kasım 2026 · Durum: araştırma projesi (son commit Temmuz 2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/aloshdenny/reverse-SynthID](https://github.com/aloshdenny/reverse-SynthID) |
| Kategori | Güvenlik (yapay zekâ görsel filigranının sağlamlığı üzerine sinyal işleme araştırması) |
| Lisans | Özel lisans: "reverse-SynthID Research License v1.0" — yalnız ticari olmayan kullanım, atıf zorunlu; açık kaynak (OSI) lisansı **değildir** |
| Ücret | Ücretsiz (ticari olmayan kullanım için); ticari kullanım yazardan ayrı yazılı lisans ve gelir payı ister |
| Yerel mi | Yerel · Python 3.10+; referans görseller Hugging Face veri kümesinden indirilir; bazı aşamalar için PyTorch gerekir |
| Popülerlik | ≈5,1k yıldız, ≈530 fork (29.11.2026) |

## Ne yapar

Google DeepMind'ın SynthID'si, Gemini'nin ürettiği görsellerin piksellerine gözle görülmeyen bir filigran gömer. Bu proje, Google'ın kapalı kodlayıcısına ve çözücüsüne erişmeden, yalnızca üretilmiş görselleri sinyal işlemeyle (Fourier dönüşümü, faz analizi) inceleyerek filigranın yapısını çıkarmaya çalışır ve buna dayanan bir dedektör sunar. Örnek: Gemini'ye tamamen beyaz bir görsel ürettirilirse görselde içerik olmadığı için neredeyse tüm sinyal filigrandır; yüksek frekanslı kalıntı güçlendirildiğinde çapraz bantlı bir desen görünür hâle gelir. Depo ayrıca filigranı zayıflatmayı / kaldırmayı amaçlayan kod da içerir; bu kayıt o tarafı yalnızca bir bulgu ve risk olarak anar, nasıl yapıldığını anlatmaz. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

README amacı üç başlıkta sayar: filigran sağlamlığı üzerine akademik araştırma, yapay zekâ içeriği tanımlama sistemlerinin güvenlik analizi ve yayılı spektrum kodlama yöntemlerini anlamak. Proje bağımsız yürütülür (laboratuvar ya da kurum desteği olmadığı belirtilir). [RESMÎ — README]

**Savunma / farkındalık değeri:** Filigran, "bu görseli yapay zekâ üretti" demenin tek başına yeterli bir kanıtı olarak sunulduğunda, onun zayıflatılabildiğini gösteren bağımsız çalışma şunu hatırlatır: **filigranın bulunmaması bir görselin gerçek olduğunu kanıtlamaz.** İçerik doğrulaması yapan ekipler (haber doğrulama, moderasyon, adli inceleme) filigranı tek ölçüt değil, kaynak zinciri (C2PA içerik kimlik bilgileri), üst veri, tersine görsel arama ve bağlamla birlikte değerlendirmelidir. [TAHMİN — genel değerlendirme]

## Nasıl çalışır

Araştırma bulguları — hepsi yazarın kendi ölçümüdür. [RESMÎ — README]

- **Yöntem:** tek renkli referans görsellerle çalışılır; 1024×1024 çözünürlükte 100 siyah + 100 beyaz Gemini çıktısı (gönderideki "200 örnek"), ayrıca 1536×2816'da 88 içerikli görsel. İçerik olmadığı için kalan sinyal filigrana atfedilir.
- **Çözünürlüğe bağlı taşıyıcı frekanslar:** filigranın taşıyıcı frekansları görsel çözünürlüğüne göre farklı mutlak konumlara düşer; bir çözünürlükte çıkarılan profil diğerine doğrudan uymaz. Proje bu yüzden çözünürlük başına ayrı profil ("codebook") tutar.
- **Sabit faz şablonu:** aynı modelden çıkan tüm görsellerde taşıyıcılardaki faz değerleri aynıdır (görseller arası faz tutarlılığı %99,5'in üzerinde bildirilir); yani anahtar görsele değil modele özgüdür.
- **Yeşil kanal:** filigran sinyali en güçlü yeşil kanalda görülür.
- **Dedektör:** gürültü kalıntısını çıkarıp bilinen taşıyıcı frekanslardaki fazı beklenen değerle karşılaştırır; README **≈%90 doğruluk** bildirir. Hangi veri kümesinde, hangi yanlış pozitif / yanlış negatif oranlarıyla ölçüldüğü README'de ayrıntılandırılmamıştır.
- **Sonraki sürümler:** V4, iki Gemini görsel modeli için ayrı profiller ve altı düz renk üzerinden "renkler arası faz uzlaşması" ile taşıyıcıları içerikten ayırır.
- **Zayıflatma iddiası:** README, filigranın taşıyıcı enerjisini ve faz tutarlılığını görsel kaliteyi az bozarak düşürdüğünü (V3: 88 görselde ≈43 dB PSNR) ve son sürümün Gemini uygulamasındaki tespit özelliğini 20 görselde, elle yapılan denemelerde atlattığını bildirir. [ÇELİŞKİLİ — yalnız yazarın kendi bildirimi; küçük örneklem, elle doğrulama; basında Google'ın yöntemin güvenilir biçimde atlatma sağladığı iddiasına itiraz ettiği aktarılıyor, bu itiraz bu kayıtta ilk kaynaktan doğrulanmadı]
- README'deki "SynthID böyle çalışır" şeması Google'ın yayımladığı bir açıklama değil, yazarın dışarıdan yaptığı çıkarımdır. [TAHMİN]

## Kurulum / kullanım

```bash
git clone https://github.com/aloshdenny/reverse-SynthID.git
cd reverse-SynthID

python -m venv venv
source venv/bin/activate  # Windows: venv\Scripts\activate
pip install -r requirements.txt
```

README, bir görselde filigran olup olmadığını denetleyen dedektör betiğini ve referans görselleri indiren betiği anlatır. Bu kayıt yalnız kurulumu ve tespit tarafını anar; filigran kaldırma adımlarını içermez.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Filigran sağlamlığı ve içerik doğrulama üzerine çalışan araştırmacılar; "filigran tek başına yeterli mi" sorusunu değerlendiren doğrulama ve moderasyon ekipleri; frekans alanında faz analizi ve yayılı spektrum yöntemlerini somut bir örnek üzerinden öğrenmek.
- **İşe yaramaz / sınırlar:**
  - **Güvenilir bir "yapay zekâ görseli dedektörü" değildir.** %90 doğruluk yazarın kendi ölçümüdür; yanlış pozitif oranı bilinmeden bir görseli "yapay zekâ üretimi" diye damgalamak için kullanılamaz. Yalnız Gemini'nin belirli modellerinin belirli çözünürlükleri için profil içerir; başka üreticilerin görsellerini kapsamaz. Resmî tespit yolu Google'ın kendi SynthID dedektörüdür. [RESMÎ — README + TAHMİN]
  - **Filigran kaldırma: etik ve hukuki sınır.** README'nin kendi uyarısı: araçlar yapay zekâ üretimi içeriği insan yapımı gibi sunmak için kullanılmamalıdır. Filigranı kaldırılmış içeriği gerçekmiş gibi yaymak dolandırıcılık, karalama ve dezenformasyon bakımından hukuki sonuç doğurabilir; yapay zekâ içeriğinin etiketlenmesini zorunlu kılan düzenlemeler (ör. AB Yapay Zekâ Yasası'nın şeffaflık hükümleri) ve hizmet koşulları da buna aykırı kullanımı kapsar. Bu kayıt bilerek kaldırma adımı, parametre ya da komut içermez. [RESMÎ — README + TAHMİN — genel hukuki çerçeve, hukuki görüş değildir]
  - **Bağımsız doğrulama sınırlı.** Bulgular hakemli bir yayın değil; depo ve yazarın blog yazılarıdır. Üçüncü taraf haberler çalışmayı aktarır, ancak sonuçları bağımsız olarak yeniden üretmez. [3. TARAF]
  - **Kırılgan.** Filigran şeması ya da model değişirse profiller geçersiz kalır; son commit 17.07.2026, son sürüm etiketi v4 (23.04.2026). Depoda o tarihten sonra çıkan modeller için profil bulunduğu doğrulanmadı. [TAHMİN]
  - **Lisans kısıtlı.** Yalnız kişisel, akademik ve eğitim amaçlı kullanım serbesttir; her kullanımda atıf, akademik işte alıntı zorunlu; ticari kullanım yazılı anlaşma ve brüt gelirin en az %7,5'i oranında pay ister; çekirdek tespit yöntemine yapılan türev işler aynı lisansla paylaşılmalıdır. Lisans metnindeki telif yılı 2024, depo ise Aralık 2025'te açılmış. Bazı aşamaların kullandığı üçüncü taraf model ağırlıkları ve Hugging Face'teki veri kümesi ayrı lisanslıdır (bu kayıtta doğrulanmadı).
  - README'de "This fork adds…" diye başlayan bir cümle var, oysa GitHub depoyu çatal (fork) olarak göstermiyor; büyük olasılıkla birleştirilen bir katkıdan kalmış. [TAHMİN]
  - Ağırlıklı olarak tek bakımcı; 19 açık issue (29.11.2026).

## Alternatifler

- Google'ın SynthID Detector'ı ve Gemini uygulamasındaki doğrulama özelliği — filigranı denetlemenin resmî yolu (kapalı kaynak).
- SynthID Text — Google'ın metin filigranı için açık kaynak yayımladığı bileşen; görsel filigranını kapsamaz (lisans bu kayıtta doğrulanmadı).
- C2PA / Content Credentials — filigran yerine imzalı üst veriyle kaynak zinciri; açık standart, piksel filigranından bağımsız çalışır.
- Akademik filigran sağlamlığı çalışmaları — hakemli ölçümler için; SynthID görsel makalesi (arXiv:2510.09263) README'nin de kaynak gösterdiği çalışmadır.

## Projelerle ilgisi

Yapay zekâ ile görsel üreten ya da kullanıcı içeriğini doğrulayan projeler için tasarım notu: "yapay zekâ üretimi mi" kararını tek bir filigran denetimine bağlamamak, birden çok sinyali birlikte kullanmak ve belirsizliği kullanıcıya açıkça göstermek gerekir.

## Keşif kaynağı

Instagram gönderisi (@simplifyinai), 13.11.2026. 29.11.2026'da okundu. Gönderideki iddialar (200 örnekle sinyal işleme, desenin yeşil kanalda en güçlü olması, frekansların çözünürlükle kayması, dedektörün %90 doğruluğu, az görünür değişiklikle zayıflatma) README ile örtüşüyor; hepsi yazarın kendi bildirimidir ve bağımsız olarak doğrulanmamıştır.

## Kaynaklar

- [reverse-SynthID GitHub README](https://raw.githubusercontent.com/aloshdenny/reverse-SynthID/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/aloshdenny/reverse-SynthID/main/LICENSE) — reverse-SynthID Research License v1.0 [RESMÎ]
- [Commit akışı](https://github.com/aloshdenny/reverse-SynthID/commits/main.atom) — son commit 17.07.2026 [RESMÎ]
- [Sürümler](https://github.com/aloshdenny/reverse-SynthID/releases) — v4, 23.04.2026 [RESMÎ]
- [SynthID tanıtım sayfası (Google DeepMind)](https://deepmind.google/technologies/synthid/) ve [SynthID görsel makalesi (arXiv:2510.09263)](https://arxiv.org/abs/2510.09263) — README'nin kaynakları; bu kayıtta ayrıca okunmadı [RESMÎ]
- [SmartCompany: Google'ın yapay zekâ filigranı SynthID ve güven riskleri](https://www.smartcompany.com.au/artificial-intelligence/google-ai-watermarking-synthid-explained-trust-risks-business/) — çalışmayı "geliştiricinin iddiası" olarak aktaran haber [3. TARAF]
- [GIGAZINE haberi (13.04.2026)](https://gigazine.net/gsc_news/en/20260413-reverse-synthid) — arama sonucunda görüldü, içeriği bu kayıtta ayrıntılı okunmadı [3. TARAF]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
