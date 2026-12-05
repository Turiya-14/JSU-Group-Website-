# Prompt 09 review: client changes, round 1

30 Nov 2026. All nine changes and the extra request from chat are done. Nothing is committed or deployed. Details and measurements are in `docs/decisions.md` under "Prompt 09".

## What changed

**C1. Contact details without scrolling.** The contact hero now puts the brass plate, four action rows (Call, WhatsApp, Email, Visit) and a "Send an enquiry ↓" button beside the heading. The button scrolls to the form and puts the cursor in the name field, and a quiet "Enquiry form" cue points down. Everything fits on 1366×768 and larger; on a 375×667 phone, Call and WhatsApp show without scrolling. The homepage contact strip uses the same rows, more compact. The WhatsApp row is flagged for the client. A pre-existing console error (the web manifest on file://) was fixed along the way.

**C2. Team photo, "आम्ही JSU चे मावळे".** On `leadership.html` and the homepage the Leadership section now ends with the tagline and a framed team photo: a navy-deep board with a stone mount and the six fort names along the rail, 21:9 on wide screens and 4:3 on phones. It shows a labelled placeholder until the real photograph arrives (top item in `docs/media-needed.md`, shot notes in `docs/howto-media.md`). The tagline wording and the caption are flagged for the client.

**C3. Direction sign at the end of inner pages.** The oversized "Next: …" line is replaced by a compact navy road direction board: पुढे above the next page name and a road arrow. Its inner border turns saffron on hover and the arrow moves 6px. A "Back to top" flag sits on the left. It is on all six inner pages, in site order.

**C4. MakeMyCampaign credit.** "Website: MakeMyCampaign" in the footer now links to makemycampaign.co.in, opening in a new tab, with a saffron underline on hover. It is on every page and marked confirmed in `docs/verify.md`.

**C5. Map credit.** The map credit is gone from the footer. The MIT licence notice is kept where visitors don't see it: `LICENSES/INDIAN-SHAPEFILES.txt`, `docs/credits.md`, and a comment beside each map.

**C6. Journey.** The stones now finish forming before they reach the centre of the screen, even on fast scrolls. The km counter is replaced by a small year badge whose digits roll like an odometer; "Today" also shows the current year. After "Today" the road keeps being built: base (DLC), gravel sub-base and earthwork on a string line, then barricades and a closed 2040 stone. That stone fills solid when the road reaches it, and the 2040 line sits beneath it. The same idea runs vertically on phones. With reduced motion everything is shown complete.

**C7. Six Forts.** The column of numerals on the right is gone, and each fort keeps its single numeral. The heading reads "Six forts. Six departments." (flagged: departments or divisions). The text now sits higher, and a fit check keeps it at least 48px clear of the tallest fort at every desktop size. On small laptops it lowers or flattens the ridge slightly. The closing line sits in the clear band above the ridge.

**C8. Schematic note.** "Illustrative schematic. Not to scale." is gone from every drawing sheet. Each drawing's screen-reader label now says "Illustrative drawing of a …".

**C9. Sharp logo.** The nav and footer use clean web copies of the logo, at larger sizes and on whole pixels: nav 236 × 56 on desktop, a new one-line lockup at 240 × 40 below 1024px, and footer 413 × 98 (295 × 70 on phones). Screenshots at 1× and 2×: `docs/review-09/c9-logos.png`.

**Extra (from chat).** The "Certifications and registrations will be published after documentation is reviewed." note is removed from the homepage and the Services page.

## What was found

**Logo blur.** There were three causes.
- **Size.** The lockup was only 44px tall, so "The Jagtap Group" was about 9px.
- **Position.** The fluid nav height and side margin put the logo at fractional pixel positions (for example x 58.08, height 80.95), so the browser resampled it.
- **Outlines.** The logo files come from the laptop-sticker artwork. Every letter carries a thin outline, plus hidden thick-stroked copies of the mark, and at nav size these thicken and soften the letters.

The fixes:
- Whole-pixel sizes and nav heights, with the logo snapped to the device pixel grid.
- Outline-free copies in `assets/brand/web/`, made by `tools/clean-logos.js`. The originals in `assets/brand/` are untouched.

The clean letters are lighter than the sticker version, and they match the client's own cover banner.

**Journey lag.** There were three causes.
- Each stone started forming only when it was 65% across the screen and took about a second, so on a fast scroll it reached the centre 27–33px low with an empty cap.
- The "drawn" centre line repainted the whole moving road on every frame.
- The stones animated SVG shapes over gradients and a noise filter.

The fixes:
- Stones now start at the right edge, take 0.42s and are forced complete at 55%.
- The centre line and the new road layers are drawn by flat covers that only scale.
- The stones are rebuilt in CSS, so every fill is a transform.

Measured: paint time is equal or lower, layout time is about half.

## Final check

All seven pages were opened from file:// and scrolled top to bottom at 375, 768, 1024, 1366, 1440 and 1920. Results:
- no sideways overflow;
- nothing covering the nav;
- pinned sections in order;
- no console errors.

Reduced motion was clean on all pages: no smooth scroll, no pins or scrubs, all content visible. In `?review` mode every flagged fact on every page shows its outline.

The keyboard pass found one problem. Tab could land on a project marker on the "Where we work" map before the scroll had drawn it, so focus sat on an invisible button. Now focusing a marker brings the whole map into view, finished. The phone menu opens, traps focus and closes with Escape. "Send an enquiry" puts focus in the form.

`node tools/stamp-partials.js` and the new `node tools/collect-verify.js` were run. `docs/client-review.html` lists 64 pending facts, the media list and 8 decisions for the client. The styleguide has the new components (sections 24–28) and the logo panel at the new sizes.

## Not completed or still open

- **No new logo files arrived.** C9 used the SVGs already in `assets/brand/`. Vector masters (AI/EPS/CDR/PDF) from the designer are still needed (`docs/todo.md`).
- **The brand originals are not replaced.** Overwriting `assets/brand/` was blocked by the project rule protecting those files. The site uses the clean copies in `assets/brand/web/`. Viraj can decide whether they should replace the originals.
- **The journey's smoothness needs a check by eye on a real laptop** (trackpad flick and fast wheel at 1440 and 1920). The headless test browser renders without a real GPU and shows occasional stalls in both the old and new versions.
- **Footer logo at 125% display scaling.** It is 122.5 device pixels tall, so it is not on whole device pixels vertically. A size that is whole at every scale would need 112px, above the brief's 88–104px. Its left edge is snapped.
- **Favicons and the OG image were not regenerated**, because the mark itself is unchanged.
- **Prompt 08 is still open:** the launch checklist, the handover notes and the Lighthouse run.
- **Fort photos (7a) stay on hold**, as requested.
