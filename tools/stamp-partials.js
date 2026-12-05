/* ==========================================================================
   JSU — stamp the shared nav and footer into every page (Node, no deps).
     node tools/stamp-partials.js
   Replaces whatever sits between these markers in each page:
     <!-- partial:nav -->    … <!-- /partial:nav -->      ← partials/nav.html
     <!-- partial:footer --> … <!-- /partial:footer -->   ← partials/footer.html
   Per page it also:
   - marks the link to the current page with aria-current="page";
   - rewrites homepage anchors on other pages: "#top" → index.html,
     "#forts" → index.html#forts (unless that page has the id itself);
   - gives inner pages a solid header from the start (no dark hero there).
   Pages stay plain static HTML: no runtime include, works from file://.
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');

const ROOT = path.resolve(__dirname, '..');
const PARTS = ['nav', 'footer'];

function idsOutsidePartials(html) {
  let rest = html;
  PARTS.forEach((p) => {
    const a = rest.indexOf('<!-- partial:' + p + ' -->');
    const b = rest.indexOf('<!-- /partial:' + p + ' -->');
    if (a !== -1 && b !== -1) rest = rest.slice(0, a) + rest.slice(b);
  });
  return new Set([...rest.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]));
}

function adapt(markup, page, ids, part) {
  const home = page === 'index.html';
  let out = markup.replace(/href="#([A-Za-z0-9_-]+)"/g, (m, id) => {
    if (id === 'top') return home ? 'href="#top"' : 'href="index.html"';
    if (home || ids.has(id)) return m;
    return 'href="index.html#' + id + '"';
  });
  // the current page
  out = out.replace(new RegExp('(<a [^>]*href="' + page.replace('.', '\\.') + '")', 'g'), '$1 aria-current="page"');
  if (part === 'nav' && !home) {
    out = out.replace('<header class="site-header" data-nav>', '<header class="site-header is-solid" data-nav data-nav-solid>');
  }
  if (part === 'footer' && !home) out = out.replace(/ data-fort-go="\d"/g, '');
  return out;
}

const pages = fs.readdirSync(ROOT).filter((f) => f.endsWith('.html'));
let stamped = 0;
pages.forEach((page) => {
  const file = path.join(ROOT, page);
  let html = fs.readFileSync(file, 'utf8');
  const ids = idsOutsidePartials(html);
  let changed = false;
  PARTS.forEach((part) => {
    const open = '<!-- partial:' + part + ' -->';
    const close = '<!-- /partial:' + part + ' -->';
    const a = html.indexOf(open), b = html.indexOf(close);
    if (a === -1 || b === -1) return;
    let src = fs.readFileSync(path.join(ROOT, 'partials', part + '.html'), 'utf8');
    src = src.replace(/^<!--[\s\S]*?-->\n/, '');               // drop the partial's own note
    const body = adapt(src.replace(/\s+$/, ''), page, ids, part);
    html = html.slice(0, a) + open + '\n' + body + '\n  ' + html.slice(b);
    changed = true;
  });
  if (changed) { fs.writeFileSync(file, html); stamped++; console.log('stamped', page); }
});
console.log(stamped + ' page(s) stamped.');
