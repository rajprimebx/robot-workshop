import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function iceCrystalRocket(): Manual {
  const b = new ManualBuilder('ice')

  b.step('Launch pad', 'Lay the grey pad as a 6×6 plate field.', [
    b.p('plate_2x2', 'light_gray', 0, 0, 0),
    b.p('plate_2x2', 'light_gray', 2, 0, 0),
    b.p('plate_2x2', 'light_gray', 4, 0, 0),
    b.p('plate_2x2', 'light_gray', 0, 0, 2),
    b.p('plate_2x2', 'light_gray', 2, 0, 2),
    b.p('plate_2x2', 'light_gray', 4, 0, 2),
  ])
  b.step('Pad ring', 'Finish the pad with the last grey plates.', [
    b.p('plate_2x2', 'light_gray', 0, 0, 4),
    b.p('plate_2x2', 'light_gray', 2, 0, 4),
    b.p('plate_2x2', 'light_gray', 4, 0, 4),
  ])
  b.step('Engine skirt', 'Plant four dark engine bricks on the pad.', [
    b.p('brick_2x2', 'dark_gray', 1, 1, 1),
    b.p('brick_2x2', 'dark_gray', 3, 1, 1),
    b.p('brick_2x2', 'dark_gray', 1, 1, 3),
    b.p('brick_2x2', 'dark_gray', 3, 1, 3),
  ])
  b.step('Nozzle bells', 'Add round plates as nozzle bells.', [
    b.p('plate_1x1_round', 'orange', 1, 1, 0),
    b.p('plate_1x1_round', 'orange', 4, 1, 0),
    b.p('plate_1x1_round', 'yellow', 1, 1, 5),
    b.p('plate_1x1_round', 'yellow', 4, 1, 5),
  ])
  b.step('First crystal course', 'Stack the first ring of ice bricks.', [
    b.p('brick_2x2_trans', 'trans_blue', 1, 4, 1),
    b.p('brick_2x2_trans', 'trans_clear', 3, 4, 1),
    b.p('brick_2x2_trans', 'trans_clear', 1, 4, 3),
    b.p('brick_2x2_trans', 'trans_blue', 3, 4, 3),
  ])
  b.step('Fin roots', 'Stand four white fin bricks on the pad.', [
    b.p('brick_1x2', 'white', 0, 1, 2),
    b.p('brick_1x2', 'white', 5, 1, 2),
    b.p('brick_1x2', 'white', 2, 1, 0, 90),
    b.p('brick_1x2', 'white', 2, 1, 5, 90),
  ])
  b.step('Second crystal course', 'Keep the ice core climbing, alternating color.', [
    b.p('brick_2x2_trans', 'trans_clear', 1, 7, 1),
    b.p('brick_2x2_trans', 'trans_blue', 3, 7, 1),
    b.p('brick_2x2_trans', 'trans_blue', 1, 7, 3),
    b.p('brick_2x2_trans', 'trans_clear', 3, 7, 3),
  ])
  b.step('Fin blades', 'Stack the second fin course on the roots.', [
    b.p('brick_1x2', 'white', 0, 4, 2),
    b.p('brick_1x2', 'white', 5, 4, 2),
    b.p('brick_1x2', 'white', 2, 4, 0, 90),
    b.p('brick_1x2', 'white', 2, 4, 5, 90),
  ])
  b.step('Third crystal course', 'Add the third ice course.', [
    b.p('brick_2x2_trans', 'trans_blue', 1, 10, 1),
    b.p('brick_2x2_trans', 'trans_clear', 3, 10, 1),
    b.p('brick_2x2_trans', 'trans_clear', 1, 10, 3),
    b.p('brick_2x2_trans', 'trans_blue', 3, 10, 3),
  ])
  b.step('Fin tips', 'Cap each fin with a slope.', [
    b.p('slope_1x2', 'cyan', 0, 7, 2),
    b.p('slope_1x2', 'cyan', 5, 7, 2),
    b.p('slope_1x2', 'cyan', 2, 7, 0, 90),
    b.p('slope_1x2', 'cyan', 2, 7, 5, 90),
  ])
  b.step('Cabin collar', 'Set a white collar under the capsule.', [
    b.p('plate_2x2', 'white', 1, 13, 1),
    b.p('plate_2x2', 'white', 3, 13, 1),
    b.p('plate_2x2', 'white', 1, 13, 3),
    b.p('plate_2x2', 'white', 3, 13, 3),
  ])
  b.step('Crew capsule', 'Build the crew capsule in clear ice.', [
    b.p('brick_2x2_trans', 'trans_clear', 1, 14, 1),
    b.p('brick_2x2_trans', 'trans_blue', 3, 14, 1),
    b.p('brick_2x2_trans', 'trans_blue', 1, 14, 3),
    b.p('brick_2x2_trans', 'trans_clear', 3, 14, 3),
  ])
  b.step('Nose shoulder', 'Step the nose in with slopes.', [
    b.p('slope_2x2', 'white', 1, 17, 1),
    b.p('slope_2x2', 'white', 3, 17, 1),
    b.p('slope_2x2', 'white', 1, 17, 3),
    b.p('slope_2x2', 'white', 3, 17, 3),
  ])
  b.step('Beacon tip', 'Crown the rocket with the beacon stack.', [
    b.p('plate_2x2', 'cyan', 2, 20, 2),
    b.p('brick_1x1', 'white', 2, 21, 2),
    b.p('plate_1x1_round', 'orange', 2, 24, 2),
  ])
  b.step(
    'Launch clamps',
    'Pin the pad corners with dark clamps.',
    [
      b.p('brick_1x1', 'dark_gray', 0, 1, 0),
      b.p('brick_1x1', 'dark_gray', 5, 1, 0),
      b.p('brick_1x1', 'dark_gray', 0, 1, 5),
      b.p('brick_1x1', 'dark_gray', 5, 1, 5),
    ],
    { checkpoint: 'Ice core is stable. Give the fins a light twist check.' },
  )

  return b.finish({
    id: 'ice-crystal-rocket',
    number: '31088',
    title: 'Ice Crystal Rocket',
    subtitle: 'Translucent core, four fins, launch pad',
    tier: 1,
    kit: 'standard',
    tags: ['space', 'translucent', 'sculpture'],
    trophy: { id: 'ice-crystal-rocket', name: 'Crystal Pilot', blurb: 'Launched the Ice Crystal Rocket.' },
    coverPrompt:
      'Brick-built ice rocket with translucent blue and clear core, white fins, grey launch pad, studio lighting, white background, premium catalog photo, no logos.',
    celebrationPrompt:
      'A crystal brick rocket lifting off with pale blue light, clean cinematic scene, no text.',
  })
}
