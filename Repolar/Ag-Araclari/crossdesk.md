# CrossDesk (kunkundi/crossdesk)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif

| Künye | |
|---|---|
| Bağlantı | [github.com/kunkundi/crossdesk](https://github.com/kunkundi/crossdesk) |
| Kategori | Ağ araçları (uzak masaüstü: masaüstü, tarayıcı, mobil ve terminal istemcili; kendi sunucunda barındırılabilir) |
| Lisans | GPL-3.0-only (GitHub API lisansı "Other" gösteriyor; LICENSE dosyasının başında SPDX satırı var) |
| Ücret | Yazılım ücretsiz (açık kaynak); README genel sunucu için bir ücret ya da kullanım sınırı belirtmiyor (doğrulanmadı), kendi sunucunu kurarsan sunucu maliyeti sana ait |
| Yerel mi | İkisi · varsayılan genel sinyal/röle sunucusu ya da kendi sunucun; yerel ağda doğrudan IP modu bulut gerektirmez · kontrol edilen taraf Windows 10+ x64, macOS 14+, Linux (Ubuntu 20.04+) |
| Popülerlik | ≈8,7k yıldız, ≈930 fork (27.11.2026) |

## Ne yapar

Bir bilgisayarın ekranını başka bir cihazdan görüp klavye ve fareyle yönetmeni sağlar. Örnek: evdeki bilgisayara CrossDesk kurulur, ekranda 9 haneli bir kimlik ve parola görünür; başka bir yerdeki bilgisayarda tarayıcıdan web istemcisi açılır, kimlik ve parola girilir, uzak masaüstü tarayıcı sekmesinde gelir. Kontrol eden tarafta kurulum gerekmez, kontrol edilen tarafta gerekir. [RESMÎ — README]

Ek olarak: çift panelli dosya aktarımı, metin panosu, uzak ses, çoklu ekran, birden çok masaüstünü aynı anda izleyip yöneten "DeskHub" duvarı, terminalden bağlanan CLI ve bir yapay zekâ ajanının uzak bilgisayarı kullanmasını sağlayan MCP sunucusu. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

TeamViewer / AnyDesk türü kapalı kaynaklı uzak masaüstü araçlarına açık kaynaklı, sinyal ve röle sunucusu kendi makinende çalıştırılabilen bir seçenek sunmak. Gözetimsiz erişim (Windows'ta oturum açmadan önce bağlanma, monitörsüz Linux sunucu) ve çok sayıda makineyi tek pencereden yönetme de hedefler arasında. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README, kendi barındırma belgesi, MiniRTC README]

- Aynı geliştiricinin gerçek zamanlı medya kitaplığı MiniRTC üzerine kurulu (ICE / STUN / TURN, SRTP; tarayıcı istemcisiyle WebRTC üzerinden konuşur, ama genel amaçlı bir WebRTC istemcisi değildir); çekirdek C++, arayüz Slint, derleme Xmake.
- Bağlantı: iki uç bir sinyal sunucusuna bağlanır, mümkünse doğrudan P2P kurulur; kurulamazsa TURN rölesi (Coturn) üzerinden gider. Medya SRTP ile şifrelenir.
- Görüntü H.264 / AV1; iki uç da donanım desteği veriyorsa yerel istemcilerde H.265.
- Doğrudan IP modu: aynı yerel ağda ya da VPN'de `IP:port` (varsayılan 52888) ve altı karakterlik parolayla, bulut sinyal sunucusu olmadan bağlanır.
- Güvenilir cihaz kısıtı (varsayılan kapalı): açılırsa parola yetmez, kontrol eden cihazın eşleştirilmiş açık anahtarı da gerekir.
- Kendi barındırma: ayrı `crossdesk-server` deposundaki Docker Compose dosyası sinyal servisi ile Coturn'u çalıştırır; iki uçta da aynı sunucu adresi girilir, bağlantı her zaman WSS'tir ve TLS sertifikasının istemcide güvenilir olması gerekir. Web istemcisi de ayrı bir depodan (`crossdesk-web-client`) barındırılır.
- Kontrol edilebilen taraf yalnız masaüstüdür (Windows, macOS, Linux; geliştirme aşamasındaki HarmonyOS PC istemcisi de); iOS, Android, web, CLI ve MCP yalnız kontrol eder.

## Kurulum / kullanım

Kullanım: kontrol edilecek bilgisayara sürümler sayfasından paket kurulur (`.exe`, `.pkg`, `.deb`); karşı taraf masaüstü istemcisi, mobil uygulama ya da web istemcisinden kimlik + parolayla bağlanır. macOS'ta Ekran Kaydı ve Erişilebilirlik izni istenir.

```bash
# Terminal istemcisi (Node.js 22+; geliştirme aşamasında, salt-okunur başlar)
npm install -g @chunkdash/crossdesk-cli@latest
crossdesk-cli doctor --json
crossdesk-cli 123456789        # 9 haneli cihaz kimliği

# Kendi sunucun (Linux + Docker Compose; compose.yaml ve env.example crossdesk-server sürümlerinden)
cp env.example .env            # IP'ler, portlar, openssl rand -hex 32 ile üretilen gizli anahtarlar
sudo docker compose config -q
sudo docker compose pull
sudo docker compose up -d

# Kaynaktan derleme
git clone --recurse-submodules https://github.com/kunkundi/crossdesk.git
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Kendi bilgisayarlarına uzaktan erişmek; kurulum yapılamayan bir cihazdan tarayıcıyla bağlanmak; monitörsüz sunucu ya da oturum açılmamış Windows makinesine erişmek; birkaç makineyi aynı anda izlemek; yalnız yerel ağda, internetsiz bağlanmak.
- **İşe yaramaz / sınırlar:**
  - Kontrol edilen tarafa mutlaka kurulum gerekir; telefon ve tabletler kontrol edilemez.
  - Varsayılan kullanımda cihaz kaydı, sinyal ve gerektiğinde röle proje sahiplerinin sunucularından geçer. Gizlilik politikasına göre sunucu cihaz kimliği ve doğrulama kayıtlarını, çevrim içi / çevrim dışı zamanlarını, istemci sürümü ve platformunu, cihaz ilişkilerini ve işletim günlüklerini tutar; röle içeriği anlık iletir, oturum kaydı ya da dosya arşivi tutmaz. Kendi sunucunu kursan da istemci sürüm denetimi için projenin sürüm servisine bağlanır. [RESMÎ — PRIVACY.md] Sunucuların konumu ve erişilebilirliği bu kayıtta doğrulanmadı; gizlilik önemliyse kendi sunucunu kurmak ya da doğrudan IP modunu kullanmak gerekir. [TAHMİN]
  - Kendi barındırma tek komutluk değildir: genel IP, açık TCP/UDP portları, TLS sertifikası ve iki uçta ayar ister.
  - Uzak masaüstü aracı doğası gereği tam yetki verir: kimlik + parolayı bilen ekranı, klavyeyi ve dosyaları yönetir. Gözetimsiz erişim ve Windows servisi açıkken zayıf ya da paylaşılmış parola doğrudan risktir; güvenilir cihaz kısıtı varsayılan olarak kapalıdır. MCP ile bir ajana kontrol vermek aynı yetkiyi ajana verir.
  - Bağımsız bir güvenlik denetimine dair bilgi README'de yok. [TAHMİN]
  - Son commit akışındaki 20 commit'in 18'i tek geliştiriciden; README'de kod imzalama için commit atan, inceleyen ve onaylayan olarak tek kişi yazıyor. Depo Kasım 2023'te açılmış, çok hızlı değişiyor (aynı gün içinde birçok commit); HarmonyOS, CLI ve MCP "geliştirme aşamasında" olarak etiketli.
  - Linux'ta çözünürlük değiştirme yalnız X11'de; Wayland / XWayland desteklenmiyor. CLI doğrudan IP, ses, dosya aktarımı ve pano desteklemiyor.
  - Belgelerin bir kısmı (MCP, CLI ayrıntıları, bağlantı ve kimlik taşıma) yalnız Çince.
  - GPL-3.0-only: kodu değiştirip dağıtırsan türev de GPL olmak zorunda; kapalı kaynaklı bir ürüne gömülemez.

## Alternatifler

- RustDesk — en bilinen açık kaynaklı, kendi sunucunda barındırılabilen uzak masaüstü (lisans bu kayıtta doğrulanmadı).
- Apache Guacamole — sunucuya kurulan, tarayıcıdan RDP / VNC / SSH açan ağ geçidi; istemci kurulumu gerekmez (lisans bu kayıtta doğrulanmadı).
- TeamViewer, AnyDesk — kapalı kaynaklı ticari ürünler; kişisel kullanımda ücretsiz katman, ticari kullanımda ücretli.

## Projelerle ilgisi

Uzaktaki bir makineyi elle ya da bir yapay zekâ ajanıyla yönetmek gereken işlerde ve WebRTC tabanlı ekran aktarımı (sinyal + TURN) tasarımını öğrenmek için örnek olur.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh, 25.11.2026); 27.11.2026'da okundu. Gönderideki iddialar (ücretsiz, açık kaynak, tarayıcıdan kontrol, kendi sunucunda barındırma) README ile örtüşüyor; "kurulum gerekmez" yalnız kontrol eden taraf için doğru, kontrol edilen bilgisayara kurulum şart.

## Kaynaklar

- [CrossDesk GitHub README](https://raw.githubusercontent.com/kunkundi/crossdesk/mcp/README.md) (varsayılan dal `mcp`) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/kunkundi/crossdesk/mcp/LICENSE) — GPL-3.0-only [RESMÎ]
- [Kendi barındırma belgesi](https://raw.githubusercontent.com/kunkundi/crossdesk/mcp/docs/SELF_HOSTING_EN.md) [RESMÎ]
- [Gizlilik politikası](https://raw.githubusercontent.com/kunkundi/crossdesk/mcp/PRIVACY.md) [RESMÎ]
- [MiniRTC README](https://github.com/kunkundi/minirtc) — CrossDesk'in üzerine kurulduğu medya kitaplığı [RESMÎ]
- [Commit akışı](https://github.com/kunkundi/crossdesk/commits/mcp.atom) — son commit 27.11.2026 [RESMÎ]
- [Sürümler](https://github.com/kunkundi/crossdesk/releases) — son sürüm v1.7.7 (23.11.2026) [RESMÎ]
- [Sunucu deposu](https://github.com/kunkundi/crossdesk-server) · [Web istemcisi deposu](https://github.com/kunkundi/crossdesk-web-client) — bu kayıtta ayrıca incelenmedi [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
