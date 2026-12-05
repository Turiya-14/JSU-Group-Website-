# Review: Prompts 03 + 04 (Six Forts, Services, Major projects, Where we work)

Written at the end of Prompt 04's Final step, 29–30 Nov 2026. Later rounds have their own notes in `docs/morning-review.md`.

## What was built

- **Six Forts (`index.html#forts`).** सहा गड. सहा विभाग. On desktop the section pins: a bhagwa flag walks a hand-drawn Sahyadri ridge from Shivneri to Raigad, the walked route turns saffron, and the hanging fort sign is swapped like a real sign (the old one swings out, the new one drops and settles). It snaps gently to each fort and ends on "From Shivneri's question to Raigad's decision." On phones it becomes a vertical route with a small flag; reduced motion gives a static list.
- **Services (`index.html#services`).** कार्यक्षेत्र / What we do, a "material sample index": ten ruled rows under Construction, Materials and Plant & machinery. Hovering a row wipes its material in behind it (all ten textures are CSS/SVG, no photos), and a click opens the description with a labelled photo slot. Every text-on-texture pair passes WCAG AA.
- **Major projects (`index.html#projects`).** प्रकल्प, five engineering drawing sheets. Each has a navy line schematic (plan, main view, and a section or detail), a ruled title block with the briefed fields and an "Ongoing" rubber stamp. On desktop they drop onto a pile on a stone-dark drafting table as you scroll; after the fifth, the pile moves aside for the ₹508 Cr summary with its footnote. Every sheet says "Illustrative schematic. Not to scale."
- **Where we work (`index.html#presence`).** महाराष्ट्र, a real district map of Maharashtra (36 current districts). The eight reported districts fill saffron one after another from Nashik outward as the map scrolls through. It has the HQ pin with "Headquarters — Nashik", milestone markers with tooltips at Chiplun, Poladpur, Mahad and Nashik, Ratnagiri in a lighter hatch, and a two-column district list that highlights each district on the map.
- **Deep links.** Opening the page at a hash (`index.html#services`, `#projects`, `#presence`, `#forts`) now lands on that section after the intro; links used during the intro are followed once it ends.
- **Styleguide (`styleguide.html#sg-ridge`).** New sections 12–15: ridge route, material textures, drawing sheet, district map.

## Decisions made alone

All are in `docs/decisions.md` (headings 03-A, 03-B, 04-A, 04-B). The ones most worth a look:
- The map uses **INDIAN-SHAPEFILES (MIT)**, not DataMeet, because DataMeet's map is from Census 2011 and merges Thane and Palghar. Credits in `docs/credits.md`.
- Each drawing sheet got a **plan view** above its main view, and every sheet is labelled "Illustrative schematic. Not to scale."
- Projects heading on stone, sheets on a **stone-dark table** band (the saffron Marathi heading is just under 3:1 on stone-dark).
- The brief's "·" separators in two Sector values are shown as two lines.
- Map labels are hidden on phones (the eight districts sit in about 110px there); the list and a legend name everything.
- Mahad and Poladpur markers are nudged apart a few km so they don't sit on top of each other.

## Couldn't do, or not done

- No real photos or drawings exist yet: Services has ten labelled photo slots, and Projects uses illustrative schematics (`docs/media-needed.md`).
- The Six Forts ridge uses `vector-effect: non-scaling-stroke` with a dash-based draw. It looked right at every width tested; recheck it on Safari when a Mac is available.

## Look at first

1. `index.html#projects`: scroll slowly through the pile, then the summary.
2. `index.html#presence`: scroll the map into view; hover the district names and the markers.
3. `index.html#forts`: the ridge walk at 1440px wide.
4. `index.html?review`: 22 pending items are outlined.
5. Phone width (375px) for all four.

## Open questions for the client

See `docs/verify.md` (items 1–22). The new ones:
- Each project's allocated work value and arrangement, the NHAI project's location, and the ₹508 Cr total (items 7–18).
- The district list (items 19–20).
- **Ratnagiri:** the Chiplun project is in Ratnagiri, which is not in the list of eight districts. Add it to the list, or keep it as a project location only (items 21–22)?
- **Thane vs Palghar:** the map uses today's Thane boundary. If the Thane work was in what is now Palghar, Palghar should be added.
