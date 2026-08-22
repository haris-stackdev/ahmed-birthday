# Happy Birthday, Ahmed 🎂

A cinematic, interactive birthday website built with React 19, Vite, Tailwind CSS v4, and Framer Motion.

## Getting started

```bash
npm install
npm run dev
```

Then open the local URL Vite prints (usually `http://localhost:5173`).

To build for deployment:

```bash
npm run build
npm run preview   # to test the production build locally
```

The `dist/` folder that `npm run build` produces is what you'd upload to any static host (Vercel, Netlify, GitHub Pages, etc).

## Personalizing

Everything you'd want to change lives in one file:

**`src/data/birthdayData.js`**

- `name` — shown throughout the site
- `birthday` — Ahmed's next birthday (`YYYY-MM-DD`), drives the countdown
- `heroImage` — the photo behind the hero section
- `message` — the personal message, one array item per paragraph
- `giftMessage` — the line revealed when the gift box is opened
- `photos` — the memory gallery, each with a `src` and `caption`
- `timeline` — the "moments worth remembering" section
- `music` — path to a background audio file (see below)

## Adding music

Drop an MP3 at `public/music/birthday.mp3` (create the `public/music/` folder). The player will automatically pick it up. Until a real file is added, the music button shows "Add music/birthday.mp3" and stays disabled — it won't throw errors.

## Structure

```
src/
 ├── App.jsx                    — intro sequence + section assembly
 ├── index.css                  — Tailwind v4 theme + global styles
 ├── data/
 │   └── birthdayData.js        — all personalization lives here
 ├── assets/images/             — Ahmed's photos (already included)
 └── components/
     ├── ParticleField.jsx      — ambient starfield canvas background
     ├── CustomCursor.jsx       — desktop-only custom cursor
     ├── MusicPlayer.jsx        — background music toggle + visualizer
     ├── GiftBox.jsx            — click-to-open gift with confetti
     ├── PersonalMessage.jsx    — glassmorphism letter, scroll reveal
     ├── MemoryGallery.jsx      — masonry photo grid + lightbox
     ├── StorySection.jsx       — friendship timeline
     ├── Countdown.jsx          — live countdown to the next birthday
     ├── Cake.jsx                — interactive candles (click to light, click to blow out)
     └── Finale.jsx              — closing celebration + confetti button
```

## Notes

- Respects `prefers-reduced-motion`.
- The custom cursor and mouse-reactive effects are automatically disabled on touch devices.
- Confetti is powered by the lightweight [`canvas-confetti`](https://www.npmjs.com/package/canvas-confetti) library.
