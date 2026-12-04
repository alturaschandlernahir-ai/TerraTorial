# AI Log

Date: 3 December 2026

## Request

Build TerraTorial as a plain HTML, CSS, and JavaScript site I can explain live: four pages, one stylesheet, two scripts, local images, YouTube links, and a progression tracker with safe search and `localStorage`.

## What changed

- Kept the four pages at the TerraTorial root and the scripts in `js/`.
- Rewrote the pages so the home page has personas, quick navigation, featured guides, and the three YouTube links.
- Pointed boss, gear, and base cards at `assets/images/eye-of-cthulhu.jpg`, `biome-pylon.jpg`, and `gear-items.jpg`, with alt text and `onerror="this.style.display='none'"`.
- Set `css/styles.css` to use `assets/images/terraria-bg.jpg` under a dark overlay.
- Drew simple original pixel images into `assets/images/` so the pages do not request missing files.
- Expanded `js/data.js` with progression steps plus short lists for bosses, exploration, equipment, crafting, NPCs, items, and base building.
- Updated `js/app.js` so the next-step box follows checks and filters, search rejects long text and `<` / `>`, and save/load stays inside `try/catch`.
- Added `README.md`, `user-stories.md`, and `acceptance-criteria.md`.

## What I still do by hand

- Replace the placeholder drawings with my own screenshots if I want real Terraria pictures. Keep the same file names.
- Walk through the acceptance checklist in the browser before the presentation.
