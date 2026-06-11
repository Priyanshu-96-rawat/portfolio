# Architecture — Folio Designer Portfolio Kit Redesign

## System Architecture

```
Client (Browser)
  └─ Next.js 16 App Router (React 19)
       ├─ Server Components (Layout, Page templates)
       └─ Client Components ('use client' for motion pages)
            ├─ Framer Motion (Split layouts, card transitions, spring buttons)
            └─ Poppins typography styling (globals.css variables)
```

## Directory Structure

```
src/
├── app/
│   ├── about/            # About page (Bio split grid & education)
│   ├── skills/           # Technical Skills page (White cards + purple progress)
│   ├── projects/         # Projects page (2-column masonry grid)
│   ├── globals.css       # Core variables & layout styles
│   ├── layout.js         # Root Layout
│   └── template.js       # Page entry animations wrapper
├── components/
│   ├── hero.js           # Split Hero section & animated SVGs
│   ├── navbar.js         # Navigation header with slide-over menu
│   └── footer.js         # Footer contact form
```
