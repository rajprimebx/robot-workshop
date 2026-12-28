import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

/** The mirror line runs down the middle: a piece w wide at x matches one at 12 - w - x. */
export function mirrorButterfly(): Manual {
  const b = new ManualBuilder('fly')
  b.step('Body plates', 'Lay three black body plates in a line.', [2, 4, 6].map((z) => b.p('plate_2x2', 'black', 5, 0, z)))
  b.step('Left wing', 'Lay four orange plates on the left.', [[1, 2], [3, 2], [1, 4], [3, 4]].map(([x, z]) => b.p('plate_2x2', 'orange', x, 0, z)))
  b.step('Right wing', 'Now mirror them on the right.', [[9, 2], [7, 2], [9, 4], [7, 4]].map(([x, z]) => b.p('plate_2x2', 'orange', x, 0, z)))
  b.step('Lower wings', 'Add one lime plate on each side.', [b.p('plate_2x2', 'lime', 3, 0, 6), b.p('plate_2x2', 'lime', 7, 0, 6)])
  b.step('Wing ties', 'Join both wings with four long red plates.', [2, 3, 4, 5].map((z) => b.p('plate_1x8', 'red', 2, 1, z, 90)), { checkStuds: true })
  b.step('Lower ties', 'Join the lower wings with two yellow plates.', [6, 7].map((z) => b.p('plate_1x6', 'yellow', 3, 1, z, 90)))
  b.step('Wing edges', 'Add one orange edge on each side.', [b.p('plate_1x4', 'orange', 1, 1, 2), b.p('plate_1x4', 'orange', 10, 1, 2)])
  b.step('Body bricks', 'Lock the body with two black bricks.', [
    b.p('brick_2x3', 'black', 5, 2, 2), b.p('brick_2x3', 'black', 5, 2, 5),
  ])
  b.step('Left spots', 'Put three spots on the left wing.', [
    b.p('plate_2x2', 'blue', 2, 2, 3), b.p('plate_1x1', 'white', 4, 2, 2), b.p('plate_1x1', 'pink', 4, 2, 6),
  ])
  b.step('Right spots', 'Now mirror the spots.', [
    b.p('plate_2x2', 'blue', 8, 2, 3), b.p('plate_1x1', 'white', 7, 2, 2), b.p('plate_1x1', 'pink', 7, 2, 6),
  ], { checkStuds: true })
  b.step('Head', 'Add the head on the front of the body.', [b.p('plate_2x2', 'black', 5, 5, 2)])
  b.step('Feelers', 'Add two white feelers with yellow tips.', [
    b.p('brick_1x1', 'white', 5, 6, 2), b.p('brick_1x1', 'white', 6, 6, 2),
    b.p('plate_1x1', 'yellow', 5, 9, 2), b.p('plate_1x1', 'yellow', 6, 9, 2),
  ], { checkpoint: 'Fold it in your mind. Do both sides match?' })

  return b.finish({
    id: 'mirror-butterfly',
    number: 'AJ-09',
    title: 'Mirror Butterfly',
    subtitle: 'Build the left wing, then mirror the right',
    tier: 1,
    kit: 'standard',
    tags: ['mirror', 'symmetry', 'animal'],
    trophy: { id: 'mirror-butterfly', name: 'Mirror Builder', blurb: 'Finished the Mirror Butterfly.' },
    coverPrompt:
      'Plastic building bricks butterfly with mirrored orange and yellow wings, white background, no logos.',
    celebrationPrompt:
      'A plastic-brick butterfly with matching wings, clean studio photo, no text.',
  })
}
