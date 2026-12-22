/* ═══════════════════════════════════════════════════
   Passaggio fra le pagine — Scuola ContattaTi
   Toccando un link interno la pagina nuova nasce da ciò che si è toccato:
   · copertina del libro ed emblemi dei giochi si spostano al loro posto
     nella pagina di arrivo;
   · le righe e i pulsanti si aprono fino a diventare la pagina, e col tasto
     Indietro la pagina si richiude sulla riga;
   · tutto il resto sfuma.
   Usa le View Transitions fra documenti: il browser che non le conosce, e chi
   ha chiesto meno movimento, aprono le pagine come sempre. Si carica in <head>
   senza defer, perché deve esistere prima che la pagina si disegni; dove
   arriva una figura, <link rel="expect"> fa aspettare che la figura ci sia. Non
   salva niente: quello che serve all'arrivo lo si legge dalla transizione.
   ═══════════════════════════════════════════════════ */
(function () {
  /* Vale per tutti i browser: chi ricarica o torna indietro ritrova subito il
     suo punto. Con scroll-behavior: smooth il browser ci arrivava scorrendo
     dall'alto per quasi un secondo. */
  try {
    var nav = performance.getEntriesByType('navigation')[0], radice = document.documentElement;
    if (nav && /^(back_forward|reload)$/.test(nav.type)) {
      radice.style.scrollBehavior = 'auto';
      addEventListener('load', function () { setTimeout(function () { radice.style.scrollBehavior = ''; }, 500); });
    }
  } catch (e) {}

  if (!('onpagereveal' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  var CURVA = 'cubic-bezier(0.23, 1, 0.32, 1)';
  document.head.insertAdjacentHTML('beforeend', '<style>' +
    '@view-transition { navigation: auto; }' +
    '::view-transition-group(*) { animation-duration: 0.45s; animation-timing-function: ' + CURVA + '; }' +
    '::view-transition-old(*), ::view-transition-new(*) { animation-duration: 0.22s; }' +
    '::view-transition-group(sc-barra) { z-index: 2; }' +
    /* l'immagine che viaggia è la stessa: la copia nuova sta sopra, piena; la
       vecchia resta sotto finché l'altra non è pronta */
    '::view-transition-new(.sc-figura) { animation: none; }' +
    '::view-transition-old(.sc-figura) { animation: 0.14s ease 0.06s both sc-via; }' +
    '::view-transition-old(.sc-figura):only-child { animation: 0.15s ease both sc-via; }' +
    '::view-transition-group(sc-riga) { animation: none; }' +
    '::view-transition-old(sc-riga):only-child { animation: 0.1s ease both sc-via; }' +
    /* con la grana in mix-blend-mode Chrome cattura la home vuota */
    '.sc-passa body::after { mix-blend-mode: normal !important; }' +
    '@keyframes sc-via { to { opacity: 0; } }' +
    '</style>');

  var tocco = null;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    tocco = a && !a.target ? a : null;
  }, true);

  function strada(u) { try { u = new URL(u, location.href); return u.origin === location.origin ? u.pathname.replace(/index\.html$/, '') : null; } catch (e) { return null; } }
  /* visibile: dentro lo schermo almeno per metà, sotto la barra */
  function visibile(el) {
    if (el.checkVisibility && !el.checkVisibility()) return false;
    var r = el.getBoundingClientRect(), y = r.top + r.height / 2;
    return r.width > 0 && y > 50 && y < innerHeight;
  }
  /* il nome della figura viene dal file: gioco-risveglio-144.webp e
     gioco-risveglio.webp sono la stessa */
  function nome(img) { return 'f-' + (img.getAttribute('src') || '').split('/').pop().replace(/(-\d+)?\.\w+$/, ''); }
  function linkVerso(altra) {
    var L = [].filter.call(document.querySelectorAll('main a[href]'), function (a) { return !a.target && strada(a.href) === altra && visibile(a); });
    return L[0] || null;
  }
  var dati = [], sezioni = [];
  function battezza(el, n, classe) {
    el.style.viewTransitionName = n; if (classe) el.style.viewTransitionClass = classe;
    dati.push(el);
    if (el.tagName === 'IMG') el.decoding = 'sync';   /* pronta al primo fotogramma */
    /* una sezione non ancora disegnata (content-visibility) non si cattura */
    var sez = el.closest('section'); if (sez) { sez.style.contentVisibility = 'visible'; sezioni.push(sez); }
  }
  function pulisci() {
    document.documentElement.classList.remove('sc-passa');
    sezioni.forEach(function (x) { x.style.contentVisibility = ''; }); sezioni = [];
    dati.forEach(function (el) { el.style.viewTransitionName = ''; el.style.viewTransitionClass = ''; }); dati = [];
  }

  /* figure in comune fra questa pagina e l'altra; quale pagina è la prossima lo
     dice il link toccato, o quello che porterebbe indietro */
  function figure(altra, link) {
    var dentro = link && link.querySelector('img'), qui = strada(location.href), F;
    if (dentro) F = [dentro];
    else if (/\/libro\/$/.test(altra) || /\/libro\/$/.test(qui)) F = document.querySelectorAll('.book-cover-editorial');
    else F = document.querySelectorAll('.gioco-emblema, .home-emblema img');
    return [].filter.call(F, visibile);
  }
  function prepara(altra, link) {
    document.documentElement.classList.add('sc-passa');
    var barra = document.querySelector('nav, .topbar');
    if (barra) battezza(barra, 'sc-barra');
    var usati = {};
    figure(altra, link).forEach(function (img) { var n = nome(img); if (!usati[n]) { usati[n] = 1; battezza(img.closest('.home-emblema') || img, n, 'sc-figura'); } });
  }
  function riga(a) { return a && a.closest('main') && a.offsetWidth > 150 && !a.querySelector('img') ? a : null; }

  addEventListener('pageswap', function (e) {
    if (!e.viewTransition) return;
    var att = e.activation, altra = null;
    if (att && att.entry && att.entry.url) altra = strada(att.entry.url);
    else if (tocco) altra = strada(tocco.href);
    /* col tasto Indietro il browser non dice dove si va: si torna da dove si è venuti */
    else { var v = window.navigation && navigation.activation; altra = strada(v && v.from && v.from.url || document.referrer || location.href); }
    if (!altra) return;
    var avanti = tocco && strada(tocco.href) === altra, link = avanti ? tocco : null;
    prepara(altra, link || linkVerso(altra));
    /* la riga serve solo se non c'è già una figura che viaggia */
    if (avanti && riga(link) && dati.length < 2) battezza(link, 'sc-riga');
    e.viewTransition.finished.then(pulisci, pulisci);
  });

  addEventListener('pagereveal', function (e) {
    pulisci(); tocco = null;
    if (!e.viewTransition) return;
    var att = window.navigation && navigation.activation;
    var indietro = !!att && att.navigationType === 'traverse', da = strada(att && att.from && att.from.url || document.referrer || '');
    if (!da) return;
    /* la posizione al ritorno la rimette RITORNO in app.js, a volte dopo questo
       momento: qui la si anticipa, con lo stesso calcolo */
    var pos = indietro && history.scrollRestoration === 'manual' && history.state && history.state.scPos;
    if (pos) {
      document.documentElement.classList.add('cv-off');
      var sez = pos.id && document.getElementById(pos.id);
      scrollTo({ top: sez ? sez.getBoundingClientRect().top + scrollY + pos.off : pos.y, behavior: 'instant' });
    }
    var link = linkVerso(da);
    prepara(da, link);
    var chiudi = indietro && dati.length < 2 && riga(link), html = document.documentElement;
    var r = chiudi && chiudi.getBoundingClientRect();
    function ritaglio(x, y, w, h) { return 'inset(' + Math.max(0, y) + 'px ' + Math.max(0, innerWidth - x - w) + 'px ' + Math.max(0, innerHeight - y - h) + 'px ' + Math.max(0, x) + 'px round 14px)'; }
    /* il browser di suo somma i colori delle due pagine: qui una copre l'altra */
    var TUTTO = 'inset(0px 0px 0px 0px round 0px)', FERMA = { opacity: 1, mixBlendMode: 'normal' };
    e.viewTransition.ready.then(function () {
      if (chiudi) {
        html.animate([FERMA, FERMA], { duration: 420, pseudoElement: '::view-transition-new(root)' });
        html.animate([{ clipPath: TUTTO, opacity: 1, zIndex: 1, mixBlendMode: 'normal' }, { opacity: 1, offset: 0.7 }, { clipPath: ritaglio(r.left, r.top, r.width, r.height), opacity: 0, zIndex: 1, mixBlendMode: 'normal' }], { duration: 420, easing: 'cubic-bezier(0.65, 0, 0.35, 1)', fill: 'both', pseudoElement: '::view-transition-old(root)' });
        return;
      }
      var g = getComputedStyle(html, '::view-transition-group(sc-riga)'), w = parseFloat(g.width), h = parseFloat(g.height);
      if (!w || g.transform === 'none') return;
      var m = new DOMMatrix(g.transform);
      html.animate([FERMA, FERMA], { duration: 480, pseudoElement: '::view-transition-old(root)' });
      html.animate([{ clipPath: ritaglio(m.e, m.f, w, h), opacity: 0, mixBlendMode: 'normal' }, { opacity: 1, offset: 0.25 }, { clipPath: TUTTO, opacity: 1, mixBlendMode: 'normal' }], { duration: 480, easing: 'cubic-bezier(0.5, 0, 0.15, 1)', pseudoElement: '::view-transition-new(root)' });
    }, function () {});
    e.viewTransition.finished.then(pulisci, pulisci);
  });
})();
