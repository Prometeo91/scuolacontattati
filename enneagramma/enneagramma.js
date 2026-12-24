/* La figura dell'Enneagramma: disegna il percorso di dharma o di karma del numero
   scelto. Numeri, schede e testi stanno nell'HTML; qui c'è solo la linea.
   Dharma: una linea intera. Karma: la stessa strada al contrario, che si spezza
   in tratti sempre più corti («la tua vita inizia a frammentarsi»). */
(function () {
  var mappa = document.getElementById('mappa');
  if (!mappa) return;
  var via = mappa.querySelector('.en-via'), NS = 'http://www.w3.org/2000/svg';
  var KARMA = [[1, 4, 2, 8, 5, 7], [9, 6, 3]];
  /* a che punto del primo tratto sta la freccia, partendo da ogni numero verso il
     karma: dove è più lontana dagli incroci e dagli altri numeri. Nel dharma il
     tratto è lo stesso, contato dall'altro capo */
  var PUNTA = { 1: 0.45, 2: 0.4, 3: 0.5, 4: 0.72, 5: 0.72, 6: 0.5, 7: 0.4, 8: 0.45, 9: 0.5 };
  var fermo = matchMedia('(prefers-reduced-motion: reduce)');
  var verso = 'dharma', corsa = 0;

  function scelto() { return +mappa.querySelector('input:checked').value; }
  function punto(n) {
    var a = (n * 40 - 90) * Math.PI / 180;
    return [200 + 150 * Math.cos(a), 200 + 150 * Math.sin(a)];
  }
  /* il giro completo dal numero scelto fino a sé stesso */
  function giro(n) {
    var g = KARMA.filter(function (k) { return k.indexOf(n) >= 0; })[0].slice();
    if (verso === 'dharma') g.reverse();
    var i = g.indexOf(n);
    return g.slice(i).concat(g.slice(0, i + 1));
  }
  function el(nome, attr) {
    var e = document.createElementNS(NS, nome);
    for (var k in attr) e.setAttribute(k, attr[k]);
    return e;
  }

  function disegna(muovi) {
    cancelAnimationFrame(corsa);
    var n = scelto(), g = giro(n), P = g.map(punto), lungo = [0];
    for (var i = 1; i < P.length; i++) lungo[i] = lungo[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]);
    var tot = lungo[lungo.length - 1], primo = lungo[1];
    function dove(s) {
      var j = 1; while (j < P.length - 1 && lungo[j] < s) j++;
      var t = (s - lungo[j - 1]) / (lungo[j] - lungo[j - 1]);
      return [P[j - 1][0] + (P[j][0] - P[j - 1][0]) * t, P[j - 1][1] + (P[j][1] - P[j - 1][1]) * t];
    }

    via.textContent = '';
    mappa.querySelectorAll('.en-numeri label').forEach(function (l, k) { l.classList.toggle('meta', k + 1 === g[1]); });
    mappa.querySelectorAll('[data-via]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.via === verso); });

    /* ogni pezzo sa da dove parte e dove finisce lungo la strada */
    var pezzi = [];
    if (verso === 'dharma') {
      for (i = 1; i < P.length; i++) pezzi.push({ da: lungo[i - 1], a: lungo[i], w: i === 1 ? 5 : 2.4 });
    } else {
      for (var s = 22; s < tot;) {
        var f = s / tot, a = Math.min(tot, s + 22 - 19 * Math.sqrt(f)), k = 1;
        while (k < lungo.length - 1 && lungo[k] <= s) k++;
        a = Math.min(a, lungo[k]);                       /* un tratto non gira l'angolo */
        if (a - s > 1) pezzi.push({ da: s, a: a, w: s < primo ? 5 : 2.6 });
        s = Math.max(a, s + 1) + 9 + 5 * f;
      }
    }
    pezzi.forEach(function (p) {
      p.e = el('line', { 'stroke-width': p.w }); p.p = dove(p.da);
      p.e.setAttribute('x1', p.p[0]); p.e.setAttribute('y1', p.p[1]);
      via.appendChild(p.e);
    });
    /* la punta: il verso si capisce anche da fermo */
    var qui = primo * (verso === 'karma' ? PUNTA[n] : 1 - PUNTA[g[1]]);
    var m = dove(qui), ang = Math.atan2(P[1][1] - P[0][1], P[1][0] - P[0][0]) * 180 / Math.PI;
    var punta = el('path', { d: 'M-9 -10L3 0L-9 10', 'stroke-width': 4, transform: 'translate(' + m + ') rotate(' + ang + ')' });
    via.appendChild(punta);
    var passo = el('circle', { r: 7, 'class': 'en-passo' });
    via.appendChild(passo);

    function fino(s) {
      pezzi.forEach(function (p) {
        var c = dove(Math.max(p.da, Math.min(p.a, s)));
        p.e.setAttribute('x2', c[0]); p.e.setAttribute('y2', c[1]);
        p.e.style.visibility = s > p.da ? '' : 'hidden';
      });
      punta.style.visibility = s > qui ? '' : 'hidden';
      var q = dove(s); passo.setAttribute('cx', q[0]); passo.setAttribute('cy', q[1]);
    }
    if (!muovi || fermo.matches) { passo.remove(); fino(tot); return; }

    /* fino al primo numero in 450ms, poi il resto del giro */
    var inizio = 0;
    (function avanti(ora) {
      if (!inizio) inizio = ora || performance.now();
      var t = Math.max(0, (ora || inizio) - inizio), s;
      if (t < 450) s = primo * (1 - Math.pow(1 - t / 450, 3));
      else { var u = Math.min(1, (t - 450) / 1000); s = primo + (tot - primo) * (u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2); }
      fino(s);
      if (t < 1450) corsa = requestAnimationFrame(avanti); else passo.remove();
    })();
  }

  mappa.addEventListener('change', function (e) { if (e.target.name === 'numero') disegna(true); });
  mappa.addEventListener('click', function (e) {
    var b = e.target.closest('[data-via]');
    if (b) { verso = b.dataset.via; disegna(true); }
  });
  /* dal racconto si torna alla figura col numero giusto, e un link a #tipo-4 la trova sul 4 */
  function prendi(n) {
    var i = document.getElementById('n-' + n);
    if (i && !i.checked) { i.checked = true; disegna(false); }
  }
  document.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-numero]');
    if (a) prendi(a.dataset.numero);
  });
  var h = location.hash.match(/^#tipo-([1-9])$/);
  if (h) prendi(h[1]);
  /* arrivando dall'altra lingua restano il numero e la direzione */
  var L = window.SC_LINGUA;
  if (L && L.enn) { verso = L.enn[1]; prendi(L.enn[0]); }
  disegna(false);
})();

/* Il racconto: una figura sola per i nove numeri. Il punto cammina sul cerchio mentre si
   legge, dal 9 (l'Eden) fino al 4 e poi su fino al 9; toccando un numero, o portando il
   punto col dito, si va al suo capitolo. Senza script restano i nove link. */
(function () {
  var rc = document.querySelector('.rc');
  if (!rc) return;
  var ruota = rc.querySelector('.rc-ruota'), disco = rc.querySelector('.rc-disco'), corpo = rc.querySelector('.rc-corpo'), apre = rc.querySelector('.rc-apri');
  var arco = rc.querySelector('.rc-arco'), punto = rc.querySelector('.rc-punto'), nome = rc.querySelector('.rc-nome'), ora = rc.querySelector('.rc-ora');
  var LI = [].slice.call(rc.querySelectorAll('.en-racconto > li')), A = [].slice.call(rc.querySelectorAll('.rc-numeri a'));
  var barra = document.querySelector('.barra');
  var fermo = matchMedia('(prefers-reduced-motion: reduce)'), larga = matchMedia('(min-width: 760px)');
  var qui = -1, corsa = 0, volo = null, dito = null, detto = 9, trascinato = false;

  /* da 0 (il 9, l'Eden) a 9 (di nuovo il 9): a ogni numero il punto sta fermo per la prima
     metà del capitolo, poi va verso il prossimo */
  function letto() {
    var q = rc.getBoundingClientRect(), riga = barra.offsetHeight + (larga.matches ? 130 : 150), i = 0;
    if (q.top > riga + 400) return 0;
    if (q.bottom < 0) return 9;
    var T = LI.map(function (l) { return l.getBoundingClientRect().top; });
    if (T[0] > riga) return Math.max(0, 1 - (T[0] - riga) / 260);
    while (i < 8 && T[i + 1] <= riga) i++;
    if (i === 8) return 9;
    var f = Math.max(0, ((riga - T[i]) / (T[i + 1] - T[i]) - 0.45) / 0.55);
    return i + 1 + f * f * (3 - 2 * f);
  }
  function mostra(t) {
    if (t === qui && !dito) return;
    qui = t;
    var r = (t * 40 - 90) * Math.PI / 180, giro = Math.round(t), n = giro || 9;
    arco.setAttribute('stroke-dasharray', Math.min(360, t * 40) + ' 400');
    punto.setAttribute('cx', 200 + 150 * Math.cos(r)); punto.setAttribute('cy', 200 + 150 * Math.sin(r));
    A.forEach(function (a, i) {
      if (i + 1 === n && Math.abs(t - giro) < 0.3) a.setAttribute('aria-current', 'true'); else a.removeAttribute('aria-current');
    });
    if (n === detto) return;
    detto = n;
    ora.firstElementChild.textContent = n;
    ora.lastElementChild.textContent = nome.textContent = LI[n - 1].querySelector('h3 span').textContent;
  }
  function segui() {
    if (corsa || volo || dito) return;
    corsa = requestAnimationFrame(function () { corsa = 0; if (!volo && !dito) mostra(letto()); });
  }

  /* si salta al capitolo, e il punto percorre il cerchio fin lì */
  function vai(n, tasti) {
    var da = qui, li = LI[n - 1], io = volo = {}, t0 = performance.now(), dura = 260 + Math.abs(n - da) * 60;
    scrollBy({ top: li.getBoundingClientRect().top - barra.offsetHeight - (larga.matches ? 48 : 104), behavior: 'instant' });
    if (tasti) { li.tabIndex = -1; li.focus({ preventScroll: true }); }      /* da tastiera si riparte dal capitolo scelto */
    if (fermo.matches) { volo = null; mostra(n); return; }
    requestAnimationFrame(function passo(t) {
      if (volo !== io) return;
      var u = Math.min(1, Math.max(0, t - t0) / dura);
      mostra(da + (n - da) * (1 - Math.pow(1 - u, 3)));
      if (u < 1) requestAnimationFrame(passo); else { volo = null; segui(); }
    });
  }
  function apri(si) { ruota.classList.toggle('rc-aperta', si); apre.setAttribute('aria-expanded', si); }

  /* il numero sotto il dito, con i decimali; al centro del cerchio nessuno */
  function sotto(e) {
    var r = corpo.getBoundingClientRect(), l = larga.matches ? 200 : 300;
    var x = e.clientX - (larga.matches ? r.left : r.right - l) - l / 2, y = e.clientY - r.top - l / 2;
    return Math.hypot(x, y) < l * 0.14 ? null : (Math.atan2(x, -y) * 180 / Math.PI + 360) % 360 / 40;
  }
  addEventListener('pointerdown', function (e) { if (!disco.contains(e.target)) apri(false); });
  disco.addEventListener('pointerdown', function (e) {
    if (e.button || dito) return;
    dito = { id: e.pointerId, x: e.clientX, y: e.clientY, n: 0 };
    volo = null; trascinato = false; if (!larga.matches) apri(true);
  });
  addEventListener('pointermove', function (e) {
    if (!dito || e.pointerId !== dito.id) return;
    if (!trascinato) {
      if (Math.hypot(e.clientX - dito.x, e.clientY - dito.y) < 8) return;
      trascinato = true; try { disco.setPointerCapture(e.pointerId); } catch (x) {}
    }
    var t = sotto(e); if (t === null) return;
    if (t < 0.5) t = qui > 5 ? 9 : 0.5;      /* passando dal 9 il giro non ricomincia */
    dito.n = Math.max(1, Math.min(9, Math.round(t))); mostra(t);
  });
  addEventListener('pointerup', function (e) {
    if (!dito || e.pointerId !== dito.id) return;
    var n = dito.n; dito = null;
    if (trascinato) { apri(false); if (n) vai(n); else segui(); }
  });
  addEventListener('pointercancel', function (e) { if (dito && e.pointerId === dito.id) { dito = null; apri(false); segui(); } });
  disco.addEventListener('dragstart', function (e) { e.preventDefault(); });      /* i numeri sono link: senza, il browser trascina il link */
  disco.addEventListener('click', function (e) {
    var a = e.target.closest('a'), tasti = e.detail === 0;
    if (a) {
      if (e.ctrlKey || e.metaKey || e.shiftKey) return;
      e.preventDefault(); if (trascinato && !tasti) return;
      apri(false); vai(A.indexOf(a) + 1, tasti);
    } else if (tasti) apri(apre.getAttribute('aria-expanded') !== 'true');
  });
  ruota.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && ruota.classList.contains('rc-aperta')) { apri(false); apre.focus(); }
  });
  addEventListener('scroll', segui, { passive: true });
  new ResizeObserver(segui).observe(rc);
  mostra(letto());
})();

/* La divisione che disegna la figura: ogni vertice dell'esade è la prima cifra di una
   divisione per 7 (1 : 7 = 0,142857… parte dall'1, 3 : 7 = 0,428571… dal 4) e le altre
   cifre sono la strada della linea. I tre del triangolo sono i terzi. */
(function () {
  var dv = document.querySelector('.dv');
  if (!dv) return;
  var EN = document.documentElement.lang === 'en', SEGNO = EN ? ' ÷ ' : ' : ', ZERO = EN ? '0.' : '0,';
  var SETTE = { 1: 1, 2: 2, 4: 3, 5: 4, 7: 5, 8: 6 }, TRE = { 3: 1, 6: 2, 9: 3 };
  /* un numero alla volta, perché resti impresso (chiesto da Anna Carla): la linea ci si ferma
     mentre la sua cifra si scrive, poi va al prossimo. In millisecondi */
  var FERMA = 850, TRATTO = 650, VOLO = 650;
  var via = dv.querySelector('.dv-via'), conto = dv.querySelector('.dv-conto > span'), cifre = dv.querySelector('.dv-cifre'), nota = dv.querySelector('.dv-nota'), passi = dv.querySelector('.dv-passi');
  var fermo = matchMedia('(prefers-reduced-motion: reduce)'), giro = 0, B = {};
  dv.querySelectorAll('.dv-numeri button').forEach(function (b) { B[b.textContent] = b; });

  function punto(n) { var a = (n * 40 - 90) * Math.PI / 180; return [200 + 150 * Math.cos(a), 200 + 150 * Math.sin(a)]; }
  /* la divisione in colonna: cifra e resto, finché il resto torna quello di partenza */
  function dividi(a) {
    var r = a, out = [];
    do { out.push({ da: r * 10, c: Math.floor(r * 10 / 7), r: r * 10 % 7 }); r = r * 10 % 7; } while (r !== a);
    return out;
  }
  function spiega(n, num) {
    if (n === 9) return EN ? '0.999… is equal to 1, the whole unit.' : '0,999… è uguale a 1, l’unità intera.';
    if (TRE[n]) return EN ? 'The digit is always the same: the path stays still on the\u00a0' + n + '.' : 'La cifra è sempre la stessa: la strada resta ferma sul\u00a0' + n + '.';
    return EN ? 'The remainder is ' + num + ' again, so the same six digits repeat from the\u00a0' + n + ' and the line closes.'
      : 'Il resto torna ' + num + ', quindi le stesse sei cifre ricominciano ' + (n === 1 || n === 8 ? 'dall’' : 'dal\u00a0') + n + ' e la linea si chiude.';
  }

  function scegli(n, muovi) {
    var io = ++giro, tre = !!TRE[n], num = TRE[n] || SETTE[n], P = tre ? [] : dividi(num), D = tre ? [n, n, n] : P.map(function (p) { return p.c; });
    document.querySelectorAll('.dv-vola').forEach(function (v) { v.remove(); });
    for (var k in B) { B[k].setAttribute('aria-pressed', +k === n); B[k].classList.remove('preso', 'ora'); }
    dv.classList.toggle('dv-tre', tre);
    conto.textContent = num + SEGNO + (tre ? 3 : 7) + ' =';
    cifre.innerHTML = ZERO + D.map(function (d) { return '<b class="attesa">' + d + '</b>'; }).join('') + '…';
    /* con i terzi la tabella resta com'era, nascosta: tiene il posto */
    if (!tre) passi.innerHTML = P.map(function (p) { return '<li class="attesa"><span>' + p.da + SEGNO + '7 = <b>' + p.c + '</b></span><span>' + (EN ? p.r + ' left' : 'resto ' + p.r) + '</span></li>'; }).join('');
    nota.textContent = spiega(n, num);

    var S = cifre.children, L = tre ? [] : D.concat(n).map(punto);
    function fino(q) {                         /* q: quanti tratti sono disegnati */
      var i = Math.min(L.length - 1, Math.floor(q)), f = q - i, V = L.slice(0, i + 1);
      if (f > 0 && L[i + 1]) V.push([L[i][0] + (L[i + 1][0] - L[i][0]) * f, L[i][1] + (L[i + 1][1] - L[i][1]) * f]);
      via.setAttribute('d', V.length ? 'M' + V.join('L') : '');
    }
    function arriva(i, vola) {
      var b = S[i], da = B[D[i]];
      da.classList.add('preso'); if (!tre) passi.children[i].classList.remove('attesa');
      if (!vola) { b.classList.remove('attesa'); return; }
      /* la cifra parte dal suo numero sulla figura e va a scriversi nel risultato */
      var p = da.getBoundingClientRect(), a = b.getBoundingClientRect(), v = document.createElement('span'), z = parseFloat(getComputedStyle(b).fontSize) / 23;
      var x = p.left + p.width / 2 - a.left - a.width / 2, y = p.top + p.height / 2 - a.top - a.height / 2, qui = 'translate(-50%,-50%) ';
      v.className = 'dv-vola'; v.setAttribute('aria-hidden', 'true'); v.textContent = D[i];
      v.style.left = a.left + a.width / 2 + scrollX + 'px'; v.style.top = a.top + a.height / 2 + scrollY + 'px';      /* sulla pagina, non sullo schermo: intanto si può scorrere */
      document.body.appendChild(v);
      v.animate([{ transform: qui + 'translate(' + x + 'px,' + y + 'px)' },
        { transform: qui + 'translate(' + x * 0.45 + 'px,' + (y * 0.45 - 64) + 'px) scale(' + (1 + z) / 2 + ')', offset: 0.5 },
        { transform: qui + 'scale(' + z + ')' }], { duration: VOLO, easing: 'cubic-bezier(0.4, 0, 0.2, 1)', fill: 'forwards' })
        .onfinish = function () { v.remove(); b.classList.remove('attesa'); };
    }
    if (!muovi) { fino(L.length - 1); D.forEach(function (_, i) { arriva(i, false); }); return; }
    fino(0);
    /* le soste: una per cifra e, sulla linea che si chiude, una in più dove torna al primo numero */
    var soste = tre ? D : D.concat(n), detta = -1, tempo = 0, prima = performance.now();
    requestAnimationFrame(function passo(t) {
      if (io !== giro) return;
      tempo += Math.min(100, Math.max(0, t - prima)); prima = t;      /* chi cambia scheda e torna la ritrova dov'era */
      var i = Math.min(soste.length - 1, Math.floor(tempo / (FERMA + TRATTO))), f = (tempo - i * (FERMA + TRATTO) - FERMA) / TRATTO, ultima = i === soste.length - 1;
      if (i > detta) { detta = i; if (i < D.length) arriva(i, !fermo.matches); }
      B[soste[i]].classList.toggle('ora', f < 0);
      f = Math.max(0, Math.min(1, f));
      /* con «riduci movimento» il ritmo è lo stesso, ma tratti e cifre compaiono al loro posto */
      if (!tre) fino(ultima || fermo.matches ? i : i + f * f * (3 - 2 * f));
      if (!ultima || !f) requestAnimationFrame(passo);
    });
  }
  dv.addEventListener('click', function (e) { var b = e.target.closest('.dv-numeri button'); if (b) scegli(+b.textContent, true); });
  var L = window.SC_LINGUA;      /* arrivando dall'altra lingua resta il numero scelto */
  if (L && L.enn && L.enn[2] > 1) scegli(L.enn[2], false);
})();
