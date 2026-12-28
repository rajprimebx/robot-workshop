import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function castleDragon(): Manual {
  const b = new ManualBuilder('coop')

  b.use('wall')
  b.step('Grey table', 'Clear a space on the grey table.', [
    b.p('duplo_baseplate', 'duplo_gray', 0, 0, 0),
  ])
  b.step('Wall course', 'Build the DUPLO wall.', [
    b.p('duplo_brick_2x4', 'duplo_blue', 2, 1, 4),
    b.p('duplo_brick_2x4', 'duplo_blue', 2, 1, 8),
    b.p('duplo_window', 'duplo_yellow', 6, 1, 4),
  ])
  b.step('Wall top', 'Raise the wall.', [
    b.p('duplo_brick_2x2', 'duplo_yellow', 2, 4, 4),
    b.p('duplo_brick_2x2', 'duplo_yellow', 2, 4, 8),
  ])

  b.use('dragon')
  b.step('Dragon body', 'Build the crystal dragon body.', [
    b.p('brick_2x2_trans', 'trans_blue', 0, 0, 0),
    b.p('brick_2x2_trans', 'trans_clear', 0, 0, 2),
  ])
  b.step('Dragon neck', 'Raise the neck.', [
    b.p('brick_1x2', 'white', 0, 3, 1),
    b.p('brick_2x2_trans', 'trans_blue', 0, 6, 0),
  ], { checkStuds: true })
  b.step('Dragon wings', 'Add crystal wings.', [
    b.p('plate_1x4', 'light_blue', 0, 3, 0, 90),
    b.p('plate_1x4', 'light_blue', 0, 3, 3, 90),
  ])
  b.step('Dragon head', 'Set the dragon head.', [
    b.p('brick_2x2', 'white', 0, 9, 0),
    b.p('slope_1x2', 'orange', 0, 12, 0, 180),
  ])

  b.use('main')
  b.combine('Seat wall', 'Seat the DUPLO wall.', { from: 'wall', onto: 'main', dx: 0, dy: 0, dz: 0 })
  b.combine('Seat dragon', 'Stand the dragon next to the wall.', {
    from: 'dragon',
    onto: 'main',
    dx: 19,
    dy: 0,
    dz: 6,
  })
  b.use('wall')
  b.step('Wall flower', 'Add a green brick by the wall.', [
    b.p('duplo_brick_2x2', 'duplo_green', 3, 1, 12),
  ])
  b.use('wall')
  b.step(
    'Guard check',
    'Check the dragon is watching the wall.',
    [b.p('duplo_brick_2x2', 'duplo_yellow', 6, 1, 12)],
    { checkpoint: 'Castle and dragon are ready. Do they stand on their own?' },
  )

  return b.finish({
    id: 'castle-dragon',
    number: 'AJ-10',
    title: 'Sibling Co-Op: Castle & Dragon',
    subtitle: 'Crystal dragon guarding a DUPLO wall',
    tier: 2,
    // The small-brick dragon stands beside the DUPLO wall. The two sizes do not lock together.
    standalone: 2,
    kit: 'standard',
    tags: ['coop', 'duplo', 'translucent'],
    trophy: { id: 'castle-dragon', name: 'Co-Op Guard', blurb: 'Finished Castle & Dragon with a sibling.' },
    coverPrompt:
      'Plastic building bricks crystal dragon guarding a DUPLO wall, no marbles, no logos, white background.',
    celebrationPrompt:
      'A plastic-brick dragon beside a DUPLO castle wall, clean playful photo, no text.',
  })
}
