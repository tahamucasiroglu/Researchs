# rustyfiles (gelenmedya/rustyfiles)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (genç proje; oluşturulma 07.11.2026; macOS sürümü beta)

| Künye | |
|---|---|
| Bağlantı | [github.com/gelenmedya/rustyfiles](https://github.com/gelenmedya/rustyfiles) |
| Kategori | Masaüstü araçları (Rust ile yazılmış, sekmeli ve çift panelli, donmayan dosya yöneticisi) |
| Lisans | MIT (GPUI fork'u kendi deposunda Zed'in Apache-2.0 lisansında) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Windows 11 (x64, ARM64); macOS 26 beta (Apple silicon ve Intel); Windows 10 test edilmemiş; Linux planlanıyor · kaynaktan derlemek için Rust 1.95+ ve Visual Studio Build Tools |
| Popülerlik | ≈2,3k yıldız (1.12.2026) |

## Ne yapar

Windows Gezgini'nin yerine kullanılabilen bir dosya yöneticisidir: sürüklenip ayrı pencereye alınabilen sekmeler, kaydedilebilen oturumlar, çift panel, ayrıntı/ızgara/liste/sütun görünümleri, önizleme paneli, renk etiketleri, ağ paylaşımları ve FTP. ZIP, 7z, RAR, tar ve ISO arşivlerini klasör gibi açar; ZIP, 7z ve tar içinde düzenleme yapılabilir. Boşluk tuşuyla anında önizleme, toplu yeniden adlandırma, geri al/yinele, istek üzerine klasör boyutu ve treemap ile disk kullanımı sunar. İsteğe bağlı olarak varsayılan dosya yöneticisi (Win+E ve diğer uygulamaların Aç/Kaydet pencereleri dahil) yapılabilir. [RESMÎ — README]

## Ne çözer (ne için yazıldı)

Yavaş bir ağ paylaşımı ya da çok sayıda dosyalı bir klasör açıldığında dosya yöneticisinin donması. Listeleme, simgeler, küçük resimler, sağ tık menüsü ve kopyalamalar pencere iş parçacığının dışında çalışır; README 100.000 dosyalı bir klasörün donmadan açıldığını anlatıyor. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Rust ile sıfırdan yazılmış; Windows arayüzü GPUI (Zed editörünün arayüz çatısı) üzerine kurulu ve GPU/CPU çizim geçişli bir GPUI fork'u kullanıyor.
- macOS uygulaması aynı Rust çekirdeği üzerinde AppKit ile yerel olarak çiziliyor.
- Telemetri yok; yapabildiği ağ bağlantıları ve kapatılmaları gizlilik politikasında listeleniyor.

## Kurulum / kullanım

Windows: [Releases](https://github.com/gelenmedya/rustyfiles/releases/latest) sayfasından `rustyfiles-win-Setup.exe` (yönetici parolası gerekmez). macOS (beta): `rustyfiles-mac.dmg`. Scoop ile:

```powershell
scoop bucket add rustyfiles https://github.com/gelenmedya/scoop-rustyfiles
scoop install rustyfiles/rustyfiles
```

Kaynaktan (Rust 1.95+, VS Build Tools "Desktop development with C++"):

```powershell
git clone https://github.com/gelenmedya/rustyfiles
cd rustyfiles
.\scripts\install.ps1
```

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Çok dosyalı klasörlerle ya da ağ paylaşımlarıyla çalışırken Gezgin'in donmasından şikâyet edenler; sekme, çift panel ve arşiv içinde gezinme isteyenler.
- **İşe yaramaz / sınırlar:**
  - Proje genç (Kasım 2026'da açıldı); README'deki hız rakamları geliştiricinin kendi ölçümü, bağımsız doğrulanmadı. [RESMÎ — README; hız rakamları geliştirici beyanı]
  - Windows yükleyicisi henüz kod imzalı değil (SmartScreen uyarısı verir); her sürüm VirusTotal'da taranıp raporu sürüm notlarına bağlanıyor. macOS sürümü Apple tarafından imzalı ve onaylı. [RESMÎ — README]
  - Windows 11 gerekir, Windows 10 test edilmemiş; macOS sürümü beta ve bazı Windows özellikleri macOS'ta yok; Linux sürümü yok. [RESMÎ — README]
  - Varsayılan dosya yöneticisi yapıldığında kayıt defterine değişiklik yazar; dosyaları kaldırma yapılmadan silinirse diğer uygulamaların Aç/Kaydet pencereleri bozulabilir (README'de geri alma komutu var). [RESMÎ — README]

## Alternatifler

- Windows Gezgini — yerleşik, sekmeli; büyük klasörlerde donma sorunu rustyfiles'ın çıkış noktası.
- Files, Directory Opus, Total Commander gibi Windows dosya yöneticileri — lisans ve ücret durumları bu kayıtta doğrulanmadı.

## Projelerle ilgisi

Genel amaçlı bir masaüstü aracı; GPUI ile Rust masaüstü arayüzü ve iş parçacığını bloklamayan dosya işlemleri için örnek kod tabanı olarak incelenebilir.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DgV8f4whSgp/) (@githunt.sh, kamuya açık içerik üreticisi); 1.12.2026'da okundu; etkileşim yapılmadı. Gönderide bağlantı yok; depo adından bulundu. Gönderideki iddialar (Windows ve macOS için ücretsiz, donmayan; sekmeler, yan yana klasörler, klasör gibi açılan arşivler, anında önizleme) README ile tutarlı.

## Kaynaklar

- [rustyfiles GitHub README](https://github.com/gelenmedya/rustyfiles) (Türkçe README de var) [RESMÎ]
- [LICENSE](https://github.com/gelenmedya/rustyfiles/blob/main/LICENSE) — MIT [RESMÎ]
- [Gizlilik politikası](https://github.com/gelenmedya/rustyfiles/blob/main/PRIVACY.md) — bu kayıtta ayrıca okunmadı [RESMÎ]
- [rustyfiles.com](https://rustyfiles.com) — proje sitesi [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
