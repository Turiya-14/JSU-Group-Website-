# JSU | The Jagtap Group — website

Official website for **JSU | The Jagtap Group** (legal entity: Jay Shivray Udyog Samuh), Nashik. Domain: jsugroup.in.

## Standing rules (follow in every session)

1. **Git:** never run `git commit`, `git push`, or create or switch branches without the user's explicit permission in chat. Write files to the local folder only.
2. **Phased work:** build only what the current prompt asks for. At the end of each prompt, list every file created or changed, then stop and wait for review.
3. **Approved copy:** all wording comes from the client's approved content. Do not invent claims, numbers, clients, certifications, awards or testimonials. Show unverified figures with their qualifier (e.g. "₹508 Cr in ongoing project allocations", not "₹508 Cr turnover").
4. **Placeholder media:** stock or placeholder visuals are temporary. Never caption or label them as actual JSU projects, sites, staff or machinery. Keep a running list of needed real media in `docs/media-needed.md`.
5. **No government logos** (NHAI, PWD, AMRUT, etc.) and no "our clients" claims.
6. **Anti-AI design rules (non-negotiable):**
   - Fonts: never use Inter, Poppins, Montserrat, Roboto, Open Sans, Lato or system-ui as the visible type.
   - No purple or blue-violet gradients, no glassmorphism cards, no emoji as icons, no generic "three cards with an icon on top" grids, no drop-shadow-heavy floating cards.
   - Not everything fades up. Each animation must have a reason; most elements stay still.
   - Use asymmetric, editorial layouts, big confident type and real negative space. Texture (paper/stone grain) beats flat gradients.
   - Icons, if any, are custom thin-line SVGs drawn for this site, not a generic icon library.
   - Use no buzzwords or filler copy.
7. **Quality bar:** it should feel like a design studio hand-built it: precise spacing, consistent rhythm, nothing default-looking.
8. **The site must work when index.html is opened directly from disk (file://). No ES modules, no fetch of local files.**
9. **The red/yellow/green/sky colours appear only inside the logo artwork, never as decoration.**
10. **Typography:**
    - No tracked-uppercase "eyebrow" labels anywhere: no letter-spaced micro-caps, no `EST. 2021 | HEADQUARTERS`-style rows.
    - Headlines in sentence case, not ALL CAPS. Uppercase is allowed only on the fort signs and milestone stones, because real signage is uppercase.
    - No "·" middle-dot separators used as decoration.

## Design language: "Signs of the road and the fort"

> Every distinctive visual on this site is based on real signage from Maharashtra: the **fort plaques** in JSU's office (black, gold letters, hanging rods), the **highway milestone stones** on Indian roads (a white stone with a coloured rounded cap), and the **project information board** at every Indian construction site (a white board on two posts listing the work's details). Use these instead of generic cards, counters and icon grids.

- **Section headings are Marathi first.** No eyebrow labels. Each section opens with a large Marathi word (Tiro Devanagari Marathi, saffron, ~72–120px) and, under it, the English heading in the display font, sentence case, navy. Component: `.section-head` (see `css/components.css`). The Marathi word reveals with a left-to-right mask; the English heading by SplitText lines.
- **Verification flags.** Facts pending client verification carry `data-verify="pending"` (optional `data-verify-note`). Invisible normally; `?review` in the URL outlines them in dashed amber with a "Pending verification" tag. Keep `docs/verify.md` current.

## Project notes

- Static site: HTML + CSS + vanilla JS as **classic scripts** (no `import`/`export`). Each file is an IIFE that hangs its API on `window.JSU`. Load order, all `defer`: `js/vendor/*` → `js/utils.js` → `preloader.js` → `nav.js` → `hero.js` → section files → `main.js` (last).
- Vendored libraries in `js/vendor/`: GSAP 3.13.0 (gsap, ScrollTrigger, SplitText) and Lenis 1.3.29. No CDN.
- Anything that animates part of a logo is inlined in the HTML. Elsewhere, logos are `<img>` tags pointing at the official files in `assets/brand/`.
- Fonts are self-hosted woff2 in `assets/fonts/`. Font `<link rel="preload">` is added by the inline head script only on http(s): on file:// a crossorigin preload throws a CORS error.
- Type tokens: `--font-display`, `--font-ui`, `--font-body`, `--font-mr`, `--font-mr-heritage` in `css/tokens.css`. Option A ("Made in Mumbai") is live; B and C are switchable with `data-type="b|c"` on `<html>` (see `type-test.html`).
  - Display/UI: Anek Latin. Body: Source Serif 4. Marathi: Anek Devanagari. Heritage Marathi (fort names, big section words only): Tiro Devanagari Marathi.
- Design tokens live in `css/tokens.css`. Use the tokens; do not hard-code colours, sizes or easings elsewhere.
- Gold is only for fort signs. Saffron is sparing. Saffron (#F05A24) fails WCAG AA as text on stone: use `--saffron-ink` for small saffron text and `--saffron-deep` for large saffron type on light backgrounds.
- Brand files in `assets/brand/` are originals: never edit, redraw, recolour, re-trace, blur, rasterise or filter them.
- The site shows the clean web copies in `assets/brand/web/` (outline-free, generated from the originals by `node tools/clean-logos.js`, Prompt 09). Logos render at whole-pixel sizes only: nav 236 × 56 (≥1024px) / one-line 240 × 40, footer 413 × 98 / 295 × 70.
- Respect `prefers-reduced-motion`: Lenis off, reveals become plain opacity fades, no pinning or scrubbing.
