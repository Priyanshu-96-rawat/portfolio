# Implementation Plan — Folio Designer Portfolio Kit Redesign

## Overview
We are completely redesigning the portfolio website to adopt the **Folio: Designer Portfolio Kit** design layout. The website will shift from a dark, blueprint look to a highly clean, light theme using Poppins typography, deep navy texts (`#111029`), royal purple accents (`#4C40F7`), split layout sections, and dynamic Framer Motion animations.

## Tech Stack
- Framework: Next.js 16 (App Router)
- Styling: Vanilla CSS + Poppins typography
- Animations: Framer Motion
- Database: None (Static data model array lists)
- Deployment: Vercel / GitHub Pages

## Architecture Pattern
- Server Components by default.
- Client Components with `'use client'` for pages with stateful interactions and heavy Framer Motion animations (navbar scroll, project overlays, home page grid, skill progress).

## Key Pages / Routes
| Route | Type | Description |
|-------|------|-------------|
| / | Client | Split Layout Hero section & test testimonials list |
| /about | Client | Biography split view & education timelines |
| /skills | Client | Minimalist cards with purple progress fills |
| /projects | Client | 2-column masonry grid card layout |

## Environment Variables Required
None.

## Milestones
- [ ] Milestone 1: Reconfigure CSS Variables & Fonts (`globals.css`)
- [ ] Milestone 2: Update Layout container & Navbar shell
- [ ] Milestone 3: Rebuild Home page split visual and typewriter logic
- [ ] Milestone 4: Apply card layouts to About, Skills, and Projects
- [ ] Milestone 5: Local compilation checks & walkthrough verification
