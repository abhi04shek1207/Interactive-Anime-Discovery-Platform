# The Big 3 — Interactive Anime Discovery Platform

A fan-made guide to One Piece, Naruto and Bleach by Abhishek Bhardwaj.

Browse the three series, filter character profiles by name or series, compare story themes and fighting styles, or take a three-question quiz. Spoiler protection starts on and remembers your choice in this browser.

## Local setup

Use Node.js 22.12+ and npm.

```sh
npm ci
npm run dev
```

Run `npm run build` to create the static site in `dist/` and `npm run preview` to inspect it locally. On Vercel use the Vite preset. No API keys or backend are required.

## Implementation

- React and Vite, Tailwind CSS, Framer Motion and Lucide icons.
- Edit the catalog and quiz options in `src/data.js`. Each answer votes for one series. Ties favor the first answer among tied series.
- Original SVG landscapes are rendered locally. No external image services or analytics.
- This is a new implementation of the discovery project. It is an unofficial educational fan project. Series and character names belong to their respective owners.
