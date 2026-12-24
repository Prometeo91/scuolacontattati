#!/usr/bin/env node
/* Prova i componenti del design system fuori dal suo visualizzatore.
   Il design system sta nell'account Claude di Fabio, non qui: vedi CLAUDE.md.
   I suoi file si scaricano in una cartella con dentro `project/`.

   node scripts/design-system.js scatti <cartella> [Componente…]
     fotografa le anteprime nei due temi in <cartella>/scatti e dice se
     l'altezza scritta in preview.html è giusta, se qualcosa sborda, gli errori
   node scripts/design-system.js sito <cartella> <Componente> <selettore> [selettore nell'anteprima] [pagina]
     confronta un componente con il sito, elemento per elemento, a quattro
     larghezze e nei due temi. Gli elementi nascosti sul sito vanno aperti prima
   node scripts/design-system.js fogli <cartella> <bundle.css di prima>
     dice quali componenti cambiano aspetto col foglio nuovo
   node scripts/design-system.js monta <cartella>
     rifà dal sito le anteprime di EnneagrammaFigura, EnneagrammaRacconto ed
     EnneagrammaDivisione e i loro stili in bundle.css: si lancia dopo aver
     corretto enneagramma/. I README si aggiornano a mano
   node scripts/design-system.js copie <cartella>
     dice quali copie di lezioni, citazioni e script nelle anteprime sono rimaste
     indietro rispetto al sito, e se un'anteprima contiene recapiti veri.
     Non corregge niente */
const fs = require('fs'), path = require('path'), http = require('http');
const [comando, cartella, ...resto] = process.argv.slice(2);
const SITO = path.join(__dirname, '..'), P = path.join(cartella || '', 'project');
if (!['scatti', 'sito', 'fogli', 'monta', 'copie'].includes(comando) || !fs.existsSync(P + '/tokens.json')) {
  console.error('Uso: node scripts/design-system.js scatti|sito|fogli|monta|copie <cartella con dentro project/> …');
  process.exit(1);
}
if (comando === 'monta') { monta(); process.exit(0); }
if (comando === 'copie') process.exit(copie() ? 1 : 0);
const { chromium } = require('playwright');
const TIPI = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.json': 'application/json' };

/* Le anteprime che portano con sé dati o script del sito */
function copie() {
  const sito = f => fs.readFileSync(`${SITO}/${f}`, 'utf8');
  const anteprima = c => { const f = `${P}/components/${c}/preview.html`; return fs.existsSync(f) ? fs.readFileSync(f, 'utf8') : null; };
  const nudo = x => x.replace(/\/\*[\s\S]*?\*\//g, '');
  let guai = 0;
  const esito = (nome, che, no) => {
    if (no.length) guai++;
    console.log(no.length ? 'INDIETRO ' : 'uguale   ', nome, che, no.length ? `(${no.length})\n    ` + no.slice(0, 5).map(x => x.slice(0, 120)).join('\n    ') : '');
  };
  const con = (nome, che, fai) => { const t = anteprima(nome); if (t === null) console.log('non c’è  ', nome); else esito(nome, che, fai(t)); };

  const testi = new Set(), raccogli = x => { if (typeof x === 'string') testi.add(x); else if (x && typeof x === 'object') Object.values(x).forEach(raccogli); };
  const lezioni = new Function(sito('lezioni.js') + ';return [L1,L2,L3,L4,L5,L6,L7,typeof LESP === "undefined" ? [] : LESP]')();
  raccogli(lezioni);
  for (const c of ['SchedaLezione', 'SpiraleTemi', 'SpiraleAnni']) con(c, 'lezioni.js', t => {
    const righe = [...t.matchAll(/^\s*(?:const )?L(?:\d|ESP) = (\[\{.*\}\])/gm)], no = [];
    if (!righe.length) return ['non trovo le lezioni nell’anteprima'];
    const guarda = x => { if (typeof x === 'string') { if (!testi.has(x)) no.push(x); } else if (x && typeof x === 'object') Object.values(x).forEach(guarda); };
    /* e al contrario: i temi del sito che nell'anteprima mancano */
    const giorno = l => [l.day, l.month, l.year].join('/'), vere = lezioni.flat();
    righe.forEach(r => {
      const qui = JSON.parse(r[1]);
      guarda(qui);
      qui.filter(l => l.temi && l.day).forEach(l => {
        const la = vere.find(v => giorno(v) === giorno(l));
        ((la && la.temi) || []).filter(x => !l.temi.includes(x)).forEach(x => no.push('manca: ' + x));
      });
    });
    return no;
  });

  con('CambioCitazione', 'data/citazioni.js', t => {
    const w = {}, a = 'window.SC_QUOTES = [', i = t.indexOf(a), z = t.indexOf(']].map(', i);
    if (i < 0 || z < 0) return ['non trovo le citazioni nell’anteprima'];
    new Function('window', sito('data/citazioni.js') + ';window.Q = typeof SC_QUOTES === "undefined" ? window.SC_QUOTES : SC_QUOTES')(w);
    const qui = JSON.parse(t.slice(i + a.length - 1, z + 2)).map(q => q.join(' | ')), la = w.Q.map(q => q.it.t + ' | ' + q.it.a);
    return [...qui.filter(q => !la.includes(q)), ...la.filter(q => !qui.includes(q))];
  });

  for (const [c, f] of [['LibroDaSfogliare', 'libro/testi.js'], ['LibroDaSfogliare', 'libro/sfoglia.js'], ['SchedaLezione', 'data/fili.js'], ['Fisarmonica', 'fisarmonica.js'],
    ['FotoTuttoSchermo', 'foto.js'], ['CambioCitazione', 'oracolo.js'], ['TramontoTema', 'tramonto.js'], ['SpiraleTemi', 'argomenti/spirale.js']])
    con(c, f, t => (t = nudo(t), nudo(sito(f))).split('\n').map(x => x.trim()).filter(x => x.length > 12 && !x.startsWith('//') && !t.includes(x)));

  /* i recapiti veri si leggono dalla home: telefoni con e senza prefisso, ed email */
  const home = sito('index.html'), veri = new Set([...home.matchAll(/(?:tel:\+39|wa\.me\/39)(\d+)/g)].map(m => m[1]));
  const email = new Set([...home.matchAll(/mailto:([^"?]+)/g)].map(m => m[1]));
  const no = [];
  for (const c of fs.readdirSync(P + '/components')) {
    const t = anteprima(c); if (t === null) continue;
    const cifre = t.replace(/[\s.-]|&nbsp;/g, '');
    veri.forEach(n => { if (cifre.includes(n)) no.push(c + ': un telefono vero'); });
    email.forEach(e => { if (t.includes(e)) no.push(c + ': un’email vera'); });
  }
  if (no.length) guai++;
  console.log(no.length ? 'RECAPITI VERI: ' + no.join(', ') : 'nessun recapito vero');
  return guai;
}

/* L'Enneagramma: tutto viene dalla pagina italiana. Se la pagina cambia forma e un pezzo non
   si trova più, si ferma prima di scrivere */
function monta() {
  const leggi = f => fs.readFileSync(`${SITO}/enneagramma/${f}`, 'utf8');
  const H = leggi('index.html'), C = leggi('enneagramma.css').split('\n'), J = leggi('enneagramma.js');
  const manca = x => { throw new Error('non trovo, o trovo più volte: ' + x); };
  const uno = (testo, a, b) => testo.split(a).length === 2 ? testo.replace(a, () => b) : manca(a);
  /* un <div> intero, fino alla sua chiusura */
  const blocco = inizio => {
    const i = H.indexOf(inizio); if (i < 0) manca(inizio);
    let n = 0;
    for (const m of H.slice(i).matchAll(/<(\/?)div\b/g)) { n += m[1] ? -1 : 1; if (!n) return H.slice(i, H.indexOf('>', i + m.index) + 1).replace(/^  /gm, ''); }
    return manca(inizio);
  };
  const riga = (a, da = 0) => { const i = C.findIndex((r, k) => k >= da && r.startsWith(a)); return i < 0 ? manca(a) : i; };
  const stili = (a, b) => { const i = riga(a); return C.slice(i, riga(b, i + 1)).join('\n').trimEnd(); };

  const css = ['/* ── la pagina dell’Enneagramma ── da enneagramma/enneagramma.css: la figura, il racconto e la divisione */',
    stili('/* ── La figura da toccare', '/* ── Karma e dharma'), C[riga('.en-nota {')],
    stili('/* Una figura sola accompagna', '/* ── Com'), stili('/* ogni vertice dell', '.en-strati {'), ''].join('\n');
  const foglio = P + '/components/bundle.css', B = fs.readFileSync(foglio, 'utf8');
  const da = B.indexOf('/* ── la pagina dell’Enneagramma ──'), a = B.indexOf('/* anteprima del racconto:', da);
  if (da < 0 || a < 0) manca('gli stili dell’Enneagramma in bundle.css');

  const F = J.match(/^\(function \(\) \{\n[\s\S]*?^\}\)\(\);$/gm) || [];
  if (F.length !== 3) manca('le tre funzioni di enneagramma.js');
  const fermi = "document.addEventListener('click', function (e) { if (e.target.closest('a')) e.preventDefault(); });      /* qui i link non portano da nessuna parte */\n";
  /* nell'anteprima non c'è la barra e scorre il riquadro, non la pagina */
  let racconto = uno(F[1], "  var barra = document.querySelector('.barra');\n", "  var barra = { offsetHeight: 0 }, pagina = document.querySelector('.ds-scorre');      /* sul sito c'è la barra e scorre la pagina; qui scorre il riquadro */\n");
  racconto = uno(racconto, '    scrollBy({ top:', '    pagina.scrollBy({ top:');
  racconto = uno(racconto, "  addEventListener('scroll', segui", "  pagina.addEventListener('scroll', segui");
  const nota = (H.match(/<p class="en-nota">.*?<\/p>/) || manca('.en-nota'))[0];
  const pezzi = {
    EnneagrammaFigura: [`<div class="ds-pagina">\n${blocco('<div class="en-mappa" id="mappa">').replace(/"#tipo-[1-9]"/g, '"#"')}\n${nota}\n</div>`, fermi + F[0]],
    EnneagrammaRacconto: [`<div class="ds-schermo ds-racconto">\n<div class="ds-scorre" tabindex="0" role="region" aria-label="Il racconto dei nove enneatipi">\n<div class="ds-pagina">\n${blocco('<div class="rc">').replaceAll('href="#mappa"', 'href="#"')}\n</div>\n</div>\n</div>`, fermi + racconto],
    EnneagrammaDivisione: [`<div class="ds-pagina ds-fascia">\n${blocco('<div class="dv">')}\n</div>`, "document.documentElement.lang = 'it';      /* lo script sceglie la lingua da qui */\n" + F[2]]
  };
  const file = Object.entries(pezzi).map(([nome, [corpo, script]]) => {
    const f = `${P}/components/${nome}/preview.html`;
    /* la prima riga, con altezza e sottotitolo, resta com'è: se l'altezza cambia lo dice `scatti` */
    return [f, `${fs.readFileSync(f, 'utf8').split('\n')[0]}\n${corpo}\n<script>\n${script}\n</script>\n`];
  });
  file.push([foglio, B.slice(0, da) + css + B.slice(a)]);
  for (const [f, nuovo] of file) {
    const uguale = fs.readFileSync(f, 'utf8') === nuovo;
    if (!uguale) fs.writeFileSync(f, nuovo);
    console.log(uguale ? 'uguale   ' : 'cambiato ', path.relative(cartella, f));
  }
}

/* Le variabili e i caratteri di tokens.json: il visualizzatore li prepara da sé */
function gettoni() {
  const t = JSON.parse(fs.readFileSync(P + '/tokens.json')), chiaro = [], scuro = [];
  const val = v => String(v).replace(/^\{(.+)\}$/, 'var(--$1)');
  Object.entries(t.type.families).forEach(([n, v]) => chiaro.push(`--font-${n}:${v}`));
  Object.values(t).forEach(g => ((g && g.tokens) || []).forEach(x => {
    const v = typeof x.value === 'object' ? x.value : { light: x.value };
    chiaro.push(`--${x.name}:${val(v.light)}`);
    if (v.dark) scuro.push(`--${x.name}:${val(v.dark)}`);
  }));
  const caratteri = t.type.fonts.map(f => `@font-face{font-family:"${f.family}";src:url("/project/${f.file}");font-weight:${f.weight};font-style:${f.style}${f.unicodeRange ? ';unicode-range:' + f.unicodeRange : ''}}`);
  return `:root,[data-theme="light"]{${chiaro.join(';')}}[data-theme="dark"]{${scuro.join(';')}}${caratteri.join('')}`;
}
/* Le immagini stanno negli asset del design system: qui si cercano per nome fra quelle del sito */
// Le icone piccole dei giochi non sono in nessun gruppo di design-system.json
const nomi = {
  '3db42c63c99995939ffa90ed60b87d98': 'gioco-risveglio-144.webp',
  '8dbfddf16aaf926bcf92bda5566c5790': 'gioco-responsabilita-144.webp',
  '14286ccd181c7a1868128f43f1ec6803': 'gioco-emozioni-144.webp',
  'f7016c47f966e00a90f0f51c97d59791': 'gioco-anima-144.webp',
  '6e666ef50924f6838caeb11fea80676b': 'gioco-leggi-144.webp',
  '3668776058b1cd7cc8d1e79bc2b71889': 'gioco-mondi-144.webp',
  '9498a755ded8cc546d4f87bb6389ec38': 'gioco-guerriero-144.webp',
  '61acf9d207dfbfbb687d083ff87dc80f': 'gioco-sessualita-144.webp',
  '758073e16d8bc4ccf0a07bf5bdefe767': 'gioco-veicoli-144.webp',
  '32f6cc21631976873f4915d988a5b5b2': 'gioco-magia-144.webp'
};
Object.values(JSON.parse(fs.readFileSync(P + '/design-system.json')).assetGroups || {}).forEach(g => Object.values(g.files).forEach(f => { nomi[f.blob] = f.name; }));
const immagini = fs.readdirSync(SITO + '/images', { recursive: true }).map(String);
function immagine(id) {
  const n = nomi[id]; if (!n) return null;
  const base = n.replace(/\.\w+$/, '');
  const f = immagini.find(x => path.basename(x) === n) || immagini.find(x => path.basename(x).replace(/(-thumb|-\d+)*\.\w+$/, '') === base);
  return f ? path.join(SITO, 'images', f) : null;
}
const tutti = () => fs.readdirSync(P + '/components').filter(c => fs.existsSync(`${P}/components/${c}/preview.html`));
const TOK = gettoni(), BUNDLE = fs.readFileSync(P + '/components/bundle.css', 'utf8'), senza = new Set();

const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const via = f => { r.setHeader('Content-Type', TIPI[path.extname(f)] || 'application/octet-stream'); fs.createReadStream(f).pipe(r); };
  let m;
  if ((m = u.match(/^\/anteprima\/(\w+)\/(light|dark)$/))) {
    r.setHeader('Content-Type', 'text/html');
    return r.end(`<!doctype html><html lang="it" data-theme="${m[2]}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><style>${TOK}</style><style id="foglio">${BUNDLE}</style></head><body>${fs.readFileSync(`${P}/components/${m[1]}/preview.html`, 'utf8')}</body></html>`);
  }
  if ((m = u.match(/^\/_blob\/(\w+)/))) {
    const f = immagine(m[1]); if (f) return via(f);
    senza.add(nomi[m[1]] || m[1]); r.setHeader('Content-Type', 'image/svg+xml');
    return r.end('<svg xmlns="http://www.w3.org/2000/svg" width="40" height="40"><rect width="40" height="40" fill="#999"/></svg>');
  }
  const radice = u.startsWith('/project/') ? path.resolve(cartella) : SITO, f = path.join(radice, u.endsWith('/') ? u + 'index.html' : u);
  if (f.startsWith(radice) && fs.existsSync(f) && fs.statSync(f).isFile()) return via(f);
  r.statusCode = 404; r.end();
});

/* Tre alla volta, per non tenere occupata la macchina */
async function insieme(lavori) { await Promise.all([1, 2, 3].map(async () => { while (lavori.length) await lavori.shift()(); })); }

const PROPRIETA = ['color', 'backgroundColor', 'borderTopWidth', 'borderTopColor', 'borderRadius', 'fontFamily', 'fontSize', 'fontWeight', 'fontStyle', 'lineHeight', 'letterSpacing', 'paddingTop', 'paddingLeft', 'paddingBottom', 'marginTop', 'marginBottom', 'display', 'gap', 'opacity', 'boxShadow', 'textAlign', 'textDecorationLine', 'textWrap'];
const leggi = ([sel, prop]) => {
  const r = document.querySelector(sel); if (!r) return null;
  return [r, ...r.querySelectorAll('*:not(source):not(script):not(noscript):not(picture)')].map(e => {
    const c = getComputedStyle(e), q = e.getBoundingClientRect();
    return { n: e.tagName.toLowerCase() + (e.className && e.className.trim ? '.' + e.className.trim().split(/\s+/)[0] : ''), w: Math.round(q.width), h: Math.round(q.height), s: prop.map(p => c[p]) };
  });
};

const COMANDI = {
  async scatti(b, U) {
    fs.mkdirSync(cartella + '/scatti', { recursive: true });
    const lavori = [];
    for (const c of tutti().filter(c => !resto.length || resto.includes(c))) for (const tema of ['light', 'dark']) lavori.push(async () => {
      const h = fs.readFileSync(`${P}/components/${c}/preview.html`, 'utf8').split('\n')[0];
      const W = +(h.match(/width=(\d+)/) || [, 960])[1], H = +(h.match(/height=(\d+)/) || [, 600])[1];
      const p = await b.newPage({ viewport: { width: W, height: H } }), err = [];
      p.on('pageerror', e => err.push(e.message));
      await p.goto(`${U}/anteprima/${c}/${tema}`); await p.evaluate(() => document.fonts.ready.then(() => 0)); await p.waitForTimeout(150);
      const m = await p.evaluate(() => [Math.round(document.body.getBoundingClientRect().height), document.documentElement.scrollWidth - innerWidth]);
      await p.screenshot({ path: `${cartella}/scatti/${c}-${tema}.png`, fullPage: true });
      console.log(c, tema, `${W}x${H}`, m[0] === H ? 'altezza giusta' : `alto ${m[0]}`, m[1] > 0 ? `SBORDA di ${m[1]}px` : '', err.join('; '));
      await p.close();
    });
    await insieme(lavori);
  },
  async sito(b, U) {
    const [comp, sel, sel2 = sel, pagina = 'index.html'] = resto;
    if (!sel) throw new Error('servono un componente e un selettore');
    const diff = {}, lavori = []; let n = 0;
    for (const w of [360, 700, 900, 1280]) for (const tema of ['light', 'dark']) lavori.push(async () => {
      const c = await b.newContext({ viewport: { width: w, height: 900 }, reducedMotion: 'reduce' });
      await c.addInitScript(t => { localStorage.setItem('sc-cookie', 'reject'); if (t === 'dark') localStorage.setItem('sctema2', 'dark'); }, tema);
      const s = await c.newPage(), a = await c.newPage();
      await s.goto(`${U}/${pagina}`); await a.goto(`${U}/anteprima/${comp}/${tema}`);
      await s.evaluate(() => { document.documentElement.classList.add('cv-off'); document.querySelectorAll('img[loading=lazy]').forEach(i => { i.loading = 'eager'; }); });
      // l'anteprima prende la larghezza che il componente ha sul sito
      const larga = await s.evaluate(q => { const e = document.querySelector(q); return e && e.getBoundingClientRect().width; }, sel);
      if (larga === null) throw new Error('sul sito non c’è ' + sel);
      await a.evaluate(([q, l]) => { const e = document.querySelector(q); if (e) e.style.width = l + 'px'; }, [sel2, larga]);
      await s.waitForTimeout(500);
      const A = await s.evaluate(leggi, [sel, PROPRIETA]), Z = await a.evaluate(leggi, [sel2, PROPRIETA]);
      if (!Z) throw new Error('nell’anteprima non c’è ' + sel2);
      const segna = (k) => { (diff[k] = diff[k] || new Set()).add(w + (tema === 'dark' ? ' scuro' : ' chiaro')); };
      if (A.length !== Z.length) segna(`elementi diversi: sito ${A.length}, anteprima ${Z.length}`);
      A.forEach((x, i) => {
        const y = Z[i]; if (!y) return; n++;
        const d = PROPRIETA.filter((k, j) => x.s[j] !== y.s[j]).map(k => { const j = PROPRIETA.indexOf(k); return `${k} ${x.s[j].slice(0, 50)} / ${y.s[j].slice(0, 50)}`; });
        if (Math.abs(x.w - y.w) > 1 || Math.abs(x.h - y.h) > 1) d.push(`misure ${x.w}x${x.h} / ${y.w}x${y.h}`);
        if (d.length) segna(`${x.n}: ${d.join('; ')}`);
      });
      await c.close();
    });
    await insieme(lavori);
    console.log(`${n} elementi confrontati, ${Object.keys(diff).length} differenze (sito / anteprima)`);
    for (const k in diff) console.log(`[${[...diff[k]].join(', ')}] ${k}`);
  },
  async fogli(b, U) {
    const vecchio = fs.readFileSync(resto[0], 'utf8'), cambiati = [];
    await insieme(tutti().map(c => async () => {
      const p = await b.newPage({ viewport: { width: 900, height: 900 }, reducedMotion: 'reduce' });
      await p.goto(`${U}/anteprima/${c}/light`); await p.evaluate(() => document.fonts.ready.then(() => 0)); await p.waitForTimeout(150);
      const n = await p.evaluate(v => {
        const foto = () => [...document.body.querySelectorAll('*')].map(e => { const c = getComputedStyle(e), q = e.getBoundingClientRect(); return [q.x, q.y, q.width, q.height, c.color, c.backgroundColor, c.borderColor, c.font, c.position, c.opacity].join(); });
        const a = foto(); document.getElementById('foglio').textContent = v; const z = foto();
        return a.filter((x, i) => x !== z[i]).length;
      }, vecchio);
      if (n) cambiati.push(`${c} (${n} elementi)`); await p.close();
    }));
    console.log(cambiati.length ? 'Cambiano: ' + cambiati.sort().join(', ') : 'Nessun componente cambia.');
  }
};
server.listen(0, '127.0.0.1', async () => {
  const b = await chromium.launch(); let esito = 0;
  try { await COMANDI[comando](b, `http://127.0.0.1:${server.address().port}`); if (senza.size) console.log('Immagini non trovate fra quelle del sito, al loro posto un riquadro grigio:', [...senza].join(', ')); }
  catch (e) { console.error(e.message); esito = 1; }
  await b.close(); server.close(); process.exit(esito);
});
