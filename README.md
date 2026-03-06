# Scatman Silly Machine

Ridiculously fun scat-generator app built with Next.js 14 for Vercel deployment.

## Features

- Randomized silly scat lines with controllable `Silliness Level`
- `Turbo Yodel Mode` for extra nonsense intensity
- `Auto-Scat` playback loop
- Built-in browser speech synthesis via `Sing It`
- Synthesized Scatman-style sound effects via Web Audio API (`Wobble Horn` + burst FX)
- Responsive, animated UI for desktop and mobile

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Production build

```bash
npm run build
npm run start
```

## Deploy to Vercel

1. Push this folder to GitHub.
2. Import the repository in Vercel.
3. Framework preset: `Next.js` (auto-detected).
4. Deploy.

No custom server config is required.
