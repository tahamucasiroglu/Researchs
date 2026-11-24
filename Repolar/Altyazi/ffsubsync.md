# FFsubsync (smacke/ffsubsync)

> Yazılma tarihi: 24 Kasım 2026 · Son doğrulama: 24 Kasım 2026 · Durum: aktif, olgun

| Künye | |
|---|---|
| Bağlantı | [github.com/smacke/ffsubsync](https://github.com/smacke/ffsubsync) · [tarayıcı sürümü](https://smacke.github.io/ffsubsync) |
| Kategori | Altyazı (otomatik zaman eşitleme) |
| Lisans | MIT |
| Ücret | Ücretsiz |
| Yerel mi | Yerel (Python + ffmpeg) ya da tarayıcıda (ffmpeg.wasm, dosya yüklenmez) |
| Popülerlik | ≈8,0k yıldız (Kasım 2026) |

## Ne yapar

İnternetten indirdiğin altyazı filmle birkaç saniye geride ya da önde akıyorsa bunu kendiliğinden düzeltir. Örnek: diziyi başka bir sürümden indirdin, altyazı her yerde 3 sn geç → tek komutla doğru zamana kayar. Kare hızı farkından (23,976 / 25) doğan, film ilerledikçe açılan kaymayı da düzeltir.

## Ne çözer (ne için yazıldı)

Film ve dizi izleyenlerin bilinen derdi: altyazı, elindeki video sürümü için değil başka bir sürüm için zamanlanmıştır. Plex / Jellyfin kullanıcılarının altyazı indiricisi Bazarr da eşitlemede bunu kullanır.

## Nasıl çalışır

Ses 10 ms'lik dilimlere bölünür ve her dilimde "konuşma var mı" bakılır (WebRTC VAD; isteğe auditok ya da Silero). Altyazıda da "o anda yazı var mı" dizisi çıkarılır. İki dizi FFT ile kaydırılarak en iyi örtüştüğü kayma bulunur. Dil bilmesi gerekmez, çünkü yalnız konuşmanın var olup olmadığına bakar. Doğru zamanlı başka bir altyazıyı (başka dilde bile) referans alabilir. [RESMÎ — README]

## Kaynak koddan: nasıl çalışıyor (24.11.2026)

Kaynak kod `de310ac6` sürümünde okundu.

- Ses 100 Hz'e indirilir (10 ms dilim, `ffsubsync/constants.py:7`); her dilimde WebRTC VAD mode 3, konuşmasız dilim "emin değilim" sayılır; isteğe 0,6·Silero + 0,4·WebRTC karışımı (`speech_transformers.py`). [RESMÎ — kod]
- İki 0/1 dizisi ±1'e çevrilip sıfırla 2'nin kuvvetine tamamlanır, **FFT ile düz çapraz korelasyon** alınır ve tepe seçilir (ağırlıklandırma yok); en büyük ofset varsayılan 60 sn (`aligners.py:50-80`). [RESMÎ — kod]
- Kare hızı farkı için 0,9–1,1 arasında altın oran aramasıyla ölçek bulunur (`aligners.py:111-129`). Ortadan kesilmiş kayıtta alass tarzı **bölme cezalı dinamik programlama**: her parça kendi ofsetini alır, her ofset değişimine ceza yazılır (`split_aligner.py`). [RESMÎ — kod]
- Sınır: yalnız "konuşma var / yok" dizisine baktığı için iki farklı kişinin konuştuğu iki kaydı eşitlemekte zayıf; o iş için ham sesle korelasyon (ör. GCC-PHAT) ya da [Ses Hizalama](../Ses-Hizalama/) araçları daha uygun. [TAHMİN — değerlendirme]

## Kurulum / kullanım

```bash
pip install ffsubsync                         # ffmpeg PATH'te olmalı
ffs video.mp4 -i kaymis.srt -o duzgun.srt     # sese göre
ffs dogru.srt -i kaymis.srt -o duzgun.srt     # referans altyazıya göre
```

Kurulumsuz: [smacke.github.io/ffsubsync](https://smacke.github.io/ffsubsync).

## Ne zaman işe yarar, ne zaman yaramaz

- **İşe yarar:** Tek parça kayma ve kare hızı farkı; eski kodlamalı (Kiril, Çince, UTF-16) altyazıları UTF-8'e çevirme.
- **İşe yaramaz / sınırlar:** Videonun ortasında sahne kesilmiş ya da eklenmişse (reklam arası, uzun sürüm) varsayılan mod düzeltemez; deneysel `--split-penalty` ya da alass gerekir. Uzun sessiz / müzikli bölümlerde konuşma tespiti şaşırabilir. Altyazıyı zaten aynı sesten (ör. Whisper ile) üretiyorsan gerek yoktur.

## Alternatifler

- alass (Rust, GPL-3.0) — parça parça hizalama, ortadan kesilmiş videolarda daha iyi.
- Subtitle Edit (Windows, GPL) — elle ve otomatik eşitleme, dalga formu görünümü.
- Bazarr — otomatik altyazı indirici, içinde ffsubsync.

## Projelerle ilgisi

Dışarıdan altyazı içe aktaran bir video aracına "otomatik hizala" özelliğinin yöntemi (VAD + FFT çapraz ilinti); kendi deşifresini üreten araçlar için gereksiz.

## Keşif kaynağı

Instagram gönderisi (@video.repos), 24.11.2026.

## Kaynaklar

- [FFsubsync GitHub README](https://github.com/smacke/ffsubsync) [RESMÎ]

---

← [Üst klasör](./) · ⌂ [Ana sayfa](../../README.md)
