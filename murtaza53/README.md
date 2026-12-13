# MURTAZA 53 — The Main Event

A cinematic, WWE-inspired 53rd birthday experience built with React, Vite, Tailwind CSS, GSAP, and Framer Motion.

## Project Structure

- `src/components/` — Intro countdown, Entrance Video theater, Superstar Reveal, Hall of Fame editorial gallery & swipeable Lightbox, Built Different, Family Champion, Championship Belt reveal, Birthday Letter, Final Arena, and Web Audio Sound Manager.
- `src/data/photos.js` — Curated manifest of 75 unique photographs deduplicated from `../dad__asset/` (preserving all original files untouched).
- `src/data/content.js` — Central editable copy including the birthday letter (`SITE_CONTENT.birthdayLetter`).
- `src/data/assets.js` — Configurable video and featured portrait paths.
- `public/videos/murtaza-entrance.mp4` — Unmodified 30-second entrance video.
- `public/videos/family-flex.mp4` — 11-second family flexing clip from `../dad__asset/VID-20261212-WA0085.mp4`.
- `legacy-prototype/` — Archived copy of the original static HTML/JS prototype.

## Run Locally

```bash
npm install
npm run dev
```

## Production Build & Deploy

```bash
npm run build
npm run preview
```

Deploy the `dist/` folder (or connect this directory directly) to Vercel, Netlify, or Cloudflare Pages (`Build Command: npm run build`, `Output Directory: dist`).
