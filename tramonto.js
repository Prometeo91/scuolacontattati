/* ═══════════════════════════════════════════════════
   Dal giorno alla notte — Scuola ContattaTi
   Il cambio di tema. Verso lo scuro la pagina chiara si raccoglie in un disco
   d'oro che scende a destra, e dietro c'è il cielo; la pagina scura si scopre
   dall'alto e arriva fin dove è il sole. Verso il chiaro il sole sorge da
   sinistra e si allarga fino a diventare la pagina.
   Chi cambia il tema (app.js, test/test.js, giochi/game-core.js, le due pagine
   privacy) passa qui la funzione che lo fa: SC_TRAMONTO(versoNotte, cambia).
   La funzione viene richiamata una seconda volta se si preme di nuovo a metà
   strada: il sole torna indietro e il tema resta quello di prima, quindi deve
   sapersi disfare da sola. Chi ha chiesto meno movimento vede una dissolvenza
   breve, senza niente che si sposta. Usa le View Transitions nella stessa
   pagina: dove non ci sono il tema cambia di colpo.
   Si carica con defer in ogni pagina che ha il pulsante del tema.
   ═══════════════════════════════════════════════════ */
(function () {
  var html = document.documentElement, DURATA = 950, DISSOLVENZA = 300, PASSI = 48;
  var calmo = matchMedia('(prefers-reduced-motion: reduce)');
  /* I colori stanno qui e non in style.css perché test, giochi e privacy hanno
     fogli di stile propri. ORO è --s0 del tema chiaro, il fondo della prima
     schermata; vicino all'orizzonte il disco diventa TRAMONTO. */
  var ORO = [224, 187, 105], TRAMONTO = [196, 132, 44], NOTTE = '#060818', STELLE = ['#f0d9a0', '#e8e0f0'];

  /* La pagina chiara e quella scura hanno due nomi, così ognuna ha il suo
     strato. Dal fondo: il cielo, la pagina scura con la maschera, il disco. Il
     disco è il gruppo sc-giorno: ha l'oro come sfondo e dentro la pagina chiara
     che sfuma. Il ritaglio sta sul gruppo, uno solo per tutti e due: con due
     ritagli uguali, se il telefono era occupato, si vedevano due soli. */
  var stile = document.createElement('style'), cielo = document.createElement('style');
  var SERA = 'linear-gradient(to top, rgba(150,92,22,0.95) 0%, rgba(118,70,22,0.72) 8%, rgba(82,48,26,0.46) 18%, rgba(50,32,34,0.24) 31%, rgba(28,22,38,0.1) 46%, rgba(20,16,36,0) 62%)';
  stile.textContent =
    /* con la grana in mix-blend-mode Chrome cattura la pagina vuota (vedi passaggio.js) */
    'html.sc-tema body::after { mix-blend-mode: normal !important; }' +
    'html.sc-tema::view-transition { pointer-events: none; background: ' + SERA + ', ' + NOTTE + '; }' +
    'html.sc-tema::view-transition-group(*), html.sc-tema::view-transition-old(*), html.sc-tema::view-transition-new(*) { animation: none; mix-blend-mode: normal; }' +
    'html.sc-tema::view-transition-group(sc-notte) { z-index: 1; }' +
    'html.sc-tema::view-transition-group(sc-giorno) { z-index: 2; }' +
    'html.sc-tema::view-transition-old(sc-notte), html.sc-tema::view-transition-new(sc-notte) { mask: linear-gradient(#000 45%, transparent 52%) 0 0 / 100% 500% no-repeat; }';
  document.head.appendChild(stile); document.head.appendChild(cielo);

  /* Le stelle: poche grandi, molte piccole, sempre le stesse. L'immagine del
     cielo della prima schermata, ingrandita su un telefono in verticale, veniva
     sgranata. Sono un SVG e non un canvas: Mullvad, Tor e Firefox con la
     protezione dall'impronta riempiono di rumore i canvas che si rileggono, e
     al posto del cielo si vedevano righe verdi. Si preparano quando il puntatore
     arriva sul pulsante o si apre il menu. Stanno in una regola e non in una
     variabile su html: quella la ereditano tutti gli elementi, e il browser
     ricalcolava gli stili dell'intera pagina prima di far partire il sole. */
  var misura = '';
  function stelle() {
    var W = innerWidth, H = innerHeight, seme = 7, punti = '';
    if (misura === W + 'x' + H) return;
    misura = W + 'x' + H;
    function caso() { seme = seme * 16807 % 2147483647; return seme / 2147483647; }
    for (var i = Math.round(Math.sqrt(W * H) * 0.5); i > 0; i--) {
      var m = Math.pow(caso(), 5), x = caso() * W, y = Math.pow(caso(), 1.25) * H;
      var luce = 0.35 + 0.65 * Math.min(1, m * 2 + caso() * 0.5);
      punti += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="' + (0.5 + 1.3 * m).toFixed(2) + '" fill="' + STELLE[caso() < 0.55 ? 0 : 1] + '" opacity="' + luce.toFixed(2) + '"/>';
    }
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" width="' + W + '" height="' + H + '" viewBox="0 0 ' + W + ' ' + H + '">' + punti + '</svg>';
    cielo.textContent = 'html.sc-tema::view-transition { background: ' + SERA + ', url("data:image/svg+xml,' + encodeURIComponent(svg) + '") 0 0 / 100% 100% no-repeat, ' + NOTTE + '; }';
  }

  function tratto(t, a, b) { return Math.min(1, Math.max(0, (t - a) / (b - a))); }
  function liscia(x) { return x * x * (3 - 2 * x); }

  /* Il sole al punto s del tramonto, da 0 (copre lo schermo) a 1 (è sotto il
     bordo): prima si raccoglie, poi scende a destra accelerando. */
  function sole(s, W, H) {
    var r = Math.min(W, H) * 0.2, R = Math.hypot(W * 0.5, H * 0.54) + 4;
    var g = tratto(s, 0.1, 1), basso = liscia(tratto(s, 0.45, 0.95));
    var raggio = R * Math.pow(r / R, 1 - Math.pow(1 - tratto(s, 0, 0.6), 2.1));
    var y = 0.46 + (0.54 + (r + 6) / H) * Math.pow(g, 1.9);
    return {
      x: 0.5 + 0.2 * g, y: y, rx: raggio, ry: raggio * (1 - 0.07 * basso),
      /* fin dove si vede la pagina scura, in altezze di schermo: al centro del
         disco, e oltre il bordo quando il sole se n'è andato */
      orlo: (y + 0.25 * liscia(tratto(s, 0.72, 1))) * liscia(tratto(s, 0.34, 0.74)),
      pieno: liscia(tratto(s, 0.06, 0.42)),
      colore: 'rgb(' + ORO.map(function (v, i) { return Math.round(v + (TRAMONTO[i] - v) * basso); }) + ')'
    };
  }

  var ripensa = null, zona = null;
  window.SC_TRAMONTO = function (versoNotte, cambia) {
    if (ripensa) { ripensa(); return; }
    if (!document.startViewTransition) { cambia(); return; }
    var tasto = document.getElementById('themeToggle'), anim = [], indietro = false, sfuma = calmo.matches;
    zona = tasto && tasto.getBoundingClientRect();
    if (!sfuma) stelle();
    /* nella dissolvenza la pagina tiene il suo nome, root: la nuova sta sopra la vecchia */
    function nome(notte) { if (!sfuma) html.style.viewTransitionName = notte ? 'sc-notte' : 'sc-giorno'; }
    function muovi(quadri, strato) { anim.push(html.animate(quadri, { duration: sfuma ? DISSOLVENZA : DURATA, fill: 'both', pseudoElement: '::view-transition-' + strato })); }
    function tramonta() {
      /* la transizione copre anche la barra degli indirizzi: le misure sono le sue */
      var g = getComputedStyle(html, '::view-transition-group(sc-giorno)');
      var W = parseFloat(g.width) || innerWidth, H = parseFloat(g.height) || innerHeight, taglio = [], oro = [], luce = [], buio = [];
      for (var i = 0; i <= PASSI; i++) {
        var t = i / PASSI, p = sole(versoNotte ? t : Math.pow(1 - t, 1.6), W, H), x = versoNotte ? p.x : 1 - p.x;
        taglio.push({ clipPath: 'ellipse(' + p.rx.toFixed(1) + 'px ' + p.ry.toFixed(1) + 'px at ' + (x * 100).toFixed(2) + '% ' + (p.y * 100).toFixed(2) + '%)' });
        oro.push({ backgroundColor: p.colore });
        luce.push({ opacity: 1 - p.pieno });
        /* la maschera è alta cinque schermi e finisce al 52%, cioè a 2,6 */
        buio.push({ maskPosition: '0 ' + ((2.6 - p.orlo) * 25).toFixed(2) + '%' });
      }
      muovi(taglio, 'group(sc-giorno)');
      muovi(oro, 'group(sc-giorno)');
      muovi(luce, (versoNotte ? 'old' : 'new') + '(sc-giorno)');
      muovi(buio, (versoNotte ? 'new' : 'old') + '(sc-notte)');
    }
    html.classList.add('sc-tema');
    nome(!versoNotte);
    ripensa = function () { indietro = !indietro; anim.forEach(function (a) { a.reverse(); }); };

    var vt = document.startViewTransition(function () { cambia(); nome(versoNotte); });
    vt.ready.then(function () {
      /* premuto due volte prima che il disegno partisse */
      if (indietro) { cambia(); vt.skipTransition(); return; }
      if (sfuma) muovi([{ opacity: 0 }, { opacity: 1 }], 'new(root)');
      else tramonta();
      /* tornato al punto di partenza: sotto il disegno il tema è già l'altro, si rimette */
      anim[0].onfinish = function () { if (indietro) cambia(); };
    }).catch(function () {});
    function pulisci() { ripensa = null; html.style.viewTransitionName = ''; html.classList.remove('sc-tema'); }
    vt.finished.then(pulisci, pulisci);
  };

  /* Durante il passaggio Chrome non consegna al pulsante i clic e i tocchi: li
     riceve la pagina. Si guarda se cadono dov'era il pulsante quando è stato
     premuto (sul telefono intanto il menu si è chiuso). Da tastiera ci arrivano. */
  document.addEventListener('click', function (ev) {
    if (!ripensa || !zona || (ev.target.closest && ev.target.closest('#themeToggle'))) return;
    if (ev.clientX >= zona.left && ev.clientX <= zona.right && ev.clientY >= zona.top - 5 && ev.clientY <= zona.bottom + 5) ripensa();
  });

  if (document.startViewTransition) ['pointerover', 'pointerdown', 'focusin'].forEach(function (e) {
    document.addEventListener(e, function (ev) {
      if (!calmo.matches && ev.target.closest && ev.target.closest('#themeToggle, .nav-toggle')) stelle();
    }, { passive: true });
  });
})();
