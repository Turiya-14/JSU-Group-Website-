# JSU WEBSITE — PROMPTS 07 + 08 (UNATTENDED RUN)
## Inner pages + page transitions · Final polish, performance, accessibility & launch prep

Paste everything below this line into Claude Code, opened in the JSU website folder.

---

## HOW TO RUN THIS (read first)

The user is **away** and won't answer questions. **The user explicitly instructs:** treat this whole file as **one prompt**. Run Step 0 → 07-A → 07-B → 07-C → 08-A → 08-B → 08-C → Final without stopping in between. Stop only after the Final step, or if your session is cut off.

- **Decisions:** when something is unclear, choose the option that best fits `CLAUDE.md`, and log it in `docs/decisions.md` under a heading for the current part (one line each).
- **Checkpointing:** add a **new table** at the top of `docs/progress.md` titled "Prompts 07 + 08", with rows for 0, 07-A, 07-B, 07-C, 08-A, 08-B, 08-C and Final. Update it after each part. When resumed with "continue", read `CLAUDE.md`, `docs/progress.md` and `docs/decisions.md`, then resume from the first row that isn't `done`.
- **Hard rules:** never `git commit`, `git push`, create or switch branches, or deploy anything. Everything works from file://. Follow all of `CLAUDE.md` (anti-AI rules, Marathi-first headings, no eyebrows, no "·" separators, sentence case, approved copy only, `data-verify="pending"`, the "Signs of the road and the fort" language). Don't break approved sections. A bug fix is allowed; log it.
- **Before every structural change** (moving or removing homepage markup), copy the current `index.html` to `docs/backup/index.before-07.html` once, so everything can be restored.

---

## STEP 0: CONFIRM PROMPTS 05 + 06 ARE COMPLETE

Read the "Prompts 05 + 06" table in `docs/progress.md`. If any row isn't `done`, **finish it first** following `docs/prompts/JSU_Prompt_05_06_Leadership_Vision_Gallery_Contact.md` (including its Final step and `docs/morning-review.md`). Then continue here. Mark Step 0 done.

---

# PROMPT 07: INNER PAGES

The homepage is now very long (about 17 sections). A studio-built corporate site gives the homepage a confident overview and puts the full depth on inner pages that can be shared and indexed.

## 07-A. SHARED PARTS + PAGE TRANSITIONS

### Shared nav and footer without a runtime dependency
- Create `tools/stamp-partials.js` (Node, no dependencies). It takes the nav and footer markup from `partials/nav.html` and `partials/footer.html` and **stamps them into every page** between marker comments (`<!-- partial:nav -->` … `<!-- /partial:nav -->`). Pages stay plain static HTML that works from file:// and on any host. There's no JS injection.
- The script also sets the **active nav state** per page (`aria-current="page"`) and rewrites homepage anchors on inner pages (`#services` → `index.html#services` where needed).
- Document it in `docs/howto-partials.md`: "edit the partial, then run `node tools/stamp-partials.js`".

### Navigation (final)
About · Six Forts · Services · Projects · Leadership · Gallery · Contact, plus the "Enquire" button.
- On inner pages, "Six Forts" links to `index.html#forts`.
- Check that it fits at 1024px. If not, log the fallback you choose.

### Page transitions: "the gates"
- Reuse the preloader's gate idea: on any **internal page link** click, two stone panels **close from the left and right to meet in the middle** (0.45s, `power3.in`). A small `jsu-mark.svg` (about 56px) appears at the seam. Then the browser navigates.
- On the new page, if `sessionStorage['jsu:gates']` is set, the page starts with the gates closed, then they **open** (0.55s, `power3.out`) and the page's hero or heading reveal plays.
- The **full logo preloader** plays only on a fresh load or refresh of `index.html` (as now), **not** after an internal transition.
- Skip transitions for modifier-clicks (ctrl/cmd), `target="_blank"`, hash-only links on the same page, `tel:`/`mailto:` and external links.
- Reduced motion: a plain 150ms fade.
- It must work from file://.

## 07-B. THE INNER PAGES

Every inner page has:
- **A page hero** (not full-screen, about 70svh). It has the fort-sign component hanging at the top left with the page's fort (below), the Marathi page word (Tiro, saffron, large), the English page title (display font, sentence case), one intro line (body serif), and a fine contour or material texture background unique to the page.
- **A thin breadcrumb** under the hero in the UI font, sentence case, e.g. "Home / Services". Mark it up as structured data (`BreadcrumbList`).
- **A "next page" footer link** before the site footer: a large display-font link to the next page in this order: About → Leadership → Services → Projects → Gallery → Contact → (back to) Home. The text reads e.g. "Next: Leadership →". On hover, an arrow draws and the text fills saffron from left to right.
- Per-page meta: title, description (approved copy), canonical, OG/Twitter (reuse `og-image.jpg`), and JSON-LD where it fits.

**Fort assignment for page heroes** (ties the site to the office concept; log it in decisions):

| Page | Fort sign | Why |
|---|---|---|
| about.html | SHIVNERI: Where it all begins | the origin story |
| leadership.html | RAIGAD: Chairman Office | where decisions are made |
| services.html | PRATAPGAD: Where strategy wins | what comes first, how resources are used |
| projects.html | SINDHUDURG: Where vision takes shape | the vision taking tangible form |
| contact.html | SHIVNERI: Government Client Meeting Cabin | every new project begins with a question |
| gallery.html | (no sign, keep the contact-sheet header) | |

Use the real department line for each sign, as on the homepage.

### `about.html`: "ओळख / About JSU"
Move or reuse, in this order:
1. About (full approved copy)
2. Our journey (the milestone road)
3. Information board
4. Vision and values ledger (from 05-C)
5. Where we work (the map), the full version
6. Public infrastructure experience (approved copy, text only)
7. Social responsibility (from 05-C)

### `leadership.html`: "नेतृत्व / Leadership"
1. Chairman and MD blocks (from 05-A, full)
2. Chairman's message (the letter, full)
3. Vision 2040 (the pour)
4. Awards & recognition (approved copy plus the verification note)

### `services.html`: "कार्यक्षेत्र / Services & capabilities"
- The intro and the full **material sample index** (from 03-B), with **every division as its own anchored block** below the index (`#rmc`, `#asphalt`, etc.).
- Each division block has: its material texture as a wide band, the name (display), the approved description (body serif), a placeholder image (16:9, labelled), and "Related projects" links where the approved content makes the link obvious (water supply → projects 01, 03, 05; roads → 02, 04; bridges/VUP → 04). Don't invent any capability claims beyond the approved one-line description.
- Certifications note (approved), with no badges.
- The footer's division links and the homepage index link to these anchors.

### `projects.html`: "प्रकल्प / Major projects"
- The full drawing-sheet stack (from 04-A) plus the ₹508 Cr summary and footnote.
- Below it, **one detail block per project** (`#chiplun`, `#nashik-simhastha`, `#poladpur`, `#nhai-vup`, `#mahad`). Each has the large drawing, the full title block, the approved fields only, and `data-verify` where pending. It also has a "Location on map" mini-map (reuse the district map and highlight just that district or marker). The NHAI block shows "Location to be confirmed" and no map.
- The full "Where we work" map at the end.

### `contact.html`: "संपर्क / Contact"
- The full contact section (from 06-B): brass plate, details, form, WhatsApp and email actions.
- Business enquiries and careers copy (approved).
- **Directions:** the "Open in Google Maps ↗" link plus a simple custom **location sketch**: an SVG line drawing (not a map embed) of "Sharanpur, Nashik" with the office marked by the mark pin. Label it "Not to scale".

### `gallery.html`
Already exists. Make it consistent with the inner-page system: breadcrumb, the next-page link, the transitions and the stamped partials.

## 07-C. THE HOMEPAGE BECOMES THE OVERVIEW

Using the backup made at the start, **condense** the homepage so it reads as a strong overview that leads into the inner pages. The final homepage order:
1. Preloader → hero
2. About (statement plus a short paragraph only) with a **"More about JSU →"** link to `about.html`
3. Our journey (the milestone road, kept; it's a signature moment)
4. Information board (kept)
5. Six forts (kept, fully; homepage only)
6. Services index (kept; each row's expanded panel gets "Read more →" to `services.html#…`)
7. Major projects stack plus summary (kept), with **"All project details →"**
8. Where we work map (kept)
9. **Leadership teaser:** the Chairman block condensed (sign, portrait placeholder, name, role, two lines of approved bio), plus the MD name and role, with **"Leadership →"**
10. **Message teaser:** only the pull quote (paragraph 7) plus "Read the Chairman's message →" to `leadership.html#message`
11. Vision 2040 (the pour, kept; it's a signature moment)
12. Gallery teaser (the film strip, kept)
13. **Contact strip:** a compact band with the brass plate, phone, email, and "Send an enquiry →" to `contact.html`. Remove the full form from the homepage; it lives on `contact.html`.
14. Footer

Values and Social move to `about.html` only. Log every move in `docs/decisions.md`. **The user may want to reverse this, so list exactly how** (the backup file plus which sections moved).

Mark 07 done and **continue straight on to 08**.

---

# PROMPT 08: FINAL POLISH AND LAUNCH PREP

## 08-A. DESIGN POLISH: THE "HAND-BUILT" PASS

Go through every page section by section, at 1440 and 375 widths. For each section, check and fix:
- **Rhythm:** vertical spacing uses only the spacing tokens, and section padding is consistent (e.g. 128–192px desktop, 72–96px mobile) unless a section has a reason to differ.
- **Type:** no orphans or widows in headlines (use `text-wrap: balance` for headings and `pretty` for paragraphs, with manual `&nbsp;` where needed). Line lengths are 45–75ch for body. Check the Marathi line-heights (Devanagari needs more top room; no clipped matras).
- **Alignment:** everything sits on the 12-column grid. Ragged edges are deliberate, never accidental.
- **Motion audit:** list every animation in `docs/motion-inventory.md` (section, trigger, duration, easing, purpose). **Remove or calm any animation without a clear purpose.** No two adjacent sections should open with the same reveal style. Keep the signature moments (preloader, journey road, six forts ridge, project sheets, the 2040 pour) as the stars, and make everything else quieter.
- **States:** hover, focus-visible, active and disabled for every interactive element. Focus rings are a 2px saffron-ink outline with a 3px offset, visible on both stone and navy.
- **Empty or placeholder honesty:** every placeholder is clearly labelled and none of them looks broken.
- **Anti-AI audit:** write `docs/anti-ai-audit.md`. For each section, list any pattern that could read as template or AI (e.g. symmetrical card rows, generic gradient overlays, repetitive fade-ups, icon-heading-text triplets) and what you changed. Be honest. If a section is still weak, say so and suggest a direction.

## 08-B. PERFORMANCE, ACCESSIBILITY, SEO

**Performance:**
- Write `tools/optimise-images.js` (Node; it may use `sharp` as a dev dependency via `npm i -D sharp` in a `tools/package.json`, kept out of the site). It turns anything in `assets/raw/` into AVIF plus WebP plus JPG at 640/1280/2400 widths and prints a ready `<picture>` snippet. Document it in `docs/howto-media.md`. This is for when real photos arrive.
- **Subset Anek Devanagari and Tiro Devanagari Marathi** to the characters actually used on the site (scan all HTML), plus basic punctuation and numerals. Keep the full versions in `assets/fonts/full/` for later. Document how to re-subset after copy changes.
- Make sure only the fonts needed for the hero are preloaded, everything below the fold is lazy, and no script blocks the first paint. Pins and heavy SVGs initialise only when near the viewport where possible.
- Respect `prefers-reduced-data` if supported: skip the hero video, use the poster.
- **Target:** Lighthouse mobile performance ≥ 90 and accessibility = 100 on `index.html` and each inner page, measured on a local static server (`.claude/launch.json`). Record the scores in `docs/lighthouse.md`, and fix the top issues.

**Accessibility (WCAG 2.2 AA):**
- A skip link ("Skip to content") as the first focusable element, styled on-brand.
- Landmarks, one `h1` per page, and a logical heading order.
- Every pinned or horizontal section is fully usable by keyboard and screen reader. The content must be in the DOM in reading order, and the animation must not hide it from assistive tech.
- All Marathi has `lang="mr"`. Decorative SVGs have `aria-hidden`, and meaningful SVGs have titles.
- Colour contrast is checked on every text-on-texture combination.
- The form has labels, errors, `autocomplete` attributes and correct input types (`tel`, `email`).

**SEO:**
- `sitemap.xml` (all public pages, canonical `https://jsugroup.in/…`) and `robots.txt` (disallow `styleguide.html`, `type-test.html` and `/docs/`).
- Unique titles and descriptions per page, from approved copy.
- JSON-LD: `Organization` (site-wide) and `BreadcrumbList` (inner pages). Don't add legal identifiers until verified.
- Clean URLs on the host: add a `vercel.json` with `cleanUrls: true`, `trailingSlash: false`, long cache headers for `/assets/`, `/css/`, `/js/`, and security headers (CSP allowing only self plus youtube-nocookie for gallery videos, `Referrer-Policy`, `X-Content-Type-Options`, `Permissions-Policy`). Internal links still use `.html` so file:// keeps working. Note this in decisions.

## 08-C. CLIENT REVIEW PACK AND LAUNCH DOCS

- **`docs/client-review.html`**: a printable, on-brand page (A4 print styles) for the client meeting. It contains:
  1. **Pending verification:** every `data-verify` item from all pages, numbered, with page and section, the current text, and an empty "Confirmed / Corrected text" column. Generate it with a script (`tools/collect-verify.js`) that scans the HTML, so it stays in sync.
  2. **Media needed:** the prioritised shot list from `docs/media-needed.md` (the office fort signs, reception, building and leadership portraits first).
  3. **Decisions for the client:** the type pairing (link to `type-test.html`), the "जय भवानी, जय शिवाजी" footer sign-off, the "Website: MakeMyCampaign" credit, the Marathi translations of the values, and the LLP vs Pvt. Ltd. naming.
- **`docs/launch-checklist.md`**: domain jsugroup.in (registrar access, DNS records for Vercel, SSL), the form backend and privacy policy page, analytics (to be chosen with the client; nothing added yet), favicon check, OG preview check (link to the Facebook/LinkedIn/WhatsApp debuggers), the final Lighthouse run with real media, and removing `?review` tags once verified.
- **`docs/handover.md`**: a short technical guide for whoever maintains the site. It covers the folder structure, tokens, how to add a project, a gallery item or a division photo, how to stamp partials, how to optimise images, and how to switch the font pairing.
- **Do not deploy and do not push.** The user will decide when.

---

## FINAL STEP

1. From file://, open every page (`index`, `about`, `leadership`, `services`, `projects`, `gallery`, `contact`, `404`). Click through every nav, footer, breadcrumb and next-page link. Check the gate transitions and hash links (e.g. `services.html#rmc`, `projects.html#mahad`, `index.html#forts`).
2. Check widths 375, 768, 1024, 1440 and 1920 on every page. No overflow, nothing over the nav, pins in order, and the console is clean.
3. Check reduced motion, `?review` and keyboard-only navigation on every page.
4. Re-run `tools/stamp-partials.js` and `tools/collect-verify.js` one last time.
5. Write **`docs/morning-review.md`** (replace the old one):
   - What changed, per page, with links
   - The homepage condensation: what moved where, and how to undo it
   - The Lighthouse scores
   - The anti-AI audit summary: your honest weakest-section note
   - Decisions made alone (link to `docs/decisions.md`)
   - What's left before launch (top items from `launch-checklist.md`)
6. Mark everything done in `docs/progress.md`.

Then **stop**. Do not commit. Do not deploy.
