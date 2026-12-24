import { ManualBuilder } from './builder'
import type { ColorId, Manual } from '../../engine/types'

const LETTERS: Record<string, string[]> = {
  L: ['###', '###', '###', '###'],
  O: ['###', '###', '###', '###'],
  V: ['###', '###', '###', '###'],
  E: ['###', '###', '###', '###'],
}

export function loveSculpture(): Manual {
  const b = new ManualBuilder('love')
  b.step('Gallery plate', 'Set the grey 24×24 gallery plate.', [
    b.p('baseplate_24x24', 'light_gray', 0, 0, 0),
  ])

  const palette: ColorId[][] = [
    ['red', 'pink', 'orange', 'lime'],
    ['pink', 'red', 'lime', 'orange'],
    ['orange', 'lime', 'red', 'pink'],
    ['lime', 'orange', 'pink', 'red'],
  ]
  const spots = { L: 1, O: 5, V: 9, E: 13 }

  ;(['V', 'E'] as const).forEach((letter, letterIndex) => {
    const rows = [...LETTERS[letter]].reverse()
    rows.forEach((row, index) => {
      const pieces = []
      for (let x = 0; x < row.length; x += 1) {
        if (row[x] !== '#') continue
        pieces.push(b.p('brick_1x1', palette[letterIndex][index], spots[letter] + x, 1 + index * 3, 8))
      }
      b.step(`${letter} course ${index + 1}`, `Build the ${letter} course.`, pieces, { checkStuds: index === 2 })
    })
    b.step(`${letter} tie`, `Tie the ${letter} with a plate.`, [
      b.p('plate_1x3', letter === 'V' ? 'orange' : 'lime', spots[letter], 13, 8, 90),
    ])
  })

  ;(['L', 'O'] as const).forEach((letter, letterIndex) => {
    const rows = [...LETTERS[letter]].reverse()
    rows.forEach((row, index) => {
      const pieces = []
      for (let x = 0; x < row.length; x += 1) {
        if (row[x] !== '#') continue
        pieces.push(b.p('brick_1x1', palette[letterIndex + 2][index], spots[letter] + x + 1, 1 + index * 3, 12))
      }
      b.step(`${letter} course ${index + 1}`, `Build the ${letter} course over VE.`, pieces)
    })
    b.step(`${letter} tie`, `Tie the ${letter} with a plate.`, [
      b.p('plate_1x3', letter === 'L' ? 'red' : 'pink', spots[letter] + 1, 13, 12, 90),
    ])
  })

  b.step(
    'Gallery ticks',
    'Add gallery ticks along the front lip.',
    [
      b.p('plate_1x1', 'cyan', 2, 1, 7),
      b.p('plate_1x1', 'white', 8, 1, 7),
      b.p('plate_1x1', 'cyan', 14, 1, 7),
    ],
    { checkpoint: 'LOVE is standing. Step back and read the silhouette.' },
  )

  return b.finish({
    id: 'love-sculpture',
    number: 'AJ-06',
    title: 'LOVE Sculpture',
    subtitle: 'Running-bond LO over VE with a real V',
    tier: 3,
    kit: 'standard',
    tags: ['art', 'sculpture', 'baseplate'],
    trophy: { id: 'love-sculpture', name: 'Pop Art Architect', blurb: 'Finished the LOVE gallery sculpture.' },
    coverPrompt:
      'Plastic building bricks red and pink LOVE sculpture on a grey baseplate, gallery lighting, white background, no logos.',
    celebrationPrompt:
      'A red and pink plastic-brick LOVE sculpture on a gallery plinth with soft spotlight, no text.',
  })
}
