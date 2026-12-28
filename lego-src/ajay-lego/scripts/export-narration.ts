import { mkdirSync, writeFileSync } from 'node:fs'
import { MANUALS } from '../src/data/manuals/index.ts'

const lines = MANUALS.flatMap((manual) =>
  manual.steps.map((step) => ({
    manualId: manual.id,
    step: step.n,
    text: step.speak,
    file: `public/audio/steps/${manual.id}/${step.n}.mp3`,
  })),
)

mkdirSync('public/audio', { recursive: true })
writeFileSync('public/audio/narration.json', JSON.stringify(lines, null, 2))
console.log(`Wrote ${lines.length} narration lines to public/audio/narration.json`)
