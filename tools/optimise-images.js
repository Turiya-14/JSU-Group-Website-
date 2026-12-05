/* ==========================================================================
   JSU — optimise photographs for the site (for when real media arrives).
     cd tools && npm install        (once: installs sharp, a dev dependency)
     node tools/optimise-images.js  (from the site root)
   Takes every image in assets/raw/ (jpg, jpeg, png, webp, tif, tiff, heic if
   supported) and writes AVIF, WebP and JPG at 640 / 1280 / 2400 px wide to
   assets/img/opt/<name>-<width>.<ext>, never upscaling. Prints a ready
   <picture> snippet for each image. Originals in assets/raw/ are untouched;
   keep that folder out of the published site.
   ========================================================================== */
'use strict';
const fs = require('fs');
const path = require('path');

let sharp;
try { sharp = require(path.join(__dirname, 'node_modules', 'sharp')); } catch (e) {
  console.error('sharp is not installed. Run:  cd tools && npm install');
  process.exit(1);
}

const ROOT = path.resolve(__dirname, '..');
const RAW = path.join(ROOT, 'assets', 'raw');
const OUT = path.join(ROOT, 'assets', 'img', 'opt');
const WIDTHS = [640, 1280, 2400];
const FORMATS = [['avif', { quality: 50 }], ['webp', { quality: 78 }], ['jpg', { quality: 80, mozjpeg: true }]];

async function main() {
  if (!fs.existsSync(RAW)) { console.log('Put source images in assets/raw/ first.'); return; }
  fs.mkdirSync(OUT, { recursive: true });
  const files = fs.readdirSync(RAW).filter((f) => /\.(jpe?g|png|webp|tiff?|heic)$/i.test(f));
  if (!files.length) { console.log('No images in assets/raw/.'); return; }
  for (const f of files) {
    const name = path.parse(f).name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
    const src = sharp(path.join(RAW, f)).rotate();
    const meta = await src.metadata();
    const widths = WIDTHS.filter((w) => w <= meta.width);
    if (!widths.length) widths.push(meta.width);
    for (const w of widths) {
      for (const [ext, opts] of FORMATS) {
        const out = path.join(OUT, `${name}-${w}.${ext}`);
        const pipe = sharp(path.join(RAW, f)).rotate().resize({ width: w, withoutEnlargement: true });
        if (ext === 'avif') await pipe.avif(opts).toFile(out);
        else if (ext === 'webp') await pipe.webp(opts).toFile(out);
        else await pipe.jpeg(opts).toFile(out);
      }
    }
    const h = Math.round((meta.height / meta.width) * widths[widths.length - 1]);
    const set = (ext) => widths.map((w) => `assets/img/opt/${name}-${w}.${ext} ${w}w`).join(', ');
    const largest = widths[widths.length - 1];
    console.log(`\n<!-- ${f} -->
<picture>
  <source type="image/avif" srcset="${set('avif')}" sizes="(min-width: 1024px) 50vw, 100vw">
  <source type="image/webp" srcset="${set('webp')}" sizes="(min-width: 1024px) 50vw, 100vw">
  <img src="assets/img/opt/${name}-${widths[Math.min(1, widths.length - 1)]}.jpg" srcset="${set('jpg')}" sizes="(min-width: 1024px) 50vw, 100vw"
       width="${largest}" height="${h}" alt="DESCRIBE WHAT THE PHOTO SHOWS" loading="lazy" decoding="async">
</picture>`);
  }
}
main().catch((e) => { console.error(e); process.exit(1); });
