import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function crystalCitadel(): Manual {
  const b = new ManualBuilder('keep')

  b.use('main')
  b.step('Citadel plate', 'Set the green 24×24 citadel plate.', [
    b.p('baseplate_24x24', 'green', 0, 0, 0),
  ])

  b.use('Tower')
  b.step('Tower footing', 'Lay the tower footing.', [
    b.p('plate_2x2', 'dark_gray', 0, 0, 0),
    b.p('plate_2x2', 'dark_gray', 2, 0, 0),
    b.p('plate_2x2', 'dark_gray', 0, 0, 2),
    b.p('plate_2x2', 'dark_gray', 2, 0, 2),
  ])
  b.step('Tower first course', 'Raise the first tower course.', [
    b.p('brick_2x2', 'light_gray', 0, 1, 0),
    b.p('brick_2x2', 'light_gray', 2, 1, 0),
    b.p('brick_2x2', 'light_gray', 0, 1, 2),
    b.p('brick_2x2', 'light_gray', 2, 1, 2),
  ])
  b.step('Tower crystal slit', 'Set the crystal slit and side bricks.', [
    b.p('brick_2x2_trans', 'trans_blue', 0, 4, 0),
    b.p('brick_2x2', 'light_gray', 2, 4, 0),
    b.p('brick_2x2', 'light_gray', 0, 4, 2),
    b.p('brick_2x2', 'light_gray', 2, 4, 2),
  ])
  b.step('Tower upper course', 'Raise the upper tower course.', [
    b.p('brick_2x2', 'light_gray', 0, 7, 0),
    b.p('brick_2x2', 'light_gray', 2, 7, 0),
    b.p('brick_2x2', 'light_gray', 0, 7, 2),
    b.p('brick_2x2', 'light_gray', 2, 7, 2),
  ])
  b.step('Tower crown', 'Crown the tower with slopes.', [
    b.p('slope_2x2', 'dark_gray', 0, 10, 0),
    b.p('slope_2x2', 'dark_gray', 2, 10, 0),
    b.p('slope_2x2', 'dark_gray', 0, 10, 2),
    b.p('slope_2x2', 'dark_gray', 2, 10, 2),
  ])

  b.use('Gate')
  b.step('Gate posts', 'Raise the gate posts.', [
    b.p('brick_2x2', 'tan', 0, 0, 0),
    b.p('brick_2x2', 'tan', 4, 0, 0),
  ])
  b.step('Gate crystal', 'Set the gate crystal.', [
    b.p('brick_2x2_trans', 'trans_clear', 2, 0, 0),
    b.p('brick_2x2', 'tan', 0, 3, 0),
    b.p('brick_2x2', 'tan', 4, 3, 0),
  ])
  b.step('Gate lintel', 'Span the gate lintel.', [
    b.p('plate_1x6', 'dark_gray', 0, 6, 0, 90),
  ])
  b.step('Gate crest', 'Crest the gate with slopes.', [
    b.p('slope_2x2', 'red', 0, 7, 0),
    b.p('slope_2x2', 'red', 2, 7, 0),
    b.p('slope_2x2', 'red', 4, 7, 0),
  ])

  b.use('main')
  b.step('North wall', 'Raise the north wall.', [
    b.p('brick_2x2', 'dark_gray', 6, 1, 2),
    b.p('brick_2x2', 'dark_gray', 8, 1, 2),
    b.p('brick_2x2', 'dark_gray', 10, 1, 2),
    b.p('brick_2x2', 'dark_gray', 12, 1, 2),
    b.p('brick_2x2', 'dark_gray', 14, 1, 2),
    b.p('brick_2x2', 'dark_gray', 16, 1, 2),
  ])
  b.step('South wall', 'Raise the south wall, leaving the gate gap.', [
    b.p('brick_2x2', 'dark_gray', 2, 1, 20),
    b.p('brick_2x2', 'dark_gray', 4, 1, 20),
    b.p('brick_2x2', 'dark_gray', 16, 1, 20),
    b.p('brick_2x2', 'dark_gray', 18, 1, 20),
  ])
  b.step('West wall', 'Raise the west wall.', [
    b.p('brick_2x2', 'dark_gray', 2, 1, 6),
    b.p('brick_2x2', 'dark_gray', 2, 1, 8),
    b.p('brick_2x2', 'dark_gray', 2, 1, 10),
    b.p('brick_2x2', 'dark_gray', 2, 1, 12),
    b.p('brick_2x2', 'dark_gray', 2, 1, 14),
    b.p('brick_2x2', 'dark_gray', 2, 1, 16),
  ])
  b.step('East wall', 'Raise the east wall.', [
    b.p('brick_2x2', 'dark_gray', 20, 1, 6),
    b.p('brick_2x2', 'dark_gray', 20, 1, 8),
    b.p('brick_2x2', 'dark_gray', 20, 1, 10),
    b.p('brick_2x2', 'dark_gray', 20, 1, 12),
    b.p('brick_2x2', 'dark_gray', 20, 1, 14),
    b.p('brick_2x2', 'dark_gray', 20, 1, 16),
  ])
  b.step('North wall two', 'Raise the second north course.', [
    b.p('brick_2x2', 'light_gray', 6, 4, 2),
    b.p('brick_2x2', 'light_gray', 10, 4, 2),
    b.p('brick_2x2', 'light_gray', 14, 4, 2),
    b.p('brick_2x2_trans', 'trans_clear', 8, 4, 2),
    b.p('brick_2x2_trans', 'trans_blue', 12, 4, 2),
  ])
  b.step('South wall two', 'Raise the second south course.', [
    b.p('brick_2x2', 'light_gray', 2, 4, 20),
    b.p('brick_2x2', 'light_gray', 4, 4, 20),
    b.p('brick_2x2', 'light_gray', 16, 4, 20),
    b.p('brick_2x2', 'light_gray', 18, 4, 20),
  ])
  b.step('West wall two', 'Raise the second west course.', [
    b.p('brick_2x2', 'light_gray', 2, 4, 6),
    b.p('brick_2x2', 'light_gray', 2, 4, 8),
    b.p('brick_2x2', 'light_gray', 2, 4, 10),
    b.p('brick_2x2', 'light_gray', 2, 4, 12),
    b.p('brick_2x2', 'light_gray', 2, 4, 14),
    b.p('brick_2x2', 'light_gray', 2, 4, 16),
  ])
  b.step('East wall two', 'Raise the second east course.', [
    b.p('brick_2x2', 'light_gray', 20, 4, 6),
    b.p('brick_2x2', 'light_gray', 20, 4, 8),
    b.p('brick_2x2', 'light_gray', 20, 4, 10),
    b.p('brick_2x2', 'light_gray', 20, 4, 12),
    b.p('brick_2x2', 'light_gray', 20, 4, 14),
    b.p('brick_2x2', 'light_gray', 20, 4, 16),
  ])
  b.step('North battlements', 'Deck the north wall.', [
    b.p('plate_1x8', 'dark_gray', 6, 7, 2, 90),
    b.p('plate_1x6', 'dark_gray', 14, 7, 2, 90),
  ])
  b.step('Side battlements', 'Deck the side walls.', [
    b.p('plate_1x8', 'dark_gray', 2, 7, 6),
    b.p('plate_1x8', 'dark_gray', 20, 7, 6),
    b.p('plate_1x4', 'dark_gray', 2, 7, 14),
    b.p('plate_1x4', 'dark_gray', 20, 7, 14),
  ])
  b.step('Keep core', 'Raise the inner keep.', [
    b.p('brick_2x2', 'dark_gray', 10, 1, 10),
    b.p('brick_2x2', 'dark_gray', 12, 1, 10),
    b.p('brick_2x2', 'dark_gray', 10, 1, 12),
    b.p('brick_2x2', 'dark_gray', 12, 1, 12),
  ])
  b.step('Keep chamber', 'Raise the keep chamber.', [
    b.p('brick_2x2', 'light_gray', 10, 4, 10),
    b.p('brick_2x2', 'light_gray', 12, 4, 10),
    b.p('brick_2x2', 'light_gray', 10, 4, 12),
    b.p('brick_2x2', 'light_gray', 12, 4, 12),
  ])
  b.step('Keep crystal hall', 'Set the keep crystal hall.', [
    b.p('brick_2x2_trans', 'trans_blue', 10, 7, 10),
    b.p('brick_2x2_trans', 'trans_clear', 12, 7, 10),
    b.p('brick_2x2_trans', 'trans_clear', 10, 7, 12),
    b.p('brick_2x2_trans', 'trans_blue', 12, 7, 12),
  ])
  b.step('Keep roof', 'Roof the keep.', [
    b.p('slope_2x2', 'red', 10, 10, 10),
    b.p('slope_2x2', 'red', 12, 10, 10),
    b.p('slope_2x2', 'red', 10, 10, 12),
    b.p('slope_2x2', 'red', 12, 10, 12),
  ])
  b.step('Courtyard path', 'Lay the courtyard path.', [
    b.p('plate_1x4', 'tan', 11, 1, 6),
    b.p('plate_1x4', 'tan', 11, 1, 16),
    b.p('plate_1x2', 'tan', 11, 1, 14),
  ])
  b.combine('Seat tower', 'Seat the tower on the north-west corner.', {
    from: 'Tower',
    onto: 'main',
    dx: 1,
    dy: 1,
    dz: 1,
  })
  b.combine('Seat gate', 'Seat the gate in the south gap.', {
    from: 'Gate',
    onto: 'main',
    dx: 9,
    dy: 1,
    dz: 20,
  })
  b.step(
    'Banner pins',
    'Pin the banners and square the walls.',
    [
      b.p('plate_1x1_round', 'red', 11, 13, 11),
      b.p('plate_1x1_round', 'yellow', 6, 8, 2),
      b.p('plate_1x1_round', 'yellow', 16, 8, 2),
    ],
    { checkpoint: 'Citadel is closed. Walk the wall line before the trophy.' },
  )

  return b.finish({
    id: 'crystal-citadel',
    number: '42240',
    title: 'Crystal Citadel',
    subtitle: 'Multi-story keep on the green 24×24 plate',
    tier: 3,
    kit: 'standard',
    tags: ['castle', 'baseplate', 'translucent', 'subassembly'],
    trophy: { id: 'crystal-citadel', name: 'Citadel Architect', blurb: 'Finished the Crystal Citadel.' },
    coverPrompt:
      'Brick-built grey citadel on a green baseplate with blue crystal windows and corner tower, catalog photo, white background, no logos.',
    celebrationPrompt:
      'A brick citadel on a green hill plate at dusk, crystal windows glowing, clean photo, no text.',
  })
}
