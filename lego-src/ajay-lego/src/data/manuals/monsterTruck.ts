import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function monsterTruck(): Manual {
  const b = new ManualBuilder('mt')

  const rear = b.p('axle_plate_2x6', 'black', 1, 0, 1, 90)
  const front = b.p('axle_plate_2x6', 'black', 1, 0, 8, 90)
  b.step('Rear monster axle', 'Lay the long rear axle plate.', [rear])
  b.step('Front monster axle', 'Lay the matching front axle plate.', [front])
  b.step('Rear rollers', 'Seat all four rear wheels on the long-axle pins.', b.wheelsFor(rear))
  b.step('Front rollers', 'Seat all four front wheels on the long-axle pins.', b.wheelsFor(front))
  b.step('Chassis fill', 'Fill the gap between the axles.', [
    b.p('plate_1x4', 'black', 2, 0, 3),
    b.p('plate_1x4', 'black', 3, 0, 3),
    b.p('plate_1x4', 'black', 4, 0, 3),
    b.p('plate_1x4', 'black', 5, 0, 3),
  ])
  b.step('Outer chassis', 'Plate the outer chassis rails.', [
    b.p('plate_1x4', 'dark_gray', 1, 0, 3),
    b.p('plate_1x4', 'dark_gray', 6, 0, 3),
  ])
  b.step('Deck plates', 'Deck the chassis with long plates.', [
    b.p('plate_1x8', 'black', 2, 1, 1),
    b.p('plate_1x8', 'black', 3, 1, 1),
    b.p('plate_1x8', 'black', 4, 1, 1),
    b.p('plate_1x8', 'black', 5, 1, 1),
  ])
  b.step('Lift course', 'Raise the body on a brick course.', [
    b.p('brick_2x2', 'dark_gray', 2, 2, 2),
    b.p('brick_2x2', 'dark_gray', 4, 2, 2),
    b.p('brick_2x2', 'dark_gray', 2, 2, 4),
    b.p('brick_2x2', 'dark_gray', 4, 2, 4),
  ])
  b.step('Front lift', 'Raise the front clip.', [
    b.p('brick_2x2', 'dark_gray', 2, 2, 6),
    b.p('brick_2x2', 'dark_gray', 4, 2, 6),
    b.p('brick_2x2', 'dark_gray', 2, 2, 8),
    b.p('brick_2x2', 'dark_gray', 4, 2, 8),
  ])
  b.step('Bed floor', 'Plate the lifted bed and tie the stacks.', [
    b.p('plate_2x2', 'black', 2, 5, 2),
    b.p('plate_2x2', 'black', 4, 5, 2),
    b.p('plate_2x2', 'black', 2, 5, 4),
    b.p('plate_2x2', 'black', 4, 5, 4),
    b.p('plate_1x4', 'dark_gray', 2, 6, 2, 90),
    b.p('plate_1x4', 'dark_gray', 2, 6, 3, 90),
  ])
  b.step('Cab floor', 'Plate the cab floor.', [
    b.p('plate_2x2', 'black', 2, 5, 6),
    b.p('plate_2x2', 'black', 4, 5, 6),
  ])
  b.step('Cab walls', 'Build the cab walls in orange.', [
    b.p('brick_2x2', 'orange', 2, 6, 4),
    b.p('brick_2x2', 'orange', 4, 6, 4),
    b.p('brick_2x2', 'orange', 2, 6, 6),
    b.p('brick_2x2', 'orange', 4, 6, 6),
  ])
  b.step('Rear bed walls', 'Raise the rear bed walls.', [
    b.p('brick_1x2', 'orange', 2, 7, 2),
    b.p('brick_1x2', 'orange', 5, 7, 2),
    b.p('brick_2x2', 'orange', 3, 7, 2),
  ])
  b.step('Crystal windshield', 'Drop in the blue crystal windshield.', [
    b.p('brick_2x2_trans', 'trans_blue', 2, 9, 6),
    b.p('brick_2x2_trans', 'trans_clear', 4, 9, 6),
  ])
  b.step('Cab roof', 'Cap the cab with dark plates.', [
    b.p('plate_2x2', 'black', 2, 12, 6),
    b.p('plate_2x2', 'black', 4, 12, 6),
    b.p('plate_2x2', 'black', 2, 9, 4),
    b.p('plate_2x2', 'black', 4, 9, 4),
  ])
  b.step('Roof lamps', 'Add the roof lamp bar.', [
    b.p('plate_1x4', 'yellow', 2, 13, 6, 90),
    b.p('plate_1x1', 'white', 2, 14, 6),
    b.p('plate_1x1', 'white', 5, 14, 6),
  ])
  b.step('Hood slopes', 'Slope the hood down to the nose.', [
    b.p('slope_2x2', 'orange', 2, 5, 8),
    b.p('slope_2x2', 'orange', 4, 5, 8),
  ])
  b.step('Fender flares', 'Flare the wheel arches.', [
    b.p('plate_1x2', 'orange', 1, 1, 1),
    b.p('plate_1x2', 'orange', 6, 1, 1),
    b.p('plate_1x2', 'orange', 1, 1, 8),
    b.p('plate_1x2', 'orange', 6, 1, 8),
  ])
  b.step('Bed cargo', 'Load the bed with a crate lid.', [
    b.p('plate_2x2', 'brown', 3, 10, 2),
  ])
  b.step(
    'Stance check',
    'Press the last lamps and check the high stance.',
    [
      b.p('plate_1x1', 'yellow', 2, 13, 7),
      b.p('plate_1x1', 'yellow', 5, 13, 7),
      b.p('plate_1x1', 'red', 2, 10, 2),
      b.p('plate_1x1', 'red', 5, 10, 2),
    ],
    { checkpoint: 'High stance locked. Roll it — the axles should stay square.' },
  )

  return b.finish({
    id: 'monster-truck',
    number: 'AJ-03',
    title: 'Monster Truck',
    subtitle: 'Long-axle crawler with lifted cab',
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
