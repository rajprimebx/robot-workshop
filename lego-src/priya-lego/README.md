# Priya's Brick Book

A standalone, picture-first building-manual web app for Priya (age 4). She can pick a build from a big picture card, follow 3–6 simple steps, hear counting and letter-sound prompts, and collect a star sticker when she finishes.

The manuals use the family's shared collection:

- **Big Mega Bloks** — First Builders 150-piece bag
- **DUPLO & Gears** — BRIO-table DUPLO bricks, window/door walls, car, and spinning gears (anyone can use these)
- **Little Bricks** — MANNIDOO 1,600-piece standard set plus specialized axles, wheels, translucent ice bricks, and 24×24 baseplates (Priya can use these small blocks)

No reading is required. Every screen uses picture cards, giant Back / Next / Hear Again buttons, color-coded brick drawings, and spoken instructions.

## Run it

```bash
npm install
npm run dev
```

Then open the local URL Vite prints. The app is built for iPad, phone, and desktop touch.

The production build uses relative asset paths (`base: './'`), so the `dist/` folder can be hosted from a GitHub Pages subpath such as `/robot-workshop/priya-lego/`.

```bash
npm run build
npm run typecheck
npm test
npm run preview
```

## How the app is organized

| Path | What it is |
| --- | --- |
| `src/data/inventory.ts` | Shared brick inventory: kits, colors, shapes, and counted specialty pieces |
| `src/data/manuals.ts` | Every build manual as structured data |
| `src/data/mediaManifest.ts` | Typed art/audio map and Google Flow prompts |
| `public/media-manifest.json` | Same drop-in map for artists and other tools |
| `src/components/BrickSvg.tsx` | Isometric SVG brick renderer and “find these blocks” icons |
| `src/lib/speech.ts` | MP3 → optional speech endpoint → optional ElevenLabs → Web Speech fallback |
| `src/lib/storage.ts` | Star stickers and mute preference in `localStorage` |
| `scripts/generate-elevenlabs-audio.ts` | Batch-generate MP3 clips once an API key is available |

## Add a new manual

1. Confirm every piece exists in `src/data/inventory.ts`. If the family adds a new shape, add it there first.
2. Copy one manual in `src/data/manuals.ts`.
3. Keep 3–6 steps and only 1–2 new blocks per step.
4. For each step, fill in:
   - `speak` — warm spoken instruction with counting, and a letter sound when it fits
   - `find` — the exact pieces and big numeral counts
   - `place` — the full assembly after the step
   - `newIds` — the 1–2 pieces that should glow, with placement arrows
5. Add a cover prompt and scene prompt.
6. Mirror the new cover/scene entries in `src/data/mediaManifest.ts` and `public/media-manifest.json`.
7. Run `npm test` so inventory, step size, and media prompts stay honest.

Little-brick coordinates use studs for `x`/`y` and plate-layers for `z` (a regular brick is 3 layers tall). DUPLO and Mega Bloks use one layer per brick.

## Drop in Google Flow art

1. Open `public/media-manifest.json` or run `npx tsx scripts/print-flow-prompts.ts`.
2. Generate each image in Google Flow with the listed prompt.
3. Save the file at the listed path, for example `public/art/covers/rainbow-rocket.png`.
4. Refresh the app. If a file is missing, the SVG fallback stays on screen.

## Voice

Out of the box, the app speaks with the browser Web Speech API.

Priority order:

1. Pre-generated clip in `public/audio/steps/` (for example `public/audio/steps/ice-castle-tower/step-1.mp3`)
2. Optional `VITE_SPEECH_ENDPOINT`
3. Optional runtime ElevenLabs via `VITE_ELEVENLABS_API_KEY` and `VITE_ELEVENLABS_VOICE_ID`
4. Web Speech API

Never commit API keys. Copy `.env.example` to `.env` for local experiments.

To batch-generate clips:

```bash
ELEVENLABS_API_KEY=your_key ELEVENLABS_VOICE_ID=your_voice_id npm run generate-audio
```

The helper writes MP3s under `public/audio/steps/`. Those clips stay gitignored by default so a key-generated batch can be added later on purpose.

## Notes for grown-ups

- Priya is ahead in counting, starting letter sounds, and cannot read yet.
- DUPLO is available for anyone; the little-brick manuals are sized as starter builds for Priya.
- Stars are saved in this browser only.
- This is a family instruction book inspired by brick manuals. It is not an official LEGO, DUPLO, or Mega Bloks product.
