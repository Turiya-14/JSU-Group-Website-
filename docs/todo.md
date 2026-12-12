# To do before launch

## Done in Prompt 02
- [x] GSAP 3.13.0 (gsap, ScrollTrigger, SplitText) and Lenis 1.3.29 vendored in `js/vendor/`. No CDN.
- [x] Site runs from file:// (classic scripts, no fetch of local files).

## Media
- [ ] **Vector logo masters from the client** (AI/EPS/CDR/PDF from the designer, not the sticker files). The site uses clean web copies in `assets/brand/web/` made from the sticker-derived SVGs (`node tools/clean-logos.js`); replace them once real masters arrive, and decide whether they should replace the originals in `assets/brand/`.
- [ ] Hero video and poster (see `docs/media-needed.md`).
- [ ] About site photograph (see `docs/media-needed.md`).
- [ ] Ten Services photographs, one per division (items 3–12 in `docs/media-needed.md`).

## Content
- [ ] Resolve the pending facts in `docs/verify.md` (items 1–22), then remove their `data-verify` attributes.
- [x] Every nav and footer link has a target, also when opened directly as a URL hash (`#services-rmc` opens that row).
- [ ] Major projects: the five drawings are illustrative drawings made for the site (the visible "not to scale" note was removed at Viraj's request, 30 Nov 2026; the accessible labels say "Illustrative drawing of …"). If the client wants real project drawings or site photos shown instead, they must supply them and confirm they may be published.
- [ ] Certifications and registrations: the "will be published after documentation is reviewed" note was removed at the user's request (30 Nov 2026, Prompt 09). If the client later supplies verified certificates or registrations, add them as a new item (no ISO badges or registration numbers until verified).

## Before launch: forms and privacy
- [ ] Connect a form backend (a form service or a serverless endpoint) so enquiries arrive without WhatsApp or an email app; keep WhatsApp as an extra option if the client wants it.
- [ ] Add a privacy policy page (what the form collects, why, how long it is kept) and link it under the form and in the footer.

## Map
- [ ] Ask the client about Ratnagiri and Thane/Palghar (`docs/verify.md` items 21–22 and the note under them).

## Fonts
- [ ] Choose the type pairing with the client on `type-test.html` (A is live). Switching to B or C: copy that option's block in `css/tokens.css` into `:root`, or set `data-type` on `<html>`.
- [ ] Fonts were trimmed with fontTools to the axis ranges in use (Anek Latin wdth 75–100 wght 400–750; Anek Devanagari wdth 100 wght 450–700; Source Serif 4 wght 400–600). If a weight or width outside those ranges is needed later, re-download from Google Fonts.
- [ ] Anek Devanagari is still ~217 KB (full Devanagari). If the Marathi copy freezes, subset it to the characters used.

## Hosting
- [ ] Serve with gzip/brotli and long cache headers for `/assets/`, `/css/`, `/js/` (host settings, not code).

## Launch checks
- [x] Favicon set, manifest, `og-image.jpg`, canonical URLs, Open Graph/Twitter tags and Organization JSON-LD (Prompt 06). Re-run `node tools/make-launch-assets.js` if the mark or tagline changes.
- [ ] Re-run Lighthouse (desktop and mobile) with real media in place. The logo intro plays on the first load of a visit only (Dec 2026 fix round); check LCP on that first load.
- [ ] Remove `styleguide.html` and `type-test.html` from the public build (or keep them unlinked; both are `noindex`).
- [ ] Remove `JSU.preloaderTimeline` (exposed for QA in `js/preloader.js`) if not wanted in production. Harmless if left.

## Dev notes
- `.claude/launch.json` starts a local static server (`python -m http.server 5510`) for previews inside Claude Code. Not part of the site.
