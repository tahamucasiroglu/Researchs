/*! canli.js — Arastirma kitapçıklarında canlı (düzenlenip çalıştırılabilen) kod örnekleri.
 *  <pre class="canli" data-dil="html|js|ts"><code>…</code></pre> bloklarını ekranda düzenlenebilir hâle getirir.
 *  Çevrimdışı (file://) çalışır; fetch/XHR kullanmaz. Kod, sandbox'lı iframe içinde çalışır.
 *  TypeScript (vendor/) yalnız bir ts örneği ilk kez çalıştırılınca <script> ile yüklenir.
 *  Yazar kılavuzu: CANLI-ORNEK.md · Test: window.Canli.hepsiniCalistir() ya da sayfa adresine #canli-test */
(() => {
  'use strict';
  if (window.Canli) return;

  const SURUM = '1.0';
  const BETIK = document.currentScript;
  const VENDOR = new URL('vendor/', BETIK && BETIK.src ? BETIK.src : location.href).href;
  const DILLER = { html: 'HTML', js: 'JavaScript', ts: 'TypeScript' };
  const TAKMA = { javascript: 'js', typescript: 'ts', htm: 'html' };
  const MAKS_SATIR = 500;             // blok başına en çok konsol satırı
  const ONIZLEME_MIN = 24, ONIZLEME_MAKS = 640; // html önizleme yüksekliği (px)
  const DOSYA = 'canli-ornek.js';      // hata konumu için sourceURL
  const ESIK_DURDUR = 1500;            // ms: bitmeyen çalışmada "Durdur" görünür
  const DONGU_SINIRI = 2500;           // ms: korumalı döngü bu süreyi aşarsa durdurulur
  const bloklar = [];
  const kaynaklar = new Map();         // iframe penceresi → { w, no }
  const depo = { local: {}, session: {} }; // sandbox'ta localStorage yok: sayfa açıkken ortak bellek
  let tsSoz = null, tsArac = null, duyuruE = null;

  // ---------------------------------------------------------------------------------------------
  // KÖPRÜ: iframe içinde çalışır (metne çevrilip gömülür; dışarıdaki hiçbir şeye dayanmaz).
  // console.*, hatalar, alert/confirm/prompt, localStorage ve (html) boyut/bağlantı/form → postMessage.
  // ---------------------------------------------------------------------------------------------
  function kopru(A) {
    'use strict';
    var W = window, ust = W.parent, sayac = 0, kesildi = false, grup = 0, anaBitti = false;
    var sayaclar = {}, zamanlar = {}, aktif = new Set();
    var OTS = Object.prototype.toString, DERIN = 3, GENIS = 72, SINIR = 100;
    var _st = W.setTimeout, _ct = W.clearTimeout, _si = W.setInterval, _ci = W.clearInterval;
    // Sonsuz döngü koruması: olay döngüsü dönmeden A.dongu ms geçerse korumalı döngü hata fırlatır
    var dilim = performance.now(), dSay = 0;
    (function tazele() { dilim = performance.now(); _st.call(W, tazele, 100); })();
    W.__canliD = function () {
      if ((++dSay & 1023) === 0 && performance.now() - dilim > A.dongu) {
        dilim = performance.now();
        throw new RangeError('Döngü ' + (A.dongu / 1000) + ' saniyeden uzun sürdü: sonsuz döngü olabilir (canlı örnek koruması durdurdu)');
      }
    };

    function gonder(m) { m.__canli = 1; m.no = A.no; try { ust.postMessage(m, '*'); } catch (e) { /* klonlanamadı */ } }
    function say() {
      if (kesildi) return false;
      if (++sayac > A.maks) { kesildi = true; gonder({ tur: 'kesildi' }); return false; }
      return true;
    }
    function satir(duzey, metin) {
      if (!say()) return;
      if (metin.length > 20000) metin = metin.slice(0, 20000) + '… (kısaltıldı)';
      gonder({ tur: 'konsol', duzey: duzey, metin: metin, grup: grup });
    }

    // ---- değerleri okunur metne çevir (Node/DevTools benzeri) ----
    function tirnak(s) { if (s.length > 10000) s = s.slice(0, 10000) + '…'; return JSON.stringify(s); }
    function anahtar(k) { return typeof k === 'symbol' ? '[' + String(k) + ']' : /^[A-Za-z_$][\w$]*$/.test(k) ? k : JSON.stringify(k); }
    function yapici(v) {
      var p = Object.getPrototypeOf(v);
      if (p === null) return '[Object: null prototype]';
      var c = p.constructor;
      return typeof c === 'function' && c.name ? c.name : 'Object';
    }
    function fonk(f) {
      var s = ''; try { s = Function.prototype.toString.call(f); } catch (e) { /* yok */ }
      if (/^class\b/.test(s)) return '[class ' + (f.name || '(anonymous)') + ']';
      var tur = (f.constructor && f.constructor.name) || 'Function';
      return '[' + tur + (f.name ? ': ' + f.name : ' (anonymous)') + ']';
    }
    var BOS_ETIKET = /^(area|base|br|col|embed|hr|img|input|link|meta|source|track|wbr)$/;
    function etiket(el, kisa) {
      var ad = el.tagName.toLowerCase(), s = '<' + ad;
      for (var i = 0; i < el.attributes.length; i++) {
        var a = el.attributes[i];
        s += ' ' + a.name + (a.value === '' ? '' : '="' + a.value + '"');
        if (s.length > 80) { s += ' …'; break; }
      }
      s += '>';
      if (kisa || BOS_ETIKET.test(ad)) return s;
      var ic = String(el.innerHTML).replace(/\s+/g, ' ').trim();
      if (ic.length > 60) ic = ic.slice(0, 60) + '…';
      return s + ic + '</' + ad + '>';
    }
    function dugum(v, kisa) {
      if (v.nodeType === 1) return etiket(v, kisa);
      if (v.nodeType === 3) return '#text ' + tirnak(v.data);
      if (v.nodeType === 8) return '<' + '!-- ' + v.data + ' --' + '>';
      if (v.nodeType === 9) return '#document';
      return v.nodeName;
    }
    function kapla(onek, ac, kapa, parcalar) {
      if (!parcalar.length) return onek + ac + kapa;
      var bosluk = ac === '[' ? '' : ' ', tek = parcalar.join(', ');
      if (onek.length + tek.length <= GENIS && tek.indexOf('\n') < 0) return onek + ac + bosluk + tek + bosluk + kapa;
      return onek + ac + '\n' + parcalar.map(function (p) { return '  ' + p.replace(/\n/g, '\n  '); }).join(',\n') + '\n' + kapa;
    }
    function anahtarlar(v) {
      var a = Object.keys(v);
      Object.getOwnPropertySymbols(v).forEach(function (s) { if (Object.prototype.propertyIsEnumerable.call(v, s)) a.push(s); });
      return a;
    }
    function ozellik(v, k, d, gor) {
      var t = Object.getOwnPropertyDescriptor(v, k);
      if (t && (t.get || t.set)) return t.get && t.set ? '[Getter/Setter]' : t.get ? '[Getter]' : '[Setter]';
      return bicim(t ? t.value : v[k], d + 1, gor);
    }
    function hataMetni(e, ic) {
      var s = String((e && e.name) || 'Error') + (e && e.message ? ': ' + e.message : '');
      return ic ? '[' + s + ']' : s;
    }
    function bos(n) { return '<' + n + ' empty item' + (n > 1 ? 's' : '') + '>'; }
    function nesne(v, d, gor) {
      var tag = OTS.call(v), p = [], i, n = 0;
      if (tag === '[object Error]' || v instanceof Error) return hataMetni(v, d > 0);
      if (tag === '[object Date]') return isNaN(v.getTime()) ? 'Invalid Date' : v.toString();
      if (tag === '[object RegExp]') return String(v);
      if (tag === '[object Promise]') return 'Promise {…}';
      if (tag === '[object WeakMap]' || tag === '[object WeakSet]' || tag === '[object WeakRef]') return tag.slice(8, -1) + ' { <items unknown> }';
      if (v === W) return 'Window {…}';
      if (typeof Node === 'function' && v instanceof Node) return dugum(v, d > 0);
      if (typeof Event === 'function' && v instanceof Event) {
        return yapici(v) + ' { type: ' + tirnak(v.type) + ', target: ' +
          (v.target && v.target.nodeType ? dugum(v.target, true) : v.target === W ? 'Window' : String(v.target)) + ' }';
      }
      if (d > DERIN) return Array.isArray(v) ? '[Array]' : '[' + yapici(v) + ']';
      if (tag === '[object Map]') {
        v.forEach(function (x, k) { if (n++ < SINIR) p.push(bicim(k, d + 1, gor) + ' => ' + bicim(x, d + 1, gor)); });
        if (v.size > SINIR) p.push('... ' + (v.size - SINIR) + ' more items');
        return kapla(yapici(v) + '(' + v.size + ') ', '{', '}', p);
      }
      if (tag === '[object Set]') {
        v.forEach(function (x) { if (n++ < SINIR) p.push(bicim(x, d + 1, gor)); });
        if (v.size > SINIR) p.push('... ' + (v.size - SINIR) + ' more items');
        return kapla(yapici(v) + '(' + v.size + ') ', '{', '}', p);
      }
      var dizi = Array.isArray(v), dizimsi = dizi || (ArrayBuffer.isView(v) && !(v instanceof DataView)) ||
        (typeof NodeList === 'function' && v instanceof NodeList) || (typeof HTMLCollection === 'function' && v instanceof HTMLCollection);
      if (dizimsi) {
        var len = v.length, bosSay = 0;
        for (i = 0; i < len && p.length < SINIR; i++) {
          if (!(i in v)) { bosSay++; continue; }
          if (bosSay) { p.push(bos(bosSay)); bosSay = 0; }
          p.push(v[i] && v[i].nodeType ? dugum(v[i], true) : bicim(v[i], d + 1, gor));
        }
        if (bosSay) p.push(bos(bosSay));
        if (i < len) p.push('... ' + (len - i) + ' more items');
        if (dizi) anahtarlar(v).forEach(function (k) { if (typeof k === 'symbol' || !/^\d+$/.test(k)) p.push(anahtar(k) + ': ' + ozellik(v, k, d, gor)); });
        var ad = yapici(v);
        return kapla(dizi && ad === 'Array' ? '' : ad + '(' + len + ') ', '[', ']', p);
      }
      if (tag === '[object ArrayBuffer]') return 'ArrayBuffer { byteLength: ' + v.byteLength + ' }';
      var ks = anahtarlar(v);
      for (i = 0; i < ks.length && i < SINIR; i++) p.push(anahtar(ks[i]) + ': ' + ozellik(v, ks[i], d, gor));
      if (ks.length > SINIR) p.push('... ' + (ks.length - SINIR) + ' more properties');
      var y = yapici(v);
      return kapla(y === 'Object' ? '' : y + ' ', '{', '}', p);
    }
    function bicim(v, d, gor) {
      var t = typeof v;
      if (v === null) return 'null';
      if (t === 'string') return tirnak(v);
      if (t === 'number') return v === 0 && 1 / v < 0 ? '-0' : String(v);
      if (t === 'bigint') return String(v) + 'n';
      if (t === 'symbol') return String(v);
      if (t === 'function') return fonk(v);
      if (t !== 'object') return String(v);
      if (gor.indexOf(v) >= 0) return '[Circular]';
      try { return nesne(v, d, gor.concat([v])); } catch (e) { return '[nesne]'; }
    }
    function yazi(args) {
      var a = Array.prototype.slice.call(args), parca = [];
      if (typeof a[0] === 'string' && a.length > 1 && /%[sdifoOjc%]/.test(a[0])) {
        parca.push(a.shift().replace(/%([sdifoOjc%])/g, function (m, k) {
          if (k === '%') return '%';
          if (!a.length) return m;
          var x = a.shift();
          if (k === 'c') return '';
          if (k === 's') return typeof x === 'string' ? x : bicim(x, 1, []);
          if (k === 'd' || k === 'i') return typeof x === 'object' || typeof x === 'symbol' ? 'NaN' : String(parseInt(x, 10));
          if (k === 'f') return typeof x === 'symbol' ? 'NaN' : String(parseFloat(x));
          return bicim(x, 0, []);
        }));
      }
      a.forEach(function (x) { parca.push(typeof x === 'string' ? x : bicim(x, 0, [])); });
      return parca.join(' ');
    }

    // ---- console ----
    var C = W.console, asil = {};
    function sar(ad, fn) {
      asil[ad] = C[ad];
      C[ad] = function () {
        try { fn.apply(null, arguments); } catch (e) { /* konsol bozulmasın */ }
        if (typeof asil[ad] === 'function') { try { asil[ad].apply(C, arguments); } catch (e) { /* yok */ } }
      };
    }
    ['log', 'info', 'warn', 'error', 'debug'].forEach(function (d) { sar(d, function () { satir(d, yazi(arguments)); }); });
    sar('dir', function (v) { satir('log', bicim(v, 0, [])); });
    sar('trace', function () { satir('log', 'Trace' + (arguments.length ? ': ' + yazi(arguments) : '')); });
    sar('assert', function (k) {
      if (k) return;
      var r = Array.prototype.slice.call(arguments, 1);
      satir('error', 'Assertion failed' + (r.length ? ': ' + yazi(r) : ''));
    });
    function etk(e) { return e === undefined ? 'default' : String(e); }
    function ms(x) { return (Math.round(x * 1000) / 1000) + ' ms'; }
    sar('count', function (e) { var k = etk(e); sayaclar[k] = (sayaclar[k] || 0) + 1; satir('log', k + ': ' + sayaclar[k]); });
    sar('countReset', function (e) { sayaclar[etk(e)] = 0; });
    sar('time', function (e) { zamanlar[etk(e)] = performance.now(); });
    sar('timeLog', function (e) {
      var k = etk(e), r = Array.prototype.slice.call(arguments, 1);
      if (!(k in zamanlar)) { satir('warn', "Timer '" + k + "' does not exist"); return; }
      satir('log', k + ': ' + ms(performance.now() - zamanlar[k]) + (r.length ? ' ' + yazi(r) : ''));
    });
    sar('timeEnd', function (e) {
      var k = etk(e);
      if (!(k in zamanlar)) { satir('warn', "Timer '" + k + "' does not exist"); return; }
      satir('log', k + ': ' + ms(performance.now() - zamanlar[k])); delete zamanlar[k];
    });
    sar('group', function () { satir('grup', arguments.length ? yazi(arguments) : 'console.group'); grup++; });
    sar('groupCollapsed', function () { satir('grup', arguments.length ? yazi(arguments) : 'console.group'); grup++; });
    sar('groupEnd', function () { if (grup > 0) grup--; });
    sar('clear', function () { gonder({ tur: 'temizle' }); });
    function hucre(x) { return typeof x === 'string' ? x : bicim(x, DERIN, []); }
    sar('table', function (v, sutunlar) {
      if (v === null || typeof v !== 'object') { satir('log', yazi([v])); return; }
      var girdiler = [], tag = OTS.call(v);
      if (tag === '[object Map]') v.forEach(function (x, k) { girdiler.push([hucre(k), x]); });
      else if (tag === '[object Set]') { var j = 0; v.forEach(function (x) { girdiler.push([String(j++), x]); }); }
      else Object.keys(v).forEach(function (k) { girdiler.push([k, v[k]]); });
      var bas = [], deger = false, satirlar = [];
      girdiler.slice(0, SINIR).forEach(function (g) {
        var r = { '(index)': g[0] }, x = g[1];
        if (x !== null && typeof x === 'object' && OTS.call(x) !== '[object Date]') {
          Object.keys(x).forEach(function (k) {
            if (Array.isArray(sutunlar) && sutunlar.indexOf(k) < 0) return;
            if (bas.indexOf(k) < 0) bas.push(k);
            r[k] = hucre(x[k]);
          });
        } else { deger = true; r.Value = hucre(x); }
        satirlar.push(r);
      });
      var basliklar = ['(index)'].concat(bas, deger ? ['Value'] : []);
      if (!say()) return;
      gonder({ tur: 'tablo', grup: grup, basliklar: basliklar, satirlar: satirlar.map(function (r) {
        return basliklar.map(function (h) { return Object.prototype.hasOwnProperty.call(r, h) ? r[h] : ''; });
      }) });
    });

    // ---- hatalar ----
    var dosyaRe = new RegExp(A.dosya.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ':(\\d+):(\\d+)');
    function hataMi(e) { return e !== null && typeof e === 'object' && (OTS.call(e) === '[object Error]' || e instanceof Error); }
    function hataBildir(kaynak, e, ev) {
      var m = hataMi(e) && typeof e.stack === 'string' ? dosyaRe.exec(e.stack) : null;
      var k = m ? { satir: +m[1], sutun: +m[2], yer: 'ornek' } : null;
      if (!k && ev && ev.lineno) {
        var f = String(ev.filename || '');
        if (f.indexOf(A.dosya) >= 0 || (A.blob && f === A.blob)) k = { satir: ev.lineno, sutun: ev.colno, yer: 'ornek' };
        else if (f === '' || f.indexOf('about:srcdoc') === 0) k = { satir: ev.lineno, sutun: ev.colno, yer: A.mod === 'html' ? 'sayfa' : 'belge' };
      }
      var ad = '', mesaj;
      if (hataMi(e)) { ad = String(e.name || 'Error'); mesaj = String(e.message); }
      else if (e === undefined && ev) mesaj = String(ev.message || 'Bilinmeyen hata').replace(/^Uncaught\s+/, '');
      else mesaj = 'throw ' + bicim(e, 0, []);
      gonder({ tur: 'hata', kaynak: kaynak, ad: ad, mesaj: mesaj, satir: k && k.satir, sutun: k && k.sutun, yer: k && k.yer });
    }
    W.addEventListener('error', function (ev) {
      var h = ev.target;
      if (h && h !== W && h.nodeType === 1) { // img/script/link kaynağı yüklenemedi (yakalama evresi)
        satir('warn', 'Yüklenemedi: <' + h.tagName.toLowerCase() + '> ' + (h.currentSrc || h.src || h.href || '') + ' (canlı örnek çevrimdışı çalışır)');
        return;
      }
      hataBildir('calisma', ev.error === null ? undefined : ev.error, ev);
    }, true);
    W.addEventListener('unhandledrejection', function (ev) { hataBildir('promise', ev.reason, null); });

    // ---- pencereler (sandbox'ta açılmaz → konsola) ----
    function cagri(ad, m) { return ad + '(' + (m === undefined ? '' : JSON.stringify(String(m))) + ')'; }
    W.alert = function (m) { satir('sistem', cagri('alert', m) + ' — canlı örnekte pencere açılmaz; mesaj buraya yazıldı'); };
    W.confirm = function (m) { satir('sistem', cagri('confirm', m) + ' → true (pencere açılmaz; "Tamam" sayıldı)'); return true; };
    W.prompt = function (m, v) {
      var r = v === undefined || v === null ? '' : String(v);
      satir('sistem', cagri('prompt', m) + ' → ' + JSON.stringify(r) + ' (pencere açılmaz; varsayılan değer döndü)');
      return r;
    };
    W.open = function (u) { satir('sistem', cagri('window.open', u) + ' — canlı örnekte yeni pencere açılmaz'); return null; };
    W.print = function () { satir('sistem', 'print() — canlı örnekte yazdırma yok'); };

    // ---- localStorage / sessionStorage (sandbox'ta yasak → bellek içi, sayfa açıkken bloklar arası ortak) ----
    function depoYap(tur) {
      var veri = Object.create(null), ilk = (A.depo && A.depo[tur]) || {};
      Object.keys(ilk).forEach(function (k) { veri[k] = String(ilk[k]); });
      function kaydet() { var o = {}; Object.keys(veri).forEach(function (k) { o[k] = veri[k]; }); gonder({ tur: 'depo', hangi: tur, veri: o }); }
      return {
        getItem: function (k) { k = String(k); return k in veri ? veri[k] : null; },
        setItem: function (k, v) { veri[String(k)] = String(v); kaydet(); },
        removeItem: function (k) { delete veri[String(k)]; kaydet(); },
        clear: function () { Object.keys(veri).forEach(function (k) { delete veri[k]; }); kaydet(); },
        key: function (i) { var ks = Object.keys(veri); return i >= 0 && i < ks.length ? ks[i] : null; },
        get length() { return Object.keys(veri).length; }
      };
    }
    ['localStorage', 'sessionStorage'].forEach(function (ad, i) {
      try { void W[ad].length; } catch (e) {
        try { Object.defineProperty(W, ad, { value: depoYap(i ? 'session' : 'local'), configurable: true }); } catch (x) { /* yok */ }
      }
    });

    var bu = document.currentScript;
    if (bu && bu.parentNode) bu.parentNode.removeChild(bu);

    if (A.mod === 'html') {
      // ---- önizleme: yükseklik, yükleme, bağlantı ve form ----
      var son = -1;
      var olc = function () {
        var de = document.documentElement; if (!de) return;
        var h = de.scrollHeight > de.clientHeight + 1 ? de.scrollHeight : Math.ceil(de.getBoundingClientRect().height);
        if (h !== son) { son = h; gonder({ tur: 'boyut', h: h }); }
      };
      var ro = typeof ResizeObserver === 'function' ? new ResizeObserver(olc) : null;
      document.addEventListener('DOMContentLoaded', function () {
        olc();
        if (ro) { ro.observe(document.documentElement); if (document.body) ro.observe(document.body); }
      });
      W.addEventListener('load', function () { olc(); gonder({ tur: 'yuklendi' }); _st.call(W, olc, 250); });
      document.addEventListener('click', function (e) {
        var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
        if (!a || e.defaultPrevented) return;
        var href = a.getAttribute('href') || '';
        if (href.charAt(0) === '#') return; // sayfa içi bağlantı çalışsın
        e.preventDefault();
        satir('sistem', 'Bağlantı tıklandı: ' + href + (a.target ? ' (target="' + a.target + '")' : '') + ' — canlı örnekte sayfa değişmez');
      });
      document.addEventListener('submit', function (e) {
        if (e.defaultPrevented) return;
        e.preventDefault();
        var f = e.target, veri = {};
        try {
          new FormData(f, e.submitter || undefined).forEach(function (v, k) {
            var x = typeof v === 'string' ? v : '[dosya: ' + v.name + ']';
            veri[k] = k in veri ? [].concat(veri[k], x) : x;
          });
        } catch (x) { /* yok */ }
        satir('sistem', 'Form gönderildi: ' + (f.getAttribute('method') || 'get').toUpperCase() + ' ' + (f.getAttribute('action') || '(action yok)') +
          ' ' + bicim(veri, 0, []) + ' — canlı örnekte gerçekten gönderilmez');
      });
      return;
    }

    // ---- js/ts: kodu async sarmalayıcıyla çalıştır (top-level await, modül gibi kapsam, strict) ----
    function sessizMi() { if (anaBitti && aktif.size === 0) gonder({ tur: 'sessiz' }); }
    W.setTimeout = function (fn, sure) {
      if (typeof fn !== 'function') return _st.apply(W, arguments);
      var args = Array.prototype.slice.call(arguments, 2), id;
      id = _st.call(W, function () {
        aktif.delete(id);
        try { fn.apply(W, args); } finally { _st.call(W, sessizMi, 0); }
      }, sure);
      aktif.add(id);
      return id;
    };
    W.setInterval = function (fn, sure) {
      if (typeof fn !== 'function') return _si.apply(W, arguments);
      var args = Array.prototype.slice.call(arguments, 2);
      var id = _si.call(W, function () { fn.apply(W, args); }, sure);
      aktif.add(id);
      return id;
    };
    W.clearTimeout = function (id) { var v = aktif.delete(id); _ct.call(W, id); if (v) _st.call(W, sessizMi, 0); };
    W.clearInterval = function (id) { var v = aktif.delete(id); _ci.call(W, id); if (v) _st.call(W, sessizMi, 0); };

    var t0 = 0, basladi = false;
    W.__canliExports = {};
    W.__canliModule = { exports: W.__canliExports };
    W.__canliRequire = function (ad) {
      throw new Error('"' + ad + '" içe aktarılamaz: canlı örnek çevrimdışı ve tek dosya çalışır, paket/dosya yükleyemez.');
    };
    W.__canliBasla = function () { basladi = true; t0 = performance.now(); };
    W.__canliBitti = function (hataVar, e) {
      if (hataVar) hataBildir('calisma', e, null);
      anaBitti = true;
      gonder({ tur: 'bitti', sure: performance.now() - t0, bekleyen: aktif.size, hata: !!hataVar });
    };
    var s = document.createElement('script');
    s.textContent = 'window.__canliBasla();(async function (exports, require, module) {"use strict";\n' + A.kod +
      '\n}).call(undefined, window.__canliExports, window.__canliRequire, window.__canliModule)' +
      '.then(function () { window.__canliBitti(false); }, function (e) { window.__canliBitti(true, e); });\n//# sourceURL=' + A.dosya;
    // Blob URL'li dış betik: sözdizimi hatası satır numarasıyla bildirilir (satır içi betikte konum kaybolur)
    var hedef = document.body || document.documentElement, blobUrl = '';
    function sozdizimiBitti() { if (!basladi) { anaBitti = true; gonder({ tur: 'bitti', sure: 0, bekleyen: 0, hata: true, sozdizimi: true }); } }
    try { blobUrl = URL.createObjectURL(new Blob([s.textContent], { type: 'text/javascript' })); } catch (e) { blobUrl = ''; }
    if (blobUrl) {
      A.blob = blobUrl;
      var b = document.createElement('script');
      b.src = blobUrl;
      b.onload = sozdizimiBitti;
      b.onerror = function () { A.blob = ''; hedef.appendChild(s); sozdizimiBitti(); };
      hedef.appendChild(b);
    } else { hedef.appendChild(s); sozdizimiBitti(); }
  }

  const KOPRU = '(' + kopru.toString() + ')';
  const KOPRU_SATIR = (KOPRU.match(/\n/g) || []).length;
  if (/<\/script|<!--|<script/i.test(KOPRU)) console.error('[canli] köprü kodunda HTML ayrıştırıcıyı bozacak dizi var');
  const kopruBetigi = A => '<script>' + KOPRU + '(' + JSON.stringify(A).replace(/</g, '\\u003c') + ');<\/script>';

  // ---------------------------------------------------------------------------------------------
  // Yardımcılar
  // ---------------------------------------------------------------------------------------------
  function el(etiket, oz, ...cocuklar) {
    const e = document.createElement(etiket);
    if (oz) for (const [k, v] of Object.entries(oz)) {
      if (v == null || v === false) continue;
      if (k === 'class') e.className = v;
      else if (k.startsWith('on')) e.addEventListener(k.slice(2), v);
      else e.setAttribute(k, v === true ? '' : v);
    }
    for (const c of cocuklar) if (c != null && c !== false) e.append(c);
    return e;
  }
  const uyku = ms => new Promise(r => setTimeout(r, ms));
  const kare = () => new Promise(r => {
    let oldu = false; const f = () => { if (!oldu) { oldu = true; r(); } };
    requestAnimationFrame(() => setTimeout(f, 0)); setTimeout(f, 80);
  });
  function duyur(metin) {
    if (!duyuruE) { duyuruE = el('div', { class: 'canli-gizli', role: 'status', 'aria-live': 'polite' }); document.body.append(duyuruE); }
    duyuruE.textContent = ''; setTimeout(() => { duyuruE.textContent = metin; }, 30);
  }
  function betikYukle(src) {
    return new Promise((tamam, red) => {
      const s = document.createElement('script');
      s.src = src; s.async = false;
      s.onload = () => tamam();
      s.onerror = () => { s.remove(); red(new Error(src.replace(VENDOR, 'vendor/') + ' yüklenemedi')); };
      document.head.append(s);
    });
  }

  // Kaynak haritası (source map) çözücü: üretilen JS konumu → TypeScript konumu
  function haritaCoz(mappings) {
    const B = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/';
    const satirlar = []; let kSatir = 0, kSutun = 0;
    for (const satir of mappings.split(';')) {
      const parca = []; let uSutun = 0;
      if (satir) for (const seg of satir.split(',')) {
        const v = []; let deger = 0, kay = 0;
        for (let i = 0; i < seg.length; i++) {
          let c = B.indexOf(seg[i]); const devam = c & 32; c &= 31; deger += c << kay;
          if (devam) kay += 5; else { const eksi = deger & 1; deger >>>= 1; v.push(eksi ? -deger : deger); deger = 0; kay = 0; }
        }
        uSutun += v[0];
        if (v.length >= 4) { kSatir += v[2]; kSutun += v[3]; parca.push([uSutun, kSatir, kSutun]); }
      }
      satirlar.push(parca);
    }
    return satirlar;
  }
  function haritaBul(h, satir0, sutun0) {
    const p = h[satir0];
    if (!p || !p.length) return null;
    let en = p[0];
    for (const s of p) { if (s[0] <= sutun0) en = s; else break; }
    return { satir: en[1] + 1, sutun: en[2] + 1 };
  }

  // Sık JavaScript hataları için Türkçe ipucu
  const IPUCLARI = [
    [/JSON/, 'JSON metni geçersiz: çift tırnak, virgül ve parantezleri denetle.'],
    [/is not defined/, 'Bu ad tanımlı değil: yazım hatası olabilir ya da let/const ile tanımlanmamış.'],
    [/Cannot read properties of (undefined|null)/, 'undefined/null bir değerin özelliği okunmaya çalışıldı: değer henüz yok ya da ad yanlış.'],
    [/Cannot set properties of (undefined|null)/, 'undefined/null bir değere özellik yazılmaya çalışıldı.'],
    [/is not a function/, 'Fonksiyon olmayan bir şey çağrıldı: adı ya da türü yanlış olabilir.'],
    [/Assignment to constant variable/, 'const ile tanımlanan değişkene yeniden değer atanamaz; değişecekse let kullan.'],
    [/before initialization/, 'let/const değişkeni tanımlandığı satırdan önce kullanıldı.'],
    [/has already been declared/, 'Aynı ad ikinci kez tanımlandı.'],
    [/Unexpected end of input/, 'Kod yarıda bitti: kapanmamış parantez, süslü parantez ya da tırnak var.'],
    [/Cannot use import statement|Unexpected token 'export'|import declarations? may only|Cannot use 'import\.meta'/, 'import/export canlı örnekte kullanılamaz (tek dosya, çevrimdışı).'],
    [/await is only valid/, 'await yalnız async fonksiyon içinde (ya da en üst düzeyde) kullanılabilir.'],
    [/Unexpected token|Unexpected identifier|Unexpected string|Unexpected number|missing \) after|Invalid or unexpected token|Unexpected strict mode reserved word/,
      'Sözdizimi hatası: bu konumda beklenmeyen bir şey var (eksik/fazla parantez, virgül ya da tırnak).'],
    [/is not iterable/, 'for...of ya da ... (yayma) yinelenemeyen bir değere uygulandı.'],
    [/Maximum call stack size exceeded/, 'Fonksiyon kendini durmadan çağırıyor (bitmeyen özyineleme).'],
    [/Invalid array length/, 'Dizi uzunluğu geçersiz (negatif ya da çok büyük).'],
    [/sonsuz döngü olabilir/, 'Döngü koşulu hiç yanlış olmuyor olabilir (ör. sayaç artırılmamış: i++ unutulmuş).'],
  ];
  const ipucu = mesaj => { for (const [re, m] of IPUCLARI) if (re.test(mesaj)) return m; return ''; };

  // Sonsuz döngü koruması: kod aynı sayfa sürecinde çalıştığından takılan bir döngü kitabı da dondurur.
  // Süslü parantezli while/for/do gövdelerinin başına (aynı satıra) __canliD(); eklenir; satır numaraları değişmez.
  // Küçük bir tarayıcı: dizgi, şablon, yorum ve düzenli ifade (regex) içlerini atlar.
  const KORUMA = '__canliD();';
  function donguKoruma(kod) {
    const n = kod.length, eklenecek = [];
    let i = 0, onceki = ''; // önceki anlamlı simge: regex/bölme ayrımı için
    const kelimeKar = c => /[\w$]/.test(c);
    const REGEX_ONCE = /^(?:return|typeof|instanceof|in|of|new|delete|void|throw|case|do|else|yield|await)$/;
    function bosluk(j) {
      for (;;) {
        while (j < n && /\s/.test(kod[j])) j++;
        if (kod[j] === '/' && kod[j + 1] === '/') { while (j < n && kod[j] !== '\n') j++; continue; }
        if (kod[j] === '/' && kod[j + 1] === '*') { const k = kod.indexOf('*/', j + 2); j = k < 0 ? n : k + 2; continue; }
        return j;
      }
    }
    function dizgi(j) { // j: tırnak; dönüş: kapanıştan sonrası
      const q = kod[j]; j++;
      while (j < n && kod[j] !== q && kod[j] !== '\n') j += kod[j] === '\\' ? 2 : 1;
      return j + 1;
    }
    function sablon(j) { // j: ` ; ${ … } içlerini de atlar
      j++;
      while (j < n && kod[j] !== '`') {
        if (kod[j] === '\\') j += 2;
        else if (kod[j] === '$' && kod[j + 1] === '{') j = kapanis(j + 1, '{', '}');
        else j++;
      }
      return j + 1;
    }
    function regex(j) {
      j++; let sinif = false;
      while (j < n && kod[j] !== '\n') {
        const c = kod[j];
        if (c === '\\') { j += 2; continue; }
        if (c === '[') sinif = true; else if (c === ']') sinif = false; else if (c === '/' && !sinif) { j++; break; }
        j++;
      }
      while (j < n && /[a-z]/i.test(kod[j])) j++;
      return j;
    }
    function atla(j, onc) { // j bir dizgi/yorum/şablon/regex başıysa sonrasını, değilse -1 döndürür
      const c = kod[j];
      if (c === '"' || c === "'") return dizgi(j);
      if (c === '`') return sablon(j);
      if (c === '/' && (kod[j + 1] === '/' || kod[j + 1] === '*')) return bosluk(j);
      if (c === '/' && !(/[\w$)\]}]$/.test(onc) && !REGEX_ONCE.test(onc))) return regex(j);
      return -1;
    }
    function kapanis(j, ac, kapa) { // j: açılış; dönüş: eşleşen kapanıştan sonrası
      let derin = 0, onc = ac;
      while (j < n) {
        const k = atla(j, onc);
        if (k >= 0) { j = k; onc = 'x'; continue; }
        const c = kod[j];
        if (c === ac) derin++;
        else if (c === kapa && --derin === 0) return j + 1;
        if (!/\s/.test(c)) onc = c;
        j++;
      }
      return n;
    }
    while (i < n) {
      const k = atla(i, onceki);
      if (k >= 0) { i = k; onceki = 'x'; continue; }
      const c = kod[i];
      if (kelimeKar(c)) {
        let j = i; while (j < n && kelimeKar(kod[j])) j++;
        const kelime = kod.slice(i, j);
        const nokta = onceki === '.';
        onceki = kelime; i = j;
        if (nokta) continue;
        if (kelime === 'while' || kelime === 'for') {
          let p = bosluk(i);
          if (kelime === 'for' && kod.startsWith('await', p)) p = bosluk(p + 5);
          if (kod[p] !== '(') continue;
          const son = kapanis(p, '(', ')');
          const g = bosluk(son);
          if (kod[g] === '{') eklenecek.push(g + 1);
          i = son; onceki = ')';
        } else if (kelime === 'do') {
          const g = bosluk(i);
          if (kod[g] === '{') eklenecek.push(g + 1);
        }
        continue;
      }
      if (!/\s/.test(c)) onceki = c;
      i++;
    }
    if (!eklenecek.length) return kod;
    let s = '', son = 0;
    for (const p of eklenecek) { s += kod.slice(son, p) + KORUMA; son = p; }
    return s + kod.slice(son);
  }

  function metniAl(pre) {
    const kod = pre.querySelector(':scope > code') || pre;
    const uyarilar = [];
    let s;
    if (kod.querySelector('*')) {
      uyarilar.push('Kodun içinde HTML etiketi ayrıştırılmış: bloktaki < ve & karakterleri &lt; ve &amp; olarak yazılmalı (kod eksik görünebilir).');
      s = Array.from(kod.childNodes, n => n.nodeType === 1 ? n.outerHTML : n.textContent).join('');
    } else s = kod.textContent;
    s = s.replace(/\r\n?/g, '\n').replace(/^(?:[ \t]*\n)+/, '').replace(/\s+$/, '');
    const girintiler = s.split('\n').filter(l => l.trim()).map(l => /^[ \t]*/.exec(l)[0].length);
    const en = girintiler.length ? Math.min(...girintiler) : 0;
    if (en) s = s.split('\n').map(l => l.slice(Math.min(en, /^[ \t]*/.exec(l)[0].length))).join('\n');
    return { metin: s, uyarilar, kodE: kod };
  }

  // ---------------------------------------------------------------------------------------------
  // Blok kurulumu
  // ---------------------------------------------------------------------------------------------
  const io = 'IntersectionObserver' in window ? new IntersectionObserver(girdiler => {
    for (const g of girdiler) {
      if (!g.isIntersecting) continue;
      io.unobserve(g.target);
      const w = g.target.__canli;
      if (w && w.calismaNo === 0) calistir(w);
    }
  }, { rootMargin: '300px 0px' }) : null;

  function kur() {
    document.querySelectorAll('pre.canli').forEach(pre => { if (!pre.hasAttribute('data-canli-kuruldu')) olustur(pre); });
    requestAnimationFrame(() => { // önce hepsini yaz, sonra hepsini oku: tek yerleşim hesabı
      const yeni = bloklar.filter(w => !w.boyutlandi);
      for (const w of yeni) { w.ta.rows = 1; w.ta.style.height = 'auto'; }
      const h = yeni.map(w => w.ta.scrollHeight + w.ta.offsetHeight - w.ta.clientHeight);
      yeni.forEach((w, i) => { w.ta.style.height = h[i] + 'px'; w.boyutlandi = true; });
    });
    if (location.hash === '#canli-test') testModu();
  }

  function olustur(pre) {
    pre.setAttribute('data-canli-kuruldu', '');
    const ham = (pre.getAttribute('data-dil') || '').trim().toLowerCase();
    const dil = TAKMA[ham] || ham;
    if (!DILLER[dil]) { console.warn('[canli] bilinmeyen data-dil="' + ham + '" (html, js ya da ts olmalı)', pre); return; }
    const sira = bloklar.length + 1;
    const { metin, uyarilar, kodE } = metniAl(pre);
    const otomatik = (pre.getAttribute('data-otomatik') || '').toLowerCase();
    const yuk = parseInt(pre.getAttribute('data-yukseklik') || '', 10);
    const w = {
      sira, dil, pre, kodE, orijinal: metin, uyarilar,
      baslik: pre.getAttribute('data-baslik') || '',
      beklenen: (pre.getAttribute('data-beklenen') || '').toLowerCase() === 'hata',
      otomatik: otomatik ? otomatik === 'evet' : dil === 'html',
      sabitYukseklik: yuk > 0 ? yuk : 0,
      calismaNo: 0, iframe: null, pencere: null, kaydir: 0, harita: null, durum: 'bos',
      kayit: { konsol: [], hatalar: [], tip: [] }, satirSayisi: 0, tabSerbest: false, gutterN: 0,
    };
    const kimlik = pre.id || ('canli-' + sira);
    if (pre.id) pre.removeAttribute('id');

    w.ta = el('textarea', {
      class: 'canli-kod', spellcheck: 'false', autocomplete: 'off', autocorrect: 'off', autocapitalize: 'off', wrap: 'off',
      rows: String(metin.split('\n').length), 'aria-label': 'Kod: ' + DILLER[dil] + ' (düzenlenebilir)', 'aria-describedby': kimlik + '-ipucu',
    });
    w.ta.value = metin;
    w.gutter = el('div', { class: 'canli-satirlar', 'aria-hidden': 'true' });
    w.calistirD = el('button', { type: 'button', class: 'canli-dugme canli-calistir', 'aria-keyshortcuts': 'Control+Enter', title: 'Çalıştır (Ctrl+Enter)', onclick: () => calistir(w) },
      'Çalıştır', el('kbd', null, 'Ctrl+Enter'));
    w.durdurD = el('button', { type: 'button', class: 'canli-dugme canli-durdur', hidden: true, onclick: () => durdur(w, true) }, 'Durdur');
    w.sifirlaD = el('button', { type: 'button', class: 'canli-dugme', title: 'Kodu ilk hâline döndür (Ctrl+Z ile geri alınır)', onclick: () => sifirla(w) }, 'Sıfırla');
    w.kopyalaD = el('button', { type: 'button', class: 'canli-dugme', onclick: () => kopyala(w) }, 'Kopyala');
    w.degistiE = el('span', { class: 'canli-degisti', hidden: true }, 'değiştirildi');
    const cubuk = el('div', { class: 'canli-cubuk' },
      el('span', { class: 'canli-dil', lang: 'en' }, DILLER[dil]),
      w.baslik ? el('span', { class: 'canli-baslik' }, w.baslik) : null,
      w.beklenen ? el('span', { class: 'canli-beklenen', title: 'Bu örnek bir hatayı göstermek için yazıldı' }, 'hata bekleniyor') : null,
      w.degistiE, el('span', { class: 'canli-bosluk' }), w.calistirD, w.durdurD, w.sifirlaD, w.kopyalaD);
    w.durumE = el('div', { class: 'canli-durum', role: 'status', 'aria-live': 'polite' });
    w.tipE = el('div', { class: 'canli-tip', hidden: true });
    w.konsol = el('div', { class: 'canli-konsol', role: 'log', 'aria-label': 'Konsol çıktısı', hidden: true });
    w.onizlemeYeri = dil === 'html' ? el('div', { class: 'canli-onizleme-yeri' }) : null;
    w.jsE = dil === 'ts' ? el('details', { class: 'canli-js', hidden: true }, el('summary', null, 'Üretilen JavaScript (tipler silinir)'), el('pre')) : null;
    w.cikti = el('div', { class: 'canli-cikti', hidden: true }, w.tipE, w.onizlemeYeri, w.konsol, w.jsE);
    w.kutu = el('div', {
      class: 'canli-kutu', id: kimlik, 'data-dil': dil, role: 'group',
      'aria-label': 'Canlı örnek ' + sira + ': ' + DILLER[dil] + (w.baslik ? ' — ' + w.baslik : ''),
    }, cubuk,
    uyarilar.length ? el('div', { class: 'canli-yazar-uyari', role: 'note' }, 'Yazar uyarısı: ' + uyarilar.join(' ')) : null,
    el('div', { class: 'canli-editor' }, w.gutter, w.ta),
    el('p', { class: 'canli-gizli', id: kimlik + '-ipucu' }, 'Ctrl+Enter: çalıştır. Tab: girinti, Shift+Tab: girintiyi azalt. Alandan Tab ile çıkmak için önce Esc.'),
    w.durumE, w.cikti);
    w.kutu.__canli = w;
    satirNumaralari(w);

    w.ta.addEventListener('keydown', e => tus(w, e));
    w.ta.addEventListener('blur', () => { w.tabSerbest = false; });
    w.ta.addEventListener('input', () => {
      satirNumaralari(w, null);
      w.ta.style.height = 'auto';
      w.ta.style.height = (w.ta.scrollHeight + w.ta.offsetHeight - w.ta.clientHeight) + 'px';
      w.degistiE.hidden = w.ta.value === w.orijinal;
      w.kodE.textContent = w.ta.value; // ekrandan yazdırırken düzenlenmiş kod basılsın
    });

    pre.classList.add('canli-kaynak');
    pre.after(w.kutu);
    bloklar.push(w);
    if (w.otomatik) { if (io) io.observe(w.kutu); else calistir(w); }
  }

  function satirNumaralari(w, isaretli) {
    const n = w.ta.value.split('\n').length;
    if (n === w.gutterN && !isaretli && !w.gutterIsaretli) return;
    const frag = document.createDocumentFragment();
    for (let i = 1; i <= n; i++) {
      const s = document.createElement('span');
      s.textContent = String(i);
      if (isaretli && isaretli.has(i)) s.className = 'canli-hatali';
      frag.append(s);
    }
    w.gutter.replaceChildren(frag);
    w.gutterN = n; w.gutterIsaretli = !!(isaretli && isaretli.size);
  }

  // ---------------------------------------------------------------------------------------------
  // Düzenleyici tuşları: Ctrl+Enter, Tab/Shift+Tab girinti, Esc (Tab'ı serbest bırak), Enter girintisi
  // ---------------------------------------------------------------------------------------------
  function yaz(ta, metin, bas = ta.selectionStart, son = ta.selectionEnd) {
    if (document.activeElement !== ta) ta.focus({ preventScroll: true });
    ta.setSelectionRange(bas, son);
    let ok = false;
    try { ok = metin === '' ? document.execCommand('delete') : document.execCommand('insertText', false, metin); } catch (e) { ok = false; }
    if (!ok) { ta.setRangeText(metin, bas, son, 'end'); ta.dispatchEvent(new Event('input', { bubbles: true })); }
  }
  function girinti(ta, geri) {
    const v = ta.value, s = ta.selectionStart, e = ta.selectionEnd;
    if (!geri && s === e) { yaz(ta, '  '); return; }
    const bas = v.lastIndexOf('\n', s - 1) + 1;
    const sonPoz = e > s && v[e - 1] === '\n' ? e - 1 : e;
    let bitis = v.indexOf('\n', sonPoz); if (bitis < 0) bitis = v.length;
    const eski = v.slice(bas, bitis);
    let ilk = 0, toplam = 0;
    const yeni = eski.split('\n').map((l, i) => {
      let fark;
      if (geri) { const m = /^( {1,2}|\t)/.exec(l); fark = m ? -m[0].length : 0; l = l.slice(-fark); }
      else { fark = 2; l = '  ' + l; }
      if (i === 0) ilk = fark; toplam += fark;
      return l;
    }).join('\n');
    if (yeni === eski) return;
    yaz(ta, yeni, bas, bitis);
    if (s === e) { const p = Math.max(bas, s + ilk); ta.setSelectionRange(p, p); }
    else ta.setSelectionRange(Math.max(bas, s + ilk), Math.max(bas, e + toplam));
  }
  function tus(w, e) {
    const ta = w.ta;
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); calistir(w); return; }
    if (e.key === 'Escape') { w.tabSerbest = true; return; }
    if (e.key === 'Tab' && !e.ctrlKey && !e.altKey && !e.metaKey) {
      if (w.tabSerbest) return; // Esc'den sonra Tab odağı taşır
      e.preventDefault(); girinti(ta, e.shiftKey); return;
    }
    if (e.key !== 'Shift') w.tabSerbest = false;
    if (e.key === 'Enter' && !e.shiftKey && !e.altKey && !e.ctrlKey && !e.metaKey && !e.isComposing && ta.selectionStart === ta.selectionEnd) {
      const v = ta.value, p = ta.selectionStart, satirBasi = v.lastIndexOf('\n', p - 1) + 1;
      const once = v.slice(satirBasi, p), ind = /^[ \t]*/.exec(once)[0];
      const sonKar = once.trimEnd().slice(-1), sonraki = v[p] || '';
      const acik = '{[('.includes(sonKar) && sonKar !== '';
      e.preventDefault();
      if (acik && '}])'.includes(sonraki) && sonraki !== '') {
        yaz(ta, '\n' + ind + '  \n' + ind);
        const k = p + 1 + ind.length + 2; ta.setSelectionRange(k, k);
      } else yaz(ta, '\n' + ind + (acik ? '  ' : ''));
    }
  }

  // ---------------------------------------------------------------------------------------------
  // Çalıştırma
  // ---------------------------------------------------------------------------------------------
  function durum(w, metin) { w.durumE.textContent = metin; }
  function ciktiTemizle(w) {
    w.konsol.replaceChildren(); w.konsol.hidden = true; w.satirSayisi = 0;
    w.tipE.replaceChildren(); w.tipE.hidden = true;
    if (w.jsE) { w.jsE.hidden = true; w.jsE.querySelector('pre').textContent = ''; }
    w.isaretliler = [];
    if (w.gutterIsaretli) satirNumaralari(w, new Set());
  }
  function pencereBirak(w) {
    if (w.pencere) kaynaklar.delete(w.pencere);
    w.pencere = null;
  }
  function cerceveKaldir(w) {
    pencereBirak(w);
    if (w.iframe) { w.iframe.remove(); w.iframe = null; }
  }
  function bitir(w, ek) {
    clearTimeout(w.bekci);
    w.durdurD.hidden = true;
    if (w.bitisCoz) { const c = w.bitisCoz; w.bitisCoz = null; c(ek || w.durum); }
  }
  function bekciKur(w, no) {
    clearTimeout(w.bekci);
    w.bekci = setTimeout(() => {
      if (w.calismaNo !== no || w.durum !== 'calisiyor') return;
      w.durdurD.hidden = false;
      durum(w, 'Hâlâ çalışıyor… (bitmeyen bir döngü olabilir; Durdur ile kesebilirsin)');
    }, ESIK_DURDUR);
  }

  function calistir(w, secenek = {}) {
    if (!w) return Promise.resolve('yok');
    const oncekiBitmedi = w.durum === 'calisiyor' || w.durum === 'bekliyor';
    clearTimeout(w.bekci);
    if (w.bitisCoz) bitir(w, 'yenilendi');
    const no = ++w.calismaNo;
    if (w.dil !== 'html') cerceveKaldir(w); // önceki çalışmanın zamanlayıcıları da biter
    w.kayit = { konsol: [], hatalar: [], tip: [] };
    w.harita = null; w.kaydir = 0;
    ciktiTemizle(w);
    w.cikti.hidden = false;
    w.durum = 'calisiyor';
    w.durdurD.hidden = true;
    durum(w, 'Çalışıyor…');
    const soz = new Promise(r => { w.bitisCoz = r; });
    if (w.dil === 'html') htmlCalistir(w, no, oncekiBitmedi);
    else if (w.dil === 'js') jsCalistir(w, no, w.ta.value, null);
    else tsCalistir(w, no, !!secenek.yineDe);
    return soz;
  }

  function cerceveYap(w, gorunur) {
    const f = document.createElement('iframe');
    f.setAttribute('sandbox', gorunur ? 'allow-scripts allow-forms' : 'allow-scripts');
    f.setAttribute('referrerpolicy', 'no-referrer');
    if (gorunur) {
      f.className = 'canli-onizleme';
      f.title = 'HTML önizleme (örnek ' + w.sira + ')';
      if (w.sabitYukseklik) f.style.height = w.sabitYukseklik + 'px';
    } else {
      f.className = 'canli-calistirici';
      f.title = 'Kod çalıştırıcı (görünmez)';
      f.tabIndex = -1;
      f.setAttribute('aria-hidden', 'true');
    }
    return f;
  }

  function htmlCalistir(w, no, oncekiBitmedi) {
    const kod = w.ta.value;
    const m = /^\s*<!doctype[^>]*>/i.exec(kod);
    const govde = kod.slice(m ? m[0].length : 0).replace(/(<script\b([^>]*)>)([\s\S]*?)(<\/script\s*>)/gi, (t, ac, oz, ic, kapa) =>
      /\bsrc\s*=/i.test(oz) || (/\btype\s*=/i.test(oz) && !/\btype\s*=\s*["']?(module|text\/javascript|application\/javascript)\b/i.test(oz)) ? t : ac + donguKoruma(ic) + kapa);
    const srcdoc = (m ? m[0] : '<!doctype html>') + kopruBetigi({ no, mod: 'html', maks: MAKS_SATIR, dosya: DOSYA, depo, dongu: DONGU_SINIRI }) + govde;
    w.kaydir = KOPRU_SATIR;
    if (oncekiBitmedi) cerceveKaldir(w); // takılı kalmış olabilir: yenisini kur
    if (w.iframe) {
      kaynaklar.set(w.pencere, { w, no });
      w.iframe.srcdoc = srcdoc;
    } else {
      const f = cerceveYap(w, true);
      f.srcdoc = srcdoc;
      if (w.sonYukseklik && !w.sabitYukseklik) f.style.height = w.sonYukseklik + 'px';
      w.onizlemeYeri.append(f);
      w.iframe = f; w.pencere = f.contentWindow;
      kaynaklar.set(w.pencere, { w, no });
    }
    bekciKur(w, no);
  }

  function jsCalistir(w, no, kod, harita) {
    cerceveKaldir(w);
    w.harita = harita; w.kaydir = 1;
    const f = cerceveYap(w, false);
    f.srcdoc = '<!doctype html><html lang="tr"><head><meta charset="utf-8"><title>canli</title></head><body>' +
      kopruBetigi({ no, mod: 'js', maks: MAKS_SATIR, dosya: DOSYA, kod: donguKoruma(kod), depo, dongu: DONGU_SINIRI }) + '</body></html>';
    w.kutu.append(f);
    w.iframe = f; w.pencere = f.contentWindow;
    kaynaklar.set(w.pencere, { w, no });
    bekciKur(w, no);
  }

  function durdur(w, kullanici) {
    clearTimeout(w.bekci);
    cerceveKaldir(w);
    w.durdurD.hidden = true;
    if (kullanici) {
      w.calismaNo++;
      w.durum = 'durdu';
      durum(w, w.dil === 'html' ? 'Durduruldu. Önizlemeyi yeniden görmek için Çalıştır.' : 'Durduruldu.');
      duyur('Örnek ' + w.sira + ' durduruldu.');
      bitir(w, 'durdu');
      w.calistirD.focus();
    }
  }

  function sifirla(w) {
    durdur(w, false);
    w.calismaNo++;
    if (w.bitisCoz) bitir(w, 'sifirlandi');
    if (w.ta.value !== w.orijinal) {
      yaz(w.ta, w.orijinal, 0, w.ta.value.length);
      w.ta.setSelectionRange(0, 0);
    }
    ciktiTemizle(w);
    w.cikti.hidden = true;
    w.durum = 'bos';
    durum(w, '');
    w.sifirlaD.focus();
    duyur('Kod ilk hâline döndü (Ctrl+Z ile geri alınır).');
    if (w.dil === 'html') calistir(w);
  }

  async function kopyala(w) {
    const metin = w.ta.value;
    let ok = false;
    try { await navigator.clipboard.writeText(metin); ok = true; } catch (e) {
      const s = w.ta.selectionStart, son = w.ta.selectionEnd;
      w.ta.focus({ preventScroll: true }); w.ta.select();
      try { ok = document.execCommand('copy'); } catch (x) { ok = false; }
      w.ta.setSelectionRange(s, son); w.kopyalaD.focus();
    }
    w.kopyalaD.textContent = ok ? 'Kopyalandı' : 'Kopyalanamadı';
    duyur(ok ? 'Kod panoya kopyalandı.' : 'Kopyalanamadı: kodu seçip Ctrl+C ile kopyala.');
    clearTimeout(w.kopyaZaman);
    w.kopyaZaman = setTimeout(() => { w.kopyalaD.textContent = 'Kopyala'; }, 1600);
  }

  // ---- iframe'den gelen mesajlar ----
  window.addEventListener('message', e => {
    const d = e.data;
    if (!d || d.__canli !== 1) return;
    const k = kaynaklar.get(e.source);
    if (!k || k.no !== d.no || k.w.calismaNo !== d.no) return;
    const w = k.w;
    switch (d.tur) {
      case 'konsol': konsolEkle(w, d.duzey, String(d.metin), d.grup); break;
      case 'tablo': tabloEkle(w, d); break;
      case 'temizle': w.konsol.replaceChildren(); w.satirSayisi = 0; konsolEkle(w, 'sistem', 'console.clear(): konsol temizlendi'); break;
      case 'kesildi': konsolEkle(w, 'sistem', 'Çok fazla çıktı: ilk ' + MAKS_SATIR + ' satır gösterildi.', 0, true); break;
      case 'hata': hataEkle(w, d); break;
      case 'bitti': bittiIsle(w, d); break;
      case 'sessiz': if (w.durum === 'bekliyor') { w.durum = 'bitti'; durum(w, ozet(w)); bitir(w); } break;
      case 'yuklendi':
        if (w.durum === 'calisiyor') {
          w.durum = 'bitti';
          durum(w, w.kayit.hatalar.length ? ozet(w) : '');
          bitir(w);
        }
        break;
      case 'boyut':
        if (w.iframe && w.dil === 'html' && !w.sabitYukseklik) {
          const h = Math.max(ONIZLEME_MIN, Math.min(ONIZLEME_MAKS, Math.ceil(+d.h || 0)));
          w.iframe.style.height = h + 'px'; w.sonYukseklik = h;
        }
        break;
      case 'depo': if (d.hangi === 'local' || d.hangi === 'session') depo[d.hangi] = d.veri || {}; break;
    }
  });

  function ozet(w, sure) {
    const h = w.kayit.hatalar.length;
    let s = sure != null ? 'Bitti · ' + Math.round(sure) + ' ms' : 'Bitti';
    if (h) s = w.beklenen ? 'Beklenen hata oluştu' : (h === 1 ? '1 hata' : h + ' hata');
    return s;
  }
  function bittiIsle(w, d) {
    clearTimeout(w.bekci);
    if (!d.hata && !w.kayit.konsol.length && !w.kayit.hatalar.length) {
      konsolEkle(w, 'sistem', 'Çıktı yok. Sonucu görmek için console.log(...) kullan.', 0, true);
    }
    if (d.bekleyen > 0) {
      w.durum = 'bekliyor';
      w.durdurD.hidden = false;
      durum(w, 'Ana kod bitti · zamanlayıcı (setTimeout/setInterval) çalışıyor — Durdur ile kes');
    } else {
      w.durum = 'bitti';
      durum(w, ozet(w, d.sure));
      bitir(w);
    }
  }

  function konsolEkle(w, duzey, metin, grup, kayitDisi) {
    if (w.satirSayisi >= MAKS_SATIR + 2) return;
    w.satirSayisi++;
    if (!kayitDisi) w.kayit.konsol.push(duzey + ': ' + metin);
    const d = el('div', { class: 'canli-satir canli-' + duzey });
    if (duzey === 'warn' || duzey === 'error') d.append(el('span', { class: 'canli-etiket' }, duzey === 'warn' ? 'uyarı' : 'hata'));
    d.append(metin);
    if (grup) d.style.marginLeft = (grup * 1.4) + 'em';
    konsolaKoy(w, d);
  }
  function konsolaKoy(w, dugum) {
    w.konsol.append(dugum);
    w.konsol.hidden = false; w.cikti.hidden = false;
    w.konsol.scrollTop = w.konsol.scrollHeight;
  }
  function tabloEkle(w, d) {
    w.satirSayisi++;
    w.kayit.konsol.push('table: ' + JSON.stringify([d.basliklar].concat(d.satirlar)));
    const tablo = el('table', null,
      el('thead', null, el('tr', null, ...d.basliklar.map(b => el('th', { scope: 'col' }, b)))),
      el('tbody', null, ...d.satirlar.map(r => el('tr', null, ...r.map((c, i) => i === 0 ? el('th', { scope: 'row' }, c) : el('td', null, c))))));
    const kap = el('div', { class: 'canli-tablo' }, tablo);
    if (d.grup) kap.style.marginLeft = (d.grup * 1.4) + 'em';
    konsolaKoy(w, kap);
  }

  function konumDugmesi(w, satir, sutun, bas, uzunluk) {
    return el('button', {
      type: 'button', class: 'canli-konum', title: 'Koddaki yere git',
      onclick: () => {
        const v = w.ta.value;
        let s, e;
        if (bas != null) { s = bas; e = bas + Math.max(uzunluk || 0, 1); }
        else {
          s = 0; for (let i = 1; i < satir; i++) { const n = v.indexOf('\n', s); if (n < 0) break; s = n + 1; }
          e = v.indexOf('\n', s); if (e < 0) e = v.length;
        }
        w.ta.focus(); w.ta.setSelectionRange(s, Math.min(e, v.length));
      },
    }, 'satır ' + satir + (sutun ? ', sütun ' + sutun : ''));
  }

  function hataEkle(w, d) {
    let satir = null, sutun = null;
    if (d.satir) {
      if (d.yer === 'ornek' && w.harita) {
        const k = haritaBul(w.harita, d.satir - 2, (d.sutun || 1) - 1);
        if (k) ({ satir, sutun } = k);
      } else if ((d.yer === 'ornek' || d.yer === 'sayfa') && d.satir - w.kaydir >= 1) {
        satir = d.satir - w.kaydir; sutun = d.sutun || null;
      }
    }
    const mesaj = (d.ad ? d.ad + ': ' : '') + String(d.mesaj).replace(/^Failed to execute '[^']+' on '[^']+': /, '');
    w.kayit.hatalar.push({ satir, sutun, mesaj, kaynak: d.kaynak });
    const soz = d.ad === 'SyntaxError' ? 'Sözdizimi hatası — kod hiç çalışmadı' : d.kaynak === 'promise' ? 'Yakalanmamış promise reddi' : 'Yakalanmamış hata';
    const kutu = el('div', { class: 'canli-satir canli-error canli-hata' + (w.beklenen ? ' canli-beklenen-hata' : '') },
      el('span', { class: 'canli-etiket' }, w.beklenen ? 'beklenen hata' : 'hata'),
      el('span', { class: 'canli-hata-baslik' }, soz),
      satir ? ' · ' : null, satir ? konumDugmesi(w, satir, sutun) : null,
      el('div', { class: 'canli-hata-mesaj', lang: 'en' }, mesaj));
    const ip = ipucu(mesaj);
    if (ip) kutu.append(el('div', { class: 'canli-ipucu' }, 'İpucu: ' + ip));
    w.satirSayisi++;
    konsolaKoy(w, kutu);
    if (satir) satirNumaralari(w, new Set([satir, ...(w.isaretliler || [])]));
  }

  // ---------------------------------------------------------------------------------------------
  // TypeScript: tembel yükleme, gerçek tip denetimi (createProgram + bellek içi host), çeviri
  // ---------------------------------------------------------------------------------------------
  function tsYukle() {
    if (tsArac) return Promise.resolve(tsArac);
    if (!tsSoz) {
      tsSoz = Promise.all([
        betikYukle(VENDOR + 'typescript.js'),
        betikYukle(VENDOR + 'ts-lib.js'),
        betikYukle(VENDOR + 'ts-tr.js').catch(() => null), // Türkçe mesajlar isteğe bağlı
      ]).then(() => {
        if (!window.ts || typeof window.ts.createProgram !== 'function' || !window.CanliTsLib) throw new Error('TypeScript yüklendi ama API bulunamadı');
        tsArac = tsAracYap(window.ts);
        return tsArac;
      });
      tsSoz.catch(() => { tsSoz = null; });
    }
    return tsSoz;
  }

  function tsAracYap(ts) {
    const L = window.CanliTsLib, D = L.dosyalar, onbellek = new Map();
    const var_ = Object.prototype.hasOwnProperty;
    if (L.surum !== ts.version) console.warn('[canli] ts-lib.js sürümü (' + L.surum + ') ile typescript.js (' + ts.version + ') farklı');
    const secenek = {
      target: ts.ScriptTarget.ES2022, module: ts.ModuleKind.ESNext, moduleDetection: ts.ModuleDetectionKind.Force,
      lib: L.kokler, strict: true, noEmit: true, skipLibCheck: true, types: [], libReplacement: false,
    };
    const adi = f => f.slice(f.lastIndexOf('/') + 1);
    function tani(kod) {
      const host = {
        getSourceFile(f, v) {
          if (f === '/ornek.ts') return ts.createSourceFile(f, kod, v, false);
          const a = adi(f);
          if (!var_.call(D, a)) return undefined;
          let sf = onbellek.get(a);
          if (!sf) { sf = ts.createSourceFile(f, D[a], v, false); onbellek.set(a, sf); }
          return sf;
        },
        getDefaultLibFileName: o => '/lib/' + ts.getDefaultLibFileName(o),
        getDefaultLibLocation: () => '/lib',
        writeFile() {}, getCurrentDirectory: () => '/', getCanonicalFileName: f => f,
        useCaseSensitiveFileNames: () => true, getNewLine: () => '\n',
        fileExists: f => f === '/ornek.ts' || (f.startsWith('/lib/') && var_.call(D, adi(f))),
        readFile: f => f === '/ornek.ts' ? kod : f.startsWith('/lib/') ? D[adi(f)] : undefined,
        directoryExists: d => d === '/' || d === '/lib', getDirectories: () => [],
      };
      const p = ts.createProgram(['/ornek.ts'], secenek, host);
      const sf = p.getSourceFile('/ornek.ts');
      return [...p.getOptionsDiagnostics(), ...p.getGlobalDiagnostics(), ...p.getSyntacticDiagnostics(sf), ...p.getSemanticDiagnostics(sf)].map(d => {
        const o = {
          kod: d.code, kategori: d.category, mesaj: ts.flattenDiagnosticMessageText(d.messageText, '\n'),
          bas: d.start, uzunluk: d.length || 0, satir: null, sutun: null, dosya: d.file ? d.file.fileName : '',
        };
        if (d.file && d.file.fileName === '/ornek.ts' && d.start != null) {
          const lc = d.file.getLineAndCharacterOfPosition(d.start); o.satir = lc.line + 1; o.sutun = lc.character + 1;
        }
        return o;
      });
    }
    const ceviriSecenegi = module => ({
      fileName: 'ornek.ts', reportDiagnostics: false,
      compilerOptions: { target: ts.ScriptTarget.ES2022, module, moduleDetection: ts.ModuleDetectionKind.Force, esModuleInterop: true, sourceMap: module === ts.ModuleKind.CommonJS },
    });
    const haritaSatiriAt = s => s.replace(/\n?\/\/# sourceMappingURL=\S*\s*$/, '\n');
    return {
      surum: ts.version,
      isle(kod) {
        const tanilar = tani(kod);
        if (tanilar.length && window.CanliTsTr) {
          try { // Aynı denetimi TypeScript'in Türkçe mesajlarıyla bir kez daha yap
            ts.setLocalizedDiagnosticMessages(window.CanliTsTr);
            const tr = tani(kod);
            tanilar.forEach((t, i) => { const k = tr[i]; if (k && k.kod === t.kod && k.bas === t.bas && k.mesaj !== t.mesaj) t.tr = k.mesaj; });
          } catch (e) { /* Türkçe olmasa da olur */ } finally { ts.setLocalizedDiagnosticMessages(undefined); }
        }
        const cjs = ts.transpileModule(kod, ceviriSecenegi(ts.ModuleKind.CommonJS)); // çalıştırılan (export/import güvenli)
        const esm = ts.transpileModule(kod, ceviriSecenegi(ts.ModuleKind.ESNext));   // gösterilen (tsc/Vite çıktısı gibi)
        return {
          tanilar,
          calisanJs: haritaSatiriAt(cjs.outputText),
          harita: cjs.sourceMapText ? haritaCoz(JSON.parse(cjs.sourceMapText).mappings) : null,
          gosterJs: haritaSatiriAt(esm.outputText).replace(/^export \{\};\s*$/m, '').trimEnd() + '\n',
        };
      },
    };
  }

  async function tsCalistir(w, no, yineDe) {
    if (!tsArac) durum(w, 'TypeScript yükleniyor (yalnız ilk çalıştırmada)…');
    let arac;
    try { arac = await tsYukle(); } catch (e) {
      if (w.calismaNo !== no) return;
      w.durum = 'bitti';
      w.kayit.hatalar.push({ satir: null, sutun: null, mesaj: String(e.message), kaynak: 'yukleme' });
      konsolEkle(w, 'error', 'TypeScript yüklenemedi: ' + e.message + ' (Arastirma/_ortak/vendor/ klasörü yerinde mi?)', 0, true);
      durum(w, 'TypeScript yüklenemedi');
      bitir(w);
      return;
    }
    if (w.calismaNo !== no) return;
    durum(w, 'TypeScript tipleri denetliyor…');
    await kare();
    if (w.calismaNo !== no) return;
    const kod = w.ta.value;
    let s;
    try { s = arac.isle(kod); } catch (e) {
      w.durum = 'bitti';
      w.kayit.hatalar.push({ satir: null, sutun: null, mesaj: 'TypeScript iç hatası: ' + e.message, kaynak: 'ts' });
      konsolEkle(w, 'error', 'TypeScript iç hatası: ' + e.message, 0, true);
      durum(w, 'TypeScript iç hatası'); bitir(w); return;
    }
    w.kayit.tip = s.tanilar;
    if (w.jsE) { w.jsE.querySelector('pre').textContent = s.gosterJs; w.jsE.hidden = false; }
    const hatalar = s.tanilar.filter(t => t.kategori === 1);
    if (s.tanilar.length) tipHatalariniGoster(w, s.tanilar, kod, yineDe);
    if (hatalar.length && !yineDe) {
      w.durum = 'bitti';
      durum(w, w.beklenen ? 'Beklenen hata: TypeScript yakaladı, kod çalıştırılmadı' : 'TypeScript ' + hatalar.length + ' hata buldu; kod çalıştırılmadı');
      bitir(w);
      return;
    }
    durum(w, 'Çalışıyor…');
    jsCalistir(w, no, s.calisanJs, s.harita);
  }

  function alinti(satirlar, satir, sutun, uzunluk) {
    const ham = satirlar[satir - 1] || '';
    const metin = ham.replace(/\t/g, '  ');
    const col = (sutun - 1) + (ham.slice(0, sutun - 1).match(/\t/g) || []).length;
    const no = String(satir);
    const uz = Math.max(1, Math.min(uzunluk || 1, metin.length - col));
    return no + ' | ' + metin + '\n' + ' '.repeat(no.length) + ' | ' + ' '.repeat(Math.max(0, col)) + '^'.repeat(uz);
  }

  function tipHatalariniGoster(w, tanilar, kod, yineDe) {
    const t = w.tipE, satirlar = kod.split('\n'), n = tanilar.length;
    t.replaceChildren();
    t.hidden = false;
    t.classList.toggle('canli-tip-beklenen', w.beklenen);
    t.append(el('div', { class: 'canli-tip-baslik' }, w.beklenen
      ? 'Beklenen hata: TypeScript ' + n + ' hatayı kod çalışmadan, derlerken yakaladı.'
      : 'TypeScript ' + n + ' hata buldu — kod çalışmadan, derlerken:'));
    const isaret = new Set();
    for (const d of tanilar) {
      const ust = el('div', { class: 'canli-tip-ust' },
        d.satir ? konumDugmesi(w, d.satir, d.sutun, d.bas, d.uzunluk) : el('span', null, d.dosya ? d.dosya.replace('/lib/', '') : 'genel'),
        el('span', { class: 'canli-tip-kod' }, ' · TS' + d.kod));
      const kutu = el('div', { class: 'canli-tip-hata' }, ust, el('div', { class: 'canli-tip-mesaj', lang: 'en' }, d.mesaj));
      if (d.tr) kutu.append(el('div', { class: 'canli-tip-tr' }, d.tr));
      if (d.satir) { kutu.append(el('pre', { class: 'canli-alinti', 'aria-hidden': 'true' }, alinti(satirlar, d.satir, d.sutun, d.uzunluk))); isaret.add(d.satir); }
      t.append(kutu);
    }
    if (!yineDe) {
      t.append(el('div', { class: 'canli-yine-de' },
        el('span', null, 'tsc de tip hatasına rağmen JavaScript üretir. Çalışınca ne olacağını görmek için: '),
        el('button', { type: 'button', class: 'canli-dugme', onclick: () => calistir(w, { yineDe: true }) }, 'Yine de çalıştır')));
    }
    w.isaretliler = [...isaret];
    satirNumaralari(w, isaret);
  }

  // ---------------------------------------------------------------------------------------------
  // Test / yazar denetimi: Canli.hepsiniCalistir() → her blok için sonuç; #canli-test → rapor DOM'a
  // ---------------------------------------------------------------------------------------------
  function ozetle(w, sonuc) {
    const k = w.kayit;
    const hataSayisi = k.tip.filter(t => t.kategori === 1).length + k.hatalar.length;
    return {
      sira: w.sira, id: w.kutu.id, dil: w.dil, baslik: w.baslik, beklenen: w.beklenen ? 'hata' : '', durum: w.durum,
      zamanAsimi: sonuc === 'zaman-asimi',
      tipHatalari: k.tip.map(t => ({ satir: t.satir, sutun: t.sutun, kod: 'TS' + t.kod, mesaj: t.mesaj, tr: t.tr || '' })),
      hatalar: k.hatalar.map(h => ({ satir: h.satir, sutun: h.sutun, mesaj: h.mesaj })),
      konsol: k.konsol.slice(), uyarilar: w.uyarilar.slice(),
      gecti: !w.uyarilar.length && sonuc !== 'zaman-asimi' && (w.beklenen ? hataSayisi > 0 : hataSayisi === 0),
    };
  }
  async function hepsiniCalistir({ bekle = 400, zamanAsimi = 20000 } = {}) {
    const sonuc = [];
    for (const w of bloklar) {
      const s = await Promise.race([calistir(w), uyku(zamanAsimi).then(() => 'zaman-asimi')]);
      if (s === 'zaman-asimi') durdur(w, true);
      await uyku(bekle);
      sonuc.push(ozetle(w, s));
    }
    return sonuc;
  }
  async function testModu() {
    const r = await hepsiniCalistir();
    const pre = el('pre', { id: 'canli-rapor', hidden: true });
    pre.textContent = JSON.stringify({ surum: SURUM, toplam: r.length, kalan: r.filter(x => !x.gecti).length, bloklar: r });
    document.body.append(pre);
    document.documentElement.setAttribute('data-canli-test', 'bitti');
  }

  window.Canli = {
    surum: SURUM,
    get bloklar() { return bloklar.map(w => ozetle(w)); },
    calistir: (sira, secenek) => calistir(bloklar[sira - 1], secenek),
    hepsiniCalistir,
    kur,                                   // sonradan eklenen içerik için (çalışma uygulaması, 28 Kas)
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', kur);
  else kur();
})();
