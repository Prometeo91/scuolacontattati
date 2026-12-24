/* Test interattivi della Scuola — test/<nome>/ e en/test/<nome>/.
   Una pagina può contenere più test, ognuno in un .test-panel con
   data-test (quale calcolo usare) e data-ls (chiave delle risposte salvate).
   Le domande stanno nell'HTML (una <fieldset class="q"> per domanda, con
   data-key = gruppo e data-max = scala); i testi dei risultati nel JSON
   .test-txt del pannello, uno per lingua. Qui c'è la parte comune
   (salvataggio, avanzamento, risposte mancanti, copia, Ricomincia, schede,
   tema) e, in SCORERS, il calcolo di ogni test: un test nuovo aggiunge lì
   la sua funzione.

   Quattro Elementi (soglie dal testo del test):
   - Qualità degli Elementi F/A/Ac/T (sezioni 1–4), 7 domande da 1 a 5:
     <18 mancante (squilibrio in difetto), ≥18 presente, ≥24 dominante.
     Sono tutte qualità positive, quindi da sole non possono dire «eccesso».
   - Eccesso degli Elementi eF/eA/eAc/eT (sezione 5), 7 domande da 1 a 5:
     ≥18 tendenza, ≥24 in eccesso, ≥30 in squilibrio. Soglie più basse
     delle qualità: sono tratti negativi, anche un punteggio medio conta.
   - Stato di ogni Elemento: i due punteggi letti insieme, l'eccesso per
     primo (le qualità alte non lo compensano). Vedi elementState().
   - Triarticolazione, 3 domande da 1 a 10 per centro: conta il centro più
     basso; ≥20 matura, ≥24 integrata, ≥27 Io operativo, ≥30 Io magico.
     Se un centro è sotto 20 compaiono gli appunti di Anna Carla per
     riequilibrarlo (nell'HTML, data-role="tri-guide").
   - Attenzione e Volontà, 7 domande da 1 a 5: ≥24, ≥27, ≥30.

   Temperamento (Ippocrate e Galeno): quattro aree S/C/M/Fl di 15 domande
   da 1 a 5 (15–75); percentuale = punteggio / somma dei quattro × 100.

   Mappa antropologica dell'Enneagramma (questionario de La Via dell'Enneagramma,
   regole da Anna Carla): nove energie t1…t9 con 30 affermazioni sì/no ciascuna;
   totale = numero di sì. Media = (minimo + massimo) / 2. Un'energia con
   totale sopra la media è carica (verde); fino alla media compresa è scarica
   (rossa), il pareggio incluso perché rischia di abbassarsi. Zero sì = paura
   profonda. Se fra il totale più alto e il più basso ci sono al massimo 2
   punti la mappa è equilibrata e le energie cariche si esprimono in luce;
   altrimenti le più alte portano anche la loro ombra. Il pannello ha
   data-pages="30": le 270 affermazioni, nell'HTML in ordine per energia, sono
   disposte in ordine sparso su nove pagine (vedi setupPager).

   Frasi tipiche dell'Enneagramma (PDF di Anna Carla): 30 frasi per enneatipo
   da spuntare liberamente (data-optional), in nove sezioni già divise per
   tipo nell'HTML (nessun pool), ognuna aperta dal nome e dalla frase di
   focus del profilo (secondo PDF). Conta le spunte: il più alto è
   l'enneatipo primario; a 1–3 punti un'ala (tipo adiacente) o un secondo
   tipo forte.

   Sette Raggi (testi di Anna Carla, dicembre 2026): una pagina con due
   pannelli, Raggio dell'Anima e Raggio della Personalità, ognuno con 105
   affermazioni da spuntare liberamente (data-optional) in tre sezioni, 15 per
   raggio (data-key r1…r7), in ordine sparso dentro ogni sezione
   (data-mescola, vedi setupPager). Conta le spunte: il raggio più alto è quello
   indicato; a pari punteggio decide la domanda di spareggio (T.spareggio). Ogni pannello scrive poi il suo esito nel
   riquadro [data-raggi] del «Dialogo tra i due raggi» in fondo alla pagina.

   Risultato da mandare alla Scuola: ogni calcolo restituisce in `text` il
   risultato scritto per esteso (le stesse parole della pagina, una voce per
   riga), che finisce nel pulsante Copia e nei messaggi WhatsApp precompilati:
   le sole sigle non si leggevano. Una sola informazione per riga, a blocchi
   con un titolo, e niente Codice: chi lo legge può essere dislessico.
   Ogni calcolo restituisce anche `img`, da cui resultImage() disegna il PNG
   del pulsante «Condividi l'immagine»: la figura a colori per l'Enneagramma,
   le barre per Elementi e temperamento. */
(function () {
  'use strict';
  var PT = JSON.parse(document.getElementById('pageTxt').textContent);

  function fmt(s, o) { return s.replace(/\{(\w+)\}/g, function (_, k) { return o[k]; }); }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  /* nel riquadro del codice ogni gruppo va a capo, e dentro un gruppo si va a
     capo solo fra una voce e l'altra (mai fra lettera e numero); un gruppo di
     quattro voci si spezza al massimo in due coppie, non con l'ultima voce sola */
  function codeHtml(groups) {
    return groups.map(function (g) {
      var items = g.split(' – ').map(function (x) { return '<span class="code-item">' + esc(x) + '</span>'; });
      if (items.length === 4) items = [ '<span class="code-pair">' + items[0] + ' – ' + items[1] + '</span>', '<span class="code-pair">' + items[2] + ' – ' + items[3] + '</span>' ];
      return '<span class="code-group">' + items.join(' – ') + '</span>';
    }).join(' ');
  }

  /* Figura dell'Enneagramma: cerchio, triangolo 3-6-9, esagramma 1-4-2-8-5-7,
     il 9 in alto e un riquadro con il totale per ogni tipo; cls(k) dà la
     classe del riquadro (su/giu nella Mappa, top/vicino nel test del tipo). */
  function ennSvg(vals, cls, label) {
    function pt(k, r) { var a = (-90 + k * 40) * Math.PI / 180; return [+(200 + r * Math.cos(a)).toFixed(1), +(200 + r * Math.sin(a)).toFixed(1)]; }
    function line(a, b) { var p = pt(a, 118), q = pt(b, 118); return '<line x1="' + p[0] + '" y1="' + p[1] + '" x2="' + q[0] + '" y2="' + q[1] + '"/>'; }
    var svg = '<svg class="enn" viewBox="0 0 400 400" role="img" aria-label="' + esc(label) + '">' +
      '<circle cx="200" cy="200" r="118" class="enn-circle"/><g class="enn-lines">' +
      line(3, 6) + line(6, 9) + line(9, 3) + line(1, 4) + line(4, 2) + line(2, 8) + line(8, 5) + line(5, 7) + line(7, 1) + '</g>';
    for (var k = 1; k <= 9; k++) {
      var b = pt(k, 164), n = pt(k, 126);
      svg += '<g class="enn-box ' + cls(k) + '"><rect x="' + (b[0] - 22) + '" y="' + (b[1] - 18) + '" width="44" height="36" rx="6"/>' +
        '<text x="' + b[0] + '" y="' + (b[1] + 1) + '">' + vals[k - 1] + '</text></g>' +
        '<text class="enn-n" x="' + n[0] + '" y="' + (n[1] + 1) + '">' + k + '</text>';
    }
    return svg + '</svg>';
  }

  /* Immagine del risultato da condividere: disegnata su un canvas (un SVG
     passato per <img> perderebbe i caratteri), con i colori del tema attivo
     letti dalle variabili CSS. d = { title, blocks }, e i blocchi sono:
     { enn, vals, cls(k) }          la figura dell'Enneagramma, come in pagina
     { t, c, s, sans, tight }       testo centrato, a capo da solo; c = text|muted|ok|ko
     { left, right, off }           titolo a sinistra e stato a destra (in grassetto se off)
     { bar, frac, ticks, value, soft, wide, col }  etichetta, barra con le tacche, valore; col = variabile CSS del colore
     { gap }                        spazio
     I due test dell'Enneagramma passano { vals, cls, lines } al posto di blocks. */
  function resultImage(d) {
    var cs = getComputedStyle(document.documentElement);
    var v = function (n) { return cs.getPropertyValue(n).trim(); };
    var C = { bg: v('--bg'), text: v('--text'), muted: v('--text-muted'), gold: v('--gold-light'), oro: v('--gold'), scelto: v('--scelto'), inchiostro: v('--s-ink'),
              ok: v('--ok-text'), ko: v('--ko-text'), okBg: 'rgba(' + v('--ok-rgb') + ',0.1)', koBg: 'rgba(' + v('--ko-rgb') + ',0.08)',
              surface: v('--surface'), line: v('--border-hover'), track: v('--border'), oroSoft: 'rgba(' + v('--gold-rgb') + ',0.55)' };
    var W = 1080, PAD = 80, K = 2.1;
    var serif = "'EB Garamond', Georgia, serif", sans = "'Inter', system-ui, sans-serif";
    var blocks = d.blocks || [{ enn: true, vals: d.vals, cls: d.cls }].concat(d.lines);
    /* si disegna su un foglio più alto del necessario e poi si ritaglia */
    var cv = document.createElement('canvas'); cv.width = W; cv.height = 5000;
    var g = cv.getContext('2d');
    g.textBaseline = 'middle'; g.textAlign = 'center';
    g.fillStyle = C.text; g.font = '600 38px ' + serif; g.fillText('Scuola ContattaTi', W / 2, 90);
    g.fillStyle = C.text; g.font = '500 56px ' + serif; g.fillText(d.title, W / 2, 165);
    g.fillStyle = C.muted; g.font = '400 26px ' + sans;
    g.fillText(new Date().toLocaleDateString(document.documentElement.lang || 'it'), W / 2, 225);
    var y = 280;

    function enn(b) {
      var FX = (W - 400 * K) / 2, FY = y - 30;
      function pt(k, r) { var a = (-90 + k * 40) * Math.PI / 180; return [FX + (200 + r * Math.cos(a)) * K, FY + (200 + r * Math.sin(a)) * K]; }
      g.textAlign = 'center';
      g.lineWidth = 1 * K; g.strokeStyle = C.line;
      g.beginPath(); g.arc(FX + 200 * K, FY + 200 * K, 118 * K, 0, 2 * Math.PI); g.stroke();
      g.lineWidth = 1.4 * K; g.strokeStyle = C.oro; g.lineCap = 'round'; g.globalAlpha = 0.85;
      [[3, 6], [6, 9], [9, 3], [1, 4], [4, 2], [2, 8], [8, 5], [5, 7], [7, 1]].forEach(function (s) {
        var p = pt(s[0], 118), q = pt(s[1], 118);
        g.beginPath(); g.moveTo(p[0], p[1]); g.lineTo(q[0], q[1]); g.stroke();
      });
      g.globalAlpha = 1; g.lineCap = 'butt';
      /* gli stessi riquadri di .enn-box in test.css */
      var BOX = { su: [C.okBg, C.ok, C.ok], giu: [C.koBg, C.ko, C.ko, true], top: [C.scelto, C.oro, C.inchiostro], vicino: [C.surface, C.oro, C.gold], '': [C.surface, C.line, C.muted] };
      for (var k = 1; k <= 9; k++) {
        var c = pt(k, 164), n = pt(k, 126), st = BOX[b.cls(k)] || BOX[''];
        var x = c[0] - 22 * K, yy = c[1] - 18 * K, w = 44 * K, h = 36 * K, r = 6 * K;
        g.beginPath(); g.moveTo(x + r, yy);
        g.arcTo(x + w, yy, x + w, yy + h, r); g.arcTo(x + w, yy + h, x, yy + h, r); g.arcTo(x, yy + h, x, yy, r); g.arcTo(x, yy, x + w, yy, r); g.closePath();
        g.fillStyle = C.bg; g.fill(); g.fillStyle = st[0]; g.fill();
        g.setLineDash(st[3] ? [4 * K, 3 * K] : []); g.lineWidth = (b.cls(k) === 'vicino' ? 1.5 : 1) * K; g.strokeStyle = st[1]; g.stroke(); g.setLineDash([]);
        g.fillStyle = st[2]; g.font = '600 ' + 19 * K + 'px ' + serif; g.fillText(b.vals[k - 1], c[0], c[1] + K);
        g.fillStyle = C.muted; g.font = '400 ' + 13 * K + 'px ' + serif; g.fillText(k, n[0], n[1] + K);
      }
      y += 400 * K;
    }
    function testo(b) {
      g.font = (b.sans ? '400 ' : '600 ') + b.s + 'px ' + (b.sans ? sans : serif);
      g.fillStyle = C[b.c || 'text']; g.textAlign = 'center';
      var rows = [], cur = '';
      b.t.split(' ').forEach(function (w) {
        var t = cur ? cur + ' ' + w : w;
        if (cur && g.measureText(t).width > W - 2 * PAD) { rows.push(cur); cur = w; } else cur = t;
      });
      rows.push(cur);
      rows.forEach(function (r) { g.fillText(r, W / 2, y + b.s * 0.7); y += b.s * 1.4; });
      y += b.tight ? 0 : 18;
    }
    function titolo(b) {
      g.textAlign = 'left'; g.font = '600 42px ' + serif; g.fillStyle = C.text; g.fillText(b.left, PAD, y + 30);
      if (b.right) { g.textAlign = 'right'; g.font = (b.off ? '600' : '400') + ' 27px ' + sans; g.fillStyle = b.off ? C.text : C.muted; g.fillText(b.right, W - PAD, y + 32); }
      y += 70;
    }
    function barra(b) {
      var lw = b.wide ? 300 : 170, vw = 130, x0 = PAD + lw, x1 = W - PAD - vw, h = 16, cy = y + 26;
      g.textAlign = 'left'; g.font = (b.wide ? '600 34px ' + serif : '400 26px ' + sans); g.fillStyle = b.wide ? C.text : C.muted; g.fillText(b.bar, PAD, cy);
      g.textAlign = 'right'; g.font = '400 27px ' + sans; g.fillStyle = C.text; g.fillText(b.value, W - PAD, cy);
      g.lineCap = 'round'; g.lineWidth = h;
      g.strokeStyle = C.track; g.beginPath(); g.moveTo(x0 + h / 2, cy); g.lineTo(x1 - h / 2, cy); g.stroke();
      if (b.frac > 0) {
        g.strokeStyle = b.col ? v(b.col) : b.soft ? C.oroSoft : C.oro; if (b.col && b.soft) g.globalAlpha = 0.55; g.beginPath(); g.moveTo(x0 + h / 2, cy);
        g.lineTo(Math.max(x0 + h / 2 + 0.1, x0 + (x1 - x0) * Math.min(1, b.frac) - h / 2), cy); g.stroke(); g.globalAlpha = 1;
      }
      g.lineCap = 'butt'; g.lineWidth = 2; g.strokeStyle = C.text; g.globalAlpha = 0.8;
      (b.ticks || []).forEach(function (t) { var x = x0 + (x1 - x0) * t; g.beginPath(); g.moveTo(x, cy - 16); g.lineTo(x, cy + 16); g.stroke(); });
      g.globalAlpha = 1;
      y += b.wide ? 64 : 52;
    }
    blocks.forEach(function (b) {
      if (b.enn) enn(b); else if (b.gap) y += b.gap; else if (b.bar) barra(b); else if (b.left) titolo(b); else testo(b);
    });
    y += 30;
    g.textAlign = 'center'; g.fillStyle = C.muted; g.font = '400 26px ' + sans; g.fillText('scuolacontattati.com', W / 2, y + 20);
    var out = document.createElement('canvas'); out.width = W; out.height = Math.round(y + 80);
    var o = out.getContext('2d'); o.fillStyle = C.bg; o.fillRect(0, 0, W, out.height); o.drawImage(cv, 0, 0);
    return out;
  }

  /* Immagine del risultato da condividere con i pulsanti btns. Il file si
     prepara appena c'è il risultato e non al clic: navigator.share vuole
     partire dentro il gesto dell'utente, e su Safari un'attesa (caratteri,
     toBlob) fra il clic e la chiamata lo fa rifiutare. Se nel frattempo il
     tema è cambiato si ridisegna. T = { share_file, share_title, share_saved,
     share_copied }. Restituisce la funzione a cui passare i dati
     dell'immagine (vedi resultImage), o null per nascondere i pulsanti. */
  function tema() { return document.documentElement.getAttribute('data-theme') || 'dark'; }
  function condivisione(shareBtns, T) {
    var imgData = null, imgFile = null, imgTema = '', attesa = 0;
    /* disegnarla tiene occupato un telefono lento per un quarto di secondo:
       si aspetta che l'esito abbia finito di comporsi (vedi entra) */
    function appena() {
      var manca = FERMO - Date.now();
      if (manca > 0) attesa = setTimeout(appena, manca); else prepara();
    }
    function prepara(poi) {
      clearTimeout(attesa);
      var d = imgData, t = tema();
      var disegna = function () {
        if (d !== imgData) return;
        resultImage(d).toBlob(function (blob) {
          if (d !== imgData || !blob) return;
          imgTema = t;
          try { imgFile = new File([blob], T.share_file, { type: 'image/png' }); } catch (e) { imgFile = blob; }
          if (poi) poi();
        }, 'image/png');
      };
      if (document.fonts && document.fonts.load) {
        Promise.all([document.fonts.load("600 40px 'EB Garamond'"), document.fonts.load("500 40px 'EB Garamond'"), document.fonts.load("400 26px 'Inter'")]).then(disegna, disegna);
      } else disegna();
    }
    function scarica(b) {
      var a = document.createElement('a'), url = URL.createObjectURL(imgFile);
      a.href = url; a.download = T.share_file; document.body.appendChild(a); a.click(); document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 4000);
      /* dal computer l'immagine finisce anche negli appunti, per incollarla in
         WhatsApp Web o in un'email senza cercare il file scaricato */
      var o = b.getAttribute('data-label') || b.textContent, detto = function (t) {
        b.setAttribute('data-label', o); b.textContent = t;
        clearTimeout(b._t); b._t = setTimeout(function () { b.textContent = o; }, 4000);
      };
      detto(T.share_saved);
      try {
        if (navigator.clipboard && navigator.clipboard.write && window.ClipboardItem)
          navigator.clipboard.write([new ClipboardItem({ 'image/png': imgFile })]).then(function () { detto(T.share_copied); }, function () {});
      } catch (e) {}
    }
    function condividi(b) {
      if (!imgFile) return;
      var dati = { files: [imgFile], title: T.share_title };
      if (imgFile.name && navigator.canShare && navigator.canShare(dati)) {
        navigator.share(dati).catch(function (e) { if (!e || e.name !== 'AbortError') scarica(b); });
      } else scarica(b);
    }
    shareBtns.forEach(function (b) {
      b.addEventListener('click', function () {
        if (!imgData) return;
        if (imgFile && imgTema === tema()) condividi(b);
        else { imgFile = null; prepara(function () { condividi(b); }); }
      });
    });
    return function (d) {
      imgData = d || null; imgFile = null; clearTimeout(attesa);
      shareBtns.forEach(function (b) { b.hidden = !imgData; });
      if (imgData) attesa = setTimeout(appena);
    };
  }

  /* messaggio WhatsApp precompilato: solo un saluto. Il risultato si manda
     come immagine (novembre 2026, chiesto da Anna Carla): il testo coi numeri
     andava ogni volta richiesto di nuovo come immagine. */
  function waLinks(ui, T, text) {
    var msg = encodeURIComponent(fmt(T.wa_msg, { code: text }));
    [['wa-ac', '393929116441'], ['wa-nic', '393349991888']].forEach(function (w) {
      var a = ui.role(w[0]); if (a) a.href = 'https://wa.me/' + w[1] + '?text=' + msg;
    });
  }

  /* glifo alchemico dell'Elemento: gli stessi tracciati dei titoli di sezione */
  var GLYPH = { F: 'M10 2 L18.5 17.5 L1.5 17.5 Z', A: 'M10 2 L18.5 17.5 L1.5 17.5 Z M4.5 12 H15.5', Ac: 'M10 18 L1.5 2.5 L18.5 2.5 Z', T: 'M10 18 L1.5 2.5 L18.5 2.5 Z M4.5 8 H15.5' };
  /* colore di ogni Elemento e del temperamento che gli corrisponde: classe per
     la pagina (el-F…, vedi test.css) e variabile per l'immagine */
  var EL_VAR = { F: '--r1', A: '--r4', Ac: '--r2', T: '--r3' };
  var TEMP_EL = { S: 'A', C: 'F', M: 'T', Fl: 'Ac' };
  function glyph(k) { return '<svg class="el-glyph" viewBox="0 0 20 20" aria-hidden="true"><path d="' + GLYPH[k] + '"/></svg>'; }

  /* Sette Raggi: l'esito di ogni pannello (anima, personalita) finisce nel
     riquadro [data-raggi] con lo stesso nome; senza esito resta la riga
     scritta nell'HTML, che rimanda al test da fare */
  var ESITI = {}, COPPIA = {}, coppia = null;
  /* CAMBIATI[ruolo]: le spunte non sono più quelle del risultato mostrato.
     APRI[ruolo]: apre il pannello che aspettava quel risultato (data-dopo).
     STATI: una funzione per pannello, dice a che punto è (vedi ripresa) */
  var CAMBIATI = {}, APRI = {}, STATI = [];
  function raggiDialogo() {
    [].forEach.call(document.querySelectorAll('[data-raggi]'), function (el) {
      if (el._vuoto == null) el._vuoto = el.innerHTML;
      el.innerHTML = ESITI[el.getAttribute('data-raggi')] || el._vuoto;
    });
    /* un'immagine sola con i due raggi, quando ci sono tutti e due: i blocchi
       sono quelli delle due immagini separate, uno sotto l'altro. I testi del
       pulsante stanno nei suoi attributi data-* */
    var btns = [].slice.call(document.querySelectorAll('[data-role="share-coppia"]'));
    if (!btns.length) return;
    var b = btns[0], a = COPPIA.anima, p = COPPIA.personalita;
    if (!coppia) coppia = condivisione(btns, { share_file: b.getAttribute('data-file'), share_title: b.getAttribute('data-title'),
      share_saved: b.getAttribute('data-saved'), share_copied: b.getAttribute('data-copied') });
    var cambiato = CAMBIATI.anima ? 'anima' : CAMBIATI.personalita ? 'personalita' : '';
    coppia(a && p && !cambiato ? { title: b.getAttribute('data-title'), blocks: a.concat([{ gap: 50 }], p) } : null);
    /* al posto del pulsante nascosto, la riga che dice come farlo comparire */
    var nota = document.querySelector('[data-role="coppia-nota"]');
    if (nota) {
      nota.hidden = !!(a && p && !cambiato);
      nota.innerHTML = a && p && cambiato ? '<a href="#' + cambiato + '">' + esc(nota.getAttribute('data-cambiato-' + cambiato)) + '</a>' : esc(nota.getAttribute('data-manca'));
    }
  }

  /* ── Scena del risultato (dicembre 2026) ──
     Il risultato si apre a tutto schermo nel colore dell'esito, con una casella
     per ogni risposta. d = { cls, segno, parola, nome, note: [], titolo,
     righe: [{ k, lab, n, cls }], celle: [{ k, v }] }: segno è HTML (numero,
     glifo o figura), v va da 0 a 1 e le celle sono nell'ordine in cui la persona
     ha letto le domande. Ogni riga raccoglie le proprie, piene prima; data-da è
     il posto di partenza per l'animazione (vedi entra). */
  function caselle(celle) {
    return '<span class="sc-celle" aria-hidden="true">' + celle.map(function (c) {
      return '<i data-da="' + c.i + '"' + (c.v ? ' class="on" style="--v:' + Math.round(c.v * 100) + '%"' : '') + '></i>';
    }).join('') + '</span>';
  }
  function mie(celle, k) {
    return celle.map(function (c, i) { return { k: c.k, v: c.v, i: i }; }).filter(function (c) { return c.k === k; })
      .sort(function (a, b) { return b.v - a.v || a.i - b.i; });
  }
  function scena(d) {
    var per = d.celle.length / d.righe.length;
    return '<div class="scena ' + d.cls + (per > 20 ? ' fitta' : '') + '" style="--per:' + per + '"><div class="sc-dentro">' +
      '<div class="sc-segno"><p class="sc-titolo" aria-hidden="true"></p>' + d.segno + '</div>' +
      '<div class="sc-testo">' + (d.nome ? '<p class="sc-nome' + (d.parola ? ' ' + d.parola : '') + '">' + esc(d.nome) + '</p>' : '') + (d.note || []).filter(Boolean).join('') +
      '<h3 class="sr-only">' + esc(d.titolo) + '</h3><ul class="sc-righe">' + d.righe.map(function (r) {
        return '<li class="sc-riga ' + (r.cls || '') + '"><span class="sc-lab">' + esc(r.lab) + '</span>' + caselle(mie(d.celle, r.k)) + '<span class="sc-n">' + esc(r.n) + '</span></li>';
      }).join('') + '</ul></div></div></div>';
  }
  /* numeri in grande: uno, o più d'uno a pari merito */
  function cifre(ns, unita) {
    return '<p class="sc-num" style="--quanti:' + ns.length + '">' + ns.map(function (n) { return '<span>' + esc(n) + '</span>'; }).join(' <small class="sc-e">e</small> ') +
      (unita ? '<span class="sc-grado"><b>°</b> <small>' + esc(unita) + '</small></span>' : '') + '</p>';
  }

  var TOCCO = null, FERMO = 0;   /* FERMO: quando finisce l'animazione dell'esito */
  document.addEventListener('pointerdown', function (ev) { TOCCO = { x: ev.clientX, y: ev.clientY, t: Date.now() }; }, true);
  /* L'ingresso, solo in risposta a «Calcola»: il colore parte dal punto toccato
     e copre lo schermo, sotto la pagina si sposta sul risultato, poi le caselle
     passano dall'ordine di lettura alla propria fila. Il risultato è già
     completo nella pagina: se l'animazione manca o si interrompe non si perde
     niente. Con «riduci movimento» resta solo una dissolvenza. */
  function entra(el) {
    var salta = function () {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - document.querySelector('nav.topnav').offsetHeight, behavior: 'instant' });
    };
    if (!el.animate) { salta(); return; }
    var calmo = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    FERMO = Date.now() + (calmo ? 500 : 3400);
    var a = document.activeElement.getBoundingClientRect(), o = TOCCO && Date.now() - TOCCO.t < 1000 ? TOCCO : { x: a.left + a.width / 2, y: a.top + a.height / 2 };
    var onda = document.createElement('div');
    onda.className = 'sc-onda'; onda.style.background = getComputedStyle(el).backgroundColor;
    document.body.appendChild(onda);
    var raggio = Math.hypot(Math.max(o.x, innerWidth - o.x), Math.max(o.y, innerHeight - o.y)), dove = 'px at ' + o.x + 'px ' + o.y + 'px)';
    var copre = calmo ? onda.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 180, fill: 'forwards' })
      : onda.animate([{ clipPath: 'circle(0' + dove }, { clipPath: 'circle(' + raggio + dove }], { duration: 620, easing: 'cubic-bezier(0.5, 0, 0.15, 1)', fill: 'forwards' });
    copre.onfinish = function () {
      salta();
      /* il salto si disegna sotto il colore, che resta altri due fotogrammi */
      requestAnimationFrame(function () { requestAnimationFrame(function () {
        if (calmo) onda.animate([{ opacity: 1 }, { opacity: 0 }], 180).onfinish = function () { onda.remove(); };
        else { componi(el); onda.remove(); }
      }); });
    };
  }
  function componi(el) {
    var arriva = 'cubic-bezier(0.16, 1, 0.3, 1)', scambia = 'cubic-bezier(0.65, 0, 0.1, 1)';
    var tutti = function (q, f) { [].forEach.call(el.querySelectorAll(q), f); };
    var compare = function (q, ritardo, y) {
      tutti(q, function (e) { e.animate([{ opacity: 0, transform: 'translateY(' + y + 'px)' }, { transform: 'none' }], { duration: 600, delay: ritardo, easing: arriva, fill: 'backwards' }); });
    };
    compare('.sc-titolo', 80, 0);
    tutti('.sc-num, .sc-glifi', function (e) {
      e.animate([{ clipPath: 'inset(-20% -5% 100% -5%)', transform: 'translateY(34%)' }, { clipPath: 'inset(-20% -5% -30% -5%)', transform: 'none' }], { duration: 850, easing: arriva, fill: 'backwards' });
    });
    /* figura della Mappa: prima il cerchio e le linee, poi i nove totali */
    tutti('.enn-circle, .enn-lines line', function (e, i) {
      e.setAttribute('pathLength', 1);
      e.animate([{ strokeDasharray: '1 1', strokeDashoffset: 1 }, { strokeDasharray: '1 1', strokeDashoffset: 0 }], { duration: 700, delay: i * 45, easing: arriva, fill: 'backwards' });
    });
    compare('.enn-box, .enn-n', 700, 0);
    compare('.sc-nome, .sc-nota', 220, 14);
    /* Quattro Elementi: le fasce partono uguali e prendono lo spazio del punteggio */
    tutti('.sc-el', function (e) { e.animate([{ flexGrow: 20 }, { flexGrow: getComputedStyle(e).flexGrow }], { duration: 1100, delay: 450, easing: scambia, fill: 'backwards' }); });
    compare('.sc-el > *', 100, 14);
    var c = [].slice.call(el.querySelectorAll('.sc-righe .sc-celle i')), p = c.map(function (i) { var r = i.getBoundingClientRect(); return { x: r.left, y: r.top }; });
    c.forEach(function (i, n) {
      var q = p[+i.getAttribute('data-da')], t = 'translate(' + (q.x - p[n].x) + 'px,' + (q.y - p[n].y) + 'px)';
      i.animate([{ opacity: 0 }, {}], { duration: 260, fill: 'backwards' });
      i.animate([{ transform: t }, { transform: 'none' }], { duration: 950, delay: 700 + (n % 15) * 22, easing: scambia, fill: 'backwards' });
    });
    tutti('.sc-riga .sc-celle', function (e) { e.animate([{ opacity: 1 }, {}], { duration: 500, delay: 1750, fill: 'backwards' }); });
    compare('.sc-lab, .sc-n', 1600, 0);
  }

  var SCORERS = {
    elementi: function (s, T, ui) {
      var Lb = T.labels, N = Lb.names, els = ['F', 'A', 'Ac', 'T'];
      function level(v, steps, labels) {
        var out = Lb.none;
        steps.forEach(function (th, i) { if (v >= th) out = labels[i]; });
        return out;
      }
      function qualityStatus(v) {
        if (v >= 24) return Lb.el.dominante;
        if (v >= 18) return Lb.el.presente;
        return Lb.el.mancante;
      }
      function excessStatus(v) {
        if (v >= 30) return Lb.el.squilibrio;
        if (v >= 24) return Lb.el.eccesso;
        if (v >= 18) return Lb.el.tendenza;
        return '';
      }
      /* q = qualità (sezioni 1–4), e = eccesso (sezione 5) */
      function elementState(q, e) {
        if (e >= 30) return Lb.stato.squilibrio;
        if (e >= 24) return q < 18 ? Lb.stato.ombra : Lb.stato.eccesso;
        if (q < 18) return Lb.stato.difetto;
        if (e >= 18) return Lb.stato.osserva;
        return Lb.stato.equilibrio;
      }
      function unbalanced(q, e) { return q < 18 || e >= 24; }
      function row(name, val, max, label) {
        return '<tr><th scope="row">' + esc(name) + '</th><td class="num">' + val + ' / ' + max + '</td><td>' + esc(label) + '</td></tr>';
      }

      var triMin = Math.min(s.P, s.S, s.V);
      /* tre gruppi, come nell'esempio del test: elementi (qualità / eccesso),
         centri, attenzione e volontà */
      var groups = [els.map(function (k) { return k + ' ' + s[k] + '/' + s['e' + k]; }).join(' – '),
                    'P ' + s.P + ' – S ' + s.S + ' – V ' + s.V,
                    'A ' + s.ATT + ' · W ' + s.VOL];

      var top = Math.max.apply(null, els.map(function (k) { return s[k]; }));
      var dom = els.filter(function (k) { return s[k] >= 24 && s[k] === top; }).map(function (k) { return N[k]; });
      var mis = els.filter(function (k) { return s[k] < 18; }).map(function (k) { return N[k]; });
      var exc = els.filter(function (k) { return s['e' + k] >= 24; });

      /* una scheda per Elemento: barra delle qualità con le tacche a 18 e 24,
         barra dell'eccesso con le tacche a 18, 24 e 30, su 35 */
      function bar(cls, v, ticks) {
        return '<span class="el-track ' + cls + '" aria-hidden="true"><i style="width:' + (v * 100 / 35).toFixed(1) + '%"></i>' +
          ticks.map(function (t) { return '<b style="left:' + (t * 100 / 35).toFixed(1) + '%"></b>'; }).join('') + '</span>';
      }
      var h = '<h3 class="sr-only">' + esc(Lb.elements) + '</h3><div class="el-cards">';
      els.forEach(function (k) {
        h += '<div class="el-card el-' + k + (unbalanced(s[k], s['e' + k]) ? ' off' : '') + '"><div class="el-head">' +
          '<span class="el-name">' + glyph(k) + esc(N[k]) + '</span>' +
          '<span class="el-status">' + esc(qualityStatus(s[k])) + ' · ' + esc(excessStatus(s['e' + k]) || Lb.el.nessuno) + '</span></div>' +
          '<div class="el-bars"><span>' + esc(Lb.quality) + '</span>' + bar('quality', s[k], [18, 24]) + '<span class="num">' + s[k] + ' / 35</span>' +
          '<span>' + esc(Lb.excess) + '</span>' + bar('excess', s['e' + k], [18, 24, 30]) + '<span class="num">' + s['e' + k] + ' / 35</span></div>' +
          '<p class="el-state"><strong>' + esc(Lb.statoLabel) + ':</strong> ' + esc(elementState(s[k], s['e' + k])) + '</p></div>';
      });
      h += '</div>' + (Lb.soglie ? '<p class="test-scale-note">' + esc(Lb.soglie) + '</p>' : '');
      h += '<p><strong>' + esc(Lb.dominant) + ':</strong> ' + esc(dom.length ? dom.join(', ') : Lb.noneDominant) + '<br>' +
           '<strong>' + esc(Lb.missingEl) + ':</strong> ' + esc(mis.length ? mis.join(', ') : Lb.noneMissing) + '<br>' +
           '<strong>' + esc(Lb.excessEl) + ':</strong> ' + esc(exc.length ? exc.map(function (k) { return N[k]; }).join(', ') : Lb.noneExcess) + '</p>';
      /* per ogni Elemento in eccesso, la descrizione della Scuola */
      exc.forEach(function (k) {
        var d = T.excess_desc[k];
        h += '<div class="excess-desc"><h3>' + esc(N[k]) + ' — ' + esc(excessStatus(s['e' + k])) + '</h3><p>' + esc(d[0]) + '</p><ul>' +
          d[1].map(function (b) { return '<li><strong>' + esc(b[0]) + ':</strong> ' + esc(b[1]) + '</li>'; }).join('') + '</ul></div>';
      });
      h += '<div class="tabella"><table class="result-table"><tbody>';
      ['P', 'S', 'V'].forEach(function (k) { h += row(N[k], s[k], 30, ''); });
      var triLevel = level(triMin, [20, 24, 27, 30], Lb.tri);
      h += row(Lb.centers, triMin, 30, triLevel);
      h += row(N.ATT, s.ATT, 35, level(s.ATT, [24, 27, 30], Lb.att));
      h += row(N.VOL, s.VOL, 35, level(s.VOL, [24, 27, 30], Lb.vol));
      h += '</tbody></table></div>';

      /* invito alla consulenza: segnala gli Elementi mancanti (qualità <18) o
         in eccesso (eccesso ≥24, squilibrio compreso) e precompila il messaggio WhatsApp */
      var off = els.filter(function (k) { return unbalanced(s[k], s['e' + k]); })
                   .map(function (k) { return N[k] + ' ' + elementState(s[k], s['e' + k]); });
      /* centri sotto 20: si apre la possibilità di leggere gli appunti della
         Scuola sulla Triarticolazione (nell'HTML, chiusi), con il punteggio
         accanto ai centri da riequilibrare; i centri entrano anche nell'invito */
      var low = ['P', 'S', 'V'].filter(function (k) { return s[k] < 20; });
      var guide = ui.role('tri-guide');
      if (guide) {
        guide.hidden = !low.length;
        var nomi = low.map(function (k) { return N[k]; });
        var lista = nomi.length > 1 ? nomi.slice(0, -1).join(', ') + T.tri_and + nomi[nomi.length - 1] : nomi[0];
        ui.role('tri-lead').textContent = low.length ? fmt(T.tri_lead, { list: lista, verb: low.length > 1 ? T.tri_many : T.tri_one }) : '';
        guide.querySelectorAll('.tri-center').forEach(function (c) {
          var k = c.getAttribute('data-center'), you = c.querySelector('.tri-you');
          c.classList.toggle('low', s[k] < 20);
          you.hidden = s[k] >= 20;
          you.textContent = fmt(T.tri_you, { v: s[k] });
        });
        low.forEach(function (k) { off.push(N[k] + ' ' + T.tri_low); });
      }
      var flag = ui.role('flag');
      flag.hidden = !off.length;
      if (off.length) flag.textContent = fmt(T.consult_flag, { list: off.join(', ') });

      /* il risultato per esteso, a blocchi con un titolo e una voce per riga:
         prima gli Elementi (dominante, mancante, in eccesso e lo stato di
         ciascuno), poi centri, attenzione e volontà; i punteggi tutti in fondo.
         Lo stato si ferma ai due punti («in eccesso», senza la spiegazione). */
      var breve = function (k) { return elementState(s[k], s['e' + k]).split(':')[0]; };
      var domT = dom.length ? dom.join(', ') : Lb.noneDominant, misT = mis.length ? mis.join(', ') : Lb.noneMissing,
          excT = exc.length ? exc.map(function (k) { return N[k]; }).join(', ') : Lb.noneExcess;
      var attL = level(s.ATT, [24, 27, 30], Lb.att), volL = level(s.VOL, [24, 27, 30], Lb.vol);
      var cap = function (t) { return t.charAt(0).toUpperCase() + t.slice(1); };
      var text = [
        Lb.elements.toUpperCase(),
        Lb.dominant + ': ' + domT, Lb.missingEl + ': ' + misT, Lb.excessEl + ': ' + excT,
        ''
      ].concat(els.map(function (k) { return N[k] + ': ' + breve(k); }), [
        '', N.TRI.toUpperCase(), cap(triLevel)
      ], low.length ? [cap(T.tri_low) + ': ' + low.map(function (k) { return N[k]; }).join(', ')] : [], [
        '', N.ATT.toUpperCase(), cap(attL),
        '', N.VOL.toUpperCase(), cap(volL),
        '', Lb.scores.toUpperCase()
      ], els.map(function (k) { return N[k] + ': ' + Lb.quality + ' ' + s[k] + '/35, ' + Lb.excess + ' ' + s['e' + k] + '/35'; }),
        ['P', 'S', 'V'].map(function (k) { return N[k] + ': ' + s[k] + '/30'; }),
        [N.ATT + ': ' + s.ATT + '/35', N.VOL + ': ' + s.VOL + '/35']).join('\n');
      /* immagine: i tre riepiloghi in grande, poi le stesse schede della pagina */
      var bl = [];
      [[Lb.dominant, domT], [Lb.missingEl, misT], [Lb.excessEl, excT]].forEach(function (p) {
        bl.push({ t: p[0], c: 'muted', s: 26, sans: true, tight: true }, { t: cap(p[1]), c: 'text', s: 42 });
      });
      bl.push({ gap: 14 });
      els.forEach(function (k) {
        bl.push({ left: N[k], right: breve(k), off: unbalanced(s[k], s['e' + k]) },
          { bar: Lb.quality, frac: s[k] / 35, ticks: [18 / 35, 24 / 35], value: s[k] + ' / 35', col: EL_VAR[k] },
          { bar: Lb.excess, frac: s['e' + k] / 35, ticks: [18 / 35, 24 / 35, 30 / 35], value: s['e' + k] + ' / 35', soft: true, col: EL_VAR[k] }, { gap: 22 });
      });
      bl.push({ left: N.TRI, right: triLevel, off: triMin < 20 });
      ['P', 'S', 'V'].forEach(function (k) { bl.push({ bar: N[k], frac: s[k] / 30, ticks: [20 / 30], value: s[k] + ' / 30' }); });
      bl.push({ gap: 22 }, { left: N.ATT, right: attL }, { bar: ' ', frac: s.ATT / 35, ticks: [24 / 35, 27 / 35, 30 / 35], value: s.ATT + ' / 35' },
        { gap: 22 }, { left: N.VOL, right: volL }, { bar: ' ', frac: s.VOL / 35, ticks: [24 / 35, 27 / 35, 30 / 35], value: s.VOL + ' / 35' });
      var img = { title: T.share_title, blocks: bl };
      waLinks(ui, T, text);

      /* legenda sotto il codice: le sigle con i nomi, nello stesso ordine */
      var legend = els.map(function (k) { return k + ' ' + N[k]; }).join(' · ') + ' (' + Lb.quality + ' / ' + Lb.excess + ') · ' +
                   'P ' + N.P + ' · S ' + N.S + ' · V ' + N.V + ' · A ' + N.ATT + ' · W ' + N.VOL;
      /* quattro fasce, tanto più ampie quanto più è alta la qualità; in ognuna
         le sette risposte della qualità e le sette dell'eccesso */
      var sc = '<div class="scena sc-quattro notte" style="--per:7"><p class="sc-titolo" aria-hidden="true"></p><div class="sc-fasce">' + els.map(function (k) {
        var riga = function (nome, ch) {
          return '<li><span>' + esc(nome) + '</span>' + caselle(mie(ui.celle, ch)) + '<span class="sc-n">' + s[ch] + ' / 35</span></li>';
        };
        return '<div class="sc-el el-' + k + '" style="flex-grow:' + s[k] + '">' + glyph(k) + '<h3 class="sc-el-nome">' + esc(N[k]) + '</h3><p class="sc-el-stato">' + esc(breve(k)) + '</p>' +
          '<ul>' + riga(Lb.quality, k) + riga(Lb.excess, 'e' + k) + '</ul></div>';
      }).join('') + '</div></div>';
      return { scena: sc, groups: groups, text: text, html: h, legend: legend, img: img };
    },

    temperamento: function (s, T, ui) {
      var Lb = T.labels, keys = ['S', 'C', 'M', 'Fl'];
      var tot = keys.reduce(function (a, k) { return a + s[k]; }, 0);
      /* percentuali intere che sommano a 100 (metodo dei resti più grandi);
         punteggi uguali hanno sempre la stessa percentuale, anche a costo di un 99 */
      var raw = keys.map(function (k) { return s[k] * 100 / tot; });
      var pct = raw.map(Math.floor), rest = 100 - pct.reduce(function (a, b) { return a + b; }, 0);
      var byRest = keys.map(function (k, i) { return i; }).sort(function (a, b) { return (raw[b] - pct[b]) - (raw[a] - pct[a]); });
      while (rest > 0 && byRest.length) {
        var r0 = raw[byRest[0]] - pct[byRest[0]];
        var same = byRest.filter(function (i) { return raw[i] - pct[i] === r0; });
        if (same.length > rest) break;
        same.forEach(function (i) { pct[i]++; });
        rest -= same.length; byRest = byRest.slice(same.length);
      }
      var P = {}; keys.forEach(function (k, i) { P[k] = pct[i]; });
      var order = keys.slice().sort(function (a, b) { return s[b] - s[a]; });
      var top = s[order[0]];
      var pred = order.filter(function (k) { return s[k] === top; }).map(function (k) { return Lb.names[k]; });

      /* per esteso: il predominante e la gerarchia, un temperamento per riga */
      var text = Lb.predominant + ': ' + pred.join(', ') + '\n' + Lb.hierarchy + ':\n' +
        order.map(function (k, i) { return (i + 1) + '. ' + Lb.names[k] + ' (' + Lb.el[k] + ') ' + P[k] + '% · ' + s[k] + '/75'; }).join('\n');
      waLinks(ui, T, text);
      /* il segno è il glifo dell'Elemento del temperamento predominante, nel suo
         colore; a pari punteggio i glifi stanno insieme su fondo notte */
      var primi = order.filter(function (k) { return s[k] === top; }), uno = primi.length === 1;
      var sc = scena({
        cls: uno ? 'el-' + TEMP_EL[primi[0]] : 'notte',
        segno: '<p class="sc-glifi" style="--quanti:' + primi.length + '" aria-hidden="true">' + primi.map(function (k) { return '<span class="el-' + TEMP_EL[k] + '">' + glyph(TEMP_EL[k]) + '</span>'; }).join('') + '</p>',
        nome: pred.join(', '), parola: uno ? 'sc-parola' : '',
        note: ['<p class="sc-nota">' + primi.map(function (k) { return (uno ? '' : esc(Lb.names[k]) + ': ') + esc(Lb.el[k]); })
          .concat(P[primi[0]] + '% · ' + top + ' / 75').join('<br>') + '</p>'],
        titolo: Lb.hierarchy, celle: ui.celle,
        righe: keys.map(function (k) { return { k: k, lab: Lb.names[k], n: P[k] + '%', cls: 'sc-larga el-' + TEMP_EL[k] + (s[k] === top ? ' top' : '') }; })
      });
      var h = '';
      h += '<p class="test-scale-note">' + esc(Lb.total) + ': ' + tot + '</p>';

      /* profili: per intero il predominante (o i predominanti a pari punteggio),
         gli altri chiusi, nell'ordine della gerarchia */
      var PR = T.profiles;
      var profile = function (k) {
        var p = PR.p[k];
        return '<p class="temp-profile-sub">' + esc(p.sub) + '</p><p>' + esc(p.body) + '</p>' +
          '<div class="temp-work"><p class="temp-work-label">' + esc(PR.work) + '</p><p>' + esc(p.work) + '</p></div>';
      };
      var tops = order.filter(function (k) { return s[k] === top; });
      h += '<section class="temp-profiles"><h3>' + esc(PR.intro_title) + '</h3><p>' + esc(PR.intro) + '</p>';
      h += '<h4 class="temp-group">' + esc(PR.profiles_title) + '</h4>';
      tops.forEach(function (k) { h += '<article class="temp-profile tinta el-' + TEMP_EL[k] + '"><h5 class="temp-profile-title">' + esc(PR.p[k].title) + '</h5>' + profile(k) + '</article>'; });
      var rest = order.filter(function (k) { return s[k] !== top; });
      if (rest.length) {
        h += '<h4 class="temp-group">' + esc(PR.others_title) + '</h4>';
        rest.forEach(function (k) {
          h += '<details class="temp-profile temp-more"><summary><span class="temp-more-nome">' + esc(PR.p[k].title) + '</span> <span class="temp-more-pct">' + P[k] + '% · ' + s[k] + ' / 75</span></summary>' + profile(k) + '</details>';
        });
      }
      h += '</section>';
      var img = { title: T.share_title, blocks: [
        { t: Lb.predominant, c: 'muted', s: 28, sans: true, tight: true },
        { t: pred.join(', '), c: 'text', s: 76, tight: true },
        { t: order.filter(function (k) { return s[k] === top; }).map(function (k) { return Lb.el[k]; }).join(', '), c: 'muted', s: 28, sans: true },
        { gap: 30 }
      ].concat(order.map(function (k, i) { return { bar: (i + 1) + '. ' + Lb.names[k], wide: true, frac: s[k] / 75, value: P[k] + '%', col: EL_VAR[TEMP_EL[k]] }; })) };
      return { scena: sc, text: text, html: h, img: img };
    },

    enneagramma: function (s, T, ui) {
      var Lb = T.labels, keys = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      var vals = keys.map(function (k) { return s['t' + k] || 0; });
      var min = Math.min.apply(null, vals), max = Math.max.apply(null, vals);
      var media = (min + max) / 2, disp = max - min;
      var tot = vals.reduce(function (a, b) { return a + b; }, 0);
      var num = function (v) { return String(v).replace('.', ','); };
      var carica = function (v) { return v > media; };
      var cls = function (v) { return carica(v) ? 'su' : 'giu'; };

      var nScariche = vals.filter(function (v) { return !carica(v); }).length;
      var stato = function (i) { return (carica(vals[i]) ? Lb.carica : Lb.scarica) + (vals[i] === 0 ? ' · ' + Lb.zero : ''); };
      var riepilogo = Lb.min + ' ' + min + ' · ' + Lb.max + ' ' + max + ' · ' + Lb.media + ' ' + num(media) + ' · ' + Lb.scariche + ' ' + nScariche + ' / 9';
      var equilibrio = fmt(disp <= 2 ? Lb.equilibrata : Lb.squilibrata, { d: disp });
      /* per esteso: una riga per energia con lo stato scritto, perché nel testo i colori non ci sono */
      var text = riepilogo + '\n' + equilibrio + '\n\n' +
        keys.map(function (k, i) { return fmt(Lb.tipo, { k: k }) + ': ' + vals[i] + '/30, ' + stato(i); }).join('\n');
      var svg = ennSvg(vals, function (k) { return cls(vals[k - 1]); }, Lb.svg);

      var h = '<div class="enn-media"><span>' + esc(Lb.min) + ' <b>' + min + '</b></span><span>' + esc(Lb.max) + ' <b>' + max + '</b></span>' +
        '<span>' + esc(Lb.media) + ' <b>' + num(media) + '</b></span><span>' + esc(Lb.si) + ' <b>' + tot + '</b></span>' +
        '<span>' + esc(Lb.scariche) + ' <b>' + nScariche + ' / 9</b></span></div>' +
        '<p class="enn-legenda">' + esc(Lb.legenda) + '</p>' +
        '<p class="enn-equilibrio ' + (disp <= 2 ? 'su' : 'giu') + '">' + esc(equilibrio) + '</p>';
      h += '<div class="tabella"><table class="result-table enn-table"><caption class="sr-only">' + esc(Lb.tabella) + '</caption><tbody>';
      keys.forEach(function (k, i) {
        h += '<tr><th scope="row">' + esc(fmt(Lb.tipo, { k: k })) + '</th><td class="num">' + vals[i] + ' / 30</td><td><span class="stato ' + cls(vals[i]) + '">' + esc(stato(i)) + '</span></td></tr>';
      });
      h += '</tbody></table></div>';

      waLinks(ui, T, text);
      var img = { title: T.share_title, vals: vals, cls: function (k) { return cls(vals[k - 1]); }, lines: [
        { t: riepilogo, c: 'muted', s: 30, sans: true },
        { t: equilibrio, c: disp <= 2 ? 'ok' : 'ko', s: 38 },
        { t: Lb.legenda, c: 'muted', s: 28, sans: true }] };
      var sc = scena({ cls: 'notte sc-mappa', segno: svg, titolo: Lb.tabella, celle: ui.celle,
        righe: keys.map(function (k, i) { return { k: 't' + k, lab: String(k), n: vals[i], cls: cls(vals[i]) }; }) });
      return { scena: sc, text: text, html: h, img: img };
    },

    /* Frasi tipiche: conta le frasi spuntate per enneatipo; il più alto è il
       primario (a pari punteggio, tutti), e chi gli sta a 1–3 punti è un'ala
       (tipo adiacente sul cerchio) o un secondo tipo forte. */
    enneatipo: function (s, T, ui) {
      var Lb = T.labels, keys = [1, 2, 3, 4, 5, 6, 7, 8, 9];
      var vals = keys.map(function (k) { return s['t' + k] || 0; });
      var max = Math.max.apply(null, vals);
      /* nessuna frase: niente figura né classifica vuote, solo l'avviso */
      if (!max) return { vuoto: T.labels.nessuna };
      var tot = vals.reduce(function (a, b) { return a + b; }, 0);
      var nomi = Lb.nomi || {}, titoli = Lb.titoli || {}, focus = Lb.focus || {};
      var nome = function (k) { return fmt(Lb.tipo, { k: k, nome: nomi[k] || '' }); };
      /* scheda di un enneatipo: titolo completo del PDF e frase di focus */
      var scheda = function (k) { return titoli[k] ? '<p class="enn-focus"><strong>' + esc(titoli[k]) + '</strong><br>' + esc(focus[k] || '') + '</p>' : ''; };
      var order = keys.slice().sort(function (a, b) { return vals[b - 1] - vals[a - 1] || a - b; });
      var top = order.filter(function (k) { return vals[k - 1] === max; });
      var lista = function (ks) { return ks.map(nome).join(' e '); };
      var adiacente = function (a, b) { var d = Math.abs(a - b); return d === 1 || d === 8; };
      var vicini = top.length === 1 ? order.filter(function (k) { var d = max - vals[k - 1]; return d >= 1 && d <= 3; }) : [];
      var ali = vicini.filter(function (k) { return adiacente(k, top[0]); }), secondi = vicini.filter(function (k) { return !adiacente(k, top[0]); });
      var pct = function (v) { return Math.round(v * 100 / 30); };

      var sc = scena({ cls: 'oro', segno: cifre(top), nome: top.map(function (k) { return nomi[k] || ''; }).join(', '), parola: top.length > 1 ? 'sc-molti' : '',
        note: ['<p class="sc-nota">' + max + ' / 30 · ' + pct(max) + '%</p>'], titolo: Lb.tabella, celle: ui.celle,
        righe: keys.map(function (k) { return { k: 't' + k, lab: String(k), n: vals[k - 1], cls: top.indexOf(k) >= 0 ? 'top' : '' }; }) });
      var h = '';
      /* figura: il primario in oro pieno, ala e secondo tipo forte con il bordo in oro */
      if (Lb.svg) h += ennSvg(vals, function (k) { return top.indexOf(k) >= 0 ? 'top' : vicini.indexOf(k) >= 0 ? 'vicino' : ''; }, fmt(Lb.svg, { tipi: lista(top) }));
      h += '<h3>' + esc(fmt(top.length > 1 ? Lb.primario_pari : Lb.primario, { tipi: lista(top) })) + '</h3>' +
        '<p>' + esc(fmt(top.length > 1 ? (max === 1 ? Lb.frasi_pari_una : Lb.frasi_pari) : max === 1 ? Lb.frasi_una : Lb.frasi, { n: max, tipo: nome(top[0]) })) + '</p>';
      var diff = function (ks) { var ds = ks.map(function (k) { return max - vals[k - 1]; }); return ds.length > 1 && ds[0] !== ds[ds.length - 1] ? ds[0] + '–' + ds[ds.length - 1] : ds[0]; };
      var fraseAla = ali.length ? fmt(diff(ali) === 1 ? Lb.ala_una : Lb.ala, { tipi: lista(ali), d: diff(ali) }) : '';
      var fraseSecondo = secondi.length ? fmt(diff(secondi) === 1 ? Lb.secondo_una : Lb.secondo, { tipi: lista(secondi), d: diff(secondi) }) : '';
      top.forEach(function (k) { h += scheda(k); });
      if (ali.length) h += '<p>' + esc(fraseAla) + '</p>' + ali.map(scheda).join('');
      if (secondi.length) h += '<p>' + esc(fraseSecondo) + '</p>' + secondi.map(scheda).join('');
      h += '<p class="test-scale-note">' + esc(Lb.totale) + ': ' + tot + '</p>';
      /* gli enneatipi non citati sopra, chiusi, nell'ordine della classifica */
      var citati = top.concat(vicini), altri = order.filter(function (k) { return citati.indexOf(k) < 0; });
      if (Lb.altri && altri.length && titoli[altri[0]]) {
        h += '<section class="temp-profiles"><h4 class="temp-group">' + esc(Lb.altri) + '</h4>';
        altri.forEach(function (k) {
          h += '<details class="temp-profile temp-more"><summary><span class="temp-more-nome">' + esc(titoli[k]) + '</span> <span class="temp-more-pct">' + vals[k - 1] + ' / 30 · ' + pct(vals[k - 1]) + '%</span></summary><p>' + esc(focus[k] || '') + '</p></details>';
        });
        h += '</section>';
      }

      /* per esteso: primario, ala e secondo tipo con le frasi della pagina, poi le frasi segnate per tipo */
      var righe = [fmt(top.length > 1 ? Lb.primario_pari : Lb.primario, { tipi: lista(top) }) + ': ' + max + '/30'];
      if (fraseAla) righe.push(fraseAla);
      if (fraseSecondo) righe.push(fraseSecondo);
      var img = { title: T.share_title, vals: vals, cls: function (k) { return top.indexOf(k) >= 0 ? 'top' : vicini.indexOf(k) >= 0 ? 'vicino' : ''; },
        lines: righe.map(function (t, i) { return i ? { t: t, c: 'text', s: 30, sans: true } : { t: t, c: 'text', s: 40 }; })
          .concat([{ t: Lb.legendaImg, c: 'muted', s: 28, sans: true }]) };
      var text = righe.join('\n') + '\n\n' + Lb.tabella + ':\n' +
        order.map(function (k) { return nome(k) + ': ' + vals[k - 1] + '/30'; }).join('\n');
      waLinks(ui, T, text);
      return { scena: sc, text: text, html: h, img: img };
    },

    /* Sette Raggi: conta le affermazioni spuntate per raggio (15 ciascuno).
       T.raggi[k] = { nome, chiave, dialogo, blocchi }, e i blocchi sono
       { p: [paragrafi] }, { li: [voci] }, { motto } con un titolo h facoltativo,
       oppure { tre: [[titolo, voci], …] } per Percezione, Motivazione e Servizio. */
    raggi: function (s, T, ui, scelta) {
      var Lb = T.labels, R = T.raggi, keys = [1, 2, 3, 4, 5, 6, 7];
      var vals = keys.map(function (k) { return s['r' + k] || 0; });
      var tot = vals.reduce(function (a, b) { return a + b; }, 0);
      var max = Math.max.apply(null, vals);
      var nome = function (k) { return fmt(Lb.raggio, { k: k }); };
      var titolo = function (k) { return fmt(Lb.titolo, { k: k, nome: R[k].nome }); };
      var order = keys.slice().sort(function (a, b) { return vals[b - 1] - vals[a - 1] || a - b; });
      var top = order.filter(function (k) { return vals[k - 1] === max; });
      var lista = function (ks) { return ks.map(nome).join(' e '); };
      /* nessuna spunta: niente barre vuote né profili, solo la frase */
      if (!max) { SCORERS.raggi.azzera(T); return { vuoto: Lb.nessuna }; }
      /* pari merito: lo scioglie la domanda di spareggio (T.spareggio, vedi
         chiedi in setupTest). scelta = "raggio|raggi alla pari": vale finché
         i raggi alla pari sono gli stessi; senza una scelta valida non c'è
         esito, e setupTest fa la domanda fra quei raggi */
      var pari = top, sp = String(scelta || '').split('|');
      if (top.length > 1 && T.spareggio) {
        if (sp[1] === top.join(',') && top.indexOf(+sp[0]) >= 0) top = [+sp[0]];
        else { ESITI[T.ruolo] = ''; COPPIA[T.ruolo] = null; raggiDialogo(); return { spareggio: top }; }
      }
      /* «4° e 5° Raggio», «3°, 4° e 5° Raggio» */
      var gradi = pari.map(function (k) { return nome(k).split(' ')[0]; });
      var notaPari = pari.length > top.length ? fmt(T.spareggio.nota, { tipi: gradi.slice(0, -1).join(', ') + ' e ' + nome(pari[pari.length - 1]) }) : '';
      var elenco = function (v) { return '<ul>' + v.map(function (x) { return '<li>' + esc(x) + '</li>'; }).join('') + '</ul>'; };
      var profilo = function (k) {
        return (R[k].chiave ? '<p class="temp-profile-sub">' + esc(R[k].chiave) + '</p>' : '') + R[k].blocchi.map(function (b) {
          if (b.tre) return '<div class="raggi-tre">' + b.tre.map(function (c) { return '<div><h5 class="raggi-h">' + esc(c[0]) + '</h5>' + elenco(c[1]) + '</div>'; }).join('') + '</div>';
          return (b.h ? '<h5 class="raggi-h">' + esc(b.h) + '</h5>' : '') +
            (b.p ? b.p.map(function (x) { return '<p>' + esc(x) + '</p>'; }).join('') : '') +
            (b.li ? elenco(b.li) : '') + (b.motto ? '<p class="raggi-motto">' + esc(b.motto) + '</p>' : '');
        }).join('');
      };

      /* il raggio è sempre uno: a pari punteggio lo ha deciso la domanda di
         spareggio. La scena è nel suo colore (classe r1…r7, vedi test.css) */
      var k1 = top[0], parti = nome(k1).split(' '), motto = R[k1].blocchi.filter(function (b) { return b.motto; })[0];
      var sc = scena({ cls: 'r' + k1, segno: cifre([parti[0].replace('°', '')], parti.slice(1).join(' ')), nome: R[k1].nome,
        note: [R[k1].chiave ? '<p class="sc-nota">' + esc(R[k1].chiave) + '</p>' : '', motto ? '<p class="sc-nota sc-motto">' + esc(motto.motto) + '</p>' : ''],
        titolo: Lb.tabella, celle: ui.celle,
        righe: keys.map(function (k) { return { k: 'r' + k, lab: nome(k).split(' ')[0], n: vals[k - 1], cls: k === k1 ? 'top' : '' }; }) });
      var h = '<h3>' + esc(fmt(top.length > 1 ? Lb.primario_pari : Lb.primario, { tipi: lista(top) })) + '</h3>' +
        '<p>' + esc(fmt(top.length > 1 ? Lb.frasi_pari : max === 1 ? Lb.frasi_una : Lb.frasi, { n: max })) + '</p>' + (notaPari ? '<p>' + esc(notaPari) + '</p>' : '');
      h += '<p class="test-scale-note">' + esc(Lb.totale) + ': ' + tot + '</p>';
      top.forEach(function (k) { h += '<article class="temp-profile tinta r' + k + '"><h4 class="temp-profile-title">' + esc(titolo(k)) + '</h4>' + profilo(k) + '</article>'; });
      var altri = order.filter(function (k) { return top.indexOf(k) < 0; });
      if (altri.length) {
        h += '<section class="temp-profiles"><h4 class="temp-group">' + esc(Lb.altri) + '</h4>';
        altri.forEach(function (k) {
          h += '<details class="temp-profile temp-more"><summary><span class="temp-more-nome">' + esc(titolo(k)) + '</span> <span class="temp-more-pct">' + vals[k - 1] + ' / 15</span></summary>' + profilo(k) + '</details>';
        });
        h += '</section>';
      }

      ESITI[T.ruolo] = top.map(function (k) {
        var p = nome(k).split(' ');
        return '<div class="raggi-esito r' + k + '"><p class="raggi-esito-num">' + esc(p[0]) + ' <small>' + esc(p.slice(1).join(' ')) + '</small></p>' +
          '<p><strong>' + esc(R[k].nome) + '</strong></p><p>' + esc(R[k].dialogo) + '</p></div>';
      }).join('');

      var text = fmt(top.length > 1 ? Lb.primario_pari : Lb.primario, { tipi: lista(top) }) + ': ' + max + '/15\n\n' + Lb.tabella + ':\n' + order.map(function (k) { return nome(k) + ' (' + R[k].nome + '): ' + vals[k - 1] + '/15'; }).join('\n');
      var img = { title: T.share_title, blocks: [
        { t: Lb.img, c: 'muted', s: 28, sans: true, tight: true },
        { t: lista(top), c: 'text', s: 76, tight: true }
      ].concat(top.map(function (k) { return { t: R[k].nome, c: 'text', s: 40, tight: true }; }),
        top.length === 1 ? [{ gap: 14 }, { t: R[top[0]].dialogo, c: 'muted', s: 28, sans: true }] : [],
        notaPari ? [{ t: notaPari, c: 'muted', s: 24, sans: true }] : [], [{ gap: 30 }],
        keys.map(function (k) { return { bar: nome(k), wide: true, frac: vals[k - 1] / 15, value: vals[k - 1] + ' / 15', col: '--r' + k }; })) };
      COPPIA[T.ruolo] = img.blocks; raggiDialogo();
      return { scena: sc, text: text, html: h, img: img, breve: lista(top) };
    }
  };
  /* Sette Raggi: tolto il risultato di un pannello (Ricomincia), il suo
     riquadro nel dialogo torna alla riga iniziale */
  SCORERS.raggi.azzera = function (T) { ESITI[T.ruolo] = ''; COPPIA[T.ruolo] = null; raggiDialogo(); };

  /* Pagine: un pannello con data-pages="N" tiene le domande in [data-role="pool"]
     e le distribuisce N per sezione in ordine sparso. L'ordine si salva accanto
     alle risposte, così riprendendo il test ogni affermazione resta nella stessa
     pagina; Ricomincia lo cancella e la visita successiva ne estrae uno nuovo. */
  function setupPager(panel, form, LS) {
    var n = +panel.getAttribute('data-pages');
    if (!n) return null;
    var secs = [].slice.call(form.querySelectorAll('.test-section'));
    var key = LS + '-ordine';
    /* senza pool le sezioni sono già piene (una per enneatipo) e restano in ordine */
    var pool = form.querySelector('[data-role="pool"]');
    if (pool) {
      var qs = [].slice.call(pool.querySelectorAll('.q')), order = null;
      try { order = JSON.parse(localStorage.getItem(key)); } catch (e) {}
      if (!order || order.length !== qs.length) {
        order = qs.map(function (_, i) { return i; });
        for (var i = order.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = order[i]; order[i] = order[j]; order[j] = t; }
        try { localStorage.setItem(key, JSON.stringify(order)); } catch (e) {}
      }
      order.forEach(function (idx, pos) {
        var sec = secs[Math.min(secs.length - 1, Math.floor(pos / n))];
        sec.querySelector('[data-role="slot"]').appendChild(qs[idx]);
      });
      pool.parentNode.removeChild(pool);
    }
    /* data-mescola: le sezioni restano quelle dell'HTML, ma dentro ognuna le
       affermazioni vanno in ordine sparso (nei Sette Raggi l'HTML le ha in
       ordine di raggio, 1…7 e da capo, e lo schema si noterebbe). L'ordine si
       salva come sopra e Ricomincia lo cancella. */
    else if (panel.hasAttribute('data-mescola')) {
      var gruppi = secs.map(function (sec) { return [].slice.call(sec.querySelectorAll('.q')); }), ordini = null;
      try { ordini = JSON.parse(localStorage.getItem(key)); } catch (e) {}
      var valido = ordini && ordini.length === gruppi.length && gruppi.every(function (g, i) { return ordini[i] && ordini[i].length === g.length; });
      if (!valido) {
        ordini = gruppi.map(function (g) {
          var o = g.map(function (_, i) { return i; });
          for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; }
          return o;
        });
        try { localStorage.setItem(key, JSON.stringify(ordini)); } catch (e) {}
      }
      gruppi.forEach(function (g, i) {
        var prima = secs[i].querySelector('.sez-nav');
        ordini[i].forEach(function (idx) { secs[i].insertBefore(g[idx], prima); });
      });
    }
    var cur = 0, saved = 0, viste = [];
    try { saved = Math.max(0, Math.min(secs.length - 1, +localStorage.getItem(key + '-pagina') || 0)); } catch (e) {}
    /* sezioni già aperte almeno una volta: dove le frasi si possono lasciare
       in bianco è l'unico modo di sapere che il test è stato letto tutto */
    try { viste = JSON.parse(localStorage.getItem(key + '-viste')) || []; } catch (e) {}
    function show(i, focus) {
      cur = Math.max(0, Math.min(secs.length - 1, i));
      secs.forEach(function (s, k) { s.hidden = k !== cur; });
      try { localStorage.setItem(key + '-pagina', cur); } catch (e) {}
      if (viste.indexOf(cur) < 0) {
        viste.push(cur);
        try { localStorage.setItem(key + '-viste', JSON.stringify(viste)); } catch (e) {}
      }
      if (focus) {
        var h = secs[cur].querySelector('h2');
        secs[cur].scrollIntoView({ block: 'start' });
        if (h) h.focus({ preventScroll: true });
      }
    }
    function pageOf(q) { return secs.indexOf(q.closest('.test-section')); }
    form.addEventListener('click', function (ev) {
      var b = ev.target.closest('[data-go]'); if (!b) return;
      show(cur + (b.getAttribute('data-go') === 'next' ? 1 : -1), true);
    });
    return {
      show: show, saved: saved,
      reveal: function (q) { show(pageOf(q)); },
      pagina: function () { return cur; },
      viste: function () { return viste.length; },
      vista: function (i) { return viste.indexOf(i) >= 0; },
      totale: secs.length,
      /* la prima sezione mai aperta, -1 se le hanno viste tutte */
      daVedere: function () { for (var k = 0; k < secs.length; k++) if (viste.indexOf(k) < 0) return k; return -1; },
      reset: function () {
        viste = [];
        try { localStorage.removeItem(key); localStorage.removeItem(key + '-viste'); } catch (e) {}
        show(0);
      }
    };
  }

  /* Chi riapre la pagina con dei test già cominciati trova in alto a che punto
     era e un solo pulsante: il test lasciato a metà, quello ancora da fare o,
     finiti tutti, l'ultima parte della pagina. Testi in ripresa di #pageTxt.
     Compare solo al caricamento (avviata), poi si tiene aggiornata */
  var avviata = false;
  function ripresa() {
    var el = document.querySelector('[data-role="ripresa"]'), R = PT.ripresa;
    if (!el || !avviata || el.hidden) return;
    var st = STATI.map(function (f, i) { var o = f(); o.n = i + 1; return o; });
    var fatti = st.filter(function (o) { return o.stato; });
    var meta = fatti.filter(function (o) { return o.stato !== 'finito'; })[0], nuovo = st.filter(function (o) { return !o.stato; })[0];
    var va = meta || nuovo;
    el.innerHTML = '<p>' + fatti.map(function (o) { return esc(fmt(R[o.stato], o)); }).join(' ') + '</p>' +
      '<a class="btn-test" href="#' + (va ? va.id : R.fine_id) + '">' + esc(va ? fmt(meta ? R.riprendi : R.vai, va) : R.fine) + '</a>';
    if (!fatti.length) el.hidden = true;
  }

  function setupTest(panel) {
    var T = JSON.parse(panel.querySelector('.test-txt').textContent);
    var LS = panel.getAttribute('data-ls');
    var scorer = SCORERS[panel.getAttribute('data-test')];
    var ui = { role: function (r) { return panel.querySelector('[data-role="' + r + '"]'); } };
    var form = ui.role('form'), progress = ui.role('progress'), result = ui.role('result');
    var pager = setupPager(panel, form, LS);
    var qs = [].slice.call(form.querySelectorAll('.q'));
    /* «per niente vero / totalmente vero» sono aria-hidden sotto la scala:
       lo screen reader li sente come nome del primo e dell'ultimo valore. */
    qs.forEach(function (q) {
      var ends = q.querySelectorAll('.scale-ends span'), r = q.querySelectorAll('input[type="radio"]');
      if (ends.length === 2 && r.length) {
        r[0].setAttribute('aria-label', r[0].value + ' \u2013 ' + ends[0].textContent);
        r[r.length - 1].setAttribute('aria-label', r[r.length - 1].value + ' \u2013 ' + ends[1].textContent);
      }
    });

    function load() { try { return JSON.parse(localStorage.getItem(LS)) || {}; } catch (e) { return {}; } }
    function save(a) { try { localStorage.setItem(LS, JSON.stringify(a)); } catch (e) {} }

    var answers = load();
    /* chi riprende un test non ha bisogno di rileggere le istruzioni */
    var intro = panel.querySelector('details.test-intro') || document.querySelector('main > details.test-intro');
    if (intro && Object.keys(answers).length) intro.open = false;
    Object.keys(answers).forEach(function (name) {
      var el = form.querySelector('input[name="' + name + '"][value="' + answers[name] + '"]');
      if (el) el.checked = true;
    });

    function answered() { return qs.filter(function (q) { return q.querySelector('input:checked'); }); }
    var optional = panel.hasAttribute('data-optional');
    /* nella barra fissa, un segmento per sezione (o per pagina) riempito in
       proporzione alle risposte; dove le frasi sono facoltative, pieno quando
       la sezione è stata aperta. Il pulsante resta ghost finché manca qualcosa */
    var secs = [].slice.call(form.querySelectorAll('.test-section')).filter(function (sec) { return sec.querySelector('.q'); });
    var submit = form.querySelector('.test-actions button[type="submit"]');
    var segs = null;
    /* T.vai: il pulsante della barra porta alla sezione dopo e calcola solo
       dall'ultima. letti[i] = quanta parte della sezione i è già passata sopra
       la barra scorrendo, da 0 a 1 */
    var guida = !!(T.vai && pager), calcola = submit ? submit.textContent : '';
    var letti = secs.map(function (_, i) { return guida && (answers._done || i < pager.saved) ? 1 : 0; });
    if (progress && secs.length > 1) {
      segs = document.createElement('span');
      segs.className = 'test-segments'; segs.setAttribute('aria-hidden', 'true');
      segs.innerHTML = secs.map(function () { return '<span><i></i></span>'; }).join('');
      progress.parentNode.insertBefore(segs, progress);
    }
    function updateSegments() {
      if (!segs) return;
      [].slice.call(segs.children).forEach(function (seg, i) {
        var all = [].slice.call(secs[i].querySelectorAll('.q')), done;
        if (guida) done = letti[i] * all.length;
        else if (optional) done = pager && pager.vista(i) ? all.length : 0;
        else done = all.filter(function (q) { return q.querySelector('input:checked'); }).length;
        seg.firstChild.style.transform = 'scaleX(' + (done / all.length) + ')';
        seg.classList.toggle('cur', !!pager && !secs[i].hidden);
      });
    }
    /* una sezione è letta almeno fino all'ultima affermazione spuntata */
    function leggi() {
      var i = pager.pagina(), all = [].slice.call(secs[i].querySelectorAll('.q'));
      /* pannello chiuso, o sezione già tutta sopra lo schermo: non la si sta leggendo */
      if (!secs[i].offsetHeight || secs[i].getBoundingClientRect().bottom <= 0) return;
      var barra = submit.parentNode.getBoundingClientRect().top, n = 0;
      all.forEach(function (q, k) { if (q.getBoundingClientRect().bottom <= barra + 1 || q.querySelector('input:checked')) n = k + 1; });
      if (n / all.length <= letti[i]) return;
      letti[i] = n / all.length;
      updateSegments(); pulsante();
    }
    function pulsante() {
      var i = pager.pagina(), ultima = i === secs.length - 1;
      submit.textContent = cambiato ? T.ricalcola : ultima ? calcola : fmt(T.vai, { k: i + 2 });
      submit.classList.toggle('btn-test-ghost', !cambiato && letti[i] < 1);
    }
    function updateProgress() {
      if (guida) {
        var n = answered().length;
        progress.textContent = cambiato ? T.cambiate : fmt(n === 1 ? T.progress_una : T.progress, { n: n, k: pager.pagina() + 1, tot: secs.length });
        leggi(); updateSegments(); pulsante(); ripresa();
        return;
      }
      progress.textContent = cambiato ? T.cambiate : fmt(T.progress, { n: answered().length, tot: qs.length });
      if (submit) submit.textContent = cambiato ? T.ricalcola : calcola;
      updateSegments();
      var complete = optional ? !pager || pager.daVedere() < 0 : answered().length === qs.length;
      if (submit) submit.classList.toggle('btn-test-ghost', !complete);
    }
    /* a pagine: si riparte dalla prima domanda senza risposta; se le frasi
       si possono lasciare in bianco, dall'ultima pagina vista */
    if (pager) {
      var prima = optional ? null : qs.filter(function (q) { return !q.querySelector('input:checked'); })[0];
      if (prima) pager.reveal(prima); else pager.show(optional ? pager.saved : 0);
      /* cambiando sezione l'avviso sulle sezioni mancanti torna il conteggio */
      form.addEventListener('click', function (ev) { if (ev.target.closest('[data-go]')) updateProgress(); });
    }
    /* risposte cambiate dopo il risultato (T.cambiate): l'esito resta com'è, un
       avviso chiede di ricalcolare e la condivisione si nasconde. Le risposte
       usate per il calcolo sono in answers._calc («nome» per una spunta,
       «nome:valore» per una scelta), così vale anche ricaricando la pagina;
       rimettendole com'erano l'avviso sparisce */
    var cambiato = false, vuoto = false, breve = '', img = null;
    function segnate() {
      return answered().map(function (q) {
        var c = q.querySelector('input:checked');
        return c.type === 'checkbox' ? c.name : c.name + ':' + c.value;
      }).join(' ');
    }
    function confronta() {
      if (!T.cambiate) return;
      var prima = cambiato;
      cambiato = answers._calc != null && segnate() !== answers._calc;
      if (cambiato !== prima) immagine(cambiato ? null : img);
      if (spBox) spBox.hidden = cambiato || !answers._done || !result.hidden;
      ui.role('vecchio').hidden = !cambiato;
      if (!!CAMBIATI[T.ruolo] !== cambiato) { CAMBIATI[T.ruolo] = cambiato; raggiDialogo(); }
    }
    function completo() { return optional ? answers._done : answered().length === qs.length; }
    if (T.cambiate && completo() && answers._calc == null) answers._calc = segnate();
    if (guida) {
      /* conta solo chi scorre in giù: Ricomincia riporta in cima passando sopra tutta la sezione */
      var inAttesa = false, y0 = window.scrollY;
      window.addEventListener('scroll', function () {
        if (inAttesa) return; inAttesa = true;
        requestAnimationFrame(function () { inAttesa = false; if (window.scrollY > y0) leggi(); y0 = window.scrollY; });
      }, { passive: true });
    }
    var spBox = null, scBox = null;
    updateProgress();

    form.addEventListener('change', function (ev) {
      var t = ev.target; if (t.type !== 'radio' && t.type !== 'checkbox') return;
      if (t.checked) answers[t.name] = +t.value; else delete answers[t.name];
      save(answers);
      t.closest('.q').classList.remove('missing');
      if (vuoto) { vuoto = false; result.hidden = true; }
      confronta();
      updateProgress();
    });

    /* { nome: valore } delle risposte del calcolo, o di quelle attuali */
    function valori() {
      var v = {};
      (T.cambiate && answers._calc != null ? answers._calc : segnate()).split(' ').forEach(function (x) { var p = x.split(':'); v[p[0]] = p.length > 1 ? +p[1] : 1; });
      return v;
    }
    function sums() {
      var s = {}, v = valori();
      qs.forEach(function (q) { var k = q.getAttribute('data-key'); s[k] = (s[k] || 0) + (v[q.querySelector('input').name] || 0); });
      return s;
    }

    var immagine = condivisione([].slice.call(panel.querySelectorAll('[data-role="share-img"]')), T);
    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (guida && !cambiato && pager.pagina() < secs.length - 1) {
        pager.show(pager.pagina() + 1, true); updateProgress();
        return;
      }
      /* data-optional: ogni frase si può lasciare in bianco, quindi nessuna
         risposta manca mai; si ricorda che il risultato è stato calcolato */
      var missing = optional ? [] : qs.filter(function (q) { return !q.querySelector('input:checked'); });
      missing.forEach(function (q) { q.classList.add('missing'); });
      /* con le frasi facoltative non manca mai una risposta, ma può mancare
         una sezione mai aperta: si va lì invece di calcolare a metà */
      if (optional && pager && pager.daVedere() >= 0) {
        pager.show(pager.daVedere(), true);
        updateSegments();
        progress.textContent = fmt(T.unvisited, { n: pager.viste(), tot: pager.totale });
        return;
      }
      if (optional) answers._done = 1;
      if (missing.length) {
        progress.textContent = fmt(T.missing, { n: missing.length });
        if (pager) pager.reveal(missing[0]);
        missing[0].scrollIntoView({ behavior: 'smooth', block: 'center' });
        missing[0].querySelector('input').focus({ preventScroll: true });
        return;
      }
      if (T.cambiate) answers._calc = segnate();
      save(answers);
      mostraRisultato(true);
    });

    /* Domanda di spareggio (Sette Raggi, chiesta da Anna Carla nel dicembre
       2026): se il calcolo trova più esiti alla pari, al posto del risultato
       compare una domanda a scelta singola con le sole risposte di quegli
       esiti, in ordine sparso e senza il loro nome. La scelta si salva con le
       altre risposte (answers._sp) e il risultato si ricalcola. Testi in
       T.spareggio: { titolo, intro, domanda, consegna, risposte, conferma,
       manca, nota } */
    function chiedi(ks, vai) {
      var S = T.spareggio, o = ks.slice();
      for (var i = o.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = o[i]; o[i] = o[j]; o[j] = t; }
      if (!spBox) {
        spBox = document.createElement('section');
        spBox.className = 'test-result test-spareggio'; spBox.tabIndex = -1;
        result.parentNode.insertBefore(spBox, result);
        spBox.addEventListener('click', function (ev) {
          if (!ev.target.closest('[data-role="sp-ok"]')) return;
          var c = spBox.querySelector('input:checked');
          if (!c) { spBox.querySelector('[data-role="sp-msg"]').textContent = S.manca; return; }
          answers._sp = c.value + '|' + spBox.getAttribute('data-tra'); save(answers);
          mostraRisultato(true);
        });
      }
      spBox.setAttribute('data-tra', ks.join(','));
      spBox.innerHTML = '<h2 id="' + LS + '-sp-t">' + esc(S.titolo) + '</h2><p>' + esc(S.intro) + '</p>' +
        '<div role="radiogroup" aria-labelledby="' + LS + '-sp-d"><p class="sp-domanda" id="' + LS + '-sp-d">' + esc(S.domanda) + '</p>' +
        '<p class="test-section-note">' + esc(S.consegna) + '</p>' +
        o.map(function (k) {
          return '<div class="q q-check"><label><input type="radio" name="' + LS + '-sp" value="' + k + '"><span class="q-mark" aria-hidden="true"></span><span class="q-text">' + esc(S.risposte[k]) + '</span></label></div>';
        }).join('') + '</div>' +
        '<div class="result-buttons"><button class="btn-test" type="button" data-role="sp-ok">' + esc(S.conferma) + '</button></div>' +
        '<p class="test-scale-note" data-role="sp-msg" aria-live="polite"></p>';
      spBox.hidden = false; result.hidden = true; immagine(null);
      if (vai) { spBox.scrollIntoView({ behavior: 'smooth', block: 'start' }); spBox.focus({ preventScroll: true }); }
    }

    function mostraRisultato(vaiAlRisultato) {
      var v = valori();
      ui.celle = qs.map(function (q) {
        var i = [].slice.call(q.querySelectorAll('input'));
        return { k: q.getAttribute('data-key'), v: (v[i[0].name] || 0) / (i[0].type === 'radio' ? Math.max.apply(null, i.map(function (x) { return +x.value; })) : 1) };
      });
      var r = scorer(sums(), T, ui, answers._sp);
      vuoto = !!r.vuoto; breve = r.breve || '';
      result.classList.toggle('vuoto', vuoto);
      if (vuoto) {
        delete answers._done; delete answers._calc; delete answers._sp; save(answers);
        r = { html: '<p>' + esc(r.vuoto) + '</p><button class="btn-test" type="button" data-role="riprendi">' + esc(T.riprendi) + '</button>' };
      }
      if (guida && !vuoto) letti = secs.map(function () { return 1; });
      if (T.cambiate) { confronta(); updateProgress(); }
      if (r.spareggio) { chiedi(r.spareggio, vaiAlRisultato); confronta(); return; }
      if (breve && APRI[T.ruolo]) APRI[T.ruolo]();
      if (spBox) spBox.hidden = true;
      img = r.img || null; immagine(cambiato ? null : img);
      if (!scBox) { scBox = document.createElement('div'); scBox.className = 'sc-posto'; ui.role('code').parentNode.insertBefore(scBox, ui.role('code')); }
      scBox.innerHTML = r.scena || '';
      result.classList.toggle('con-scena', !!r.scena);
      if (r.scena) scBox.querySelector('.sc-titolo').textContent = result.querySelector('h2').textContent;
      ui.role('code').hidden = !r.groups;
      if (r.groups) ui.role('code').innerHTML = codeHtml(r.groups) + (r.legend ? '<p class="code-legend">' + esc(r.legend) + '</p>' : '');
      ui.role('detail').innerHTML = r.html;
      result.hidden = false;
      if (vaiAlRisultato) {
        if (r.scena) entra(scBox.firstChild); else result.scrollIntoView({ behavior: 'smooth', block: 'start' });
        result.focus({ preventScroll: true });
      }
    }
    /* chi torna con tutte le risposte salvate ritrova il risultato, senza
       dover premere di nuovo il pulsante */
    if (qs.length && completo()) mostraRisultato(false);

    if (T.cambiate) confronta();
    updateProgress();

    result.addEventListener('click', function (ev) {
      if (ev.target.closest('[data-role="ricalcola"]')) submit.click();
      if (ev.target.closest('[data-role="riprendi"]')) { pager.show(0, true); updateProgress(); }
    });

    /* data-dopo="anima": finché quel test non ha un risultato e qui non c'è
       nessuna spunta, del pannello si vedono solo il titolo e il pulsante per
       aprirlo; lo aprono anche i link che ci portano */
    var dopo = panel.getAttribute('data-dopo');
    if (dopo) {
      var apri = function () { panel.classList.remove('chiuso'); };
      APRI[dopo] = apri;
      if (!ESITI[dopo] && !answered().length && location.hash !== '#' + panel.id) panel.classList.add('chiuso');
      ui.role('apri').addEventListener('click', function () {
        apri();
        var h = panel.querySelector('h2');
        panel.scrollIntoView({ block: 'start' }); h.focus({ preventScroll: true });
      });
      document.addEventListener('click', function (ev) { if (ev.target.closest('a[href="#' + panel.id + '"]')) apri(); });
      window.addEventListener('hashchange', function () { if (location.hash === '#' + panel.id) apri(); });
    }

    if (guida) STATI.push(function () {
      var o = { id: panel.id, k: pager.pagina() + 1, tot: secs.length, esito: breve };
      if (answers._done && !cambiato) {
        o.stato = breve ? 'finito' : 'spareggio';
        if (!breve) o.id = LS + '-sp-t';
      } else {
        o.stato = cambiato ? 'cambiato' : answered().length ? 'corso' : '';
        if (o.stato) o.id = secs[o.k - 1].querySelector('h2').id;
      }
      return o;
    });

    ui.role('redo').addEventListener('click', function () {
      if (!confirm(T.redo_confirm)) return;
      answers = {}; save(answers); form.reset();
      qs.forEach(function (q) { q.classList.remove('missing'); });
      result.hidden = true; if (spBox) spBox.hidden = true;
      if (scorer.azzera) scorer.azzera(T);
      if (pager) pager.reset();
      letti = secs.map(function () { return 0; }); breve = '';
      confronta();
      updateProgress();
      panel.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  var panels = [].slice.call(document.querySelectorAll('.test-panel'));
  panels.forEach(setupTest);
  avviata = true;
  var rip = document.querySelector('[data-role="ripresa"]');
  if (rip) { rip.hidden = false; ripresa(); }

  /* Tema chiaro/scuro: stessa chiave (sctema3) e stessa logica del sito */
  var btn = document.getElementById('themeToggle');
  if (btn) {
    var upd = function () {
      var light = document.documentElement.getAttribute('data-theme') === 'light';
      btn.innerHTML = '<span class="theme-toggle-icon" aria-hidden="true">' + (light ? '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><path d="M14.3 13.5A6.5 6.5 0 0 1 6.5 5.7 6.5 6.5 0 1 0 14.3 13.5z"/></svg>' : '<svg width="16" height="16" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><circle cx="10" cy="10" r="3.5"/><line x1="10" y1="2.5" x2="10" y2="4.5"/><line x1="10" y1="15.5" x2="10" y2="17.5"/><line x1="2.5" y1="10" x2="4.5" y2="10"/><line x1="15.5" y1="10" x2="17.5" y2="10"/><line x1="4.7" y1="4.7" x2="6.1" y2="6.1"/><line x1="13.9" y1="13.9" x2="15.3" y2="15.3"/><line x1="4.7" y1="15.3" x2="6.1" y2="13.9"/><line x1="13.9" y1="6.1" x2="15.3" y2="4.7"/></svg>') + '</span><span class="lbl"> ' + esc(light ? PT.theme_dark : PT.theme_light) + '</span>';
      /* il nome letto ad alta voce è la scritta del pulsante (WCAG 2.5.3):
         sul telefono la scritta è nascosta e resta solo il nome */
      btn.setAttribute('aria-label', light ? PT.theme_dark : PT.theme_light);
    };
    upd();
    var cambia = function () {
      var light = document.documentElement.getAttribute('data-theme') === 'light';
      var m = document.getElementById('metaThemeColor');
      if (light) { document.documentElement.removeAttribute('data-theme'); if (m) m.content = '#0d0b1a'; }
      else { document.documentElement.setAttribute('data-theme', 'light'); if (m) m.content = '#f5f0e8'; }
      try { localStorage.setItem('sctema3', light ? 'dark' : 'light'); } catch (e) {}
      upd();
    };
    btn.addEventListener('click', function () {
      if (window.SC_TRAMONTO) SC_TRAMONTO(document.documentElement.getAttribute('data-theme') === 'light', cambia); else cambia();
    });
  }
})();
