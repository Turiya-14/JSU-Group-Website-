# Motion inventory

Every animation on the site: where it is, what starts it, how long it takes, its easing, and why it is there. Prompt 08-A. All of it respects `prefers-reduced-motion`: Lenis is off, pins and scrubs are off, and reveals become plain fades or are skipped (noted per row).

**The signature moments** (the stars): the preloader, the journey road, the Six Forts ridge, the project sheets and the 2040 pour. Everything else is kept quiet.

| # | Page / section | Element | Trigger | Duration | Easing | Purpose | Reduced motion |
|---|---|---|---|---|---|---|---|
| 1 | index: preloader ★ | Logo builds (octagon draws, bands fill, wordmark wipes), mark flies to the nav, stone splits like gates | First load of a visit only (not after page links, Back/Forward or a reload in the same tab) | ≤ 2.6 s (click or key skips) | power2/3, custom | Brand moment; hands over to the nav logo | Still logo for 0.5 s, then fades |
| 2 | All pages: page gates | Two stone panels close (mark at the seam), then open on the next page | Internal link click | 0.45 s close, 0.55 s open | power3.in / power3.out (CSS) | Continuity between pages; echoes the preloader's gates | 150 ms fade |
| 3 | index: hero | Headline lines rise once; then a scrubbed parallax as you scroll away | After the intro (or gates) | 1.1 s per line | expo.out | The first statement arrives with weight | Plain fade |
| 4 | All: section heads | Marathi word wipes left to right (mask); English heading rises by lines | Head enters (85–88% of viewport) | 1.3 s / 1.1 s | expo.out | The site's one recurring reveal, tied to the bilingual heading system | Plain fade |
| 5 | index/about: About statement | Words brighten from 25% opacity as you scroll | Scrubbed through the statement | scroll | linear | Makes the long statement a deliberate read | Static |
| 6 | about: site photo | Image drifts slowly inside its frame | Scrubbed | scroll | linear | Depth on a single image | Static |
| 7 | index/about: Journey road ★ | Pinned horizontal road; milestones drop and settle; after "Today" an unfinished road (dashed outline, cones, "Work in progress" sign) is laid out to the 2040 stone, which fills solid | Scrubbed pin | scroll | power2 (stones) | The company's timeline as a highway | Static list |
| 8 | index/about: Information board | Board drops onto its posts (≤ 6 px bounce); values paint on; numbers roll like an odometer | Board at 72% of viewport, once | ≈ 2.4 s | power2 / power3.out | A real site board being put up | Static |
| 9 | index: Six Forts ★ | Pinned ridge: bhagwa flag walks the route, the walked route turns saffron, hanging sign swings out and the next drops in; snap per fort | Scrubbed pin + snap | 0.5–1.6 s per sign change | power2, sine pendulum | The brand concept: six forts, one way of working | Static list, no swing |
| 10 | Fort signs elsewhere (page heroes) | Sign drops and swings to rest (CSS) | Sign enters view | 1.7 s | custom pendulum | A hung sign settling; links the pages to their forts | Fade only |
| 11 | index/services: Services rows | Material texture wipes in behind the row on hover/focus; accordion opens | Hover, focus, click | 0.6 s | --ease-out | Shows each division's material | Instant |
| 12 | index/projects: Project sheets ★ | Pinned table: sheets drop onto the pile (slight rotation); drawing draws in, then the "Ongoing" stamp lands; pile moves aside for the ₹508 Cr summary (odometer) | Scrubbed pin + snap | 0.85 s drop, 1.2 s draw, 0.3 s stamp | power3.out / power1.inOut | Drawing sheets landing on an engineer's table | Static list, drawings and stamps shown |
| 13 | projects.html: detail drawings | None: drawn by default | n/a | n/a | n/a | Read, not performed | n/a |
| 14 | index/about/projects: District map | Eight districts fill saffron from Nashik outward; labels, Ratnagiri hatch, markers follow | Scrubbed with the map | scroll | power2.out | Shows reach growing from the headquarters | All shown |
| 15 | leadership: Letter | Paper slides up and settles once; paragraphs do not animate | Letter at 85% of viewport, once | 1.1–1.3 s | power3.out / power2.out | A letter laid on the table; restraint | Static |
| 16 | index/leadership: Pull quote | Lines rise (same as section heads) | Quote enters | 1.1 s | expo.out | The message's closing sentence, given room | Plain fade |
| 17 | index/leadership: Vision 2040 pour ★ | Numerals fill with saffron from the bottom; wave edge drifts ±1.4 px; four commitments appear at 25/50/75/100%; mission at the end | Pinned 150 vh (desktop), scrubbed (phones) | scroll; 0.6 s per commitment | power3.out | Concrete rising in formwork, towards 2040 | Filled, all shown |
| 18 | about: Values ledger | Row's rule draws saffron on hover | Hover | 0.6 s | --ease-out | Quiet feedback; no entrance animation | Instant |
| 19 | about: Relief line drawings | Bed, cylinder and ambulance draw in once | Row at 82% of viewport, once | 1.4 s, 0.25 s stagger | power1.inOut | Hand-drawn, matching the project drawings | Static |
| 20 | index: Gallery film strip | Strip drifts sideways; speeds up with scroll velocity, eases back; pauses on hover/focus; pause button | While on screen | continuous | linear + easing to velocity | A film strip running through a viewer | No drift; scrolls by hand |
| 21 | gallery.html: frames, lightbox | Frame scales 3.5% on hover/focus; tab underline draws | Hover, focus, click | 0.45–0.5 s | --ease-out | Feedback only | Instant |
| 22 | All: Footer flag | Flag is hoisted up its pole while the page scrolls home | "Back to top" click | ≈ 1.6 s | power2.inOut | A small, literal "raise the flag" | Instant scroll, no hoist |
| 23 | All: Buttons, links, "Next page" link | Fill sweeps, arrows draw, saffron text fill | Hover, focus | 0.35–0.8 s | --ease-out | Feedback only | Instant |
| 24 | All: Map markers | Marker lifts 2 px; tooltip fades | Hover, focus, tap | 0.2–0.3 s | --ease-out | Feedback only | Instant |
| 25 | index: Nav | Header goes solid after the hero; hides on scroll down, returns on scroll up | Scroll | 0.35 s | --ease-out | Keeps the reading area clear | Instant |

## Audit notes (what was calmed or removed)

- **No generic fade-ups.** Body paragraphs, cards and images never fade up on scroll. The only recurring entrance is the section-head reveal (row 4), which belongs to the bilingual heading system.
- **Adjacent sections open differently.** In homepage order: journey (horizontal pin) → board (drop) → forts (ridge pin) → services (no entrance; hover only) → projects (sheet pin) → map (scrubbed fill) → leadership (sign swing) → message (lines) → vision (pour pin) → gallery (drift) → contact (no entrance). No two neighbours open with the same movement.
- **Removed or not added:** no entrance animation on the values ledger, the contact section, the services rows, the gallery grid or the detail drawings on projects.html. The letter's paragraphs were deliberately left still.
- **Rate limits:** the film strip and the 2040 wave run only while on screen (their ticker callbacks stop off screen). The film strip has a pause button (WCAG 2.2.2).
