/* Builds about, leadership, services, projects and contact pages from the live
   homepage sections (so the content is identical), then the stamp tool adds
   nav and footer.   Usage (from the site root): node tools/build-inner-pages.js . tools/map-data.json          */
'use strict';
const fs = require('fs');
const path = require('path');
const [, , ROOT, MAPJSON] = process.argv;
const R = (f) => fs.readFileSync(path.join(ROOT, f), 'utf8');
const W = (f, s) => fs.writeFileSync(path.join(ROOT, f), s);
const SRC = R('docs/backup/index.before-07.html');   // the full homepage, before condensing
const map = JSON.parse(fs.readFileSync(MAPJSON, 'utf8'));

/* ---- helpers ---------------------------------------------------------------------- */
function balanced(html, start, tag) {   // from an opening tag at `start` to its matching close
  const re = new RegExp('<' + tag + '[\\s>]|</' + tag + '>', 'g');
  re.lastIndex = start;
  let depth = 0, m;
  while ((m = re.exec(html))) {
    depth += m[0][1] === '/' ? -1 : 1;
    if (depth === 0) return html.slice(start, m.index + m[0].length);
  }
  throw new Error('unbalanced ' + tag);
}
function section(id) {
  const i = SRC.indexOf('id="' + id + '"');
  const s = SRC.lastIndexOf('<section', i);
  return '    ' + balanced(SRC, s, 'section');
}
function cut(html, startMarker, tag) {   // remove one balanced element that starts at startMarker
  const s = html.indexOf(startMarker);
  if (s < 0) throw new Error('cut: not found ' + startMarker.slice(0, 50));
  const el = balanced(html, s, tag);
  return [html.slice(0, s) + html.slice(s + el.length), el];
}
function swap(html, startMarker, tag, replacement) {
  const s = html.indexOf(startMarker);
  if (s < 0) throw new Error('swap: not found ' + startMarker.slice(0, 50));
  const el = balanced(html, s, tag);
  return html.slice(0, s) + replacement + html.slice(s + el.length);
}
const must = (html, a, b) => { if (!html.includes(a)) throw new Error('missing: ' + a.slice(0, 60)); return html.replace(a, b); };

/* ---- shared head ---------------------------------------------------------------------- */
const galleryHtml = R('gallery.html');
const headScript = galleryHtml.match(/  <!-- Before first paint[\s\S]*?<\/script>\n/)[0];
const orgLd = SRC.match(/  <script type="application\/ld\+json">[\s\S]*?<\/script>/)[0];
const icons = `  <link rel="icon" href="favicon.svg" type="image/svg+xml">
  <link rel="icon" href="favicon-32.png" type="image/png" sizes="32x32">
  <link rel="apple-touch-icon" href="apple-touch-icon.png">
  <link rel="manifest" href="site.webmanifest">`;

function head(p) {
  const url = 'https://jsugroup.in/' + p.slug;
  const crumbsLd = JSON.stringify({ '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: [
    { '@type': 'ListItem', position: 1, name: 'Home', item: 'https://jsugroup.in/' },
    { '@type': 'ListItem', position: 2, name: p.crumb, item: url }] }, null, 2).replace(/\n/g, '\n  ');
  const css = ['tokens', 'base', 'components', 'footer', 'textures', 'pages'].map((c) => c === 'textures' || c === 'pages' || c === 'footer' ? `css/${c}.css` : `css/${c}.css`)
    .concat(p.css.map((c) => `css/sections/${c}.css`));
  const js = ['vendor/gsap.min', 'vendor/ScrollTrigger.min', 'vendor/SplitText.min', 'vendor/lenis.min', 'utils', 'transitions', 'nav', 'reveal'].concat(p.js, ['footer', 'main']);
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
  <title>${p.title}</title>
  <meta name="description" content="${p.desc}">
  <meta name="theme-color" content="#F2EEE6">
${icons}
  <link rel="canonical" href="${url}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="JSU | The Jagtap Group">
  <meta property="og:title" content="${p.title}">
  <meta property="og:description" content="${p.desc}">
  <meta property="og:url" content="${url}">
  <meta property="og:image" content="https://jsugroup.in/og-image.jpg">
  <meta property="og:image:width" content="1200">
  <meta property="og:image:height" content="630">
  <meta property="og:image:alt" content="JSU, The Jagtap Group: Building infrastructure. Creating opportunities. Transforming tomorrow.">
  <meta property="og:locale" content="en_IN">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${p.title}">
  <meta name="twitter:description" content="${p.desc}">
  <meta name="twitter:image" content="https://jsugroup.in/og-image.jpg">
${orgLd}
  <script type="application/ld+json">
  ${crumbsLd}
  </script>

${headScript}
${css.map((c) => `  <link rel="stylesheet" href="${c}">`).join('\n')}

  <!-- Classic scripts, in dependency order (works from file://) -->
${js.map((j) => `  <script defer src="js/${j}.js"></script>`).join('\n')}
</head>
<body>
  <a class="skip-link" href="#main">Skip to content</a>

  <!-- partial:nav -->
  <!-- /partial:nav -->

  <main id="main">
`;
}
const foot = `  </main>

  <!-- partial:footer -->
  <!-- /partial:footer -->
</body>
</html>
`;

function hero(p) {
  return `    <!-- ======================= PAGE HERO ======================= -->
    <header class="page-hero page-hero--${p.key}" aria-labelledby="page-title">
      <div class="page-hero__tex" aria-hidden="true"></div>
      <div class="page-hero__inner container">
        <div class="fort-sign fort-sign--swing fort-sign--on-light page-hero__sign" aria-hidden="true">
          <span class="fort-sign__rods"></span>
          <div class="fort-sign__plaque"><span class="fort-sign__name">${p.fort[0]}</span><span class="fort-sign__dept">${p.fort[1]}</span></div>
        </div>
        <h1 class="page-hero__title" id="page-title">
          <span class="page-hero__mr" lang="mr" data-mr-reveal>${p.mr}</span>
          <span class="page-hero__en" data-lines-reveal>${p.en}</span>
        </h1>
        <p class="page-hero__intro">${p.intro}</p>
      </div>
    </header>
    <nav class="crumbs" aria-label="Breadcrumb">
      <ol class="container"><li><a href="index.html">Home</a></li><li aria-current="page">${p.crumb}</li></ol>
    </nav>
`;
}
const arrow = '<svg class="next-page__arrow" viewBox="0 0 26 18" aria-hidden="true" focusable="false"><path d="M0 9h24M16 1l8 8-8 8"/></svg>';
const nextPage = (href, name) => `
    <nav class="next-page container" aria-label="Next page">
      <a class="next-page__link" href="${href}"><span class="next-page__label">Next:</span><span class="next-page__name">${name}</span>${arrow}</a>
    </nav>
`;

/* ---- data from the homepage --------------------------------------------------------- */
const svcs = [...SRC.matchAll(/<li class="svc tex-host tex--([a-z]+)"[\s\S]*?<span class="svc__num">(\d+)<\/span>\s*<span class="svc__name">([^<]+)<\/span>[\s\S]*?<p class="svc__desc">([^<]+)<\/p>\s*<div class="svc__ph" role="img" aria-label="([^"]+)"><span>([^<]+)<\/span>/g)]
  .map((m) => ({ key: m[1], num: m[2], name: m[3], desc: m[4], phAria: m[5], phLabel: m[6] }));
if (svcs.length !== 10) throw new Error('services parsed: ' + svcs.length);
const groupOf = (n) => (+n <= 5 ? 'Construction' : +n <= 9 ? 'Materials' : 'Plant & machinery');
const PROJ = [
  { id: 'chiplun', name: 'Chiplun AMRUT 2.0 Water Supply Scheme', district: 'ratnagiri', place: 'chiplun', cap: 'Chiplun, Ratnagiri District' },
  { id: 'nashik-simhastha', name: 'Nashik Simhastha Cement Concrete Road Project', district: 'nashik', place: 'nashikCity', cap: 'Nashik' },
  { id: 'poladpur', name: 'Poladpur Water Supply Scheme', district: 'raigad', place: 'poladpur', cap: 'Poladpur, Raigad District' },
  { id: 'nhai-vup', name: 'NHAI Road & Vehicular Underpass Works', district: null },
  { id: 'mahad', name: 'Mahad Water Supply Scheme', district: 'raigad', place: 'mahad', cap: 'Mahad, Raigad District' },
];
const RELATED = { water: ['chiplun', 'poladpur', 'mahad'], roads: ['nashik-simhastha', 'nhai-vup'], bridges: ['nhai-vup'] };
const projName = (id) => PROJ.find((p) => p.id === id).name.replace(/&/g, '&amp;');

/* ---- about.html ----------------------------------------------------------------------- */
{
  const p = { key: 'about', slug: 'about', crumb: 'About', title: 'About — JSU | The Jagtap Group', mr: 'ओळख', en: 'About JSU',
    fort: ['Shivneri', 'Government Client Meeting Cabin'],
    intro: 'A Maharashtra-based infrastructure and construction organisation — water supply, roads and highways, civil works, construction materials and plant &amp; machinery.',
    desc: 'A Maharashtra-based infrastructure and construction organisation — water supply, roads and highways, civil works, construction materials and plant &amp; machinery.',
    css: ['about', 'journey', 'glance', 'values', 'where'], js: ['about', 'journey', 'glance', 'where', 'social'] };
  let about = section('about');
  about = swap(about, '<h2 class="section-head" id="about-title">', 'h2', '<h2 class="sub-head" id="about-title">Who we are</h2>');
  let social = section('social');
  social = swap(social, '<div class="social__awards grid"', 'div', `<p class="social__more"><a class="link-arrow" href="leadership.html#awards"><span class="link-arrow__text">Awards &amp; recognition</span><svg class="link-arrow__icon" viewBox="0 0 18 12" aria-hidden="true" focusable="false"><path d="M0 6h16.4M11.6 1.1 16.5 6l-4.9 4.9"/></svg></a></p>`);
  const page = head(p) + hero(p) + '\n' + [about, section('journey'), section('at-a-glance'), section('values'), section('presence'), social].join('\n\n') + '\n' + nextPage('leadership.html', 'Leadership') + foot;
  W('about.html', page);
}

/* ---- leadership.html ---------------------------------------------------------------------- */
{
  const p = { key: 'leadership', slug: 'leadership', crumb: 'Leadership', title: 'Leadership — JSU | The Jagtap Group', mr: 'नेतृत्व', en: 'Leadership',
    fort: ['Raigad', 'Chairman Office'],
    intro: 'Together, the Chairman and Managing Director provide the organisation’s highest-level corporate leadership.',
    desc: 'Dr. Tushar Jagtap, Founder &amp; Chairman, and Mr. Deepak Jagtap, Managing Director, of JSU | The Jagtap Group; the Chairman’s message and Vision 2040.',
    css: ['leadership', 'message', 'vision', 'values'], js: ['message', 'vision'] };
  let lead = section('leadership');
  lead = swap(lead, '<div class="leaders__top grid">', 'div', '<h2 class="visually-hidden" id="leadership-title">Chairman and Managing Director</h2>');
  lead = swap(lead, '<p class="leaders__close">', 'p', '');
  lead = must(lead, 'href="#projects"', 'href="projects.html"');
  const awardsSrc = SRC.match(/<div class="social__awards grid"[\s\S]*?<\/div>\s*<\/div>/)[0]
    .replace('<h3 class="social__awards-title">Awards &amp; recognition</h3>', '<h2 class="social__awards-title" id="awards-title">Awards &amp; recognition</h2>');
  const awards = `    <!-- ======================= AWARDS ======================= -->
    <section class="awards" id="awards" aria-labelledby="awards-title">
      <div class="container">
        ${awardsSrc}
      </div>
    </section>`;
  const page = head(p) + hero(p) + '\n' + [lead, section('message'), section('vision'), awards].join('\n\n') + '\n' + nextPage('services.html', 'Services') + foot;
  W('leadership.html', page);
}

/* ---- services.html ---------------------------------------------------------------------- */
{
  const p = { key: 'services', slug: 'services', crumb: 'Services', title: 'Services &amp; capabilities — JSU | The Jagtap Group', mr: 'कार्यक्षेत्र', en: 'Services &amp; capabilities',
    fort: ['Pratapgad', 'Corporate Strategy – Review Cabin'],
    intro: 'JSU | The Jagtap Group provides infrastructure construction services supported by construction material operations, machinery resources, and project execution capabilities.',
    desc: 'JSU | The Jagtap Group provides infrastructure construction services supported by construction material operations, machinery resources, and project execution capabilities.',
    css: ['services'], js: ['services'] };
  let svc = section('services');
  svc = swap(svc, '<div class="services__head">', 'div', '<div class="services__head"><h2 class="sub-head" id="services-title">What we do</h2></div>');
  svc = swap(svc, '<p class="services__lede">', 'p', '');
  svc = swap(svc, '<p class="services__note">', 'p', '');
  svcs.forEach((s) => {
    svc = must(svc, `<p class="svc__desc">${s.desc}</p>`, `<p class="svc__desc">${s.desc}</p>\n                    <a class="link-arrow svc__more" href="#${s.key}"><span class="link-arrow__text">The full division</span><svg class="link-arrow__icon" viewBox="0 0 18 12" aria-hidden="true" focusable="false"><path d="M0 6h16.4M11.6 1.1 16.5 6l-4.9 4.9"/></svg></a>`);
  });
  const blocks = svcs.map((s) => {
    const rel = RELATED[s.key];
    const relHtml = rel ? `
              <div class="division__related"><p>Related projects</p><ul role="list">${rel.map((id) => `<li><a href="projects.html#${id}">${projName(id)}</a></li>`).join('')}</ul></div>` : '';
    return `        <article class="division tex-host tex--${s.key}" id="${s.key}" aria-labelledby="div-${s.key}-title">
          <div class="division__band" aria-hidden="true"></div>
          <div class="division__body grid">
            <h3 class="division__name" id="div-${s.key}-title">${s.name}</h3>
            <p class="division__meta">${s.num} of 10, ${groupOf(s.num).replace('&', '&amp;')}</p>
            <div class="division__text">
              <p class="division__desc">${s.desc}</p>${relHtml}
            </div>
            <div class="division__ph" role="img" aria-label="${s.phAria}"><span>${s.phLabel}</span></div>
          </div>
        </article>`;
  }).join('\n');
  const divisions = `    <!-- ======================= DIVISIONS ======================= -->
    <section class="divisions" aria-labelledby="divisions-title">
      <div class="container">
        <h2 class="visually-hidden" id="divisions-title">The ten divisions</h2>
${blocks}
      </div>
    </section>`;
  const page = head(p) + hero(p) + '\n' + [svc, divisions].join('\n\n') + '\n' + nextPage('projects.html', 'Projects') + foot;
  W('services.html', page);
}

/* ---- projects.html ---------------------------------------------------------------------- */
function bbox(d) {
  let x = 0, y = 0, x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity, mode = 'M';
  const toks = d.match(/[MlzZ]|-?\d*\.?\d+/g);
  let nums = [];
  const push = () => { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y); };
  toks.forEach((t) => {
    if (/[MlzZ]/.test(t)) { mode = t; nums = []; return; }
    nums.push(+t);
    if (nums.length === 2) {
      if (mode === 'M') { x = nums[0]; y = nums[1]; mode = 'l'; } else { x += nums[0]; y += nums[1]; }
      push(); nums = [];
    }
  });
  return [x0, y0, x1, y1];
}
const msIcon = (x, y) => `<g class="minimap__ms" transform="translate(${(x - 6).toFixed(1)} ${(y - 18).toFixed(1)}) scale(1.2)"><path class="map-ms__body" d="M1.5 14.5V5.5a3.5 3.5 0 0 1 7 0v9z"/><path class="map-ms__cap" d="M1.5 7V5.5a3.5 3.5 0 0 1 7 0V7z"/><path class="map-ms__base" d="M.5 14.5h9"/></g>`;
function minimap(pr) {
  if (!pr.district) {
    return `<div class="minimap"><p class="minimap__title">Location on map</p><p class="minimap__none" data-verify="pending" data-verify-note="project location">Location to be confirmed</p></div>`;
  }
  const dist = map.districts.find((d) => d.slug === pr.district);
  const [a, b, c, e] = bbox(dist.d);
  const cx = (a + c) / 2, cy = (b + e) / 2;
  const w = Math.max(c - a, (e - b) * 1.25) * 1.9, h = w / 1.25;
  const vb = [cx - w / 2, cy - h / 2, w, h].map((v) => v.toFixed(1)).join(' ');
  const uses = (cls) => map.districts.map((d) => `<use href="#mh-${d.slug}"${cls && d.slug === pr.district ? ' class="is-here"' : ''}/>`).join('');
  const pt = map.places[pr.place];
  return `<figure class="minimap">
              <p class="minimap__title">Location on map</p>
              <svg class="minimap__svg" viewBox="${vb}" role="img" aria-label="Map: ${pr.cap}, Maharashtra" focusable="false">
                <g class="map__base">${uses(true)}</g>
                <g class="map__borders">${uses(false)}</g>
                ${msIcon(pt[0], pt[1])}
              </svg>
              <figcaption class="minimap__cap">${pr.cap}</figcaption>
            </figure>`;
}
{
  const p = { key: 'projects', slug: 'projects', crumb: 'Projects', title: 'Major projects — JSU | The Jagtap Group', mr: 'प्रकल्प', en: 'Major projects',
    fort: ['Sindhudurg', 'Board Room – Conference Meeting'],
    intro: 'JSU’s major ongoing project portfolio spans water supply systems, cement concrete roads, national highway infrastructure, and vehicular underpass works.',
    desc: 'JSU’s major ongoing project portfolio spans water supply systems, cement concrete roads, national highway infrastructure, and vehicular underpass works.',
    css: ['projects', 'where'], js: ['glance', 'projects', 'where'] };
  let proj = section('projects');
  proj = swap(proj, '<div class="container">', 'div', '<div class="container"><h2 class="visually-hidden" id="projects-title">Project sheets</h2></div>');
  const sheets = [...SRC.matchAll(/<li class="sheet" data-sheet="(\d)">[\s\S]*?<\/article>\s*<\/li>/g)].map((m) => m[0]);
  const details = PROJ.map((pr, i) => {
    const sh = sheets[i];
    const svg = sh.match(/<svg class="dw"[\s\S]*?<\/svg>/)[0];
    const tb = sh.match(/<dl class="tblock">[\s\S]*?<\/dl>/)[0];
    return `        <article class="pdetail" id="${pr.id}" aria-labelledby="pd-${pr.id}-name">
          <div class="pdetail__grid grid">
            <h3 class="pdetail__name" id="pd-${pr.id}-name">${pr.name.replace(/&/g, '&amp;')}</h3>
            <p class="pdetail__num">Sheet 0${i + 1} of 05</p>
            <div class="pdetail__drawing" data-dw-scope>
              <div class="sheet__fig">${svg}</div>
            </div>
            <div class="pdetail__side">
              ${tb}
              ${minimap(pr)}
            </div>
          </div>
        </article>`;
  }).join('\n');
  const pdetails = `    <!-- ======================= PROJECT DETAILS ======================= -->
    <section class="pdetails" aria-labelledby="pdetails-title">
      <div class="container">
        <div class="pdetails__head"><h2 class="sub-head" id="pdetails-title">Project details</h2></div>
${details}
      </div>
    </section>`;
  const page = head(p) + hero(p) + '\n' + [proj, pdetails, section('presence')].join('\n\n') + '\n' + nextPage('gallery.html', 'Gallery') + foot;
  W('projects.html', page);
}

/* ---- contact.html ---------------------------------------------------------------------- */
{
  const p = { key: 'contact', slug: 'contact', crumb: 'Contact', title: 'Contact — JSU | The Jagtap Group', mr: 'संपर्क', en: 'Contact',
    fort: ['Shivneri', 'Government Client Meeting Cabin'],
    intro: 'For infrastructure project opportunities, construction services, business collaborations, and commercial enquiries, please contact our corporate office.',
    desc: 'Contact JSU | The Jagtap Group, Nashik: phone +91 92737 37373, email info@jsugroup.in, and an enquiry form.',
    css: ['contact'], js: ['contact'] };
  let contact = section('contact');
  contact = swap(contact, '<h2 class="section-head" id="contact-title">', 'h2', '<h2 class="sub-head" id="contact-title">Get in touch</h2>');
  const maps = contact.match(/<a class="link-arrow contact__maps"[\s\S]*?<\/a>/)[0].replace('contact__maps', 'directions__maps');
  const sketch = `<figure class="sketch" data-verify="pending" data-verify-note="relative positions in the sketch">
            <svg viewBox="0 0 640 420" role="img" aria-labelledby="sketch-title" focusable="false">
              <title id="sketch-title">Location sketch of the JSU head office at Akravi Disha, Sharanpur, Nashik, near Dhanwantari Hospital. Not to scale.</title>
              <g class="sketch__roads">
                <path class="sketch__main" d="M-10 232C150 222 330 252 650 236"/>
                <path class="sketch__edge" d="M-10 226C150 216 330 246 650 230M-10 238C150 228 330 258 650 242"/>
                <path class="sketch__main" d="M300 -10C305 110 309 190 312 430"/>
                <path class="sketch__edge" d="M294 -10C299 110 303 190 306 430M306 -10C311 110 315 190 318 430"/>
                <path class="sketch__lane" d="M40 120H260M60 120V40M180 120V220M340 120H600M480 120V30M560 120V220M40 330H270M150 330V410M350 330H610M470 330V410"/>
              </g>
              <g>
                <rect class="sketch__block" x="70" y="140" width="80" height="60"/><rect class="sketch__block" x="190" y="150" width="70" height="50"/>
                <rect class="sketch__block" x="80" y="260" width="90" height="50"/><rect class="sketch__block" x="200" y="262" width="60" height="44"/>
                <rect class="sketch__block" x="500" y="140" width="80" height="62"/><rect class="sketch__block" x="510" y="262" width="80" height="52"/>
                <rect class="sketch__block" x="380" y="40" width="80" height="58"/>
                <rect class="sketch__block" x="348" y="140" width="112" height="64"/>
                <rect class="sketch__block sketch__block--office" x="348" y="264" width="96" height="58"/>
              </g>
              <text class="sketch__t sketch__t--area" x="40" y="30">Sharanpur</text>
              <text class="sketch__t sketch__t--area" x="510" y="372">Tilak Wadi</text>
              <text class="sketch__t" x="404" y="168" text-anchor="middle">Dhanwantari</text>
              <text class="sketch__t" x="404" y="185" text-anchor="middle">Hospital</text>
              <image href="assets/brand/jsu-mark.svg" x="382" y="238" width="28" height="28"/>
              <text class="sketch__t sketch__t--office" x="396" y="296" text-anchor="middle">Akravi Disha</text>
              <text class="sketch__t" x="396" y="312" text-anchor="middle">JSU, 3rd floor</text>
              <g transform="translate(600 46)"><path d="M0 14V-14M-5 -6L0 -14L5 -6" fill="none" stroke="#0E4877" stroke-width="1.25"/><text class="sketch__t" x="0" y="-20" text-anchor="middle">N</text></g>
              <text class="sketch__t" x="626" y="412" text-anchor="end">Not to scale</text>
            </svg>
            <figcaption>Location sketch for orientation only. Not to scale.</figcaption>
          </figure>`;
  const directions = `    <!-- ======================= DIRECTIONS ======================= -->
    <section class="directions" aria-labelledby="directions-title">
      <div class="container">
        <div class="directions__grid grid">
          <div class="directions__text">
            <h2 class="sub-head" id="directions-title">Directions</h2>
            <p>3rd Floor, Akravi Disha, Near Dhanwantari Hospital, Tilak Wadi, Sharanpur, Nashik, Maharashtra, India</p>
            ${maps}
          </div>
          ${sketch}
        </div>
      </div>
    </section>`;
  const page = head(p) + hero(p) + '\n' + [contact, directions].join('\n\n') + '\n' + nextPage('index.html', 'Home') + foot;
  W('contact.html', page);
}
console.log('pages built');
