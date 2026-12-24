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
