# JSU WEBSITE — PROMPT 02: FIXES + ABOUT, JOURNEY & INFORMATION BOARD

Paste everything below this line into Claude Code, opened in the JSU website folder.

---

Read `CLAUDE.md` first. This prompt has **two parts**. Do **Part A (fixes)** completely, then **Part B (new sections)**. When both are done, report back and stop. Do not commit.

---

# PART A — FIXES FROM REVIEW OF PROMPT 01

The client reviewed Prompt 01. These are the problems, with the root causes already found.

## A1. The site must work when opened by double-clicking `index.html` (file://)

The user previews by opening `index.html` directly in Edge/Chrome, not through Live Server. This is the main bug:
- `<script type="module" src="js/main.js">` is **blocked by the browser on file://**. Because of that, the preloader never ran (only the octagon border showed), and the 4-second failsafe then dropped the page into `motion-fallback` mode.
- **Fix:** remove all ES modules (`import`/`export`). Convert every JS file to a classic script wrapped in an IIFE that shares one global namespace (`window.JSU = window.JSU || {}`). Load them with `<script defer src="…">` in dependency order: vendors → `js/utils.js` (EASE etc.) → `preloader.js` → `nav.js` → `hero.js` → new section files → `main.js` last.
- Do not use `fetch()` for any local file (SVGs, JSON). Anything that must be animated is **inlined in the HTML**.
- Download GSAP 3.13 (gsap, ScrollTrigger, SplitText) and Lenis into `/js/vendor/` and load them locally. This removes the CDN and integrity dependency and works offline.
- Add a line to `CLAUDE.md`: *"The site must work when index.html is opened directly from disk (file://). No ES modules, no fetch of local files."*
- Test by opening `index.html` directly from disk, not via a server.

## A2. Remove the stripe motif completely

Remove the vertical rainbow stripe beside the hero headline, **and the stripe motif everywhere**: CSS, JS (`initStripeDraw`), the styleguide and tokens. The four stripe colours live **only inside the logo**. Remove the `--stripe-*` tokens. Update `CLAUDE.md`: *"The red/yellow/green/sky colours appear only inside the logo artwork, never as decoration."*

## A3. Logo quality: use the new official files

The nav currently uses a hand-rebuilt SVG sprite (wordmark set to currentColor). It looks soft and slightly off. Delete that sprite. New production logo files are now in `/assets/brand/`:

| File | Use |
|---|---|
| `jsu-lockup-horizontal-light.svg` | Nav on dark backgrounds (over the hero), mobile menu, footer: mark plus a white/orange wordmark |
| `jsu-lockup-horizontal.svg` | Nav on light/stone backgrounds: mark plus a navy/orange wordmark |
| `jsu-mark.svg` | Octagon mark alone, with a white backing so "SU" reads white on any background |
| `jsu-wordmark.svg` / `jsu-wordmark-light.svg` | Wordmark alone (dark / light versions) |
| `jsu-logo-full.svg` | Stacked: mark above the wordmark |

- In the nav, use `<img>` tags pointing to these files with explicit `width`/`height`, about 44px tall on desktop and 36px on mobile. Swap between the light and dark versions when the nav background changes (cross-fade two stacked `<img>`s; don't swap `src`).
- **Never** recolour, re-trace, blur, rasterise or scale these with CSS filters.
- For the preloader, inline the **contents** of `jsu-mark.svg` and `jsu-wordmark.svg` so their parts can be animated (see A5).

## A4. Typography: the current fonts read as "AI template"

The client says the heavy, condensed, ALL-CAPS headline plus tracked-out small-caps labels is exactly the look of AI-generated sites. Change the type system.

**New rules (add to `CLAUDE.md`):**
- **No tracked-uppercase "eyebrow" labels anywhere.** That means no `JAY SHIVRAY UDYOG SAMUH · NASHIK, MAHARASHTRA`-style lines, no `EST. 2021 | HEADQUARTERS` rows and no letter-spaced micro-caps. Delete the hero eyebrow and restyle the hero meta row (see A6).
- **Headlines in sentence case**, not ALL CAPS. Uppercase is allowed only on the fort signs and milestone stones, because real signage is uppercase.
- **No "·" middle-dot separators** used as decoration.

**Fonts.** Build `/type-test.html`, a page that renders the **real hero** (headline, Marathi line, supporting paragraph, CTA), **one About paragraph** and **one milestone stone** in three pairings, with buttons at the top to switch between them live:

- **Option A: "Made in Mumbai" (default, apply sitewide)**
  - Display and UI: **Anek Latin** (by Ek Type, a Mumbai foundry; Google Fonts, variable). Use the SemiCondensed or Condensed width at weight 650–750 for headlines, normal width at weight 500 for UI.
  - Marathi: **Anek Devanagari** (the same family, so Marathi and English feel designed together). Keep **Tiro Devanagari Marathi** only for the fort names and the big Marathi section words (heritage voice).
  - Body: **Source Serif 4** (optical-size axis, regular 400, line-height 1.6) for paragraphs. It reads like a printed annual report, not a SaaS page.
- **Option B: "Annual report"**
  - Display: **Gambetta** (Fontshare, a sharp editorial serif) at weight 600 for headlines
  - UI and labels: **Anek Latin** 500
  - Body: **Source Serif 4**
  - Marathi: as in A
- **Option C: "Engineering"**
  - Display: **Hubot Sans** (GitHub, variable width: use the Condensed width at weight 800 for headlines, Expanded width for numbers)
  - Body: **Source Serif 4**
  - Marathi: as in A

Self-host every font as woff2 in `/assets/fonts/`. Define the stacks as tokens (`--font-display`, `--font-ui`, `--font-body`, `--font-mr`, `--font-mr-heritage`) so switching the whole site to B or C later means changing a few lines in `tokens.css`. Remove Big Shoulders Display and Schibsted Grotesk. Hero headline size: about 44px on mobile to about 128px on large desktop, line-height about 0.98, weight per option. Remember it is sentence case now.

## A5. Preloader: a real logo intro **and** outro

Currently only the octagon border appears. Rebuild it so it reads as a confident brand moment. Total time is **2.6s or less**. It plays **on every full page load and refresh of the homepage** (remove the once-per-session rule). Clicking or pressing any key skips it.

**Intro (logo builds):**
1. The stone background with grain is visible immediately (no white flash).
2. The **outer orange octagon** draws itself as a stroke (about 0.5s), then becomes solid.
3. The **white ring and navy body** fill in from the centre outwards, using a clip-path circle that grows (about 0.35s).
4. The **J's four colour bands** reveal one after another from top to bottom: red → yellow → green → sky (about 0.08s apart).
5. The **"SU"** reveals with a diagonal mask wipe that follows the letter's slant (about 0.3s).
6. The **wordmark** (`jsu-wordmark.svg`, inlined) appears under the mark: "JAY SHIVRAY UDYOG" reveals left to right with a mask, then "The Jagtap Group" fades up.
7. Hold for 0.25s.

**Outro (the part the client asked for):**
8. The wordmark fades out. The **mark flies to its exact position in the nav** (FLIP technique: measure the nav logo's bounding box and tween the preloader mark's x/y/scale to it, `power3.inOut`, about 0.7s).
9. At the same time, the stone preloader background **splits like fort gates**: the left half slides left and the right half slides right (a vertical split this time, like doors opening), revealing the hero.
10. The moment the flying mark lands, swap it for the real nav logo with no visible jump, and the hero headline reveal starts.

Reduced motion: show the complete logo for 0.5s, then cross-fade to the page. No flight.

## A6. Hero corrections

- **Remove** the eyebrow line.
- **Remove** the meta row (`EST. 2021 | HEADQUARTERS: NASHIK | 10 BUSINESS DIVISIONS`). Replace it with one quiet line at the bottom left in the body serif *italic*, about 16px, at 70% opacity: *Nashik, Maharashtra — since 2021*.
- Headline in sentence case: **Building infrastructure. / Creating opportunities. / Transforming tomorrow.** Keep "tomorrow." in saffron.
- **Scroll bug (screenshot 3):** after scrolling, the hero meta row and the "SCROLL" cue ended up overlapping the nav logo at the top of the screen. Every hero element must fade out completely and stay below the nav while it parallaxes. Nothing from the hero may render over or behind the nav. The scroll cue must be `position:absolute` inside the hero, never fixed.
- Keep the background zoom and the clip-into-a-framed-panel handoff. They were approved.

## A7. Styleguide

Update `styleguide.html` for all of the above: new fonts, no stripe, the new logo files on light and dark, no eyebrow labels. Add the new components from Part B (milestone stone, information board).

---

# PART B — NEW SECTIONS: ABOUT, JOURNEY, INFORMATION BOARD

## The design language (add to `CLAUDE.md`)

> **"Signs of the road and the fort."** Every distinctive visual on this site is based on real signage from Maharashtra: the **fort plaques** in JSU's office (black, gold letters, hanging rods), the **highway milestone stones** on Indian roads (a white stone with a coloured rounded cap), and the **project information board** at every Indian construction site (a white board on two posts listing the work's details). Use these instead of generic cards, counters and icon grids.

## Verification flags (build this once and reuse it)

Some approved facts are still **pending client verification**: the legal entity name (the content says LLP, the office signboard says Pvt. Ltd.), the project counts, the districts and the ₹508 Cr figure. Mark such elements with `data-verify="pending"`.
- Normal view: nothing visible.
- If the URL has `?review` (e.g. `index.html?review`): pending elements get a dashed amber outline and a small tag reading "Pending verification" on hover. This is for client review meetings.
- Keep a list in `docs/verify.md`.

## Section headings: Marathi first (applies to every section from now on)

There are no eyebrow labels. Each section opens with:
- A **large Marathi word** in Tiro Devanagari Marathi, saffron, about 72–120px (it acts as the section's mark), and
- Under it, the English heading in the display font, sentence case, navy.
- The Marathi word reveals by a mask wiping left to right; the English heading by lines (SplitText).

---

## B1. About: "ओळख / Who we are" (`#about`)

**Background:** stone. It comes straight after the hero's framed-panel handoff.

**Layout (desktop, 12-column grid, asymmetric):**
- **Columns 1–4:** the section heading (ओळख / Who we are). It stays sticky while the right column scrolls.
- **Columns 6–12:**
  - **Statement** in the display font, about 36–48px, navy, line-height 1.15:
    "JSU | The Jagtap Group is a Maharashtra-based infrastructure and construction organisation operating through Jay Shivray Udyog Samuh LLP." Put `data-verify="pending"` on the span "Jay Shivray Udyog Samuh LLP".
    Scroll effect: the words start at 25% opacity and settle to 100% **one line at a time** (not word by word) as the paragraph crosses the middle of the viewport. Keep it subtle.
  - Below it, two columns of **body serif** (Source Serif 4, 18px) with the approved copy:
    - "Established in 2021, the organisation has developed its presence across water supply infrastructure, road and highway construction, civil engineering, building construction, construction materials, and plant and machinery operations."
    - "With its corporate headquarters in Nashik, JSU undertakes infrastructure assignments through direct contracting, joint venture arrangements, and subcontracting engagements. The organisation focuses on disciplined project execution, quality, safety, professional management systems, and long-term relationships with clients and project stakeholders."
  - **One tall image** (4:5) with a slow inner parallax: the image moves about 8% inside its frame. Use a placeholder: a navy-deep block with a subtle contour pattern and an image-icon-free label "Placeholder — site photograph". Caption under it in serif italic, 14px: *Representative image.* Add the shot to `docs/media-needed.md` (water pipeline or road works, golden hour).
- **Mobile:** stacks. The heading isn't sticky; the image goes after the text.

## B2. Journey: "प्रवास / Our journey" (`#journey`): the milestone road

This is the signature moment of Prompt 02. Build it carefully.

**Concept:** the company's history is a **road**, and each chapter is an **Indian highway milestone stone** beside it. Built road = the past. A dashed survey line = the future (Vision 2040), the road still to be built.

**Milestone stone component (`.milestone`):**
- The shape of a real Indian milestone: a white/stone-coloured rectangular body with a **semicircular rounded cap** on top. The cap is **saffron** (like a coloured highway cap). A subtle bottom shadow sits where it meets the ground, with a slight stone texture and soft edge shading so it looks physical, not flat. Draw it as SVG plus CSS.
- **In the cap:** a short Marathi word in Anek Devanagari, white, bold.
- **In the body:** the year, big, in the display font, ink colour. Uppercase is allowed here since it's signage.
- Next to each stone is a text block: a title in the display font (sentence case, 24–28px) and 1–2 lines of body serif.

**The five milestones (approved content only):**

| Cap (Marathi) | Body | Title | Text |
|---|---|---|---|
| सुरुवात | 2015 | The journey begins | Dr. Tushar Jagtap enters the construction industry, executing road works as a subcontractor. |
| अनुभव | 2015–21 | Learning on the road | Six years of practical experience building roads under established main contractors. |
| स्थापना | 2021 | JSU is founded | Starting with Jal Jeevan Mission water supply works, built on entrepreneurial capital and supplementary banking support. |
| आज | Today | A diversified group | Ten business activities, from water supply and highways to RMC, aggregates and machinery. Approximately 40–50 projects undertaken, around 30–35 completed. Put `data-verify="pending"` on the project-count sentence. |
| ध्येय | 2040 | Vision 2040 | To be among Maharashtra's leading infrastructure groups, with a nationwide presence. |

**Desktop interaction (≥1024px): pinned horizontal scroll**
- The section pins. Vertical scroll drives a **horizontal track** (about 400–450vw total).
- Along the bottom third runs **the road**: a dark asphalt band (`--ink`, with a fine grain) and a dashed white centre line that **draws as you scroll** (stroke-dashoffset scrubbed to progress).
- Milestones stand on the roadside at intervals. As each reaches about 65% of the viewport width, it **rises from the ground** (translateY 40px → 0, with the shadow growing), its cap colour fills from the bottom up, and its text fades in.
- After the "आज / Today" stone, the asphalt **ends**. The road continues as a **dashed survey outline** with small surveyor's pegs (tiny saffron-topped stakes) up to the 2040 stone, which is drawn as an **outlined (not filled) stone** in saffron line art. Visually: "the road we're still building."
- A small progress indicator in the top-right reads like a road distance marker: `km 0 → km 2040`, in the UI font. The number interpolates with scroll.

**Mobile/tablet (<1024px):** no pin. The road runs **vertically** down the left edge, with milestones and text stacked to its right. The centre line draws as you scroll, and stones rise in as they enter.

**Reduced motion:** a static horizontal layout with all stones visible and no pin.

## B3. Information board: "माहिती फलक / JSU at a glance" (`#at-a-glance`)

**Concept:** replace the usual "numbers that count up" row with a recreation of the **project information board** found at every Indian construction site.

**The board:**
- A large rectangular board, slightly off-white (`#FBF8F2`), with a thin navy border and a 4px inner rule. It stands on **two square steel posts** going down to the bottom of the section, and the posts cast a soft shadow on the stone background.
- **Header band:** navy, with white text: "माहिती फलक" in Anek Devanagari, then "Information board" in the UI font.
- **Body:** a two-column table with ruled rows, like a real site board. The left column is labels in the UI font, navy. The right column is values in the display font, ink, larger.

| Label | Value |
|---|---|
| Name of organisation | Jay Shivray Udyog Samuh (pending verification of LLP or Pvt. Ltd.) |
| Brand | JSU — The Jagtap Group |
| Established | 2021 |
| Headquarters | Nashik, Maharashtra |
| Business activities | 10 |
| Districts with project experience | 8 — Nashik, Satara, Raigad, Thane, Jalgaon, Dhule, Nandurbar, Ahilyanagar |
| Major ongoing projects | 5 |
| Allocated work value of ongoing projects | ₹508 Cr* |

- A footnote in serif italic, 13px, under the table: *\*Combined reported JSU allocated work value of five ongoing projects. Not annual turnover, billed revenue or certified completed work.*
- Mark the legal-name, districts, project-count and ₹508 Cr rows `data-verify="pending"`.

**Animation:**
- The board **drops and settles** into the posts (a small weighted bounce, no more than 6px).
- The rows appear one after another as if being **painted on**: each row's value is revealed by a mask wiping left to right, 0.08s apart.
- Numbers (2021, 10, 8, 5, 508) roll up like an **odometer** (vertical digit columns), once only.
- Mobile: the board goes full width, the posts get shorter, and the table rows stack the label above the value.

---

## QUALITY CHECKS BEFORE REPORTING

- [ ] Open `index.html` **directly from disk** (double-click). The preloader intro and outro play, the mark lands in the nav, and the hero animates. There are no console errors.
- [ ] Refresh plays the preloader again. Clicking skips it.
- [ ] No stripe, no tracked-uppercase labels, and no ALL-CAPS headlines (except signage) anywhere.
- [ ] Logos are sharp at 1× and 2× DPI on light and dark backgrounds.
- [ ] `type-test.html` switches between A, B and C live.
- [ ] `?review` shows all pending-verification items.
- [ ] The journey pin works with Lenis (no jitter). Use `ScrollTrigger.refresh()` after fonts load. The horizontal track is the correct length at 1280, 1440 and 1920 widths.
- [ ] Check at 375, 768, 1024, 1440 and 1920 widths: no horizontal overflow, and nothing overlaps the nav.
- [ ] Reduced motion works for every new section.
- [ ] Before reporting, compare each section to the anti-AI rules in `CLAUDE.md`. If anything looks like a template, redesign it.

## WHEN DONE

Reply with:
1. The files changed and created
2. How each Part A issue was fixed
3. Screenshots, if you can take them, of: the preloader mid-outro, the hero, About, the journey mid-scroll, and the information board
4. Any decisions not covered by this prompt

Then **stop**. Do not commit. Do not start the next section.
