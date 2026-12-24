import { ManualBuilder } from './builder'
import type { ColorId, Manual, Placement } from '../../engine/types'

/** Column-supported bitmaps: every filled cell has a filled cell below it, or sits on the table. */
const LETTERS: Record<string, string[]> = {
  L: ['#....', '#....', '#....', '#....', '#....', '#....', '#####'],
  O: ['#####', '#####', '#...#', '#...#', '#...#', '#####', '#####'],
  V: ['#...#', '#...#', '#...#', '#...#', '#...#', '#...#', '#####'],
  E: ['#####', '#....', '#....', '####.', '#....', '#....', '#####'],
}

function rowPieces(b: ManualBuilder, row: string, y: number, color: ColorId, accent?: ColorId): Placement[] {
  const placements: Placement[] = []
  const solid = accent ? row.replaceAll('.', '#') : row
  for (let x = 0; x < solid.length; x += 1) {
    if (solid[x] !== '#') continue
    const hole = Boolean(accent) && row[x] === '.'
    placements.push(b.p('brick_1x2', hole ? accent! : color, x, y, 0))
  }
  return placements
}

export function loveSculpture(): Manual {
  const b = new ManualBuilder('love')
  b.use('main')
  b.step('Gallery plate', 'Set the grey 24×24 gallery plate.', [
    b.p('baseplate_24x24', 'light_gray', 0, 0, 0),
  ])

  const offsets: Record<string, { dx: number; dz: number }> = {
    L: { dx: 1, dz: 10 },
    O: { dx: 7, dz: 10 },
    V: { dx: 13, dz: 10 },
    E: { dx: 19, dz: 10 },
  }

  for (const letter of ['L', 'O', 'V', 'E'] as const) {
    b.use(letter)
    const rows = [...LETTERS[letter]].reverse()
    rows.forEach((row, index) => {
      const y = index * 3
      const accent = letter === 'O' ? 'blue' : letter === 'E' ? 'tan' : undefined
      const pieces = rowPieces(b, row, y, 'red', accent)
      const label = index === 0 ? 'base' : index === rows.length - 1 ? 'cap' : 'course'
      if (pieces.length <= 8) {
        b.step(`${letter} ${label} ${index + 1}`, `Build the ${letter} ${label}.`, pieces)
      } else {
        b.step(`${letter} ${label} ${index + 1}a`, `Build the left ${letter} ${label}.`, pieces.slice(0, 8))
        b.step(`${letter} ${label} ${index + 1}b`, `Finish the ${letter} ${label}.`, pieces.slice(8))
      }
    })
  }

  b.use('main')
  b.combine('Seat L', 'Seat the L on the gallery plate.', {
    from: 'L',
    onto: 'main',
    dx: offsets.L.dx,
    dy: 1,
    dz: offsets.L.dz,
  })
  b.combine('Seat O', 'Seat the O beside the L.', {
    from: 'O',
    onto: 'main',
    dx: offsets.O.dx,
    dy: 1,
    dz: offsets.O.dz,
  })
  b.combine('Seat V', 'Seat the V beside the O.', {
    from: 'V',
    onto: 'main',
    dx: offsets.V.dx,
    dy: 1,
    dz: offsets.V.dz,
  })
  b.combine('Seat E', 'Seat the E to finish LOVE.', {
    from: 'E',
    onto: 'main',
    dx: offsets.E.dx,
    dy: 1,
    dz: offsets.E.dz,
  })
  b.step(
    'Gallery ticks',
    'Add gallery ticks along the front lip.',
    [
      b.p('plate_1x1_round', 'cyan', 2, 1, 9),
      b.p('plate_1x1_round', 'white', 8, 1, 9),
      b.p('plate_1x1_round', 'cyan', 14, 1, 9),
      b.p('plate_1x1_round', 'white', 20, 1, 9),
    ],
    { checkpoint: 'LOVE is standing. Step back and read the silhouette.' },
  )

  return b.finish({
    id: 'love-sculpture',
    number: '31200',
    title: 'LOVE Sculpture',
    subtitle: 'Pop-art brick letters on the grey gallery plate',
    tier: 3,
    kit: 'standard',
    tags: ['art', 'sculpture', 'subassembly', 'baseplate'],
    trophy: { id: 'love-sculpture', name: 'Pop Art Architect', blurb: 'Finished the LOVE gallery sculpture.' },
    coverPrompt:
      'Brick-built red LOVE sculpture on a grey baseplate, blue inner accents, gallery lighting, white background, premium art-set catalog photo, no logos.',
    celebrationPrompt:
      'A red brick LOVE sculpture on a gallery plinth with soft spotlight, clean museum photo, no text.',
  })
}
