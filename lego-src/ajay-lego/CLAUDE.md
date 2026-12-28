# CLAUDE.md

Handoff notes for later threads. Read `README.md` first.

## Product intent

Ajay is an advanced builder, age 7. Do not add 5-step starter booklets. Keep the tone visual and Icons-like: numbered badges, parts boxes, short spoken cues, no walls of text.

Family constraints:

- Primary kit: MANNIDOO 1,600 standard bricks, 46 wheel/axle pieces, translucent 2×4 and 2×2 bricks, green and grey 24×24 baseplates.
- DUPLO kit tag: table bricks, house walls, car-base pieces, spinning gears.
- Mega Bloks stay in the collection notes for Priya and out of Ajay's expert manuals.
- Small-brick manuals may be shared; DUPLO manuals are tagged separately.

## Source of truth

- Inventory: `src/data/inventory.ts`
- Manuals: `src/data/manuals/*.ts`
- Physics: `src/engine/validate.ts` and `src/engine/geometry.ts`
- Scene graph for sub-assemblies: `src/engine/scene.ts`

`npm test` must stay green. If a new step floats or collides, fix the coordinates. Do not weaken the validator to hide a bad placement.

## Adding content

Use `ManualBuilder` in `src/data/manuals/builder.ts`.

- `p()` creates a placement with a stable id.
- `wheelsFor(axle)` seats wheels on axle sockets.
- `use('Tower')` starts a sub-assembly in local coordinates.
- `combine()` attaches that assembly onto `main`.

Spoken lines stay to one short sentence.

## Media

- Flow prompts live in `public/media-manifest.json`.
- Drop finished art into `public/art/`.
- Drop MP3s into `public/audio/steps/<manual-id>/<n>.mp3`.
- Batch audio: `scripts/generate-elevenlabs-audio.ts`. Requires `ELEVENLABS_API_KEY`. Never hardcode keys.

## UI map

Hash routes, so a static subpath host can serve `index.html` directly:

- `#/` catalog
- `#/manual/:id` booklet
- `#/trophies` localStorage shelf
- `#/collection` drawn kit cards and inventory

Vite `base` is `./`. Public files go through `publicUrl()` so narration clips stay inside the deployed folder.
