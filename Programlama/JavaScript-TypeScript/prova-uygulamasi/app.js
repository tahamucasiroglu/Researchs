/* Prova — çevrimdışı soru-cevap ve kelime tekrarı.
   30 saniyede: veri.js window.PROVA_VERI'yi verir: kitaplar → desteler (bölümler) → kartlar.
   Kart modu Leitner 5 kutu kullanır: bilinmeyen kart kutu 1'e düşer ve aynı oturumda birkaç kart sonra yine gelir;
   bilinen kart bir üst kutuya çıkar ve 1-2-4-8 gün sonra sorulur. İlerleme localStorage'da (erişilemezse bellekte).
   Kütüphane yok, sunucu yok: index.html file:// ile açılır. */
(function () {
  'use strict';

  // ───────── 0) Küçük yardımcılar ─────────
  const $ = (s, el) => (el || document).querySelector(s);
  const $$ = (s, el) => Array.from((el || document).querySelectorAll(s));
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
  const GUN = 864e5;
  const ARALIK_GUN = [0, 0, 1, 2, 4, 8];        // kutu → kaç gün sonra yine sorulur (kutu 1: hemen)
  const YANLIS = '_yanlis';                     // "Yanlışlarım" sanal destesinin kimliği
  const DEPO = 'prova-v1';               // localStorage anahtarı
  const tarih = d => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  const bugun = () => tarih(new Date());
  const gunBasi = () => { const d = new Date(); d.setHours(0, 0, 0, 0); return d.getTime(); };
  const karistir = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const TR_ASCII = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
  const normal = s => String(s || '').toLocaleLowerCase('tr-TR').replace(/[çğıöşüâîû]/g, c => TR_ASCII[c]).replace(/\s+/g, ' ');
  const duzMetin = h => String(h || '').replace(/<[^>]+>/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&nbsp;/g, ' ').replace(/&amp;/g, '&');
  const sayi = n => Number(n).toLocaleString('tr-TR');

  // ───────── 1) Veri ─────────
  const VERI = window.PROVA_VERI;
  if (!VERI || !Array.isArray(VERI.kitaplar)) {
    $('#ana').innerHTML = '<div class="hata"><b>veri.js yüklenemedi.</b> <code>veri.js</code> dosyası bu klasörde olmalı.</div>';
    return;
  }
  const DESTE = new Map();                      // deste id → deste (deste.kitap = kitabı)
  for (const kitap of VERI.kitaplar) for (const d of kitap.desteler) { d.kitap = kitap; DESTE.set(d.id, d); }
  const kelimeMi = d => d.kitap.tur === 'kelime';

  // ───────── 2) Depolama (her erişim try/catch; olmazsa bellekte çalışır) ─────────
  let depoVar = true;
  function depoOku() {
    try { const s = window.localStorage.getItem(DEPO); return s ? JSON.parse(s) : null; }
    catch (e) { depoVar = false; return null; }
  }
  function depoYaz() {
    try { window.localStorage.setItem(DEPO, JSON.stringify(D)); depoVar = true; }
    catch (e) { depoVar = false; }
  }
  // D = kalıcı durum. k: kart id → {b: kutu 1-5, v: vade (ms), g: görülme, y: bilememe sayısı, s: son not, t: son zaman}
  const D = { s: 1, k: {}, ayar: { tema: 'oto', boyut: 20, karistir: true, yon: 'en-tr', hiz: 1 }, secim: [], acik: [], gun: {} };
  (function yukle() {
    const o = depoOku();
    if (!o || typeof o !== 'object') return;
    if (o.k && typeof o.k === 'object') D.k = o.k;
    if (o.ayar && typeof o.ayar === 'object') Object.assign(D.ayar, o.ayar);
    if (Array.isArray(o.secim)) D.secim = o.secim.filter(id => id === YANLIS || DESTE.has(id));
    if (Array.isArray(o.acik)) D.acik = o.acik;
    if (o.gun && typeof o.gun === 'object') D.gun = o.gun;
  })();
  const secili = new Set(D.secim);
  const acikKitap = new Set(D.acik);
  const seciliKaydet = () => { D.secim = [...secili]; depoYaz(); };

  // ───────── 3) Leitner ─────────
  const kutu = id => (D.k[id] && D.k[id].b) || 0;
  function notla(kart, not) {                   // not: 1 Bilemedim · 2 Zorlandım · 3 Bildim
    const st = D.k[kart.id] || { b: 0, v: 0, g: 0, y: 0 };
    if (not === 1) { st.b = 1; st.y = (st.y || 0) + 1; }
    else if (not === 2) st.b = Math.max(1, st.b || 0);
    else st.b = Math.min(5, Math.max(1, st.b || 0) + 1);
    const gun = Math.floor(ARALIK_GUN[st.b] * (not === 2 ? 0.5 : 1));    // Zorlandım: aralık yarıya
    st.v = gun <= 0 ? Date.now() : gunBasi() + gun * GUN;               // vade: o günün başı
    st.g = (st.g || 0) + 1; st.s = not; st.t = Date.now();
    D.k[kart.id] = st;
    const g = bugun(); D.gun[g] = (D.gun[g] || 0) + 1;
    depoYaz();
  }
  function istat(kartlar) {
    const n = [0, 0, 0, 0, 0, 0]; let vadeli = 0; const simdi = Date.now();
    for (const k of kartlar) { const st = D.k[k.id]; const b = (st && st.b) || 0; n[b]++; if (b && st.v <= simdi) vadeli++; }
    const toplam = kartlar.length;
    const ustalik = toplam ? Math.round(n.reduce((s, x, b) => s + x * b, 0) / (5 * toplam) * 100) : 0;
    return { n, vadeli, toplam, yeni: n[0], gorulen: toplam - n[0], ustalik };
  }
  function cubuk(st, buyuk) {                   // yığılmış çubuk: kutu 1-5 + yeni (segment genişliği = kart sayısı)
    const cls = 'cubuk' + (buyuk ? ' buyuk' : '');
    if (!st.toplam) return `<span class="${cls}"></span>`;
    const baslik = `Yeni ${st.n[0]} · Kutu 1: ${st.n[1]} · Kutu 2: ${st.n[2]} · Kutu 3: ${st.n[3]} · Kutu 4: ${st.n[4]} · Kutu 5: ${st.n[5]}`;
    const parca = [1, 2, 3, 4, 5, 0].filter(b => st.n[b]).map(b => `<i class="k${b}" style="flex:${st.n[b]} 1 0"></i>`).join('');
    return `<span class="${cls}" role="img" aria-label="${esc(baslik)}" title="${esc(baslik)}">${parca}</span>`;
  }
  function yanlislar() {                        // bir kez bilinemeyip henüz kutu 3'e çıkmamış kartlar
    const out = [], gor = new Set();
    for (const d of DESTE.values()) for (const k of d.kartlar) {
      if (gor.has(k.id)) continue;
      const st = D.k[k.id];
      if (st && st.y > 0 && st.b <= 2) { gor.add(k.id); out.push({ k, d }); }
    }
    return out;
  }
  function topla(idler) {                       // seçili destelerin kartları (veri sırasıyla, yinelenen kart bir kez)
    const sec = new Set(idler), out = [], gor = new Set();
    const ekle = (k, d) => { if (!gor.has(k.id)) { gor.add(k.id); out.push({ k, d }); } };
    if (sec.has(YANLIS)) for (const x of yanlislar()) ekle(x.k, x.d);
    for (const d of DESTE.values()) if (sec.has(d.id)) for (const k of d.kartlar) ekle(k, d);
    return out;
  }
  const seciliBaslik = () => {
    const ids = [...secili];
    if (ids.length === 1) return ids[0] === YANLIS ? 'Yanlışlarım' : DESTE.get(ids[0]).ad;
    return `${ids.length} deste`;
  };

  // ───────── 4) Ses (Web Speech API; yoksa Dinle düğmeleri hiç çizilmez) ─────────
  const SES = { destek: 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function', ses: null };
  function sesBul() {
    let l = [];
    try { l = window.speechSynthesis.getVoices() || []; } catch (e) { return null; }
    const dil = v => String(v.lang || '').replace('_', '-').toLowerCase();
    const sira = [v => dil(v) === 'en-gb' && v.localService, v => dil(v) === 'en-gb',
      v => dil(v) === 'en-us' && v.localService, v => dil(v) === 'en-us', v => dil(v).startsWith('en')];
    for (const f of sira) { const v = l.find(f); if (v) return v; }
    return null;
  }
  if (SES.destek) {
    SES.ses = sesBul();
    try { window.speechSynthesis.addEventListener('voiceschanged', () => { SES.ses = sesBul(); }); }
    catch (e) { window.speechSynthesis.onvoiceschanged = () => { SES.ses = sesBul(); }; }
  }
  function konus(metin) {
    if (!SES.destek || !metin) return;
    try {
      const s = window.speechSynthesis;
      s.cancel();
      const u = new window.SpeechSynthesisUtterance(metin);
      const v = SES.ses || sesBul();
      if (v) { u.voice = v; u.lang = String(v.lang).replace('_', '-'); } else u.lang = 'en-GB';
      u.rate = Number(D.ayar.hiz) || 1;
      s.speak(u);
    } catch (e) { /* ses yoksa sessiz geç */ }
  }
  const sesSustur = () => { if (SES.destek) try { window.speechSynthesis.cancel(); } catch (e) { /* yok */ } };
  const HOPARLOR = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H2v6h4l5 4V5z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
  const kelimeSesi = k => [k.ses, k.so].filter(Boolean).map(x => /[.!?…]$/.test(x) ? x : x + '.').join(' ');   // kelime + örnek cümle
  const dinleBtn = (metin, etiket) => SES.destek && metin
    ? `<button type="button" class="dinle" data-ses="${esc(metin)}" title="Sesli oku (D)">${HOPARLOR}${etiket || 'Dinle'}</button>` : '';

  // ───────── 5) Arama ─────────
  const aramaOnb = new Map();
  function aramaMetni(k, d) {
    const anahtar = d.id + '|' + k.id;
    let s = aramaOnb.get(anahtar);
    if (s === undefined) {
      s = normal(d.ad + ' ' + duzMetin([k.b, k.s, k.e, k.c, k.en, k.tr, k.v2, k.v3, k.f, k.o, k.n].filter(Boolean).join(' ')));
      aramaOnb.set(anahtar, s);
    }
    return s;
  }
  const arama = { q: '', eslesen: null };       // eslesen: Map(deste id → [kart]) ya da null (arama yok)
  function aramaGuncelle(q) {
    arama.q = q.trim();
    const terimler = normal(arama.q).split(' ').filter(Boolean);
    if (!terimler.length) { arama.eslesen = null; return; }
    const m = new Map();
    for (const d of DESTE.values()) {
      const l = d.kartlar.filter(k => { const t = aramaMetni(k, d); return terimler.every(x => t.includes(x)); });
      if (l.length) m.set(d.id, l);
    }
    arama.eslesen = m;
  }
  function aramaOgeleri() {
    const out = [], gor = new Set();
    for (const [id, l] of arama.eslesen || []) { const d = DESTE.get(id); for (const k of l) if (!gor.has(k.id)) { gor.add(k.id); out.push({ k, d }); } }
    return out;
  }

  // ───────── 6) Deste ağacı ─────────
  function satirOlcu(st, eslesme) {
    return `<span class="olcu">${eslesme ? `<span class="rozet esles">${eslesme} eşleşme</span>` : ''}` +
      `${st.vadeli ? `<span class="rozet vade" title="Tekrar zamanı gelmiş kart">${st.vadeli} tekrar</span>` : ''}` +
      `<span>${sayi(st.toplam)}</span>${cubuk(st)}<span class="yuzde" title="Ustalık: kutu ortalaması / 5">%${st.ustalik}</span></span>`;
  }
  function kitapHtml(kitap, desteler) {
    const aranan = arama.eslesen;
    const acik = !!aranan || acikKitap.has(kitap.id);
    const st = istat(kitap.desteler.flatMap(d => d.kartlar));
    const eslesme = aranan ? desteler.reduce((s, d) => s + aranan.get(d.id).length, 0) : 0;
    const kid = 'k-' + kitap.id.replace(/[^a-z0-9]/gi, '');
    let h = `<div class="kitap"><div class="satir kitap-satir">
      <button type="button" class="ac-kapa" aria-expanded="${acik}" aria-controls="${kid}" data-ac="${esc(kitap.id)}" aria-label="${esc(kitap.kisa)}: bölümleri aç/kapat"><span>▸</span></button>
      <label class="sec"><input type="checkbox" data-kitap="${esc(kitap.id)}"><span class="ad"><b>${esc(kitap.kisa)}</b><small title="${esc(kitap.ad)}">${esc(kitap.ad)}</small></span></label>
      ${satirOlcu(st, eslesme)}</div>
      <div class="desteler" id="${kid}"${acik ? '' : ' hidden'}>`;
    for (const d of desteler) {
      h += `<div class="satir"><label class="sec"><input type="checkbox" data-deste="${esc(d.id)}"${secili.has(d.id) ? ' checked' : ''}>` +
        `<span class="deste-adi">${esc(d.ad)}</span></label>${satirOlcu(istat(d.kartlar), aranan ? aranan.get(d.id).length : 0)}</div>`;
    }
    return h + '</div></div>';
  }
  function agaciCiz() {
    const aranan = arama.eslesen;
    let html = '';
    if (!aranan) {
      const yl = yanlislar();
      html += `<section class="grup"><h2 class="grup-baslik">Özel</h2><div class="kart-kutu"><div class="satir">
        <label class="sec"><input type="checkbox" data-deste="${YANLIS}"${secili.has(YANLIS) ? ' checked' : ''}${yl.length ? '' : ' disabled'}>
        <span class="ad"><b>Yanlışlarım</b><small>${yl.length ? 'Bilemediğin kartlar — iki kez üst üste bilince listeden çıkar' : 'Henüz boş — çalıştıkça dolar'}</small></span></label>
        <span class="olcu"><span class="rozet">${yl.length} kart</span></span></div></div></section>`;
    }
    const GRUPLAR = [
      ['Kitaplar', k => k.tur === 'soru' && !k.istege, 'soru kartları'],
      ['Kelime', k => k.tur === 'kelime', 'İngilizce kelime kartları (03, bölüm 31-44) — arka yüzde örnek cümle'],
      ['İsteğe bağlı', k => k.tur === 'soru' && k.istege, 'dondurulan kitaplar (06, 07) — şimdilik öncelik değil'],
    ];
    for (const [ad, uyar, not] of GRUPLAR) {
      let ic = '';
      for (const kitap of VERI.kitaplar.filter(uyar)) {
        const desteler = kitap.desteler.filter(d => !aranan || aranan.has(d.id));
        if (desteler.length) ic += kitapHtml(kitap, desteler);
      }
      if (ic) html += `<section class="grup${ad === 'İsteğe bağlı' ? ' istege' : ''}"><h2 class="grup-baslik">${ad} <span style="text-transform:none;letter-spacing:0;font-weight:500">· ${not}</span></h2><div class="kart-kutu">${ic}</div></section>`;
    }
    if (!html) html = `<p class="bilgi">“${esc(arama.q)}” için eşleşen kart yok.</p>`;
    $('#agac').innerHTML = html;
    kutulariGuncelle();
    ozetGuncelle();
  }
  function kutulariGuncelle() {                 // kitap kutusu: hepsi seçiliyse işaretli, bir kısmıysa "kısmi"
    for (const cb of $$('#agac input[data-kitap]')) {
      const kitap = VERI.kitaplar.find(k => k.id === cb.dataset.kitap);
      const n = kitap.desteler.filter(d => secili.has(d.id)).length;
      cb.checked = n === kitap.desteler.length; cb.indeterminate = n > 0 && n < kitap.desteler.length;
    }
    for (const cb of $$('#agac input[data-deste]')) cb.checked = secili.has(cb.dataset.deste);
  }
  function ozetGuncelle() {
    const ogeler = topla([...secili]);
    const st = istat(ogeler.map(x => x.k));
    const kelimeVar = ogeler.some(x => kelimeMi(x.d));
    const ingilizceVar = kelimeVar || ogeler.some(x => x.k.sq || x.k.sc);
    $('#yonEtiket').hidden = !kelimeVar;
    $('#hizEtiket').hidden = !(SES.destek && ingilizceVar);
    $('#secimOzet').innerHTML = secili.size
      ? `Seçili: <b>${secili.size}</b> deste · <b>${sayi(st.toplam)}</b> kart — zamanı gelen <b>${sayi(st.vadeli)}</b>, yeni <b>${sayi(st.yeni)}</b>`
      : 'Çalışmak için deste seç. Kitabın kutusu tüm bölümlerini seçer; ▸ bölümleri açar.';
    $('#calisBtn').disabled = $('#listeleBtn').disabled = !ogeler.length;
  }
  function aramaBilgiCiz() {
    const b = $('#aramaBilgi');
    if (!arama.eslesen) { b.hidden = true; b.innerHTML = ''; return; }
    const n = aramaOgeleri().length;
    b.hidden = false;
    b.innerHTML = n
      ? `<b>${sayi(n)}</b> kart eşleşti (${arama.eslesen.size} destede).<button type="button" class="btn kucuk birincil" data-arama="calis">Eşleşenlerle çalış</button><button type="button" class="btn kucuk" data-arama="liste">Eşleşenleri listele</button>`
      : `“${esc(arama.q)}” için eşleşme yok.`;
  }

  // ───────── 7) Kart modu (oturum) ─────────
  let O = null;                                 // etkin oturum
  function yonSec(x) {
    if (!kelimeMi(x.d) || x.k.tek) return 'en-tr';
    const y = D.ayar.yon;
    return y === 'karisik' ? (Math.random() < 0.5 ? 'en-tr' : 'tr-en') : (y === 'tr-en' ? 'tr-en' : 'en-tr');
  }
  function oturumBaslat(ogeler, baslik) {
    if (!ogeler.length) return;
    // Sıra: zamanı gelenler (küçük kutu önce) → yeniler → (yer kalırsa) zamanı gelmemişler, vadesi en yakın önce
    const simdi = Date.now(), vadeli = [], yeni = [], erken = [];
    for (const x of ogeler) { const st = D.k[x.k.id]; if (!st || !st.b) yeni.push(x); else if (st.v <= simdi) vadeli.push(x); else erken.push(x); }
    const kar = !!D.ayar.karistir, r = new Map(ogeler.map(x => [x.k.id, Math.random()]));
    vadeli.sort((a, b) => kutu(a.k.id) - kutu(b.k.id) || (kar ? r.get(a.k.id) - r.get(b.k.id) : D.k[a.k.id].v - D.k[b.k.id].v));
    if (kar) karistir(yeni);
    erken.sort((a, b) => D.k[a.k.id].v - D.k[b.k.id].v);
    const boyut = D.ayar.boyut > 0 ? D.ayar.boyut : Infinity;
    let kuyruk = vadeli.concat(yeni).slice(0, boyut), erkenSayi = 0;
    if (kuyruk.length < boyut && erken.length) {
      const ek = erken.slice(0, boyut - kuyruk.length); erkenSayi = ek.length;
      kuyruk = kuyruk.concat(kar ? karistir(ek) : ek);
    }
    O = { kuyruk: kuyruk.map(x => ({ k: x.k, d: x.d, yon: yonSec(x) })), i: 0, acik: false, bitti: false,
      sonuc: { 1: 0, 2: 0, 3: 0 }, cevap: 0, tekrar: new Map(), bilemedim: new Map(), baslik, kaynak: ogeler };
    const uyari = $('#oturumUyari');
    uyari.hidden = !erkenSayi;
    uyari.textContent = erkenSayi ? `Tekrar zamanı gelmiş kart ${erkenSayi === kuyruk.length ? 'yok' : 'az'}; zamanı gelmemiş ${erkenSayi} kart da eklendi (erken tekrar).` : '';
    $('#sonuc').hidden = true; $('#kartAlan').hidden = false;
    gorunumAc('calis');
    kartCiz();
  }
  function kartUst({ k, d }) {
    const b = kutu(k.id);
    const etiket = [k.k, k.z, k.t].filter(Boolean).map(x => `<span class="rozet">${esc(x)}</span>`).join(' ');   // data-konu/zorluk/tur
    return `<div class="kart-ust"><span class="kaynak">${esc(d.kitap.kisa)} › ${esc(d.ad)}${etiket ? ' ' + etiket : ''}</span>` +
      `<span class="kutu-rozet"><i style="background:var(--k${b})"></i>${b ? 'Kutu ' + b : 'Yeni kart'}</span></div>`;
  }
  const altBaslik = k => k.b ? `<div class="alt-baslik">${esc(k.b)}</div>` : '';
  // Çoktan seçmeli: "Soru? A) … B) … C) … D) …" → soru kökü + alt alta seçenekler (en az A, B, C sırayla varsa)
  function secenekler(html) {
    const yerler = [];
    let bas = 0;
    for (const harf of ['A', 'B', 'C', 'D', 'E']) {
      const m = new RegExp(`(^|\\s)${harf}\\)\\s`).exec(html.slice(bas));
      if (!m) break;
      const yer = bas + m.index + m[1].length;
      yerler.push(yer); bas = yer + 3;
    }
    if (yerler.length < 3) return html;
    const kok = html.slice(0, yerler[0]).trim();
    const sec = yerler.map((y, i) => html.slice(y + 2, yerler[i + 1] === undefined ? html.length : yerler[i + 1]).trim());
    return `${kok}<ol class="secenek">${sec.map((s, i) => `<li><b>${'ABCDE'[i]})</b> ${s}</li>`).join('')}</ol>`;
  }
  function soruOn({ k }) {
    return altBaslik(k) + `<div class="yuz icerik">${secenekler(k.s)}</div>` + (k.e ? `<div class="icerik ek">${k.e}</div>` : '') +
      (k.sq ? `<div class="dinle-satir">${dinleBtn(k.sq)}</div>` : '');
  }
  function soruArka({ k }) {
    return `<div class="yuz cevap icerik"><span class="yuz-etiket">Cevap</span>${k.c || '<i>(cevap yazılmamış)</i>'}</div>` +
      (k.sc ? `<div class="dinle-satir">${dinleBtn(k.sc, 'Cevabı dinle')}</div>` : '');
  }
  function formlar(k) {
    if (k.v2 || k.v3) return `<div class="formlar" lang="en"><span><small>V2</small>${k.v2}</span><span><small>V3</small>${k.v3}</span></div>`;
    if (k.f) return `<div class="formlar" lang="en"><span><small>Biçimler</small>${k.f}</span></div>`;
    return '';
  }
  function kelimeOn({ k, yon }) {
    if (yon === 'tr-en') {
      return altBaslik(k) + `<div class="kelime-on tr-yuz icerik">${k.tr}</div><div class="ipucu">İngilizcesi?${k.fiil ? ' (V1 – V2 – V3)' : ''}</div>`;
    }
    const ipucu = k.ok ? 'Nasıl okunur?' : (k.fiil ? 'V2, V3 ve Türkçesi?' : 'Türkçesi?');
    return altBaslik(k) + `<div class="kelime-on icerik" lang="en">${k.en}</div><div class="ipucu">${ipucu}</div>` +
      (k.ses ? `<div class="dinle-satir">${dinleBtn(k.ses)}</div>` : '');
  }
  function kelimeArka({ k, yon }) {
    let h = yon === 'tr-en' ? `<div class="kelime-on icerik" lang="en">${k.en}</div>${formlar(k)}` : `${formlar(k)}<div class="kelime-arka icerik">${k.tr}</div>`;
    if (k.o) h += `<div class="ornek icerik" lang="en">${k.o}</div>`;
    if (k.n) h += `<div class="not-satir">${esc(k.n)}</div>`;
    const dugme = k.so ? dinleBtn(kelimeSesi(k), 'Dinle: kelime + örnek') + dinleBtn(k.so, 'Yalnız örnek')
      : (yon === 'tr-en' ? dinleBtn(k.ses) : '');
    return `<div class="yuz cevap"><span class="yuz-etiket">Cevap</span>${h}${dugme ? `<div class="dinle-satir">${dugme}</div>` : ''}</div>`;
  }
  function kartCiz() {
    const x = O.kuyruk[O.i];
    const kart = $('#kart');
    kart.className = 'kart' + (kelimeMi(x.d) ? ' kelime' : '');
    kart.innerHTML = kartUst(x) + (kelimeMi(x.d) ? kelimeOn(x) : soruOn(x)) + '<div id="arka" hidden></div>';
    O.acik = false;
    $('#gosterBtn').hidden = false;
    $('#notlar').hidden = true;
    $('#oturumSayac').textContent = `${O.i + 1} / ${O.kuyruk.length}`;
    $('#oturumCubuk').style.width = (O.i / O.kuyruk.length * 100) + '%';
    sesSustur();
    window.scrollTo(0, 0);
    kart.focus({ preventScroll: true });
  }
  function goster() {
    if (!O || O.bitti || O.acik) return;
    const x = O.kuyruk[O.i], arka = $('#arka');
    arka.innerHTML = kelimeMi(x.d) ? kelimeArka(x) : soruArka(x);
    arka.hidden = false; O.acik = true;
    $('#gosterBtn').hidden = true;
    $('#notlar').hidden = false;
    $('#kart').focus({ preventScroll: true });
  }
  function notVer(n) {
    if (!O || O.bitti || !O.acik) return;
    const x = O.kuyruk[O.i];
    notla(x.k, n);
    O.sonuc[n]++; O.cevap++;
    if (n === 1) O.bilemedim.set(x.k.id, { k: x.k, d: x.d });
    // Bilemedim: 3 kart sonra yine (kart başına en çok 3 kez) · Zorlandım: 8 kart sonra bir kez daha
    const anahtar = n + ':' + x.k.id, t = O.tekrar.get(anahtar) || 0;
    if ((n === 1 && t < 3) || (n === 2 && t < 1)) {
      O.kuyruk.splice(Math.min(O.i + 1 + (n === 1 ? 3 : 8), O.kuyruk.length), 0, { k: x.k, d: x.d, yon: x.yon });
      O.tekrar.set(anahtar, t + 1);
    }
    O.i++;
    if (O.i >= O.kuyruk.length) oturumBitir(); else kartCiz();
  }
  function oturumBitir() {
    if (!O || O.bitti) return;
    O.bitti = true;
    sesSustur();
    const s = O.sonuc, bil = [...O.bilemedim.values()];
    $('#kartAlan').hidden = true;
    $('#oturumUyari').hidden = true;
    $('#oturumCubuk').style.width = Math.min(100, O.i / O.kuyruk.length * 100) + '%';
    $('#oturumSayac').textContent = `${O.cevap} cevap`;
    const kutuDiv = (renk, sayiDeger, ad) => `<div style="border-top:4px solid ${renk}"><b>${sayiDeger}</b>${ad}</div>`;
    const el = $('#sonuc');
    el.innerHTML = `<h2>${O.cevap ? 'Oturum bitti' : 'Oturum kapatıldı'}</h2><p class="bilgi">${esc(O.baslik)}</p>
      <div class="sonuc-sayilar">${kutuDiv('var(--ok)', s[3], 'Bildim')}${kutuDiv('var(--warn)', s[2], 'Zorlandım')}${kutuDiv('var(--acc2)', s[1], 'Bilemedim')}</div>
      <div class="eylem">${bil.length ? `<button type="button" class="btn" data-son="yanlis">Bilemediklerimi tekrar et (${bil.length})</button>` : ''}
        <button type="button" class="btn" data-son="yeni">Yeni oturum</button>
        <button type="button" class="btn birincil" data-son="desteler">Destelere dön</button></div>`;
    el.hidden = false;
    el.querySelector('.birincil').focus();
  }
  function dinleKisayol() {
    const dugmeler = O && O.acik ? $$('#arka .dinle') : $$('#kart .dinle');
    const b = dugmeler[0] || $('#kart .dinle');
    if (b) konus(b.dataset.ses);
  }

  // ───────── 8) Liste modu ─────────
  let listeKaynak = null, listeGruplari = new Map();
  function listeAc(ogeler, baslik) { listeKaynak = { ogeler, baslik }; gorunumAc('liste'); }
  function listeKartlari(l) {
    let onceki = null;
    return l.map(({ k, d }) => {
      const b = kutu(k.id);
      const nokta = `<span class="nokta" style="background:var(--k${b})" title="${b ? 'Kutu ' + b : 'Yeni'}"></span>`;
      const alt = k.b && k.b !== onceki ? `<div class="lk-alt">${esc(k.b)}</div>` : '';
      onceki = k.b;
      if (kelimeMi(d)) {
        const f = k.v2 || k.v3 ? ` <span class="formlar-kisa">– ${k.v2} – ${k.v3}</span>` : (k.f ? ` <span class="formlar-kisa">– ${k.f}</span>` : '');
        const ses = dinleBtn(kelimeSesi(k), k.so ? 'Dinle: kelime + örnek' : 'Dinle');
        return alt + `<details class="lk"><summary>${nokta}<span class="kel-ozet"><span lang="en">${k.en}</span>${f}</span></summary>` +
          `<div class="lk-ic icerik">${k.tr}${k.o ? `<div class="ornek" lang="en">${k.o}</div>` : ''}${k.n ? `<div class="not-satir">${esc(k.n)}</div>` : ''}` +
          `${ses ? `<div class="dinle-satir">${ses}</div>` : ''}</div></details>`;
      }
      const ses = dinleBtn(k.sq, 'Soruyu dinle') + dinleBtn(k.sc, 'Cevabı dinle');
      return alt + `<details class="lk"><summary>${nokta}<span class="icerik">${secenekler(k.s)}</span></summary>` +
        `<div class="lk-ic icerik">${k.e ? `<div class="ek">${k.e}</div>` : ''}${k.c}${ses ? `<div class="dinle-satir">${ses}</div>` : ''}</div></details>`;
    }).join('');
  }
  function listeCiz() {
    const { ogeler, baslik } = listeKaynak;
    $('#listeBaslik').textContent = `${baslik} · ${sayi(ogeler.length)} kart`;
    const kap = $('#liste');
    if (!ogeler.length) { kap.innerHTML = '<p class="bilgi">Listelenecek kart yok. Desteler sekmesinden deste seç ya da ara.</p>'; return; }
    listeGruplari = new Map();
    for (const x of ogeler) { if (!listeGruplari.has(x.d.id)) listeGruplari.set(x.d.id, { d: x.d, l: [] }); listeGruplari.get(x.d.id).l.push(x); }
    const acik = listeGruplari.size <= 3;
    let h = '';
    for (const [id, g] of listeGruplari) {
      h += `<details class="liste-deste" data-id="${esc(id)}"${acik ? ' open' : ''}><summary>${esc(g.d.ad)} <small>${esc(g.d.kitap.kisa)} · ${g.l.length} kart</small></summary>` +
        `<div class="liste-ic"${acik ? ' data-dolu="1"' : ''}>${acik ? listeKartlari(g.l) : ''}</div></details>`;
    }
    kap.innerHTML = h;
  }
  function listeDoldur(det) {                   // deste bloğu ilk açıldığında kartlarını çiz (uzun listeler hızlı açılsın)
    const ic = det.querySelector('.liste-ic');
    if (ic.dataset.dolu) return;
    ic.innerHTML = listeKartlari(listeGruplari.get(det.dataset.id).l);
    ic.dataset.dolu = '1';
  }

  // ───────── 9) İstatistik ─────────
  function istatistikCiz() {
    const tum = [], gor = new Set();
    let soru = 0, kelime = 0;
    for (const d of DESTE.values()) for (const k of d.kartlar) if (!gor.has(k.id)) { gor.add(k.id); tum.push(k); kelimeMi(d) ? kelime++ : soru++; }
    const st = istat(tum);
    let hafta = 0;
    for (let i = 0; i < 7; i++) hafta += D.gun[tarih(new Date(Date.now() - i * GUN))] || 0;
    const kutucuk = (ad, deger, alt) => `<div class="kutucuk"><span>${ad}</span><b>${deger}</b>${alt ? `<span>${alt}</span>` : ''}</div>`;
    let h = '<div class="kutucuklar">' +
      kutucuk('Toplam kart', sayi(st.toplam), `${sayi(soru)} soru · ${sayi(kelime)} kelime`) +
      kutucuk('Görülen', sayi(st.gorulen), st.toplam ? `%${Math.round(st.gorulen / st.toplam * 100)}` : '') +
      kutucuk('Öğrenilen (kutu 4-5)', sayi(st.n[4] + st.n[5])) +
      kutucuk('Tekrar zamanı gelen', sayi(st.vadeli)) +
      kutucuk('Bugün verilen cevap', sayi(D.gun[bugun()] || 0), `son 7 gün: ${sayi(hafta)}`) +
      kutucuk('Yanlışlarım', sayi(yanlislar().length)) + '</div>';
    const anlam = ['', 'bilmiyorum / yeni yanlış', 'öğreniyorum', 'öğreniyorum', 'biliyorum', 'iyi biliyorum'];
    h += `<div class="panel"><h2>Kutu dağılımı — tüm kartlar</h2>${cubuk(st, true)}
      <div class="lejant">${[1, 2, 3, 4, 5].map(b => `<span><i style="background:var(--k${b})"></i>Kutu ${b}</span>`).join('')}<span><i style="background:var(--k0)"></i>Yeni</span></div>
      <table class="tablo"><thead><tr><th>Kutu</th><th>Anlamı</th><th>Yine sorulur</th><th class="sayi">Kart</th></tr></thead><tbody>
      ${[1, 2, 3, 4, 5].map(b => `<tr><td><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--k${b});margin-right:6px"></i>${b}</td><td>${anlam[b]}</td><td>${b === 1 ? 'hemen' : ARALIK_GUN[b] + ' gün sonra'}</td><td class="sayi">${sayi(st.n[b])}</td></tr>`).join('')}
      <tr><td>—</td><td>hiç görülmedi</td><td>yeni</td><td class="sayi">${sayi(st.n[0])}</td></tr></tbody></table></div>`;
    h += '<div class="panel"><h2>Kitap ilerlemesi</h2>' + VERI.kitaplar.map(k => {
      const s = istat(k.desteler.flatMap(d => d.kartlar));
      return `<div class="kitap-ilerleme"><span>${esc(k.kisa)} <small style="color:var(--muted)">· ${sayi(s.gorulen)}/${sayi(s.toplam)} görüldü</small></span>${cubuk(s)}<span class="yuzde">%${s.ustalik}</span></div>`;
    }).join('') + '<p class="bilgi">Yüzde = ustalık (kartların kutu ortalaması ÷ 5). Bölüm ayrıntısı Desteler sekmesinde.</p></div>';
    h += `<div class="panel"><h2>İlerleme kaydı</h2><p>${depoVar
      ? 'İlerleme bu tarayıcıda saklanıyor (localStorage — yalnız bu bilgisayar ve bu tarayıcı).'
      : '<b>Tarayıcı kalıcı depolamaya izin vermiyor:</b> ilerleme yalnız bu sekme açıkken tutulur. Kaybetmemek için “Yedek indir”.'}</p>
      <div class="dugmeler"><button type="button" class="btn" id="yedekIndirBtn">Yedek indir (.json)</button>
        <button type="button" class="btn" id="yedekYukleBtn">Yedekten yükle</button><input type="file" id="yedekDosya" accept=".json,application/json" hidden>
        <button type="button" class="btn tehlike" id="sifirlaBtn">İlerlemeyi sıfırla…</button></div></div>`;
    $('#istatistik').innerHTML = h;
  }
  function yedekIndir() {
    const blob = new Blob([JSON.stringify({ uygulama: 'prova', tarih: new Date().toISOString(), veri: D })], { type: 'application/json' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = `prova-ilerleme-${bugun()}.json`;
    document.body.appendChild(a); a.click();
    setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
  }
  function yedekYukle(dosya) {
    const r = new FileReader();
    r.onload = () => {
      let v = null;
      try { const o = JSON.parse(r.result); v = o && o.uygulama === 'prova' ? o.veri : null; } catch (e) { v = null; }
      if (!v || typeof v.k !== 'object') { window.alert('Bu dosya bir Prova yedeği değil.'); return; }
      if (!window.confirm('Yedekteki ilerleme şimdikinin yerine geçsin mi?')) return;
      D.k = v.k; if (v.gun && typeof v.gun === 'object') D.gun = v.gun;
      depoYaz(); istatistikCiz();
    };
    r.readAsText(dosya);
  }
  function sifirlaAc() {
    const dlg = $('#sifirlaDlg');
    const n = topla([...secili]).filter(x => D.k[x.k.id]).length;
    const secRadyo = dlg.querySelector('input[value="secili"]');
    secRadyo.disabled = !secili.size;
    dlg.querySelector(secili.size ? 'input[value="secili"]' : 'input[value="tum"]').checked = true;
    $('#sifirlaSecili').textContent = secili.size ? `Seçili desteler (${secili.size} deste; ilerlemesi olan ${n} kart)` : 'Seçili desteler (önce Desteler sekmesinde seç)';
    $('#sifirlaTum').textContent = `Tüm ilerleme (${Object.keys(D.k).length} kart ve günlük sayaçlar)`;
    if (typeof dlg.showModal !== 'function') { if (window.confirm('Tüm ilerleme silinsin mi?')) sifirla('tum'); return; }
    dlg.returnValue = '';
    dlg.showModal();
  }
  function sifirla(kapsam) {
    if (kapsam === 'tum') { D.k = {}; D.gun = {}; }
    else for (const x of topla([...secili])) delete D.k[x.k.id];
    depoYaz();
    istatistikCiz();
  }

  // ───────── 10) Görünümler, tema, yardım ─────────
  let aktif = 'desteler';
  function gorunumAc(ad) {
    aktif = ad;
    for (const s of $$('.gorunum')) s.hidden = s.id !== 'g-' + ad;
    for (const b of $$('.sekmeler button')) {
      if (b.dataset.gorunum === ad) b.setAttribute('aria-current', 'page'); else b.removeAttribute('aria-current');
    }
    if (ad !== 'calis') { sesSustur(); if (O && !O.bitti) O.bitti = true; }
    if (ad === 'desteler') agaciCiz();
    if (ad === 'istatistik') istatistikCiz();
    if (ad === 'liste') { if (!listeKaynak) listeKaynak = { ogeler: topla([...secili]), baslik: secili.size ? seciliBaslik() : 'Seçili desteler' }; listeCiz(); }
    window.scrollTo(0, 0);
  }
  const TEMALAR = ['oto', 'light', 'dark'];
  const TEMA_AD = { oto: 'otomatik (sistem)', light: 'açık', dark: 'koyu' };
  const TEMA_IKON = { oto: '◐', light: '☼', dark: '☾' };
  function temaUygula() {
    const t = TEMALAR.includes(D.ayar.tema) ? D.ayar.tema : 'oto';
    if (t === 'oto') document.documentElement.removeAttribute('data-theme'); else document.documentElement.setAttribute('data-theme', t);
    const b = $('#temaBtn');
    b.textContent = TEMA_IKON[t];
    b.setAttribute('aria-label', 'Tema: ' + TEMA_AD[t] + ' — değiştir');
    b.title = `Tema: ${TEMA_AD[t]} — değiştir (T)`;
  }
  function temaDegistir() { D.ayar.tema = TEMALAR[(TEMALAR.indexOf(D.ayar.tema) + 1) % 3]; temaUygula(); depoYaz(); }
  function yardimAc() {
    const p = $('#sesBilgi');
    if (!SES.destek) p.textContent = 'Bu tarayıcı sesli okumayı (Web Speech API) desteklemiyor; Dinle düğmeleri gizlendi.';
    else {
      const v = SES.ses || sesBul();
      p.textContent = v ? `Dinle: tarayıcının yerleşik sesi — ${v.name} (${v.lang})${v.localService ? '' : '; bu ses internet isteyebilir'}.`
        : 'Dinle: İngilizce ses bulunamadı; tarayıcının varsayılan sesi kullanılır (Windows: Ayarlar → Saat ve dil → Konuşma → ses ekle).';
    }
    const dlg = $('#yardimDlg');
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  // ───────── 11) Olaylar ─────────
  function baglantilariKur() {
    // Ayarlar
    const boyut = $('#boyut'), kar = $('#karistir'), yon = $('#yon'), hiz = $('#hiz');
    boyut.value = String(D.ayar.boyut); if (!boyut.value) { boyut.value = '20'; D.ayar.boyut = 20; }
    kar.checked = !!D.ayar.karistir;
    yon.value = D.ayar.yon; if (!yon.value) yon.value = 'en-tr';
    hiz.value = String(D.ayar.hiz); if (!hiz.value) hiz.value = '1';
    boyut.addEventListener('change', () => { D.ayar.boyut = Number(boyut.value); depoYaz(); });
    kar.addEventListener('change', () => { D.ayar.karistir = kar.checked; depoYaz(); });
    yon.addEventListener('change', () => { D.ayar.yon = yon.value; depoYaz(); });
    hiz.addEventListener('change', () => { D.ayar.hiz = Number(hiz.value); depoYaz(); });

    // Deste ağacı
    const agac = $('#agac');
    agac.addEventListener('change', e => {
      const cb = e.target;
      if (cb.matches('input[data-deste]')) { if (cb.checked) secili.add(cb.dataset.deste); else secili.delete(cb.dataset.deste); }
      else if (cb.matches('input[data-kitap]')) {
        const kitap = VERI.kitaplar.find(k => k.id === cb.dataset.kitap);
        const desteler = kitap.desteler.filter(d => !arama.eslesen || arama.eslesen.has(d.id));
        for (const d of desteler) { if (cb.checked) secili.add(d.id); else secili.delete(d.id); }
      } else return;
      seciliKaydet(); kutulariGuncelle(); ozetGuncelle();
    });
    agac.addEventListener('click', e => {
      const b = e.target.closest('button[data-ac]');
      if (!b) return;
      const acik = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(acik));
      document.getElementById(b.getAttribute('aria-controls')).hidden = !acik;
      if (!arama.eslesen) { if (acik) acikKitap.add(b.dataset.ac); else acikKitap.delete(b.dataset.ac); D.acik = [...acikKitap]; depoYaz(); }
    });
    let zaman = 0;
    $('#ara').addEventListener('input', e => {
      clearTimeout(zaman);
      zaman = setTimeout(() => { aramaGuncelle(e.target.value); aramaBilgiCiz(); agaciCiz(); }, 160);
    });
    $('#aramaBilgi').addEventListener('click', e => {
      const b = e.target.closest('[data-arama]');
      if (!b) return;
      const ogeler = aramaOgeleri(), baslik = `Arama: “${arama.q}”`;
      if (b.dataset.arama === 'calis') oturumBaslat(ogeler, baslik); else listeAc(ogeler, baslik);
    });
    $('#tumuBtn').addEventListener('click', () => {
      for (const d of DESTE.values()) if (!arama.eslesen || arama.eslesen.has(d.id)) secili.add(d.id);
      seciliKaydet(); kutulariGuncelle(); ozetGuncelle();
    });
    $('#hicbiriBtn').addEventListener('click', () => { secili.clear(); seciliKaydet(); kutulariGuncelle(); ozetGuncelle(); });
    $('#calisBtn').addEventListener('click', () => oturumBaslat(topla([...secili]), seciliBaslik()));
    $('#listeleBtn').addEventListener('click', () => listeAc(topla([...secili]), seciliBaslik()));

    // Sekmeler
    for (const b of $$('.sekmeler button')) b.addEventListener('click', () => {
      if (b.dataset.gorunum === 'liste') listeAc(topla([...secili]), secili.size ? seciliBaslik() : 'Seçili desteler');
      else gorunumAc(b.dataset.gorunum);
    });

    // Kart modu
    $('#gosterBtn').addEventListener('click', goster);
    $('#notlar').addEventListener('click', e => { const b = e.target.closest('[data-not]'); if (b) notVer(Number(b.dataset.not)); });
    $('#bitirBtn').addEventListener('click', () => { if (O && !O.bitti) oturumBitir(); else gorunumAc('desteler'); });
    $('#sonuc').addEventListener('click', e => {
      const b = e.target.closest('[data-son]');
      if (!b || !O) return;
      if (b.dataset.son === 'yanlis') oturumBaslat([...O.bilemedim.values()], 'Bilemediklerim');
      else if (b.dataset.son === 'yeni') oturumBaslat(O.kaynak, O.baslik);
      else gorunumAc('desteler');
    });

    // Dinle (her yerde)
    document.addEventListener('click', e => { const b = e.target.closest('.dinle'); if (b) { e.preventDefault(); konus(b.dataset.ses); } });

    // Liste
    $('#liste').addEventListener('toggle', e => { const det = e.target; if (det.classList && det.classList.contains('liste-deste') && det.open) listeDoldur(det); }, true);
    $('#hepsiniAcBtn').addEventListener('click', () => {
      for (const det of $$('#liste details.liste-deste')) { listeDoldur(det); det.open = true; }
      for (const det of $$('#liste details.lk')) det.open = true;
    });
    $('#hepsiniKapatBtn').addEventListener('click', () => { for (const det of $$('#liste details')) det.open = false; });

    // İstatistik düğmeleri (içerik yeniden çizildiği için temsilci dinleyici)
    $('#istatistik').addEventListener('click', e => {
      if (e.target.closest('#yedekIndirBtn')) yedekIndir();
      else if (e.target.closest('#yedekYukleBtn')) $('#yedekDosya').click();
      else if (e.target.closest('#sifirlaBtn')) sifirlaAc();
    });
    $('#istatistik').addEventListener('change', e => { if (e.target.id === 'yedekDosya' && e.target.files[0]) yedekYukle(e.target.files[0]); });
    $('#sifirlaDlg').addEventListener('close', () => {
      const dlg = $('#sifirlaDlg');
      if (dlg.returnValue === 'tamam') sifirla(dlg.querySelector('input[name="kapsam"]:checked').value);
    });

    // Tema, yardım
    $('#temaBtn').addEventListener('click', temaDegistir);
    $('#yardimBtn').addEventListener('click', yardimAc);
    $('#yardimDlg').addEventListener('click', e => {
      const dlg = e.currentTarget;
      if (e.target.closest('[data-kapat]')) { dlg.close(); return; }
      const r = dlg.getBoundingClientRect();     // dışına (arka plana) tıklayınca kapat
      if (e.target === dlg && (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom)) dlg.close();
    });

    // Klavye
    document.addEventListener('keydown', e => {
      if (e.ctrlKey || e.metaKey || e.altKey || document.querySelector('dialog[open]')) return;
      const h = e.target;
      const yaziyor = h && (h.isContentEditable || /^(TEXTAREA|SELECT)$/.test(h.tagName) ||
        (h.tagName === 'INPUT' && !/^(checkbox|radio|button|submit|reset)$/.test(h.type)));
      if (h && h.tagName === 'INPUT' && !yaziyor && (e.key === ' ' || e.key === 'Enter')) return;   // onay kutusu kendi işini yapsın
      if (yaziyor) {
        if (e.key === 'Escape' && h.id === 'ara' && h.value) { h.value = ''; aramaGuncelle(''); aramaBilgiCiz(); agaciCiz(); }
        return;
      }
      const calisiyor = aktif === 'calis' && O && !O.bitti;
      if (calisiyor) {
        if ((e.key === ' ' || e.key === 'Enter') && !O.acik) {
          if (h.tagName === 'BUTTON' && h.id !== 'gosterBtn') return;          // odaktaki başka düğme kendi işini yapsın
          e.preventDefault(); goster(); return;
        }
        if (e.key === ' ' && O.acik && h.tagName !== 'BUTTON') { e.preventDefault(); return; }   // sayfa kaymasın
        if (O.acik && (e.key === '1' || e.key === '2' || e.key === '3')) { e.preventDefault(); notVer(Number(e.key)); return; }
        if (e.key === 'd' || e.key === 'D') { e.preventDefault(); dinleKisayol(); return; }
        if (e.key === 'Escape') { e.preventDefault(); oturumBitir(); return; }
      } else if (aktif === 'calis' && e.key === 'Escape') { gorunumAc('desteler'); return; }
      if (e.key === '/') { e.preventDefault(); if (aktif !== 'desteler') gorunumAc('desteler'); $('#ara').focus(); return; }
      if (e.key === '?') { e.preventDefault(); yardimAc(); return; }
      if (e.key === 't' || e.key === 'T') temaDegistir();
    });
  }

  // ───────── 12) Başlat ─────────
  temaUygula();
  baglantilariKur();
  agaciCiz();
})();
