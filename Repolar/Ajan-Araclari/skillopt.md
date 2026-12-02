# SkillOpt (microsoft/SkillOpt)

> Yazılma tarihi: 2 Aralık 2026 · Son doğrulama: 2 Aralık 2026 · Durum: aktif (araştırma projesi)

| Künye | |
|---|---|
| Bağlantı | [github.com/microsoft/SkillOpt](https://github.com/microsoft/SkillOpt) · [Proje sayfası](https://microsoft.github.io/SkillOpt/) · [Makale (arXiv:2605.23904)](https://arxiv.org/abs/2605.23904) |
| Kategori | Ajan araçları (ajan becerisini — Markdown dosyasını — eğitilebilir parametre gibi optimize etme) |
| Lisans | MIT |
| Ücret | Ücretsiz; eğitim sırasındaki tüm model çağrıları kendi API hesabından (ya da yerel sunucudan) |
| Yerel mi | Optimizasyon döngüsü yerelde (Python 3.10+); hedef ve optimizer modeller barındırılan API, yerel sunucu ya da kurulu ajan CLI'ı (Codex, Claude Code, Cursor, Copilot) |
| Popülerlik | ≈19,5k yıldız, ≈1,9k fork (02.12.2026) |

## Ne yapar

Bir yapay zekâ ajanının "beceri" (skill) dosyasını elle yazmak yerine, sinir ağı eğitir gibi veriyle eğitir: model ağırlıklarına dokunmadan, yalnızca Markdown beceri metnini adım adım düzenleyip doğrulama kümesinde gerçekten iyileştiren düzenlemeleri tutar. Çıktı tek bir `best_skill.md` dosyasıdır (genellikle 300–2.000 token) ve değişmemiş modelle birlikte kullanılır. Örnek (makaleden): OfficeQA kıyaslamasında GPT-5.5 ile doğrudan sohbet kipinde becerisiz %33,1 olan doğruluk, eğitilmiş beceriyle %72,1'e çıkmış; bu +39,0 puanlık artış tek bir kabul edilmiş düzenlemeden (cevap biçimi kurallarından) gelmiş. [RESMÎ — makale, yazarların kendi ölçümü]

## Ne çözer (ne için yazıldı)

Ajan becerileri bugün elle yazılıyor, güçlü bir modele tek seferde ürettiriliyor ya da denetimsiz kendini düzeltme döngüleriyle geliştiriliyor; bunların hiçbiri başlangıç noktasının üzerine güvenilir biçimde çıkmıyor. SkillOpt beceriyi "donmuş bir ajanın dış durumu" olarak görüp derin öğrenmedeki tekrarlanabilir eğitim disiplinini (epoch, mini-batch, öğrenme oranı, doğrulama kapısı) metin uzayına taşıyor. [RESMÎ — README / makale]

## Nasıl çalışır

[RESMÎ — README, belgeler ve makale]

- **Rollout:** Donmuş hedef model, mevcut beceriyle eğitim görevlerini çalıştırır ve puanlanır.
- **Reflect / aggregate / select:** Ayrı bir optimizer model başarısız ve başarılı izlerden beceri dosyasına **ekle / sil / değiştir** düzenlemeleri önerir; öneriler birleştirilir, sıralanır ve kırpılır. Metinsel "öğrenme oranı" = bir adımda izin verilen en çok düzenleme sayısı (cosine / linear / sabit zamanlayıcı seçenekleri var).
- **Gate:** Aday düzenleme, ayrılmış doğrulama kümesinde puanı **kesin olarak** artırıyorsa kabul edilir; reddedilenler bir tamponda tutulur ki tekrar önerilmesin. Epoch sonlarında "yavaş güncelleme" ve meta-beceri belleği.
- **Dağıtım:** Çıkarım anında ek model çağrısı yok; yalnız `best_skill.md` hedef modele verilir.
- **SkillOpt-Sleep (önizleme):** Claude Code / Codex / Copilot gibi yerel kodlama ajanlarının geçmiş oturumlarını gece çevrimdışı tarayıp önerilen beceri/hafıza güncellemelerini insan onayına sunan ayrı bir araç (`skillopt-sleep`).

**Makaledeki sayılar** (hepsi yazarların kendi deneyleri; bağımsız tekrar bulunamadı):

| İddia (Instagram gönderisi) | Makaledeki karşılığı | Durum |
|---|---|---|
| 52 hücrede en iyi ya da eşit | 6 kıyaslama × 7 hedef model × 3 harness (doğrudan sohbet, Codex, Claude Code) içinde değerlendirilen 52 hücrenin hepsinde en iyi ya da eşit; karşılaştırılanlar: insan yazımı, tek seferlik LLM, Trace2Skill, TextGrad, GEPA, EvoSkill | Uyuşuyor |
| OfficeQA +39 | GPT-5.5, doğrudan sohbet: 33,1 → 72,1 (+39,0); tek kabul edilmiş düzenlemeden | Uyuşuyor |
| Codex'te eğitilen beceri Claude Code'a +59,7 | SpreadsheetBench becerisi Codex'te eğitilip Claude Code'a taşınınca 22,1 → 81,8 (+59,7); ters yönde (Claude Code → Codex) +43,6 | Uyuşuyor; yalnız tek kıyaslamaya (SpreadsheetBench) ait |
| 300–2.000 token `best_skill.md` | "Genellikle 300–2.000 token" | Uyuşuyor |
| — | GPT-5.5 ortalaması: doğrudan sohbette +23,5, Codex döngüsünde +24,8, Claude Code içinde +19,1 puan | Gönderide yok |

Kıyaslamalar: SearchQA, SpreadsheetBench, OfficeQA, DocVQA, LiveMathematicianBench, ALFWorld; model aileleri GPT ve Qwen. README makalenin NeurIPS 2026'ya "Spotlight" olarak kabul edildiğini yazıyor.

## Kurulum / kullanım

```bash
# PyPI (skillopt-train, skillopt-eval, skillopt-sleep komutları)
python -m pip install skillopt
skillopt-sleep --help

# Kaynaktan (makaleyi yeniden üretmek, hazır kıyaslama ayarları için)
git clone https://github.com/microsoft/SkillOpt.git
cd SkillOpt
python -m pip install -e .

# İsteğe bağlı izleme paneli
pip install -e ".[webui]"
python -m skillopt_webui.app
```

PyPI'deki sürüm 0.2.0 (02.07.2026); belgeler `main` dalını izliyor ve bazı yeni arka uçlar (genel `openai_compatible`, Cursor, Pi) yalnız kaynaktan kurulumda var. Eğitim/değerlendirme komutları ve ayar dosyaları için `docs/` klasörü.

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Elinde puanlanabilir görev seti (doğru cevabı bilinen örnekler) olan, tekrarlayan bir iş için ajan becerisini sistemli iyileştirmek; becerinin denetlenebilir metin olarak kalması (ağırlık değişmez, diff okunabilir); bir kez eğitip farklı model/harness'te yeniden kullanmak.
- **İşe yaramaz / sınırlar:**
  - **Eğitim maliyeti:** Her adım hedef modelle çok sayıda görev çalıştırma + optimizer model çağrısı demek. Makaleye göre kısa görevli kıyaslamalarda test puanı başına 0,6–3,6 milyon eğitim token'ı (OfficeQA'da toplam 20,8 milyon token), uzun/çok kipli olanlarda puan başına 37,9 milyon (SearchQA) ve 46,4 milyon (DocVQA). Bu, kendi API faturana yansır. [RESMÎ — makale]
  - Puanlanabilir veri ve ayrılmış doğrulama kümesi şart; "iyi"nin ölçülemediği açık uçlu işlerde doğrulama kapısı çalışmaz.
  - Sonuçlar yazarların seçtiği kıyaslama ve modellerde; kendi görevinde aynı kazancı garanti etmez. Aktarım rakamları (+59,7) tek kıyaslamaya ait. [TAHMİN]
  - Doğrulama kümesine aşırı uyum riski: kabul kapısı aynı küme üzerinde tekrar tekrar karar verdiği için küçük kümelerde gerçek iyileşme abartılabilir. [TAHMİN — genel makine öğrenmesi değerlendirmesi]
  - SkillOpt-Sleep gerçek oturum kayıtlarını okur; belgeler gerçek veriyle kullanmadan önce kendi güvenlik sınırlarının okunmasını öneriyor. WebUI `--share` ya da `0.0.0.0` ile açılınca kimlik doğrulama zorunlu.

## Alternatifler

- GEPA — yansıtmalı, evrimsel istem (prompt) optimizasyonu; makalede karşılaştırılan yöntemlerden (lisans bu kayıtta doğrulanmadı).
- TextGrad — metin üzerinden "geri yayılım" ile optimizasyon; makalede karşılaştırılmış (lisans bu kayıtta doğrulanmadı).
- DSPy — istem ve az örnekli gösterimleri veriyle optimize eden çatı (lisans bu kayıtta doğrulanmadı).

## Projelerle ilgisi

Kodlama ajanına yazılmış beceri/kural dosyalarını tahmin yerine ölçerek iyileştirmek isteyen projeler için yöntem: küçük puanlı görev seti + ayrılmış doğrulama kümesi + yalnız doğrulamayı geçen düzenlemeyi tutmak.

## Keşif kaynağı

Instagram gönderisi (@dailydoseofds_, 30.11.2026; "makale ve depo yorumlarda"); 02.12.2026'da okundu. Gönderideki iddialar (donmuş model + ayrı optimizer, ekle/sil/değiştir düzenlemeleri, düzenleme bütçesi = öğrenme oranı, doğrulama kapısı, 300–2.000 token `best_skill.md`, 52 hücre, OfficeQA +39, Codex → Claude Code +59,7) README ve makale ile örtüşüyor; rakamların hepsi yazarların kendi deneyleri ve gönderi eğitimin token maliyetinden söz etmiyor.

## Kaynaklar

- [SkillOpt GitHub README](https://raw.githubusercontent.com/microsoft/SkillOpt/main/README.md) [RESMÎ]
- [LICENSE](https://raw.githubusercontent.com/microsoft/SkillOpt/main/LICENSE) — MIT, © Microsoft Corporation [RESMÎ]
- [Makale: SkillOpt: Executive Strategy for Self-Evolving Agent Skills (arXiv:2605.23904)](https://arxiv.org/abs/2605.23904) [RESMÎ]
- [Kurulum belgesi](https://github.com/microsoft/SkillOpt/blob/main/docs/guide/installation.md) [RESMÎ]
- [Microsoft Research blog yazısı](https://www.microsoft.com/en-us/research/blog/skillopt-agent-skills-as-trainable-parameters/) [RESMÎ]
- [VentureBeat haberi](https://venturebeat.com/orchestration/microsofts-open-source-skillopt-automatically-upgrades-ai-agent-skills-without-touching-model-weights) [3. TARAF]
- [Commit akışı](https://github.com/microsoft/SkillOpt/commits/main.atom) — son güncelleme 02.12.2026; son sürüm v0.2.0 (02.07.2026) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
