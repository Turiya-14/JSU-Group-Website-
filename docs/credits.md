# Credits and licences

## Map data: Where we work (`#presence`)

- **Source:** Maharashtra district boundaries, `STATES/MAHARASHTRA/MAHARASHTRA_DISTRICTS.geojson` from **INDIAN-SHAPEFILES** by Akula Datta: https://github.com/datta07/INDIAN-SHAPEFILES
- **Licence:** MIT License, Copyright (c) 2022 (full text below).
- **Downloaded:** 29 Nov 2026.
- **What was changed:** projected (equirectangular, scaled by cos 18.8°) and simplified (Douglas–Peucker, tolerance 1.2 units on a 1000-unit-wide map, about 1.6% of the original points). Shared borders were simplified once and reused on both sides, so neighbouring districts never open a gap. District names follow current usage: Ahmadnagar → **Ahilyanagar**, Raigarh → **Raigad** (the two shown on the site), plus Bid → Beed, Buldana → Buldhana, Gondiya → Gondia, Osmanabad → Dharashiv, Aurangabad → Chhatrapati Sambhajinagar in the path ids.
- **Why not DataMeet:** the brief preferred DataMeet's district map (`datameet/maps`, CC BY 2.5 India), but it is the Census 2011 map, from before Palghar district was formed out of Thane (2014). Filling "Thane" on it would also fill present-day Palghar, which is not in the client's list. The source above has all 36 current districts.
- **How to rebuild:** `node tools/build-map.js <MAHARASHTRA_DISTRICTS.geojson> <out.json> 1.2` writes the projected paths, label points and place coordinates as JSON. The section markup in `index.html` was generated from that JSON (the `<path id="mh-…">` elements inside the map's `<defs>`).
- **Where the notice lives:** not visible to visitors (removed from the footer at Viraj's request, Prompt 09, 30 Nov 2026). The MIT notice travels with the data in `LICENSES/INDIAN-SHAPEFILES.txt`, in this file, and in an HTML comment next to every inline map SVG (`index.html`, `about.html`, `projects.html`).

### Licence text

```
MIT License

Copyright (c) 2022

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Website credit

- "Website: MakeMyCampaign" in the footer bar links to https://makemycampaign.co.in/ (new tab). Confirmed by Viraj, Prompt 09.

## Libraries (vendored in `js/vendor/`)

- GSAP 3.13.0 with ScrollTrigger and SplitText (GreenSock, standard "no charge" licence).
- Lenis 1.3.29 (darkroom.engineering, MIT).

## Fonts (self-hosted in `assets/fonts/`)

- Anek Latin, Anek Devanagari (Ek Type), Tiro Devanagari Marathi (Tiro Typeworks), Source Serif 4 (Adobe): SIL Open Font License 1.1.
- Type-test options only: Gambetta (Indian Type Foundry, ITF Free Font License), Hubot Sans (GitHub, OFL).
