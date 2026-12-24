#!/usr/bin/env node
/* Rifà og-image.jpg e og-image-en.jpg, le immagini dei link condivisi, da
   og-image.html. Poi si alza a mano il ?v= dell'immagine nelle pagine. */
const path = require('path'), fs = require('fs');
const { chromium } = require('playwright');
const SITO = path.join(__dirname, '..');

(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1600, height: 840 } });
  await p.goto('file://' + path.join(SITO, 'og-image.html'));
  for (const f of ['og-image.jpg', 'og-image-en.jpg']) {
    if (f.includes('-en')) await p.evaluate(() => { const m = document.getElementById('motto'); m.textContent = m.dataset.en; });
    await p.evaluate(() => document.fonts.ready);
    await p.screenshot({ path: path.join(SITO, f), type: 'jpeg', quality: 90 });
    console.log(f, Math.round(fs.statSync(path.join(SITO, f)).size / 1024) + ' KB');
  }
  await b.close();
})();
