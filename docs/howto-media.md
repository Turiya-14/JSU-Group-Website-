# Adding real photographs

When JSU's own photos arrive:

1. Put the originals (full size, straight from the camera or photographer) in `assets/raw/`. Keep this folder out of the published site.
2. Once, install the image tool's dependency:
   ```
   cd tools
   npm install
   cd ..
   ```
3. Run:
   ```
   node tools/optimise-images.js
   ```
   Every image becomes AVIF, WebP and JPG at 640, 1280 and 2400 px wide in `assets/img/opt/` (never upscaled), and the tool prints a ready `<picture>` snippet for each one.
4. Paste the snippet where the placeholder was, and replace `alt="DESCRIBE WHAT THE PHOTO SHOWS"` with what the photo actually shows.
5. Remove the placeholder label ("Placeholder — …", "Portrait to be supplied") and tick the item in `docs/media-needed.md`.

For the gallery, add entries to `js/gallery-data.js` instead (see `docs/gallery-howto.md`).

Rules: real JSU sites, people and machines only. Licensed stock may stand in **temporarily**, but must keep its "Placeholder"/"Representative" label and never be captioned as JSU's.

## Fonts after copy changes

The Marathi fonts are subset to the characters the site uses. After any change to Marathi text, run:

```
node tools/subset-fonts.js
```

(needs Python with `pip install fonttools brotli`). It reads the full fonts kept in `assets/fonts/full/` and rewrites the two Devanagari files in `assets/fonts/`.

## The team photograph ("आम्ही JSU चे मावळे", Prompt 09)

Shown on `leadership.html` (after the Chairman and MD) and on the homepage (after the leadership teaser), in a framed mount.

1. Put the original photo in `assets/raw/` as `jsu-team.jpg` (landscape, at least 3200px wide; never upscale a smaller file).
2. Run `node tools/optimise-images.js` from `tools/`. It writes AVIF, WebP and JPG at 640/1280/2400 widths and prints a `<picture>` snippet. Move the outputs to `assets/img/team/`.
3. In **both** `index.html` and `leadership.html`, replace the placeholder `<div class="mavle__photo" … data-mavle-photo>…</div>` with the snippet, giving the `<img>` the class `mavle__img`, `width="2400" height="1029"` (21:9) and a real alt text, e.g. `alt="The JSU team at the head office in Nashik"`.
4. The frame crops to 21:9 on desktop and 4:3 on phones (`object-fit: cover`), so keep faces inside the middle of the frame.
5. Check the caption ("The JSU team, head office, Nashik.") against what the photo shows, then remove its `data-verify` once confirmed.
