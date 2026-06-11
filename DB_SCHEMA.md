# Database Schema — Folio Designer Portfolio Kit Redesign

## ORM / DB
**None** (Static JSON/JavaScript arrays mapped directly onto components).

## Entities & Structure
The data structures reside inside the page components to drive dynamic lists:

### 1. Projects Data Structure
Defined inside [projects/page.js](file:///c:/Users/Priyanshu/.gemini/antigravity/scratch/portfolio/src/app/projects/page.js):
- `id` (Number)
- `title` (String)
- `category` (String)
- `brief` (String)
- `description` (String)
- `tech` (Array of Strings)
- `metrics` (Array of Strings)
- `date` (String)
- `image` (String)
- `color` (String)

### 2. Education Data Structure
Defined inside [about/page.js](file:///c:/Users/Priyanshu/.gemini/antigravity/scratch/portfolio/src/app/about/page.js):
- `title` (String)
- `org` (String)
- `date` (String)
- `score` (String)
- `desc` (String)
- `color` (String)
