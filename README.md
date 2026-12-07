# Portfolio Website

A frontend-only, responsive portfolio built with Next.js (JavaScript), TailwindCSS, Motion, and React View Transitions.

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Scripts

```bash
npm run dev     # development server
npm run build   # production build
npm run start   # production server
npm run lint    # ESLint
```

## What to edit

- `src/data/site.js` — name, email, bio, stats, social links, experience
- `src/data/projects.js` — placeholder projects and case study content
- `src/data/skills.js` — skill groups and marquee items
- `src/app/globals.css` — colors, dark theme, motion, and view transition styling

Replace `Your Name` and `hello@example.com` in `src/data/site.js` before publishing.

## Included

- Responsive layouts for mobile, tablet, and desktop using TailwindCSS
- Animated intro curtain
- Native browser cursor
- Magnetic buttons and links
- Scroll progress, scroll reveals, and smooth scrolling
- Draggable auto-playing project carousel with a highlighted center card
- Category pills, hover previews, and shared-element morphs
- Experience section covering the one-year, two-company internship
- Directional route transitions
- Command palette (`⌘K` / `Ctrl+K`)
- Light/dark theme toggle
- Mailto contact form
- Six placeholder projects with generated detail pages

## Notes

The contact form intentionally opens the visitor's email client. There is no backend, CMS, database, or API key required. Backend features can be added later without changing the content structure.
