# JSU WEBSITE — PROMPTS 05 + 06 (UNATTENDED RUN)
## Finish 04 · Leadership & Chairman · Values & Vision 2040 · Social · Gallery · Contact · Footer · Launch basics

Paste everything below this line into Claude Code, opened in the JSU website folder.

---

## HOW TO RUN THIS (read first, important)

The user is **away** and won't answer questions. Work through **every part of this file in one continuous run**: Part 0 → 05-A → 05-B → 05-C → 06-A → 06-B → 06-C → Final.

**About stopping:** in the last run you stopped after each sub-prompt because of `CLAUDE.md` rule 2. For this file, **the user explicitly instructs:** treat this whole file as **one prompt**. Do **not** stop between parts. Stop only after the Final step, or if your session is cut off.

**Decisions:** when something is unclear, choose the option that best fits `CLAUDE.md` and this file, and log it in `docs/decisions.md` under a heading for the current part (one line each).

**Checkpointing:** start a **new table** at the top of `docs/progress.md` titled "Prompts 05 + 06", with rows for 0, 05-A, 05-B, 05-C, 06-A, 06-B, 06-C and Final. Keep the old table below it. Update the status after each part. When resumed with "continue", read `CLAUDE.md`, `docs/progress.md` and `docs/decisions.md`, and resume from the first row that isn't `done`.

**Hard rules for this run:**
- **Never** `git commit`, `git push`, or create or switch branches.
- Everything works from file:// (classic `defer` scripts, no ES modules, no `fetch()` of local files).
- Follow all of `CLAUDE.md`: anti-AI rules, Marathi-first section headings, no tracked-uppercase eyebrows, no "·" separators, sentence-case headlines, `data-verify="pending"` for unverified facts, approved copy only, and the "Signs of the road and the fort" design language.
- **No AI-generated or stock faces** for real people. Portraits are clearly labelled placeholders until JSU supplies photos.
- Don't break approved sections. A bug fix is allowed; log it.
- Test the way you did last time (headless Chrome over DevTools from a scratch script that is not part of the site). Wait for `is-intro` to clear before scrolling.

---

## PART 0: FINISH PROMPT 04

Open `docs/prompts/JSU_Prompt_03_04_Forts_Services_Projects_Map.md` and complete:
1. **04-B, Where we work (`#presence`)**, exactly as specified there: real district map, the eight districts filling in saffron, Nashik HQ pin, milestone markers, the Ratnagiri note, and the list linked to the map on hover.
2. Its **Final step** items still apply, but **do them inside this file's Final step**, so the QA runs once over everything.
3. The carried-over bug in `docs/progress.md`: **hash deep links during the intro.** If the page is opened at `index.html#services` (or any hash), re-scroll to `location.hash` after the intro has landed and `ScrollTrigger.refresh()` has run, so the visitor lands at the right section. The same goes for nav links clicked during the intro: queue them and run them after the intro.

Mark Part 0 done.

---

# PROMPT 05

## 05-A. LEADERSHIP: "नेतृत्व / Leadership" (`#leadership`)

**Background:** stone.

**Section heading:** Marathi **नेतृत्व**, then English **Leadership**.

**Concept:** tie the leaders to their office forts. The Chairman's office is **Raigad** and the MD's office is **Rajgad**, so each leader's block hangs its office's **fort sign** (the existing component, `--md` size, swings in on entry) above the portrait.

### Chairman block (larger, desktop columns 1–7)
- Fort sign: **RAIGAD — Chairman Office**
- **Portrait slot** (4:5): a stone-dark panel with a large faint `jsu-mark.svg` watermark (8% opacity), a thin navy frame, and a small label at the bottom in the UI font: "Portrait to be supplied". Add it to `docs/media-needed.md` (a professional portrait of Dr. Tushar Jagtap, plain background, natural light).
- Name (display font, 40–56px): **Dr. Tushar Jagtap**
- Role (UI font, saffron-ink): **Founder & Chairman**
- Bio (body serif, approved copy): "Dr. Tushar Jagtap is the Founder and Chairman of JSU | The Jagtap Group. His professional journey in construction began in 2015, when he entered the road construction sector through subcontracting assignments. Building on this practical industry experience, he established JSU in 2021 and guided its expansion from water supply works into a diversified infrastructure organisation. His leadership approach emphasises entrepreneurship, disciplined execution, professional organisational systems, infrastructure development, and employment generation."
- **Education & recognition:** a small ruled list, styled like a **title block** (reuse the drawing-sheet title block style for consistency):
  - Bachelor of Arts (B.A.)
  - Master of Business Administration (MBA)
  - Honorary Doctorate recognition, Gandhi Peace Foundation, Nepal, 2024, for Social Work, Humanity Service and Health Envoy contributions
  - Under the list in serif italic, 13px: *"The honorary recognition is distinguished from an earned academic doctorate."*
  - Mark all three rows `data-verify="pending"`.
- **Major business achievements** (approved copy, body serif): "Under Dr. Tushar Jagtap's leadership, JSU has expanded its participation in significant water supply, road, and highway infrastructure projects. Five major ongoing project engagements represent a combined reported allocated work value of approximately ₹508 crore." Add a small link "See the five projects →" to `#projects`, with the same footnote style as the projects summary: *"Reported allocated project work value, not completed work, billed revenue or annual turnover."* Mark it `data-verify="pending"`.

### Managing Director block (smaller, desktop columns 9–12, offset lower by about 20vh for an editorial rhythm)
- Fort sign: **RAJGAD — Managing Director Office**
- Portrait slot (same style, smaller): "Portrait to be supplied". Add to `docs/media-needed.md`.
- Name: **Mr. Deepak Jagtap**
- Role: **Managing Director**
- Bio (approved copy): "Mr. Deepak Jagtap serves as Managing Director of JSU | The Jagtap Group and has been associated with the organisation's leadership since its establishment in 2021."
- Under both blocks, one closing line in the display font, about 28px: "Together, the Chairman and Managing Director provide the organisation's highest-level corporate leadership."

**Mobile:** stack Chairman, then MD. Signs at `--sm` size.

## 05-B. CHAIRMAN'S MESSAGE + VISION 2040

### Chairman's message: "अध्यक्षांचा संदेश / Chairman's message" (`#message`)

**Concept: a signed letter on JSU letterhead**, lying on the stone-dark "table" (like the project sheets).
- Paper (`#FBF8F2`, grain), max width about 760px, centred, rotated about −0.4°, with a soft contact shadow.
- **Letterhead:** `jsu-lockup-horizontal.svg` at the top left. At the top right, the HQ address in the UI font, 12px: "3rd Floor, Akravi Disha, Near Dhanwantari Hospital, Tilak Wadi, Sharanpur, Nashik". Then a thin saffron rule and a double navy hairline, like real letterhead. Mark the address `data-verify="pending"` (spelling and PIN to be confirmed).
- **Opening line** in the display font: "Building Infrastructure. Creating Opportunities. Transforming Tomorrow."
- **Body:** the full approved message in Source Serif 4, 19–20px, line-height 1.65. Every paragraph stays exactly as below:
  1. "At JSU | The Jagtap Group, our vision extends beyond constructing infrastructure. We aspire to build an organisation that contributes meaningfully to India's development while creating lasting opportunities for people and communities."
  2. "Our journey began with entrepreneurial determination, a commitment to quality, and a belief in disciplined execution. Over the years, we have continued to strengthen our capabilities, develop professional management systems, and expand our presence across infrastructure sectors."
  3. "Our Vision 2040 is to establish JSU among Maharashtra's leading infrastructure groups, expand our operations across India, and achieve an annual business turnover of ₹5,000 crore by 2040."
  4. "Beyond financial growth, one of my most important aspirations is to create sustainable employment opportunities for thousands of people, empower families, and develop skilled professionals."
  5. "We believe that integrity, quality, safety, innovation, and accountability must remain central to everything we undertake."
  6. "As we move towards 2040, our focus will remain on delivering reliable infrastructure, building a strong professional organisation, nurturing talent, and contributing to India's long-term development."
  7. "Our ambition is not merely to build a larger business, but to build an institution that creates opportunities and earns the trust of future generations."
- **Paragraph 7 becomes a pull quote**, placed after the letter, outside the paper, in the display font at 40–64px (sentence case, navy). The words "trust of future generations" are in saffron. Reveal it line by line with SplitText.
- **Sign-off on the letter:** "Dr. Tushar Jagtap", "Founder & Chairman", "JSU | The Jagtap Group" in the UI font. Above the name, leave a **signature space**: an empty area with a fine dotted baseline and a tiny "Signature to be supplied" label visible **only in `?review` mode**. Do **not** fake a handwritten signature. Add the signature to `docs/media-needed.md` (a scan on white, if the client wants it shown).
- **Animation:** the paper slides up and settles. Paragraphs don't all fade up. The letter is simply there; only the pull quote and the 2040 section animate. Restraint is the point here.

### Vision 2040: "ध्येय २०४० / Vision 2040" (`#vision`)

**Background:** `--navy-deep` with grain.

**Concept: "the pour."** Giant outlined numerals **२०४० / 2040** (the English 2040 in the display font, about 40vw wide, outline only in stone at 20%). As the user scrolls through the pinned section (about 150vh), the numerals **fill from the bottom up with saffron**, like concrete rising in formwork. Draw a slightly uneven, gently moving top edge to the fill (an SVG wave path with a slow 2–3px drift; nothing cartoonish). Show the Marathi २०४० small above it in Tiro Devanagari Marathi, gold.

**Around it, four commitments appear in sequence as the fill passes 25 / 50 / 75 / 100%.** Each is a short line plus a fine leader line pointing to the numerals, like annotations on a drawing (approved wording from the message):
1. "Among Maharashtra's leading infrastructure groups"
2. "Operations across India"
3. "₹5,000 crore annual business turnover by 2040." Label it with the small serif italic *"Stated aspiration"*.
4. "Sustainable employment for thousands of people"

The end beat, centred under the filled numerals, in the body serif: "To deliver dependable infrastructure through disciplined execution, professional management, responsible resource utilisation, quality workmanship, and continuous organisational improvement." Above it, the label "Our mission" in the display font, 20px, sentence case.

**Mobile:** no pin. The numerals fill as the section scrolls through the viewport (scrubbed). The commitments stack under it.

**Reduced motion:** numerals fully filled, all commitments visible.

## 05-C. VALUES + SOCIAL RESPONSIBILITY

### Vision & values: "मूल्ये / What we stand for" (`#values`)

**Background:** stone.

- **Vision** (display font, 32–44px, left columns 1–8): "To become one of Maharashtra's leading integrated infrastructure groups, establish a nationwide presence, and build an organisation recognised for quality, reliability, and meaningful contributions to society."
- **Six core values** as a **ruled two-column ledger**, not cards. Each row has:
  - the value name in the display font (28–36px),
  - its Marathi equivalent beside it in Anek Devanagari, saffron-ink, 20px,
  - the approved one-line description in body serif.

| English | Marathi (your translation, flag for client) | Description (approved) |
|---|---|---|
| Integrity | प्रामाणिकपणा | Conduct business with transparency and accountability. |
| Quality | गुणवत्ता | Maintain high standards of workmanship and delivery. |
| Safety | सुरक्षा | Prioritise the wellbeing of people and project stakeholders. |
| Commitment | बांधिलकी | Honour responsibilities and project obligations. |
| Innovation | नावीन्य | Adopt better technology, systems, and working practices. |
| People First | माणूस प्रथम | Create opportunities for employees, partners, and communities. |

  The Marathi words are **not** approved copy. Mark each `data-verify="pending"`, list them in `docs/verify.md` and log them in decisions.
- **Interaction:** on hover or focus, a row's rule turns saffron and draws left to right. That is all. No icons.

### Social responsibility: "सामाजिक बांधिलकी / Beyond business" (`#social`)

**Background:** stone-dark band. **Tone:** quiet, respectful, factual. **No stock photos of patients, hospitals or ambulances.**

- Intro (approved, display font 28–36px): "Dr. Tushar Jagtap believes that leadership extends beyond business and includes responsibility towards society."
- Body (approved, body serif): "During the COVID-19 pandemic, he personally initiated humanitarian relief activities primarily across Nashik District, Maharashtra. His efforts included support for COVID care facilities, free oxygen assistance, and ambulance services for people in need. These activities were undertaken through his personal initiative and reflected his commitment to community welfare during a challenging period."
- **Three items** in a simple ruled row (desktop: three columns divided by hairlines; mobile: stacked): **COVID care facilities**, **Free oxygen assistance**, **Ambulance services**. Each has a **custom thin-line SVG** (1.25px, navy, drawn for this site: a simple bed outline, an oxygen cylinder, an ambulance side view) that draws in once on entry. Labels in the display font, 22px.
- **Awards & recognition** (approved): "Dr. Tushar Jagtap has received numerous honours and recognitions for his contributions to social welfare and humanitarian service. Among his reported distinctions is the 2024 Honorary Doctorate recognition from Gandhi Peace Foundation, Nepal." Then, in small serif italic: *"A selection of additional awards and certificates will be presented following verification."* Mark it `data-verify="pending"`. Add "Award certificates and photos (with permission to display)" to `docs/media-needed.md`.

Mark Prompt 05 done in progress, **and continue straight on to 06**.

---

# PROMPT 06

## 06-A. GALLERY: "छायाचित्रे / Our work in action" (`#gallery` on the homepage + `gallery.html`)

**There are no real JSU photos or videos yet.** Approved instruction: *"Insert relevant, professionally licensed stock/reference photos and videos as temporary placeholders. Do not label or imply that these depict actual JSU projects, employees, assets, or completed works."*

**Concept: a photographer's contact sheet.** It looks like a printed film contact sheet: a dark strip with sprocket holes along the edges, frame numbers in small orange print, and slightly uneven frame borders.

**Homepage teaser (`#gallery`):**
- Heading: Marathi **छायाचित्रे**, then English **Our work in action**. Intro (approved): "Explore JSU's infrastructure journey through project photography, operational visuals, and construction progress videos."
- **One horizontal film strip** (about 8 frames) that drifts slowly sideways and responds to scroll velocity (it speeds up slightly with fast scrolling, then eases back). Each frame is a **placeholder**: a tasteful duotone panel (navy/stone) with a fine contour or material texture (reuse the Services textures), and a tiny label in the UI font, e.g. "Placeholder — water supply works". On hover the frame scales slightly and the label shifts to saffron-ink.
- A button-link: **"Open the gallery →"** to `gallery.html`.

**`gallery.html` (new page; same nav, footer, tokens and fonts; no preloader):**
- Five categories from the approved content, as text tabs (underline when active; no pills):
  - **Projects:** "Water supply infrastructure, road construction, national highway, bridge, and civil engineering assignments."
  - **Plant & machinery:** "Construction equipment, RMC operations, hot mix facilities, aggregates production, and associated infrastructure capabilities."
  - **Corporate:** "Corporate leadership, head office, project teams, and organisational activities."
  - **Project videos:** "Drone footage, construction progress updates, project execution videos, and operational highlights."
  - **Social initiatives:** "Humanitarian activities, community support, and social welfare initiatives."
- The grid is a **contact-sheet layout**: rows of frames with sprocket edges between rows, and frame numbers. It is **driven by a JS data array** in `js/gallery-data.js` (`window.JSU_GALLERY = [...]`, with fields `category, type: 'image'|'video', src, poster, caption, credit, isPlaceholder, verified`). Adding real media later should only mean editing this file. Document how in `docs/gallery-howto.md`.
- Placeholders: about 6 per category, same duotone/texture panels, captioned "Placeholder — …". The `isPlaceholder` frames show a small corner tag: "Representative".
- **Lightbox:** click opens a full-screen dark view. Arrow keys and swipe move between items, Esc closes, focus is trapped and returned to the frame, and the caption plus credit sit below. Videos: support local MP4 (with `poster`) and YouTube IDs (privacy-enhanced `youtube-nocookie.com` embed, loaded only on click).
- **Real photo intake:** in `docs/gallery-howto.md`, explain the folders `assets/gallery/<category>/`, the recommended sizes (2400px long edge, WebP plus JPG fallback), and how to swap a placeholder for a real photo.
- The **Corporate** tab: the reel showed the real office (the fort signs, the reception wall and the building). List these as top-priority shots in `docs/media-needed.md`, because the office is a strong, real asset.

## 06-B. CONTACT + CAREERS: "संपर्क / Get in touch" (`#contact`)

**Background:** stone.

**Layout (desktop):** left columns 1–5 hold the details, right columns 7–12 hold the enquiry form.

**Details (approved copy):**
- "JSU | The Jagtap Group" / "Jay Shivray Udyog Samuh LLP". Mark the legal-name line `data-verify="pending"`.
- **Corporate head office:** 3rd Floor, Akravi Disha, Near Dhanwantari Hospital, Tilak Wadi, Sharanpur, Nashik, Maharashtra, India. Mark it pending (spelling and PIN).
- **Phone:** +91 92737 37373 (a `tel:` link)
- **Email:** info@jsugroup.in (a `mailto:` link)
- A text link **"Open in Google Maps ↗"** to `https://www.google.com/maps/search/?api=1&query=` plus the URL-encoded address. **No embedded map iframe** (performance and privacy).
- **Business enquiries** (approved): "For infrastructure project opportunities, construction services, business collaborations, and commercial enquiries, please contact our corporate office."
- **Careers** (approved): "For career opportunities and employment-related enquiries, please contact JSU through its official corporate communication channels."
- Design detail: present the address block like an **engraved brass name plate** (a small plate with a brushed-gold gradient, ink text and four tiny screw heads in the corners). It's one restrained signage touch, in keeping with the office signs.

**Enquiry form (static site, no backend yet):**
- Fields: Name*, Organisation, Phone*, Email, Enquiry type* (select: Project opportunity / Construction services / Construction materials (RMC, aggregates, sand, asphalt) / Machinery rental / Careers / Other), Message*.
- Label style: labels above the fields in the UI font; the fields are underlined only (bottom border), and the underline turns saffron on focus. There are **no floating labels** and no rounded boxed inputs.
- Accessible inline validation (`aria-invalid`, error text below the field).
- **Two submit actions**, side by side:
  - **"Send on WhatsApp"** (primary): opens `https://wa.me/919273737373?text=` with a neatly formatted, URL-encoded message built from the fields.
  - **"Send by email"** (secondary): opens a `mailto:info@jsugroup.in` with the subject "Website enquiry — [type]" and the body built from the fields.
- Under the buttons, small serif italic: *"Your details are only used to respond to your enquiry."* Note in `docs/todo.md`: connect a form backend (e.g. a form service or a serverless endpoint) and add a privacy policy page before launch.
- Confirm the WhatsApp number with the client. Add it to `docs/verify.md`.

## 06-C. FOOTER + LAUNCH BASICS

### Footer (`<footer>`, on `index.html` and `gallery.html`)
- **Background:** `--navy-deep` with grain.
- **Top:** `jsu-lockup-horizontal-light.svg` (about 56px tall). Beside it, the tagline from the approved content in the display font, 28–36px, stone: "Building Infrastructure. Creating Opportunities. Transforming Tomorrow."
- **Columns** (UI font, stone at 75%; headings stone in sentence case, no tracked caps):
  - **Company:** About, Leadership, Chairman's message, Vision 2040, Gallery
  - **What we do:** the 10 divisions (link to `#services`; each can open its row via a hash such as `#services-rmc`, so implement the hash-to-open logic)
  - **The six forts:** the six fort names, each in Marathi (Tiro, gold at 70%) plus English. Clicking scrolls to that fort in `#forts`, reusing the step-indicator scroll logic.
  - **Contact:** address, phone, email
- **Back to top:** a small **bhagwa flag on a pole** icon (thin line, saffron flag) with the text "Back to top". On click, the flag rises up its pole while the page scrolls up (Lenis `scrollTo(0)`).
- **Sign-off line**, centred, in Tiro Devanagari Marathi, gold at 60%, 22px: **जय भवानी, जय शिवाजी**. This is the closing line of JSU's own office reel. Log it in decisions and add it to `docs/verify.md` so the client confirms they want it on the site.
- **Bottom bar** (12px, stone at 55%): "© 2026 Jay Shivray Udyog Samuh LLP" (legal name `data-verify="pending"`), "Map data: [source and licence]" (from `docs/credits.md`), and "Website: MakeMyCampaign". Log that last line in decisions; the user can remove it.

### Launch basics
- **Favicons:** generate from `jsu-mark.svg`: `favicon.svg` (the SVG itself), a 32px PNG, a 180px `apple-touch-icon` and a 192/512 PNG pair plus `site.webmanifest`. Generate them with a local script. Don't edit the original brand file.
- **Meta** on both pages: title, description (approved copy), canonical `https://jsugroup.in/`, Open Graph and Twitter tags. Make an `og-image.jpg` (1200×630) **built from the site's own design**: navy-deep, the light lockup, and the headline "Building infrastructure. Creating opportunities. Transforming tomorrow." in the display font. Render it from an HTML template with headless Chrome.
- **Structured data:** JSON-LD `Organization` with name, url, logo, address, telephone and email. Leave out legal-entity details until verified.
- **404:** a `404.html` with the fort-sign component reading "PAGE NOT FOUND — Lost on the ridge", a line in body serif, and a link home. Keep it on-brand and small.
- Make sure `styleguide.html` and `type-test.html` have `noindex` and aren't linked from the public nav.

---

## FINAL STEP: ONE QA PASS OVER EVERYTHING, THEN THE MORNING HANDOVER

1. Open `index.html` **from file://** and scroll top to bottom. Check: preloader → hero → About → Journey → Information Board → Six Forts → Services → Projects → Where we work → Leadership → Chairman's message → Vision 2040 → Values → Social → Gallery teaser → Contact → Footer. Then open `gallery.html` and `404.html`.
2. Check the section order and every nav and footer link. Update the nav if needed: About · Six Forts · Services · Projects · Leadership · Gallery · Contact. Leadership is new; make sure it still fits at 1024px. If not, move Gallery to the mobile menu only and log it.
3. Check widths 375, 768, 1024, 1440 and 1920: no overflow, nothing over the nav, and the pins are in the correct order (create all pinned ScrollTriggers top to bottom and `refresh()` after fonts and images load). Hash deep links land correctly.
4. Check reduced motion, `?review` mode (list the total number of pending items), keyboard navigation (focus rings, lightbox focus trap, form), and that the console is clean.
5. Performance: lazy-load below the fold, defer everything not needed for the hero, keep the inline SVGs lean, and make sure fonts aren't loaded twice. Report the rough page weight.
6. **Anti-AI review:** go through every section against `CLAUDE.md` and fix anything that looks templated. Write 2–3 honest lines in the handover about which section you think is weakest and why.
7. Update `styleguide.html` with every new component: letterhead, the pour numerals, the value ledger, the line icons, the contact sheet, the brass plate, the form fields, the footer flag.
8. Update `docs/verify.md` (all pending items in one numbered list for the client meeting), `docs/media-needed.md` (a prioritised shot list) and `docs/todo.md`.
9. Write **`docs/morning-review.md`** (replace the old one if it exists):
   - What was built, one short paragraph per section, with anchors (`index.html#leadership` etc.)
   - Every decision you made alone (link to `docs/decisions.md`)
   - Anything you couldn't do, and why
   - Your 3 suggestions for the next round
   - The client checklist: the top 10 items from `verify.md` and `media-needed.md`
10. Mark everything done in `docs/progress.md`.

Then **stop**. Do not commit.
