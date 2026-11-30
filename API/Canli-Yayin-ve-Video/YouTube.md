# YouTube API

> Yazılma tarihi: 15 Ekim 2026 · Baştan yazıldı: 30 Kasım 2026 · Son doğrulama: 30 Kasım 2026 (karşı denetim: resmî iddiaların hepsi kaynağında yeniden açıldı) · Durum: aktif

Bu sayfa iki işe bakar:

1. **Ana konu:** bir masaüstü uygulamasının, kullanıcının **kendi kanalına** klip (Shorts ya da yatay video) yüklemesi. Hangi API var, sıfırdan hesap açan biri ne yapabilir, kota, kapak (thumbnail), OAuth, denetim, yasaklanmamak için kurallar.
2. **Ek konu:** başka kanalları takip etmek (yeni video, canlı yayın, sohbet). Kısa tutuldu, sayfanın sonunda.

**Etiketler:**
- [RESMÎ] = Google/YouTube'un resmî sayfasında bizzat okundu (doğrulandı).
- [3. TARAF] = blog, forum, satıcı sayfası, açık kaynak proje.
- [TAHMİN] = çıkarım; belge bir şey söylemiyor ya da yalnız dolaylı söylüyor (doğrulanmadı).
- [ÇELİŞKİLİ] = kaynaklar ya da pratik ile belge uyuşmuyor.

Google'ın açılan sayfalarının hiçbirinde "son güncelleme" tarihi görünmedi (yalnız "©2026 Google"). Aşağıdaki tarihler Data API değişiklik geçmişinden ya da sayfanın kendi metninden geliyor.

> **Eski bilgiye dikkat.** 2026 sonbaharında en çok alıntılanan iki kural değişti. İnternetteki çoğu blog ve Stack Overflow cevabı hâlâ eskisini yazıyor:
> - "Denetimsiz projeden yüklenen video zorla gizli (private) olur" → **2 Kasım 2026'dan beri geçerli değil.**
> - "Shorts'a API'den kapak yüklenemez" → **3 Kasım 2026'dan beri yüklenebilir.**

---

## Kısaca

- **Ücret yok.** Sınır günlük kota ile. Varsayılan olarak her Google Cloud projesi günde **100 yükleme** (`videos.insert`, ayrı kova) + **10.000 birim** genel kova alır [RESMÎ].
- **Yeni açılmış bir kanal bile API'den herkese açık (public) video yükleyebilir.** Denetimsiz projelerdeki "zorla gizli" kuralı 2 Kasım 2026'da kalktı [RESMÎ].
- **Kapak (thumbnail) için kanalın telefonla doğrulanmış olması gerekir.** Doğrulanmamış kanalda `thumbnails.set` 403 `forbidden` döner ("kullanıcının özel kapak yükleme izni yok") [RESMÎ: kapak sayfası "hesap doğrulanmışsa" diyor, `thumbnails.set` hata listesi bu 403'ü yazıyor].
- **Shorts kapağı API'den yüklenebilir** (3 Kasım 2026), ama yalnız video işlendikten sonra [RESMÎ].
- **15 dakikadan uzun video için de telefon doğrulaması gerekir** [RESMÎ]. Shorts (en çok 3 dakika) bundan etkilenmez.
- **Para kazanma (YouTube İş Ortağı Programı, YPP) API'de hiçbir yetkiyi ya da kotayı değiştirmez** — hiçbir belge aksini söylemiyor [TAHMİN, tutarlı].
- **Denetim (audit) yalnız daha fazla kota için gerekir.** Şirket şart değil, birey de başvurabilir; ama pratikte web sitesi, gizlilik politikası ve kullanım şartları ister [RESMÎ].
- **Ücretsiz, herkesin kendi bilgisayarına kurduğu bir uygulama için en sade yol:** her kullanıcı kendi Google Cloud projesini açar ("kendi istemcini getir", BYO). Herkesin kotası ayrı olur [TAHMİN, yerleşik açık kaynak araçlar böyle çalışıyor].
- **Google'ın "Personal" (kişisel) kullanıcı türü BYO'ya tam uyuyor:** yalnız projeyi açan Google hesabı yetki verebilir; uygulama doğrulaması yok, "doğrulanmamış uygulama" ekranı yok, 100 kullanıcı sınırı ve 7 günlük jeton düşmesi yok. Sonradan External/Internal'a çevrilemez [RESMÎ] <https://support.google.com/cloud/answer/15549945>, <https://support.google.com/cloud/answer/13464323>. YouTube kapsamlarıyla ve marka (Brand) hesabı kanallarıyla pratikte denenmedi [TAHMİN].
- **Yasaklanmamak için:** yüklemeyi kullanıcı onaylamalı, az değiştirilmiş seri üretim içerik yüklenmemeli, gerçekçi yapay zekâ içeriği bildirilmeli, kota aşılmaya çalışılmamalı [RESMÎ].

---

## 1. YouTube'un API'leri ve kim kullanabilir

Liste: <https://developers.google.com/youtube> [RESMÎ]

| API | Ne yapar | Kim kullanabilir | Durum |
|---|---|---|---|
| **Data API v3** | Video yükleme, güncelleme, silme; kapak, playlist, altyazı, yorum, kanal, arama, abonelik | Google hesabı ve Cloud projesi olan herkes. `onBehalfOfContentOwner` ve `youtubepartner` kapsamı yalnız içerik sahipleri için. 16 Kasım 2026'da eklenen `posts` (gönderi) kaynağı yalnız seçili ortaklara açık pilot. | [RESMÎ] |
| **Analytics API v2** | Hedefli rapor sorguları (filtre, sıralama) | Kanal sahibi kendi kanalı için; içerik sahibi bağlı kanalları için | [RESMÎ] <https://developers.google.com/youtube/reporting> |
| **Reporting API v1** | Her gün toplu rapor dosyası | Kanal ve içerik sahipleri. Gerçek reklam geliri içeren "sistem yönetimli" raporlar yalnız içerik sahiplerine | [RESMÎ] |
| **Live Streaming API** | Canlı yayın ve akış oluşturma, bağlama, başlatma; canlı sohbet | Yayın yapan kanalın sahibi yetki vermeli. Kanal canlı yayın açabilmeli: telefon doğrulaması, son 90 günde canlı yayın kısıtlaması yok, 16 yaş ve üstü | [RESMÎ] <https://support.google.com/youtube/answer/2474026> |
| **Content ID API (Partner API)** | Varlık (asset), hak talebi, politika, referans dosyası | Yalnız YouTube içerik ortakları: "Access requires a YouTube Content Manager account" | [RESMÎ] <https://developers.google.com/youtube/partner> |
| **IFrame Player API**, oynatıcı parametreleri, iOS yardımcısı, Abone ol düğmesi | Gömme ve oynatma | Herkes | [RESMÎ] |
| YouTube Playables, Video Third-Party Trainability API, Cobalt | Portalda adı geçiyor | İncelenmedi | [TAHMİN] |

**OAuth kapsamları (scope)** — <https://developers.google.com/identity/protocols/oauth2/scopes> [RESMÎ]:

| Kapsam | Ne verir |
|---|---|
| `youtube.upload` | Video yükleme ve kendi videolarını yönetme. **Yükleme uygulaması için en dar kapsam.** |
| `youtube` | YouTube hesabını yönetme (geniş) |
| `youtube.force-ssl` | Video, puan, yorum, altyazı görme, düzenleme ve kalıcı silme |
| `youtube.readonly` | Hesabı görüntüleme |
| `youtubepartner` | İçerik ortaklarının varlıkları |
| `youtube.channel-memberships.creator`, `youtubepartner-channel-audit` | Özel amaçlı |
| `yt-analytics.readonly`, `yt-analytics-monetary.readonly` | Analytics; ikincisi gelir metrikleri |

---

## 2. Sıfırdan hesap açan biri ne yapabilir (adım adım)

Örnek durum: yeni bir Gmail, yeni bir YouTube kanalı, yeni bir Google Cloud projesi. Telefon doğrulaması henüz yok.

### Adım 1 — Google hesabı ve kanal

- Gmail hesabıyla YouTube'da kanal oluşturulur. Etkin topluluk kuralı ihtarı (strike) yoksa **standart özellikler** hemen açılır: video ve Shorts yükleme, playlist, gönderi [RESMÎ] <https://support.google.com/youtube/answer/9890437>.
- Bu özelliklerin günlük sınırları vardır: tabloda video/Shorts yükleme, playlist ve gönderi için "Limited daily limit", üst kademede "Higher daily limit" yazıyor; gelişmiş erişim "usually has higher limits" [RESMÎ; hangi etiketin hangi kademe sütununa ait olduğu sayfa metninden kesin okunamadı, TAHMİN]. API bu kanal sınırlarını aşamaz. Kesin sayılar yayımlanmıyor [RESMÎ] <https://support.google.com/youtubecreatorstudio/answer/10383400>.

### Adım 2 — Google Cloud projesi

1. <https://console.cloud.google.com> → yeni proje.
2. "APIs & Services → Library" → **YouTube Data API v3** → Enable.
3. "OAuth consent screen" (yeni adıyla Google Auth Platform): kullanıcı türü **Personal** (yalnız kendin kullanacaksan; önerilen, aşağıya bak) ya da **External**, uygulama adı (içinde "YouTube" ya da "YT" geçmesin), destek e-postası, kapsam olarak `youtube.upload`.
4. "Credentials → Create credentials → OAuth client ID" → tür **Desktop app**. İndirilen `client_secret.json` uygulamaya verilir.
5. Yayın durumu (yalnız External için; Personal ve Internal'da yayın durumu yoktur [RESMÎ]):
   - **Personal:** yalnız projeyi açan hesap yetki verir (başka hesap `client_user_mismatch` hatası alır); doğrulama, uyarı ekranı, kullanıcı sınırı ve 7 günlük düşme yok; seçim kalıcıdır [RESMÎ] <https://support.google.com/cloud/answer/15549945>. Kanal, projeyi açan hesaba ait değilse işe yaramayabilir [TAHMİN].
   - **Testing** bırakılırsa en çok 100 test kullanıcısı olur ve izin **7 günde bir** düşer; tekrar giriş gerekir [RESMÎ] <https://support.google.com/cloud/answer/15549945>.
   - **In production** yapılıp doğrulama istenmezse kullanıcı bir "doğrulanmamış uygulama" uyarısı görür, "Gelişmiş → devam et" ile geçer. 7 günlük düşme olmaz; ömür boyu 100 yeni kullanıcı sınırı vardır, tek kişi için önemsizdir [RESMÎ, üretimde 7 günün olmaması TAHMİN: belge 7 günü yalnız Testing için yazıyor].

### Adım 3 — Uygulamadan giriş

- Masaüstü uygulaması tarayıcıyı açar; kullanıcı kendi hesabıyla izin verir. Yöntem: **loopback yönlendirme** (`http://127.0.0.1:<rastgele port>`) + **PKCE (S256)** [RESMÎ] <https://developers.google.com/youtube/v3/guides/auth/installed-apps>.
- Masaüstü uygulamasına gömülü istemci sırrı "açıkça sır sayılmaz" [RESMÎ] <https://developers.google.com/identity/protocols/oauth2>.
- Bir Google hesabı + bir istemci için en çok 100 yenileme jetonu (refresh token) olur; yenisi en eskisini sessizce geçersiz kılar. 6 ay kullanılmayan jeton düşer [RESMÎ].

### Adım 4 — İlk gün (telefon doğrulaması yokken) yapılabilenler

| İş | İlk gün | Not |
|---|---|---|
| Herkese açık / liste dışı / gizli video yükleme | **Evet** | 2 Kasım 2026'dan beri; günde 100 yükleme (proje kotası) [RESMÎ] |
| `privacyStatus` gönderilmezse | Video **herkese açık** olur | Hesap ayarı varsayılanı gizli yapmışsa gizli [RESMÎ]. Uygulama her zaman açıkça göndermeli. |
| Zamanlı yayın (`publishAt`) | Evet | Yalnız `privacyStatus=private` ve video hiç yayınlanmamışsa [RESMÎ] |
| Başlık, açıklama, etiket, kategori, dil | Evet | |
| Çocuklara özel (`selfDeclaredMadeForKids`), yapay içerik bildirimi (`containsSyntheticMedia`), ücretli ürün yerleştirme | Evet | |
| Shorts | Evet | Kare ya da dikey ve en çok 3 dakika ise kendiliğinden Shorts olur [RESMÎ] |
| Playlist'e ekleme, yorum | Evet | Genel kovadan 50'şer birim |
| **Özel kapak (`thumbnails.set`)** | **Hayır** | 403 `forbidden` [RESMÎ] |
| **15 dakikadan uzun video** | **Hayır** | API'de nasıl reddedildiği belgede yok [TAHMİN] |
| **Canlı yayın (Live Streaming API)** | **Hayır** | Telefon doğrulaması gerekir; ilk açılış "24 saate kadar" sürebilir [RESMÎ] <https://support.google.com/youtube/answer/2474026>, <https://support.google.com/youtube/answer/2907883> |

### Adım 5 — Telefon doğrulaması (ara özellikler)

- <https://www.youtube.com/verify> → SMS ya da sesli arama. Açılan **ara özellikler:** 15 dakikadan uzun video, özel kapak, bilgisayardan canlı yayın, podcast [RESMÎ] <https://support.google.com/youtube/answer/9890437>.
- Bir telefon numarası **yılda en çok 2 kanala** bağlanabilir [RESMÎ] <https://support.google.com/youtube/answer/171664>.
- Kapağın açılması 24 saati bulabilir [3. TARAF] <https://www.ayrshare.com/docs/help-center/technical-support/youtube_thumbnail_unverified_channel>.

### Adım 6 — Gelişmiş özellikler

- Kanal geçmişi ya da kimlik/video doğrulamasıyla açılır (herkese açık değil): tıklanabilir bağlantılar, bölümler (chapters), sabit yorum, kapak A/B testi, çok dilli özellikler, para kazanmaya başvuru, ek kanallar [RESMÎ].
- API kotasını değiştirmez.

---

## 3. Kademeler: kim ne yapabilir

"Doğrulanmış kanal" = telefonla doğrulanmış (ara özellikler). "Denetimli proje" = uyum denetiminden geçmiş Cloud projesi. "Partner" = Content Manager hesabı olan içerik ortağı.

| Yetenek | Yeni hesap (ilk gün) | Doğrulanmış kanal | Denetimli proje | Partner | Şirket |
|---|---|---|---|---|---|
| API'den yükleme | Evet, günde 100 (proje başına) | Evet | Evet, verilen kota kadar | Evet, bağlı kanallara da | Denetimli/partner ile aynı |
| Herkese açık yükleme | **Evet (2 Kas 2026'dan beri)** | Evet | Evet | Evet | Evet |
| 15 dk'dan uzun video | **Hayır** | Evet (12 saat / 256 GB'a kadar) | Kanala bağlı | Kanala bağlı | Kanala bağlı |
| Shorts | Evet | Evet | Evet | Evet | Evet |
| Yatay videoya özel kapak | **Hayır (403)** | Evet | Kanala bağlı | Kanala bağlı [TAHMİN] | Kanala bağlı |
| Shorts'a özel kapak (işlendikten sonra) | **Hayır** | Evet [TAHMİN: YPP dışı kanallarda yayılım belirsiz, §4] | Kanala bağlı | Kanala bağlı [TAHMİN] | Kanala bağlı |
| Zamanlı yayın, çocuk, yapay içerik, ücretli yerleştirme alanları | Evet | Evet | Evet | Evet | Evet |
| Playlist, yorum, altyazı | Evet; ~200 adet 50 birimlik yazma/gün (altyazı ekleme 400 birim, ~25/gün) | Evet | Daha çok kota | Evet | Denetimli ile aynı |
| Live Streaming API | Hayır | Evet (canlı yayın izni varsa) | Kanala bağlı | Kanala bağlı | Kanala bağlı |
| YouTube'un kanal başına günlük yükleme/kapak sınırı (kota değil) | "Limited" | "Higher" [sütun eşlemesi TAHMİN] | Denetim değiştirmez | Kanala bağlı | Kanala bağlı |
| Personal OAuth türü (yalnız proje sahibi hesap; doğrulama yok) | Evet | Evet | Evet (proje kendi kanalı için) | İlgisiz | Ortak istemci için uygun değil |
| Varsayılanın üstünde kota | Hayır | Hayır (doğrulama kotayı değiştirmez) | **Evet** | Denetimle | Denetimle (muhtemelen daha kolay [TAHMİN]) |
| Tek ortak istemciyle 100'den çok kullanıcı (OAuth doğrulaması; kanala değil projeye bağlı) | Kendi alan adı + gizlilik politikası + demo videoyla birey de alabilir | İlgisiz | Ayrı süreç, yine gerekir | Ayrı | Aynı |
| Kendi kanalının Analytics/Reporting'i | Evet | Evet | Evet | Bağlı kanallar | Partnerse partner gibi |
| Gelir metrikleri | Kanal kazanıyorsa | Kanal kazanıyorsa | Değişmez | Sistem yönetimli gelir raporları | Partner gibi |
| Content ID, `onBehalfOfContentOwner`, `youtubepartner` | Hayır | Hayır | Hayır | **Evet** | Yalnız partnerse |
| `posts` kaynağı (pilot) | Hayır | Hayır | Hayır | Seçili ortaklar | Seçili ortaklar |
| YPP açık/kapalı | API'de hiçbir şeyi değiştirmez | Aynı | Aynı | Aynı | Aynı |

---

## 4. Para kazanma (YPP) API'yi değiştirir mi

**Açık cevap: hayır, bulunabilen hiçbir belgede değiştirmiyor.**

- Kota, yükleme, kapak ve OAuth belgelerinin hiçbiri YPP'den söz etmiyor [RESMÎ — sessizlik].
  - Kota yalnız Cloud projesine bağlı: varsayılan + denetimle verilen ek.
  - Yükleme ve kapak hakkı kanal özellik kademesine (telefon doğrulaması, kanal geçmişi) bağlı, YPP'ye değil.
- "Para kazanan kanal daha çok kota alır" → **yanlış**. Kota yalnız denetimle artar [RESMÎ] <https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits>.
- Dolaylı bağlantılar:
  - Gelir metrikleri `yt-analytics-monetary.readonly` ister ve ancak kanal para kazanıyorsa veri döner [RESMÎ kapsam; neyin kapıyı açtığı TAHMİN].
  - Sistem yönetimli gelir raporları yalnız içerik sahiplerine [RESMÎ].
  - YPP'ye başvurmak bir "gelişmiş özellik"tir [RESMÎ].
  - **Tek gri nokta:** Shorts'a özel kapak, Studio tarafında 24–25 Temmuz 2026'da YPP üreticilerine açılmaya başladı (Neal Mohan: "rolling out to all YouTube Partner Program creators") [3. TARAF, Tubefilter]; daha geniş erişim "zamanla" [3. TARAF, PPC Land]. Resmî `thumbnails.set` sayfası YPP ya da uygunluk şartı yazmıyor [RESMÎ — sessizlik]. API'nin YPP dışı kanallarda 403 dönüp dönmediği belgede yok [TAHMİN].
- Kanal büyüklüğü ya da yaşı API erişimini doğrudan değiştirmez. Dolaylı olarak kanal geçmişi gelişmiş özellikleri açar; günlük yükleme ve kapak sınırları doğrulamadan sonra yükselir [RESMÎ].
- 16 Kasım 2026'daki "TV'de birlikte izleyen" görüntülenme değişikliği gelire ve YPP uygunluğuna dokunmuyor [RESMÎ].

---

## 5. Kapak (thumbnail)

Kaynaklar: <https://developers.google.com/youtube/v3/docs/thumbnails/set>, <https://developers.google.com/youtube/v3/docs/thumbnails>, <https://support.google.com/youtube/answer/72431> [RESMÎ, 30 Kasım 2026'da yeniden açılıp kontrol edildi].

| Konu | Bilgi |
|---|---|
| Yatay video | Destekleniyor (eskiden beri) |
| Shorts | **3 Kasım 2026'dan beri destekleniyor.** "If called before video processing is complete, the custom thumbnail might not be applied to the Short." Görsel 9:16'ya kırpılır. Kaynağa `shortsAspectRatio` alanı eklendi. |
| Doğru sıra | `videos.insert` → `videos.list?part=processingDetails` ile `processingStatus=succeeded` olana kadar bekle → `thumbnails.set` |
| Kanal şartı | Özel kapak hakkı (telefon doğrulaması; kapak sayfası: "hesap doğrulanmışsa"). Yoksa 403 `forbidden` (kullanıcının özel kapak yükleme izni yok). Aynı `forbidden` kodu "bu videoya kapak ayarlanamıyor" anlamında da gelir; ikisi yalnız açıklama metninden ayrılır [RESMÎ]. |
| Biçim | `image/jpeg`, `image/png` ya da `application/octet-stream` |
| En büyük dosya | **50 MB** (14 Eylül 2026'dan beri; önce 2 MB) |
| Önerilen boyut | Video: 3840×2160 (en az 640 genişlik). Shorts: 2160×3840, 9:16 (en az 640 yükseklik). Kaynak YouTube Yardım (72431); API sayfası boyut önermiyor [RESMÎ]. |
| Yeni boyutlar | 11 Eylül 2026'dan beri `snippet.thumbnails` bazı videolarda `fhd`, `qhd`, `uhd` döndürür |
| Maliyet | ~50 birim, genel kovadan |
| Kapsam | `youtube.upload`, `youtube`, `youtube.force-ssl` ya da `youtubepartner` (biri yeter) |
| Diğer hatalar | 400 `invalidImage`, 400 `mediaBodyRequired`, 404 `videoNotFound`, **429 `uploadRateLimitExceeded`** ("The channel has uploaded too many thumbnails recently" → sonra tekrar dene) |
| Mobil uygulama | Shorts'a resim yüklemek yalnız masaüstü Studio'da; mobilde yalnız videodan kare seçilir [3. TARAF] <https://ppc.land/youtube-ends-2-year-wait-for-shorts-thumbnails-but-blocks-a-b-testing/> (26 Temmuz 2026); resmî kapak sayfası mobilde yalnız video (50 MB) ve podcast (10 MB) sınırı yazıyor, Shorts yok [RESMÎ]. Shorts kapağında A/B testi: PPC Land "yok" diyor, Tubefilter A/B altyapısının Shorts'a geldiğini yazıyor [ÇELİŞKİLİ]. |

**Pratik öneri [TAHMİN]:**
- Kapağı "en iyi çaba" adımı say. 403 gelirse videoyu yine yayınla, YouTube'un otomatik karesini bırak, kullanıcıya "telefonu doğrula / Studio'da kapak hakkını kontrol et" de.
- Kural: "Studio'da elle yapamıyorsan API de yapamaz" [3. TARAF].
- Yanıltıcı kapak (videoda olmayanı vaat eden) spam politikasına aykırı; kapak kaldırılabilir, ihtar gelebilir [RESMÎ] <https://support.google.com/youtube/answer/2801973>.

---

## 6. Kota ve birim maliyetleri

Kaynak: <https://developers.google.com/youtube/v3/determine_quota_cost> [RESMÎ]

**Kovalar (proje başına, varsayılan):**

| Kova | Günlük | Maliyet |
|---|---|---|
| Video yükleme (`videos.insert`) | **100 çağrı** | 1 birim/çağrı, kendi kovasında |
| Arama (`search.list`) | 100 çağrı | 1 birim/çağrı, kendi kovasında |
| `videos.batchGetStats` (3 Haz 2026) | 10.000 birim | 1 birim, kendi kovasında |
| Genel (diğer her şey) | **10.000 birim** | Aşağıdaki tablo |

Kota her gün **Pasifik saatiyle gece yarısı** sıfırlanır [RESMÎ].

**Genel kovadan birim maliyetleri:**

| Metot | Birim |
|---|---|
| `videos.list`, `channels.list`, `playlists.list`, `playlistItems.list`, `comments.list`, `commentThreads.list` | 1 |
| `videos.update`, `channels.update` | 50 |
| **`thumbnails.set`** | **~50** |
| `playlists.insert/update/delete` | 50 |
| `playlistItems.insert/update/delete` | 50 |
| `commentThreads.insert/update`, `comments.insert/update/delete/setModerationStatus` | 50 |
| `captions.list` | 50 |
| `captions.insert` | 400 |
| `captions.update` | 450 |
| `captions.delete` | 50 |
| `captions.download` | 200 (videoda düzenleme yetkisi ister) |
| `liveChatMessages.list` | 5 (`streamList` maliyeti kota sayfasında yazmıyor [TAHMİN: 5]) |

**Varsayılan kotayla günde ne yapılır (hesap) [TAHMİN]:**
- 100 yükleme.
- 50 birimlik yazma işleri (kapak, playlist, yorum) toplamda ~200 adet. Örnek: 100 yükleme + her birine 1 kapak + 1 playlist ekleme = tam 10.000 birim.
- Altyazı pahalı: ~25 `captions.insert` genel kovayı bitirir.

**Kota tarihçesi [RESMÎ, revision_history]:**
- 4 Aralık 2025'e kadar bir yükleme ~1.600 birimdi (günde ~6 yükleme). O tarihte ~100 birime indi.
- 1 Haziran 2026: `videos.insert` ve `search.list` kendi kovalarına geçti.
- "Günde 6 yükleme" diyen yazılar eskidi.

**Kota değil, kanal sınırı: `uploadLimitExceeded`**
- YouTube kanal başına 24 saatte yükleme sayısını sınırlar (masaüstü, mobil, API birlikte). Sayı yayımlanmaz [RESMÎ] <https://support.google.com/youtubecreatorstudio/answer/10383400>.
- Hata metni: "The user has exceeded the number of videos they may upload." [RESMÎ, videos.insert hata listesi]
- Sınır "ülkeye/bölgeye ya da kanal geçmişine göre değişebilir"; topluluk kuralı ihtarları sınırı düşürür; sınıra takılınca "24 saat sonra tekrar dene" [RESMÎ, aynı sayfa].
- Yeni/doğrulanmamış kanallarda günde ~10 civarı olduğu bildiriliyor [3. TARAF] <https://zernio.com/youtube/errors>.
- Kota artışı ya da başka OAuth uygulaması **çözmez** [3. TARAF]; telefon doğrulamasının sınırı yükseltmesi özellik tablosundaki "Higher daily limit" etiketine dayanır [RESMÎ etiket, eşleme TAHMİN].

---

## 7. Denetim (audit)

Kaynak: <https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits>, form <https://support.google.com/youtube/contact/yt_api_form> [RESMÎ]

- **Ne:** projenin API Hizmet Şartları ve Geliştirici Politikalarına uyduğunu kontrol eder; YouTube'a büyük projeleri görme imkânı verir.
- **Ne zaman gerekir:** **yalnız varsayılanın üstünde kota için.** Sayfa: "you don't need an audit to upload `public` or `unlisted` videos within your default quota"; denetimsiz projelerden yüklenenler "aren't restricted to private viewing mode". YouTube yine de "her an, haber vermeden" denetleyebilir; ayrıca dönemsel denetim vardır.
- **Formlar:** ilk denetim / kota artışı · son 12 ayda denetlenmiş projeye ek kota · itiraz (<https://support.google.com/youtube/contact/yt_api_appeals>) · dönemsel denetim · kontrol değişikliği (proje başka şirkete geçerse).
- **Kim başvurabilir:** form "Are you applying:" diye sorar; seçenekler "As an organization…" ve **"As an individual user"** [RESMÎ]. Denetim sayfasının kendisi bireyden söz etmiyor; bilgi formdan. Form şunları da ister:
  - Tam yasal ad ve "kuruluşun yasal adı" (zorunlu alan); üst şirket alanında "If applying as an individual, write "self"" [RESMÎ]
  - Ana web sitesi ve yasal adres, kuruluş büyüklüğü ve türü
  - API istemcisinin nasıl para kazandığı (seçeneklerden biri "Free service (we do not charge users)")
  - İstemci adı ve içinde "YouTube" geçip geçmediği
  - Erişim adresi, **gizlilik politikası adresi (zorunlu)**
  - İstemci herkese açık mı, demo hesap bilgileri
  - Cloud proje numaraları ve beklenen hacim
  - Kanıtlar: gizlilik politikası ekran görüntüsü (YouTube bölümü, Google Gizlilik Politikası bağlantısı, silme politikası), gizlilik bağlantısı görünen ana sayfa, kullanım şartları; gerekirse OAuth akışı ve yükleme ekranı görüntüleri. Yükleme araçları için "static UI screenshots alone are not sufficient": çalışan yükleme betiği ya da uçtan uca ekran kaydı [RESMÎ, form]. Demo hesap yoksa ekran kaydı zorunlu.
  - `videos.insert` / `search.list` için ayrıntılı gerekçe
- **Özet:** şirket kaydı şart değil; pratikte herkese açık web sitesi + gizlilik politikası + kullanım şartları gerekir. Ücret yazmıyor. Süre: "as soon as possible".
- **Süre deneyimleri:** 7–20 günden birkaç aya kadar [3. TARAF] <https://singhamandeep.com/youtube-data-api-quota-increase-audit/>, <https://www.labnol.org/youtube-quota-request-201016>.
- **Sık ret nedenleri:** adda izinsiz "YouTube", kullanım amacıyla uyuşmayan başvuru, aynı iş için birden çok proje, eksik form [3. TARAF].
- **Sonrası:** verilen kota yalnız onaylanan amaç için kullanılır; amaç değişirse yeniden denetim (III.D.3); dönemsel denetim [RESMÎ]. 90 gün üst üste kullanılmayan projenin erişimi ya da kotası kısılabilir (III.D.4) [RESMÎ].

---

## 8. OAuth modelleri

### Temel gerçekler [RESMÎ]

| Durum | Ne olur |
|---|---|
| **Testing** | En çok 100 test kullanıcısı; yetki 7 günde düşer (yalnız ad/e-posta/profil istenirse düşmez) |
| **Production, doğrulanmamış, hassas kapsamlı** | "Doğrulanmamış uygulama" uyarısı (geçilebilir); projenin ömrü boyunca **100 yeni kullanıcı**, sıfırlanmaz |
| **Personal kullanıcı türü** | Yalnız projeyi açan hesap; doğrulama yok, uyarı ekranı yok, kullanıcı sınırı yok, 7 günlük düşme yok; sonradan değiştirilemez [RESMÎ] <https://support.google.com/cloud/answer/15549945> |
| **Doğrulama gerekmeyenler** | Personal modu (tek kullanıcı), sınırlı kitle ("fewer than 100 users"), geliştirme/test/hazırlık, yalnız hizmet hesabı verisi, Workspace içi, yöneticinin güvendiği uygulamalar [RESMÎ] <https://support.google.com/cloud/answer/13464323> |
| **Hassas kapsam doğrulaması** | Sahip olunan alan adında uygulamayı anlatan ana sayfa; aynı alan adında gizlilik politikası; Search Console'da alan adı doğrulaması; tam OAuth akışını gösteren liste dışı YouTube demo videosu; her kapsam için gerekçe (en dar kapsam); uygulamayla uyumlu marka. İnceleme "10 güne kadar". Şirket şartı yazmıyor [RESMÎ] <https://support.google.com/cloud/answer/13464321>, <https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification> |
| **Kısıtlı kapsam** | Ayrıca yıllık güvenlik değerlendirmesi [RESMÎ] <https://support.google.com/cloud/answer/13463073> |

- Doğrulama sayfası "YouTube videosu silme"yi hassas kapsam örneği olarak veriyor [RESMÎ].
- `youtube` ve `youtube.force-ssl` hassas olarak onaylanmış [3. TARAF] <https://discuss.google.dev/t/258705>.
- **`youtube.upload`'ın sınıfı (hassas mı kısıtlı mı) resmî bir sayfada bulunamadı.** Büyük olasılıkla hassas; Cloud Console'daki etikete bakılmalı [TAHMİN].

### Model A — Ortak istemci (uygulama geliştiricisinin tek projesi, bütün kullanıcılar)

| Artı | Eksi |
|---|---|
| Kullanıcı için tek tık: "Google ile giriş" | **Kota ortak:** bütün kullanıcılar toplam günde 100 yükleme, ~200 kapak/playlist yazması. Birkaç kullanıcılı beta bile hemen denetim ister. |
| Tek denetim herkesi kapsar | Hassas kapsamla **OAuth doğrulaması** (alan adı, gizlilik politikası, demo video) ya da 100 kişilik ömür boyu sınır + uyarı ekranı |
| Politika diline uyar: "exactly one (1) API Project for that API Client" (III.D.1.c) | **Yasak riski ortak:** bir kullanıcı spam yüklerse bütün proje askıya alınabilir, herkes aynı anda durur. Politika güvencelerini (kullanıcı kontrolü, gizlilik, iptal, 7 günde silme) geliştirici kurar. |
| | Açık kaynak projede istemci kimliği koda gömülemez: "embed your API Credentials in open source projects" yasak (III.D.1.d) |

### Model B — Kendi istemcini getir (BYO: her kullanıcı kendi Cloud projesini açar)

| Artı | Eksi / risk |
|---|---|
| Her kullanıcının kendi 100 yüklemesi ve 10.000 birimi | Kurulum zahmetli: proje, API'yi açma, izin ekranı, masaüstü istemcisi (yukarıdaki Adım 2) |
| **Personal** kullanıcı türüyle doğrulama, uyarı ekranı ve 7 günlük düşme yok | External + Testing'de bırakılırsa 7 günde bir yeniden giriş; Personal seçilemiyorsa çözüm: doğrulamasız "In production" + uyarıyı geçmek |
| Birinin yasaklanması diğerlerini etkilemez | **Politika gri alanı [TAHMİN]:** politika kullanıcının kendi projesini getirmesinden hiç söz etmiyor. "Aynı iş için birden çok proje açma" yasağı tek bir geliştiricinin kotayı bölmesine yönelik; burada her kullanıcı kendi istemcisinin işletmecisi sayılabilir. |
| Sunucu ve ortak sır yok; kimlik bilgisi paylaşımı yasağına uyar | Her kullanıcının projesi ayrı ayrı denetlenebilir ya da askıya alınabilir |

**Yerleşik örnekler (BYO yaygın):**
- `youtube-upload` (tokland): pakete gömülü `client_secrets.json` Google tarafından iptal edildi; kullanıcılar artık kendi istemcisini açıyor [3. TARAF] <https://github.com/tokland/youtube-upload/issues/306>.
- `youtubeuploader` (porjo): kullanıcı kendi projesinden `client_secrets.json` indirir [3. TARAF] <https://github.com/porjo/youtubeuploader>.
- Postiz (açık kaynak, kendi sunucunda): kullanıcı GCP projesi açar, kendini test kullanıcısı yapar [3. TARAF] <https://docs.postiz.com/providers/youtube>.
- OBS: resmî sürümler OBS'nin doğrulanmış istemcisini derlemeye gömer ve yayımlamaz; başkalarının derlemeleri kendi kimliğini kullanır [3. TARAF] <https://github.com/obsproject/obs-studio/wiki/Using-Custom-OAuth-Credentials>.
- Ticari zamanlayıcılar (Ayrshare, bundle.social, Buffer vb.) tek denetimli istemciyle erişim satar [3. TARAF].

### Şirketsiz, ücretsiz, herkesin kendi bilgisayarına kurduğu uygulama için öneri [TAHMİN]

- **Varsayılan BYO**, adım adım kurulum sihirbazı ve "`client_secret.json` içe aktar" adımıyla. Sihirbaz **Personal** kullanıcı türünü önersin (projeyi kanal sahibi hesapla açmak şartıyla); olmazsa External + In production.
- Exe'ye istemci sırrı gömme.
- En dar kapsam: `youtube.upload`. Altyazı/yorum gerekmedikçe `youtube.force-ssl` isteme.
- Belgede: "her kullanıcı kendi projesinin politika uyumundan sorumludur".
- Ele alınacak durumlar: 7 günlük jeton düşmesi (Testing), `client_user_mismatch` (Personal'da başka hesap), `uploadLimitExceeded` (24 saat sonra dene), kapakta 403, `privacyStatus` gönderilmezse videonun herkese açık olması, 429.

### Şirket olunursa (ileride)

- Tek, doğrulanmış OAuth istemcisine geçilir: hassas kapsam için Google uygulama doğrulaması + kotayı artırmak için YouTube uyum denetimi.
- Hazırlık: YouTube ve Google bölümlü gizlilik politikası, 30 günde silme, kullanım şartları, ana sayfa, izin ekranı ve iptal akışını gösteren ekran kaydı, çalışan demo erişimi. Ürün adında "YouTube" olmaz.
- Denetim onaylanan amaca bağlıdır; yeni amaç = yeni denetim.
- BYO ileri kullanıcılar ve açık kaynak derlemeler için seçenek olarak kalabilir (OBS gibi).

---

## 9. Yasaklanmamak için kurallar

### Kanal tarafı (YouTube politikaları) [RESMÎ]

- **Spam ve aldatıcı uygulamalar** <https://support.google.com/youtube/answer/2801973>:
  - Madde 6: "Using automated tools or AI to churn out high volumes of similar content with minimal changes" yasak. Araç denemek ya da birkaç varyasyon yüklemek serbest.
  - Madde 5: kötüye kullanım tespitini atlatmak için teknik oynama (sesi hızlandırma, ağır filtre, kırpma) yasak.
  - Madde 9: kötü niyetli yanıltıcı başlık ve kapak (clickbait) yasak.
- **Para kazanma politikaları** <https://support.google.com/youtube/answer/1311392> (son güncelleme 15 Temmuz 2025):
  - 15 Temmuz 2025'te "tekrarlayan içerik"in adı **"özgün olmayan içerik" (inauthentic content)** oldu: tekrarlayan, seri üretim, şablonla yapılmış.
  - **Yeniden kullanılan içerik:** anlamlı özgün yorum ya da değişiklik eklenmeden başkasının içeriğini yeniden yayınlamak. Kanalın tamamına uygulanır, asıl üreticinin izni olsa bile.
  - Serbest: eleştirel inceleme, tepki, "başka üreticilerin görüntülerine hikâye ve yorum katarak düzenleme".
  - Serbest değil: "az ya da hiç anlatı olmadan art arda eklenmiş" klipler.
  - **Yayın klibi üreten araç için anlamı:** yorum, bağlam, düzenleme, altyazı eklenmeli. Ham "en iyi anlar" yığını para kazanmayı kaybettirir; yüksek hacimde spam kuralına da takılabilir.
  - 16 Temmuz 2026 açıklamasıyla "özgün olmayan" altına üç grup girdi: şablon/yapay zekâ tekrarları, rahatsız edici içerik, finans/hukuk/sağlık konularında gerçek kişilerin yapay zekâ personaları [3. TARAF] <https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/>.
- **Değiştirilmiş ya da yapay içerik** <https://support.google.com/youtube/answer/14328491>:
  - Gerçekçi, yapay zekâyla üretilmiş ya da değiştirilmiş içerik bildirilmeli. API'de: `status.containsSyntheticMedia`.
  - Bildirim gerekmeyenler: altyazı, renk/ışık düzeltme, büyütme (upscale), ses onarımı, kendi sesini klonlama, yapay zekâyla yazılmış senaryo, başlık ve kapak.
  - Tekrar tekrar bildirmemek: etiket, kaldırma ya da YPP askısı. Bildirim tek başına para kazanmayı ya da erişimi etkilemez.

### API tarafı (Geliştirici Politikaları) [RESMÎ] <https://developers.google.com/youtube/terms/developer-policies>

- **Otomasyon için onay:** kullanıcının "prior specific and express consent" onayı olmadan eylemler otomatikleştirilemez (III.I.2; III.E.3.d: eylemden önce açık onay). "Kullanıcılar yayımlanacak veri üzerinde son kontrole sahip olmalı"; uygulama kullanıcının girdiği değeri izinsiz değiştiremez (III.C.3, III.E.3.d). Yükleme yapan uygulamalarda kullanıcı içeriğinin Topluluk Kurallarına uyduğunu onaylamalı ("you must have them certify…", politika rehberi) [RESMÎ].
  - **Anlamı:** zamanlı/otomatik yükleme hesap başına ve kural başına açık onay + gözden geçirme adımı ister.
- **En az işlev** <https://developers.google.com/youtube/terms/required-minimum-functionality>: kullanıcı başlık (≤100 karakter) ve açıklama (≤5.000 bayt) girebilmeli; herkese açık/gizli/liste dışı seçebilmeli; `<` ve `>` kullanılamaz; çok platformlu uygulamada kullanıcı platformları seçebilmeli; gerektiğinde yüklenecek kanalı seçebilmeli.
- **Veri:**
  - Yetkiyle alınan veri en çok 30 gün tutulur, sonra silinir ya da yenilenir (III.E.4.c); yetkisiz alınan istatistik 30 günden fazla tutulmaz (III.E.4.b).
  - Analytics/Reporting verisi gerektiği kadar tutulabilir, ama yetki 30 günde bir yeniden kontrol edilir (III.E.4.b).
  - Silme talebi en geç 7 günde yerine getirilir (III.E.4.g).
  - Kullanıcı erişimi uygulama içinden geri alırsa jeton hemen programla iptal edilir ve veri **7 gün** içinde silinir; Google güvenlik sayfasından geri alırsa veri **30 gün** içinde silinir (III.D.2).
  - En güncel API verisi gösterilir (III.E.4.f); kaynağın YouTube olduğu belli olur (III.F.2).
  - API verisinden yeni ya da türetilmiş metrik üretmek yasak (III.E.4.h); 1 Haziran 2026'dan beri yalnız **denetlenmiş, analitik amaçlı** geliştiriciler kota başvurusuyla ek metrik/depolama izni isteyebilir (III.L).
- **Zorunlu bildirimler:** Google gizlilik politikasına bağlantı veren gizlilik politikası; YouTube Kullanım Şartlarına bağlantı (kullanıcı kabul eder); erişimi kolayca geri alma yolu.
- **Kimlik bilgileri:** her API istemcisi için tam bir proje; yalnız sana verilen kimliği kullan; üçüncü kişiye verme; açık kaynağa gömme; kimliği gizleme yok (III.D). Askıya alınınca yeni hesap/proje açmak yasak (III.D.6).
- **Marka** <https://developers.google.com/youtube/terms/branding-guidelines>: adda "YouTube" ya da "YT" yok; daha büyük bir uygulamadaki yükleme özelliği için YouTube logosu kullanılabilir (değiştirilmeden, YouTube'a bağlanarak, en baskın öğe olmadan); YouTube'un uygulamayı onayladığı ima edilmez.
- **Kota:** "will not, and will not attempt to, exceed or circumvent use or quota restrictions" (API Hizmet Şartları §15); "Don't create multiple Google Cloud projects for the same API service or use case" (politika rehberi) [RESMÎ]. 429 ve kota hatalarında geri çekilme (backoff); yüklemeleri zamana yay [son öneri TAHMİN].

---

## 10. 2025–2026 değişiklikleri

Kaynak: <https://developers.google.com/youtube/v3/revision_history> [RESMÎ, 30 Kasım 2026'da yeniden kontrol edildi]

| Tarih | Değişiklik |
|---|---|
| 30 Eki 2024 | `status.containsSyntheticMedia` yükleme/güncellemede ayarlanabilir |
| 26 Mar 2025 | Shorts görüntülenmesi her başlatma ve tekrar oynatmada sayılır (31 Mart'tan itibaren) |
| 15 Tem 2025 | Para kazanmada "tekrarlayan" → "özgün olmayan içerik" (politika) |
| 10 Tem 2025 | `mostPopular` listesi Müzik, Film ve Oyun listelerine geçti |
| 4 Ara 2025 | Yükleme maliyeti ~1.600 → ~100 birim |
| 1 Haz 2026 | `videos.insert` ve `search.list` ayrı kota kovalarına geçti (günde 100 çağrı) |
| 3 Haz 2026 | `videos.batchGetStats` (1 birim, kendi kovası) |
| 7 Tem 2026 | `videos` kaynağına `brandPartner` parçası |
| 24–25 Tem 2026 | Studio'da Shorts özel kapağı, önce YPP üreticilerine [3. TARAF] |
| 27 Ağu 2026 | Herkese açık görüntülenme ilk oynatmadan sayılır (uzun video, canlı, Shorts aynı); YPP eşikleri "qualified Shorts views" ve "qualified watch hours" adını aldı |
| 1 Eyl 2026 | `videos.getRating` `youtube.readonly` kabul eder |
| 11 Eyl 2026 | `fhd`, `qhd`, `uhd` kapak boyutları |
| 14 Eyl 2026 | Kapak ve playlist görseli sınırı 2 MB → 50 MB |
| 30 Eyl 2026 | Yorumlarda görsel/GIF (`snippet.imageUrl`; herkese Kasım 2026'da) |
| 15 Eki 2026 | Çocuk alanları güncellemede yalnız istekte gönderilirse değişir |
| **2 Kas 2026** | **Denetimsiz projelerdeki zorla gizli kuralı kalktı;** `privacyStatus` gönderilmezse varsayılan herkese açık |
| **3 Kas 2026** | **`thumbnails.set` Shorts'u destekliyor** (işlendikten sonra); `shortsAspectRatio` |
| 16 Kas 2026 | `posts` kaynağı (yalnız pilot ortaklar, genişlemesi 2027'de planlı); TV'de birlikte izleyenler görüntülenmeye dahil; **`hasPaidProductPlacement` artık varsayılan `false` değil** — ürün yerleştirme yoksa açıkça `false` gönder |

Diğer alanlar:
- **Shorts bayrağı yok.** Kare ya da dikey, en çok 3 dakika → kendiliğinden Shorts (15 Ekim 2024 ve sonrası yüklemeler; resmî sanatçı kanallarında 8 Aralık 2025'ten itibaren) [RESMÎ] <https://support.google.com/youtube/answer/15424877>.
- **Dikkat (yayın klibi için önemli):** 1 dakikadan uzun ve üzerinde etkin telif hakkı talebi (her tür, Content ID dahil) olan Short **dünya çapında engellenir** ve para kazanmaz; talep çözülünce açılır [RESMÎ, aynı sayfa]. Arka planda müzik olan 1–3 dakikalık klipler risklidir.
- Dil alanları: `snippet.defaultLanguage`, `snippet.defaultAudioLanguage`.
- 2025–2026'da puan, altyazı ya da yorum için kullanımdan kaldırma yok; yalnız API'nin hiç döndürmediği alanlar belgeden silindi [RESMÎ].
- Politika değişiklik kaydı: 7 Tem 2025 (istemci kimliği ve kimlik bilgisi rehberi birleştirildi), 4 May ve 1 Haz 2026 (türetilmiş metrik, yalnız analytics) [RESMÎ] <https://developers.google.com/youtube/terms/revision-history>.

---

## 11. Açık kalan sorular [TAHMİN]

1. `youtube.upload` Cloud Console'da hassas mı kısıtlı mı etiketli? (Büyük olasılıkla hassas; Personal modda önemi kalmaz.)
2. Her kullanıcının kendi projesini getirmesi "API istemcisi başına tek proje" kuralıyla nasıl değerlendirilir? Resmî açıklama yok.
3. Doğrulanmamış kanal 15 dakikadan uzun video yüklerse API tam olarak hangi hatayı döner?
4. Kanal kademelerine göre günlük yükleme ve kapak sınırlarının kesin sayıları.
5. YPP dışındaki ya da Studio yayılımı henüz ulaşmamış kanallarda Shorts kapağı API'den 403 mü döner?
6. 2026 için birinci elden, güvenilir denetim süresi (bulunanların hepsi satıcı/blog iddiası).
7. Personal kullanıcı türü YouTube kapsamlarıyla ve marka (Brand) hesabındaki kanallarla sorunsuz çalışıyor mu? Belge kapsam kısıtı yazmıyor; denenmedi.

---

## 12. Ek: başka kanalları takip etmek

Bu bölüm önceki sürümden korunan, hâlâ geçerli bilgilerin özetidir.

| Olay | Yöntem | Seviye | Not |
|---|---|---|---|
| Yeni video | **WebSub push**: `https://pubsubhubbub.appspot.com/subscribe`, `hub.topic=https://www.youtube.com/xml/feeds/videos.xml?channel_id=<KANAL_ID>` | Kimliksiz | Kota yok. Yükleme, başlık ve açıklama değişikliğinde bildirim gelir; silme bildirimi yok [RESMÎ] <https://developers.google.com/youtube/v3/guides/push_notifications>. Abonelik süreli, yenilenmeli [3. TARAF, W3C WebSub]. |
| Yedek | Kanal RSS: `https://www.youtube.com/feeds/videos.xml?channel_id=<KANAL_ID>` | Kimliksiz | Belgelenmemiş [3. TARAF] |
| Son yüklemeler | `channels.list` → `contentDetails.relatedPlaylists.uploads` → `playlistItems.list` (1 birim) | API key | `search.list` bunun için önerilmez [RESMÎ]. Kanal tutamacı için `channels.list?forHandle=@ad` [RESMÎ]. |
| Canlı yayına geçti | Gelen video kimliklerini `videos.list?part=snippet,liveStreamingDetails` ile kontrol: `liveBroadcastContent=live` ya da `actualStartTime` dolu | API key | 1 birim. `search?eventType=live` günde yalnız 100 çağrı [RESMÎ]. |
| Canlı sohbet | `liveChatMessages.streamList` (önerilen) ya da `list` + `pollingIntervalMillis` | Belgede net değil | 5 birim/çağrı. Yayın bitince `activeLiveChatId` kalkar, sohbet okunamaz [RESMÎ]. |
| Yorumlar | `commentThreads.list?videoId=` (+ `searchTerms`) | API key | 1 birim, push yok [RESMÎ] |
| Topluluk gönderileri | Herkese açık resmî API yok (`posts` yalnız pilot ortaklar) | — | Kazıma (InnerTube vb.) politikayla yasak [RESMÎ] |

- **Resmî olmayan yollar:** InnerTube (`youtubei/v1/...`), YouTube.js, yt-dlp, YoutubeExplode. Belgelenmemiş, haber verilmeden değişir; PO Token zorunluluğu 403 ve IP/hesap engeline yol açabilir [3. TARAF] <https://github.com/yt-dlp/yt-dlp/wiki/PO-Token-Guide>. Politikalar kazımayı yasaklar; resmî API ile aynı üründe karıştırmak erişimin askıya alınmasına yol açabilir [RESMÎ / TAHMİN].
- **SDK:** .NET `Google.Apis.YouTube.v3` (NuGet), Python `google-api-python-client`, Node `googleapis`, Go `google.golang.org/api/youtube/v3` [RESMÎ / 3. TARAF]. Her referans sayfasında "Try this API" paneli var [RESMÎ].

---

## Depoda ilgili sayfalar

- [Video Üretim Sistemi](../../Programlama/Yapay-Zeka/video-uretim-sistemi/) — yapay zekâyla video üretip YouTube'a yükleme.
- [Rehberler / YouTube-Oyun](../../Rehberler/YouTube-Oyun/) — YouTube Playables ve oyun kanalı.
- [Yapay-Zeka / kodla-video](../../Programlama/Yapay-Zeka/kodla-video/) — Remotion ile kodla video üretimi.
- [Instagram](../Sosyal-Medya/Instagram.md), [TikTok](../Sosyal-Medya/TikTok.md), [X-Twitter](../Sosyal-Medya/X-Twitter.md), [Threads](../Sosyal-Medya/Threads.md) — aynı klip için diğer platformlar.
- [Google Ads](../Reklam/Google-Ads.md) — aynı Google Cloud ve OAuth altyapısı.
- [Telegram](../Mesajlasma/Telegram.md), [WhatsApp](../Mesajlasma/WhatsApp.md) — bildirim kanalı.

## Kaynaklar

Hepsi 30 Kasım 2026'da açıldı. Google sayfalarında "son güncelleme" tarihi görünmüyor; aksi yazılmadıkça tarih yok.

Resmî — Data API:
- <https://developers.google.com/youtube> — API listesi
- <https://developers.google.com/youtube/v3/revision_history> — değişiklik geçmişi (en yeni kayıt 16 Kasım 2026)
- <https://developers.google.com/youtube/v3/determine_quota_cost> — birim maliyetleri, kovalar
- <https://developers.google.com/youtube/v3/guides/quota_and_compliance_audits> — kota ve denetim
- <https://developers.google.com/youtube/v3/docs/videos/insert> — yükleme, gizlilik varsayılanı, hatalar
- <https://developers.google.com/youtube/v3/docs/videos> — `status`, `processingDetails`, `paidProductPlacementDetails`
- <https://developers.google.com/youtube/v3/docs/thumbnails/set> — kapak yükleme, Shorts, hatalar
- <https://developers.google.com/youtube/v3/docs/thumbnails> — `shortsAspectRatio`, boyutlar
- <https://developers.google.com/youtube/v3/docs/captions/download> — altyazı indirme yetkisi
- <https://developers.google.com/youtube/v3/guides/auth/installed-apps> — masaüstü OAuth (loopback + PKCE)
- <https://developers.google.com/youtube/v3/guides/push_notifications> — WebSub
- <https://developers.google.com/youtube/reporting> — Analytics ve Reporting
- <https://developers.google.com/youtube/partner> — Content ID API

Resmî — politika ve şartlar:
- <https://developers.google.com/youtube/terms/developer-policies> — Geliştirici Politikaları
- <https://developers.google.com/youtube/terms/developer-policies-guide> — politika rehberi
- <https://developers.google.com/youtube/terms/api-services-terms-of-service> — API Hizmet Şartları
- <https://developers.google.com/youtube/terms/required-minimum-functionality> — en az işlev
- <https://developers.google.com/youtube/terms/branding-guidelines> — marka
- <https://developers.google.com/youtube/terms/revision-history> — politika değişiklik kaydı
- <https://support.google.com/youtube/contact/yt_api_form> — denetim formu
- <https://support.google.com/youtube/contact/yt_api_appeals> — itiraz formu

Resmî — Google OAuth:
- <https://developers.google.com/identity/protocols/oauth2> — jeton süreleri, 100 jeton sınırı
- <https://developers.google.com/identity/protocols/oauth2/scopes> — kapsam listesi
- <https://developers.google.com/identity/protocols/oauth2/production-readiness/sensitive-scope-verification> — hassas kapsam doğrulaması
- <https://support.google.com/cloud/answer/15549945> — Testing durumu
- <https://support.google.com/cloud/answer/13464321> — doğrulama şartları
- <https://support.google.com/cloud/answer/13464323> — doğrulama gerekmeyen durumlar
- <https://support.google.com/cloud/answer/13463073> — kısıtlı kapsam güvenlik değerlendirmesi
- <https://support.google.com/cloud/answer/7454865> — doğrulanmamış uygulama ekranı

Resmî — YouTube Yardım:
- <https://support.google.com/youtube/answer/9890437> — özellik kademeleri
- <https://support.google.com/youtube/answer/171664> — telefon doğrulaması
- <https://support.google.com/youtube/answer/72431> — özel kapak
- <https://support.google.com/youtube/answer/71673> — 15 dakikadan uzun video
- <https://support.google.com/youtube/answer/2474026> — canlı yayın şartları
- <https://support.google.com/youtube/answer/2907883> — kodlayıcıyla canlı yayın (ilk açılış 24 saate kadar)
- <https://support.google.com/youtube/answer/15424877> — Shorts süresi ve biçimi
- <https://support.google.com/youtubecreatorstudio/answer/10383400> — kanal başına yükleme sınırı
- <https://support.google.com/youtube/answer/2801973> — spam ve aldatıcı uygulamalar
- <https://support.google.com/youtube/answer/1311392> — para kazanma politikaları (son güncelleme 15 Temmuz 2025)
- <https://support.google.com/youtube/answer/14328491> — değiştirilmiş/yapay içerik

Üçüncü taraf:
- <https://www.tubefilter.com/2026/07/24/youtube-shorts-custom-thumbnails-neal-mohan-feature-update/> — Shorts kapağının Studio'da açılması
- <https://ppc.land/youtube-ends-2-year-wait-for-shorts-thumbnails-but-blocks-a-b-testing/> — mobil kısıt, A/B yok (26 Temmuz 2026)
- <https://www.ayrshare.com/docs/help-center/technical-support/youtube_thumbnail_unverified_channel> — doğrulanmamış kanalda kapak
- <https://zernio.com/youtube/errors> — `uploadLimitExceeded` deneyimleri
- <https://singhamandeep.com/youtube-data-api-quota-increase-audit/> — denetim deneyimi (satıcı sayfası)
- <https://www.labnol.org/youtube-quota-request-201016> — kota başvurusu deneyimi
- <https://discuss.google.dev/t/258705> — kapsam sınıfı (forum)
- <https://github.com/tokland/youtube-upload/issues/306>, <https://github.com/porjo/youtubeuploader>, <https://docs.postiz.com/providers/youtube>, <https://github.com/obsproject/obs-studio/wiki/Using-Custom-OAuth-Credentials> — BYO örnekleri
- <https://techcrunch.com/2026/07/20/youtube-clarifies-policies-around-ai-slop-and-upsetting-videos/> — "özgün olmayan içerik" açıklaması
- <https://github.com/yt-dlp/yt-dlp/wiki/PO-Token-Guide> — PO Token

Eskimiş (karşılaştırma için): <https://www.rapidevelopers.com/api-automations/how-to-automate-youtube-video-uploads-using-the-api> (Mayıs 2026), <https://www.upload-post.com/youtube-api/> (Eylül 2026) — hâlâ "zorla gizli" yazıyor [ÇELİŞKİLİ].

[← Üst klasör](../)
