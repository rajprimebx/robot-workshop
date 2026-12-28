import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function monsterTruck(): Manual {
  const b = new ManualBuilder('mt')

  // The 2×6 plate runs the length of the truck, so its four wheels roll forward.
  const axle = b.p('axle_plate_2x6', 'black', 2, 0, 1)
  b.step('Long axle', 'Set the long black axle plate.', [axle])
  b.step('Four wheels', 'Push all four wheels onto the pins.', b.wheelsFor(axle))
  b.step('Lift bricks', 'Raise it with three grey bricks.', [
    b.p('brick_2x2', 'dark_gray', 2, 1, 1),
    b.p('brick_2x2', 'dark_gray', 2, 1, 3),
    b.p('brick_2x2', 'dark_gray', 2, 1, 5),
  ])
  b.step('Long rails', 'Tie the bricks with two long plates.', [
    b.p('plate_1x8', 'black', 2, 4, 0),
    b.p('plate_1x8', 'black', 3, 4, 0),
  ], { checkStuds: true })
  b.step('Back deck', 'Lay four plates across the back.', [0, 1, 2, 3].map((z) => b.p('plate_1x4', 'dark_gray', 1, 5, z, 90)))
  b.step('Front deck', 'Lay four more across the front.', [4, 5, 6, 7].map((z) => b.p('plate_1x4', 'dark_gray', 1, 5, z, 90)))
  b.step('Back body', 'Build the back body in orange.', [
    b.p('brick_2x2', 'orange', 1, 6, 0), b.p('brick_2x2', 'orange', 3, 6, 0),
    b.p('brick_2x2', 'orange', 1, 6, 2), b.p('brick_2x2', 'orange', 3, 6, 2),
  ])
  b.step('Front body', 'Build the front body in orange.', [
    b.p('brick_2x2', 'orange', 1, 6, 4), b.p('brick_2x2', 'orange', 3, 6, 4),
    b.p('brick_2x2', 'orange', 1, 6, 6), b.p('brick_2x2', 'orange', 3, 6, 6),
  ])
  b.step('Body belt', 'Tie the whole body with two black plates.', [
    b.p('plate_1x8', 'black', 1, 9, 0),
    b.p('plate_1x8', 'black', 4, 9, 0),
    b.p('plate_1x6', 'black', 2, 9, 0),
    b.p('plate_1x6', 'black', 3, 9, 0),
    b.p('plate_1x2', 'black', 2, 9, 6, 90),
    b.p('plate_1x2', 'black', 2, 9, 7, 90),
  ])
  b.step('Cab back', 'Add two orange cab bricks.', [
    b.p('brick_2x2', 'orange', 1, 10, 2), b.p('brick_2x2', 'light_gray', 3, 10, 2),
  ])
  b.step('Windshield', 'Add the see-through windshield.', [
    b.p('brick_2x2_trans', 'trans_blue', 1, 10, 4), b.p('brick_2x2_trans', 'trans_blue', 3, 10, 4),
  ])
  b.step('Hood slopes', 'Slopes point down to the front.', [
    b.p('slope_2x2', 'red', 1, 10, 6, 180), b.p('slope_2x2', 'red', 3, 10, 6, 180),
  ])
  b.step('Cab roof', 'Lock the cab with four roof plates.', [2, 3, 4, 5].map((z) => b.p('plate_1x4', 'black', 1, 13, z, 90)), { checkStuds: true })
  b.step('Roof lights', 'Add the light bar and two lights.', [
    b.p('plate_1x4', 'yellow', 1, 14, 5, 90), b.p('plate_1x1', 'white', 1, 15, 5), b.p('plate_1x1', 'white', 4, 15, 5),
  ])
  b.step('Truck bed', 'Load a brown crate and two red lights.', [
    b.p('brick_2x2', 'brown', 2, 10, 0), b.p('plate_1x1', 'red', 1, 10, 0), b.p('plate_1x1', 'red', 4, 10, 0),
  ], { checkpoint: 'Roll it forward. All four wheels should spin.' })

  return b.finish({
    id: 'monster-truck',
    number: 'AJ-03',
    title: 'Monster Truck',
    subtitle: 'One long axle plate, four wheels, high body',
    tier: 2,
    kit: 'standard',
    tags: ['vehicle', 'wheels', 'translucent'],
    trophy: { id: 'monster-truck', name: 'High Stance', blurb: 'Finished the long-axle Monster Truck.' },
    coverPrompt:
      'Brick-built orange monster truck with huge black wheels, lifted chassis, blue crystal windshield, studio catalog photo, white background, no logos.',
    celebrationPrompt:
      'An orange brick monster truck cresting a dirt ramp, clean action photo, no text.',
  })
}
