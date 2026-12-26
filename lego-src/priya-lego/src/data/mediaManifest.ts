import { publicUrl } from '../lib/publicUrl'
import { MANUALS } from './manuals'
import type { MediaManifest } from './types'

export const MEDIA_MANIFEST: MediaManifest = {
  version: 1,
  artRoot: 'art',
  audioRoot: 'audio/steps',
  assets: [
    {
      id: 'hero-banner',
      kind: 'background',
      path: 'art/hero-banner.webp',
      prompt: 'Studio playroom banner with plastic building bricks and Daisy the Bunny, no text, no logos',
    },
    {
      id: 'daisy-bunny',
      kind: 'scene',
      path: 'art/daisy-bunny.webp',
      prompt: 'Studio portrait of Daisy the Bunny beside pastel plastic building bricks, no text, no logos',
    },
    {
      id: 'celebration-banner',
      kind: 'celebration',
      path: 'art/celebration-banner.webp',
      prompt: 'Celebration banner of Daisy the Bunny cheering beside plastic building bricks, no text, no logos',
    },
    {
      id: 'home-hero',
      kind: 'background',
      path: 'art/home-hero.png',
      prompt:
        'Warm picture-book playroom banner, soft daylight, a smiling brick character made of colorful blocks, cream paper texture, no text, no logos, kid-friendly',
    },
    {
      id: 'manual-paper',
      kind: 'background',
      path: 'art/manual-paper.png',
      prompt:
        'Clean children instruction-booklet page background, warm white paper, faint soft grid, generous margins, no text, no logos',
    },
    {
      id: 'celebration',
      kind: 'celebration',
      path: 'art/celebration.png',
      prompt:
        'Joyful celebration illustration with gold stars, confetti, and a smiling sun, cream background, no text, no logos',
    },
    {
      id: 'sticker-book',
      kind: 'scene',
      path: 'art/sticker-book.png',
      prompt:
        'Open sticker book page with empty gold star outlines and soft pastel paper, no text, no logos',
    },
    ...MANUALS.flatMap((manual) => [
      {
        id: `${manual.id}-cover`,
        kind: 'cover' as const,
        path: `art/covers/${manual.id}.png`,
        prompt: manual.coverPrompt,
        manualId: manual.id,
      },
      {
        id: `${manual.id}-scene`,
        kind: 'scene' as const,
        path: `art/scenes/${manual.id}.png`,
        prompt: manual.scenePrompt,
        manualId: manual.id,
      },
    ]),
  ],
}

export function artPathForCover(manualId: string): string {
  return publicUrl(`art/covers/${manualId}.png`)
}

export function artPathForScene(manualId: string): string {
  return publicUrl(`art/scenes/${manualId}.png`)
}
