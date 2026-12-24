#!/usr/bin/env node
/* Controlli automatici sugli errori che su questo sito si ripetono.
   Nessuna dipendenza: basta Node. Uso:

     node scripts/controlla.js              controlli sul lavoro attuale
     BASE=origin/main node scripts/controlla.js
                                            in più, confronta con BASE per
                                            scoprire un cache-bust dimenticato

   Esce con codice 1 se trova un errore. Lo lancia anche la GitHub Action
   .github/workflows/controlli.yml a ogni push e pull request. */

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { execFileSync } = require('child_process');

const ROOT = path.join(__dirname, '..');
const leggi = f => fs.readFileSync(path.join(ROOT, f), 'utf8');
const esiste = f => fs.existsSync(path.join(ROOT, f));

const errori = [];
const avvisi = [];
const errore = (area, msg) => errori.push(`[${area}] ${msg}`);
const avviso = (area, msg) => avvisi.push(`[${area}] ${msg}`);

const PAGINE = ['index.html', 'en/index.html'];

/* ── 1. Versioni (?v=) coerenti fra i due index e sw.js ─────────────────── */
function versioniInPagina(file) {
  const dir = path.posix.dirname(file);
  const out = {};
  const re = /(?:src|href)="([^"?#]+)\?v=([^"&#]+)"/g;
  let m;
  while ((m = re.exec(leggi(file)))) {
    if (/^(https?:)?\/\//.test(m[1])) continue;
    out[path.posix.normalize(path.posix.join(dir, m[1]))] = m[2];
  }
  return out;
}
function leggiSw(testo) {
  const version = (testo.match(/var VERSION\s*=\s*'([^']+)'/) || [])[1];
  const coreBlocco = (testo.match(/var CORE\s*=\s*\[([\s\S]*?)\]/) || [])[1] || '';
  const core = [...coreBlocco.matchAll(/'([^']+)'/g)].map(x => x[1]);
  return { version, core };
}
function coreConVersione(core) {
  const out = {};
  for (const voce of core) {
    const m = voce.match(/^\/([^?]+)\?v=(.+)$/);
    if (m) out[m[1]] = m[2];
  }
  return out;
}

const vIt = versioniInPagina('index.html');
const vEn = versioniInPagina('en/index.html');
const sw = leggiSw(leggi('sw.js'));
const vSw = coreConVersione(sw.core);

if (!sw.version) errore('cache', 'sw.js: non trovo var VERSION');
for (const f of new Set([...Object.keys(vIt), ...Object.keys(vEn)])) {
  if (vIt[f] !== vEn[f]) errore('cache', `${f}: ?v=${vIt[f] || '(assente)'} in index.html ma ?v=${vEn[f] || '(assente)'} in en/index.html`);
}
for (const [f, v] of Object.entries(vSw)) {
  if (!esiste(f)) errore('cache', `sw.js mette in CORE /${f}, che non esiste`);
  if (vIt[f] && vIt[f] !== v) errore('cache', `${f}: ?v=${v} in sw.js ma ?v=${vIt[f]} negli index`);
  if (!vIt[f]) avviso('cache', `${f} è in CORE di sw.js con ?v=${v} ma gli index non lo caricano con ?v=`);
}
for (const f of Object.keys(vIt)) {
  if (!(f in vSw) && /\.(css|js)$/.test(f)) avviso('cache', `${f} ha ?v= negli index ma non è nella lista CORE di sw.js`);
}

/* ── 2. Cache-bust dimenticato, rispetto a BASE ────────────────────────── */
const BASE = process.env.BASE;
if (BASE) {
  const git = (...a) => execFileSync('git', a, { cwd: ROOT, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] });
  let swBase = null;
  try { swBase = leggiSw(git('show', `${BASE}:sw.js`)); } catch (e) { avviso('cache', `non riesco a leggere sw.js in ${BASE}: salto il confronto`); }
  if (swBase) {
    const vBase = coreConVersione(swBase.core);
    for (const [f, v] of Object.entries(vSw)) {
      let cambiato = false;
      try { git('diff', '--quiet', BASE, '--', f); } catch (e) { cambiato = true; }
      if (cambiato && vBase[f] === v) errore('cache', `${f} è cambiato rispetto a ${BASE} ma ha ancora ?v=${v}: chi torna sul sito vedrebbe il file vecchio. Lanciare node scripts/versione.js`);
    }
    if (JSON.stringify(swBase.core) !== JSON.stringify(sw.core) && swBase.version === sw.version) {
      errore('cache', `la lista CORE di sw.js è cambiata rispetto a ${BASE} ma VERSION è ancora '${sw.version}': lanciare node scripts/versione.js`);
    }
  }
}

/* Ogni ?v= è l'impronta del contenuto del file (scripts/versione.js): un
   ?v= diverso vuol dire un file cambiato senza aggiornare la versione, e
   chi torna sul sito resterebbe col file vecchio. Vale per tutte le pagine,
   test compresi, per la lista CORE di sw.js e per le icone del manifest. */
{
  const crypto = require('crypto');
  const impronta = f => crypto.createHash('sha256').update(fs.readFileSync(path.join(ROOT, f))).digest('hex').slice(0, 8);
  const pagine = [];
  (function giro(dir) {
    for (const v of fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })) {
      if (['.git', 'node_modules', '.impeccable', 'v2'].includes(v.name)) continue;
      const rel = dir ? dir + '/' + v.name : v.name;
      if (v.isDirectory()) giro(rel); else if (v.name.endsWith('.html')) pagine.push(rel);
    }
  })('');
  const vecchi = new Set();
  for (const pagina of pagine) {
    for (const [f, v] of Object.entries(versioniInPagina(pagina))) {
      if (esiste(f) && impronta(f) !== v) vecchi.add(`${f} (?v=${v} in ${pagina})`);
    }
  }
  for (const [, f, v] of leggi('site.webmanifest').matchAll(/"src": "([^"?]+)(?:\?v=([^"]+))?"/g)) {
    if (!esiste(f) || impronta(f) !== v) vecchi.add(`${f} (?v=${v} in site.webmanifest)`);
  }
  for (const [f, v] of Object.entries(vSw)) if (esiste(f) && impronta(f) !== v) vecchi.add(`${f} (?v=${v} in sw.js)`);
  if (vecchi.size) errore('cache', `?v= che non corrispondono al contenuto del file: ${[...vecchi].slice(0, 5).join(', ')}${vecchi.size > 5 ? ` e altri ${vecchi.size - 5}` : ''}. Lanciare node scripts/versione.js`);
}

/* ── 3. Stessi id in italiano e in inglese ─────────────────────────────── */
const ids = f => new Set([...leggi(f).matchAll(/\sid="([^"]+)"/g)].map(m => m[1]));
const idIt = ids('index.html'), idEn = ids('en/index.html');
for (const id of idIt) if (!idEn.has(id)) errore('lingue', `id="${id}" c'è in index.html ma non in en/index.html`);
for (const id of idEn) if (!idIt.has(id)) errore('lingue', `id="${id}" c'è in en/index.html ma non in index.html`);

/* ── 4. Ogni file citato esiste ────────────────────────────────────────── */
const pagineDaControllare = [
  ...PAGINE, 'privacy.html', 'en/privacy.html', '404.html',
  ...fs.readdirSync(ROOT, { withFileTypes: true })
    .filter(d => d.isDirectory() && esiste(path.join(d.name, 'index.html')) && d.name !== 'en' && !d.name.startsWith('.') && d.name !== 'node_modules')
    .map(d => d.name + '/index.html'),
  // pagine proprie in inglese (en/libro/, en/giochi/…)
  ...fs.readdirSync(path.join(ROOT, 'en'), { withFileTypes: true })
    .filter(d => d.isDirectory() && d.name !== 'test' && esiste(path.join('en', d.name, 'index.html')))
    .map(d => 'en/' + d.name + '/index.html'),
  // test interattivi: una cartella per test, in italiano e in inglese
  ...['test', 'en/test'].filter(esiste).flatMap(dir =>
    fs.readdirSync(path.join(ROOT, dir), { withFileTypes: true })
      .filter(d => d.isDirectory() && esiste(path.join(dir, d.name, 'index.html')))
      .map(d => dir + '/' + d.name + '/index.html')),
].filter(esiste);

function riferimentiLocali(file) {
  const testo = leggi(file);
  const dir = path.posix.dirname(file);
  const out = new Set();
  for (const m of testo.matchAll(/\s(?:src|href|srcset|poster)="([^"]+)"/g)) {
    for (let url of m[1].split(',').map(s => s.trim().split(/\s+/)[0])) {
      if (!url || /^(https?:|mailto:|tel:|data:|javascript:|#|\/\/)/.test(url)) continue;
      url = url.split('#')[0].split('?')[0];
      if (!url) continue;
      const risolto = url.startsWith('/') ? url.slice(1) : path.posix.normalize(path.posix.join(dir, url));
      out.add(risolto);
    }
  }
  return out;
}
for (const f of pagineDaControllare) {
  for (const r of riferimentiLocali(f)) {
    const bersaglio = r === '' || r.endsWith('/') ? r + 'index.html' : r;
    if (!esiste(bersaglio)) errore('file', `${f} cita ${r}, che non esiste`);
  }
}
for (const css of ['style.css', 'giochi/styles.css', 'giochi/fonts.css', 'test/test.css'].filter(esiste)) {
  const dir = path.posix.dirname(css);
  for (const m of leggi(css).matchAll(/url\(\s*['"]?([^'")]+)['"]?\s*\)/g)) {
    const u = m[1];
    if (/^(data:|https?:|#|%23)/.test(u)) continue; // %23 = # dentro un SVG incorporato
    const r = path.posix.normalize(path.posix.join(dir, u.split('?')[0]));
    if (!esiste(r)) errore('file', `${css} cita ${u}, che non esiste`);
  }
}

/* ── 5. Ogni lezione con un titolo ha la traduzione inglese ─────────────── */
try {
  const ctx = {};
  vm.createContext(ctx);
  vm.runInContext(leggi('lezioni.js') + '\n;this.__d={L1,L2,L3,L4,L5,L6,L7,LESP:typeof LESP!=="undefined"?LESP:[],L_EN};', ctx);
  const d = ctx.__d;
  for (const k of Object.keys(d)) {
    if (k === 'L_EN' || !Array.isArray(d[k])) continue;
    d[k].forEach((l, i) => {
      const nome = `${k}[${i}] (lezione ${l.num || i + 1}${l.titolo ? ', «' + l.titolo.slice(0, 40) + '»' : ''})`;
      if (!l.titolo) return; // lezione con la sola data: niente da tradurre
      if (!l.en || !l.en.titolo) errore('lezioni', `${nome} non ha la traduzione in L_EN.${k}[${i}]: la pagina inglese la mostrerebbe in italiano`);
    });
    const en = d.L_EN[k] || [];
    if (en.length > d[k].length) errore('lezioni', `L_EN.${k} ha ${en.length} voci ma ${k} ne ha ${d[k].length}: una traduzione in più sposta tutte le altre`);
  }
} catch (e) {
  errore('lezioni', `lezioni.js non si esegue: ${e.message}`);
}

/* ── 6. Dati strutturati (JSON-LD) validi ──────────────────────────────── */
for (const f of PAGINE) {
  let n = 0;
  for (const m of leggi(f).matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    n++;
    try { JSON.parse(m[1]); } catch (e) { errore('json-ld', `${f}, blocco ${n}: JSON non valido (${e.message})`); }
  }
}

/* ── 7. La sitemap elenca solo pagine che esistono ─────────────────────── */
for (const m of leggi('sitemap.xml').matchAll(/<loc>https:\/\/scuolacontattati\.com\/([^<]*)<\/loc>/g)) {
  const f = m[1] === '' || m[1].endsWith('/') ? m[1] + 'index.html' : m[1];
  if (!esiste(f)) errore('sitemap', `sitemap.xml elenca /${m[1]}, che non esiste`);
}

/* ── 8. Le pagine proprie hanno lo stesso menu e gli stessi ?v= della home ──
   Libro, Ispirazioni, Giochi, Argomenti ed Enneagramma copiano barra e footer della home: una voce di
   menu aggiunta solo in index.html, o un ?v= aggiornato solo lì, le lascerebbe
   indietro in silenzio. */
const SOTTOPAGINE = ['libro', 'ispirazioni', 'giochi', 'argomenti', 'enneagramma'];
const vociMenu = f => [...(leggi(f).match(/<nav class="barra[\s\S]*?<\/nav>/) || [''])[0].replace(/<svg[\s\S]*?<\/svg>/g, '')
  .matchAll(/<(?:a|summary|span)\b[^>]*>([^<]+)/g)].map(m => m[1].trim()).filter(Boolean).join(' · ');
for (const [home, pre] of [['index.html', ''], ['en/index.html', 'en/']]) {
  const menuHome = vociMenu(home);
  if (!menuHome) errore('pagine', `${home}: non trovo la barra in alto (<nav class="barra">)`);
  const vHome = versioniInPagina(home);
  for (const slug of SOTTOPAGINE) {
    const f = pre + slug + '/index.html';
    if (!esiste(f)) { errore('pagine', `${f} non esiste ma la home ci rimanda`); continue; }
    if (/class="nav-logo" href="#"/.test(leggi(f))) errore('pagine', `${f}: il logo in alto punta a "#", cioè alla pagina stessa, invece che alla home`);
    const m = vociMenu(f);
    if (m !== menuHome) errore('pagine', `${f}: il menu non coincide con ${home}\n    home:   ${menuHome}\n    pagina: ${m}`);
    const vPag = versioniInPagina(f);
    for (const file of ['style.css', 'app.js']) {
      if (vPag[file] && vHome[file] && vPag[file] !== vHome[file]) errore('pagine', `${f} carica ${file}?v=${vPag[file]}, la home ?v=${vHome[file]}`);
    }
  }
}

/* ── 9. Graffe bilanciate nei fogli di stile ─────────────────────────────── */
/* Una graffa di chiusura in più non dà errore da nessuna parte: il browser
   scarta in silenzio la regola che viene dopo. Nel novembre 2026, tolta
   un'animazione, ne è rimasta una e il fondo del tema chiaro è sparito. */
for (const css of ['style.css', 'test/test.css', 'argomenti/argomenti.css', 'enneagramma/enneagramma.css', 'libro/libro.css', 'giochi/styles.css', 'il-cammino-alchimista/rpg.css']) {
  if (!esiste(css)) continue;
  const t = leggi(css).replace(/\/\*[\s\S]*?\*\//g, m => m.replace(/[^\n]/g, ' ')).replace(/"[^"\n]*"|'[^'\n]*'/g, '""');
  let prof = 0, riga = 1;
  for (const ch of t) {
    if (ch === '\n') riga++;
    else if (ch === '{') prof++;
    else if (ch === '}' && --prof < 0) { errore('css', `${css}, riga ${riga}: una graffa di chiusura in più (la regola che segue viene scartata dal browser)`); prof = 0; }
  }
  if (prof > 0) errore('css', `${css}: ${prof} graffe aperte e mai chiuse`);
}

/* ── 10. Le due lingue hanno gli stessi elementi nello stesso ordine ─────────
   Toccando IT o EN il testo si trasforma sul posto (lingua.js): le due pagine
   si riconoscono blocco per blocco dalla posizione, quindi un elemento aggiunto
   in una lingua sola sfasa quelli che seguono. */
{
  const scheletro = f => {
    const t = leggi(f);
    const corpo = t.slice(t.indexOf('<body'))
      .replace(/<!--[\s\S]*?-->|<(script|style|svg|noscript)\b[\s\S]*?<\/\1>/g, m => m.replace(/[^\n]/g, ' '));
    let riga = t.slice(0, t.indexOf('<body')).split('\n').length, da = 0;
    return [...corpo.matchAll(/<([a-z][a-z0-9]*)\b(?:[^>"]|"[^"]*")*>/g)].map(m => {
      riga += corpo.slice(da, m.index).split('\n').length - 1; da = m.index;
      const id = (m[0].match(/\sid="([^"]+)"/) || [])[1];
      return { nome: m[1] + (id ? '#' + id : ''), riga };
    });
  };
  for (const f of pagineDaControllare) {
    if (f.startsWith('en/') || !leggi(f).includes('id="sc-lingua"')) continue;
    const en = 'en/' + f;
    if (!esiste(en) || !leggi(en).includes('id="sc-lingua"')) { errore('lingue', `${f} carica lingua.js, ${en} no: il passaggio di lingua vuole tutte e due`); continue; }
    const A = scheletro(f), B = scheletro(en);
    const i = A.findIndex((a, n) => !B[n] || a.nome !== B[n].nome);
    if (i >= 0 || A.length !== B.length) {
      const a = A[i < 0 ? B.length - 1 : i], b = B[i < 0 ? A.length - 1 : i];
      errore('lingue', `${f} e ${en} non hanno gli stessi elementi: la prima differenza è <${a ? a.nome : '…'}> (riga ${a ? a.riga : '?'}) contro <${b ? b.nome : '…'}> (riga ${b ? b.riga : '?'})`);
    }
  }
}

/* ── 11. I fili (data/fili.js) uniscono temi che esistono ────────────────────
   Un tema corretto in lezioni.js e non qui uscirebbe dal suo filo in silenzio. */
try {
  const ctx = { window: {} };
  vm.createContext(ctx);
  vm.runInContext(leggi('lezioni.js') + '\n' + leggi('data/fili.js') + '\n;this.__anni=[L1,L2,L3,L4,L5,L6,L7];', ctx);
  const temi = new Set(ctx.__anni.flatMap((L, a) => L.flatMap((l, i) => (l.temi || []).map(t => `${a + 1}-${i + 1} ${t}`))));
  const visti = {};
  for (const [it, en, elenco] of ctx.window.SC_FILI) {
    if (!it || !en) errore('fili', `«${it || en}» ha il nome in una lingua sola`);
    for (const t of elenco) {
      if (!temi.has(t)) errore('fili', `«${it}» cita «${t}», che in lezioni.js non c'è: il testo deve essere identico`);
      if (visti[t]) errore('fili', `«${t}» sta in due fili, «${visti[t]}» e «${it}»: deve stare in uno solo`);
      visti[t] = it;
    }
    if (new Set(elenco.map(t => t[0])).size < 2) errore('fili', `«${it}» non esce da un anno solo`);
  }
} catch (e) {
  errore('fili', `data/fili.js non si esegue: ${e.message}`);
}

/* ── 12. Il libro da sfogliare ha ogni testo nelle due lingue ────────────────
   In libro/testi.js l'inglese sta accanto all'italiano: se ne manca uno, la
   pagina inglese scriverebbe «undefined» o mostrerebbe l'italiano. */
try {
  const frasi = lang => {
    const ctx = { window: {}, document: { documentElement: { lang } } }, out = [];
    vm.createContext(ctx);
    vm.runInContext(leggi('libro/testi.js'), ctx);
    (function giro(v, dove) {
      if (typeof v === 'string') v.split(/<[^>]+>/).filter(x => x.trim()).forEach(x => out.push({ dove, testo: x.trim() }));
      else if (v && typeof v === 'object') for (const k of Object.keys(v)) giro(v[k], dove ? `${dove}.${k}` : k);
      else if (v === undefined) out.push({ dove, testo: 'undefined' });
    })(ctx.window.SC_LIBRO, '');
    return out;
  };
  const it = frasi('it'), en = frasi('en');
  if (it.length !== en.length) errore('libro', `libro/testi.js ha ${it.length} frasi in italiano e ${en.length} in inglese`);
  it.forEach((x, i) => {
    const y = en[i];
    if (x.testo === 'undefined' || (y && y.testo === 'undefined')) errore('libro', `libro/testi.js, ${x.dove}: un testo manca in una lingua (vicino a «${x.testo.slice(0, 50)}»)`);
    else if (y && x.dove.startsWith('capitoli') && x.testo === y.testo && x.testo.split(' ').length > 3) errore('libro', `libro/testi.js, ${x.dove}: «${x.testo.slice(0, 50)}» è uguale nelle due lingue`);
  });
} catch (e) {
  errore('libro', `libro/testi.js non si esegue: ${e.message}`);
}

/* ── Esito ─────────────────────────────────────────────────────────────── */
for (const a of avvisi) console.log('avviso  ' + a);
for (const e of errori) console.log('ERRORE  ' + e);
if (errori.length) {
  console.log(`\n${errori.length} errori${avvisi.length ? `, ${avvisi.length} avvisi` : ''}.`);
  process.exit(1);
}
console.log(`Tutto in ordine${avvisi.length ? ` (${avvisi.length} avvisi)` : ''}: ${pagineDaControllare.length} pagine controllate${BASE ? `, confronto con ${BASE}` : ''}.`);
