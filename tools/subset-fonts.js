/* ==========================================================================
   JSU — subset the Devanagari fonts to the characters the site uses.
     node tools/subset-fonts.js
   Scans every .html page and every js/*.js file for Devanagari, adds
   Devanagari digits, common marks and basic punctuation, then runs fontTools
   (pyftsubset) on the FULL fonts in assets/fonts/full/ and writes the subsets
   over assets/fonts/<name>-devanagari.woff2.
   Needs: Python with fontTools and brotli  (pip install fonttools brotli)
   Re-run after any change to Marathi copy, or Marathi text may fall back to
   a system font for the new characters.
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');
const { execFileSync } = require('child_process');

const ROOT = path.resolve(__dirname, '..');
const FONTS = ['anek-devanagari-devanagari', 'tiro-devanagari-marathi-devanagari'];
const PY = process.env.PYTHON || 'python';

const files = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html')).map((f) => path.join(ROOT, f))
  .concat(fs.readdirSync(path.join(ROOT, 'js')).filter((f) => f.endsWith('.js')).map((f) => path.join(ROOT, 'js', f)))
  .concat([path.join(ROOT, 'tools', 'og-template.html')]);
const used = new Set();
files.forEach((f) => {
  for (const ch of fs.readFileSync(f, 'utf8')) {
    const c = ch.codePointAt(0);
    if (c >= 0x0900 && c <= 0x097F) used.add(c);
  }
});
// always keep: Devanagari digits, danda/double danda, nukta, virama, anusvara, candrabindu, visarga, avagraha
[...Array(10).keys()].forEach((i) => used.add(0x0966 + i));
[0x0964, 0x0965, 0x093C, 0x094D, 0x0901, 0x0902, 0x0903, 0x093D].forEach((c) => used.add(c));
const hex = [...used].sort((a, b) => a - b).map((c) => 'U+' + c.toString(16).toUpperCase().padStart(4, '0'));
// plus ZWJ/ZWNJ, dotted circle, rupee, basic Latin punctuation and space
const unicodes = hex.concat(['U+200C', 'U+200D', 'U+25CC', 'U+20B9', 'U+0020-002F', 'U+003A-0040', 'U+00A0']).join(',');
console.log('Devanagari characters in use:', used.size);

FONTS.forEach((name) => {
  const full = path.join(ROOT, 'assets', 'fonts', 'full', name + '.woff2');
  const out = path.join(ROOT, 'assets', 'fonts', name + '.woff2');
  if (!fs.existsSync(full)) throw new Error('missing full font: ' + full);
  execFileSync(PY, ['-m', 'fontTools.subset', full, '--unicodes=' + unicodes, '--layout-features=*', '--flavor=woff2', '--output-file=' + out], { stdio: 'inherit' });
  console.log(name, Math.round(fs.statSync(full).size / 1024) + ' KB →', Math.round(fs.statSync(out).size / 1024) + ' KB');
});
