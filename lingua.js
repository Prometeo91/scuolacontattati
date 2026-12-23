/* ═══════════════════════════════════════════════════
   La lingua cambia sul posto — Scuola ContattaTi
   Toccando IT / EN si resta nel punto in cui si stava leggendo, e il testo
   passa da una lingua all'altra riga per riga.
   · Le due versioni di una pagina hanno gli stessi elementi nello stesso
     ordine: ogni blocco di testo ha il suo corrispondente, e lo trova
     chiave(). La pagina nuova si apre con il blocco che si stava leggendo
     alla stessa altezza.
   · Le lettere che le due frasi hanno in comune restano o si spostano di
     poco; le altre svaniscono, e quelle nuove compaiono in oro. Il disegno
     sta su un canvas che esiste solo durante il passaggio.
   · Riquadri, foto e pulsanti li sposta il browser, con le View Transitions
     accese in passaggio.js. Chi ha un browser che non le conosce, o ha
     chiesto meno movimento, trova il testo già tradotto nello stesso punto.
   Questo file lo carica passaggio.js quando ci si avvicina al pulsante o si
   arriva da lì. Fra le due pagine il testo sullo schermo viaggia in
   sessionStorage («sc-lingua») e si cancella appena letto.
   ═══════════════════════════════════════════════════ */
(function () {
  'use strict';
  var html = document.documentElement;
  var calmo = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  /* senza passaggi fra documenti si vedrebbe prima la pagina nuova e poi le lettere vecchie */
  if (!('onpagereveal' in window)) calmo = true;
  /* Firefox lascia vuoti i canvas nella fotografia della pagina che si chiude: lì le lettere
     si posano in un SVG, e con la spirale sullo schermo non si anima niente */
  var volpe = window.CSS && CSS.supports('-moz-appearance', 'none');

  /* ── lo stesso elemento nelle due pagine: l'id più vicino e la strada per arrivarci ──
     Nella strada conta il data-role, se c'è, altrimenti la posizione fra i fratelli.
     Dove l'ordine cambia con la lingua (l'indice degli argomenti) c'è data-chiave. */
  function posto(el) {
    if (el.dataset.role) return '~' + el.dataset.role;
    var i = 0, f = el;
    while ((f = f.previousElementSibling)) if (!f.dataset.role) i++;
    return i;
  }
  function chiave(el) {
    var s = '';
    while (el && el !== document.body) {
      if (el.id) return '#' + el.id + s;
      if (el.dataset.chiave) return '@' + el.dataset.chiave.split(' ')[0] + s;
      s = '.' + posto(el) + s; el = el.parentElement;
    }
    return 'b' + s;
  }
  function trova(k) {
    var p = k.split('.'), v = p[0].slice(1);
    var el = p[0] === 'b' ? document.body : p[0][0] === '@' ? document.querySelector('[data-chiave~="' + v + '"]') : document.getElementById(v);
    for (var i = 1; el && i < p.length; i++) el = [].find.call(el.children, function (f) { return posto(f) == p[i]; });
    return el || null;
  }

  /* ── il testo sullo schermo, lettera per lettera, raccolto per blocco ── */
  var tela = document.createElement('canvas'), ctx = tela.getContext('2d'), dpr = 1;
  tela.setAttribute('aria-hidden', 'true');
  tela.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;height:100lvh;z-index:101;pointer-events:none;view-transition-name:sc-testo';
  function barra() { return document.querySelector('nav, .topbar'); }
  function sottoBarra() { var n = barra(); return n ? n.getBoundingClientRect().bottom : 0; }

  /* display:contents non ha un riquadro suo, ma quello che contiene si vede */
  function nascosto(e) { return !!e.checkVisibility && !e.checkVisibility() && getComputedStyle(e).display !== 'contents'; }

  /* ciò che è scritto solo per i lettori di schermo: un riquadro da un pixel */
  function sottinteso(q, e) { return q.width < 2 && q.height < 2 && getComputedStyle(e).overflow !== 'visible'; }

  /* sottolineature e barrature: riga, distanza dal testo e spessore */
  function linea(c) {
    var t = c.textDecorationLine, z = parseFloat(c.fontSize), sp = parseFloat(c.textDecorationThickness) || Math.max(1, z / 16);
    if (t === 'underline') return ((parseFloat(c.textUnderlineOffset) || z * 0.11) + sp / 2).toFixed(1) + ' ' + sp.toFixed(1) + ' ' + c.textDecorationColor;
    if (t === 'line-through') return (-z * 0.3).toFixed(1) + ' ' + sp.toFixed(1) + ' ' + c.textDecorationColor;
    return '';
  }

  /* pulsanti e barre che non scorrono con la pagina: cambiano con una dissolvenza,
     sopra il testo (il menu invece cambia lettera per lettera) */
  var fermi = [];
  function ferma(e) { return /fixed|sticky/.test(getComputedStyle(e).position); }

  function leggi() {
    var H = innerHeight, W = html.clientWidth, su = {}, blocchi = [], per = new Map(), stili = new Map(), r = document.createRange(), nav = barra(), basso = sottoBarra();
    function stile(el) {
      var s = stili.get(el); if (s) return s;
      var c = getComputedStyle(el), sopra = el === document.body ? null : stile(el.parentElement);
      /* un link scritto direttamente nel body fa blocco a sé: nascondendo il body sparirebbe tutto */
      var b = !sopra || el.parentElement === document.body || c.display.indexOf('inline') !== 0 ? el : sopra.b;
      s = { b: b, o: (sopra ? sopra.o : 1) * c.opacity, v: c.visibility === 'visible' && c.display !== 'none',
        f: c.fontStyle + ' ' + c.fontWeight + ' ' + c.fontSize + ' ' + c.fontFamily, z: parseFloat(c.fontSize), c: c.color, m: c.textTransform, u: sopra && linea(c) || (c.display.indexOf('inline-') === 0 || c.display === 'block' ? '' : sopra ? sopra.u : '') };
      stili.set(el, s); return s;
    }
    function passa(el) {
      for (var n = el.firstChild; n; n = n.nextSibling) {
        if (n.nodeType === 3) { if (/\S/.test(n.data)) testo(n, el); continue; }
        if (n.nodeType !== 1 || /^(SCRIPT|STYLE|SVG|CANVAS|TEXTAREA|SELECT|INPUT|IFRAME|DIALOG|NOSCRIPT)$/i.test(n.tagName)) continue;
        if (nascosto(n)) continue;
        if (n !== nav && ferma(n)) { fermi.push(n); continue; }
        var q = n.getBoundingClientRect();
        /* un contenitore può essere più basso di ciò che contiene: si salta solo ciò che è lontano */
        if (q.height && (q.bottom < -200 || q.top > H + 200) || sottinteso(q, n)) continue;
        passa(n);
      }
    }
    function testo(n, el) {
      var s = stile(el); if (!s.v || s.o < 0.05) return;
      r.selectNodeContents(n); var q = r.getBoundingClientRect();
      if (q.bottom < -30 || q.top > H + 30 || !q.width) return;
      var B = per.get(s.b);
      if (!B) { B = { k: chiave(s.b), n: nav && nav.contains(s.b) ? 1 : 0, l: [] }; per.set(s.b, B); blocchi.push(B); B.el = s.b; }
      if (!su[s.f]) { ctx.font = s.f; var m = ctx.measureText('x'); su[s.f] = [m.fontBoundingBoxAscent, m.fontBoundingBoxAscent + m.fontBoundingBoxDescent]; }
      var d = n.data;
      /* fino alla lettera dopo, così la riga non si interrompe negli spazi */
      function largo(n, i, q) {
        for (var k = i + 1; k < d.length && /\s/.test(d[k]); k++);
        if (k >= d.length) return q.width;
        var rr = document.createRange(); rr.setStart(n, k); rr.setEnd(n, k + 1); var w = rr.getClientRects()[0];
        return w && Math.abs(w.top - q.top) < 4 ? w.left - q.left : q.width;
      }
      for (var i = 0; i < d.length; i++) {
        var due = /[\uD800-\uDBFF]/.test(d[i]) ? 2 : 1, c = d.substr(i, due);
        if (/\s/.test(c)) continue;
        r.setStart(n, i); r.setEnd(n, i + due); i += due - 1;
        q = r.getClientRects()[0];
        if (!q || q.bottom < -30 || q.top > H + 30) continue;
        if (s.m === 'uppercase') c = c.toUpperCase();
        B.l.push({ c: c, x: q.left, y: q.top + (q.height - su[s.f][1]) / 2 + su[s.f][0], z: s.z, f: s.f, t: s.c, o: s.o, u: s.u, w: s.u ? largo(n, i, q) : 0 });
      }
    }
    fermi = []; passa(document.body);
    return { b: blocchi.filter(function (B) { return B.l.length; }), w: W, h: H, basso: basso };
  }

  /* per il viaggio: caratteri e colori una volta sola, posizioni al decimo di pixel */
  function impacca(L) {
    var F = [], T = [], U = [];
    function id(A, v) { var i = A.indexOf(v); return i < 0 ? A.push(v) - 1 : i; }
    var b = L.b.map(function (B) {
      var o = { k: B.k, n: B.n, c: B.l.map(function (l) { return l.c; }).join('\u0001'), p: [] };
      B.l.forEach(function (l) { o.p.push(Math.round(l.x * 10), Math.round(l.y * 10), id(F, l.f), id(T, l.t), Math.round(l.o * 100), id(U, l.u || ''), Math.round(l.w * 10)); });
      return o;
    });
    return { b: b, F: F, T: T, U: U, w: L.w, h: L.h };
  }
  function spacca(P) {
    return P.b.map(function (o) {
      return { k: o.k, n: o.n, l: o.c.split('\u0001').map(function (c, i) {
        var p = o.p, j = i * 7, f = P.F[p[j + 2]];
        return { c: c, x: p[j] / 10, y: p[j + 1] / 10, f: f, z: parseFloat(f.match(/([\d.]+)px/)[1]), t: P.T[p[j + 3]], o: p[j + 4] / 100, u: P.U[p[j + 5]], w: p[j + 6] / 10 };
      }) };
    });
  }

  /* ── quali lettere restano ── l'allineamento migliore fra le due frasi, in ordine di
     lettura: le radici comuni (trasmut-azione, transmut-ation) restano intere perché due
     lettere di seguito valgono più di due sparse. Nessuna cambia riga. */
  function nuda(c) { return c.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function coppie(da, a) {
    var n = da.length, m = a.length, L = m + 1, S = new Float32Array((n + 1) * L), C = new Float32Array((n + 1) * L), D = new Uint8Array((n + 1) * L), out = [];
    if (!n || !m) return out;
    var A = a.map(function (l) { return nuda(l.c); }), dy = a[0].y - da[0].y;
    for (var i = 1; i <= n; i++) {
      var o = da[i - 1], k = nuda(o.c);
      for (var j = 1; j <= m; j++) {
        var q = i * L + j, su = S[q - L], sx = S[q - 1], v = su > sx ? su : sx, d = su > sx ? 1 : 2, w = a[j - 1];
        if (A[j - 1] === k) {
          var dx = Math.abs(w.x - o.x);
          if (dx < 110 && Math.abs(w.y - o.y - dy) < o.z * 0.8) {
            var p = 1 - dx / 160, in0 = S[q - L - 1] + p, fila = C[q - L - 1] ? C[q - L - 1] + p + 0.9 : 0, s = fila > in0 ? fila : in0;
            C[q] = s;
            if (s > v) { v = s; d = 3; }
          }
        }
        S[q] = v; D[q] = d;
      }
    }
    for (i = n, j = m; i && j;) { d = D[i * L + j]; if (d === 3) out.push([--i, --j]); else if (d === 1) i--; else j--; }
    return out;
  }

  var parti = [];
  function misura() {
    parti.forEach(function (q) {
      var a = q.a || q.da, da = q.da || q.a;
      q.su = Math.min(a.y, da.y) - Math.max(a.z, da.z) * 1.1; q.giu = Math.max(a.y, da.y) + Math.max(a.z, da.z) * 0.45 + 3;
      q.g = Math.min(1, (Math.abs(a.x - da.x) + Math.abs(a.y - da.y)) / 14);
    });
  }
  function componi(prima, dopo, H, W) {
    var per = {}; parti = [];
    prima.forEach(function (B) { per[B.k] = B; });
    function quando(l) { return Math.max(0, Math.min(1, l.y / H)) * 0.6 + Math.max(0, Math.min(1, l.x / W)) * 0.12; }
    dopo.forEach(function (B) {
      var V = per[B.k], a = B.l, pd = [], pa = [];
      /* nell'indice degli argomenti ogni tema cambia posto con l'alfabeto: quello che
         si legge resta fermo, gli altri non attraversano lo schermo */
      if (V && /^(@|#lettera)/.test(B.k) && Math.abs(V.l[0].y - a[0].y) > 40) V = null;
      if (V) delete per[B.k];
      var da = V ? V.l : [];
      coppie(da, a).forEach(function (c) {
        pd[c[0]] = pa[c[1]] = 1;
        parti.push({ da: da[c[0]], a: a[c[1]], t0: quando(a[c[1]]), d: 0.26, n: B.n });
      });
      da.forEach(function (l, i) { if (!pd[i]) parti.push({ da: l, t0: quando(l), d: 0.13, n: B.n }); });
      a.forEach(function (l, i) { if (!pa[i]) parti.push({ a: l, t0: quando(l) + 0.1, d: 0.18, n: B.n }); });
    });
    /* i blocchi che di là non ci sono, o sono fuori dallo schermo */
    Object.keys(per).forEach(function (k) { per[k].l.forEach(function (l) { parti.push({ da: l, t0: quando(l), d: 0.13, n: per[k].n }); }); });
  }

  /* ── disegno ── */
  var oro, colori = {}, fissi = [], basso = 0;
  function rgb(v) { if (!colori[v]) { var m = v.match(/[\d.]+/g).map(Number); colori[v] = m; } return colori[v]; }
  /* tredici passi fra il colore del testo e l'oro, preparati una volta sola */
  var scale = {};
  function misto(a, b, g) {
    var S = scale[a];
    if (!S) {
      var A = rgb(a), B = rgb(b), al = A[3] == null ? 1 : A[3]; S = scale[a] = [];
      for (var i = 0; i <= 12; i++) S.push('rgba(' + [0, 1, 2].map(function (j) { return Math.round(A[j] + (B[j] - A[j]) * i / 12); }).join() + ',' + (al + (1 - al) * i / 12) + ')');
    }
    return S[Math.round(g * 12)];
  }
  function morbida(t) { return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; }
  function apparecchia() {
    var st = getComputedStyle(html);
    dpr = Math.min(2, window.devicePixelRatio || 1);
    if (!tela.parentNode) document.body.appendChild(tela);
    var q = tela.getBoundingClientRect();
    tela.width = Math.round(q.width * dpr); tela.height = Math.round(q.height * dpr);
    ctx = tela.getContext('2d'); ctx.fillStyle = '#c9973a'; ctx.fillStyle = st.getPropertyValue('--oro-segno').trim() || '#c9973a';
    var h = ctx.fillStyle; oro = 'rgb(' + [1, 3, 5].map(function (i) { return parseInt(h.substr(i, 2), 16); }).join() + ')';
    basso = sottoBarra();
    fissi = fermi.filter(function (e) { var c = getComputedStyle(e); return c.visibility !== 'hidden' && +c.opacity > 0.1; }).map(function (e) {
      return { q: e.getBoundingClientRect(), r: parseFloat(getComputedStyle(e).borderTopLeftRadius) || 0 };
    });
  }
  function riga(l, x, y, o) {
    if (!l.u) return;
    var m = l.u.split(' '), h = +m[1]; ctx.globalAlpha = o; ctx.fillStyle = m.slice(2).join(' ');
    ctx.fillRect(x, y + +m[0] - h / 2, l.w + 0.3, h);
  }
  function lettera(c, x, y, f, z, col, o) {
    if (ctx.font_ !== f) { ctx.font = f; ctx.font_ = f; }
    ctx.globalAlpha = o; ctx.fillStyle = col; ctx.fillText(c, x, y);
  }
  /* Si ridisegna solo la fascia in cui qualcosa si muove: le righe che aspettano e
     quelle arrivate restano come sono. */
  var fatte = [], fascia = null;
  function disegna(p, tutto) {
    var i, q, n = parti.length, su = 1e9, giu = -1;
    if (tutto) { fatte = new Uint8Array(n); su = -99; giu = tela.height; }
    else for (i = 0; i < n; i++) {
      q = parti[i]; if (fatte[i] || p < q.t0) continue;
      if (p >= q.t0 + q.d) fatte[i] = 1;
      if (q.su < su) su = q.su; if (q.giu > giu) giu = q.giu;
    }
    if (giu < 0) return;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.font_ = '';
    for (var giro = 0; giro < 2; giro++) {
      ctx.save(); ctx.beginPath();
      var alto = giro ? su : Math.max(su, basso), fondo = giro ? Math.min(giu, basso) : giu;
      if (fondo <= alto) { ctx.restore(); continue; }
      ctx.rect(0, alto, innerWidth, fondo - alto); ctx.clip(); ctx.clearRect(0, alto, innerWidth, fondo - alto); ctx.font_ = '';
      for (i = 0; i < n; i++) {
        q = parti[i]; if (q.n !== giro || q.giu < alto || q.su > fondo) continue;
        var t = Math.min(1, Math.max(0, (p - q.t0) / q.d)), da = q.da, a = q.a, k;
        if (!a) { if (t < 1) { riga(da, da.x, da.y, da.o * (1 - t)); lettera(da.c, da.x, da.y - t * 3, da.f, da.z, da.t, da.o * (1 - t)); } continue; }
        if (!da) { if (t > 0) { riga(a, a.x, a.y, a.o * t); lettera(a.c, a.x, a.y + (1 - morbida(t)) * 3, a.f, a.z, t < 1 ? misto(a.t, oro, 1 - Math.max(0, t * 2 - 1)) : a.t, a.o * Math.min(1, t * 2)); } continue; }
        k = morbida(t);
        var v = t < 0.5 ? da : a, g = Math.sin(Math.PI * t) * q.g;
        var X = da.x + (a.x - da.x) * k, Y = da.y + (a.y - da.y) * k;
        riga(v, X, Y, v.o * Math.abs(2 * t - 1));
        lettera(v.c, X, Y, v.f, 0, g > 0.03 ? misto(v.t, oro, g) : v.t, da.o + (a.o - da.o) * k);
      }
      /* i pulsanti fissi stanno sopra il testo: lì il canvas si buca */
      if (!giro) { ctx.globalCompositeOperation = 'destination-out'; ctx.globalAlpha = 1; fissi.forEach(function (f) { var q = f.q; ctx.beginPath(); if (ctx.roundRect) ctx.roundRect(q.left, q.top, q.width, q.height, Math.min(f.r, q.height / 2)); else ctx.rect(q.left, q.top, q.width, q.height); ctx.fill(); }); }
      ctx.restore();
    }
  }

  /* le lettere ferme al loro posto, per la fotografia della pagina che si lascia */
  var incisa = null;
  function posa(blocchi) {
    if (!volpe) {
      parti = []; apparecchia();
      blocchi.forEach(function (B) { B.l.forEach(function (l) { parti.push({ da: l, a: l, t0: 9, d: 1, n: B.n }); }); });
      misura(); disegna(0, true); return;
    }
    function crea(padre, n, a) { var e = document.createElementNS('http://www.w3.org/2000/svg', n); for (var k in a) e.setAttribute(k, a[k]); return padre.appendChild(e); }
    incisa = crea(document.body, 'svg', { style: tela.style.cssText, 'aria-hidden': 'true' });
    var alto = sottoBarra(), sotto = crea(crea(incisa, 'svg', { y: alto, width: '100%', height: '100%', style: 'overflow:hidden' }), 'g', { transform: 'translate(0 ' + -alto + ')' });
    blocchi.forEach(function (B) {
      var righe = {}, padre = B.n ? incisa : sotto;
      B.l.forEach(function (l) {
        var k = [l.f, l.t, l.o, l.y].join('|'), R = righe[k] = righe[k] || { l: l, c: '', x: [] };
        R.c += l.c; R.x.push(l.x.toFixed(1)); if (l.c.length > 1) R.x.push(l.x.toFixed(1));
        if (l.u) { var m = l.u.split(' '); crea(padre, 'rect', { x: l.x, y: l.y + +m[0] - m[1] / 2, width: l.w + 0.3, height: m[1], style: 'fill:' + m.slice(2).join(' ') }); }
      });
      Object.keys(righe).forEach(function (k) { var R = righe[k]; crea(padre, 'text', { x: R.x.join(' '), y: R.l.y, style: 'font:' + R.l.f + ';fill:' + R.l.t + ';opacity:' + R.l.o }).textContent = R.c; });
    });
  }

  /* ── il testo vero sparisce mentre c'è il canvas ── */
  var muti = [], gelata = false;   /* gelata: le lettere sono sul canvas, in attesa della pagina nuova */
  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '.sc-muto { -webkit-text-fill-color: transparent !important; }' +
    '.sc-muto::before, .sc-muto::after, .sc-muto *::before, .sc-muto *::after, .sc-muto input, .sc-muto textarea, .sc-muto select { -webkit-text-fill-color: currentcolor; }' +
    '.sc-attende body { visibility: hidden; }' +
    /* ciò che si rimette com'era non deve entrare in dissolvenza */
    '.sc-lingua *, .sc-lingua *::before, .sc-lingua *::after { transition: none !important; }' +
    'html.sc-lingua::view-transition-group(*) { animation-timing-function: cubic-bezier(0.65, 0, 0.35, 1); }' +
    'html.sc-lingua::view-transition-group(sc-testo) { z-index: 3; }' +
    'html.sc-lingua::view-transition-group(.sc-fisso) { z-index: 4; }' +
    /* un riquadro più alto nell'altra lingua cresce in un pezzo solo; foto e spirale non si deformano */
    'html.sc-lingua::view-transition-old(.sc-riquadro), html.sc-lingua::view-transition-new(.sc-riquadro) { height: 100%; }' +
    /* le due pagine si danno il cambio dall'alto, insieme alle righe (vedi avvia) */
    'html.sc-lingua::view-transition-old(root), html.sc-lingua::view-transition-new(root) { animation: none; opacity: 1; mix-blend-mode: normal; }' +
    'html.sc-lingua::view-transition-new(sc-testo) { animation: none; opacity: 1; }' +
    'html.sc-lingua:not(.sc-ferma)::view-transition-old(sc-testo) { display: none; }' +
    /* ferma: si vede ancora la pagina di prima, finché quella nuova non è pronta */
    'html.sc-ferma::view-transition-group(*), html.sc-ferma::view-transition-old(*), html.sc-ferma::view-transition-new(*) { animation-play-state: paused; }' +
    'html.sc-ferma::view-transition-new(root), html.sc-ferma::view-transition-new(sc-testo) { opacity: 0; }' +
    'html.sc-ferma::view-transition-old(sc-testo) { animation: none; opacity: 1; }' +
    '</style>');
  function muta(L) { L.b.forEach(function (B) { B.el.classList.add('sc-muto'); muti.push(B.el); }); }

  /* ── riquadri, foto e pulsanti visibili: il browser li porta al posto nuovo ── */
  var nomi = [];
  function battezza() {
    var H = innerHeight, n = 0, gia = new Set(), nav = barra();
    function dipinto(c, el) {
      return /^(IMG|CANVAS|VIDEO)$/.test(el.tagName) || c.overflow !== 'visible' || c.backgroundImage !== 'none' || !/, 0\)$|^transparent$/.test(c.backgroundColor) ||
        ['Top', 'Right', 'Bottom', 'Left'].some(function (l) { return parseFloat(c['border' + l + 'Width']) > 0 && !/, 0\)$/.test(c['border' + l + 'Color']); });
    }
    /* i simboli scritti dal CSS (la stella degli elenchi, la freccina) seguono il loro blocco */
    function segno(f) { return ['::before', '::after'].some(function (p) { return /^"\s*\S/.test(getComputedStyle(f, p).content); }); }
    function nome(e, v, classe) {
      if (gia.has(e)) return;
      gia.add(e); e.style.viewTransitionName = v; if (classe) e.style.viewTransitionClass = classe; nomi.push(e);
    }
    function sigla(e) { return chiave(e).replace(/[^\w-]/g, '_'); }
    (function giu(el) {
      for (var f = el.firstElementChild; f && n < 70; f = f.nextElementSibling) {
        if (f === tela || f.dataset.chiave || /^(SCRIPT|STYLE|DIALOG|svg)$/.test(f.tagName) || nascosto(f)) continue;
        var q = f.getBoundingClientRect(), c = getComputedStyle(f);
        if (q.height && (q.bottom < 0 || q.top > H) || sottinteso(q, f)) continue;
        if (f !== nav && ferma(f)) { if (q.height && q.height < H / 2 && +c.opacity > 0.5 && c.visibility !== 'hidden') nome(f, 'f' + sigla(f), 'sc-fisso'); continue; }
        if (f === nav) { nome(f, 'sc-barra'); continue; }
        if (!/^(SECTION|HEADER|MAIN|FOOTER)$/.test(f.tagName) && q.width && q.height && q.height < H * 3 && (dipinto(c, f) || segno(f))) {
          var e = f; while (getComputedStyle(e).display === 'inline') e = e.parentElement;
          nome(e, 'g' + sigla(e), c.overflow === 'visible' && !/^(IMG|CANVAS|VIDEO)$/.test(f.tagName) ? 'sc-riquadro' : ''); n++;
          if (c.overflow !== 'visible') continue;
        }
        giu(f);
      }
    })(document.body);
  }

  function fine() {
    gelata = false;
    muti.forEach(function (e) { e.classList.remove('sc-muto'); }); muti = [];
    [tela, incisa].forEach(function (e) { if (e && e.parentNode) e.parentNode.removeChild(e); });
    nomi.forEach(function (e) { e.style.viewTransitionName = e.style.viewTransitionClass = ''; }); nomi = [];
    html.classList.remove('sc-lingua', 'sc-ferma', 'sc-passa', 'sc-attende');
  }

  /* ── partenza ── */
  var arrivo = null, verso = null;   /* la pagina nell'altra lingua, da quando si tocca il pulsante */
  function tutti(s, f) { return [].map.call(document.querySelectorAll(s), f); }
  function appunto() {
    /* il blocco che si sta leggendo: il più vicino a un terzo dello schermo */
    var y = innerHeight * 0.35, L = leggi(), m = null, dist = 1e9;
    L.b.forEach(function (B) {
      if (B.n) return;
      var alto = B.el.getBoundingClientRect().top, d = Math.abs(alto - y);
      if (!m || alto > L.basso - 10 && d < dist) { dist = d; m = B; }
    });
    var fermo = calmo || volpe && tutti('main canvas', function (c) { var r = c.getBoundingClientRect(); return r.height && r.bottom > 0 && r.top < innerHeight; }).some(Boolean);
    var P = fermo ? {} : impacca(L), q = document.getElementById('arg-q'), giro = document.querySelector('#spirale li.su');
    P.verso = verso; P.ora = Date.now();
    P.a = scrollY < 4 || !m ? null : { k: m.k, y: Math.round(m.el.getBoundingClientRect().top * 10) / 10 };
    if (arrivo && Math.abs(arrivo.y - scrollY) < 2) P.a = arrivo.a;   /* chi torna subito all'altra lingua ritrova lo stesso pixel */
    /* ciò che si è aperto o scelto */
    P.aperti = tutti('main details[open]', chiave);
    P.scelti = tutti('.forme-scala input:checked, .glifi-segni input:checked', function (e) { return e.id; });   /* nella pagina del libro */
    var enn = document.querySelector('.en-numeri input:checked');
    if (enn) P.enn = [enn.value, document.querySelector('.en-vie [aria-pressed="true"]').getAttribute('data-via'), +document.querySelector('.dv-numeri [aria-pressed="true"]').textContent];   /* li riprende enneagramma.js */
    P.espansi = tutti('main .expanded[id]', function (e) { return e.id; });
    P.anni = tutti('.pm-head[aria-expanded="true"]', function (e) { return e.id; });
    if (giro) P.giro = [[].indexOf.call(document.querySelectorAll('#spirale li'), giro) + 1, +giro.querySelector('a').getAttribute('data-lezione')];
    if (q) P.q = q.value;
    P.cit = history.state && history.state.scCit;
    /* i pulsanti fissi come sono adesso, prima che la pagina nuova li ricalcoli */
    P.cta = html.classList.contains('hero-cta-in-vista'); P.su = !!document.querySelector('#backToTop.visible');
    try { sessionStorage.setItem('sc-lingua', JSON.stringify(P)); } catch (e) {}
    return fermo ? null : L;
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('.lang-pill a:not(.lang-active)');
    verso = null;
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;
    var t = document.querySelector('.nav-toggle');
    if (t && t.getAttribute('aria-expanded') === 'true') t.click();   /* il menu si chiude: cambia il testo che c'è sotto */
    /* al posto dell'inizio della sezione si va al punto esatto; l'anno aperto resta nell'indirizzo */
    a.href = a.href.replace(/#.*$/, '') + (location.hash.match(/^#anno-\w+/) || [''])[0];
    verso = a.pathname; congela();
  });
  /* Le lettere passano sul canvas già al tocco, così quando arriva la pagina nuova c'è solo
     da fotografarle. Se intanto la pagina scorre si torna al testo vero, e si ridisegna poi. */
  function congela() {
    var L = appunto(); if (!L) return;
    gelata = true; posa(L.b); muta(L);
    setTimeout(sciogli, 5000);
    ['scroll', 'resize'].forEach(function (t) { addEventListener(t, sciogli, { once: true, passive: true }); });
  }
  function sciogli() { if (gelata && !html.classList.contains('sc-lingua')) fine(); }
  addEventListener('pageswap', function (e) {
    if (!verso || !e.viewTransition) return;
    if (!gelata) congela();
    if (!gelata) return;
    html.classList.add('sc-lingua', 'sc-passa'); battezza();
    e.viewTransition.finished.then(fine, fine);
  });
  addEventListener('pagehide', function () {
    window.SC_LINGUA = null;   /* tornando qui col tasto Indietro non si arriva più dall'altra lingua */
  });
  addEventListener('pageshow', function (e) { if (e.persisted) { verso = null; fine(); } });

  /* ── arrivo ── */
  var P = window.SC_LINGUA, vt = null, partito = false;
  if (!P) return;

  function torna(dy) {
    html.classList.add('cv-off');
    P.aperti.forEach(function (k) { var d = trova(k); if (d && d.tagName === 'DETAILS') d.open = true; });
    (P.scelti || []).forEach(function (id) { var i = document.getElementById(id); if (i) i.checked = true; });
    if (P.cta) html.classList.add('hero-cta-in-vista');
    var su = document.getElementById('backToTop'); if (su && P.su) su.classList.add('visible');
    var el = P.a && trova(P.a.k);
    while (el && el !== document.body && !el.getClientRects().length) el = el.parentElement;
    var y = P.a && P.a.y + (dy || 0);
    scrollTo({ top: el ? el.getBoundingClientRect().top + scrollY - y : 0, behavior: 'instant' });
    arrivo = { y: scrollY, a: P.a && { k: P.a.k, y: y } };
  }
  /* sul telefono l'altezza cambia con la barra degli indirizzi, che ricompare a ogni pagina */
  function anima() { return !calmo && P.b && P.w === html.clientWidth && Math.abs(P.h - innerHeight) < 130; }

  function avvia() {
    if (partito) return; partito = true;
    if (!vt || !anima()) { torna(); if (vt) vt.skipTransition(); fine(); return; }
    /* di quanto la barra degli indirizzi ha spostato la pagina: lo dice il canvas, che sta in cima in tutte e due */
    var dy = 0;
    document.getAnimations().forEach(function (A) {
      if (!A.effect || A.effect.pseudoElement !== '::view-transition-group(sc-testo)') return;
      var da = A.effect.getKeyframes()[0].transform; A.cancel();
      if (da && da !== 'none') dy = new DOMMatrix(da).f - new DOMMatrix(getComputedStyle(html, '::view-transition-group(sc-testo)').transform).f;
    });
    torna(dy);
    var L = leggi(), prima = spacca(P);
    if (dy) prima.forEach(function (B) { B.l.forEach(function (l) { l.y += dy; }); });
    componi(prima, L.b, innerHeight, L.w); misura(); apparecchia(); disegna(0, true); muta(L);

    var ms = 1050 + Math.min(500, innerHeight * 0.4), inizio = 0, vivo = true;
    html.animate([{ opacity: 1 }, { opacity: 1 }], { duration: ms + 300, pseudoElement: '::view-transition-new(sc-testo)' });
    html.animate([{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0 0)' }], { delay: 0.22 * ms, duration: 0.6 * ms, fill: 'both', pseudoElement: '::view-transition-new(root)' });
    /* riquadri e filetti partono insieme alle righe che hanno alla stessa altezza, i pulsanti fissi subito */
    var alti = {}, immagini = {}; nomi.forEach(function (e) { alti[e.style.viewTransitionName] = e.getBoundingClientRect().top; });
    document.getAnimations().forEach(function (A) {
      var m = A.effect && A.effect.pseudoElement && A.effect.pseudoElement.match(/^::view-transition-(group|old|new)\(([gf].*)\)$/);
      if (!m) return;
      var n = m[2], y = alti[n]; if (y == null) y = new DOMMatrix(getComputedStyle(html, '::view-transition-group(' + n + ')').transform).f;
      var t = n[0] === 'f' ? { delay: 0, duration: 400, fill: 'both' } : { delay: Math.max(0, Math.min(1, y / innerHeight)) * 0.6 * ms, duration: 0.3 * ms, fill: 'both' };
      if (m[1] === 'group') { A.effect.updateTiming(t); return; }
      (immagini[n] = immagini[n] || { t: t })[m[1]] = 1; A.cancel();
    });
    /* Le dissolvenze si rifanno con mix-blend-mode fra i fotogrammi chiave: così le calcola
       la pagina. Lasciate alla scheda grafica, in Chrome per un fotogramma le due immagini
       si sommavano, con un lampo. */
    Object.keys(immagini).forEach(function (n) {
      var I = immagini[n], fuso = I.old && I.new ? 'plus-lighter' : 'normal';
      ['old', 'new'].forEach(function (v) {
        if (I[v]) html.animate({ opacity: v === 'old' ? [1, 0] : [0, 1], mixBlendMode: [fuso, fuso] }, { delay: I.t.delay, duration: I.t.duration, fill: 'both', pseudoElement: '::view-transition-' + v + '(' + n + ')' });
      });
    });
    html.classList.remove('sc-ferma');

    function basta() { if (!vivo) return; vivo = false; if (vt) vt.skipTransition(); fine(); }
    requestAnimationFrame(function passo(ora) {
      if (!vivo) return;
      if (!inizio) inizio = ora;
      var p = (ora - inizio) / ms;
      if (p >= 1) return basta();
      disegna(p); requestAnimationFrame(passo);
    });
    /* chi tocca, scorre o scrive ha già la pagina pronta */
    ['wheel', 'touchstart', 'keydown', 'mousedown'].forEach(function (t) { addEventListener(t, basta, { once: true, passive: true }); });
    addEventListener('resize', function () { if (html.clientWidth !== P.w) basta(); });
  }

  html.classList.add('sc-lingua');
  /* senza transizione la pagina si mostra solo quando è al punto giusto */
  if (calmo || !P.b) { html.classList.add('sc-attende'); setTimeout(fine, 1500); }
  var svelata, svelo = new Promise(function (ok) { svelata = ok; if (calmo) ok(); });
  addEventListener('pagereveal', function (e) {
    if (!partito) prepara(e);
    svelata();
  });
  function prepara(e) {
    torna(); vt = e.viewTransition;
    if (!vt || !anima()) return;
    html.classList.add('sc-ferma', 'sc-passa');
    apparecchia(); battezza();
    vt.finished.then(function () { vt = null; }, function () { vt = null; });
  }
  document.addEventListener('DOMContentLoaded', function () {
    /* dopo gli altri DOMContentLoaded, che costruiscono calendario ed eventi */
    setTimeout(function () {
      var qui = location.href;
      P.espansi.forEach(function (id) {
        var l = document.getElementById(id), t = document.getElementById(id.replace(/(Grid|List)$/, 'Toggle'));
        if (l && t && !l.classList.contains('expanded')) t.click();
      });
      tutti('.pm-head', function (b) { if ((b.getAttribute('aria-expanded') === 'true') !== (P.anni.indexOf(b.id) >= 0)) b.click(); });
      if (location.href !== qui) history.replaceState(history.state, '', qui);
      torna();
      /* una pagina leggera è pronta prima che il browser apra il passaggio: si aspettano tutti e due */
      svelo.then(function () {
        var via = setTimeout(avvia, 500);
        document.fonts.ready.then(function () { clearTimeout(via); (vt ? vt.ready : Promise.resolve()).then(avvia, avvia); });
      });
    }, 0);
  });
})();
