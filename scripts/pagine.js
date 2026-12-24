#!/usr/bin/env node
/* Apre in Chromium tutte le pagine del sito tranne i quindici giochi, in chiaro
   a 390px e in scuro a 1280px; nei test compila le domande e guarda il risultato.

   node scripts/pagine.js [cartella]
     ordine dei titoli, accessibilità (axe), errori in console, file mancanti.
     Con una cartella, fuori dal repository, ci salva le foto a pagina intera
   node scripts/pagine.js lettere [larghezze]
     con le lettere allargate (DESIGN.md) dice cosa esce dallo schermo o viene
     tagliato. Larghezze predefinite: 320,360,390

   Serve axe, una volta per container: npm install --no-save axe-core
   Esce con 1 se trova qualcosa. Ogni voce si verifica prima di correggere */
const fs = require('fs'), path = require('path'), http = require('http');
const { chromium } = require('playwright');
const SITO = path.join(__dirname, '..');
const lettere = process.argv[2] === 'lettere', cartella = lettere ? null : process.argv[2];

const DUE = ['', 'libro/', 'ispirazioni/', 'giochi/', 'argomenti/', 'enneagramma/', 'privacy.html'];
const TEST = ['quattro-elementi', 'temperamento', 'enneagramma', 'enneagramma-mappa', 'sette-raggi'].map(t => `test/${t}/`);
const PAGINE = [...DUE, ...TEST].flatMap(p => ['/' + p, '/en/' + p]).concat('/404.html');
/* in inglese gli altri tre test rimandano a quello italiano */
const COMPILA = [...TEST, 'en/test/quattro-elementi/', 'en/test/temperamento/'].map(p => '/' + p);

const TIPI = { '.html': 'text/html', '.css': 'text/css', '.js': 'text/javascript', '.json': 'application/json', '.svg': 'image/svg+xml', '.webp': 'image/webp', '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2' };
const server = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), f = path.join(SITO, u.endsWith('/') ? u + 'index.html' : u);
  if (!f.startsWith(SITO) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.statusCode = 404; return r.end(); }
  r.setHeader('Content-Type', TIPI[path.extname(f)] || 'application/octet-stream');
  fs.createReadStream(f).pipe(r);
});

/* Risponde a ogni domanda e preme il pulsante finché compare il risultato */
async function compila(p) {
  await p.evaluate(() => document.querySelectorAll('.test-panel').forEach(q => {
    const gruppi = {};
    q.querySelectorAll('input[type=radio]').forEach(i => (gruppi[i.name] = gruppi[i.name] || []).push(i));
    Object.values(gruppi).forEach((g, n) => g[n % 4 ? 1 : g.length - 1].click());
    const caselle = [...q.querySelectorAll('input[type=checkbox]')];
    caselle.forEach(i => {
      const [, lettera, n] = i.name.match(/^([a-z]+)(\d+)$/) || [];
      /* Sette Raggi: tutte quelle del terzo. Enneatipo: molte del primo, alcune del secondo */
      if (caselle.length === 105 ? (n - 1) % 7 === 2 : (lettera === 'f' && n <= 9) || (lettera === 'a' && n % 3 === 0)) i.click();
    });
  }));
  for (let i = 0; i < 16; i++) {
    const fatto = await p.evaluate(() => {
      const q = document.querySelector('.test-panel');
      if ([...q.querySelectorAll('[data-role=result]')].some(e => !e.hidden)) return true;
      const b = [...q.querySelectorAll('button[type=submit]')].find(e => e.offsetParent);
      if (b) b.click();
      return false;
    });
    if (fatto) return;
    await p.waitForTimeout(120);
  }
  throw new Error('il risultato non compare');
}

const titoliSaltati = () => {
  let prima = 0; const no = [];
  [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].filter(h => h.getClientRects().length).forEach(h => {
    const l = +h.tagName[1];
    if (l > prima + 1) no.push(`titolo h${prima}→h${l} «${h.textContent.trim().slice(0, 30)}»`);
    prima = l;
  });
  return no;
};

/* Testi che escono dallo schermo o da un contenitore che ritaglia */
const fuori = () => {
  const W = document.documentElement.clientWidth, no = new Set(), giro = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const classe = e => (e.getAttribute('class') || e.tagName).split(' ')[0];
  if (document.documentElement.scrollWidth > W) no.add(`la pagina scorre di lato di ${document.documentElement.scrollWidth - W}px`);
  for (let n; (n = giro.nextNode());) {
    const e = n.parentElement, testo = n.textContent.trim().slice(0, 30);
    if (!testo || e.closest('script,style,.sr-only,[hidden]')) continue;
    if (e.closest('.hp-field')) continue; /* l'esca antispam del modulo, fuori schermo apposta */
    const s = getComputedStyle(e), q = document.createRange();
    q.selectNodeContents(n);
    const r = q.getBoundingClientRect();
    if (s.visibility === 'hidden' || +s.opacity === 0 || !r.width || r.height < 2) continue;
    let chiuso = false;
    for (let x = e; x && x !== document.body && !chiuso; x = x.parentElement) {
      const c = getComputedStyle(x), b = x.getBoundingClientRect();
      if (/auto|scroll/.test(c.overflowX) && x.scrollWidth > x.clientWidth) chiuso = true;
      else if (/hidden|clip/.test(c.overflowX + c.overflowY) && b.height && (r.right > b.right + 2 || r.bottom > b.bottom + 3 || r.left < b.left - 2)) {
        chiuso = true;
        if (r.top < b.bottom - 1) no.add(`tagliato «${testo}» in ${classe(x)}`);
      }
    }
    if (!chiuso && (r.right > W + 1 || r.left < -1)) no.add(`esce «${testo}» in ${classe(e)}`);
  }
  return [...no];
};

(async () => {
  let axe;
  if (!lettere) {
    try { axe = fs.readFileSync(require.resolve('axe-core/axe.min.js'), 'utf8'); }
    catch (e) { console.error('Manca axe: npm install --no-save axe-core'); process.exit(2); }
    if (cartella) fs.mkdirSync(cartella, { recursive: true });
  }
  await new Promise(si => server.listen(0, '127.0.0.1', si));
  const base = 'http://127.0.0.1:' + server.address().port, b = await chromium.launch();
  const viste = lettere ? (process.argv[3] || '320,360,390').split(',').map(w => ['light', +w]) : [['light', 390], ['dark', 1280]];
  const lavori = [...PAGINE.map(u => [u, false]), ...COMPILA.map(u => [u, true])].flatMap(x => viste.map(v => [...x, ...v]));
  const tutti = lavori.length; let guai = 0;

  async function guarda([u, risultato, tema, w]) {
    const c = await b.newContext({ viewport: { width: w, height: 844 }, reducedMotion: 'reduce', serviceWorkers: 'block' });
    try {
      await c.addInitScript(t => { localStorage.setItem('sc-cookie', 'reject'); if (t === 'dark') localStorage.setItem('sctema2', 'dark'); }, tema);
      const p = await c.newPage(), no = [];
      p.on('pageerror', e => no.push('errore ' + e.message));
      p.on('response', r => { if (r.status() >= 400) no.push(r.status() + ' ' + r.url().replace(base, '')); });
      await p.route(x => !x.href.startsWith(base), r => r.abort());
      await p.goto(base + u);
      /* argomenti/ disegna l'elenco un po' alla volta: prima della fine axe segnala
         comandi troppo vicini (target-size) che non ci sono */
      await p.waitForTimeout(u.includes('argomenti') ? 2500 : 400);
      await p.addStyleTag({ content: 'section{content-visibility:visible!important}' });
      if (risultato) await compila(p);
      await p.evaluate(() => document.querySelectorAll('main details, section details').forEach(d => { d.open = true; }));
      if (lettere) {
        await p.addStyleTag({ content: '*{line-height:1.5!important;letter-spacing:.12em!important;word-spacing:.16em!important}p{margin-bottom:2em!important}' });
        await p.waitForTimeout(300);
        /* la citazione adatta il corpo un attimo dopo: conta solo ciò che resta */
        if ((await p.evaluate(fuori)).length) { await p.waitForTimeout(1000); no.push(...await p.evaluate(fuori)); }
      } else {
        await p.waitForTimeout(250);
        no.push(...await p.evaluate(titoliSaltati));
        await p.addScriptTag({ content: axe });
        no.push(...await p.evaluate(async () => (await window.axe.run(document, { runOnly: ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa', 'best-practice'], resultTypes: ['violations'] }))
          .violations.map(v => `axe ${v.id} ×${v.nodes.length}: ${v.nodes.slice(0, 3).map(n => n.target.join(' ').slice(-60)).join(' | ')}`)));
        if (cartella) await p.screenshot({ path: path.join(cartella, (risultato ? 'risultato' : 'pagina') + u.replace(/\W+/g, '_') + tema + '.png'), fullPage: true });
      }
      if (no.length) { guai++; console.log(`${u}${risultato ? ' (risultato)' : ''} ${tema} ${w}px\n    ` + [...new Set(no)].slice(0, 8).join('\n    ')); }
    } catch (e) { guai++; console.log(`${u} ${tema} ${w}px non controllata: ${e.message.split('\n')[0]}`); }
    await c.close();
  }
  await Promise.all([1, 2, 3, 4].map(async () => { while (lavori.length) await guarda(lavori.shift()); }));
  await b.close(); server.close();
  console.log(guai ? `${guai} su ${tutti} da guardare.` : `Tutto in ordine: ${tutti} viste controllate.`);
  process.exit(guai ? 1 : 0);
})();
