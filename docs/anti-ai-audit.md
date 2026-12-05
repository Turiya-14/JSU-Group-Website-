# Anti-AI audit

Prompt 08-A. For each section: any pattern that could read as a template or as AI, what was changed, and an honest verdict. Checked against `CLAUDE.md` rule 6 and rule 10, at 1440 and 375 px.

**Automated checks (whole site):** no purple or blue-violet gradients (the only gradients are navy light in the hero, brass on the name plate and the steel of the sign rods); no `backdrop-filter`/glassmorphism; no banned fonts in any stack; no "·" separators on any public page; uppercase and letter-spacing only on the fort signs and milestone stones (signage). No emoji. Icons are hand-drawn SVG paths, not a library.

| Section | Risk pattern | What was done | Verdict |
|---|---|---|---|
| Preloader / hero | Generic "logo spinner"; centred hero with a gradient blob | The logo is assembled from its own parts, then flies to the nav; hero is left-weighted type over a topographic line drawing, not a blob | Strong |
| Section heads | Tracked-uppercase eyebrow over every heading | Replaced by the Marathi-first system: a large Tiro word, then the English heading. No eyebrows anywhere | Strong, distinctive |
| About | Two-column "about us" with a stock photo | Statement as large display type; photo slot honestly labelled; on the homepage reduced to one paragraph | Good |
| Journey | Vertical timeline with dots | A horizontal highway with milestone stones (real Indian signage) | Strong |
| Information board | Stat counters in a row of cards | A real site information board on posts, values painted on, odometer numbers | Strong |
| Six Forts | Six feature cards with icons | A ridge route with a walking bhagwa and hanging signs changed like real signs | Strongest section |
| Services | 3×3 icon-card grid | A ruled "material sample index": ten rows, each with its own material texture, no icons | Strong |
| Major projects | Project cards with photos | Engineering drawing sheets with title blocks and rubber stamps, landing on a pile | Strong |
| Where we work | Generic map pins on a tile map | Real district boundaries, saffron fill from the HQ outward, milestone markers | Good |
| Leadership | Round headshots in cards with social icons | Fort signs of each office hung over labelled portrait slots; a title-block CV; asymmetric columns | Good (until real portraits) |
| Chairman's message | Quote card with a big quotation mark | A letter on letterhead on the table; the closing sentence pulled out as a large quote | Good |
| Vision 2040 | Big number counters | The pour: numerals filling like concrete in formwork, with drawing-style annotations | Strong |
| Values | Six value cards with icons, symmetric grid | A ruled two-column ledger with the Marathi words; no icons, no entrance animation | **Adequate, the second weakest** (see below) |
| Beyond business | "Icon above heading above text" triplet | Drawings sit beside their labels in a hairline-divided row; no cards, no stock photos | **The weakest** (see below) |
| Gallery | Masonry grid of stock photos | A contact sheet: film strips, sprocket holes, frame numbers; placeholders are labelled duotones of the site's own materials | Good |
| Contact | Boxed form fields with floating labels; embedded map | Underlined fields with labels above; a brass name plate; a link to Google Maps instead of an iframe; a line-drawn location sketch on contact.html | Good |
| Footer | Four even link columns and social icons | Uneven columns, the six forts in Marathi and English, a bhagwa back-to-top, the office's own sign-off | Good |
| Inner page heroes | Generic page banner with a stock image | Each page hangs its fort's sign, with its own faint texture (contours, tie-holes, speckle, drafting grid, street hatch) | Good, slightly formulaic across pages |
| Next-page links | "Read more" button bar | One large display-type line with a drawn arrow and a saffron fill on hover | Good |
| 404 | Cartoon illustration | A fort sign: "Page not found, lost on the ridge" | Good |

## The honest weak spots

1. **Beyond business** is the weakest section. Three items with a drawing and a label is still the "feature triplet", just laid out inline. It also has no real image. Direction: when JSU supplies a real photograph of the relief work (with consent), make it one large, quiet image and set the three items as captions beside it. Or drop the drawings and set the three items as a single typeset sentence.
2. **Values** is correct, calm and readable, but it has no "signs of the road and the fort" moment, unlike every neighbour. Direction: set the six values as an engraved stone plaque or a foundation-stone inscription (with the client's approved Marathi), which would fit the language of the site.
3. **Inner page heroes** share one template (sign, word, title, intro). It is consistent, but a sharp eye will see the pattern across five pages. Direction: once real media exists, give each page one signature image instead of the textures.
4. **Placeholders dominate the Gallery and portraits.** They are honest and labelled, but until real photos arrive the gallery is the least convincing page. That is a content gap, not a design one.
