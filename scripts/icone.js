#!/usr/bin/env node
/* Rifà tutte le icone del sito: favicon.svg, favicon.ico, favicon-16/32.png,
   apple-touch-icon.png, icon-192/512.png e icon-maskable-192/512.png.
   Il disegno sta qui: le proporzioni della stella, i colori e lo yin-yang
   vengono dal logo della Scuola. Poi si lancia node scripts/versione.js.

   Chrome, se trova favicon.ico, usa quello e non l'SVG (provato il 24 dicembre
   2026): per questo le misure piccole sono curate lì dentro. Prende solo quelle da
   16 e da 32, e su uno schermo al 150% rimpicciolisce la seconda. */
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const SITO = path.join(__dirname, '..');

/* Prugna e blu del logo, schiariti: quelli veri sulle schede scure sparivano */
const PRUGNA = '#c9559a', BLU = '#6567d6';
const BORDO = '#d9b6c8', FILO = '#a8748a', NERO = '#0d0b1a', BIANCO = '#fff';
const RAGGIO = 29.4;   // della stella nelle icone grandi, su un disegno di 64

const n = x => +x.toFixed(3);
const punto = (r, gradi) => { const a = gradi * Math.PI / 180; return `${n(32 + r * Math.sin(a))},${n(32 - r * Math.cos(a))}`; };
const triangolo = (r, gira) => [0, 120, 240].map(a => punto(r, a + gira)).join(' ');
const contorno = Array.from({ length: 12 }, (_, i) => punto(i % 2 ? RAGGIO / Math.sqrt(3) : RAGGIO, i * 30)).join(' ');

/* Il bianco a sinistra e il puntino nero in alto, come nel logo */
function yinYang(r, bordo, puntino) {
  const m = r / 2;
  return `<g transform="translate(32 32)"><circle r="${n(r + bordo)}" fill="${NERO}"/>` +
    `<path fill="${BIANCO}" d="M0-${r}A${r} ${r} 0 0 0 0 ${r}A${m} ${m} 0 0 1 0 0A${m} ${m} 0 0 0 0-${r}Z"/>` +
    (puntino ? `<g class="p"><circle cy="-${m}" r="${puntino}" fill="${NERO}"/><circle cy="${m}" r="${puntino}" fill="${BIANCO}"/></g>` : '') + '</g>';
}

/* Il triangolo che sale sta davanti a quello che scende */
const stella = (raggio, giu, su, filo = '') =>
  `<polygon points="${triangolo(raggio, 180)}" fill="${giu}"/>${filo}<polygon points="${triangolo(raggio, 0)}" fill="${su}"/>`;

const svg = dentro => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">${dentro}</svg>`;
/* Raggi 32 e 16: i lati orizzontali e il cerchio cadono sul bordo di un pixel a
   16, 24, 32 e 48. Con altre misure si sfocano */
const piccola = puntino => stella(32, PRUGNA, BLU) + yinYang(16, 0, puntino);
const grande = '<defs>' +
  '<linearGradient id="n" x2="0" y2="1"><stop stop-color="#814766"/><stop offset=".34" stop-color="#3a3468"/><stop offset="1" stop-color="#1b2150"/></linearGradient>' +
  '<linearGradient id="p"><stop stop-color="#4a1d48"/><stop offset="1" stop-color="#7d2f66"/></linearGradient></defs>' +
  `<polygon points="${contorno}" fill="${BORDO}" stroke="${BORDO}" stroke-width="1.4" stroke-linejoin="round"/>` +
  stella(RAGGIO, 'url(#p)', 'url(#n)', `<polygon points="${triangolo(23.6, 180)}" fill="none" stroke="${FILO}" stroke-width=".9"/>`) +
  yinYang(14, .6, 2.4);
/* Fondo pieno fino ai bordi: gli angoli li taglia il telefono */
const suFondo = scala => svg(`<rect width="64" height="64" fill="${NERO}"/><g transform="translate(32 32) scale(${scala}) translate(-32 -32)">${grande}</g>`);

const SEDICI = svg(piccola(0)), TRENTADUE = svg(piccola(3.3));
/* A 16px i puntini diventano una macchia: Firefox usa l'SVG, e lì spariscono da soli.
   La media query conta i pixel dello schermo: al 150% l'icona è larga 24 e li ha */
const FAVICON = svg('<style>@media(max-width:20px){.p{display:none}}</style>' + piccola(3.3));

/* Un .ico è un indice seguito dai PNG, uno per misura */
function ico(immagini) {
  const testa = Buffer.alloc(6 + 16 * immagini.length);
  testa.writeUInt16LE(1, 2);
  testa.writeUInt16LE(immagini.length, 4);
  let inizio = testa.length;
  immagini.forEach(({ lato, png }, i) => {
    const p = 6 + 16 * i;
    testa.writeUInt8(lato, p);
    testa.writeUInt8(lato, p + 1);
    testa.writeUInt16LE(1, p + 4);
    testa.writeUInt16LE(32, p + 6);
    testa.writeUInt32LE(png.length, p + 8);
    testa.writeUInt32LE(inizio, p + 12);
    inizio += png.length;
  });
  return Buffer.concat([testa, ...immagini.map(x => x.png)]);
}

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 512, height: 512 } });
  const png = async (disegno, lato) => {
    await p.setContent(`<body style="margin:0"><img width="${lato}" height="${lato}" style="display:block" src="data:image/svg+xml;base64,${Buffer.from(disegno).toString('base64')}">`);
    await p.evaluate(() => document.images[0].decode());
    return p.screenshot({ clip: { x: 0, y: 0, width: lato, height: lato }, omitBackground: true });
  };
  const scrivi = (f, dati) => { fs.writeFileSync(path.join(SITO, f), dati); console.log(f, dati.length + ' byte'); };

  const p16 = await png(SEDICI, 16), p32 = await png(TRENTADUE, 32), p48 = await png(TRENTADUE, 48);
  scrivi('favicon.svg', FAVICON + '\n');
  scrivi('favicon-16.png', p16);
  scrivi('favicon-32.png', p32);
  scrivi('favicon.ico', ico([{ lato: 16, png: p16 }, { lato: 32, png: p32 }, { lato: 48, png: p48 }]));
  scrivi('apple-touch-icon.png', await png(suFondo(.92), 180));
  for (const lato of [192, 512]) {
    scrivi(`icon-${lato}.png`, await png(svg(grande), lato));
    // Certi telefoni mostrano solo i due terzi centrali (visto su un Pixel 9 con
    // GrapheneOS): la stella ci sta intera, con un po' d'aria attorno
    scrivi(`icon-maskable-${lato}.png`, await png(suFondo(.64), lato));
  }
  await b.close();
})();
