#!/usr/bin/env node
/* Dopo un push su main: aspetta che il sito online sia quello del repository.
   Per circa un minuto Cloudflare risponde con pagine vecchie e nuove mescolate,
   e le prove fatte in quel momento danno errori che non ci sono.

   node scripts/online.js [pagina.html…]     (senza nomi: le quattordici pagine principali) */
const { execFile } = require('child_process'), fs = require('fs'), path = require('path');
const R = path.join(__dirname, '..'), SITO = 'https://scuolacontattati.com/';
const PAGINE = process.argv.length > 2 ? process.argv.slice(2) : ['', 'libro/', 'ispirazioni/', 'giochi/', 'argomenti/', 'enneagramma/'].flatMap(x => [x + 'index.html', 'en/' + x + 'index.html']).concat('privacy.html', 'en/privacy.html');
// Cloudflare nasconde gli indirizzi email e aggiunge lo script che li rimostra: da non contare
const righe = t => t.replace(/<script[^>]*email-decode[^>]*><\/script>/g, '')
  .replace(/<a href="(mailto:[^"]*|\/cdn-cgi\/l\/email-protection[^"]*)"[^>]*>.*?<\/a>/g, 'EMAIL').trim();
const prendi = f => new Promise(ok => execFile('curl', ['-s', '-L', '--max-time', '10', SITO + f.replace(/(index)?\.html$/, '')], { maxBuffer: 1e8 }, (e, t) => ok(t || '')));
(async () => {
  const fine = Date.now() + 110000; let bene = 0;
  while (Date.now() < fine) {
    const indietro = {};
    await Promise.all(PAGINE.flatMap(f => [1, 2, 3, 4].map(async () => { if (righe(await prendi(f)) !== righe(fs.readFileSync(path.join(R, f), 'utf8'))) indietro[f] = (indietro[f] || 0) + 1; })));
    const v = Object.entries(indietro).map(([f, n]) => `${f} ${n}/4`);
    console.log(v.length ? 'Ancora diverse: ' + v.join(', ') : 'Tutte uguali al repository.');
    bene = v.length ? 0 : bene + 1;
    if (bene === 2) return;
    await new Promise(r => setTimeout(r, 5000));
  }
  console.error('Dopo due minuti il sito non coincide ancora con il repository.'); process.exit(1);
})();
