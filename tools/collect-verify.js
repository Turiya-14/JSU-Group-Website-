/* Builds docs/client-review.html: the printable pack for the client meeting.
   Usage (from the site root): node tools/collect-verify.js
   1. Pending verification: every element with data-verify="pending" on the
      public pages, numbered, with page, section, current text and the note,
      plus an empty column for the confirmed or corrected text.
   2. Media needed: the priority shot list from docs/media-needed.md.
   3. Decisions for the client.
   Node, no dependencies. Re-run after any copy change.                       */
'use strict';
const fs = require('fs');
const path = require('path');

const PAGES = ['index.html', 'about.html', 'leadership.html', 'services.html', 'projects.html', 'gallery.html', 'contact.html'];
const TITLES = { 'index.html': 'Home', 'about.html': 'About', 'leadership.html': 'Leadership', 'services.html': 'Services', 'projects.html': 'Projects', 'gallery.html': 'Gallery', 'contact.html': 'Contact' };

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const decode = (s) => s.replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&#39;|&rsquo;/g, '’');

function elementAt(html, start) {   // the element whose opening tag starts at `start`, through its matching close
  const tag = html.slice(start + 1).match(/^[a-zA-Z0-9]+/)[0];
  const open = html.indexOf('>', start);
  if (html[open - 1] === '/' || /^(img|input|br|hr|source)$/i.test(tag)) return html.slice(start, open + 1);
  const re = new RegExp('<' + tag + '[\\s>]|</' + tag + '>', 'g');
  re.lastIndex = start;
  let depth = 0, m;
  while ((m = re.exec(html))) {
    depth += m[0][1] === '/' ? -1 : 1;
    if (depth === 0) return html.slice(start, m.index + m[0].length);
  }
  return html.slice(start, open + 1);
}
const textOf = (el) => decode(el.replace(/<(script|style|svg)[\s\S]*?<\/\1>/g, ' ').replace(/<[^>]+>/g, ' ')).replace(/\s+/g, ' ').trim();

// the section an item sits in, named by its heading (aria-labelledby), as the client sees it
function sectionName(html, pos) {
  const before = html.slice(0, pos);
  const tags = [...before.matchAll(/<(section|header|footer)\b[^>]*>/g)]
    .filter((m) => m[1] === 'section' || /page-hero|site-footer/.test(m[0]));
  const m = tags[tags.length - 1];
  if (!m) return 'Page';
  if (m[1] === 'footer') return 'Footer';
  const lab = (m[0].match(/aria-labelledby="([^"]+)"/) || [])[1];
  if (lab) {
    const at = html.search(new RegExp('<[a-zA-Z0-9]+\\b[^>]*\\bid="' + lab + '"'));
    if (at >= 0) {
      const t = textOf(elementAt(html, at));
      if (t) return (m[1] === 'header' ? 'Page header: ' : '') + (t.length > 60 ? t.slice(0, 57) + '…' : t);
    }
  }
  return m[1] === 'header' ? 'Page header' : '';
}

const items = [];
for (const page of PAGES) {
  if (!fs.existsSync(page)) continue;
  let html = fs.readFileSync(page, 'utf8');
  html = html.replace(/<!--[\s\S]*?-->/g, (c) => ' '.repeat(c.length));   // keep positions
  const re = /<[a-zA-Z0-9]+\b[^>]*data-verify="pending"[^>]*>/g;
  let m;
  while ((m = re.exec(html))) {
    const el = elementAt(html, m.index);
    const note = (m[0].match(/data-verify-note="([^"]*)"/) || [])[1] || '';
    let text = textOf(el);
    if (!text) { const alt = m[0].match(/aria-label="([^"]*)"/); text = alt ? decode(alt[1]) : '(visual element)'; }
    if (text.length > 220) text = text.slice(0, 217) + '…';
    items.push({ page, section: sectionName(html, m.index), text, note: decode(note) });
  }
}

// the footer is the same on every page: list its items once, under "Every page".
// Elsewhere collapse repeats of the same fact on the same page.
const seen = new Set();
const rows = items
  .map((it) => (it.section === 'Footer' ? Object.assign({}, it, { page: '*' }) : it))
  .filter((it) => { const k = it.page + '|' + it.text + '|' + it.note; if (seen.has(k)) return false; seen.add(k); return true; });
TITLES['*'] = 'Every page';
rows.sort((a, b) => (a.page === '*') - (b.page === '*'));   // stable: page order, footer last

// media: the priority shot list
const media = fs.readFileSync('docs/media-needed.md', 'utf8');
const pri = (media.split('## Priority shot list')[1] || '').split('\n## ')[0];
const shots = [...pri.matchAll(/^\s*\d+\.\s+(.*)$/gm)].map((m) => m[1].replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>').replace(/`([^`]*)`/g, '<code>$1</code>'));

const decisions = [
  ['Legal name', 'LLP (the content) or Pvt. Ltd. (the office signboard)? It appears in About, the information board, the contact plate and the footer.'],
  ['Team tagline', 'आम्ही मावळे, JSU चे मावळे, or आम्ही JSU चे मावळे (now used)? English: "We are the Mavle of JSU."'],
  ['Six Forts heading', '"Six forts. Six departments." (JSU\'s own wording, now used) or "Six forts. Six divisions."?'],
  ['WhatsApp', 'Is +91 92737 37373 on WhatsApp, and should enquiries go to it?'],
  ['Type pairing', 'Option A ("Made in Mumbai") is live. Compare B and C on <code>type-test.html</code>.'],
  ['Footer sign-off', 'Keep "जय भवानी, जय शिवाजी" at the foot of every page?'],
  ['Values in Marathi', 'Confirm the Marathi translations in the values ledger (About page).'],
  ['Logo masters', 'Please send the designer\'s vector masters (AI/EPS/CDR/PDF). The site uses clean copies of the sticker files until then.'],
];

const today = new Date().toISOString().slice(0, 10);
const out = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>Client review pack — JSU | The Jagtap Group website</title>
<link rel="stylesheet" href="../css/tokens.css">
<style>
  @page { size: A4; margin: 16mm 14mm; }
  body { margin: 0; background: var(--stone); color: var(--ink); font-family: var(--font-body); font-size: 15px; line-height: 1.5; }
  main { max-width: 1040px; margin: 0 auto; padding: 48px 32px 64px; }
  .head { display: flex; align-items: center; gap: 24px; padding-bottom: 24px; border-bottom: 2px solid var(--navy); }
  .head img { width: 236px; height: 56px; }
  h1 { font-family: var(--font-display); font-weight: 700; font-stretch: 87.5%; font-size: 34px; line-height: 1.05; color: var(--navy); margin: 0; }
  .meta { margin-top: 6px; font-family: var(--font-ui); font-size: 13px; color: var(--ink-70); }
  h2 { margin: 40px 0 12px; font-family: var(--font-display); font-weight: 700; font-stretch: 87.5%; font-size: 24px; color: var(--navy); break-after: avoid; }
  p.lede { margin: 0 0 12px; color: var(--ink-70); max-width: 70ch; }
  table { width: 100%; border-collapse: collapse; font-size: 13px; }
  th, td { text-align: left; vertical-align: top; padding: 8px 8px 7px; border-bottom: 1px solid rgb(14 72 119 / 0.22); }
  th { font-family: var(--font-ui); font-weight: 600; font-size: 12px; color: var(--navy); border-bottom: 1.5px solid var(--navy); }
  td.n { width: 28px; font-family: var(--font-ui); color: var(--ink-70); }
  td.pg { width: 110px; font-family: var(--font-ui); }
  td.blank { width: 28%; }
  tr { break-inside: avoid; }
  .note { display: block; margin-top: 3px; font-style: italic; color: var(--saffron-ink); }
  ol.shots { margin: 0; padding-left: 22px; }
  ol.shots li { margin: 4px 0; }
  dl.dec { margin: 0; display: grid; grid-template-columns: 170px 1fr 30%; border-top: 1.5px solid var(--navy); }
  dl.dec > * { padding: 8px; border-bottom: 1px solid rgb(14 72 119 / 0.22); margin: 0; }
  dl.dec dt { font-family: var(--font-ui); font-weight: 600; color: var(--navy); }
  [lang="mr"] { font-family: var(--font-mr); }
  code { font-family: ui-monospace, Consolas, monospace; font-size: 0.9em; }
  @media print { body { background: #fff; } main { padding: 0; } }
</style>
</head>
<body>
<main>
  <div class="head">
    <img src="../assets/brand/web/jsu-lockup-horizontal.svg" alt="JSU, The Jagtap Group" width="236" height="56">
    <div><h1>Website review pack</h1><p class="meta">jsugroup.in, generated ${today} by <code>tools/collect-verify.js</code>. Open any page with <code>?review</code> to see these items outlined.</p></div>
  </div>

  <h2>1. Facts pending verification (${rows.length})</h2>
  <p class="lede">Each item is on the site now, marked for confirmation. Please confirm it or write the corrected text.</p>
  <table>
    <thead><tr><th>#</th><th>Page</th><th>Section</th><th>Current text</th><th>Confirmed / corrected text</th></tr></thead>
    <tbody>
${rows.map((r, i) => `      <tr><td class="n">${i + 1}</td><td class="pg">${TITLES[r.page]}</td><td>${esc(r.section)}</td><td>${esc(r.text)}${r.note ? `<span class="note">${esc(r.note)}</span>` : ''}</td><td class="blank"></td></tr>`).join('\n')}
    </tbody>
  </table>

  <h2>2. Media needed</h2>
  <p class="lede">In priority order. Full specs in <code>docs/media-needed.md</code>.</p>
  <ol class="shots">
${shots.map((s) => `    <li>${s}</li>`).join('\n')}
  </ol>

  <h2>3. Decisions for the client</h2>
  <dl class="dec">
${decisions.map(([k, v]) => `    <dt>${k}</dt><dd>${v}</dd><dd></dd>`).join('\n')}
  </dl>
</main>
</body>
</html>
`;
fs.writeFileSync(path.join('docs', 'client-review.html'), out);
console.log('docs/client-review.html:', rows.length, 'pending items from', PAGES.length, 'pages;', shots.length, 'shots;', decisions.length, 'decisions');
const per = {}; rows.forEach((r) => { per[r.page] = (per[r.page] || 0) + 1; });
console.log(per);
