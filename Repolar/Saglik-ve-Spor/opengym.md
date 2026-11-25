# openGym (DuarteSantos8/openGym)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/DuarteSantos8/openGym](https://github.com/DuarteSantos8/openGym) |
| Kategori | Sağlık ve spor (kendi sunucunda antrenman ve vücut takibi) |
| Lisans | Kod **AGPL-3.0**. Egzersiz görselleri ve animasyonları AGPL kapsamında **değil**: ayrı bir telif sahibinden yalnız openGym'de kullanım için lisanslı; diğer her kullanım gymvisual.com'dan ayrı lisans ister. Katkılar CLA ile |
| Ücret | Ücretsiz; isteğe bağlı yapay zekâ koçu kendi anahtarınla |
| Yerel mi | Kendi sunucunda (Docker) ya da yalnız telefonda · iOS, Android (APK, Play kapalı test), Apple Watch, Wear OS beta |
| Popülerlik | ≈23,9k yıldız, ≈3,2k çatal (25.11.2026) |

## Ne yapar

Antrenman ve vücut takibi: haftalık program, 5.600'den fazla animasyonlu egzersiz, passkey girişi, çevrimdışı çalışma, cihazlar arası eşitleme; FitNotes / Strong / Hevy ve Apple Health'ten içe aktarma, JSON / CSV dışa aktarma; isteğe bağlı yapay zekâ koçu, MCP sunucusu, imzalı webhook'lar (varsayılan kapalı). [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Antrenman verisinin bir bulut uygulamasında değil kullanıcının kendisinde kalması.

## Nasıl çalışır

Web ön yüzü nginx ile sunulur, `/api` düz `node:http` arka uca gider; veritabanı yok, `./data` altında JSON (`db.json` + yedek); telefon uygulamaları Capacitor ile aynı koddan; docker compose. Varsayılan kurulumda hiçbir yapay zekâ servisine istek gitmez. [RESMÎ — README]

## Kurulum / kullanım

README'deki `docker compose` kurulumu ya da mağaza / APK üzerinden telefon uygulaması. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Verisini kendinde tutmak isteyen sporcu; basit, veritabanısız kendi sunucunda uygulama mimarisi örneği.
- **İşe yaramaz / sınırlar:** AGPL kodu kapalı ürüne ya da MIT projeye alınamaz; egzersiz medyası ayrıca kısıtlı lisanslı, çatallarda bile serbest değil.

## Alternatifler

- Strong, Hevy — kapalı, bulut tabanlı ticari uygulamalar.

## Projelerle ilgisi

Konu dışı. Tanıtım videosunun biçimi örnek alınabilir: konuşan kişi yeşil ekranla kesilip README görüntüsünün önüne konmuş, üstte büyük başlık, altta kelime kelime altyazı ve repo adresi ([yeşil ekran araçları](../Yesil-Ekran-ve-Maskeleme/)).

## Keşif kaynağı

Instagram gönderisi (@marc.kaz), 21.10.2026; gönderideki "14.3k yıldız" eski. 25.11.2026'da okundu.

## Kaynaklar

- [openGym GitHub README](https://github.com/DuarteSantos8/openGym) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/DuarteSantos8/openGym/main/LICENSE) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
