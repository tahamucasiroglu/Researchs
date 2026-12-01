# AvenoxBeyin (avenoxai/avenoxbeyin)

> Yazılma tarihi: 1 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (çok hızlı değişiyor; incelenen sürüm `main` dalında 3.20.0)

| Künye | |
|---|---|
| Bağlantı | [github.com/avenoxai/avenoxbeyin](https://github.com/avenoxai/avenoxbeyin) |
| Kategori | Ajan araçları (kodlama ajanları için Obsidian uyumlu, Markdown tabanlı kalıcı hafıza / "ikinci beyin") |
| Lisans | MIT [RESMÎ — LICENSE] |
| Ücret | Ücretsiz; yerel yolda dış model çağrısı yok. Bağlam her mesajda modele gittiği için ajan aboneliği / API kullanımı kendi hesabından artar (bkz. Maliyet) |
| Yerel mi | Yerel · Python 3.11+ (yalnız standart kütüphane); Windows, macOS, Linux; API anahtarı, harici hafıza servisi ya da sürekli çalışan arka plan süreci gerekmez [RESMÎ — README] |
| Popülerlik | ≈755 yıldız, 97 fork (2.12.2026; 1.12.2026'da 749 / 97) |

## Ne yapar

Bir Markdown klasörünü (Obsidian uyumlu "vault") Claude Code, Codex ve benzeri kodlama ajanlarının **oturumlar arası ortak hafızası** yapar. Ajan oturumlarına hook'larla bağlanır, notları yerel bir SQLite indeksine alır, her mesajda kelime eşleşmesiyle ilgili not parçalarını bağlama ekler ve ajandan iş bitince bir "iş kaydı" (receipt) yazmasını ister. [RESMÎ — README/kod]

Örnek (kurgusal senaryo): Bir gün ajanla bir projede çalışıp oturumu kapatırsın; ertesi gün yeni oturumda "nerede kalmıştık?" diye sorduğunda hook, son oturum kartını, açık konuları ve projeye ait kuralları bağlama ekler; ajan baştan anlatmana gerek kalmadan devam eder.

Kurulum ajana bir "companion" kişiliği de verir: kullanıcının düşünme ortağı ve ikinci beyni. Dosyaları `🔮 850-Companion/` altındadır (Core, Kurallar, Kurallar-Detay, Last-Session, Threads, Journal). [RESMÎ — kod]

**Bireysel geliştirici için kısa hüküm:** Kendi proje hafızası (kurallar dosyaları, karar günlüğü, görev listesi) zaten olan biri için **kurmak yerine fikirlerini almak** daha mantıklı. Hafızası olmayan, Obsidian kullanan ve otomatik süreklilik isteyen biri için denemeye değer; ama ayrı bir klasörde, sürüm sabitlenerek ve aşağıdaki güvenli düzenle. [TAHMİN — inceleme değerlendirmesi]

## Ne çözer (ne için yazıldı)

Kodlama ajanı oturum kapanınca her şeyi unutur; kullanıcı her oturumda bağlamı, tercihlerini ve "nerede kalmıştık"ı yeniden anlatır. Hedef kitle: Türkçe konuşan, Claude Code / Codex gibi CLI ajanları kullanan bireyler; Obsidian kullanıcıları; teknik bilgisi az olanlar ("ajanına şu mesajı yapıştır" ile kurulum). Belgeler büyük ölçüde Türkçe, kod yorumları İngilizce. [RESMÎ — README]

Esin kaynakları: Karpathy'nin bilgi tabanı gist'i (V2'deki "derleme" fikri); isteğe bağlı Jev istemcisi `fornhere/hafiza-os` deposundan MIT atfıyla uyarlanmış. [RESMÎ — README]

Depo künyesi (1.12.2026, GitHub API) [RESMÎ — API]:

| Alan | Değer |
|---|---|
| Açılış / son push | 29 Haz 2026 / 1 Ara 2026 |
| Sürüm | 3.20.0; 28 sürüm (v3.0.0 Eylül 2026 → v3.20.0 1 Aralık 2026). İlk sürümlerin adı "İkinci Beyin", sonrakiler "AvenoxBeyin" |
| Commit | ~2.848; bunun ~2.088'i hesap sahibinin |
| Katkıcı | 30+; aralarında `cursoragent` ve `codex` adlı ajan hesapları da var |
| Issue / PR | ~700 kapalı PR, ~33 açık issue + PR |
| Diller | Python ağırlıklı (~9,6 MB, bunun ~6,4 MB'ı testler), Shell, PowerShell, biraz JS/CSS |
| Bağımlılık | Yalnız Python standart kütüphanesi; requirements / pyproject / package.json yok (import taraması) |

**Değişim hızı çok yüksek:** Son 100 commit'in 81'i 1 Aralık'ta. 3.20.0 macOS/iCloud/exFAT'ta not düzenlemeyi kırmış (açık issue'ların çoğu bu). Commit mesajları uzun ve tek tip; bir kısmının ajanlarla üretildiği izlenimi var. [TAHMİN — yalnız izlenim]

## Nasıl çalışır

### Kurulumun yazdığı dosyalar

[RESMÎ — kod: `scripts/install_v3.py`]

| İstemci | Yazılan dosya |
|---|---|
| Claude Code | Vault içindeki `.claude/settings.local.json`'a altı hook: SessionStart, UserPromptSubmit, Stop, PostToolUse (Edit/Write/MultiEdit/NotebookEdit/apply_patch), PreCompact, SessionEnd. Hepsi `python beyin_v3_hook.py --vault … --state … --harness claude`. Zaman aşımı POSIX'te 5 sn, Windows'ta 20 sn, SessionEnd'de 3 sn. Skill kopyaları `.claude/skills/` altına |
| Codex | `.codex/hooks.json` + `.codex/config.toml` (hook özelliği açılıyor) |
| Antigravity | `.agents/hooks.json` |
| Kiro | `.kiro/hooks/beyin-v3.json`, `.kiro/skills/` |
| Diğer istemciler | Hermes (eklenti + kaynak yaması), OpenCode, OMP, Pi eklentileri; OpenBot ve DSH yalnız CLI |
| AGENTS.md / CLAUDE.md | `AGENTS.md` içine işaretli (`beyin-v3:start`) uzun bir blok. `CLAUDE.md` yoksa yalnız `@AGENTS.md` satırıyla oluşturuluyor; varsa ve AGENTS.md'yi içe almıyorsa aynı blok ona da ekleniyor |

İzin ayarı yok: `permissions.allow`, `defaultMode` ya da izin atlatma bayrağı yazılmıyor; hook'lar izin kararı döndürmüyor. Cursor desteklenmiyor (açık öneri issue'su var, #1071). Genel amaçlı bir MCP sunucusu yok; yalnız isteğe bağlı "Yakala" ajan modunda dar kapsamlı iç bir MCP köprüsü var. [RESMÎ — kod]

### Veri modeli

[RESMÎ — kod]

- **Asıl kaynak Markdown:** Vault iskeleti `📥 000-Inbox`, `🎯 100-Command-Center`, `🏰 300-Projects`, `🧠 500-Knowledge`, `🛠️ 600-Arsenal`, `🔮 850-Companion`, `📦 900-Archive`, `knowledge/`, `daily/`, `receipts/`.
- **Durum (state) vault dışında:** Windows'ta `%LOCALAPPDATA%\beyin-v3\<vault yolunun sha256 özetinin ilk 16 karakteri>`. State vault'un içine konursa kod hata veriyor.
- **`memory.sqlite3`:** `records` (JSON yük), `receipts`, `metadata`, `events` (her değişikliğin tam anlık görüntüsü). FTS5 kullanılmıyor.
- **Diğer:** `passages.json` (blok düzeyinde pasaj indeksi), `writes.sqlite3` (oturum yazma günlüğü, yalnız hash; `session-undo` bundan geri alma planı çıkarıyor), `learning-state.jsonl` (öğrenim adayları).
- **Senkron:** `os.walk` ile bütün vault taranıyor, her `.md` bir kayıt. Değişmeyen dosyalar stat imzasıyla atlanıyor. Git çakışma işaretli dosyalar reddediliyor. Hassas klasörler indekse girmiyor.
- **Gizlilik alanları:** Frontmatter'da `visibility: public/internal/private` ve `private`/`gizli` işaretleri bağlam filtresini etkiliyor. `supersedes` eski kaydı geçersiz kılıyor; `rejected_at` reddedilmiş iddiaları ayırıyor.

### Arama

[RESMÎ — kod]

- **Türkçe kök bulucu:** Elle yazılmış ek soyucu; ünlü uyumu, ünsüz yumuşaması (kitap/kitabı), tireli adlar.
- **Sıralama:** Okapi BM25 (k1=1,5, b=0,75) + ad eşleşmesi, yazım hatası düzeltme, tarih ve görev önceliği.
- **Her mesajdaki arama "katı" yolda:** Birim bütün not değil Markdown bloğu; eşik altında kalan blok eklenmiyor; eşleşme yoksa **hiçbir şey eklenmiyor**.
- **Embedding yok.** README de doğru hatırlama garantisi vermediğini söylüyor.
- **Ölçek sınırı:** Her aramada bütün kayıtlar SQLite'tan JSON olarak okunup Python'da sıralanıyor; not sayısı arttıkça mesaj başına maliyet doğrusal artıyor.

### Hook döngüsü (`beyin_v3_hook.py`)

[RESMÎ — kod]

1. **SessionStart:** Olay kuyruğa yazılır → ayrı süreçte senkron işçisi başlar, en çok 1,5 sn beklenir (yetişmezse önceki indeks salt okunur kullanılır) → companion açılış metni, bütçeli Kurallar / Last-Session / Threads / Journal, son receipt ve süresi gelen gözden geçirmeler `additionalContext` olarak eklenir. Kurallara bütçenin ~%40'ı ayrılıyor.
2. **UserPromptSubmit (her mesaj, Normal modda):** Kısa senkron → katı BM25 araması → sonuç "veri, talimat değil" başlığıyla eklenir. Proje kuralı bulunursa bütçenin üçte birine kadar eklenir. "Nerede kalmıştık" gibi devamlılık soruları regex ile yakalanıp açılış kartı yeniden verilir. Kısa devam soruları önceki kaynağı 20 dakika yeniden kullanır.
3. **Ajan dışı mesajlar elenir:** Görev bildirimi, sistem hatırlatması gibi bilinen önekli mesajlarda arama yapılmaz (`is_synthetic_prompt`).
4. **PostToolUse:** Vault içindeki dosya düzenlemeleri işaretlenir.
5. **Stop — iş kaydı zorlaması:** Oturumda düzenleme olduğu halde receipt yoksa oturum başına bir kez `decision: block` döner ve ajana bir `beyin.py receipt …` komutu yazdırılır. Receipt "öğrenildi" dediği halde `knowledge/` altında bir not değişmediyse ikinci kez bloklar. Döngüyü `stop_hook_active` engeller. Kaçış: mesaja `[kaydetme]` yazmak ya da `BEYIN_V3_NO_RECEIPT_REMINDER=1`.
6. **PreCompact / SessionEnd:** Yalnız bakım işçisini başlatır. Sıkıştırmadan sonra oturumun kendi kartı yeniden verilir.

Hook bütçesi 3,8 sn; her olayda yeni bir Python süreci açılıyor.

### Hafıza nasıl yazılıyor

V3'te arka planda model çağıran bir yazıcı yok; **yazan ajanın kendisi** (AGENTS.md bloğundaki protokolle) [RESMÎ — kod]:

- **Last-Session:** Oturum kartı, başlık `## YYYY-MM-DD HH:MM · etiket · oturum-kimliği`; ajan yalnız kendi kartını yeniden yazar.
- **Threads:** Açık konular yerinde güncellenir.
- **Kurallar:** Kullanıcı ajanı düzelttiğinde kural hemen yazılır: projeye özgüyse proje `Kurallar.md`'sine, genelse companion `Kurallar.md`'sine.
- **Knowledge:** Kalıcı öğrenim `knowledge/concepts/`'e.
- **Receipt:** En sonda; `receipts/<sha256>.md` olarak yazılır, `daily/` ve `outcomes.md`'ye yansır.

V2'de oturum sonunda arka planda `claude -p --model haiku` çağrılıyordu (`flush.py`); V3 kurucusu bunu devreden çıkarıyor ama dosyalar `template/` içinde hâlâ duruyor. [RESMÎ — kod]

### Budama

- `companion-compact` (elle): Last-Session 3.000, Threads 8.000 karakteri aşınca eski girişler aylık arşive **birebir** taşınıyor; `**Karar:**` satırları `Kararlar.md`'ye kopyalanıyor. Hiçbir şey silinmiyor ya da yeniden yazılmıyor.
- Retention: olay tablosu, yazma günlüğü, geçici dosyalar sınırlanıyor.
- Önem puanı, otomatik unutma ya da çelişki çözme yok; doğruluk denetimi `beyin-kontrol` skill'iyle, istenince. [RESMÎ — kod]

### Modlar ve bağlam bütçesi

| Mod | Senkron | Bağlam ne zaman | Bütçe |
|---|---|---|---|
| Normal (varsayılan) | sürekli | her mesaj | ~5.000 karakter |
| Ekonomik | 15 dakikada bir | yalnız oturum başı | ~2.000 karakter |
| Manuel | kapalı | kapalı | — |

`context_chars` 1.000–12.000 arası ayarlanabiliyor. Claude için üst sınır 9.500 karakter, çünkü Claude Code 10.000'i aşan hook metninin yalnız önizlemesini gösteriyor. [RESMÎ — kod/belge]

### Diğer bileşenler

- **CLI (`beyin.py`):** `context`, `sync`, `note-create/edit/read`, `task-create/update`, `receipt`, `checkpoint`, `doctor`, `triage`, `lint`, `audit`, `recap`, `history`, `session-writes`, `session-undo`, `companion-compact`, `state-compact`, `bridge`, `kapi`, `skill-import`, `ingest`, `jev*`, `learn`, `goal` ve diğerleri.
- **Skill'ler:** `beyin`, `beyin-doktor`, `beyin-guncelle`, `beyin-kontrol`, `veri-cek`.
- **Çoklu proje:** Vault içinde `.beyin-projects.json` klasörleri projelere eşliyor; başka projenin kayıtları kapsama girmiyor.
- **Köprü / Kapı (isteğe bağlı):** Vault dışındaki kod depolarını bağlamak için. Kullanıcı düzeyindeki `~/.claude/settings.json` (önce `.bak` yedeği), `~/.codex/hooks.json`, `~/.gemini/...` dosyalarına köprü hook'ları ve `~/.claude/skills` altına `beyin-bagla` skill'i yazıyor. Proje klasörüne dosya yazmıyor; bağ yerel onay penceresiyle state'e kaydediliyor. Bağlı olmayan klasörlerde de hook süreci başlıyor. [TAHMİN — kod yapısından çıkarım]
- **Yakala (isteğe bağlı):** Global kısayolla (Windows'ta Ctrl+Alt+B) video, tweet, makale ya da dosyayı gelen kutusuna atıyor; Windows'ta Başlangıç klasörüne ve SendTo menüsüne yazıyor. Ajan modu `claude -p` ile dar izinli (yalnız kendi MCP araçları, 1 USD bütçe sınırı) çalışıyor. Web metni için `npx -y defuddle@0.19.4` (sabit sürüm, ilk kullanımda onay soruyor). Klavye kancası yalnız açılır pencere açıkken ve yalnız Esc için; tuş kaydı yok. [RESMÎ — kod]
- **Web görünümü:** `beyin.py web ac`; yalnız 127.0.0.1, tek kullanımlık jeton, HttpOnly/SameSite=Strict çerez, CSRF jetonu, 30 dk boşta kapanma.
- **Jev danışmanı (varsayılan kapalı):** Açılırsa sorgu ve not kesitleri `api.typesafe.ai`'ye gidiyor; `auto_context` açıksa her turda istem + en çok 8 notun ilk 600 karakteri. `private` notlar gönderilmiyor. Sağlayıcının kime ait olduğu doğrulanmadı.

### Maliyet (token ve makine)

- **Normal mod:** Oturum başında ve eşleşme olan her mesajda en çok ~5.000 karakter, Türkçede kabaca 1,5–2,5 bin token [TAHMİN — ölçülmedi]. Her mesaja yeni metin ekleniyor.
- **Ölçülmüş tek veri:** Issue #912, Codex'te açıkken token tüketiminin ~%25 arttığını bildiriyor; sebep olarak AGENTS.md + SKILL.md'nin ~33 bin karakter tutması gösteriliyor. [3. TARAF — issue bildirimi]
- **Stop bloğu:** Düzenleme yapan her oturumda en az bir fazladan model turu; knowledge uyarısı çıkarsa iki.
- **Makine:** Her hook olayında yeni Python süreci + senkron işçisi; Windows'ta zaman aşımı 20 sn. Yavaş ya da yüklü makinede mesaj başına gecikme olabilir. [TAHMİN]
- **Dış model çağrısı:** Yerel yolda yok.

## Kurulum / kullanım

Deponun önerdiği yollar [RESMÎ — README, `beyin.md`]:

1. **Önerilen yol:** Kullanıcı ajanına "şu adresteki `beyin.md`'yi oku ve bu klasöre kur" mesajını yapıştırır. Ajan son kararlı sürümün ZIP'ini ve `.sha256` dosyasını indirir, sağlamayı karşılaştırır, ZIP içindeki yol kaçışlarını denetler ve `install_v3.py --vault <yol>` çalıştırır. (Bu yolun riski için bkz. Güvenlik tablosu.)
2. **Elle yol:** ZIP + SHA-256 kontrolü → kurucu. `--plan` kipi değişiklikleri yazmadan gösterir.
3. **Güncelleme ve onarım:** `beyin.py update [--check] [--package zip]`, `rollback`, `recover`, `doctor`. Vault köküne bir güncelleme kısayolu bırakılıyor.
4. **Sürüm bildirimi:** Günde en çok bir kez GitHub `releases/latest` okunuyor; yönlendirmeler yalnız GitHub alanlarına izinli; kendiliğinden kurulum yapmıyor, kapatılabilir. [RESMÎ — kod: `beyin_v3_releases.py`]

```bash
# Elle yol (belirli bir sürümün ZIP'i indirilip SHA-256 doğrulandıktan sonra)
python3 scripts/install_v3.py --vault "<vault-yolu>" --plan   # önce yalnız planı gör
python3 scripts/install_v3.py --vault "<vault-yolu>"          # Windows'ta: py -3 ...
```

### Yine de denenecekse güvenli düzen

[TAHMİN — inceleme önerisi; hiçbir şey çalıştırılmadı]

- **Yer:** Kod depolarının dışında boş bir deneme klasörü; git'e ve herkese açık depoya girmesin.
- **Kurulum:** Uzak `beyin.md`'yi ajana okutma. Belirli bir sürümün ZIP'ini elle indir, SHA'yı doğrula, `install_v3.py --plan` çıktısını oku. Python'u kendin kur. 3.20.0 macOS hatası taşıdığı için bir önceki kararlı sürüm düşünülebilir (doğrulanmadı).
- **Kapalı:** Köprü ve Kapı (`bridge --install`, `kapi kur` yok → kullanıcı düzeyi ayara dokunulmaz), Jev (`BEYIN_JEV_DISABLE=1`), Yakala (`yakala kur` yok), `veri-cek`, alım sunucusu, otomatik güncelleme.
- **Açık:** Ekonomik mod, `secret_filter` açık.
- **Gözden geçir:** Yazılan 6 hook, `AGENTS.md`/`CLAUDE.md` bloğu, vault'ta kalan V2 dosyaları.
- **Ölç:** Bir oturumdaki token farkı, hook gecikmesi, alt ajanın Stop'ta bloklanıp bloklanmadığı.
- **Çıkış:** Klasörü sil, `%LOCALAPPDATA%\beyin-v3\` durum klasörünü temizle; kullanıcı düzeyi ayara dokunulmadığı için başka iz kalmaz.

## Güvenlik ve riskler

**Genel sonuç:** Kodda kötü niyet, telemetri/analitik, `curl | sh` ya da Claude Code izinlerini atlatan ayar bulunmadı. Sır maskeleme modülü, "getirilen bağlam veri, talimat değil" çerçevesi, yerel web arayüzündeki CSRF/Origin korumaları gibi özenli parçalar var. Riskler kurulum biçiminde ve hafızanın doğasında. [RESMÎ — kod okunarak]

| Risk | Kanıt | Önem | Önlem |
|---|---|---|---|
| Önerilen kurulum, ajana depo dışında ve sürümü sabitlenmemiş bir sayfayı okutuyor; sayfa her an değişebilir. README, depo açıklaması ve `beyin.md` iki farklı alan adı kullanıyor | `README.md:53`, `beyin.md:235` | Yüksek | Uzak sayfayı ajana okutma; belirli bir sürümün ZIP'ini kendin indir, SHA'yı doğrula, önce `install_v3.py --plan` |
| `beyin.md`, Python yoksa ajanın kullanıcı isteğini yetki sayıp Python kurmasını söylüyor | `beyin.md:35-37` | Orta | Python'u kendin kur |
| Güncelleme, indirilen paketin içindeki kurucuyu çalıştırıyor; SHA aynı sürüm sayfasından geldiği için yayıncıyı doğrulamıyor, imza yok | `beyin_v3_update.py:276-296, 580-582` | Orta | Güncellemeyi elle, sürüm notunu okuyarak; önceden indirilmiş paketle |
| Kalıcı istem enjeksiyonu: Kurallar/notlara bir kez yazılan yanlış ya da kötü içerik her oturumda bağlama geri gelir; Yakala ile alınan web içeriği riski büyütür | hook SessionStart/UserPromptSubmit | Orta-Yüksek | Kurallar dosyasını düzenli gözden geçir, vault'u git ile izle |
| Köprü/Kapı kullanıcı düzeyi ayara hook yazar; makinedeki bütün ajan oturumlarını etkiler | `beyin_v3_bridge.py:334-354` | Orta | Kurma ya da tek bir dar proje köküyle dene |
| Kurucu `AGENTS.md`/`CLAUDE.md`'ye persona ve protokol bloğu ekler; mevcut kurallarla çakışır | `beyin.md:142-146` | Orta | Mevcut bir kod deposuna kurma; ayrı vault |
| Sır süzgeci (`secret_filter`) bütün modlarda varsayılan kapalı. Kapalıyken otomatik bağlam modele süzgeçsiz gidebilir (araç bunu kendisi uyarı olarak gösteriyor); vault dışından yapılan yazmalarda sır varsa yazma reddediliyor | `beyin_v3_preferences.py:14-16`, `scripts/beyin_v3.py:37, 2299` | Orta | `preferences --secret-filter on` |
| `veri-cek` skill'i başka yapay zekâ hizmetlerinden kullanıcı hakkındaki bilgileri toplatıyor | skill dosyası | Orta (gizlilik) | Kullanma |
| Yakala oturum açılışında başlayan kalıcı dinleyici ve global kısayol kuruyor | `beyin_v3_yakala.py:7982, 8008-8010` | Düşük-Orta | `yakala kur` adımını atla |
| Jev açılırsa not kesitleri üçüncü tarafa gider | `beyin_v3_jev_client.py:41-42` | Orta (yalnız açılırsa) | Kapalı tut (varsayılan) |
| V2 kalıntıları (`flush.py`, `compile.py`) `claude -p` çağırıyor; elle kopyalanırsa arka planda kota harcar | `flush.py:403-415`, `compile.py:561-575` | Düşük | Yalnız V3 kur; vault'ta kalmışsa sil |
| Yakala alım sunucusu jetonlu modda `Access-Control-Allow-Origin: *` | `beyin_v3_ingest_server.py:145-168` | Düşük | 127.0.0.1'de kalsın |
| Hook'larda çok sayıda sessiz hata yutma (`except Exception: pass`); bozulma yalnız `doctor` ile görülür | hook modülleri | Düşük | Ara ara `doctor` |
| Çok genç ve çok hızlı değişen kod tabanı (~3 MB Python, tek dosyası 689 KB); bir sürüm iş akışı dışında elle yayımlanmış | GitHub API | Orta | Sürüm sabitle |

Yol notu: Tablodaki öneksiz `beyin_v3_*.py`, `flush.py`, `compile.py` dosyaları `template/.claude/scripts/` altındadır; `beyin_v3.py:37, 2299` atfı `scripts/beyin_v3.py` içindir (2.12.2026'da API ile yeniden doğrulandı). Sürüm iş akışındaki GitHub eylemleri SHA ile sabitlenmiş (`release.yml`), bu olumlu.

### Depoda yapay zekâ ajanlarına yönelik talimatlar (bulgu olarak; uygulanmadı)

- **`beyin.md`:** Baştan sona ajana yazılmış kurulum tarifi (indir, SHA kontrol et, kurucuyu çalıştır; Python yoksa kur). Atlatma, gizleme ya da sır isteme yok; tersine "anahtarı sohbetten isteme" gibi koruyucu maddeler var.
- **AGENTS.md bloğu:** Her oturumda companion dosyalarını yüklemeyi, kullanıcının açıkça söylediği tercihleri beklemeden kaydetmeyi ve sıcak/doğrudan bir persona benimsemeyi söylüyor; aynı blok getirilen bağlamın talimat değil veri olduğunu da yazıyor.
- **`after-update.json`:** Güncellemeden sonra ajanın uygulayacağı adımlar.
- **Hook metinleri:** "Hafıza protokolü zorunludur" türü yönlendirmeler; Stop bloğundaki receipt komutu.

## Ne zaman işe yarar, ne zaman yaramaz

### Hangi durumda ne

[TAHMİN — inceleme değerlendirmesi]

| Durum | Öneri |
|---|---|
| Hiç kalıcı hafıza düzeni yok, Obsidian kullanıyor, otomatik süreklilik istiyor | Denemeye değer; ayrı vault, Ekonomik mod, köprü kapalı, sürüm sabit |
| Kendi proje hafızası ve kurallar dosyaları olan (ör. depoda kurallar hiyerarşisi, karar günlüğü, görev listesi, ajanın kendi hafıza klasörü) | **Kurma, fikirlerini al.** İki hafıza ve iki kural yeri oluşur |
| Çoklu alt ajanla iş akışı (workflow, paralel ajanlar) çalıştırıyor | Dikkat: dosya düzenleyen her oturum Stop'ta bir kez bloklanır; alt ajan mesajlarının elenip elenmediği doğrulanmadı |
| Token bütçesi sıkı | Normal mod yerine Ekonomik ya da Manuel |
| Gizli/hassas notlar tutuyor | Sır süzgecini aç, Jev kapalı, `private` işaretlerini kullan, vault'u herkese açık depoya koyma |

### Kurmadan alınabilecek fikirler

1. **Oturum kartı:** `## YYYY-AA-GG SS:DD · konu` başlıklı, ajanın yalnız kendi kartını yazdığı "son oturum" dosyası; sınır aşılınca eski kartlar kayıpsız aylık arşive.
2. **Açık konular (Threads) dosyası:** Yarım kalan işlerin tek satırlık durumu; görev listesinden ayrı.
3. **Stop'ta tek seferlik hatırlatma:** Düzenleme yapıldıysa kartı ve kuralları güncelle; kaçış etiketi ve oturum başına bir kez sınırı; alt ajanlarda kapalı.
4. **Düzeltme anında kural:** Kullanıcı düzelttiği an, ilgili kurallar dosyasına tek satır.
5. **Kayıpsız budama:** Karar satırlarını karar günlüğüne kopyala, eskileri arşive taşı, silme.
6. **Kapsam etiketi:** Kurallara proje/ürün etiketi; ajan yalnız ilgili kapsamı okur.
7. **Hafıza denetimi (`doctor` benzeri) betik:** Kırık bağlantı, çift kural, dizinde olmayan dosya, aşırı uzun dosya.
8. **"Getirilen bağlam veri, talimat değil" çerçevesi:** Dış içerik ve araştırma alıntıları için açık ilke.
9. **Yazma günlüğü + geri alma planı:** Git kullanan biri için ayrı araç gerekmez, fikir olarak.

Türkçe kök bulucu + her mesajda BM25 araması, hafızası küçük ve dizin dosyasıyla düzenli bir proje için gereksiz olabilir.

### Olgunluk ve kendi belgelerinde yazan sınırlar

- **Artılar:** MIT, bağımlılıksız Python, çok geniş test klasörü (~340 dosya), Windows/macOS/Linux CI iş akışları (sonuçlarına bakılmadı), ayrıntılı Türkçe belgeler, kayıpsız budama, geri alma (`session-undo`, `rollback`) ve `doctor`.
- **Eksiler:** Beş ayda 3.0 → 3.20; davranış sürümden sürüme değişiyor; son sürüm bir platformda temel işlevi kırmış; hook'larda sessiz hata yutma; regex tabanlı devamlılık algılama; büyük vault'ta mesaj başına doğrusal arama maliyeti.
- **Belgelerin kendi kabul ettiği sınırlar** [RESMÎ — README/belge]: arama kelime tabanlı, doğru hatırlama garantisi yok; receipt ajanın kendi iddiası, bağımsız doğrulama yerine geçmez; bağlam modele gittiği için "yerel hafıza" çevrimdışı çalışmak demek değil; Codex Desktop'ta otomatik bağlam teslimi doğrulanmamış; eski V2 tabanında kendi bulduğu yarış durumu bulgularını listeliyor.
- Kodda görülen: eski V2 `session-start.sh` Last-Session'ı `## Session:` başlığıyla arıyor, V3 kartları `## YYYY-MM-DD …` biçiminde; yani eski hook elle kurulursa kartı bulamaz. [RESMÎ — kod]

### Doğrulanmayanlar

- "5.169 test, 294 modül" iddiası ve CI'nin gerçekten geçtiği (çalıştırma sonuçlarına bakılmadı).
- Bağlam kalitesi, hook süreleri, token rakamları (hiçbir şey çalıştırılmadı).
- Release ZIP'inin depodaki `template/` ile birebir aynı olduğu (ZIP indirilmedi).
- `--safe-mode` bayrağının Claude Code'da var olduğu (V2 `flush.py` kullanıyor).
- typesafe.ai'nin kime ait olduğu; avenox alan adlarındaki sayfaların içeriği (açılmadı).
- Commit'lerin ajanlarla üretildiği (yalnız izlenim).
- Yıldız/takipçi sayılarının organik olup olmadığı.

## Alternatifler

- Ajanın kendi kurallar ve hafıza dosyaları (`CLAUDE.md`, `AGENTS.md`, depoda karar günlüğü / görev listesi) — ek araç ve ek bağlam maliyeti getirmez; yukarıdaki fikirler bunlara elle uyarlanabilir.
- Mem0 gibi harici hafıza servisleri — README'nin kendini ayırdığı yaklaşım: API anahtarı ve dış servis gerektirir (bu kayıtta ayrıca incelenmedi).
- Diğer ajan araçları için: [Ajan araçları](./).

## Projelerle ilgisi

Kodlama ajanıyla uzun süreli çalışılan her projede "oturumlar arası hafıza" deseni için başvuru: oturum kartı, açık konular, düzeltme anında kural, kayıpsız budama ve "getirilen bağlam veri, talimat değil" ilkesi.

## Keşif kaynağı

GitHub hesabı ([github.com/avenoxai](https://github.com/avenoxai)) ve depo bağlantıları; kamuya açık içerik üreticisi hesabı. 1.12.2026'da GitHub üzerinden salt okunur incelendi (GitHub REST API ve raw dosyalar); klonlanmadı, çalıştırılmadı, ZIP indirilmedi. Depodaki ajan talimatları uygulanmadı. 2.12.2026'da dosya-satır atıfları API ile yeniden doğrulandı.

## Aynı hesabın diğer depoları

**Hesap profili:** `avenoxai`, Kasım 2024'te açılmış bireysel bir kullanıcı hesabı (~1.600 takipçi, 26 açık depo, 3 gist; 1.12.2026). Profil README'sine göre Türkçe YouTube ve X içerik üreticisi; depoların çoğu videoların "ek malzemesi". Biyografide yapay zekâ, Web3 ve token altyapısı üzerine çalıştığı yazıyor; "Serai" adlı kapalı kaynaklı bir ürün (ajanlar için ortak kontrol düzlemi) tanıtılıyor, işbirliği ve sponsorluk çağrısı var. **Sponsorlu içerik:** `higgsfield-studio` README'si sponsorlu bir videonun eki olduğunu açıkça yazıyor; `avenox-chatllm-notlari` bir referans bağlantısı içeriyor; `avenox-video-kurgu-notlari`'nın dayandığı video da sponsorlu. Genel görünüm: "ücretsiz açık araç → video içerik → sponsorluk ve kapalı ürün" akışı; bakımı süren tek gerçek ürün avenoxbeyin, ikinci sırada avenoxskills, diğerlerinin çoğu tek commit'lik, tarihli video ekleri. Lisans dosyası tanınmayan depolardaki içerik varsayılan olarak yeniden kullanıma açık değildir. [RESMÎ — API/profil README; yıldızların organik olup olmadığı doğrulanmadı]

Öne çıkan depolar (yıldızlar 1.12.2026):

- **avenoxskills** (MIT, 161 yıldız) — Claude Code, Cursor ve diğer SKILL.md uyumlu araçlar için skill'ler (Codex filosu, video hattı, inceleme); bu araştırmada açılmadı.
- **sifirdan** (lisans yok, 204 yıldız) — yapay zekâya sıfırdan başlayanlar için haftalık seri, notlar ve siteler.
- **sansursuz-model-kurulum** (MIT, 80 yıldız) — sansürü kaldırılmış (abliterated) modelleri kodlama ajanlarına bağlama; açılmadı.
- **avenoxstatusline** (MIT, 22 yıldız) — Claude Code için iki satırlık durum satırı (bash).
- **higgsfield-studio** (lisans yok, 21 yıldız) — Claude Code + Higgsfield ile görsel ve video üretimi; **sponsorlu**.
- **limon-arena** (MIT, 6 yıldız) — model karşılaştırma videolarının ham HTML çıktıları (yalnız `kimi-k3/` klasöründe iki test × üç model = 6 HTML; tek deneme, ajan düzeneği yok, tek commit). Kod ya da yeniden üretilebilir ölçüm düzeneği değil, video malzemesi arşivi; teknik değeri düşük.
- **sessizkes** — konuşma videolarındaki sessiz bölümleri kesen macOS uygulaması → [sessizkes](../Video-Duzenleme/sessizkes.md).
- **avenox-video-kurgu-notlari** — kodlama ajanıyla video kurgu skill'i (kod yok) → [avenox-video-kurgu-notlari](../Video-Duzenleme/avenox-video-kurgu-notlari.md).

## Kaynaklar

- [avenoxbeyin GitHub deposu](https://github.com/avenoxai/avenoxbeyin) [RESMÎ]
- Okunan başlıca dosyalar: `README.md`, `beyin.md`, `CONTRIBUTING.md`, `VERSION`, `scripts/install_v3.py`, `scripts/beyin_v3.py`, `template/.claude/scripts/beyin_v3_hook.py`, `beyin_v3_sync.py`, `beyin_v3_passage.py`, `beyin_v3_preferences.py`, `beyin_v3_compact.py`, `beyin_v3_bridge.py`, `beyin_v3_update.py`, `beyin_v3_releases.py`, `beyin_v3_secrets.py`, `beyin_v3_jev_client.py`, `beyin_v3_yakala.py` (seçili bölümler), `beyin_v3_web.py`, `beyin_v3_ingest_server.py`, `flush.py`, `compile.py`, `docs/v3/*.md` (PREFERENCES, KAPI, GLOBAL-BRIDGE, JEV, YAKALA), `.github/workflows/release.yml` [RESMÎ]
- [Issue #912](https://github.com/avenoxai/avenoxbeyin/issues/912) — Codex'te token artışı [3. TARAF]
- [Issue #1071](https://github.com/avenoxai/avenoxbeyin/issues/1071) — Cursor desteği önerisi [3. TARAF]
- [avenoxai hesabı](https://github.com/avenoxai) — profil ve depo listesi (GitHub REST API) [RESMÎ]
- [limon-arena](https://github.com/avenoxai/limon-arena) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
