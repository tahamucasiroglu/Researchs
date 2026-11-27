# KuroCat (qianyiai/KuroCat)

> Yazılma tarihi: 27 Kasım 2026 · Son doğrulama: 27 Kasım 2026 · Durum: aktif (çok yeni; repo 21.11.2026'da açılmış)

| Künye | |
|---|---|
| Bağlantı | [github.com/qianyiai/KuroCat](https://github.com/qianyiai/KuroCat) |
| Kategori | Masaüstü araçları (klavye/fareye tepki veren şeffaf masaüstü kedisi, yapay zekâ kodlama ajanı durum göstergesi) |
| Lisans | MIT (bir karakterin görselleri başka bir MIT projesinden türetilmiş) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Windows 7/10/11, macOS 10.15+, Linux (x86_64 / ARM64), Android; kurulum paketi ≈2,4–6,6 MB |
| Popülerlik | ≈1,6k yıldız, ≈230 fork (27.11.2026) |

## Ne yapar

Ekranın üstünde şeffaf, her zaman önde duran küçük bir kedi gösterir; sen klavyeye bastıkça kedi de kendi minik klavyesinde aynı tuşlara basar, fareyi oynattıkça patisini oynatır. 2B ve 3B iki görünüm, 6 kedi ve bir "balina kız" karakteri var. [RESMÎ — README]

Örnek: kod yazarken kedi seninle birlikte "yazar"; bir parola kutusuna geçtiğinde gözlerini kapatır ve tuşları göstermez; yayın yapıyorsan aynı kediyi OBS'e tarayıcı kaynağı olarak şeffaf arka planla eklersin. [RESMÎ — README]

Ek olarak bir yapay zekâ kodlama ajanının (README'de Claude Code, Codex, Cursor vb. sayılıyor) durumunu kediye yansıtır: düşünüyor, kod yazıyor, komut çalıştırıyor, onay bekliyor, hata verdi, bitti. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Bongo Cat tarzı "yazarken eşlik eden masaüstü maskotu" isteğini, yayıncılar için tuş/fare göstergesini ve kodlama ajanının ne yaptığını pencere değiştirmeden görme ihtiyacını tek küçük uygulamada toplar. Hedef kitle: yayıncılar, masaüstü süsü sevenler, ajanla kod yazanlar.

## Nasıl çalışır

[RESMÎ — README, Cargo.toml]

- Yığın: Rust + Tauri v2 (arayüz sistemin WebView'ında, TypeScript). Windows'ta WebView2 gerekir; Windows 7 paketi bu yüzden WebView2'yi içinde taşır ve ≈160–180 MB'tır.
- Tuş ve fare olaylarını **sistem genelinde** dinler: Windows'ta alt seviye giriş kancaları, macOS'ta Erişilebilirlik + Giriş İzleme izinleri, Linux'ta X11 XRecord (Wayland'da evdev'e düşer).
- Parola koruması: Windows ve macOS'ta parola alanı algılanınca tuşlar arayüze iletilmez, kedi gözünü kapatır. Linux ve Android için böyle bir ifade yok.
- OBS: uygulama yerelde `http://127.0.0.1:27421/obs` adresini açar; OBS'e tarayıcı kaynağı olarak eklenince alfa kanallı (yeşil ekransız) görüntü verir.
- MCP sunucusu uygulamanın içinde gömülü, iki kipte: Stdio (`KuroCat --mcp`) ve yerel HTTP (`127.0.0.1:27420/mcp`). Node.js ya da Python gerekmez. 10 araç: kedi listele/oluştur/düzelt/sil/değiştir, ayarları oku/değiştir, ajan durumunu bildir (`set_agent_status`), hareket tetikle.
- Özel kediler bir `cats.json` dosyasında tutulur; elle düzenlenince anında yüklenir.
- SHA-256 doğrulamalı otomatik güncelleme var; yani uygulama ağa çıkar. Telemetri var mı yok mu README'de yazmıyor.

## Kurulum / kullanım

Hazır paketler GitHub Releases'te (Windows `.exe`, macOS `.dmg`, Linux `.deb` / `.AppImage`, Android `.apk`).

```bash
# macOS
brew install --cask qianyiai/tap/kurocat

# Kaynaktan (Node.js 18+, Rust)
git clone https://github.com/qianyiai/KuroCat.git
cd KuroCat   # README'de "cd kurocat" yazıyor; klonlanan klasörün adı KuroCat
npm install
npm run tauri:dev
```

MCP için: kediye sağ tık → MCP'yi aç → yapılandırmayı kopyala → MCP istemcisine yapıştır.

- Windows paketi kod imzalı değil; tarayıcı ve SmartScreen uyarı verir. [RESMÎ — README]
- macOS'ta elle kurulumda `xattr -cr` ile karantina kaldırmak gerekiyor (Homebrew bunu kendisi yapar). [RESMÎ — README]
- Resmî kanallar dört tane: `kurocat.org`, `github.com/qianyiai/KuroCat`, `qianyiai/homebrew-tap` ve Çin için bir Quark bulut diski aynası; `kurocat.net` adresindeki sahte sitenin zararlı olduğundan şüphelenilen bir Windows paketi dağıttığı duyurulmuş. [RESMÎ — SECURITY.md]

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Yayında tuş/fare göstergesi; ajanın durumunu göz ucuyla izlemek; Tauri v2 ile şeffaf, tıklama geçiren pencere ve gömülü MCP sunucusu örneği incelemek.
- **İşe yaramaz / sınırlar:**
  - Uygulama tanım gereği tüm tuş vuruşlarını dinler. "Parola alanında tuşlar iletilmez" iddiası bu kayıtta kod incelenerek doğrulanmadı; parola alanı algılaması her uygulamada çalışmayabilir. [TAHMİN]
  - İmzasız ikili + geniş giriş izni + sahte dağıtım sitesi birleşimi dikkat ister: yalnızca resmî kanaldan indir, SHA-256 özetini karşılaştır.
  - Repo bir haftalık (21.11.2026'da açılmış) ama sürüm numarası 5.1.3; sürüm akışında 24–27.11.2026 arasında 10 sürüm var (ön sürümler dahil), sık kırılma beklenir. Son 20 commit'in 19'u tek hesaptan.
  - Çekirdek seviyesinde hile koruması olan oyunlarda README kancaların oyun öncesi kapatılmasını öneriyor; kapatılmazsa hesap riski olabilir. [TAHMİN]
  - "Hafif", GPU kullanımı, FPS gibi başarım iddiaları için bağımsız ölçüm yok. [TAHMİN]
  - Ana README Çince; İngilizce, Japonca, Korece çevirileri var.
  - Aynı adı taşıyan ayrı bir proje var (`chanke17/KuroCat`, C++/Swift, farklı site); karıştırmamak gerekir.

## Alternatifler

- Bongo Cat (Steam'deki masaüstü sürümü ve türevleri) — aynı fikrin bilinen hâli (lisans bu kayıtta doğrulanmadı).
- chanke17/KuroCat — aynı adlı, yerel (Swift / C++) yazılmış ayrı masaüstü kedisi; GitHub'da MIT olarak işaretli, MCP iddiası yok.
- BongoCat (ayangweb/BongoCat) — çok platformlu benzer masaüstü kedisi; GitHub'da Apache-2.0 olarak işaretli.

## Projelerle ilgisi

Şeffaf, her zaman üstte duran masaüstü bileşeni ya da uygulamanın içine gömülü MCP sunucusu yazılacak projeler için örnek.

## Keşif kaynağı

Instagram gönderisi (@githunt.sh, 26.11.2026); 27.11.2026'da okundu. Gönderideki iddialar (Rust + Tauri v2, parolada göz kapatma, OBS şeffaf kaynak, gömülü MCP, dört platform, ücretsiz ve açık kaynak) README ile örtüşüyor; gönderi metni depo açıklamasıyla neredeyse aynı; gönderi projenin bir haftalık olduğunu, imzasız dağıtıldığını ve sahte site uyarısını söylemiyor.

## Kaynaklar

- [KuroCat GitHub README](https://raw.githubusercontent.com/qianyiai/KuroCat/main/README.md) (Çince; İngilizcesi `README.en.md`) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/qianyiai/KuroCat/main/LICENSE) — MIT [RESMÎ]
- [SECURITY.md](https://raw.githubusercontent.com/qianyiai/KuroCat/main/SECURITY.md) — resmî kanallar ve sahte site duyurusu (26.11.2026) [RESMÎ]
- [src-tauri/Cargo.toml](https://raw.githubusercontent.com/qianyiai/KuroCat/main/src-tauri/Cargo.toml) — Tauri 2, sürüm 5.1.3 [RESMÎ]
- [Commit akışı](https://github.com/qianyiai/KuroCat/commits/main.atom) — son commit 27.11.2026 [RESMÎ]
- [Sürümler](https://github.com/qianyiai/KuroCat/releases.atom) — v5.1.3, 26–27.11.2026 [RESMÎ]
- GitHub API depo bilgisi — açılış 21.11.2026, ≈1,6k yıldız (27.11.2026) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
