# CLAUDE.md — Priya's Brick Book

This file is the handoff for later threads and for Claude. Read `README.md` for the family-facing overview. This note is the architecture map.

## What this app is

A React + TypeScript + Vite + Tailwind picture-manual for Priya, age 4. The UI must stay usable with **zero reading**: picture cards, giant buttons, spoken steps, big numerals.

Priya:

- age 4
- ahead in counting and numbers
- starting letter sounds
- cannot read yet
- typical 4-year-old attention, so steps stay short

Family note from Raj: anyone can use DUPLO if needed, and Priya can use the small blocks.

## Architecture

```
src/data/inventory.ts     shared collection
src/data/manuals.ts       manuals + spoken lines
src/data/mediaManifest.ts Google Flow / art contract
src/components/BrickSvg.tsx  isometric SVG drawings
src/lib/speech.ts         narration pipeline
src/lib/storage.ts        localStorage stars + mute
src/screens/*             home, manual, celebration, stickers
public/art/               drop-in Google Flow images
public/audio/steps/       drop-in ElevenLabs MP3s
scripts/generate-elevenlabs-audio.ts
```

Routing is hash-based:

- `#/` home
- `#/build/<manual-id>/<step>`
- `#/build/<manual-id>/done`
- `#/stickers`

## Shared brick inventory

`src/data/inventory.ts` is the source of truth.

Little-brick standard set (MANNIDOO 1,600 pieces, 18 shapes, 16 colors):

2x2 brick, 1x3 brick, 1x2 brick, 2x2 slope, 1x4 brick, 2x3 brick, 2x2 corner brick, 1x1 brick, 1x1 round plate, 2x2 corner plate, 2x2 plate, 1x2 slope, 1x3 plate, 1x2 plate, 1x4 plate, 2x4 translucent brick, 1x6 plate, 1x8 plate.

Specialized little-brick pieces with photo counts:

- 2× 2x6 axle plates
- 8× 2x4 axle plates
- 4× 2x2 axle plates
- 32 wheels
- 20× 2x4 translucent blue/clear bricks
- 40× 2x2 translucent blue/clear bricks
- 1 green 24×24 baseplate
- 1 grey 24×24 baseplate

DUPLO table pieces used by manuals: grey and green plates, 2x2/2x4 bricks, window wall, door wall, roof slopes, four colored gears, car with yellow wheels.

Mega Bloks pieces used by manuals: 2x2 blocks, 2x4 blocks, slopes, in red/orange/yellow/teal/blue/green.

If a later photo shows a new piece, add it to inventory before using it in a manual. Tests fail if a manual names an unknown part, the wrong kit, or a color the part does not have.

## How to add a manual

Manuals are data, not one-off screens.

1. Add a `Manual` object to `MANUALS` in `src/data/manuals.ts`.
2. Use 3–6 steps. Each step may introduce only 1–2 blocks.
3. `place` is cumulative. `newIds` must match the pieces introduced in that step.
4. `speak` should sound like a warm grown-up sitting beside Priya: counting first, letter sounds sometimes.
5. Add cover + scene prompts to both media manifests.
6. Run `npm test` and `npm run build`.

Current manuals:

- Mega: Rainbow Rocket, Tall Giraffe, Cozy Castle
- DUPLO: Sunny Window House, Spinning Gear Garden, Zooming Car
- Little: Ice Castle Tower, Little Rainbow Car, Flower Garden

## Google Flow art

Typed contract: `src/data/mediaManifest.ts`  
Drop-in contract: `public/media-manifest.json`

Expected files include:

- `/art/home-hero.png`
- `/art/manual-paper.png`
- `/art/celebration.png`
- `/art/covers/<manual-id>.png`
- `/art/scenes/<manual-id>.png`

`CoverArt` probes for the PNG and falls back to the finished-build SVG. Do not block the UI on missing art.

Print every prompt:

```bash
npx tsx scripts/print-flow-prompts.ts
```

## ElevenLabs voice

`src/lib/speech.ts` tries, in order:

1. `/audio/steps/<path>.mp3`
2. `VITE_SPEECH_ENDPOINT`
3. `VITE_ELEVENLABS_API_KEY` + `VITE_ELEVENLABS_VOICE_ID`
4. Web Speech API

Clip paths:

- `home.mp3`
- `stickers.mp3`
- `<manual-id>/step-<n>.mp3`
- `<manual-id>/celebrate.mp3`

Batch generate:

```bash
ELEVENLABS_API_KEY=... ELEVENLABS_VOICE_ID=... npm run generate-audio
```

Never hardcode keys. Client `VITE_` keys are only for a private family tablet; prefer pre-generated MP3s.

## Guardrails for later changes

- Keep buttons huge and tap-friendly.
- Do not add reading-dependent instructions.
- Do not invent inventory the photos do not support.
- Keep the SVG renderer as the standalone visual system.
- After UI changes, run `npm test`, `npm run build`, and check home + a manual step on a tablet-sized viewport.
- Production hosting uses `base: './'` so `dist/` works from a GitHub Pages subpath such as `/robot-workshop/priya-lego/`. Runtime art and audio URLs go through `src/lib/publicUrl.ts`.
