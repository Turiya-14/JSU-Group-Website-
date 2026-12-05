# Morning review: Prompts 05 + 06

Written 30 Nov 2026 at the end of Prompts 05 + 06. The review of Prompts 03 + 04 is in `docs/review-prompts-03-04.md`. Nothing has been committed.

## What was built

- **Where we work (`index.html#presence`)**, finishing Prompt 04: a real district map of Maharashtra. The eight reported districts fill saffron from Nashik outward as you scroll, with the HQ pin, milestone markers for the four project locations and Ratnagiri hatched. Hovering a name in the list outlines its district on the map.
- **Deep links:** opening any `index.html#…` lands on that section after the intro. `#services-rmc` (and the other nine) opens that Services row.
- **Leadership (`#leadership`):** each leader hangs their office's fort sign (Raigad, Chairman Office; Rajgad, Managing Director Office) over a labelled portrait slot. The Chairman's block has the approved bio, education and recognition in a title-block table, and the ₹508 crore achievement with its note and a link to the projects. The MD's block is smaller and set lower, and one closing line sits under both.
- **Chairman's message (`#message`):** the letter on JSU letterhead (lockup, address, saffron rule, double navy hairline), paragraphs 1–6 and the sign-off. It slides up and settles once; the paragraphs don't animate. The signature space is empty (its tag shows only in `?review`). Paragraph 7 becomes the large pull quote, with "trust of future generations" in saffron.
- **Vision 2040 (`#vision`):** "the pour". Outlined 2040 numerals fill with saffron from the bottom up as the pinned section scrolls, with a gently drifting top edge. The four commitments appear as the fill passes 25 / 50 / 75 / 100%, then the mission. On phones the fill follows the scroll without a pin.
- **Values (`#values`):** the vision statement, then six values as a ruled two-column ledger. The Marathi words are flagged as unapproved. On hover a row's rule draws in saffron.
- **Beyond business (`#social`):** the approved COVID-19 relief text, three hand-drawn line drawings (bed, oxygen cylinder, ambulance) that draw in once, and the awards note.
- **Gallery (`index.html#gallery` and `gallery.html`):** a contact-sheet film strip that drifts and speeds up with fast scrolling (pause button included). `gallery.html` has five category tabs, contact-sheet rows built from `js/gallery-data.js` (30 labelled placeholders) and a lightbox with keys, swipe, a focus trap, and MP4 or privacy-mode YouTube support. `docs/gallery-howto.md` explains how to add real media.
- **Contact (`#contact`):** a brass name plate for the address, phone, email, a Google Maps link and the business and careers copy. The enquiry form has inline validation and sends through WhatsApp (primary) or email.
- **Footer (both pages):** the light lockup and tagline, Company and What we do links (each division opens its row), the six forts in Marathi and English (each scrolls to its fort), contact details, a bhagwa "Back to top" whose flag is hoisted as the page scrolls, "जय भवानी, जय शिवाजी", and the bottom bar with the map credit.
- **Launch basics:** favicons and manifest, `og-image.jpg` rendered from the site's own design, meta, Open Graph and Twitter tags, Organization JSON-LD, and `404.html` ("Page not found, lost on the ridge").
- **Styleguide:** sections 12–23 cover every new component.

## Decisions made alone

All are in [`docs/decisions.md`](decisions.md) (headings 04-B, 05, 06-A, 06-B, 06-C). The most important:
- The map uses INDIAN-SHAPEFILES (MIT), not DataMeet, because DataMeet's 2011 map merges Thane and Palghar.
- Paragraph 7 appears once, as the pull quote, not repeated inside the letter.
- The Vision numerals' outline uses an SVG filter (a text stroke showed seams inside the 2 and the 4).
- Footer and bottom-bar text is slightly brighter than briefed (80% and 60%, not 75% and 55%) to pass WCAG AA.
- Nav order: About, Six Forts, Services, Projects, Leadership, Gallery, Contact. It fits at 1024px.
- The film strip has a pause button (accessibility rule for moving content).

## Couldn't do, or not done

- No real photos, portraits, videos or signature exist yet. Every slot is labelled ("Portrait to be supplied", "Placeholder — …", "Representative").
- The form has no backend. WhatsApp and email open on the visitor's device; a form service and a privacy policy are on `docs/todo.md`.
- Fonts are about 600 KB of the roughly 840 KB first load. Subsetting the Devanagari fonts is scheduled for Prompt 08.

## Honest note: weakest section

**Beyond business** is the weakest. The three relief items (an icon with a label, three times) are the pattern closest to a template on the site, even laid out inline with hairlines rather than as cards. The section also leans entirely on text until real photos with consent exist. A better direction is one large, quiet photograph of the actual relief work (if JSU has one), with the three items as captions beside it. **Values** is the second weakest: it's correct and calm, but it has no "signs of the road" moment.

## Three suggestions for the next round

1. Get the **office fort-sign photographs** first. They would make the Six Forts section and the Corporate gallery real, and could replace the placeholder hero.
2. Decide the **legal name** (LLP or Pvt. Ltd.) and confirm the **address and PIN**. Together they clear about eight flagged items across the site.
3. Approve or correct the **six Marathi value words** and the footer sign-off, so the bilingual voice is fully signed off.

## Client checklist (top 10)

1. Legal entity name, LLP or Pvt. Ltd. (`docs/verify.md` items 1, 3 and 35).
2. Office address spelling and PIN (items 27 and 36).
3. The five projects' allocated values, arrangements and the ₹508 Cr total (items 6–18 and 26).
4. The district list, and Ratnagiri and Thane/Palghar (items 19–22).
5. Education and the honorary recognition wording (items 23–25).
6. The Marathi value words (items 28–33).
7. WhatsApp number, the footer sign-off and the agency credit (items 37–39).
8. Photos: the fort-sign cabins, reception and building (`docs/media-needed.md` items 17–19).
9. Leadership portraits (items 13–14).
10. Hero video and Services photographs (items 1 and 3–12).

Open `index.html?review` to see the 38 flagged items on the homepage.
