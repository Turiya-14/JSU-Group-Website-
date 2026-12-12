# Fix round (Dec 2026): nine items from Viraj

Details and measurements: `docs/decisions.md` → "Fix round (Dec 2026)". Not committed, not deployed.

| # | What | Status | Note |
|---|---|---|---|
| 1 | Outro / intro broken (empty outline on stone) | done | Root cause: a 7 s main-thread block in forts.js. Fixed; preloader markup is the finished logo, paused timeline started after setup, lag smoothing during the intro, watchdog. Full 2.6 s intro plays frame by frame. |
| 2 | Journey: corner year badge | done | Removed from markup, CSS, JS and styleguide. |
| 3 | Journey: clipped text (Vision 2040) | done | Text beside every stone; all texts inside the frame at 5 desktop sizes × 9 scroll points; phones/tablet/reduced motion checked. |
| 4 | Journey: road after Today | done | Dashed unfinished road, cones, "Work in progress" sign, barricades, 2040 stone. |
| 5 | Cabin / room names | done | Removed site-wide (pages, styleguide, CSS, build script, backups, docs); docs/prompts untouched. |
| 6 | Leadership portraits | done | Signboards removed; identical frames and card layout for both leaders. |
| 7 | Slow navigation to Home | done | About → Home 9.3 s → 2.2 s (headless); intro once per visit; Home prefetched. |
| 8 | Extra spacing | done | Section spacing one step tighter site-wide; directions text centred. |
| 9 | Directions sketch | done | Real roads and landmarks; "Not to scale" label and caption removed. |

# Progress: Prompt 09 (client review changes, round 1)

The prompt is `docs/prompts/JSU_Prompt_09_Client_Changes.md` (one prompt, C1 → C9 → Final). Extra from the user in chat (30 Nov 2026): remove the certifications note; manage the credits.
Resume rule: read `CLAUDE.md`, this file and `docs/decisions.md`, then resume from the first row below that is not `done`.

| Row | What | Status | Note |
|---|---|---|---|
| C1 | Contact: details visible without scrolling + homepage strip | done | Quick panel (plate, 4 action rows, button), cue, form section, homepage compact rows. Fits 1366×768, 1440×900, 1920×1080; Call + WhatsApp on 375×667. Manifest CORS error fixed. |
| C2 | Leadership: team photo, "the Mavle of JSU" | done | Tagline + framed mount (21:9 / 4:3) with fort rail and caption, placeholder, `js/team.js`; on leadership.html and the homepage. Media docs, `assets/img/team/`. Also fixed a pre-existing 375px overflow from the letter. |
| C3 | Inner pages: direction-sign next link | done | Navy direction board (पुढे + page, road arrow) right, bhagwa Back to top left, on all six inner pages in order; band 64px/48px. Footer back-to-top script now serves both. |
| C4 | Footer: MakeMyCampaign link | done | Link in `partials/footer.html` (new tab, sr note, saffron underline), stamped to all 7 pages; verify.md item 39 confirmed; credits.md updated. |
| C5 | Footer: map credit removed, licence kept out of sight | done | Removed from the footer (stamped). `LICENSES/INDIAN-SHAPEFILES.txt`, credits.md, HTML comment by all 8 inline map SVGs. |
| C6 | Journey: speed, construction ending, year badge | done | Stones complete before the centre (measured); covers instead of clip-path; CSS milestone stone; year badge with odometer; DLC/GSB/earthwork + string line + barricades; closed 2040 stone fills solid; homepage + about.html; phone + reduced motion checked. |
| C7 | Six Forts: no step indicator, heading, Raigad clearance | done | Indicator removed; heading changed; text higher with a JS fit check (≥48px above the tallest fort at 1024/1280/1366/1440/1920); closing line in the clear band. |
| C8 | Projects: schematic note removed | done | Note and CSS removed (homepage, projects stack + 5 details, styleguide, build script); aria-labels "Illustrative drawing of a …"; decisions/todo/media notes updated. |
| C9 | Logo: sharp in nav and footer | done | Clean exports in `assets/brand/web/` (`tools/clean-logos.js`), one-line lockups, whole-pixel sizes and nav heights, pixel snapping, preloader clears props. Screenshot: `docs/review-09/c9-logos.png`. |
| Extra | Certifications note removed (user, in chat) | done | Removed from homepage + services.html, CSS and build script; todo updated. |
| Final | Pages × widths, styleguide, docs, review note | done | 7 pages × 6 widths from file:// clean (overflow, nav, pins, console); reduced motion, keyboard (map-marker focus fixed), ?review checked; `tools/collect-verify.js` + `docs/client-review.html`; styleguide 24–28; change-requests, verify, `docs/review-prompt-09.md`. Not committed, not deployed. |

# Order of work (user's instruction, 29 Nov 2026, in chat)

1. **Finish Prompts 03 + 04 completely first**: 04-B and the 04 Final step (QA, styleguide, morning review). See the 03 + 04 table below.
2. **Then Prompts 05 + 06** (table directly below), as one continuous run.
3. **Then Prompts 07 + 08** (`docs/prompts/JSU_Prompt_07_08_Inner_Pages_and_Polish.md`).

Resume rule: read `CLAUDE.md`, this file and `docs/decisions.md`; continue with the first prompt in the order above that is not finished, from its first row that is not `done`.

# Progress: Prompts 07 + 08

The prompt is `docs/prompts/JSU_Prompt_07_08_Inner_Pages_and_Polish.md`; one continuous run. Homepage backup before any structural change: `docs/backup/index.before-07.html`.

| Part | What | Status | Note |
|---|---|---|---|
| 0 | Confirm 05 + 06 complete | done | All 05 + 06 rows done; handover in `docs/review-prompts-05-06.md`. |
| 07-A | Shared partials, final nav, page transitions ("the gates") | done | `partials/nav.html`, `partials/footer.html`, `tools/stamp-partials.js`, `docs/howto-partials.md`; `js/transitions.js` + gates CSS; preloader only on fresh loads. Tested from file:// (index → gallery → index#forts). |
| 07-B | Inner pages: about, leadership, services, projects, contact; gallery consistent | done | Built from the homepage sections (identical copy); page heroes with fort signs, breadcrumbs (+ BreadcrumbList), next-page links, per-page meta. Services: ten anchored division blocks with related projects. Projects: five detail blocks with large drawings, title blocks and mini-maps. Contact: directions + location sketch. Tested from file:// at 1440 and 375: no overflow, one h1, no console errors. |
| 07-C | Homepage becomes the overview | done | Order as briefed; teasers for leadership, message and contact; values/social moved to about.html; "Read more"/"All project details" links. Undo steps in decisions.md (07-C). Tested at 1440 and 375: no overflow, 4 pins in order, 25 pending items. **Prompt 07 is done.** |
| 08-A | Design polish, motion inventory, anti-AI audit | done | `text-wrap: balance` on headings, `pretty` on text (site-wide); focus rings 2px with 3px offset; Marathi line-heights checked (no clipping; ledger raised to 1.3). `docs/motion-inventory.md` (25 rows), `docs/anti-ai-audit.md` (weakest: Beyond business, then Values). |
| 08-B | Performance, accessibility, SEO | in progress | |
| 08-C | Client review pack and launch docs | todo | |
| Final | Every page, every width, handover | todo | |

# Progress: Prompts 05 + 06

The prompt is `docs/prompts/JSU_Prompt_05_06_Leadership_Vision_Gallery_Contact.md`; the user asked for the whole file as one prompt (no stop between parts).

| Part | What | Status | Note |
|---|---|---|---|
| 0 | Finish 04 (done in the 03 + 04 table), hash deep links during the intro | done | 04-B and the deep-link fix were completed under the 03 + 04 table (its Final step). |
| 05-A | Leadership (`#leadership`) | done | Raigad/Rajgad signs over labelled portrait slots, Chairman 1–7 and MD 9–12 (20vh lower), title-block CV, achievements with ₹508 crore note. |
| 05-B | Chairman's message (`#message`) + Vision 2040 (`#vision`) | done | Letter on letterhead (paragraphs 1–6, sign-off, signature space shown only in ?review), paragraph 7 as the pull quote. Vision: pinned 150vh pour with wave edge and four annotations, mission end beat; phones scrubbed. |
| 05-C | Values (`#values`) + Social responsibility (`#social`) | done | Vision statement + six-value ruled ledger (Marathi flagged); Beyond business band with three hand-drawn line icons and awards note. **Prompt 05 is done**; continuing to 06. |
| 06-A | Gallery teaser (`#gallery`) + `gallery.html` | done | Film strip (drifts, speeds up with scroll velocity, pause button, reduced motion = static), gallery.html with tabs, contact-sheet rows from `js/gallery-data.js` (30 placeholders), lightbox (keys, swipe, focus trap, MP4/YouTube-nocookie on click). Nav now has Leadership. |
| 06-B | Contact + careers (`#contact`) | done | Brass name plate, phone/email links, Google Maps link (no iframe), business and careers copy; underlined form with inline validation, WhatsApp (primary) and email actions. Tested: errors, focus, composed WhatsApp text. |
| 06-C | Footer + launch basics | done | Footer on index + gallery (division links open their Services row via `#services-<key>`, fort links reuse the forts scroll, flag back-to-top). Favicons, manifest, og-image.jpg (rendered from `tools/og-template.html` by `tools/make-launch-assets.js`), meta/OG/Twitter, Organization JSON-LD, 404.html. |
| Final | One QA pass, styleguide, morning handover | done | From file:// at 375/768/1024/1440/1920: no overflow, no console errors, pins in page order (journey, forts, projects, vision). All hash links resolve; one h1; no duplicate ids. Nav fits at 1024 (42px to the button). Reduced motion, ?review (38 items on the homepage), real-Tab keyboard pass. First load ≈ 840 KB gzip (≈ 600 KB fonts). Styleguide sections 16–23. Handover: `docs/morning-review.md`. **Prompts 05 + 06 are done.** |

# Progress: Prompts 03 + 04 (unattended run)

Resume rule (old): read `CLAUDE.md`, then this file and `docs/decisions.md`, then continue from the first step that is not `done`.

| Step | What | Status | Note |
|---|---|---|---|
| 0 | Confirm Prompt 02 complete | done | All checks pass; CLAUDE.md project notes were already corrected in Prompt 02. |
| 03-A | Six Forts (`#forts`) | done | Pinned ridge route + vertical mobile route built and tested from file:// (1440, 375). |
| 03-B | Services (`#services`) | done | Material sample index finished and tested from file:// at 375, 768, 1024 and 1440, with reduced motion, keyboard and touch. **Prompt 03 is done.** Stopped here for review (CLAUDE.md rule 2: stop at the end of each prompt). |
| 04-A | Major projects (`#projects`) | done | Five drawing sheets (plan + main view + section/detail, title block, stamp), pinned pile and ₹508 Cr summary on desktop, column on phones. Tested from file:// at 375, 768, 1024, 1440 and 1920, with reduced motion and `?review` (18 items). Stopped here for review. |
| 04-B | Where we work (`#presence`) | done | Real district map (datta07/INDIAN-SHAPEFILES, MIT; 36 current districts incl. Palghar), ~39 KB, shared borders identical. Scrubbed saffron fill from Nashik outward, HQ pin, four milestone markers with tooltips, Ratnagiri hatch, list ↔ map highlight, legend. Tested from file:// at 375, 1024 (reduced motion + `?review`: 22 items) and 1440. **Prompt 04 sections are all built.** |
| Final | QA, styleguide, morning review | done | Hash deep links fixed (land on the section after the intro; links used during the intro are queued). Full-page walk from file:// at 375, 768, 1024, 1440, 1920: no overflow, no console errors, pins in order (journey, forts, projects). Styleguide sections 12–15 added. Handover: `docs/review-prompts-03-04.md` (copied to `docs/morning-review.md`). **Prompts 03 + 04 are done.** |

## Carry into the Final step

- **Deep links during the intro (fixed in the Final step: `JSU.goToHash` in `js/main.js`).** While `html.is-intro` is set (`overflow: hidden`, Lenis stopped), Lenis holds a stale scroll limit (seen: 9,407px against a real 15,928px at 1440). It corrects itself the moment the intro ends, so normal scrolling and nav clicks are fine. Still to check: opening `index.html#services` (or any hash) directly. The browser jumps to the anchor before the pins exist and before the intro, so the visitor may land in the wrong place. If so, re-scroll to `location.hash` once the intro has landed and `ScrollTrigger.refresh()` has run.
- **How the file:// checks were run.** The desktop app's browser pane renders local files as a static snapshot (no CSS or JS), and the local preview server was not available in the unattended run. Checks used headless Chrome driven over the DevTools protocol from a scratch script (not part of the site). Wait for `is-intro` to clear before scrolling in tests.
