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
