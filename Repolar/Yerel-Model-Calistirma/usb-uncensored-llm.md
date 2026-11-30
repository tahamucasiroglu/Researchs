# USB-Uncensored-LLM (techjarves/USB-Uncensored-LLM)

> Yazılma tarihi: 30 Kasım 2026 · Son doğrulama: 30 Kasım 2026 · Durum: **kullanımdan kaldırıldı (deprecated)** — README, yerine [Uncensored-Local-Studio](https://github.com/techjarves/Uncensored-Local-Studio)'yu gösteriyor

| Künye | |
|---|---|
| Bağlantı | [github.com/techjarves/USB-Uncensored-LLM](https://github.com/techjarves/USB-Uncensored-LLM) |
| Kategori | Yerel model çalıştırma (taşınabilir sohbet paketi: kurulum betikleri + Ollama + web arayüzü) |
| Lisans | **Lisans dosyası yok** (GitHub API `license: null`; README'de lisans cümlesi yok) → kodu kopyalama / yeniden kullanma hakkı verilmemiş sayılır. Modeller kendi taban lisanslarında (aşağıda) |
| Ücret | Ücretsiz |
| Yerel mi | Yerel · Windows, macOS, Linux, Android (Termux); işlemci (AVX), CUDA, Metal; 8–16 GB RAM, ≥8 GB disk |
| Popülerlik | ≈2,1k yıldız, 534 çatal, 37 açık sorun; açılış 14.04.2026, son push 14.11.2026 |

## Ne yapar

USB belleğe ya da diske kurulan, kurulumdan sonra internetsiz çalışan bir sohbet ortamı: işletim sistemine göre `install` betiği Ollama'yı indirir, seçilen GGUF modelleri Hugging Face'ten çeker ve `ollama create` ile içe aktarır; `start` betiği Ollama'yı ve 3333 numaralı portta bir Python sunucusunu (tek dosyalık HTML sohbet arayüzü + Ollama vekili) başlatır, sohbet geçmişini `Shared/chat_data` altında düz JSON olarak tutar. Modeller işletim sistemleri arasında paylaşılır. [RESMÎ — README, betikler]

## Ne çözer (ne için yazıldı)

Kurulumsuz, taşınabilir, gizlilik odaklı "sansürsüz" yerel sohbet: hazır model kataloğu ve tek tıkla başlatma.

## Nasıl çalışır

Kendi çalıştırıcısı yok; var olan araçların paketlenmesi. [RESMÎ — betikler]

- **Motor:** Ollama'nın resmî GitHub sürümü, **`releases/latest`** adresinden (sürüm sabitlenmemiş), `ollama-windows.exe` diye yeniden adlandırılıyor. README "özel derlenmiş Ollama" diyor; Windows ve Linux betiği ise resmî zip'i indiriyor [ÇELİŞKİLİ].
- **Modeller** (`Shared/config/models.json`, hepsi Q4_K_M GGUF, HF `resolve/main` adresleri): Gemma 2 2B abliterated (bartowski), Gemma 4 E4B "ultra uncensored heretic" (llmfan46), Qwen 3.5 9B "Uncensored Aggressive" (HauhauCS), NemoMix Unleashed 12B, Dolphin 2.9 Llama 3 8B, Phi-3.5 Mini; Android için SmolLM2 1.7B uncensored, Qwen2.5 1.5B. Ayrıca kullanıcının yazdığı herhangi bir `.gguf` adresi.
- **Sunucu:** `Shared/chat_server.py` (standart kütüphane `http.server`), `/api/chats`, `/api/settings`, `/api/stats`, `/ollama/*` vekili.

## Güvenlik bulguları (kaynak okundu, çalıştırılmadı)

| Bulgu | Ayrıntı |
|---|---|
| İndirmelerde doğrulama yok | Ollama arşivi ve modeller için SHA-256 / imza denetimi yok; yalnız en küçük boyut (ve Linux'ta ELF imzası) bakılıyor. Windows'ta bütün indirmeler `curl.exe -L --ssl-no-revoke` (sertifika iptal denetimi kapalı) |
| Sabitlenmemiş sürüm | Ollama her kurulumda "latest"; hangi sürümün kurulduğu kaydedilmiyor |
| `eval` | Linux betiği `config_query.py` çıktısını `eval` ile çalıştırıyor (yapılandırma dosyası güvenilir kabul ediliyor) |
| Ağa açık, kimliksiz sunucu | `chat_server.py` `0.0.0.0:3333`'e bağlanıyor (aynı ağdaki telefonlar için bilerek), **kimlik doğrulama yok**, `Access-Control-Allow-Origin: *` |
| Ollama API'si ağa açılıyor | `/ollama/*` vekili her yolu izin listesi olmadan Ollama'ya iletiyor → ağdaki biri model indirebilir / silebilir |
| Yol aşma (path traversal) | Statik dosya denetimi `normpath` + `startswith` ile yapılıyor ve baştaki `../`'yu engellemiyor; ham istemciyle klasör dışındaki dosyalar okunabilir [TAHMİN — kod okumasından, denenmedi] |
| Düz metin geçmiş | Sohbetler şifresiz JSON; günlükte istemci IP'si ve donanım bilgisi |
| Boyut sınırı yok | İstek gövdesi sınırsız okunuyor, bağlantı başına iş parçacığı |
| İyi taraf | `subprocess` / `os.system` / `eval` (Python'da) yok; yönetici yetkisi, kayıt defteri, PATH ya da servis değişikliği yok |

Not: halka açık Wi-Fi'de ya da paylaşılan ağda bu sunucu açıkken sohbetler ve Ollama, ağdaki herkese açıktır.

## Modellerin lisansı

Kurulum betikleri ağırlıkları dağıtmıyor, kullanıcıya indirtiyor. "Abliterated / uncensored" türevler taban modelin lisansını taşır [TAHMİN — her türevin model kartı ayrıca açılmadı]:

| Model | Taban lisans (genel bilgi, bu kayıtta doğrulanmadı) |
|---|---|
| Gemma 2 / Gemma 4 türevleri | Gemma Terms of Use (kullanım kısıtları politikası) |
| Qwen 3.5 9B türevi | Qwen ailesi, çoğunlukla Apache-2.0 |
| Dolphin 2.9 Llama 3 8B | Meta Llama 3 Community License |
| NemoMix Unleashed 12B | Mistral Nemo tabanlı birleştirme; birleştirilen modellerin lisansları |
| Phi-3.5 Mini | MIT |

## Kurulum / kullanım

Windows `Windows/install.bat` → `start-fast-chat.bat`; macOS `install.command` → `start.command`; Linux `bash Linux/install.sh` → `start.sh`; Android Termux. Bu kayıt için çalıştırılmadı.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** USB'den taşınabilir Ollama düzeni fikri (`OLLAMA_MODELS`'i taşınabilir klasöre yönlendirme, modelleri işletim sistemleri arasında paylaşma).
- **İşe yaramaz / sınırlar:** depo kullanımdan kaldırıldı; lisansı olmadığı için kodu ürüne alınamaz; indirme zinciri doğrulamasız; sunucusu güvenli değil; yeni bir çalıştırıcı ya da teknik sunmuyor (Ollama + GGUF + basit HTML). "Sansürsüz" modeller kullanım politikası ve içerik güvenliği açısından ayrı risk taşır.

## Alternatifler

- Halefi **Uncensored-Local-Studio** (MIT; llama.cpp sunucusu + stable-diffusion.cpp + whisper.cpp + Kokoro; varsayılan yalnız yerel makineden bağlantı, `UAIS_HOST=0.0.0.0` ile ağa açılır) — kayıt için ayrıca incelenmedi.
- Ollama, llama.cpp (`llama-server`), KoboldCpp, LM Studio, Jan — kendi taşınabilir kipleri olan doğrudan araçlar.
- [Hob](hob.md), [openset-llm](openset-llm.md) — bu kategorideki diğer kayıtlar.

## Projelerle ilgisi

Yerel dil modeli kullanan bir masaüstü programı için yeni bir şey getirmiyor: OpenAI uyumlu yerel sunucuya (Ollama, llama.cpp, LM Studio…) bağlanan bir program bunu zaten kapsar. Alınabilecek ders olumsuz yönde: indirilen ikili ve ağırlıklar sabit sürüm + SHA-256 ile doğrulanmalı, yerel sunucu `127.0.0.1`'e bağlanmalı, vekil izin listesiyle sınırlanmalı.

## Keşif kaynağı

Bir geliştiricinin inceleme isteği, 30.11.2026.

## Kaynaklar

- [README](https://raw.githubusercontent.com/techjarves/USB-Uncensored-LLM/main/README.md) [RESMÎ]
- [Windows/install-core.ps1](https://raw.githubusercontent.com/techjarves/USB-Uncensored-LLM/main/Windows/install-core.ps1), [Linux/install.sh](https://raw.githubusercontent.com/techjarves/USB-Uncensored-LLM/main/Linux/install.sh) [RESMÎ]
- [Shared/chat_server.py](https://raw.githubusercontent.com/techjarves/USB-Uncensored-LLM/main/Shared/chat_server.py), [Shared/config/models.json](https://raw.githubusercontent.com/techjarves/USB-Uncensored-LLM/main/Shared/config/models.json) [RESMÎ]
- [GitHub API: depo bilgisi](https://api.github.com/repos/techjarves/USB-Uncensored-LLM) [RESMÎ]
- [Uncensored-Local-Studio README](https://raw.githubusercontent.com/techjarves/Uncensored-Local-Studio/main/README.md) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
