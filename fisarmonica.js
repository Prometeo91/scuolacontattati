/* ── FISARMONICA — aprire e chiudere ──
   «Leggi tutto», le domande delle FAQ, gli anni del calendario, «Mostra tutte
   le foto»: quello che si apre si srotola dal punto toccato e spinge giù il
   resto, quello che si chiude ci rientra. «Mostra meno» resta sotto il dito, e
   sono le righe sopra a scendere al loro posto.

   L'altezza non si anima mai: su un telefono lento la pagina rifatta a ogni
   fotogramma ne lasciava disegnare da due a sei in tutto. La pagina si calcola
   una volta, già aperta, e per mezzo secondo si muovono solo le cose che si
   vedono: quelle sotto con «translate», il bordo che scende con «clip-path».

   I <details> dentro <main> li prende da sé; gli altri chiamano SC_FISARMONICA
   (app.js). Senza questo file, o con un browser che non sa farlo, si apre e si
   chiude di colpo. Con «riduci movimento» compare in dissolvenza. */
window.SC_FISARMONICA = (function () {
  if (!Element.prototype.animate || !window.CSS || !CSS.supports('translate', '0 1px') || !CSS.supports('clip-path', 'inset(0 round 1px)')) return null;

  var calmo = matchMedia('(prefers-reduced-motion: reduce)');
  var CURVA = [0.23, 1, 0.32, 1];          /* --ease-out */
  var LARGO = '-100vmax', moto = null;

  function bezier(c) { return 'cubic-bezier(' + c.join() + ')'; }
  function px(n) { return n.toFixed(1) + 'px'; }
  function rett(e) { var r = e.getBoundingClientRect(); return { t: r.top, b: r.bottom, h: r.height }; }

  /* I fratelli di «da», e dei suoi contenitori, che stanno dopo (o prima). I
     pulsanti fissi e la barra non si spostano. */
  function vicini(da, verso) {
    var v = [];
    for (var x = da; x && x !== document.body; x = x.parentElement)
      for (var s = x[verso]; s; s = s[verso])
        if (s.getClientRects().length && !/fixed|sticky/.test(getComputedStyle(s).position)) v.push(s);
    return v;
  }
  /* I contenitori che si vedono: sezioni con la fascia e riquadri col bordo. Il
     loro fondo è già alto quanto a pagina aperta e va tagliato. */
  function contenitori(da) {
    var v = [];
    for (var x = da.parentElement; x && x !== document.body; x = x.parentElement) {
      var s = getComputedStyle(x), bordo = parseFloat(s.borderBottomWidth);
      if (bordo || s.backgroundImage !== 'none' || !/^(transparent|rgba\(.*, 0\))$/.test(s.backgroundColor)) v.push(x);
    }
    return v;
  }

  /* Un elemento che scende e intanto si scopre ha un'animazione sola: con due,
     Safari lascia indietro lo spostamento e «Mostra meno» finisce sul testo. */
  function muovi(m, el, da, a, pseudo) {
    var p = m.passi.filter(function (p) { return p.el === el && p.pseudo === pseudo; })[0];
    if (p) { Object.assign(p.da, da); Object.assign(p.a, a); }
    else m.passi.push({ el: el, da: da, a: a, pseudo: pseudo });
  }
  function parti(m) {
    m.passi.forEach(function (p) {
      var o = { duration: m.T, easing: bezier(m.curva), fill: 'both' };
      if (p.pseudo) o.pseudoElement = p.pseudo;
      m.an.push(p.el.animate([p.da, p.a], o));
    });
  }
  /* Taglia «el» dal basso: da «da» pixel ad «a». Un riquadro che cresce porta con
     sé il proprio bordo inferiore, disegnato dal ::after di .fis-orlo. */
  function taglia(m, el, da, a, cresce) {
    var s = getComputedStyle(el), bordo = parseFloat(s.borderBottomWidth);
    if (!bordo || !cresce) {
      var su = el.tagName === 'SECTION' ? '0px ' : '-30px ';
      muovi(m, el, { clipPath: 'inset(' + su + LARGO + ' ' + px(da) + ' ' + LARGO + ')' }, { clipPath: 'inset(' + su + LARGO + ' ' + px(a) + ' ' + LARGO + ')' });
      return;
    }
    var lati = parseFloat(s.borderLeftWidth) ? '0px ' : LARGO + ' ', tondo = ' round 0 0 ' + s.borderBottomRightRadius + ' ' + s.borderBottomLeftRadius;
    da = Math.max(0, da); a = Math.max(0, a);
    el.style.setProperty('--orlo', -bordo + 'px'); el.style.setProperty('--tondo', s.borderBottomLeftRadius); el.classList.add('fis-orlo'); m.orli.push(el);
    muovi(m, el, { clipPath: 'inset(-30px ' + lati + px(da) + ' ' + lati + tondo + ')' }, { clipPath: 'inset(-30px ' + lati + px(a) + ' ' + lati + tondo + ')' });
    muovi(m, el, { translate: '0 ' + px(-da) }, { translate: '0 ' + px(-a) }, '::after');
  }

  /* Misura la pagina chiusa e quella aperta, senza che si veda. */
  function confronta(o, tutti) {
    var y = window.scrollY, chiusa;
    if (o.apri) {
      var prima = tutti(), r = prima.map(rett); o.mostra(true);
      var el = tutti();
      return { el: el, A: el.map(function (e) { return r[prima.indexOf(e)] || { t: 0, b: 0, h: 0 }; }), B: el.map(rett) };
    }
    var lista = tutti(), aperta = lista.map(rett);
    o.mostra(false); chiusa = lista.map(rett); o.mostra(true);
    if (window.scrollY !== y) window.scrollTo({ top: y, behavior: 'instant' });
    return { el: lista, A: chiusa, B: aperta };
  }

  /* Il comando sta sopra: il bordo scende (o sale) sotto di lui. */
  function srotola(o, m) {
    var ultimo = o.nuovi[o.nuovi.length - 1];
    var barre = function (e) { return [].slice.call(e.querySelectorAll('.test-actions')); };
    var c = confronta(o, function () {
      var v = vicini(ultimo, 'nextElementSibling');
      return o.nuovi.concat(v, contenitori(ultimo), [].concat.apply([], v.map(barre)));
    });
    var di = function (e) { var i = c.el.indexOf(e); return { A: c.A[i], B: c.B[i] }; };
    var n0 = di(o.nuovi[0]), nu = di(ultimo), sposta = function (d) { return d.A.h ? d.B.t - d.A.t : 0; };
    var inizio = n0.B.t + n0.A.h, S = sposta(nu) + nu.B.b - (nu.A.h ? nu.B.t + nu.A.h : inizio);
    var sotto = vicini(ultimo, 'nextElementSibling').filter(function (e) { return o.nuovi.indexOf(e) < 0; });
    sotto.forEach(function (e) { S = Math.max(S, sposta(di(e))); });
    /* oltre il bordo dello schermo non c'è niente da vedere: la corsa finisce lì,
       e un testo di tremila pixel si apre con lo stesso passo di uno breve */
    var D = Math.min(S, window.innerHeight - inizio + 80);
    if (D <= 0) return;
    m.T = o.tempo ? o.tempo(D) : Math.max(240, Math.min(460, 220 + D * 0.45));
    if (!o.apri) m.T *= 0.75;
    var passo = function (el, da, a, come) { if (o.apri) come(da, a); else come(a, da); };

    sotto.forEach(function (e) {
      var d = di(e), s = sposta(d);
      if (!s || d.A.t > window.innerHeight + 80) return;
      var fine = s > 0 ? Math.min(s, D) - s : 0;
      passo(e, -s, fine, function (x, y) { muovi(m, e, { translate: '0 ' + px(x) }, { translate: '0 ' + px(y) }); });
      /* la barra «Calcola» dei test è ferma in fondo allo schermo, ma sta dentro
         il modulo che si sposta: fa lo stesso percorso al contrario */
      barre(e).forEach(function (b) {
        var db = di(b);
        if (db.A.h && db.B.h) passo(b, s - db.B.t + db.A.t, -fine, function (x, y) { muovi(m, b, { translate: '0 ' + px(x) }, { translate: '0 ' + px(y) }); });
      });
    });
    o.nuovi.forEach(function (e) {
      var d = di(e), s = sposta(d), da = d.A.h ? d.B.h - d.A.h : d.B.b - inizio;
      if (s) passo(e, -s, s > 0 ? Math.min(s, D) - s : 0, function (x, y) { muovi(m, e, { translate: '0 ' + px(x) }, { translate: '0 ' + px(y) }); });
      if (da > 0) passo(e, da, da - (d.A.h ? Math.min(da, D - s) : D - s), function (x, y) { taglia(m, e, x, y, d.A.h > 0); });
    });
    contenitori(ultimo).forEach(function (e) {
      var d = di(e), g = d.B.h - d.A.h;
      if (g > 0 && d.A.t + d.A.h < window.innerHeight + 80) passo(e, g, g - Math.min(g, D), function (x, y) { taglia(m, e, x, y, true); });
    });
    if (o.apri && o.dopo) o.dopo(m, inizio, D);
  }

  /* Il comando sta sotto l'elenco e non si muove («Mostra meno»): scendono le
     righe sopra, e quelle di troppo passano dietro al suo bordo. */
  function rientra(o, m) {
    var primo = o.nuovi[0], ultimo = o.nuovi[o.nuovi.length - 1], sopra = vicini(primo, 'previousElementSibling'), fuori = contenitori(primo);
    var c = confronta(o, function () { return [o.fermo].concat(o.nuovi, sopra, fuori); });
    var S = c.B[0].t - c.A[0].t, linea = c.B[o.nuovi.length].b, D = Math.min(S, linea + 20);
    if (S <= 0 || D <= 0) return;
    m.T = 380;
    o.nuovi.forEach(function (e, i) {
      var r = c.B[i + 1], su = px(S > D ? Math.max(-30, linea - D - r.t) : -30);
      if (r.b < linea - D) su = '100%';
      muovi(m, e, { translate: '0 0px', clipPath: 'inset(' + su + ' -30px ' + px(r.b - linea) + ' -30px)' },
        { translate: '0 ' + px(D), clipPath: 'inset(' + su + ' -30px ' + px(r.b - linea + D) + ' -30px)' });
    });
    sopra.forEach(function (e) {
      if (c.B[c.el.indexOf(e)].b + S > 0) muovi(m, e, { translate: '0 ' + px(S - D) }, { translate: '0 ' + px(S) });
    });
    fuori.forEach(function (e) {
      if (c.B[c.el.indexOf(e)].t + S > 0) muovi(m, e, { clipPath: 'inset(' + px(S - D) + ' ' + LARGO + ' 0px)' }, { clipPath: 'inset(' + px(S) + ' ' + LARGO + ' 0px)' });
    });
  }

  /* Alla fine la pagina resta com'è a riposo, senza niente di aggiunto. */
  function finisci() {
    var m = moto; if (!m) return;
    moto = null;
    chiudi(m.o, function () { m.an.forEach(function (a) { a.onfinish = null; a.cancel(); }); });
    m.orli.forEach(function (e) { e.classList.remove('fis-orlo'); e.style.removeProperty('--orlo'); e.style.removeProperty('--tondo'); });
  }
  function chiudi(o, togli) {
    var y = o.fermo && o.fermo.getBoundingClientRect().top;
    if (!o.apri) o.mostra(false);
    if (togli) togli();
    if (!o.apri && o.fermo) window.scrollBy({ top: o.fermo.getBoundingClientRect().top - y, behavior: 'instant' });
  }

  /* o.apri     true per aprire, false per chiudere
     o.comando  ciò che si è toccato: ritoccandolo a metà strada si torna indietro
     o.dice     quello che cambia subito: scritta, freccia, aria-expanded
     o.mostra   quello che cambia l'altezza della pagina
     o.nuovi    gli elementi che compaiono, o che crescono
     o.fermo    chiudendo, il comando che deve restare dov'è
     o.subito   senza movimento: il clic non è di una persona (lingua.js, foto.js) */
  function fisarmonica(o) {
    if (moto && moto.o.comando === o.comando && !o.subito) {
      moto.o.apri = o.apri; o.dice(o.apri);
      moto.an.forEach(function (a) { a.reverse(); });
      moto.extra.forEach(function (a) { a.cancel(); });
      return;
    }
    finisci();
    o.dice(o.apri);
    if (o.subito) { o.mostra(o.apri); return; }
    if (calmo.matches) {
      if (!o.apri) { chiudi(o); return; }
      o.mostra(true);
      (o.velo || o.nuovi).forEach(function (e) { e.animate([{ opacity: 0 }, { opacity: 1 }], 200); });
      return;
    }
    var m = { o: o, passi: [], an: [], extra: [], orli: [], curva: o.curva || CURVA, T: 0 };
    moto = m;
    if (!o.apri && o.fermo) rientra(o, m); else srotola(o, m);
    parti(m);
    if (!m.an.length) { finisci(); return; }
    m.an[0].onfinish = finisci;
  }
  /* Quando il bordo, sceso con questa curva, è a una frazione p della corsa. */
  fisarmonica.quando = function (c, p) {
    var a = 0, b = 1, s, f = function (u, v, s) { return 3 * u * s * (1 - s) * (1 - s) + 3 * v * s * s * (1 - s) + s * s * s; };
    for (var i = 0; i < 20; i++) { s = (a + b) / 2; if (f(c[1], c[3], s) < p) a = s; else b = s; }
    return f(c[0], c[2], s);
  };

  /* Chi tocca altrove a metà strada trova la pagina già finita. */
  ['pointerdown', 'keydown'].forEach(function (t) {
    document.addEventListener(t, function (e) { if (moto && !moto.o.comando.contains(e.target)) finisci(); }, true);
  });

  document.addEventListener('click', function (e) {
    var s = e.target.closest && e.target.closest('main summary'), d = s && s.parentElement;
    if (!d || d.tagName !== 'DETAILS' || e.defaultPrevented || !e.isTrusted) return;
    e.preventDefault();
    /* Le 4 chiavi, sul telefono: aprendole si allunga anche il paragrafo sopra */
    var resto = d.previousElementSibling, cresce = resto && resto.querySelector('.chiave-resto');
    fisarmonica({
      apri: !d.open || d.classList.contains('chiude'), comando: s,
      nuovi: cresce ? [resto, d] : [d],
      velo: [].filter.call(d.children, function (x) { return x !== s; }),
      dice: function (si) { d.classList.toggle('chiude', !si && d.open); },
      mostra: function (si) { d.open = si; if (!moto) d.classList.remove('chiude'); }
    });
  });

  return fisarmonica;
})();
