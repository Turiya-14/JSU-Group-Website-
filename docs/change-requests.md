# JSU website: client change requests

Status: **done in Prompt 09** (30 Nov 2026), except 7a (fort photos), which stays on hold. The prompt was the source of truth; see `docs/review-prompt-09.md`.

## 1. Contact page: actions above the fold (`contact.html`)
**Done (C1).** Contact hero: brass plate, Call / WhatsApp / Email / Visit rows and "Send an enquiry ↓" beside the heading, with an "Enquiry form" cue; the same rows on the homepage strip.

- **Problem:** the hero's right half is empty. A visitor sees no phone, WhatsApp, email or address without scrolling, and there's no scroll cue.
- **Change:** keep the fort sign, संपर्क / Contact, the texture and the brass plate (all approved). Use the right side of the hero as a quick contact panel:
  - the brass plate (moved up, not duplicated)
  - four ruled action rows: Call, WhatsApp, Email, Visit/Directions
  - a "Send an enquiry ↓" button that scrolls to the form
- Move the intro line under the heading on the left.
- Add a quiet "Enquiry form" scroll cue.
- On mobile, Call and WhatsApp must be visible without scrolling.
- Apply the same action rows to the homepage contact strip.
- Draft spec already written: `JSU_Fix_01_Contact_Hero.md` (to be merged into the combined prompt).

## 2. Leadership: add the team photo, "the Mavle of JSU"
**Done (C2).** "आम्ही JSU चे मावळे" with a framed team-photo placeholder and fort rail on leadership.html and the homepage; the tagline wording is flagged for the client.

- **Where:** the Leadership section (homepage teaser and `leadership.html`), after the Founder & Chairman (Dr. Tushar Jagtap) and Managing Director (Mr. Deepak Jagtap) blocks.
- **Add:** a **team photo of JSU**, with a tagline in the spirit of Shivaji Maharaj's Mavle.
  - Tagline options (client to pick): **"आम्ही मावळे"** (We are the Mavle) or **"JSU चे मावळे"** (the Mavle of JSU). Their office reel already uses "We are the मावळे of JSU".
- **Photo:** JSU will supply a real team photo. Until then, a clearly labelled placeholder ("Team photo to be supplied"). No stock or AI people.
- Add it to `docs/media-needed.md` (high priority: a team group photo, ideally in the office, with the fort signs visible).

## 3. Inner pages: the "Next: Services →" link at the end of each page
**Done (C3).** A compact navy direction board (पुढे + page name, road arrow) on the right and a "Back to top" flag on the left, on all six inner pages.

- **Problem:** the font is too big (giant display text), and the oversized "Next: [Page] →" pattern feels like AI/template.
- **Change:** make it much smaller and replace the pattern with something from our own signage language:
  - **Preferred:** a **highway direction sign**. A compact navy board (like Indian road direction boards) with a white thin border, the destination in white ("Services", display font, about 24–28px), the Marathi word above it ("पुढे", Anek Devanagari, small), and a drawn road arrow on the right. It sits right-aligned in the section, about 280–340px wide. On hover, the arrow nudges forward and the board's border turns saffron.
  - **Alternative:** a small **milestone stone** (the Journey component) with "पुढे" on the cap and the next page name on the body, plus a plain text link beside it: "Continue to Services →" (UI font, 18px).
- The left side of that band gets a quiet "Back to top" (reuse the footer's flag) so the band isn't empty.
- Apply this to every inner page (About → Leadership → Services → Projects → Gallery → Contact → Home).

## 4. Footer credit: link to MakeMyCampaign
**Done (C4).** "Website: MakeMyCampaign" links to makemycampaign.co.in in a new tab, saffron underline on hover, on every page; removed from the open decisions.

- In the footer's bottom bar on every page, make "Website: MakeMyCampaign" a link to **https://makemycampaign.co.in/**.
- It opens in a new tab (`target="_blank" rel="noopener"`, plus "(opens in a new tab)" for screen readers).
- Keep the same small footer style. On hover, the underline draws in saffron.
- The credit is now confirmed by Viraj, so remove it from the open decisions in `docs/verify.md` and `docs/client-review.html`.
- Update `partials/footer.html`, then run `node tools/stamp-partials.js` so every page gets it.

## 5. Footer: remove the map data credit
**Done (C5).** Removed from the footer; the MIT notice is kept in `LICENSES/INDIAN-SHAPEFILES.txt`, `docs/credits.md` and a comment by each map SVG.

- Remove "Map data: INDIAN-SHAPEFILES (MIT License)" from the footer's bottom bar on every page (`partials/footer.html`, then run `node tools/stamp-partials.js`).
- **Keep the licence notice out of sight instead** (the MIT licence asks for its notice to travel with the data): keep `docs/credits.md`, add a `LICENSES/INDIAN-SHAPEFILES.txt` file with the MIT notice, and add a short HTML comment next to the inline map SVG naming the source and licence. None of this is visible to visitors.

## 6. Journey (प्रवास): speed, the unfinished ending, and the km counter
**Done (C6).** Stones are complete before the centre on fast scrolls; the km counter is now a year badge; the road continues as DLC, GSB and earthwork with barricades to a closed 2040 stone that fills solid.

**Problems reported:**
- a) Milestones load slowly. The stones (सुरुवात 2015, अनुभव 2015–21) and their cap colour appear late. Scrolling even a little faster leaves them behind.
- b) After "आज / Today" the road just stops, leaving two dashed lines and two dots that look like lamps. It looks empty and unfinished.
- c) The ध्येय 2040 stone outline is **incomplete** (the border isn't closed at the bottom left).
- d) The "km 0 → km 2040" indicator on the side should go.

**Likely causes for Claude Code to check:** reveals tied to scrub positions or long tweens, late trigger points (about 65% across), animated SVG filters or grain on the pinned track, and non-transform properties being animated.

**Fixes:**
- **Performance:** every stone must be **fully formed before it reaches the centre of the screen**. Trigger the reveal earlier (when the stone enters the right edge) and make it short (0.35–0.45s, transform and opacity only). Fill the cap colour in about 0.3s. Use `fastScrollEnd` / `preventOverlaps` so fast scrolling completes the reveals instead of skipping them. Never animate filters, masks with blur, or box-shadow on the pinned track. Use `will-change: transform` on the track only while it's pinned. The grain should be a static layer, not part of the moving track. Test with fast wheel and trackpad flicks at 1440 and on a mid-range laptop: no lag, no half-drawn stones.
- **Replace the km counter with a year indicator:** a small milestone-style badge showing the **current chapter's year**: 2015 → 2015–21 → 2021 → Today → 2040. The digits roll like an odometer when the chapter changes. "Today" also shows the current year, worked out by JS (`new Date().getFullYear()`) so it never goes out of date.
- **A new ending: "the road under construction"** (recommended; it's what JSU builds):
  - After the "Today" stone, the finished asphalt doesn't just stop. The road **continues in construction layers**, like a real road being built: first the dark DLC/base layer, then grey GSB gravel (with a speckle texture), then compacted earth with a **string line on surveyor pegs**. As the user scrolls into the future, each layer **lays itself down** from left to right, so the road is literally being built toward 2040.
  - Just before the 2040 stone, place a short row of **Indian road barricades** (saffron and white diagonal stripes on a small frame). This is the "work in progress" signal.
  - The **ध्येय 2040 stone** is drawn as a **complete, closed outline** in saffron (cap plus body plus base, sitting on a ground line), with a fine blueprint hatch inside. When the user reaches it, the outline **fills to solid** with a quick 0.4s fill from the bottom, matching the other stones. The message is "the destination we are building toward".
  - Remove the two lamp-like dots and the leftover empty dashed lines.
  - The end beat, under the 2040 stone: the approved line "To be among Maharashtra's leading infrastructure groups, with a nationwide presence." Then the pin releases.
- Mobile (vertical road): the same layer idea, vertically. Show the year badge at the top of the screen, inside the section only.
- Reduced motion: the road is shown complete with all layers, and every stone is visible.

## 7. Six Forts (सहा गड): real fort photos, remove the side numbering, heading, and the text over Raigad
**Done (C7), except a).** The side step indicator is gone, the heading reads "Six forts. Six departments.", and the text and closing line clear Raigad by at least 48px at every desktop size. a) stays on hold.

**Keep (approved):** the ridge line, the fort outlines, the flag, the hanging sign, and the large outlined Marathi fort name behind the sign.

**Changes:**
- a) **Fort photos: ON HOLD. Do NOT implement.** Viraj decided to keep the section as it is (line-art ridge, outlined Marathi name, sign) with no photos. Revisit only if the client asks. If they do, the preferred option is a small framed duotone "museum print" beside the text with a caption and credit, not a full background.
- b) **Remove the vertical step indicator on the right edge** (the column of dashes with १ २ ३ ४ ५ ६). It looks like AI. **Keep only the single numeral above each fort's Marathi line** (१, २, ३…).
- c) **Heading:** change the English heading to match JSU's own post and the Marathi heading: **"Six forts. Six departments."** (instead of "Six forts. One way of working."). *Viraj said "six divisions". Confirm whether he means "departments" (JSU's wording) or "divisions".*
- d) **The text block is covering the Raigad fort** (top right). Move the text block **higher**, so the Marathi line, English line and description sit clearly above the ridge. Add a **collision check**: at every width ≥1024px, the text block's bottom edge must stay above the highest peak's fort outline with at least 48px of clear space. If it doesn't fit, lower the ridge or reduce Raigad's peak height on smaller laptop screens. Test at 1280×720, 1366×768, 1440×900 and 1920×1080.
- e) **The closing line** ("From Shivneri's question to Raigad's decision.") must also never overlap Raigad. Place it in the clear area above the ridge.

## 8. Major projects: remove the "Illustrative schematic. Not to scale." note
**Done (C8).** The note is gone from every drawing sheet; each drawing's label says "Illustrative drawing of a …".

- Remove the visible note "Illustrative schematic. Not to scale." from every drawing sheet: homepage, `projects.html` stack and detail blocks, and the mini sheets anywhere else.
- Keep honesty in the background instead: each drawing SVG's `<title>`/`aria-label` says "Illustrative drawing of a [water supply scheme / cement concrete road / vehicular underpass]". The drawings carry no dimensions or numbers (already the case), so they can't be mistaken for real project drawings.
- Update the `CLAUDE.md`/decisions note that required the label: Viraj removed it on 30 Nov 2026.

## 9. Logo: sharp in the nav and footer (added by the prompt)
**Done (C9).** Clean web copies without the sticker outlines in `assets/brand/web/`, a one-line lockup for small screens, larger whole-pixel sizes (nav 236 × 56 / 240 × 40, footer 413 × 98 / 295 × 70) and pixel snapping. Vector masters from the designer are still needed.

## Extra (Viraj, in chat, 30 Nov 2026)
**Done.** Removed "Certifications and registrations will be published after documentation is reviewed." from the homepage and the Services page. Credits managed (C4, C5).
