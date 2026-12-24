# Ajay Master Builder Manuals

Standalone instruction-booklet app for Ajay (age 7), built around the family's shared brick collection. The manuals are expert-level: Advanced Builder, Master Builder, and Architect Challenge. Every step is checked against a coordinate model so pieces clutch, axles take wheels, and inventory stays inside the family kits.

This is an unofficial fan project for compatible bricks. It is not affiliated with the LEGO Group.

## Run

```bash
npm install
npm run dev
```

```bash
npm run build
npm test
npm run typecheck
```

The production build uses relative asset paths (`base: './'`) and hash routes, so the `dist/` folder can be copied into a GitHub Pages subpath such as `/robot-workshop/ajay-lego/`.

## What is in the box

- 8 buildable manuals using only the shared collection
- Isometric step diagrams with previous bricks anchored and new bricks highlighted
- Parts-per-step callouts, sub-assembly badges, rotate, and layer inspect
- Trophy shelf in `localStorage`
- Voice: pre-generated MP3s, optional ElevenLabs runtime hook, Web Speech fallback

## Architecture

| Path | Role |
| --- | --- |
| `src/data/inventory.ts` | Shared family inventory and kit cards |
| `src/data/parts.ts` | Part geometry |
| `src/data/manuals/` | One file per booklet, authored with `ManualBuilder` |
| `src/engine/` | Occupancy, sub-assembly scene graph, validation |
| `src/render/BrickScene.tsx` | Isometric manual diagrams |
| `src/voice/narrator.ts` | Clip → ElevenLabs → Web Speech |
| `public/media-manifest.json` | Google Flow prompts and expected art paths |

## Add a manual

1. Create `src/data/manuals/myBuild.ts` and export a function that returns a `Manual`.
2. Place pieces with `ManualBuilder.p(part, color, x, y, z, rot)`.
3. Keep Tier 1 at 12–16 steps, Tier 2 at 18–24, Tier 3 at 25–45.
4. Use only parts in `src/data/inventory.ts`.
5. Register the manual in `src/data/manuals/index.ts`.
6. Run `npm test`. Validation fails on collisions, floating bricks, bad colors, or inventory overruns.

Sub-assemblies: `builder.use('A')`, build in local coordinates, then `builder.combine(..., { from: 'A', onto: 'main', dx, dy, dz })`.

## Google Flow art

`public/media-manifest.json` lists a cover and celebration prompt for every manual. Export images to the paths in that file, for example `public/art/turbo-race-car-cover.png`. Missing files fall back to the live brick render.

## ElevenLabs voice

Spoken cues are one short sentence per step.

Batch-generate clips after setting a key in the environment, never in source:

```bash
export ELEVENLABS_API_KEY=...
npm run generate:audio
```

Optional live synthesis in the browser uses `VITE_ELEVENLABS_API_KEY`. If neither clips nor a key exist, the big **Read step aloud** button uses the Web Speech API.
