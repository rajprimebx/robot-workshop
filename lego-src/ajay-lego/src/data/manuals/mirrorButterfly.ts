import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function mirrorButterfly(): Manual {
  const b = new ManualBuilder('fly')
  b.step('Body plate', 'Set the body plate.', [
    b.p('plate_1x6', 'black', 6, 0, 4),
  ])
  b.step('Body bricks', 'Build the body.', [
    b.p('brick_1x2', 'black', 6, 1, 5),
    b.p('brick_1x2', 'yellow', 6, 1, 7),
  ])
  b.step('Left wing root', 'Build the left wing root. You will mirror the right wing.', [
    b.p('plate_2x2', 'orange', 4, 0, 5),
    b.p('brick_2x2', 'orange', 4, 1, 5),
  ])
  b.step('Left wing tip', 'Finish the left wing tip.', [
    b.p('plate_2x2', 'yellow', 2, 0, 5),
    b.p('brick_1x2', 'red', 2, 1, 5),
    b.p('slope_1x2', 'red', 2, 4, 5),
  ], { checkStuds: true })
  b.step('Mirror right root', 'Mirror the left root onto the right side.', [
    b.p('plate_2x2', 'orange', 7, 0, 5),
    b.p('brick_2x2', 'orange', 7, 1, 5),
  ])
  b.step('Mirror right tip', 'Mirror the left tip onto the right side.', [
    b.p('plate_2x2', 'yellow', 9, 0, 5),
    b.p('brick_1x2', 'red', 9, 1, 5),
    b.p('slope_1x2', 'red', 9, 4, 5),
  ], { checkStuds: true })
  b.step('Antennae', 'Add two antenna plates.', [
    b.p('plate_1x2', 'black', 6, 4, 4),
    b.p('plate_1x1', 'white', 6, 5, 4),
    b.p('plate_1x1', 'white', 6, 5, 5),
  ])
  b.step('Wing spots', 'Add matching wing spots.', [
    b.p('plate_1x1', 'blue', 4, 4, 5),
    b.p('plate_1x1', 'blue', 7, 4, 5),
  ])
  b.step('Lower left wing', 'Add the lower left wing.', [
    b.p('plate_2x2', 'lime', 3, 0, 7),
    b.p('brick_1x2', 'green', 3, 1, 7),
  ])
  b.step('Lower right wing', 'Mirror the lower wing.', [
    b.p('plate_2x2', 'lime', 8, 0, 7),
    b.p('brick_1x2', 'green', 8, 1, 7),
  ])
  b.step('Head', 'Cap the head.', [
    b.p('brick_1x1', 'black', 6, 4, 7),
  ])
  b.step(
    'Mirror check',
    'Check that both wings match.',
    [b.p('plate_1x1', 'pink', 4, 4, 6), b.p('plate_1x1', 'pink', 8, 4, 6)],
    { checkpoint: 'Both wings match. Nice careful check!' },
  )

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
