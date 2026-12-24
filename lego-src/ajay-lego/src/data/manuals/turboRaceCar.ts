import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function turboRaceCar(): Manual {
  const b = new ManualBuilder('car')

  const rear = b.p('axle_plate_2x4', 'black', 1, 0, 1, 90)
  const front = b.p('axle_plate_2x4', 'black', 1, 0, 7, 90)
  b.step('Rear axle beam', 'Seat the rear axle plate.', [rear])
  b.step('Front axle beam', 'Seat the front axle plate, lined up with the rear.', [front])
  b.step('Rear wheels', 'Snap both rear wheels onto the axle pins.', b.wheelsFor(rear))
  b.step('Front wheels', 'Snap both front wheels onto the axle pins.', b.wheelsFor(front))
  b.step('Chassis spine', 'Bridge the axles with two long plates.', [
    b.p('plate_1x8', 'dark_gray', 1, 1, 1),
    b.p('plate_1x8', 'dark_gray', 4, 1, 1),
  ])
  b.step('Inner floor', 'Lock the center with two more plates.', [
    b.p('plate_1x6', 'black', 2, 1, 2),
    b.p('plate_1x6', 'black', 3, 1, 2),
  ])
  b.step('Rear haunches', 'Build the rear haunches with two bricks.', [
    b.p('brick_2x2', 'red', 1, 2, 1),
    b.p('brick_2x2', 'red', 3, 2, 1),
  ])
  b.step('Mid body', 'Carry the red body through the middle.', [
    b.p('brick_2x2', 'red', 1, 2, 3),
    b.p('brick_2x2', 'red', 3, 2, 3),
  ])
  b.step('Cabin belt and nose', 'Close the cabin belt and the front clip.', [
    b.p('brick_2x2', 'red', 1, 2, 5),
    b.p('brick_2x2', 'red', 3, 2, 5),
    b.p('brick_2x2', 'red', 1, 2, 7),
    b.p('brick_2x2', 'red', 3, 2, 7),
  ])
  b.step('Cockpit tub', 'Raise the cockpit with two dark bricks.', [
    b.p('brick_2x2', 'black', 1, 5, 3),
    b.p('brick_2x2', 'black', 3, 5, 3),
  ])
  b.step('Crystal windshield', 'Set the clear windshield in front of the tub.', [
    b.p('brick_2x2_trans', 'trans_clear', 1, 5, 5),
    b.p('brick_2x2_trans', 'trans_blue', 3, 5, 5),
  ])
  b.step('Hood slopes', 'Flip the yellow hood slopes so the nose points down.', [
    b.p('slope_2x2', 'yellow', 1, 5, 7, 180),
    b.p('slope_2x2', 'yellow', 3, 5, 7, 180),
  ])
  b.step('Rear wing', 'Span a black plate and two tiles for the wing.', [
    b.p('plate_1x4', 'black', 1, 5, 1, 90),
    b.p('plate_1x2', 'yellow', 1, 6, 1, 90),
    b.p('plate_1x2', 'yellow', 3, 6, 1, 90),
  ])
  b.step(
    'Lamps and stance',
    'Press on the round lamps and check the wheel stance.',
    [
      b.p('plate_1x1', 'white', 1, 8, 5),
      b.p('plate_1x1', 'white', 4, 8, 5),
      b.p('plate_1x1', 'red', 1, 5, 2),
      b.p('plate_1x1', 'red', 4, 5, 2),
    ],
    { checkpoint: 'Chassis locked. Roll it once, then park it on the shelf.' },
  )

  return b.finish({
    id: 'turbo-race-car',
    number: 'AJ-01',
    title: 'Turbo Race Car',
    subtitle: 'Twin-axle sprint car with crystal canopy',
    tier: 1,
    kit: 'standard',
    tags: ['vehicle', 'wheels', 'translucent'],
    trophy: { id: 'turbo-race-car', name: 'Apex Driver', blurb: 'Finished the twin-axle Turbo Race Car.' },
    coverPrompt:
      'Studio product photo of a compact brick-built red turbo race car with black wheels, yellow nose slopes, and a clear windshield, white seamless background, LEGO Icons catalog lighting, no logos.',
    celebrationPrompt:
      'A finished red brick race car on a winners podium with gold light streaks, cinematic but clean, no text.',
  })
}
