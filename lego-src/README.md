# LEGO manual apps

This folder holds the editable React + TypeScript source for two family brick-manual apps. GitHub Pages serves the production builds from the repository root.

| Live app | Static GitHub Pages build | Editable source |
| --- | --- | --- |
| Ajay's Master Builder manuals (age 7, advanced builds) | [`../ajay-lego/`](../ajay-lego/) | [`ajay-lego/`](ajay-lego/) |
| Priya's Brick Book (age 4, zero-reading builds) | [`../priya-lego/`](../priya-lego/) | [`priya-lego/`](priya-lego/) |

After this lands on `main`, the live URLs are:

- https://rajprimebx.github.io/robot-workshop/ajay-lego/
- https://rajprimebx.github.io/robot-workshop/priya-lego/

Each source project includes `README.md` (how the app works) and `CLAUDE.md` (handoff notes for later edits). Both Vite configs set `base: './'` so the built files load from a GitHub Pages subpath.

## Rules for builds and pictures

- **Pictures must match the real bricks.** Both apps draw every piece with `shared/draw.ts`, modeled on the family's own pieces. No decorated art of builds, no pieces that are not in `shared/sets/`.
- `shared/validate.ts` counts only studs into undersides (and wheels on pins) as connected. Touching side by side is not connected. Never loosen it to make a build pass.
- **Adding a set:** add one file in `shared/sets/` with real counts from the box and list it in `sets/index.ts`. My Sets, the budget checks and unlocking pick it up. A brand-new piece shape also needs an entry in `types.ts`, `parts.ts` and `draw.ts`.
- `DUPLO_GEAR_PITCH_STUDS` is the one number to change if the real gears need a different spacing.
- Puzzles live in `shared/brickMath.ts`: a hint after one miss, the worked answer after two, never stuck.
- Praise effort, strategy and persistence. Never "smart". Priya's screens show no words.

## Rebuild and publish a static copy

From either source folder:

```bash
npm ci
npm test
npm run build
```

Then copy the new `dist/` contents into the matching GitHub Pages folder at the repo root:

```bash
# Ajay
cd lego-src/ajay-lego
npm ci && npm test && npm run build
rm -rf ../../ajay-lego && mkdir -p ../../ajay-lego
cp -R dist/. ../../ajay-lego/

# Priya
cd lego-src/priya-lego
npm ci && npm test && npm run build
rm -rf ../../priya-lego && mkdir -p ../../priya-lego
cp -R dist/. ../../priya-lego/
```

Do not commit `node_modules/` or `dist/` inside `lego-src/`. Those stay local; the committed Pages copies live in `ajay-lego/` and `priya-lego/` at the repo root.

## How these sit with the other kids' apps

This repository is a GitHub Pages site of standalone kids' web apps. The existing apps (`index.html` Robot Workshop, `priya/`, `priya-math/`, `potion-lab/`, `bible-quest/`, `bible-stars/`, `calm/`) are already static files at the root. The LEGO manuals follow the same hosting pattern: each app is a folder of static files. Unlike those single-file apps, the LEGO manuals keep full Vite source in `lego-src/` so the manuals, inventory, and UI can be edited and rebuilt.
