# AgentTrail (sodiumsun/agenttrail)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 1 Aralık 2026 · Durum: aktif (son push 06.11.2026)

| Künye | |
|---|---|
| Bağlantı | [github.com/sodiumsun/agenttrail](https://github.com/sodiumsun/agenttrail) |
| Kategori | Ajan araçları (kodlama ajanlarının proje üzerinde ne yaptığını canlı haritada gösteren yerel gözlem panosu) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · 127.0.0.1'e bağlanır; hesap, telemetri, bulut ve model çağrısı yok · Node.js 20+ ve yerel bir proje klasörü |
| Popülerlik | ≈1,1k yıldız (1.12.2026) |

## Ne yapar

Projenin canlı bir haritasını çizer ve kodlama ajanlarının (Claude Code, Codex) onun neresinde çalıştığını tek tarayıcı sekmesinde gösterir: hangi bölüm değişiyor, her oturum hangi görevleri bildirdi, şu anda hangi araç çağrısını yapıyor. Birkaç terminal penceresinden parça parça takip etmek yerine tek ekranda görürsün. [RESMÎ — README]

Örnek (kurgusal senaryo): bir depoda iki Claude Code oturumu ve bir Codex oturumu açıkken `npx agenttrail` çalıştırırsın; her oturum bir "çalışma kartı" olarak görünür, dokunulan dosyalar harita üzerinde yanar, `PLAN.md` varsa bileşenlerin ilerlemesi de işlenir.

## Ne çözer (ne için yazıldı)

Birden çok ajanla çalışırken ajanın söylediği iş ile gerçekte düzenlediği kodu ilişkilendirmek zordur. AgentTrail yerel dosyaları, planı ve ajanların yerel günlüklerini okuyup kanıt olarak gösterir. Ajan çalıştırmaz, iş atamaz, bir görevin bittiğine karar vermez. [RESMÎ — README]

## Nasıl çalışır

[RESMÎ — README]

- Claude Code (`~/.claude/projects`) ve Codex (`~/.codex/sessions`) yerel günlüklerini ve git'i salt okunur izler; isteğe bağlı Claude Code hook'larıyla olaylar anında gelir.
- Plan yoksa harita git'ten (dallar, worktree'ler, commit'ler) çıkarılır; `PLAN.md` kuralıyla bileşen, görev ve bağımlılık tanımlanınca gerçek ilerleme gösterilir.
- Başka ajanlar olaylarını panoya kendisi gönderebilir; Cursor gibi araçlar için yalnız dosya değişiklikleri görünür.
- Son iki saatte dokunulan günlükleri ve her birinin en fazla son 2 MiB'ını okur; bulutta çalışan, makinede günlüğü olmayan oturumları göremez.
- Bağımlılıksız bir Node süreci ve statik bir sayfadan oluşur; son etkinlikleri `~/.agenttrail` altına kaydeder.

## Kurulum / kullanım

```bash
cd proje-klasoru
npx agenttrail          # harita localhost:5330'da açılır (doluysa sonraki boş port)
npx agenttrail init     # isteğe bağlı: PLAN.md, ajan talimatları ve hook kurulumu
```

İzleme depoyu değiştirmez; `init` ise `CLAUDE.md`/`AGENTS.md`'ye kural ekler, başlangıç planı oluşturur, `.claude/settings.local.json`'a hook önerir ve `.gitignore`'a `.agenttrail/` ekler. [RESMÎ — README]

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Aynı depoda birden çok kodlama ajanı çalıştırırken kimin neye dokunduğunu izlemek; planla gerçek dosya değişikliklerini yan yana görmek.
- **İşe yaramaz / sınırlar:**
  - Windows test edilmemiş; otomatik denetimler yalnız Linux ve macOS'ta çalışıyor. [RESMÎ — README]
  - Ajan günlük biçimleri sürümler arasında değişebilir; Codex planları günlükte nadiren yer aldığı için çoğu zaman "bilinmiyor" görünür. [RESMÎ — README]
  - "Görev bitti" yalnız ajanın bildirdiği durumdur, işin gerçekten tamamlandığını kanıtlamaz; token faturalama ve tam model izi yok. [RESMÎ — README]
  - Çalışma kartları kısaltılmış komut metni ve arama terimleri gösterebilir; ekran kaydı paylaşmadan önce gözden geçirilmelidir. [RESMÎ — README]
  - Gönderinin altındaki bir yorumda başka bir ürünün kopyası olduğu öne sürülmüş; doğrulanmadı. [3. TARAF — gönderi yorumu]

## Alternatifler

- [Coucou](coucou.md) — kodlama ajanlarının ne yaptığını ekranın üst kenarında gösterip izinleri oradan onaylatan uygulama (kod MIT).
- [Opik](opik.md) — LLM uygulamaları ve ajanlar için iz ağacı ve değerlendirme platformu (Apache-2.0); kod haritası değil, çağrı izi odaklı.
- [PI-Desktop](pi-desktop.md) — kodlama ajanı oturumlarını tek pencerede toplayan masaüstü çalışma alanı (LGPL-3.0).

## Projelerle ilgisi

Birden çok kodlama ajanıyla geliştirilen herhangi bir projede ajanların depoda neye dokunduğunu yerelde ve salt okunur izlemek için kullanılabilir.

## Keşif kaynağı

[Instagram gönderisi](https://www.instagram.com/p/DeRukVeytFt/) (@github_dev, kamuya açık içerik üreticisi), gönderi tarihi 9 Ekim; 1.12.2026'da okundu; etkileşim yapılmadı. Gönderideki yerellik iddiası README ile tutarlı.

## Kaynaklar

- [AgentTrail GitHub README](https://github.com/sodiumsun/agenttrail) [RESMÎ]
- [LICENSE](https://github.com/sodiumsun/agenttrail/blob/main/LICENSE) — MIT [RESMÎ]
- [npm paketi](https://www.npmjs.com/package/agenttrail) [RESMÎ]
- [Gözlemlenebilirlik ve yerel veri](https://github.com/sodiumsun/agenttrail/blob/main/docs/OBSERVABILITY.md) — bu kayıtta ayrıca okunmadı [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
