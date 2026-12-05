# JSU WEBSITE — PROMPTS 03 + 04 (UNATTENDED OVERNIGHT RUN)
## Six Forts · Services · Major Projects · Where We Work

Paste everything below this line into Claude Code, opened in the JSU website folder.

---

## HOW TO RUN THIS (read first)

The user is **asleep** and won't answer questions. Work through everything below on your own, in order. **Do not stop to ask** anything. When something is unclear, make the most sensible decision that fits `CLAUDE.md` and these instructions, then log it in `docs/decisions.md` with one line saying what you chose and why.

**Checkpointing (essential, because the session may be cut off by usage limits and resumed later):**
- Create or update `docs/progress.md`. It holds a checklist of every step below (0, 03-A, 03-B, 04-A, 04-B, Final) with status `todo / in progress / done`, plus a one-line note about where you are inside the current step.
- Update it **after finishing each sub-step**, before starting the next one.
- When you are resumed with "continue", read `CLAUDE.md`, then `docs/progress.md` and `docs/decisions.md`, then pick up exactly where you stopped. Don't redo finished work.

**Hard rules for this run:**
- **Never** `git commit`, `git push`, or create or switch branches. Write to the local folder only.
- Don't delete or rewrite approved sections from earlier prompts (preloader, nav, hero, About, Journey, Information Board) except to fix a bug. Log any such fix.
- Every section must work when `index.html` is opened directly from disk (file://): classic `defer` scripts, no ES modules, no `fetch()` of local files.
- Follow every rule in `CLAUDE.md`, especially the anti-AI design rules, the Marathi-first section headings, no tracked-uppercase eyebrow labels, sentence-case headlines, `data-verify="pending"` for unverified facts, and the "Signs of the road and the fort" design language.

---

## STEP 0: CONFIRM PROMPT 02 IS COMPLETE

Check that Prompt 02 (`docs/prompts/JSU_Prompt_02_Fixes_and_About_Journey.md`) is fully done:
- No `type="module"` scripts. GSAP and Lenis are vendored in `/js/vendor/`.
- No stripe motif anywhere. `--stripe-*` tokens are removed.
- The new logo files are used in the nav, and the preloader intro plus the mark-flies-to-nav outro work from file://.
- The new fonts (Anek Latin, Anek Devanagari, Tiro Devanagari Marathi, Source Serif 4) are applied, and `type-test.html` exists.
- `CLAUDE.md` contains the Prompt 02 rule updates: file:// rule, no stripe, no eyebrows, sentence case, the "Signs of the road and the fort" language and the verification flags. **`CLAUDE.md` still mentions ES modules and the stripe motif in "Project notes". Fix those lines to match Prompt 02.**
- The About, Journey (milestone road) and Information Board sections exist and work. `?review` mode works.

If anything is missing, **finish it first** following Prompt 02, then mark Step 0 done in `docs/progress.md`.

---

# PROMPT 03

## 03-A. SIX FORTS: "सहा गड. सहा विभाग." (`#forts`)

This is the brand's signature section. JSU names each office department after a fort of Chhatrapati Shivaji Maharaj. The copy below comes from JSU's own published post. Use it exactly.

**Section heading (Marathi first, as the site standard):**
- Large Marathi, Tiro Devanagari Marathi, saffron: **सहा गड. सहा विभाग.**
- English heading: **Six forts. One way of working.**
- Intro line (body serif, max 52ch): "At Jay Shivray Udyog, each department is named after a fort associated with Chhatrapati Shivaji Maharaj. A project starts at Shivneri with a clear goal and ends at Raigad with a clear decision."

**The six forts (in this exact order):**

| # | Marathi | Fort | Department (sign line 2) | Marathi line | English line | Description |
|---|---|---|---|---|---|---|
| १ | शिवनेरी | SHIVNERI | Government Client Meeting Cabin | इथूनच सुरुवात होते. | Where it all begins. | Every new project begins with a question. What are we trying to achieve? At Shivneri, the answer gives the work its first direction. |
| २ | राजगड | RAJGAD | Managing Director Office | इथे पाया रचला जातो. | Where the foundation is laid. | Once the direction is clear, preparation begins. At Rajgad, the work is mapped out and responsibilities are defined. |
| ३ | प्रतापगड | PRATAPGAD | Corporate Strategy – Review Cabin | इथे रणनीती जिंकते. | Where strategy wins. | At Pratapgad, the team decides what comes first and how to use the resources at hand. Clear priorities turn plans into action. |
| ४ | पन्हाळा | PANHALA | Legal Contract Discussion Cabin | इथे जिद्द हार मानत नाही. | Where determination never gives up. | When a setback arises, Panhala is about finding the cause, adjusting the approach and keeping the work moving. |
| ५ | सिंधुदुर्ग | SINDHUDURG | Board Room – Conference Meeting | इथे दूरदृष्टीला आकार मिळतो. | Where vision takes shape. | At Sindhudurg, the details come together and the vision starts to take tangible form. |
| ६ | रायगड | RAIGAD | Chairman Office | इथे निर्णय घेतले जातात. | Where decisions are made. | At Raigad, progress is reviewed and options are weighed. A clear decision gives everyone a shared next step. |

Use **Marathi numerals (१–६)** for the step numbers, not "01 —" style labels.

**Visual concept: "the ridge route"**
- **Background:** `--navy-deep` with grain. This is the site's one long dark moment after the stone sections.
- **The ridge:** across the lower part of the section runs a **custom SVG line drawing of a Sahyadri ridge**: a single continuous hand-drawn-feeling stroke (stone colour at 35% opacity) with **six peaks**. Each peak carries a small, simplified **fort outline**: a bastion (buruj) and wall silhouette in thin line art, each one slightly different (Sindhudurg sits low at sea level with wave lines; Raigad is the highest). Draw the outlines yourself as simple, elegant line art. Don't use clip-art and don't attempt realism. Don't depict any person.
- **The flag marker:** a small **saffron triangular flag (bhagwa) on a thin pole** travels along the ridge line from peak १ to peak ६ as the user scrolls (GSAP MotionPath, or manual point-at-length interpolation along the SVG path). The stroke behind it turns from stone to saffron, so the route taken stays lit.
- **The hanging sign:** at the top centre hangs the **fort-sign component** (black plaque, gold letters, two rods) from Prompt 01. When the active fort changes, the current plaque **swings out** (rotates about 8° and fades) and the next plaque **drops in and settles** with the small pendulum swing. It should feel like a real sign being changed, not a slide transition.
- **The big name:** behind the sign, the active fort's **Marathi name**, very large (about 22–28vw), in Tiro Devanagari Marathi, rendered as an **outline only** (1px stroke, stone at 12%), like a name carved into the hillside. It crossfades between forts.
- **Text block** (right side on desktop, max 40ch): the Marathi numeral, then the Marathi line (Anek Devanagari, saffron, 28–32px), the English line (display font, stone, 36–44px), and the description (body serif, stone at 75%).

**Desktop interaction (≥1024px):**
- The section **pins** for about 6 × 70vh of scroll. Progress is split into six equal steps that **snap** gently to each fort (ScrollTrigger `snap` to the six step values, short duration, `power2.inOut`).
- On the right edge, a small vertical step indicator shows six short ticks with the Marathi numerals, and the active one is saffron. Clicking a tick scrolls to that fort (Lenis `scrollTo`).
- **The end beat:** after Raigad, the flag reaches the highest peak, the whole route is saffron, the sign area clears, and one centred line appears in the display font: **"From Shivneri's question to Raigad's decision."** It holds for a moment, then the pin releases.

**Mobile/tablet (<1024px):** no pin and no ridge animation. Show a vertical sequence of six blocks. Each has the hanging fort sign (`--md` size, swings in when it enters), the Marathi line, the English line and the description. A thin vertical saffron route line on the left connects them and draws as you scroll, with a small flag at the current position.

**Reduced motion:** a static vertical list, all signs visible, no swing.

**Nav:** the "Six Forts" link scrolls here.

## 03-B. SERVICES: "कार्यक्षेत्र / What we do" (`#services`)

**Background:** back to stone.

**Section heading:** Marathi **कार्यक्षेत्र**, then English **What we do**. Intro (body serif, approved copy): "JSU | The Jagtap Group provides infrastructure construction services supported by construction material operations, machinery resources, and project execution capabilities."

**Concept: "material sample index."** This is **not** a card grid. It's an editorial index with rows grouped under three plain headings (display font, sentence case, with a thin ink rule under each):

**Construction**
1. Water Supply & Pipeline Infrastructure: "Execution of water supply infrastructure works, including pipeline networks and associated civil infrastructure, subject to individual project scope."
2. Roads & Highway Construction: "Construction and execution of road infrastructure works, including cement concrete roads and other road development activities."
3. Bridges, VUP & Civil Structures: "Participation in vehicular underpass works and associated structural and civil infrastructure development."
4. Building & Civil Construction: "Civil construction services supporting building and infrastructure development projects."
5. Integrated Infrastructure Project Execution: "Coordination of construction resources, project teams, machinery, materials, and execution activities across infrastructure assignments."

**Materials**
6. Ready-Mix Concrete (RMC): "Ready-mix concrete production and supply capabilities supporting construction operations."
7. Asphalt & Hot Mix Production: "Asphalt and hot mix production activities supporting road construction requirements."
8. Stone Crushing & Aggregates: "Construction aggregate production and processing activities for infrastructure applications."
9. Washed Sand Production: "Washed sand processing activities supporting construction material requirements."

**Plant & machinery**
10. Construction Machinery & Equipment Rental: "Deployment and rental of construction machinery and equipment for infrastructure execution."

**Row design:**
- Each row is full width with a thin hairline rule between rows. On the left is the division number (UI font, small, ink at 50%). Next is the division name (display font, 28–40px, ink). On the far right is a small drawn **"+"** that turns into a "−".
- **Hover (desktop):** a **material texture strip** slides in behind the row from the left (clip-path wipe, about 0.6s, `--ease-out`). The name turns to stone and the description appears in a second line. Each division gets its **own texture, generated in SVG/CSS** (no photos needed):
  - Water: soft horizontal ripple lines on deep navy
  - Roads: dark asphalt fine grain with a dashed centre line
  - Bridges/VUP: a concrete grey mottle with a faint structural grid
  - Building: a pale concrete mottle with formwork tie-hole dots in a grid
  - Integrated: a navy blueprint grid
  - RMC: a warm grey concrete mottle
  - Asphalt: near-black grain with a slight warm sheen
  - Aggregates: a dense multi-tone grey speckle (stone chips)
  - Washed sand: a fine warm beige grain
  - Machinery: saffron with subtle diagonal hazard-tread lines at low contrast

  Keep the textures tasteful and low-contrast. Text must stay readable (AA) on each one.
- **Click or tap** expands the row (accordion, one open at a time) to show the description plus a placeholder image slot (16:9, labelled "Placeholder — [division] photograph"). Add each image to `docs/media-needed.md`.
- **Mobile:** tap to expand. Show the texture as a thin band at the top of the expanded content.
- **Certifications note** at the bottom of the section, in small body serif italic: *"Certifications and registrations will be published after documentation is reviewed."* Do not show any ISO badge or registration number.

Update `docs/progress.md`. Prompt 03 is done.

---

# PROMPT 04

## 04-A. MAJOR PROJECTS: "प्रकल्प / Major projects" (`#projects`)

**Section heading:** Marathi **प्रकल्प**, then English **Major projects**. Intro (approved copy): "JSU's major ongoing project portfolio spans water supply systems, cement concrete roads, national highway infrastructure, and vehicular underpass works."

**Concept: "drawing sheets."** Each project is presented as an **engineering drawing sheet**, like the A1 sheets on a site engineer's table. There are five sheets.

**One sheet:**
- Off-white paper (`#FBF8F2`) with a fine grain, a thin navy double-line border (the drawing frame) and small grid reference marks on the edges (A B C… along the top, 1 2 3… down the side), like a real drawing.
- **The drawing area (about the left 65%):** a custom **schematic SVG line drawing** in navy, 1.25px strokes, drawn in when the sheet arrives (stroke-dashoffset, about 1.2s):
  - Water supply projects (Chiplun, Poladpur, Mahad): an elevated storage reservoir (ESR) on columns, a pipeline running along a ground line, a valve chamber, and a section through the pipe trench. Vary the composition slightly for each of the three.
  - The CC road project (Nashik Simhastha): a **road cross-section** showing the layer build-up (subgrade, GSB, DLC, PQC slab) with labelled leaders and a dowel bar detail.
  - The NHAI road & VUP project: a **vehicular underpass section**, the road above on a box structure, with the traffic opening below and approach slopes.
  - Add small dimension lines, leader lines and labels (UI font, 11px) for authenticity. Don't put any invented numbers on the drawings; use labels only (e.g. "PQC", "DLC", "GSB", "ESR", "Valve chamber").
- **The title block (bottom-right corner, as on real drawings):** a ruled table in the UI font.

| Field | Project 01 | Project 02 | Project 03 | Project 04 | Project 05 |
|---|---|---|---|---|---|
| Project | Chiplun AMRUT 2.0 Water Supply Scheme | Nashik Simhastha Cement Concrete Road Project | Poladpur Water Supply Scheme | NHAI Road & Vehicular Underpass Works | Mahad Water Supply Scheme |
| Location | Chiplun, Ratnagiri District | Nashik | Poladpur, Raigad District | To be confirmed | Mahad, Raigad District |
| Sector | Urban water supply infrastructure · AMRUT 2.0 | Simhastha Kumbh Mela cement concrete road works | Water supply infrastructure | National highway infrastructure · Road & VUP works | Water supply infrastructure |
| JSU allocated work value | ₹180 Cr | ₹128 Cr | ₹70 Cr | ₹70 Cr | ₹60 Cr |
| Arrangement | Joint venture / subcontracting (subject to verification) | Subcontract / back-to-back | Pending verification | Pending verification | Pending verification |
| Status | Ongoing | Ongoing | Ongoing | Ongoing | Ongoing |
| Sheet | 01 of 05 | 02 of 05 | 03 of 05 | 04 of 05 | 05 of 05 |

  - Put `data-verify="pending"` on every value row and every arrangement row, and on the NHAI location.
  - The **project name** also appears large above the sheet's drawing area in the display font, sentence case, ink.
  - A small **"Ongoing"** status stamp sits near the title block: a rotated (about −6°) rectangular rubber-stamp look in saffron, slightly uneven ink texture. It **stamps in** (scale 1.4 → 1, opacity 0 → 0.9, quick, with a tiny shake) once the drawing finishes.
- Don't use the AMRUT, NHAI or Simhastha logos. Text only.

**Desktop interaction: sheets stack on a table**
- The section pins. Each scroll step **slides the next sheet in from below** onto the stack, landing at a slight random rotation (−1.5° to 1.5°) and offset a few px, like paper dropped on a pile. The previous sheets stay visible underneath, slightly darkened. Its drawing draws in, then the stamp lands.
- A counter beside the stack shows "Sheet 02 / 05" in the UI font.
- **After the fifth sheet:** the stack slides left and a **summary** appears on the right:
  - "Five ongoing projects" (display, 40–56px)
  - **₹508 Cr** (display, very large, odometer roll), with the label "combined reported JSU allocated work value" under it
  - A footnote in serif italic: *"This is the aggregate reported value of the five listed work allocations. It is not the organisation's annual revenue, realised income or certified completed work."*
  - Mark it `data-verify="pending"`.
- **Mobile:** no pin. The sheets stack vertically, full width, each drawing in when it enters. The title block moves under the drawing. The summary goes at the end.
- **Reduced motion:** a static vertical list, drawings visible, stamps shown.

## 04-B. WHERE WE WORK: "महाराष्ट्र / Where we work" (`#presence`)

**Section heading:** Marathi **महाराष्ट्र**, then English **Where we work**. Intro (approved copy): "JSU has reported project experience across several districts of Maharashtra, including Nashik, Satara, Raigad, Thane, Jalgaon, Dhule, Nandurbar, and Ahilyanagar. The organisation aims to progressively expand its operational footprint across India." Put `data-verify="pending"` on the district list.

**Map data:**
- Use real **Maharashtra district boundaries from an open dataset**. Prefer DataMeet's India district boundaries (github.com/datameet/maps, open licence) or another openly licensed source. Download it, extract Maharashtra, simplify it (e.g. with mapshaper, about 2–4% detail), project it, and **convert it to inline SVG paths** inside `index.html`. Each district `<path>` gets `data-district="nashik"` etc. No runtime fetch.
- Note: **Ahilyanagar** is the renamed Ahmednagar district. Datasets may still say "Ahmednagar". Label it Ahilyanagar on the site.
- Credit the data source and licence in `docs/credits.md`. The footer credit will be added later.
- **If you cannot get reliable boundary data,** draw a clean simplified state outline with approximate district shapes, mark the whole map element `data-verify="pending"`, and log it in `docs/decisions.md`. Don't present an inaccurate map as exact.

**Design:**
- The map sits on stone. The state fill is `--stone-dark`, with district borders as fine stone-coloured lines (0.5px).
- **The eight reported districts** fill **saffron one after another on scroll**, from Nashik outward: Nashik, Dhule, Nandurbar, Jalgaon, Ahilyanagar, Thane, Raigad, Satara. Each fill grows from the district's centroid (an SVG radial mask, or simply scale/opacity on a duplicate path). A district's name label (UI font, 12px, ink) fades in beside it.
- **Nashik HQ:** a small `jsu-mark.svg` pin (about 28px) with a thin leader line and the label "Headquarters — Nashik".
- **Project markers:** small **milestone-stone icons** (a mini version of the Journey milestone: white body, saffron cap, about 14px) at Chiplun, Poladpur, Mahad and Nashik. Hover or tap shows a tooltip with the project name. Don't place a marker for the NHAI project, because its location is unconfirmed.
- **A data note** (log it in `docs/verify.md` too): the Chiplun project is in **Ratnagiri** district, which isn't in the client's list of eight districts. Show Ratnagiri with a **lighter saffron hatch** (not a full fill) and the label "Ratnagiri (project location)". Flag it `data-verify="pending"` for the client to confirm.
- **Beside the map (desktop: map in columns 1–7, text in 8–12):** the eight districts as a plain two-column list in the UI font. Hovering a name highlights its district on the map, and the reverse. Below it, one line in body serif: "Aiming to progressively expand our operational footprint across India."
- **Public infrastructure line** (approved copy), small body serif under the list: "JSU's infrastructure experience includes projects associated with public authorities and government infrastructure programmes, including NHAI, municipal corporations, PWD, Zilla Parishads, and other infrastructure development agencies. Such engagements may be undertaken through direct contracts, joint ventures, or subcontracting arrangements. The relevant government authority is not necessarily JSU's direct contractual client." Text only, no logos.
- **Mobile:** the map goes full width and the list sits under it. Districts fill as the map scrolls into view.
- **Reduced motion:** all districts filled and labels shown.

Update `docs/progress.md`. Prompt 04 is done.

---

## FINAL STEP: SELF-REVIEW AND MORNING HANDOVER

1. Open `index.html` directly from disk and scroll the whole page top to bottom. Check: preloader → hero → About → Journey → Information Board → Six Forts → Services → Projects → Where we work.
2. Check widths 375, 768, 1024, 1440 and 1920. Fix any overflow, overlap with the nav, pin jitter, or wrong ScrollTrigger start/end after the pins above it (call `ScrollTrigger.refresh()` after fonts and images load, and create pins in page order).
3. Check reduced motion and `?review` mode.
4. Check the console for errors. Check performance: lazy-load anything below the fold, and keep the inline SVG map lean.
5. Go through the anti-AI rules in `CLAUDE.md` against each new section. Redesign anything that looks templated.
6. Update `styleguide.html` with the new components: the ridge/flag, the material textures, the drawing sheet plus title block plus stamp, the map styles.
7. Write **`docs/morning-review.md`** for the user:
   - What was built (one short paragraph per section)
   - Every decision you made on your own (link to `docs/decisions.md`)
   - Anything you couldn't do, and why
   - What to look at first, with direct anchors (e.g. `index.html#forts`)
   - Open questions for the client (add to `docs/verify.md`)
8. Mark everything done in `docs/progress.md`.

Then **stop**. Do not commit. Do not start any further section (Chairman, Vision 2040, Social, Contact and Footer come in later prompts).
