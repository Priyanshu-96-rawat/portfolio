# Task List — Folio Designer Portfolio Kit Redesign

## Status Legend
- [ ] = todo  |  [x] = done  |  [~] = in progress  |  [!] = blocked

## Phase 1: Core Design Tokens & System (globals.css)
- [x] Import Poppins font from Google Fonts
- [x] Redefine CSS variables for light theme (clean background `#F9F9FB`, navy text `#111029`, royal purple `#4C40F7`)
- [x] Add rules for button, card shapes, and input styling

## Phase 2: Navigation & Global Shell
- [x] Update `src/app/layout.js` layout containers to light structures
- [x] Edit `src/components/navbar.js` to implement Folio-style logo, menu toggle, and fullscreen slide-over links

## Phase 3: Content Redesigns
- [x] Rebuild `src/components/hero.js` into 2-column layout (bold Poppins text left, animated SVG hardware grid right)
- [x] Restructure `src/components/about-section.js` into high-contrast biography grids and timelines
- [x] Redesign `src/components/skills-section.js` to display rounded cards with purple fills
- [x] Rebuild `src/components/projects-section.js` with a 2-column masonry showcase grid

## Phase 4: Quality & Verification
- [x] Run compiler check
- [x] Perform visual layout checks in browser subagent
