# JSU WEBSITE — PROMPT 09: CLIENT REVIEW CHANGES (ROUND 1)

Paste everything below this line into Claude Code, opened in the JSU website folder. **Attach the logo files Viraj is sending together with this prompt** (see Change 9).

---

## HOW TO RUN THIS

Read `CLAUDE.md` first. This prompt contains **nine changes** from Viraj's review of the finished site. Treat the whole file as **one prompt**: do Changes 1–9 in order, then the Final check. Do not stop in between. Don't ask questions; when something is unclear, choose what best fits `CLAUDE.md` and log it in `docs/decisions.md` under "Prompt 09".

- **Checkpointing:** add a table "Prompt 09" at the top of `docs/progress.md` with rows C1–C9 and Final. Update it after each change. When resumed with "continue", read `CLAUDE.md`, `docs/progress.md` and `docs/decisions.md`, then resume from the first row not `done`.
- **Hard rules:** never `git commit`, `git push`, create or switch branches, or deploy. Everything must keep working from file://. Follow all of `CLAUDE.md`. Don't change anything not listed here except to fix a bug you cause (log it).
- After any change to `partials/`, run `node tools/stamp-partials.js`. At the end, run `node tools/collect-verify.js`.
- `docs/change-requests.md` is Viraj's working list. This prompt is the source of truth.

---

## C1. CONTACT PAGE: CONTACT DETAILS VISIBLE WITHOUT SCROLLING (`contact.html`)

**Problem:** the hero shows the fort sign, "संपर्क / Contact" and the intro, and **the whole right half is empty**. A visitor sees no phone, WhatsApp, email or address without scrolling, and there's no cue to scroll, so they may leave confused. The fort sign, texture, Marathi heading and brass plate are approved. Keep them.

**Hero, left column (desktop columns 1–6):** fort sign (SHIVNERI, Government Client Meeting Cabin), **संपर्क**, **Contact**, then **move the intro line** ("For infrastructure project opportunities…") directly under the heading (body serif, max 40ch).

**Hero, right column (desktop columns 8–12): the quick contact panel**, visible on load and aligned with the heading block:
1. **The brass name plate, moved here** from the section below (remove it there so it appears once). It shows "JSU | The Jagtap Group" and the head office address. Keep the `data-verify="pending"` flags.
2. **Four ruled action rows** with a hairline between rows. These are **not** pills or cards. Each row is a full-width `<a>`:

| Icon (custom thin-line SVG, 1.25px, navy) | Label (UI font, small, ink at 62%) | Value (display font, 22–26px) | Link |
|---|---|---|---|
| handset | Call | +91 92737 37373 | `tel:+919273737373` |
| speech bubble (simple outline, no WhatsApp logo) | WhatsApp | Chat with us | `https://wa.me/919273737373` (new tab) |
| envelope | Email | info@jsugroup.in | `mailto:info@jsugroup.in` |
| map pin | Visit | Sharanpur, Nashik. Get directions | the existing Google Maps search link (new tab) |

   - **Hover/focus:** the bottom rule draws in saffron left to right, the arrow (→, or ↗ for external links) moves 4px, and the value turns `--saffron-deep`. Use the existing focus-visible style.
   - Accessible names, e.g. "Call +91 92737 37373", and "(opens in a new tab)" on external links.
3. A solid saffron button **"Send an enquiry ↓"** that smooth-scrolls (Lenis) to the form and focuses the Name field. Beside it, small serif italic: *"or use the form below"*.

**Scroll cue:** at the bottom of the hero, a thin vertical line with a moving saffron dot and the text "Enquiry form" (UI font, sentence case). It's `position:absolute` inside the hero, links to the form, and hides once the form is in view.

**Hero height:** `min-height` about 70svh, growing with its content. Everything in the panel must fit on the first screen at 1366×768, 1440×900 and 1920×1080.

**Section below:** the enquiry form is now the main content (right columns 6–12), with the business enquiries and careers notes on the left (columns 1–4). Don't repeat the details that moved up. Keep the Directions sketch section.

**Animation (quiet):** the sign and headings work as now. The plate fades in with a 6px rise, 0.15s after the heading. The four rows' rules draw left to right in sequence, 0.06s apart, with the text already visible. Nothing else moves. Reduced motion: everything is visible.

**Mobile/tablet (<1024px):** the order is sign (`--sm`) → संपर्क / Contact → intro → **the four action rows** → the button → the brass plate. On 375×667, **the Call and WhatsApp rows must be visible without scrolling** (reduce the sign and heading sizes on small screens to make that happen). Tap targets are at least 48px.

**Homepage contact strip (`index.html`, before the footer):** use the same four ruled action rows in a compact form (values at 18–20px) so phone, WhatsApp and email are immediately visible.

Add "Confirm +91 92737 37373 is on WhatsApp" to `docs/verify.md` if it isn't there.

---

## C2. LEADERSHIP: ADD THE TEAM PHOTO, "THE MAVLE OF JSU"

**Where:** on `leadership.html`, after the Founder & Chairman (Dr. Tushar Jagtap) and Managing Director (Mr. Deepak Jagtap) blocks, before the Chairman's message. On the homepage, after the leadership teaser.

**Concept:** Shivaji Maharaj's Mavle were the soldiers who held the forts. JSU's own office reel says "We are the मावळे of JSU". The team is presented as the Mavle who run the six forts.

**Design:**
- **Tagline**, Marathi first, as the site standard: **आम्ही JSU चे मावळे** (Tiro Devanagari Marathi, saffron-deep, large, about 64–96px), then the English line **"We are the Mavle of JSU."** (display font, sentence case, navy). Mark both `data-verify="pending"` with the note "Tagline wording: client to choose between 'आम्ही मावळे', 'JSU चे मावळे' or 'आम्ही JSU चे मावळे'".
- **The team photograph:** a wide frame (21:9 on desktop, 4:3 on mobile), full content width. Present it like a framed photograph on the office wall: a thin navy frame, a stone mount (about 16px), and a soft contact shadow. Under it, a caption in serif italic, 14px: *"The JSU team, head office, Nashik."* Mark the caption pending.
- **Until the real photo arrives:** a clearly labelled placeholder (a stone-dark panel with a faint `jsu-mark.svg` watermark and the label "Team photo to be supplied"). **No stock or AI-generated people.**
- **Optional detail (do it if it looks good, log it):** six tiny fort-name labels along the bottom edge of the frame (Shivneri … Raigad, in the UI font at 11px, gold at 60%), so the photo reads as "the team across the six forts".
- **Animation:** the frame's mount and the photo fade in, and the photo inside scales from 1.04 to 1 (subtle). The Marathi tagline uses the standard mask reveal. Nothing else.
- Add to `docs/media-needed.md` as **top priority**: "JSU team group photograph: in the head office, ideally with the fort signs visible, landscape, high resolution, with permission to publish."
- Add the folder `assets/img/team/`. Document in `docs/howto-media.md` how to drop the real photo in (file name, sizes, and running `tools/optimise-images.js`).

---

## C3. INNER PAGES: REPLACE THE BIG "NEXT: SERVICES →" LINK

**Problem:** the end-of-page link ("Next: Services →") is set in giant display type. It's too big and the pattern feels like AI/template.

**Replace it with a highway direction sign** (our signage language):
- A **compact navy board** (`--navy`), with a thin white border inset 4px and slightly rounded corners (4px), like Indian road direction boards. About 300–340px wide, **right-aligned** in the band.
- Inside: "पुढे" (Anek Devanagari, small, stone at 75%) above the destination page name (display font, about 24–28px, white), with a **drawn road-sign arrow** (a thick, flat-ended arrow as on real signboards) on the right.
- **Hover/focus:** the arrow moves 6px forward and the inner border turns saffron. That is all.
- The board is one `<a>` with an accessible name such as "Next page: Services".
- **The left side of the band:** a quiet **"Back to top"** using the footer's bhagwa flag icon, so the band isn't empty.
- The band itself is much shorter than now (padding about 64px desktop, 48px mobile).
- Apply it on every inner page, in the order About → Leadership → Services → Projects → Gallery → Contact → Home ("पुढे / Home" on Contact).
- Mobile: the board goes full width, with Back to top above it.

---

## C4. FOOTER: LINK THE MAKEMYCAMPAIGN CREDIT

- In the footer's bottom bar (every page), "Website: MakeMyCampaign" becomes a link to **https://makemycampaign.co.in/**, `target="_blank" rel="noopener"`, with "(opens in a new tab)" for screen readers.
- Same small footer style. On hover, the underline draws in saffron.
- Viraj has confirmed the credit, so **remove it from the open decisions** in `docs/verify.md` and `docs/client-review.html`.
- Edit `partials/footer.html`, then run the stamp script.

---

## C5. FOOTER: REMOVE THE MAP DATA CREDIT

- Remove "Map data: INDIAN-SHAPEFILES (MIT License)" from the footer's bottom bar on every page (`partials/footer.html`, then the stamp script).
- **Keep the licence notice out of sight** (the MIT licence asks for its notice to travel with the data):
  - keep `docs/credits.md`
  - add `LICENSES/INDIAN-SHAPEFILES.txt` with the full MIT notice
  - add a short HTML comment next to each inline map SVG naming the source and licence
- None of this is visible to visitors.

---

## C6. JOURNEY (प्रवास): SPEED, A NEW ENDING, AND A YEAR INDICATOR

**Problems:**
- a) The milestones load slowly. The stones (सुरुवात 2015, अनुभव 2015–21…) and their cap colour appear late, and scrolling even a little faster leaves them behind.
- b) After "आज / Today", the road just stops. There are two leftover dashed lines and two dots that look like lamps, and the ending looks empty and unfinished.
- c) The ध्येय 2040 stone's outline is **incomplete** (the border isn't closed at the bottom left).
- d) The "km 0 → km 2040" indicator should go.

**Fixes:**

**Performance:**
- Every stone must be **fully formed before it reaches the centre of the screen.** Trigger each reveal when the stone enters at the right edge, and keep it short: 0.35–0.45s, transform and opacity only. The cap colour fills in about 0.3s.
- Use ScrollTrigger `fastScrollEnd: true` / `preventOverlaps` so fast scrolling completes the reveals instead of skipping or lagging them.
- Don't animate filters, blurred masks or box-shadows on the pinned track. The grain is a **static** layer outside the moving track. Use `will-change: transform` on the track only while it's pinned.
- Test with fast mouse-wheel scrolling and trackpad flicks at 1440 and 1920. Nothing should lag or be left half-drawn. Report what was slowing it down.

**Year indicator (replaces the km counter):**
- A small milestone-style badge (a mini stone: white body, saffron cap) in the corner of the pinned section, showing the **current chapter's year**: 2015 → 2015–21 → 2021 → Today → 2040. The digits roll like an odometer when the chapter changes.
- "Today" also shows the current year, worked out in JS (`new Date().getFullYear()`) so it never goes stale.
- Hidden from screen readers (`aria-hidden`), since the stones already carry the years.

**New ending: "the road under construction":**
- After the "Today" stone, the finished asphalt continues in **construction layers**, as a real road is built. Moving into the future, the road becomes:
  1. the dark DLC/base layer
  2. grey GSB gravel (a fine speckle texture, reusing the aggregate texture idea)
  3. compacted earth with a **string line on surveyor pegs** (small saffron-topped stakes with a fine line between them)
- As the user scrolls toward 2040, each layer **lays itself down** from left to right (scrubbed), so the road is literally being built toward the goal.
- Just before the 2040 stone, add a short row of **Indian road barricades**: small frames with saffron-and-white diagonal stripes.
- The **ध्येय 2040 stone** is a **complete, closed outline** in saffron: cap, body and base sitting on a ground line, with a fine blueprint hatch inside. When the user reaches it, it **fills solid** from the bottom in about 0.4s, matching the other stones.
- **Remove** the two lamp-like dots and the leftover empty dashed lines.
- **End beat** under the 2040 stone: the approved text "To be among Maharashtra's leading infrastructure groups, with a nationwide presence." Then the pin releases.

**Mobile (vertical road):** the same layer idea, running vertically. The year badge sits at the top of the screen, within the section only.

**Reduced motion:** the road is shown complete with all layers, and all stones are visible and filled.

Apply these changes wherever the journey appears (homepage and `about.html`).

---

## C7. SIX FORTS (सहा गड): REMOVE THE SIDE NUMBERING, FIX THE HEADING AND THE TEXT OVER RAIGAD

The ridge line, the fort outlines, the flag, the hanging sign and the large outlined Marathi fort name are **approved. Don't change them.**

- a) **Remove the vertical step indicator on the right edge** (the column of dashes with १ २ ३ ४ ५ ६). It looks like AI. **Keep only the single Marathi numeral above each fort's Marathi line** (१, २, ३…). Fort-to-fort navigation still works by scrolling. Keep any footer or hash links that jump to a specific fort working, without the indicator.
- b) **Heading:** change the English heading to **"Six forts. Six departments."**, to match JSU's own post and the Marathi सहा गड. सहा विभाग. Log it, as Viraj may confirm the final wording.
- c) **The text block covers the Raigad fort** (top right). Move the text block **higher**, so the numeral, Marathi line, English line and description sit clearly above the ridge.
  - Add a **collision check** in JS on resize: at every width ≥1024px, the text block's bottom edge must stay at least 48px above the top of the highest fort outline.
  - If it can't fit, lower the ridge or reduce Raigad's peak on that screen size.
  - Test at 1280×720, 1366×768, 1440×900 and 1920×1080.
- d) **The closing line** ("From Shivneri's question to Raigad's decision.") must also never overlap Raigad or any fort. Place it in the clear area above the ridge.

---

## C8. MAJOR PROJECTS: REMOVE "ILLUSTRATIVE SCHEMATIC. NOT TO SCALE."

- Remove the visible note **"Illustrative schematic. Not to scale."** from every drawing sheet: the homepage stack, the `projects.html` stack and detail blocks, and anywhere else it appears.
- Keep honesty in the markup instead. Each drawing SVG's `<title>`/`aria-label` says "Illustrative drawing of a [water supply scheme / cement concrete road / vehicular underpass]". The drawings already carry no dimensions or numbers. Keep it that way.
- Update the decisions note that required the visible label: "Removed at Viraj's request, 30 Nov 2026."

---

## C9. LOGO: CLEAR AND SHARP ON THE HOME SCREEN (NAV) AND IN THE FOOTER

**Problem:** the logo looks **dull and blurry** in the nav and the footer.

**Viraj is sending the original logo files again with this prompt. They are the master reference.**

**Find and fix the causes (check each and report what you found):**
1. **Size:** the nav lockup is about 44px tall (`--logo-h`), so "The Jagtap Group" renders at about 9–10px and can't look sharp. The footer is only 56px.
2. **Left-over transforms:** the preloader's flying mark (FLIP) and the light/dark cross-fade may leave a fractional `transform`/`scale` or `will-change` on `.brand` / `.brand__img`. Chrome then rasterises the logo on a GPU layer and it looks soft. After the intro, `gsap.set(…, { clearProps: 'transform,willChange' })`. Check the computed styles at rest.
3. **Overlays:** make sure no grain, opacity or blend layer sits above the logo in the header or footer, and the visible logo's opacity is exactly 1.
4. **Sticker outlines:** the current files came from sticker PDFs, which have thin outline strokes around the letters that look fuzzy at small sizes.

**Fix:**
- **Master files:** save Viraj's resent files untouched in `assets/brand/source/`.
  - If they include **vector** (SVG/PDF/AI/EPS/CDR), export clean production SVGs: the **solid-fill** wordmark with **no sticker outlines**, light and dark versions, mark only, horizontal lockup, stacked lockup, and a new one-line lockup (below). Replace the files in `assets/brand/`, **keeping the same file names**.
  - If they're **raster only**, use the largest file with `srcset` 1x/2x/3x. Never upscale. Note in `docs/todo.md` that vector files are needed.
  - Compare each new export with the original at 400% zoom before replacing.
  - (This is the one sanctioned exception to "never edit brand files": you're producing clean web exports from the client's own masters, at Viraj's request. Log it.)
- **New:** `jsu-lockup-oneline.svg` and `jsu-lockup-oneline-light.svg`: the mark plus **only "JAY SHIVRAY UDYOG"** on one line.
- **Sizes:**
  - **Nav (desktop ≥1024px):** horizontal lockup about 56–60px tall. Adjust `--nav-h` so the nav stays balanced.
  - **Nav (below 1024px):** the one-line lockup about 40–44px tall, because the second line is unreadable there.
  - **Footer:** the stacked full logo or the horizontal lockup at about 88–104px tall on desktop (about 72px on mobile), with generous space around it.
  - **Home screen:** the nav logo must be crisp the instant the preloader mark lands. There must be no blur during or after the swap.
- **Rendering:** plain `<img>` with exact `width`/`height` attributes, whole-pixel sizes (no fractional `calc()` heights), no CSS filters, no opacity below 1 at rest, and no transforms at rest.
- Update the preloader's FLIP target, the styleguide logo panel and the favicons and OG image if the master files differ.
- **Check:** screenshot the nav logo (stone and navy states) and the footer logo at 1× and 2× DPI and compare against the master at the same size. Edges must be crisp and the colours must match the master navy `#0E4877` and orange `#F05A24` exactly. Include these screenshots in the report if you can.

---

## FINAL CHECK

1. From file://, open `index.html`, `about.html`, `leadership.html`, `services.html`, `projects.html`, `gallery.html` and `contact.html`, and scroll each top to bottom.
2. Check widths 375, 768, 1024, 1366, 1440 and 1920: no overflow, nothing over the nav, pins in order, and the console is clean.
3. Check reduced motion, keyboard navigation and `?review` mode. Re-run `node tools/stamp-partials.js` and `node tools/collect-verify.js` so `docs/client-review.html` is up to date.
4. Update `styleguide.html` with the new components: contact action rows, the team photo frame, the direction-sign link, the year badge, the construction layers and barricade, and the new logo sizes.
5. Update `docs/change-requests.md`: mark C1–C9 as **done** with one line each. Leave anything marked "on hold" untouched.
6. Write a short `docs/review-prompt-09.md`: one paragraph per change describing what changed, plus what was found for the logo blur and the journey lag, and anything not completed.
7. Mark everything done in `docs/progress.md`.

Then **stop**. Do not commit. Do not deploy.
