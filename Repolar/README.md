# Repolar

Karşılaşılan açık kaynak depoların ve araçların **kategorili, repo repo** kataloğu. Her kayıt tek bir Markdown dosyasıdır ve aynı soruları cevaplar (kaynak kodu okunan araçlarda ayrıca "Kaynak koddan: nasıl çalışıyor" bölümü, dosya:satır kaynaklı): ne yapar (örnekle), ne çözer / ne için yazıldı, nasıl çalışır, nasıl kurulur ve kullanılır, ne zaman işe yarar / yaramaz, alternatifleri, lisans ve ücret, projelerle ilgisi, keşif kaynağı ve kaynaklar. Amaç, bir aracı bir kez araştırıp sonra başka işlerde de hatırlayabilmek. Bilgiler resmî README ve sitelerden okunup **[RESMÎ] / [3. TARAF] / [TAHMİN] / [ÇELİŞKİLİ]** etiketleriyle işaretlenir; sosyal medyada araç hakkında söylenenler ayrıca doğrulanır. Her dosyanın başında **yazılma ve son doğrulama tarihi** bulunur; yıldız sayısı, sürüm ve fiyatlar hızla değişir.

## Nasıl kullanılır

1. Aşağıdaki **Kategoriler** tablosundan ilgili klasöre gir; klasör README'si o kategorideki araçları tek tabloda karşılaştırır.
2. Kayıt dosyasında önce **Künye** tablosuna (lisans, ücret, yerel mi) ve "Son doğrulama" tarihine bak.
3. Kullanmadan önce bağlantısı verilen resmî sayfadan lisans ve sürümü yeniden teyit et.
4. Yeni kayıt eklerken `_sablonlar/repo-kaydi.md` şablonunu kopyala; kategori README'sine ve aşağıdaki **Tüm kayıtlar** tablosuna satır ekle.

## Lisans hatırlatması

| Lisans | Kısaca |
|---|---|
| MIT, Apache-2.0, BSD | Serbest; kapalı bir ürüne de alınabilir. Lisans metni ve (Apache'de) değişiklik notu korunur. |
| GPL-3.0 | Kodu alan program da GPL olarak dağıtılmalı; ayrı süreç olarak çağırmak ile koda gömmek farklıdır. |
| AGPL-3.0 | GPL + ağ üzerinden sunulan hizmeti de kapsar; kapalı ürüne ve SaaS'a alınmaz. |
| CC BY 4.0 | Veri / içerik için; atıfla her amaçla kullanılabilir. |
| FSL, "noncommercial", kaynak-açık lisanslar | Açık kaynak değildir; rekabet ya da ticari kullanım yasağı vardır, metni okunmadan ürüne alınmaz. |
| Lisans yok | Varsayılan olarak bütün haklar saklıdır; kod okunabilir ama kopyalanamaz. |

## Kategoriler

| Kategori | İçerik |
|---|---|
| [Video Üretimi](Video-Uretimi/) | Kodla video, yapay zekâ ajanıyla animasyon ve reklam üretimi: Remotion Agent Skills, raea, ReelMimic, Starpop. |
| [Klip Üretimi](Klip-Uretimi/) | Uzun videodan / yayından dikey shorts çıkaran araçlar: OpenShorts, SupoClip, Cutawan, Clips Kitty. |
| [Altyazı](Altyazi/) | Altyazı zamanlama ve eşitleme: FFsubsync. |
| [İndirme Yöneticileri](Indirme-Yoneticileri/) | Dosya, video, torrent ve canlı akış indiricileri: Mister Download Manager, Ghost Downloader 3, N_m3u8DL-RE, Streamlink. |
| [Ses Hizalama](Ses-Hizalama/) | Birden çok kaydı sesinden eşitleme: audalign, syncstart, audio-offset-finder. |
| [Arayüz ve Tasarım Sistemleri](Arayuz-Tasarim-Sistemleri/) | Hazır arayüz bileşen kütüphaneleri: Astryx. |
| [Güvenlik](Guvenlik/) | Sızma testi ve güvenlik otomasyonu: Pentest Agent Suite. |
| [Not ve Bilgi Yönetimi](Not-ve-Bilgi-Yonetimi/) | Notları bağlantılı bilgi tabanına çeviren araçlar: claude-obsidian. |
| [3B Grafik](3B-Grafik/) | 3B motorlar ve sahne üretimi: Crucible. |
| [Harita Verisi](Harita-Verisi/) | Harita ve tarihî sınır veri setleri: Cliopatria, historical-basemaps. |

## Tüm kayıtlar

| Kayıt | Kategori | Lisans | Ücret | Son doğrulama |
|---|---|---|---|---|
| [Remotion Agent Skills](Video-Uretimi/remotion-skills.md) | Video Üretimi | Remotion lisansı | Ücretsiz (büyük şirkete lisans) | 24.11.2026 |
| [raea](Video-Uretimi/raea.md) | Video Üretimi | FSL-1.1-ALv2 | Ücretsiz + ücretli Pro/Team | 24.11.2026 |
| [ReelMimic](Video-Uretimi/reelmimic.md) | Video Üretimi | MIT + Apache-2.0 klasörler | Ücretsiz | 24.11.2026 |
| [Starpop](Video-Uretimi/starpop.md) | Video Üretimi | Kapalı servis | 50 $/ay'dan | 24.11.2026 |
| [OpenShorts](Klip-Uretimi/openshorts.md) | Klip Üretimi | MIT (bulut klasörü ticari) | Ücretsiz / bulut 12 $/ay'dan | 24.11.2026 |
| [SupoClip](Klip-Uretimi/supoclip.md) | Klip Üretimi | Ticari olmayan kaynak lisansı | Ücretsiz (bireysel) / bulut ücretli | 24.11.2026 |
| [Cutawan](Klip-Uretimi/cutawan.md) | Klip Üretimi | MIT | Ücretsiz + API kullanımı | 24.11.2026 |
| [Clips Kitty](Klip-Uretimi/clips-kitty.md) | Klip Üretimi | AGPL-3.0 | Ücretsiz | 24.11.2026 |
| [FFsubsync](Altyazi/ffsubsync.md) | Altyazı | MIT | Ücretsiz | 24.11.2026 |
| [Mister Download Manager](Indirme-Yoneticileri/mister-download-manager.md) | İndirme Yöneticileri | GPL-3.0+ | Ücretsiz | 24.11.2026 |
| [Ghost Downloader 3](Indirme-Yoneticileri/ghost-downloader-3.md) | İndirme Yöneticileri | GPL-3.0 | Ücretsiz | 24.11.2026 |
| [N_m3u8DL-RE](Indirme-Yoneticileri/n-m3u8dl-re.md) | İndirme Yöneticileri | MIT | Ücretsiz | 24.11.2026 |
| [Streamlink](Indirme-Yoneticileri/streamlink.md) | İndirme Yöneticileri | BSD-2-Clause | Ücretsiz | 24.11.2026 |
| [audalign](Ses-Hizalama/audalign.md) | Ses Hizalama | MIT | Ücretsiz | 24.11.2026 |
| [syncstart](Ses-Hizalama/syncstart.md) | Ses Hizalama | MIT | Ücretsiz | 24.11.2026 |
| [audio-offset-finder](Ses-Hizalama/audio-offset-finder.md) | Ses Hizalama | Apache-2.0 | Ücretsiz | 24.11.2026 |
| [Astryx](Arayuz-Tasarim-Sistemleri/astryx.md) | Arayüz ve Tasarım Sistemleri | MIT | Ücretsiz | 24.11.2026 |
| [Pentest Agent Suite](Guvenlik/pentest-agent-suite.md) | Güvenlik | Görünmüyor | Ücretsiz + model kullanımı | 24.11.2026 |
| [claude-obsidian](Not-ve-Bilgi-Yonetimi/claude-obsidian.md) | Not ve Bilgi Yönetimi | MIT | Ücretsiz + model kullanımı | 24.11.2026 |
| [Crucible](3B-Grafik/crucible.md) | 3B Grafik | MIT | Ücretsiz | 24.11.2026 |
| [Cliopatria](Harita-Verisi/cliopatria.md) | Harita Verisi | CC BY 4.0 | Ücretsiz | 24.11.2026 |
| [historical-basemaps](Harita-Verisi/historical-basemaps.md) | Harita Verisi | GPL-3.0 | Ücretsiz | 24.11.2026 |

## İlgili bölümler

- [Yapay Zekâ](../Programlama/Yapay-Zeka/) — kodla video, yerel TTS, görüntü netleştirme gibi konuların uzun araştırmaları.
- [API](../API/) — platform API'leri (araçların bağlandığı servisler için).

---

⌂ [Ana sayfa](../README.md)
