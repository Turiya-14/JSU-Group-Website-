/* Clean web exports of the JSU logo (Prompt 09, C9). Node, no dependencies.
   Usage (from the site root): node tools/clean-logos.js

   Reads the client's masters in assets/brand/ (never modified) and writes
   clean web copies, with the same file names, to assets/brand/web/, plus the
   new one-line lockups. The site uses the web copies. What changes, and only this:
   - the sticker outlines go: every stroke-only path, and the stroke on every
     filled path (navy/white 1-unit outlines round each letter and the J's
     colour pieces, and 3.8-unit ones round hidden mark copies), so the
     wordmark is solid fill only;
   - hidden copies of the mark inside the wordmark (outside its viewBox) go;
   - the C2PA metadata block is dropped from the web copies (kept in the masters);
   - the horizontal lockups get a whole-pixel viewBox (236 × 56, the artwork
     ends at x ≈ 235.4, so nothing is cut).
   Colours, shapes and positions are untouched.                               */
'use strict';
const fs = require('fs');
const path = require('path');
const SRC = path.join('assets', 'brand');
const OUT = path.join('assets', 'brand', 'web');
fs.mkdirSync(OUT, { recursive: true });

function firstY(el) {
  const m = el.match(/d="M ([-\d.]+) ([-\d.]+)/);
  if (!m) return Infinity;
  const t = el.match(/transform="matrix\(1, 0, 0, -1, ([-\d.]+), ([-\d.]+)\)"/);
  return t ? parseFloat(t[2]) - parseFloat(m[2]) : parseFloat(m[2]);
}

function clean(svg) {
  svg = svg.replace(/<metadata>[\s\S]*?<\/metadata>/g, '');
  svg = svg.replace(/ xmlns:c2pa="[^"]*"/, '');
  // stroke-only paths: the sticker outlines
  svg = svg.replace(/<path fill="none"[^>]*\/>\s*/g, '');
  // strokes on filled paths
  svg = svg.replace(/<path [^>]*\/>/g, (p) => p.replace(/ stroke(-width|-linecap|-linejoin|-opacity|-miterlimit)?="[^"]*"/g, ''));
  // hidden mark copies inside a wordmark block (y above the wordmark band)
  svg = svg.replace(/(<svg [^>]*viewBox="10 114\.5 124\.2 25\.3"[^>]*>)([\s\S]*?)(<\/svg>)/g, (all, open, body, close) => {
    // leave the glyph definitions alone (they sit near y = 0 in their own space)
    const cut = body.lastIndexOf('</defs>');
    const head = cut < 0 ? '' : body.slice(0, cut + 7);
    const rest = cut < 0 ? body : body.slice(cut + 7);
    const kept = rest.replace(/<path [^>]*\/>\s*/g, (p) => (firstY(p) < 112 ? '' : p));
    return open + head + kept + close;
  });
  return svg.replace(/\n{3,}/g, '\n\n');
}

const files = ['jsu-lockup-horizontal.svg', 'jsu-lockup-horizontal-light.svg', 'jsu-wordmark.svg', 'jsu-wordmark-light.svg', 'jsu-logo-full.svg', 'jsu-mark.svg'];
const cleaned = {};
for (const f of files) {
  let s = clean(fs.readFileSync(path.join(SRC, f), 'utf8'));
  if (f.startsWith('jsu-lockup-horizontal')) {
    s = s.replace('width="236.91" height="56" viewBox="0 0 236.91 56"', 'width="236" height="56" viewBox="0 0 236 56"');
  }
  cleaned[f] = s;
  fs.writeFileSync(path.join(OUT, f), s);
  console.log(f.padEnd(34), (fs.statSync(path.join(SRC, f)).size / 1024).toFixed(1) + ' KB ->', (s.length / 1024).toFixed(1) + ' KB');
}

/* One-line lockups: the mark plus only "JAY SHIVRAY UDYOG", 264 × 44
   (renders at 40px tall as exactly 240 × 40). Built from the cleaned
   horizontal lockup's own two parts: the mark block and the wordmark block,
   the latter cropped to the name line.                                     */
for (const [src, out] of [['jsu-lockup-horizontal.svg', 'jsu-lockup-oneline.svg'], ['jsu-lockup-horizontal-light.svg', 'jsu-lockup-oneline-light.svg']]) {
  const s = cleaned[src];
  const blocks = s.match(/<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" viewBox="[^"]*">[\s\S]*?<\/svg>/g);
  const mark = blocks[0].replace(/<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*"/, '<svg x="0" y="0" width="44" height="44"');
  // name line: x 10.6–133.5, y 114.9–128.3 in wordmark units; fitted into 208 wide
  const vb = [10.6, 114.9, 122.9, 13.4], w = 208, h = +(13.4 * w / 122.9).toFixed(2);
  const name = blocks[1].replace(/<svg x="[^"]*" y="[^"]*" width="[^"]*" height="[^"]*" viewBox="[^"]*">/,
    `<svg x="56" y="${((44 - h) / 2).toFixed(2)}" width="${w}" height="${h}" viewBox="${vb.join(' ')}">`);
  const one = '<?xml version="1.0" encoding="UTF-8"?>\n'
    + '<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="264" height="44" viewBox="0 0 264 44">\n'
    + mark + '\n' + name + '\n</svg>\n';
  fs.writeFileSync(path.join(OUT, out), one);
  console.log(out.padEnd(34), 'new', (one.length / 1024).toFixed(1) + ' KB');
}
