# Decisions made without the client (Prompts 03 + 04)

One line each: what was chosen and why.

## Step 0
- CLAUDE.md "Project notes" already describe classic scripts and no stripe (fixed in Prompt 02); the only remaining "ES modules" mention is rule 8 itself ("No ES modules"), so no edit was needed.

## 03-A Six Forts
- Section heading, intro line and the step-1 list sit above the pinned stage in normal flow; only the ridge "experience" pins (so the heading is read before the pin starts).
- Seven snap stops over ~6 × 70vh: one per fort plus the closing line ("From Shivneri's question to Raigad's decision.") as the last stop.
- Snapping is done through Lenis (`lenis.scrollTo` after 150ms of idle scroll) instead of ScrollTrigger's `snap`, which can fight Lenis smoothing.
- Flag moves with manual point-at-length interpolation (no MotionPath plugin to vendor).
- Fort outlines turn saffron once the flag has passed them, so the walked route reads at a glance.
- The ridge peaks: Sindhudurg drawn low at sea level with wave lines, Raigad highest, as asked; geography is poetic, not to scale.
- On phones the closing line also appears at the end of the list, so the section ends the same way everywhere.
- The step indicator numerals double as buttons (Lenis scrolls to that fort); each has an English aria-label ("Shivneri: Where it all begins.").

## 03-B Services
- Division names keep the capitalisation of the approved copy ("Water Supply & Pipeline Infrastructure"): they are the divisions' names, not headlines. The three group headings are sentence case ("Plant & machinery").
- Division numbers use ink at 62%, not the briefed 50%: 50% fails WCAG AA on stone at 15px. Added as the `--ink-62` token.
- Text on the textures: pale materials (bridges, building, RMC, sand, machinery) carry ink, so the name does not "turn to stone" on those rows; dark materials carry stone. Descriptions are full ink on pale materials and full stone on the two busiest dark patterns (blueprint grid, aggregate chips), measured from rendered pixels: every row's description is above 4.5:1 for at least 95% of its background.
- The aggregate texture was toned down (darker base `--mat-aggregate`, greyer light chips) because stone text on the original speckle measured about 3:1.
- Material base colours moved into `css/tokens.css` as `--mat-*`, per the "use the tokens" rule; the pattern layers stay in `css/textures.css`. The machinery texture uses `--saffron` itself, as briefed.
- On hover devices, the description line is always reserved (two lines at 80ch) so hovering never shifts the rows below; every row is the same height (142px at 1440). An open row drops that reserved line, because its panel shows the description.
- The texture also wipes in on keyboard focus, so keyboard users see the same state as mouse users.
- Under 900px the open row stays on stone and the texture shows only as the thin band at the top of the open content, as briefed. Above 900px the open row keeps its texture and the band is hidden (it would sit directly under the textured row).
- The placeholder image slot is filled with the division's own texture, labelled "Placeholder — [division] photograph", so an empty slot still reads as part of the index.
- Phones: the number and "+" columns narrow (1.75rem) so the names (28px minimum, as briefed) wrap less.
- The texture tiles' SVG filter region is pinned to the tile (`x=0 y=0 width/height=100%`); with the default region, `stitchTiles` showed square seams every 320px in the concrete mottles.

## 04-A Major projects
- The heading sits on stone; the sheets lie on a stone-dark "drafting table" band below it. The whole section was not put on stone-dark because the saffron Marathi heading measures 2.99:1 there (just under the 3:1 large-text minimum).
- ~~Every sheet carries a small italic note, "Illustrative schematic. Not to scale."~~ **Removed at Viraj's request, 30 Nov 2026 (Prompt 09, C8).** Honesty now sits in the markup: each drawing's `aria-label` begins "Illustrative drawing of a water supply scheme / cement concrete road / vehicular underpass", and the drawings carry no dimensions or numbers.
- Each drawing has a plan view above its main view (elevation, cross-section or longitudinal section) and a section or detail beside or below it. With the main view alone, the drawing column (63% of a landscape sheet, so almost square) was half empty.
- Drawing labels are words only (ESR, PQC slab, DLC, GSB, Subgrade, Valve chamber, Cover, Clearance, Clear span…); dimension lines carry words, never numbers.
- Strokes stay about 1.25px and labels about 11px on screen at any sheet size (9.5px on phones); `js/projects.js` sets them in viewBox units. Secondary labels (`dw-minor`) are hidden under 600px so the drawings stay legible.
- Sector values written with "·" in the brief ("Urban water supply infrastructure · AMRUT 2.0") are shown as two lines in the title block instead, because CLAUDE.md bans the middle dot as a separator.
- Title block layout: label at the top left of each ruled cell, as on real title blocks. Value and arrangement share a row, as do status and sheet number.
- Project names keep the capitalisation of the approved copy (they are names, like the Services divisions).
- The summary label is sentence case: "Combined reported JSU allocated work value" (the brief had it in lower case).
- The "Ongoing" stamp is the darker `--saffron-deep` (large text on paper), at 0.9 opacity with an SVG noise mask for uneven ink, and `mix-blend-mode: multiply` so the title block's rule shows through. It is hidden from screen readers; the Status row says the same.
- Sheet landing positions use fixed values (rotations −0.6°, 1.1°, −1.4°, 0.7°, −0.3°; offsets of a few px) instead of `Math.random()`, so the pile looks the same on every visit.
- Pin length is 5 × 80vh with six stops (five sheets and the summary); snapping is done through Lenis, as in the Six Forts. Scrolling back slides the top sheets off again.
- Each drawing draws in once, the first time its sheet arrives; scrolling back and forth does not replay it.
- The first sheet is already on the table and draws in as the table reaches 45% of the viewport, before the pin starts.
- For the summary the pile scales down (about 0.76) and moves to the content edge, rather than sliding off the screen.
- `buildOdometer` from `js/glance.js` is now shared on `window.JSU` so the ₹508 Cr summary rolls the same way as the information board (one added line in `glance.js`, no behaviour change there).

## 04-B Where we work
- **Boundary data:** INDIAN-SHAPEFILES (datta07, MIT) instead of DataMeet, because DataMeet's district map is Census 2011 and has Thane and Palghar as one district; filling "Thane" would have also filled Palghar. Credited in `docs/credits.md`.
- The map is simplified to about 39 KB of path data. Each district's path is defined once and reused with `<use>` for the outline, base fill, saffron fill and border layers, so the extra layers cost almost nothing.
- The state outline comes from a stroke under the district fills (only its outer half shows), not from a separate outline path.
- The fill is scrubbed with scroll (map top at 80% of the viewport to map centre at 52%), so it is complete by the time the whole map is in view. Each fill grows from inside its district (scale from the label point, which is always inside the shape), in the briefed order from Nashik outward. The HQ pin is there from the start, as the origin.
- Labels, the HQ pin and the project markers are an HTML layer over the SVG, so text stays 12px whatever the map's size. The SVG has a `<title>` that describes the whole map for screen readers; the labels layer is `aria-hidden`.
- Under 600px the on-map labels and the HQ callout are hidden (all eight districts sit in the western third of the state, about 110px wide on a phone); the list under the map names the districts and the legend names the headquarters.
- Added a small legend under the map (saffron "Reported project experience", hatch "Ratnagiri (project location)", milestone "Ongoing project", and on phones "Headquarters — Nashik"). The wording is taken from the approved intro and the brief.
- The HQ label is a small callout ("Headquarters — Nashik") to the right of the pin with a short leader; the Ratnagiri label sits outside the narrow district with a leader.
- Project markers are moved a few km off their exact points where they would collide: Mahad and Poladpur are about 12 km apart, so each is nudged about 9 km apart from the other; the Nashik project marker sits just left of the HQ pin. Positions are representative, not survey-exact.
- Project markers are buttons (24px tap targets) with a tooltip on hover, keyboard focus or tap; Escape or a tap elsewhere closes it. Tooltips open to the right because all four markers are on the west coast side.
- The district names in the list are buttons: hover or focus outlines the district on the map; a click or tap keeps it outlined (`aria-pressed`). Hovering a reported district on the map marks its name in the list.
- Text column in desktop columns 9–12 (the brief says 8–12): one empty column between the map and the text gives the map's east edge room.
- Ratnagiri carries `data-verify` on its label and legend entry (SVG elements can't show the review outline).

## 05 (Prompts 05 + 06 run)
- Order of work changed at the user's request in chat: Prompts 03 + 04 were finished completely (incl. their Final step) before 05 + 06; 07 + 08 come after.
- Bug fix: with `motion-fallback` (animation library missing) the swinging fort signs stayed invisible; `.motion-fallback .fort-sign--swing` now shows them (components.css).
- **05-A:** the Chairman's block is split into a portrait column (5fr) and a text column (6fr) inside desktop columns 1–7; the MD block (9–12) stacks, with a smaller portrait. The text column starts level with the portrait, below the sign.
- **05-A:** portrait slots show the JSU mark at 8% as a watermark (opacity on the `<img>`; the brand file itself is untouched) and "Portrait to be supplied". No faces, real or generated.
- **05-A:** the education list reuses the drawing-sheet title block (label at left, value at right); labels "Education" and "Recognition" are added for the ruled cells.
- **05-B:** the message heading sits on stone and the letter on a stone-dark table band below it (the saffron Marathi heading would be 2.99:1 on stone-dark, under the 3:1 large-text minimum). Same pattern for the Social heading in 05-C.
- **05-B:** paragraph 7 is moved out of the letter to become the pull quote (not repeated inside the letter), so it is read once. The pull quote sits on stone, so the saffron words use `--saffron-deep` (3.4:1 at that size).
- **05-B:** the letter's sign-off has an empty signature space with a dotted baseline; its "Signature to be supplied" tag appears only with `?review`. No handwritten signature was imitated.
- **05-B Vision:** the numerals' outline is drawn with an SVG morphology filter (a 1.5px ring outside the glyphs) instead of `-webkit-text-stroke`, which showed the variable font's internal overlap seams on the 2 and the 4.
- **05-B Vision:** the fill is a clipped background (solid saffron plus a 180px wave tile) positioned from JS; the wave drifts about 0.2px per frame and bobs ±1.4px, only while the section is on screen.
- **05-B Vision:** the four commitments sit beside the numerals at the heights where the fill passes 25 / 50 / 75 / 100%, alternating left and right, each with a saffron leader and tick (like level marks). The fill completes at 86% of the pin; the mission appears at 90%.
- **05-B Vision:** the Marathi २०४० is gold as briefed (an exception to "gold only for fort signs"); the "Our mission" label is stone, not gold.
- **05-C:** values rows react to hover only. They contain nothing focusable, and adding tab stops just for a decorative rule would add empty keyboard stops.
- **05-C:** the three relief items put the drawing to the left of the label in a hairline-divided row, not "icon on top" cards (CLAUDE.md rule 6). The drawings are original line art: a bed, an oxygen cylinder, an ambulance side view; no people.

## 06-A Gallery
- Placeholder frames are duotone panels built from the Services textures (or the hero contour drawing): grayscale, then a navy or stone multiply. Each is labelled "Placeholder — …" with a "Representative" corner tag; no stock photos were added.
- The film strip pauses on hover and keyboard focus, and has a "Pause the film strip" button (WCAG 2.2.2: moving content longer than 5 seconds needs a way to stop it). The second copy of the frames that makes the loop seamless is hidden from screen readers and the tab order.
- Teaser frames link to the matching gallery tab (`gallery.html#projects`, `#plant`, `#corporate`).
- gallery.html uses the homepage header with a solid nav from the start (`data-nav-solid`, one small addition to `js/nav.js`), because it has no dark hero. Its links point back to `index.html#…`; the full shared-partials system comes in Prompt 07.
- Tabs follow the ARIA tabs pattern (arrow keys, Home/End) and the selected tab is kept in the URL hash, so `gallery.html#videos` opens on that tab.
- `js/gallery-data.js` adds two placeholder-only fields to the briefed ones: `texture` and `tone`, plus `youtube` for YouTube IDs. Documented in `docs/gallery-howto.md`.
- Nav: About, Six Forts, Services, Projects, **Leadership**, Gallery, Contact (fits at 1024px; checked in the Final step). In the mobile menu each link keeps a Marathi word beside it: the forts for the first six (Leadership takes रायगड, the Chairman's office) and संपर्क for Contact.

## 06-B Contact
- The brass plate carries only the address (with "Corporate head office" as its label), so the signage touch stays small; phone and email sit below it as large underlined links.
- The form has no backend: "Send on WhatsApp" opens wa.me with a composed message in a new tab, "Send by email" opens the visitor's email app. A status line says what happened, because nothing is sent by the site itself.
- Validation runs on submit and then live on fields already marked invalid; phone needs at least 10 digits; email is optional but checked if filled. Focus moves to the first invalid field.
- Form submit buttons use the existing button component (primary on-light, outline), not a new style.

## 06-C Footer and launch basics
- Footer text is stone at 80% (brief: 75%) and the bottom bar stone at 60% (brief: 55%): the briefed values fall just under WCAG AA at those sizes on navy-deep with grain.
- Footer division links go to `#services-<key>` (ids added to the ten Services rows); `js/services.js` opens that row for a URL hash, a `hashchange` or a same-page link click. Fort links call `JSU.goToFort(i)` (added to `js/forts.js`, reusing the step indicator's scroll positions); without JS they are plain `#forts` links.
- Back to top: the flag lifts off the pole, then is hoisted from the bottom of the pole to the top over the length of the scroll. Focus moves to `#main` so keyboard users land at the top too.
- "जय भवानी, जय शिवाजी" sign-off and "Website: MakeMyCampaign" credit are included as briefed; both are listed for the client in `docs/verify.md` and can be removed in the footer generator.
- Map credit in the bottom bar: "Map data: INDIAN-SHAPEFILES (MIT License)", linked to the repository.
- Favicons and `og-image.jpg` are generated by `tools/make-launch-assets.js` with headless Chrome (no npm dependencies). `favicon.svg` is a byte-identical copy of `assets/brand/jsu-mark.svg`; the PNG icons put the unchanged mark on stone.
- The OG image headline is sentence case, as briefed ("Building infrastructure. Creating opportunities. Transforming tomorrow."), with the last sentence in saffron; it also carries "सहा गड. सहा विभाग." in gold.
- JSON-LD `Organization` has name, url, logo, telephone, email and address only; no legal name or registration details until verified.
- 404.html: on http(s) a one-line script writes `<base href="/">` so assets load from the site root at any missing URL; from file:// paths stay relative. It has `noindex`. Its one line of copy ("This page isn’t here. The link may be old or mistyped.") is UI text, not a claim.
- The footer is stamped into index.html and gallery.html between `<!-- partial:footer -->` markers (by a scratch script for now); Prompt 07's `tools/stamp-partials.js` takes this over.

## 07-A Shared parts and page transitions
- The nav now links to the inner pages from every page (About → about.html, Services → services.html, …); only "Six Forts" stays a homepage anchor (`#forts`, `index.html#forts` elsewhere), as briefed. "Enquire" goes to contact.html.
- Partials are authored for the homepage; `tools/stamp-partials.js` rewrites `#id` links to `index.html#id` only when the page lacks that id ("where needed").
- The gates overlay lives in the nav partial, so every stamped page has it. The head script reads and clears `sessionStorage['jsu:gates']` before first paint and sets `html.is-gated`; on index.html that also skips the logo preloader (it plays only on a fresh load or refresh).
- Gates use CSS transitions with the briefed curves (power3.in 0.45s closing ≈ cubic-bezier(.55,.055,.675,.19); power3.out 0.55s opening ≈ cubic-bezier(.215,.61,.355,1)), not GSAP, so they also work while the page's scripts are still loading.
- The gates open once the fonts are ready (at most 600ms after the scripts run), so nothing reflows behind the seam. On the homepage, its own setup (pins, splits) can take a moment before they start to open.
- Reveals, fort-sign swings and the hero wait for the gates to open (`JSU.gatesOpened`), so they play in view.
- Failsafes: `motion-fallback` hides the gates; the 4-second head failsafe removes `is-gated`; a back/forward-cache restore clears them.
- Reduced motion: the overlay fades in 150ms (an !important override of the global reduced-motion transition rule, for this overlay only).

## 07-B Inner pages
- ~~Fort signs on the page heroes carried each fort's office department line under the fort name.~~ **Removed in the Dec 2026 fix round (item 5): every fort sign now carries the fort name only.** (The table's "why" lines, e.g. "Where it all begins", are the reasons, not the sign text.)
- Inner pages are assembled from the homepage's own sections (from `docs/backup/index.before-07.html`), so their copy is identical. Where a section's Marathi heading would repeat the page hero's, it becomes a plain heading ("Who we are", "What we do", "Get in touch") or a visually hidden one (leadership blocks, project sheets).
- Hero intro lines are approved copy already on the site (About uses the site description; Leadership the closing line of the leadership section, which is then not repeated; Services, Projects, Contact their section intros).
- Canonical URLs are clean (`https://jsugroup.in/about`, not `about.html`), matching `cleanUrls` on the host. Internal links keep `.html` so file:// works.
- About page: the Public infrastructure experience text stays inside the Where we work section (as on the homepage), not as its own section, which would have needed a new, unapproved Marathi heading. The awards paragraph moved to leadership.html#awards; the About page's Social section links to it.
- Leadership page: "See the five projects" now links to projects.html.
- Services page: each open row links to its division block below ("The full division"); the certifications note sits after the ten blocks. Related projects follow the brief: water supply → 01, 03, 05; roads → 02, 04; bridges/VUP → 04.
- Projects page: each detail block repeats the sheet's drawing large, its full title block (with its `data-verify` flags) and a mini-map that reuses the full map's district paths (`<use>`), highlighting the project's district and marker. The NHAI block shows "Location to be confirmed" (flagged) and no map.
- ~~Contact page: the location sketch is drawn from the address words only; roads unnamed, layout schematic, captioned "Not to scale".~~ **Replaced in the Dec 2026 fix round (item 9)** with named roads and real nearby landmarks; no scale caption.
- gallery.html now has the breadcrumb, the next-page link and the stamped partials; its old "Back to the home page" link was replaced by the next-page link.

## 07-C The homepage becomes the overview

The homepage is now: preloader → hero → About (statement + one paragraph, "More about JSU →") → Journey → Information board → Six forts → Services index (each open row has "Read more →" to `services.html#<division>`) → Major projects (stack + summary + "All project details →") → Where we work → Leadership teaser → Message teaser → Vision 2040 → Gallery teaser → Contact strip → Footer.

What moved where:
| Homepage before | Now |
|---|---|
| About: second paragraph and the site photograph | about.html only |
| Leadership: full Chairman and MD blocks, education table, achievements, closing line | leadership.html; the homepage keeps the Chairman's sign, portrait slot, name, role, the first two sentences of the bio, and the MD's name and role |
| Chairman's message: the letter | leadership.html#message; the homepage keeps only the pull quote (paragraph 7) |
| Values (`#values`) | about.html only |
| Social responsibility (`#social`) | about.html (relief items); awards text on leadership.html#awards |
| Contact: details, careers and business text, the enquiry form | contact.html; the homepage keeps a strip with the brass plate, phone, email and "Send an enquiry →" |

**How to undo:** the full homepage as it was before Prompt 07 is `docs/backup/index.before-07.html`. Copy it over `index.html`, then run `node tools/stamp-partials.js` so it gets the final nav (links to the inner pages), the page gates and the footer. Its own sections are untouched by the stamp tool. The scripts it needs (`js/social.js`, `js/contact.js`) and `css/sections/values.css` are still in the project; the backup links them itself.

- The Leadership teaser takes two sentences of the approved bio, cut at a sentence end, not paraphrased.
- `tools/build-inner-pages.js` (with `tools/map-data.json`) rebuilds about, leadership, services, projects and contact from the backup homepage's sections. Use it only for a full rebuild: it overwrites those five pages.

## 08-A Design polish
- Headings get `text-wrap: balance` and paragraphs, list items, definitions and captions get `text-wrap: pretty`, site-wide in base.css, instead of hand-placed `&nbsp;`. Browsers without support simply wrap normally.
- Focus rings: 2px, offset changed from 4px to 3px as briefed; colour stays saffron-ink on stone and saffron on navy (`--focus-color`), already set per surface.
- The value ledger's Marathi words get line-height 1.3 (was inherited 1.1) so the matras have room.
- Motion: no animation was removed in this pass, because every existing one has a stated purpose (see `docs/motion-inventory.md`). The calming was done while building: no entrance animations on the ledger, contact, services rows, gallery grid or the letter's paragraphs.


## Prompt 09
- No logo files arrived with Prompt 09 (Downloads holds only the 28 Nov masters: the two "JSU Laptop Sticker" PDFs, `JSU.jpg`, the original SVGs). C9 works from those; new vector masters are still needed (noted in `docs/todo.md`).
- Prompt 07 + 08 was never finished (08-B in progress; 08-C and its Final step todo). Prompt 09 needs `tools/collect-verify.js` and `docs/client-review.html` from 08-C, so they are built in this run; the rest of 08-C (launch checklist, handover) and the Lighthouse run stay open.
- The inner pages were generated once by `tools/build-inner-pages.js` from the pre-07 homepage backup; later edits are made in the live pages, so that script is now a one-off and must not be re-run (it would undo Prompts 08–09).
- "Manage credits" (user, in chat) read as: the credits in C4/C5 (MakeMyCampaign link, map credit moved out of sight with its licence kept in `LICENSES/` and `docs/credits.md`).
- C1: action-row values on the contact hero are 24–26px, so the hover colour is `--saffron-deep` as briefed (large text, 3.4:1); on the homepage's compact rows (18–20px) the hover colour is `--saffron-ink`, because saffron-deep would fail AA at that size.
- C1: the plate now carries "JSU | The Jagtap Group" and the legal-name line (both flags kept) above the address; the WhatsApp row carries `data-verify` ("confirm +91 92737 37373 is on WhatsApp").
- C1: on desktop the "Enquiry form" cue sits in the free column 7, level with the foot of the panel, so it is visible on a 1366×768 screen; on phones it sits under the plate.
- C1 (bug fix, pre-existing): `<link rel="manifest">` threw a CORS error on every page from file://. It is now added by a one-line inline script on http(s) only, like the font preloads.
- C2: the team block sits inside the Leadership section on both pages (after the MD on `leadership.html`, after the Chairman teaser on the homepage), so it reads as part of Leadership and before the Chairman's message.
- C2: one `data-verify` on the tagline heading (Marathi + English together) rather than on each span: the Marathi span's reveal mask would clip a dashed outline. One more on the caption.
- C2: optional fort labels done: the six names sit on the frame's bottom rail. The frame is navy-deep, not navy, and the labels are gold at 90%, not 60%: gold at 60% on navy is 2.4:1 and illegible at 11px; this is 5.7:1.
- C2: the English line does not animate (the brief allows only the mount/photo fade and the Marathi mask).
- Bug fix (pre-existing, found in C2 testing): on `leadership.html` at 375px the Chairman's letter, mid-entrance (rotated about 1°), reached 390px and widened the phone layout (the fixed header stretched with it). `.message { overflow-x: clip; }`.
- C4: the credit link keeps the footer bar's 12px style; its resting underline is stone at 35% and the saffron line draws over it on hover/focus.
- C5: the map credit is gone from the footer; the MIT notice now lives in `LICENSES/INDIAN-SHAPEFILES.txt`, `docs/credits.md` and an HTML comment beside every inline map SVG (homepage, about, projects ×5 incl. mini-maps, styleguide).
- Extra (user, in chat, 30 Nov 2026): "Certifications and registrations will be published after documentation is reviewed." removed from the homepage Services index and `services.html` (plus its CSS and the one-off build script). This overrides the 03-B brief's requirement for that note.
- "Manage credits" (user, in chat): the agency credit is now a working link, confirmed in `docs/verify.md` (item 39) and recorded in `docs/credits.md` ("Website credit"); the map credit was moved out of sight with its licence kept (C5).
- C6: the journey was measured before changing it (headless Chrome, a fast flick of 120px per frame through the pin). **What was slowing it down:** (1) each stone's reveal started when it was already 65% across the screen and took ~1.05 s (0.95 s rise, cap fill starting 0.35 s in), so on a fast scroll every stone reached the centre 27–33px low with its cap still empty; (2) the "drawn" centre line rewrote a `clip-path` on every scroll frame, which repainted the whole 430vw track (~7 repaints per frame); (3) stones animated SVG attributes (the cap's clip rect) over SVG gradients and a noise filter, so every frame of a cap fill re-rendered the stone's SVG.
- C6 fixes: stones start when they enter at the right edge, take 0.42 s (cap 0.3 s), and are forced complete at 55% (`onLeave` + `fastScrollEnd`, `preventOverlaps`); measured afterwards: 0px offset, cap complete, at the centre at 1440 and 1920. The centre line and the laying of the new road layers are flat covers that scale (compositor only). The milestone stone is now built in CSS (same shape and colours), so its cap fill and the 2040 fill are transforms. Paint time per flick is now equal to or lower than before (77–92 ms vs 79–97 ms), layout time is lower (14–23 ms vs 33–46 ms).
- C6: `will-change: transform` is set on the track in the pinned layout only (≥1024px with motion), not toggled per pin activation: toggling it measured worse (it re-rasterises the whole track at the moment the pin starts).
- C6: headless Chrome here renders with a software GPU; it shows occasional raster stalls in both the old and the new journey, so they are not attributable to the page. Final smoothness should be judged by eye on a real laptop (trackpad flick and fast wheel at 1440 and 1920).
- C6: the road's grain stays on the road surfaces (it moves with the road on one composited layer); a static grain strip outside the track was tried and dropped, because it showed as a "ghost road" beyond the end of the construction.
- C6: ~~the new layers carried small drawing labels~~ (removed in the Dec 2026 fix round, item 4).
- C6: ~~a year badge sat top right in the pinned section~~ (removed in the Dec 2026 fix round, item 2).
- C6: the end beat ("Vision 2040" and the approved line) sits under the 2040 stone, below the road, on desktop; the road stops at the stone (track 411vw so the stone rests at ~45% of the screen when the pin releases).
- C6: the ध्येय 2040 outline was incomplete because the old drawing used `pathLength` with `vector-effect: non-scaling-stroke`, which mis-scales the dash; it is now a CSS border with the same shape, always closed.
- C7: English heading is now "Six forts. Six departments." (JSU's own wording, matching सहा गड. सहा विभाग.). Viraj may confirm the final wording ("departments" vs "divisions"); logged in `docs/verify.md`.
- C7: the step indicator (१–६ column on the right) is removed from the markup, CSS and JS. Each fort keeps its single Marathi numeral above the Marathi line. Fort-to-fort jumps from the footer and `#forts` links still work (`JSU.goToFort`).
- C7: the text block now starts at nav height + 4vh (was 27vh). A fit check runs on every refresh/resize at ≥1024px: if the text would sit beside the hanging sign it moves below the sign; then its bottom must clear the tallest fort outline by 48px, else the ridge drops (≤40px) and, last, is squashed vertically (≥82%). Measured clearance: 1024×768 48px (ridge dropped 29px), 1280×720 52px (dropped 40px, squashed to 85%), 1366×768 89px, 1440×900 196px, 1920×1080 256px.
- C7: on short laptop screens (≤760px tall) the fort text is set a step smaller, so 1280×720 fits without a stronger squash.
- C7: the closing line is centred in the clear band between the nav and 48px above the tallest fort (set by the same check); it never overlaps a fort.
- C8: the visible "Illustrative schematic. Not to scale." note is removed from all drawing sheets (homepage stack, projects.html stack and the five detail blocks, styleguide) and its CSS; each drawing's `aria-label` now starts "Illustrative drawing of a …". The contact page's location sketch keeps its own "Not to scale" (a different element, from Prompt 07).
- C9: **No logo files arrived with Prompt 09** (Downloads still holds only the 28 Nov files). The client's SVG masters already in `assets/brand/` were used as the source.
- C9: **what was found.** (1) Size: the nav lockup was 44px tall, so "The Jagtap Group" was ~9px. (2) Geometry: the logo box sat at fractional pixels (x 58.08, y 18.47, width 186.14) because the nav height (80.95px) and side gutter were fluid; the browser resamples a bitmap placed off the pixel grid, which looks soft. (3) No leftover transform, `will-change`, filter or overlay was found at rest; the preloader only left an inline `opacity: 1` (now cleared). (4) Sticker outlines: every letter in the lockup files carries a 1-unit outline (navy on the navy wordmark, also round the orange UDYOG and the J's colour pieces; white on the light file), plus hidden 3.8-unit-stroked copies of the mark inside the wordmark. At nav size the outline bloats the letters and tints the orange.
- C9: removing the outlines makes the letters lighter (JAY SHIVRAY semi-bold, The Jagtap Group light). That matches the client's own cover banner (`assets/brand/jsu-cover-banner.jpg`), so the stroke-free version is the faithful one; the bold look came from the sticker outline.
- C9: overwriting the client's files in `assets/brand/` was blocked (CLAUDE.md protects them), so the clean exports are **new copies in `assets/brand/web/`** (same file names), made by `tools/clean-logos.js`: strokes and hidden copies removed, C2PA metadata dropped (it stays in the masters), lockup viewBox 236 × 56. New: `jsu-lockup-oneline.svg` / `-light.svg` (mark + "JAY SHIVRAY UDYOG", 264 × 44). Compared with the originals at 400% before switching. The masters are untouched; Viraj can decide whether the web copies should replace them.
- C9: sizes, all whole pixels: nav ≥1024px the horizontal lockup at 236 × 56 (nav 84px; 88px from 1440); below 1024px the one-line lockup at 240 × 40 (nav 68px); footer 413 × 98 (295 × 70 on phones); mobile menu one-line at 240 × 40. `--gutter` is rounded to whole pixels, and the nav and footer logos are snapped to the device-pixel grid (left/top, never a transform) on load, after fonts and on resize. Measured: nav logo 236 × 56 at 1×, 295 × 70 at 1.25×, 472 × 112 at 2×, on whole device pixels; footer 98px tall is 122.5 device px at 1.25× (a whole-pixel size at every DPR would need 112px, above the 88–104 brief), left edge snapped.
- C9: the nav still fits: the smallest gap between header items is 32px at 960/1024 and 43–46px at 1100–1440.
- C9: favicons and the OG image were not regenerated: the mark is unchanged (only its metadata differs).
- Final: `tools/collect-verify.js` (new, Node, no dependencies) scans the seven public pages for `data-verify="pending"`, names each item by its section heading, lists footer items once under "Every page", and writes `docs/client-review.html` (64 pending facts, the priority shot list from `docs/media-needed.md`, 8 decisions for the client; the MakeMyCampaign credit is no longer among them). Re-run it after any copy change.
- Final (bug fix, pre-existing): on the "Where we work" map, Tab could land on a project marker before the scrubbed map drawing had shown it (focus scrolls it only to the bottom edge), so focus sat on an invisible button. Focusing a marker now scrolls to the end of the map's trigger and finishes the drawing (`js/where.js`). Scrolling behaviour is unchanged.
- Final: the keyboard sweep also flagged the nav links as off-screen for ~0.4 s when focus wraps from the footer back to the top; that is the header's 0.7 s slide-in, which starts on the first focus inside it. Not a defect.
- Final: the styleguide gains sections 24–28 (contact actions, direction sign, year badge, road under construction, team photo frame), the hollow and filled 2040 stone in section 06, and a logo panel that shows the web copies at their whole-pixel sizes plus the footer credit. It now loads `journey.css`, `leadership.css` and `pages.css`. Under 480px its own header hides the "Home page" link (the lockup links home).
- Final: `docs/change-requests.md` marked done item by item (7a on hold, untouched; C9 and the extra request added). `docs/verify.md`: item 37 reworded (the WhatsApp number is now flagged in the HTML), items 40–42 added (team tagline, team caption, Six Forts heading wording).


## Fix round (Dec 2026, nine items from Viraj, in chat)
- **1. Outro / intro.** Root cause measured with a CPU profile: `js/forts.js` scanned the whole ridge path with `getPointAtLength` (about 7,000 calls) on every homepage load, blocking the main thread for about 7 s. The browser could not paint, so visitors saw the preloader's pre-script frame (the bare orange outline on stone), and GSAP's `lagSmoothing(0)` then jumped the timeline past the outro. Fixes: summit lengths are cached on the SVG (`data-summit-len`, checked with one call each; a binary search on x is the fallback, ~130 calls); the preloader markup is now the finished logo, faded in by CSS after 0.6 s if no script has taken over; `initPreloader` runs before the page setup and only decides draw-in vs outro-only; the timeline is paused until `main.js` calls `play()` after the setup; lag smoothing is on during the intro (restored to 0 on landing for Lenis); the font-ready `ScrollTrigger.refresh()` waits for the landing; the FLIP measure happens once at play time, not mid-flight; a watchdog always lands.
- **2. Year badge** removed everywhere (journey markup on index and about, CSS, `makeBadge` in journey.js, styleguide section 26 and its JS).
- **3. Journey text.** Every milestone's text now sits beside its stone, above the road, including Vision 2040 (it used to sit below the road and was cut off by the next section on screens ≤ 900 px tall). Checked at 1920×1080, 1440×900, 1366×768, 1280×720 and 1024×768 at nine points of the pin: every visible text fully inside the frame.
- **4. Road after "Today".** The DLC / GSB / earthwork strips and the string line are replaced by an unfinished road: a faint bed inside a dashed outline (open towards the asphalt), three cones and a small white "Work in progress" sign on a post, then the existing barricades and the 2040 stone. The laying-out cover still scales (no repaint); the sign and cones fade up once the road reaches them (`.is-built`). Phones: the sign stands inside the narrow road with vertical text.
- **5. Cabin / room names** removed from every fort sign (homepage forts, page heroes, styleguide, 404), the CSS (`.fort-sign__dept`, `--fs-dept`), the one-off build script, a gallery placeholder label, the page backups in `docs/backup/` and these docs. Viraj's own prompt files in `docs/prompts/` were left unedited (they are the original instructions). The six forts and their story stay; the "Six forts. Six departments." heading stays (JSU's wording, not a cabin name).
- **6. Leadership.** The signboards above both portraits (and above the Chairman's portrait in the homepage teaser) are removed. Both leaders share one layout: a fixed portrait column (`clamp(14rem, 26vw, 20rem)`, 4:5) with the text beside it from 768 px, above it on phones; the MD is no longer smaller or 20vh lower, and both names use the same size. Measured: identical frames at every width (e.g. 320 × 400 at 1440).
- **7. Slow navigation to Home.** Cause: the same 7 s block (the gates and the mark sat on screen until it ended). Also: the intro now plays only on the first load of a visit (not after page links, Back/Forward, a link from another page of the site, or a reload in the same tab; `sessionStorage['jsu:intro']`), and every page prefetches Home when idle and any internal page on hover/touch/focus (http(s) only; skipped on Save-Data/2G). No heavy media was found (no video; images 29 KB; home HTML 58 KB gzip). Measured in headless Chrome (software rendering, so slower than a laptop): fresh home 10.4 s → 5.2 s (incl. the 2.6 s intro), About → Home 9.3 s → 2.2 s, longest task 7.7 s → 0.26 s.
- **8. Spacing.** `--section-y` one step tighter (96–192 → 64–128 px) and the oversized section margins/paddings one step down on the same scale (footer, divisions, contact strip, forts, gallery page, leadership close and Mavle, message, projects, services, values, where, journey intro, next-page band). Directions: the short text is centred against the sketch on desktop. Pages are 400–1,300 px shorter; the remaining gaps are normal section breaks.
- **9. Directions sketch.** Drawn from public sources (directory listings and OpenStreetMap): Sharanpur Road from Canada Corner (Gangapur Road to the north) towards CBS; the Tilakwadi signal; Tilak Wadi Road; Rajiv Gandhi Bhavan (Nashik Municipal Corporation HQ) on Sharanpur Road; Hotel City Pride behind it on Tilak Wadi Road; Dhanwantari Hospital and Akravi Disha opposite City Pride. Relative positions stay flagged (`data-verify`) for the client to confirm; the "Not to scale" label and caption are gone.

### Services blocks (Dec 2026, from Viraj's screenshots)
- The full-width texture strip above each of the ten service blocks (`.division__band`) is removed. It repeated the placeholder photo's texture and read as an empty banner.
- Blocks are now separated by a hairline with `clamp(32px, 4vw, 48px)` above and below it. The placeholder photo takes 5 of 12 columns (text 6), so it is about as tall as the text beside it and leaves no blank area under the text.
- Measured at 1440 px: the gap between blocks went from 256 px to 97 px, and the list of ten got 2,219 px shorter (7,039 → 4,820). At 390 px: 176 → 65 px, 6,530 → 5,419 px.

### Managing Director's education (Dec 2026, from Viraj in chat)
- Leadership page: Mr. Deepak Jagtap's block gets an "Education" sub-heading with one row, "Master of Business Administration (MBA) in Finance" (client's note: "शिक्षण MBA Finance"). Same sub-heading and table style as the Chairman's block. Marked `data-verify="pending"` like the Chairman's degrees.
- The homepage leadership preview is unchanged: it shows names and roles only, for both leaders.

### Footer sign-off (16 Dec 2026, from Viraj in chat)
- The footer sign-off now reads "जय भवानी, जय शिवराय" (was "जय भवानी, जय शिवाजी"). Changed in `partials/footer.html` and stamped into every page. `docs/verify.md` item 38 is updated and the question is taken out of the client review pack.
