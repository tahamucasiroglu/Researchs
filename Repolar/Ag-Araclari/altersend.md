# AlterSend (denislupookov/altersend)

> Yazılma tarihi: 25 Kasım 2026 · Son doğrulama: 25 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/denislupookov/altersend](https://github.com/denislupookov/altersend) |
| Kategori | Ağ araçları (buluta yüklemeden P2P, uçtan uca şifreli dosya gönderme) |
| Lisans | Apache-2.0 |
| Ücret | Ücretsiz |
| Yerel mi | Yerel (cihazdan cihaza) · Windows, macOS, Linux, Android, iOS; alıcı tarayıcıdan da indirebilir |
| Popülerlik | ≈2,3k yıldız (25.11.2026) |

## Ne yapar

Dosyaları bulutta depolamadan cihazlar arasında doğrudan, uçtan uca şifreli gönderir. Hesap gerekmez; README "boyut sınırı yok" diyor (örnek: 500 GB). Alıcı app.altersend.com'dan kurulum yapmadan indirebilir; kendi cihazlarını bir kez eşleştirip sonraki aktarımlarda kod girmeden gönderebilirsin. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Büyük dosyaları bulut kotası olmadan ve üçüncü bir tarafa vermeden aktarmak.

## Nasıl çalışır

[RESMÎ — README]

- Her aktarım için rastgele 32 baytlık anahtar; katılma kodu bunun 64 karakterlik hex hali.
- Eşler koddan türetilen BLAKE2b özetiyle Hyperswarm DHT'de buluşur (genel bootstrap düğümleri).
- Bağlantı Noise ile şifreli; her parça BLAKE2b ile doğrulanıp dosyada kendi ofsetine yazılır.
- Doğrudan bağlantı kurulamazsa (simetrik NAT) varsayılan açık bir röleye düşer; röle şifreli akışı iletir, ayarlardan kapatılabilir. Röle ya da bootstrap'ı kendin barındırma belgesi yok.
- Yığın: Electron, React Native / Expo, Bare, Hyperswarm, Protomux. Yarıda kalan aktarımı sürdürme README'de yok.

## Kurulum / kullanım

Windows (Store / EXE), macOS (DMG / Homebrew), Linux (AppImage, AUR; Flatpak manifestten), Android (Play / APK), iOS (App Store). Geliştirme için Node 20+.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Büyük video arşivlerini ve kayıtları cihazlar arasında taşımak; P2P dosya aktarım tasarımını öğrenmek.
- **İşe yaramaz / sınırlar:** Gömülecek kütüphane ya da belgelenmiş CLI yok; röle varsayılan olarak üçüncü taraf altyapısı.

## Alternatifler

- LocalSend — yerel ağda P2P (lisans bu kayıtta doğrulanmadı).
- Magic Wormhole, croc — komut satırı P2P aktarım.

## Projelerle ilgisi

Büyük dosya indiren / aktaran araçlar için desen: parça başına özet doğrulama ve dosyada ofsete yazma.

## Keşif kaynağı

Instagram gönderisi (@nexttab), 31.10.2026; repo bağlantısı bir yorumda geçiyor. 25.11.2026'da okundu.

## Kaynaklar

- [AlterSend GitHub README](https://raw.githubusercontent.com/denislupookov/altersend/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/denislupookov/altersend/main/LICENSE) [RESMÎ]
- [Commit akışı](https://github.com/denislupookov/altersend/commits/main.atom) — son commit 19.11.2026 [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
