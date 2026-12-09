# devin-advent-calendar

An online advent calendar web app with an inspiring quote behind each December day.

Each day from December 1–24 is a door. Click a door to swing it open and reveal that day's quote; click again to close it. Opened doors are remembered in your browser (`localStorage`), and today's door is highlighted during December.

## Tech stack

- [Vite](https://vite.dev/) for the dev server and production build
- TypeScript + plain DOM (no framework)
- Hand-written CSS (responsive grid, 3D door animation, falling snow; respects `prefers-reduced-motion`)

## Getting started

Requires [Node.js](https://nodejs.org/) 18 or newer (20+ recommended).

```bash
npm install       # install dependencies
npm run dev       # start the dev server at http://localhost:5173
```

## Build

```bash
npm run build     # type-check and build to dist/
npm run preview   # serve the production build at http://localhost:4173
```

The `dist/` folder is a static site and can be deployed to any static host (GitHub Pages, Netlify, Vercel, etc.).

## Project structure

```
index.html        Page shell
public/           Static assets (favicon)
src/main.ts       Calendar rendering and door interactions
src/quotes.ts     The 24 daily quotes — edit here to change them
src/style.css     Styles and animations
```
