# Tiki Beach Hut — React + Vite

A responsive, multi-section React website concept for Tiki Beach Hut, Mandrem, North Goa.

## Run locally

Requirements: Node.js 18+ and npm.

```bash
npm install
npm run dev
```

Open the local URL printed by Vite.

## Production build

```bash
npm run build
npm run preview
```

The production-ready static site is generated in `dist/`.

## Deploy to Vercel

1. Push this project to a GitHub repository.
2. Import the repository into Vercel.
3. Framework preset: Vite.
4. Build command: `npm run build`.
5. Output directory: `dist`.

## Deploy to Namecheap shared hosting

1. Run `npm install` and `npm run build` locally.
2. Upload the **contents** of the generated `dist/` folder into `public_html` using cPanel File Manager.
3. Make sure `index.html` is directly inside `public_html`.

## Project structure

- `src/main.jsx` — React app and page sections
- `src/style.css` — responsive design system and layouts
- `src/assets/` — supplied property photos and event posters
- `index.html` — Vite HTML entry

## Client details to verify before launch

- Confirm current room rates and availability.
- Confirm exact map pin / address.
- Confirm cafe menu and opening hours.
- Confirm current event dates and line-ups.

WhatsApp booking/enquiry number is set to +91 86999 79918 in `src/main.jsx`.
