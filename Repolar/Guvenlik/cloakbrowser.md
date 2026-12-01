# CloakBrowser (CloakHQ/CloakBrowser)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/CloakHQ/CloakBrowser](https://github.com/CloakHQ/CloakBrowser) |
| Kategori | Güvenlik (bot tespitinden gizlenen tarayıcı otomasyonu) |
| Lisans | Sarmalayıcı kod MIT; Chromium ikilisi ayrı, kısıtlı ikili lisansı (`BINARY-LICENSE.md`, yeniden dağıtılamaz) |
| Ücret | Ücretsiz anahtar (e-posta kaydı, tek eşzamanlı oturum); fazlası ücretli |
| Yerel mi | Yerel · Python veya Node; ≈200 MB ikili indirme; Linux/macOS/Windows; her açılışta lisans anahtarı |
| Popülerlik | ≈35,1k yıldız (01.12.2026) |

> **Not:** Bu kayıt yalnız aracın ne olduğunu ve risklerini anlatır; bot korumalarını atlatma adımı ya da yapılandırma tarifi içermez.

## Ne yapar

Tarayıcı parmak izi Chromium kaynak kodunda değiştirilmiş bir Chromium sürümü ile bunu süren Python/JS/.NET sarmalayıcısıdır; Playwright ya da Puppeteer yerine kullanılabilir. Amacı, otomasyonla sürülen tarayıcının sitelerin bot tespit sistemlerine gerçek kullanıcı gibi görünmesidir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Gönderi aracı, ücretli anti-bot kazıma servislerine (ZenRows, ScrapingBee) ücretsiz ve kendi sunucunda çalışan bir alternatif olarak, "engellenmeden kazıma" vaadiyle tanıtıyor. [3. TARAF — gönderi] README ise bu servislerle değil, Playwright ve undetected-chromedriver ile karşılaştırma yapıyor ve kendi test sonuçlarını veriyor. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Parmak izi değişiklikleri Chromium C++ kaynağında yapılmış (README'ye göre 108 yama).
- Chromium ikilisi hazır, kapalı bir indirme olarak gelir; yama kaynağının yayımlanıp yayımlanmadığı belirtilmiyor.
- Her açılışta lisans anahtarı ister.
- CAPTCHA çözmez; proxy'yi kullanıcı getirir.
- Yan depolar: CloakBrowser-Manager (≈1k yıldız) ve cloakbrowser-mcp. [RESMÎ — GitHub API]

## Kurulum / kullanım

Bu kayıtta kurulum ve kullanım adımları verilmez (aracın amacı platform korumalarını aşmaktır). Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Tarayıcı parmak izi ve bot tespiti konusunu anlamak; kendi sitesinin bot tespit sisteminin hangi tür otomasyonu yakalayıp yakalamadığını, yetkili bir test kapsamında ölçmek isteyen güvenlik ekipleri. [TAHMİN — genel değerlendirme]
- **İşe yaramaz / sınırlar:**
  - **Platform koşulları:** Bot korumasını aşarak veri toplamak çoğu sitenin kullanım koşullarına aykırıdır; hesap kapatma, IP engeli ve sözleşme ihlali riski doğurur. [TAHMİN — genel değerlendirme]
  - **Hukuki risk:** Kişisel veri içeren sayfaların kazınması KVKK / GDPR kapsamında ayrı bir hukuki dayanak gerektirir; erişim kontrollerini aşmak bazı ülkelerde bilişim suçu olarak değerlendirilebilir. Yerel mevzuat ayrıca kontrol edilmeli. [TAHMİN — genel değerlendirme]
  - **"Tamamen ücretsiz, self-hosted" iddiası kısmen doğru:** ikili kapalıdır, yeniden dağıtılamaz, her açılışta lisans anahtarı ister; ücretsiz anahtar tek eşzamanlı oturumla sınırlıdır. [ÇELİŞKİLİ — gönderi / README]
  - **Güven:** Kapalı bir tarayıcı ikilisini çalıştırmak, o ikilinin ne yaptığını denetleyememek demektir; yama kaynağı yayımlanmış görünmüyor.
  - README, anti-bot korumalı siteler için konut (residential) proxy'si öneriyor; bu ek maliyet ve ayrı bir hukuki/etik değerlendirme gerektirir.

## Alternatifler

- Sitenin resmî API'si — veriye izinli ve kararlı erişim yolu; kazıma yerine her zaman ilk tercih.
- Video/medya indirme için: [İndirme yöneticileri](../Indirme-Yoneticileri/) (ör. yt-dlp tabanlı araçlar).
- Playwright / Puppeteer — standart tarayıcı otomasyonu; gizlenme amacı yok, test otomasyonu için uygun.

## Projelerle ilgisi

Medya üretimi ve yayın işleri için değeri düşük; yükleme ve indirme gereken bir uygulamada platformların resmî API'si ya da yt-dlp gibi yerleşik araçlar tercih edilmeli.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh): [instagram.com/p/DgXbnaGhjaB](https://www.instagram.com/p/DgXbnaGhjaB/); 1.12.2026'da okundu, etkileşim yapılmadı. Gönderide bağlantı yok, yalnız adı geçiyor; depo adla bulundu.

## Kaynaklar

- [CloakBrowser GitHub](https://github.com/CloakHQ/CloakBrowser) — README, `BINARY-LICENSE.md` [RESMÎ]
- GitHub API (01.12.2026): lisans, yıldız, son push 30.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
