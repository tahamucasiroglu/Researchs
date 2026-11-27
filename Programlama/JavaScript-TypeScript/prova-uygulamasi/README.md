# Prova Uygulaması

Bu bölümdeki sayfaların sınama sorularını ve [İngilizce çalışma kitabının](../../../Dil/Ingilizce/09-calisma-kitabi/) kelime listelerini **kart kart tekrar ettiren**, tarayıcıda çevrimdışı çalışan küçük bir web uygulaması. Aralıklı tekrar (spaced repetition) fikrine dayanır: bir kartı gördükten sonra "bilemedim / zorlandım / bildim" diye işaretlersin; bilemediklerin daha sık, bildiklerin daha seyrek karşına çıkar. Kütüphane ve sunucu yoktur; düz HTML, CSS ve JavaScript ile yazılmıştır.

Aç: [index.html](index.html) (yerelde tarayıcıda çift tıklayarak açılır; internet gerekmez)

## İçerik

- **1.492 soru kartı** — [yol haritası](../05-react-next-yol-haritasi/), [Türkçe eğitimler](../06-turkce-egitimler/), [kurulum](../07-kurulum-ve-yayinlama/), [web temelleri](../08-web-temelleri/), [çalışma planı](../09-calisma-plani/), [kütüphane seçimi](../kutuphaneler/react-next-kutuphane-secimi/) sayfalarındaki ve İngilizce kitabındaki "soru → cevap" kutularından.
- **2.105 kelime kartı** — İngilizce kitabının 31–44. bölümlerindeki tablolardan (düzensiz fiiller, en sık kelimeler, yazılım ve sağlık alan İngilizcesi örnekleri, iş görüşmesi kelimeleri, phrasal verb, collocation); çoğunda örnek cümle ve çevirisi vardır.
- Kartlar desteler hâlinde (bölüm başına bir deste) gruplanır; arama kutusuyla deste ya da kart süzülür.

## Dosyalar

| Dosya | İşi |
|---|---|
| `index.html` | Sayfa iskeleti ve yardım penceresi. |
| `app.js` | Uygulama mantığı: oturum, kart sırası, aralıklı tekrar, arama, tema, klavye kısayolları. |
| `stil.css` | Görünüm (açık / koyu tema). |
| `veri.js` | Kart verisi (`window.PROVA_VERI`); bölüm sayfalarından otomatik üretilmiştir, elle düzenlenmez. `file://` altında `fetch` çalışmadığı için JSON yerine betik olarak yüklenir. |

## Nasıl kullanılır

1. `index.html` dosyasını tarayıcıda aç.
2. Bir deste (ya da "tekrar turu") seç; oturum boyunu ve kelime yönünü (EN → TR / TR → EN) ayarlardan belirle.
3. Kartı kendin cevapla, sonra aç ve `1` (bilemedim), `2` (zorlandım), `3` (bildim) ile işaretle. `D` İngilizce metni tarayıcının ses sentezleyicisiyle okur (tarayıcıda İngilizce ses yüklüyse), `/` aramaya gider, `Esc` oturumu bitirir.

İlerleme yalnızca **kendi tarayıcında** (`localStorage`) saklanır; hiçbir yere gönderilmez, tarayıcı verisi silinince sıfırlanır. İlerleme kartın metnine bağlıdır: bir sorunun metni değişirse o kart yeni sayılır.

## Sınırlar

- Kart verisi 29 Kasım 2026'da üretilmiştir; bölüm sayfaları sonradan değişirse `veri.js` kendiliğinden güncellenmez.
- Uygulama bu deponun genel sayfa tasarımını (`assets/style.css`) kullanmaz; kendi küçük stil dosyasıyla gelen bağımsız bir projedir.

## İlgili konular

- [Çalışma Planı](../09-calisma-plani/) — günlük planda kart tekrarının yeri.
- [İngilizce Çalışma Kitabı](../../../Dil/Ingilizce/09-calisma-kitabi/) — kelime kartlarının kaynağı; 62. bölümde günlük kullanım önerisi.
- [JavaScript](../01-javascript/) — uygulamada kullanılan DOM, olay ve `localStorage` konuları.

---

← [Üst klasör](../) · ⌂ [Ana sayfa](../../../README.md)
