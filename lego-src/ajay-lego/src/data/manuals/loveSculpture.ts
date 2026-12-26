import { ManualBuilder } from './builder'
import type { ColorId, Manual, Placement } from '../../engine/types'

/** Letters lie flat on the grey plate, so every brick is held by studs. */
export function loveSculpture(): Manual {
  const b = new ManualBuilder('love')
  b.step('Gallery plate', 'Set the grey 24×24 plate.', [b.p('baseplate_24x24', 'light_gray', 0, 0, 0)])

  const bricks = (color: ColorId, spots: Array<[number, number]>): Placement[] =>
    spots.map(([x, z]) => b.p('brick_2x2', color, x, 1, z))
  const across = (part: 'plate_1x4' | 'plate_1x8', color: ColorId, x: number, z: number) => b.p(part, color, x, 4, z, 90)
  const down = (part: 'plate_1x2' | 'plate_1x4' | 'plate_1x6' | 'plate_1x8', color: ColorId, x: number, z: number) => b.p(part, color, x, 4, z)

  // L: corner at 2,2
  b.step('L back', 'Build the tall side of the L.', bricks('red', [[2, 2], [2, 4], [2, 6], [2, 8], [2, 10]]))
  b.step('L foot', 'Add the foot of the L.', bricks('red', [[4, 10], [6, 10], [8, 10]]))
  b.step('L cap', 'Lock the L with four long red plates.', [
    down('plate_1x8', 'red', 2, 2), down('plate_1x8', 'red', 3, 2),
    across('plate_1x8', 'red', 2, 10), across('plate_1x8', 'red', 2, 11),
  ], { checkStuds: true })

  // O: corner at 14,2
  b.step('O top and bottom', 'Build the top and bottom of the O.', [
    ...bricks('blue', [[14, 2], [16, 2], [18, 2], [20, 2]]),
    ...bricks('light_blue', [[14, 10], [16, 10], [18, 10], [20, 10]]),
  ])
  b.step('O sides', 'Build both sides. Leave the middle open.', [
    ...bricks('blue', [[14, 4], [14, 6], [14, 8]]),
    ...bricks('light_blue', [[20, 4], [20, 6], [20, 8]]),
  ])
  b.step('O cap', 'Lock the top and bottom with long blue plates.', [
    across('plate_1x8', 'blue', 14, 2), across('plate_1x8', 'blue', 14, 3),
    across('plate_1x8', 'blue', 14, 10), across('plate_1x8', 'blue', 14, 11),
  ])
  b.step('O side cap', 'Lock both sides with blue plates.', [
    down('plate_1x6', 'blue', 14, 4), down('plate_1x6', 'blue', 15, 4),
    down('plate_1x6', 'blue', 20, 4), down('plate_1x6', 'blue', 21, 4),
  ], { checkStuds: true })

  // V: corner at 2,13
  b.step('V top', 'Start the V with four bricks.', bricks('green', [[2, 13], [8, 13], [2, 15], [8, 15]]))
  b.step('V point', 'Step in to the point of the V.', bricks('green', [[3, 17], [7, 17], [4, 19], [6, 19], [5, 21]]))
  b.step('V left cap', 'Lock the left side with green plates.', [
    down('plate_1x4', 'green', 2, 13), down('plate_1x2', 'green', 3, 13),
    down('plate_1x4', 'green', 3, 15), down('plate_1x4', 'green', 4, 17), down('plate_1x4', 'green', 5, 19),
  ])
  b.step('V right cap', 'Now mirror it on the right side.', [
    down('plate_1x4', 'green', 9, 13), down('plate_1x2', 'green', 8, 13),
    down('plate_1x4', 'green', 8, 15), down('plate_1x4', 'green', 7, 17), down('plate_1x4', 'green', 6, 19),
  ], { checkStuds: true })

  // E: corner at 14,13
  b.step('E back', 'Build the tall side of the E.', bricks('orange', [[14, 13], [14, 15], [14, 17], [14, 19], [14, 21]]))
  b.step('E arms', 'Add three arms: long, short, long.', [
    ...bricks('yellow', [[16, 13], [18, 13], [20, 13], [16, 17], [18, 17]]),
    ...bricks('orange', [[16, 21], [18, 21], [20, 21]]),
  ])
  b.step('E cap', 'Lock the long arms with orange plates.', [
    across('plate_1x8', 'orange', 14, 13), across('plate_1x8', 'orange', 14, 14),
    across('plate_1x8', 'orange', 14, 21), across('plate_1x8', 'orange', 14, 22),
  ])
  b.step('E middle', 'Lock the back and the short arm.', [
    down('plate_1x6', 'orange', 14, 15), down('plate_1x6', 'orange', 15, 15),
    across('plate_1x4', 'orange', 16, 17), across('plate_1x4', 'orange', 16, 18),
  ], { checkpoint: 'Read it out loud. L, O, V, E!' })

  return b.finish({
    id: 'love-sculpture',
    number: 'AJ-06',
    title: 'LOVE Sculpture',
    subtitle: 'Four big letters on the grey plate',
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
