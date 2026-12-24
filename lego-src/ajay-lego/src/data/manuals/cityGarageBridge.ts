import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function cityGarageBridge(): Manual {
  const b = new ManualBuilder('city')

  b.step('City plate', 'Set the grey 24×24 city plate.', [b.p('baseplate_24x24', 'light_gray', 0, 0, 0)])
  b.step('Garage floor', 'Tile the garage floor.', [
    b.p('plate_2x2', 'dark_gray', 2, 1, 3),
    b.p('plate_2x2', 'dark_gray', 4, 1, 3),
    b.p('plate_2x2', 'dark_gray', 6, 1, 3),
    b.p('plate_2x2', 'dark_gray', 8, 1, 3),
  ])
  b.step('Garage floor front', 'Finish the garage floor.', [
    b.p('plate_2x2', 'dark_gray', 2, 1, 5),
    b.p('plate_2x2', 'dark_gray', 4, 1, 5),
    b.p('plate_2x2', 'dark_gray', 6, 1, 5),
    b.p('plate_2x2', 'dark_gray', 8, 1, 5),
  ])
  b.step('Garage floor door', 'Plate the door row.', [
    b.p('plate_2x2', 'dark_gray', 2, 1, 7),
    b.p('plate_2x2', 'dark_gray', 4, 1, 7),
    b.p('plate_2x2', 'dark_gray', 6, 1, 7),
    b.p('plate_2x2', 'dark_gray', 8, 1, 7),
  ])
  b.step('Back wall', 'Raise the back wall.', [
    b.p('brick_2x2', 'blue', 2, 2, 3),
    b.p('brick_2x2', 'blue', 4, 2, 3),
    b.p('brick_2x2', 'blue', 6, 2, 3),
    b.p('brick_2x2', 'blue', 8, 2, 3),
  ])
  b.step('Side walls', 'Raise both side walls.', [
    b.p('brick_1x2', 'blue', 2, 2, 5),
    b.p('brick_1x2', 'blue', 9, 2, 5),
    b.p('brick_1x2', 'blue', 2, 2, 7),
    b.p('brick_1x2', 'blue', 9, 2, 7),
  ])
  b.step('Door posts', 'Stand the door posts.', [
    b.p('plate_2x2', 'dark_gray', 2, 1, 9),
    b.p('plate_2x2', 'dark_gray', 8, 1, 9),
    b.p('brick_1x2', 'yellow', 2, 2, 9),
    b.p('brick_1x2', 'yellow', 9, 2, 9),
  ])
  b.step('Crystal windows', 'Set the crystal window bricks.', [
    b.p('brick_2x2_trans', 'trans_clear', 4, 5, 3),
    b.p('brick_2x2_trans', 'trans_blue', 6, 5, 3),
    b.p('brick_2x2', 'blue', 2, 5, 3),
    b.p('brick_2x2', 'blue', 8, 5, 3),
  ])
  b.step('Upper side walls', 'Carry the side walls up.', [
    b.p('brick_1x2', 'blue', 2, 5, 5),
    b.p('brick_1x2', 'blue', 9, 5, 5),
    b.p('brick_1x2', 'blue', 2, 5, 7),
    b.p('brick_1x2', 'blue', 9, 5, 7),
  ])
  b.step('Upper door posts', 'Raise the door posts.', [
    b.p('brick_1x2', 'yellow', 2, 5, 9),
    b.p('brick_1x2', 'yellow', 9, 5, 9),
  ])
  b.step('Roof beams', 'Span the roof with beams on the walls.', [
    b.p('plate_1x8', 'dark_gray', 2, 8, 3, 90),
    b.p('plate_1x8', 'dark_gray', 2, 8, 5, 90),
    b.p('plate_1x8', 'dark_gray', 2, 8, 7, 90),
    b.p('plate_1x8', 'dark_gray', 2, 8, 9, 90),
  ])
  b.step('Roof deck front', 'Finish the roof deck.', [
    b.p('plate_1x8', 'dark_gray', 2, 8, 4, 90),
    b.p('plate_1x8', 'dark_gray', 2, 8, 6, 90),
    b.p('plate_1x8', 'dark_gray', 2, 8, 8, 90),
  ])
  b.step('Roof lip', 'Plate the door lip.', [
    b.p('plate_1x2', 'yellow', 2, 9, 9),
    b.p('plate_1x2', 'yellow', 8, 9, 9),
  ])
  b.step('Roof slopes', 'Cap the roof with slopes.', [
    b.p('slope_2x2', 'red', 2, 9, 3),
    b.p('slope_2x2', 'red', 4, 9, 3),
    b.p('slope_2x2', 'red', 6, 9, 3),
    b.p('slope_2x2', 'red', 8, 9, 3),
  ])
  b.step('Bridge piers', 'Build the two bridge piers.', [
    b.p('brick_2x2', 'dark_gray', 13, 1, 6),
    b.p('brick_2x2', 'dark_gray', 13, 1, 10),
    b.p('brick_2x2', 'dark_gray', 19, 1, 6),
    b.p('brick_2x2', 'dark_gray', 19, 1, 10),
  ])
  b.step('Pier caps', 'Cap the piers.', [
    b.p('plate_2x2', 'light_gray', 13, 4, 6),
    b.p('plate_2x2', 'light_gray', 13, 4, 10),
    b.p('plate_2x2', 'light_gray', 19, 4, 6),
    b.p('plate_2x2', 'light_gray', 19, 4, 10),
  ])
  b.step('Bridge span', 'Span the bridge with long plates.', [
    b.p('plate_1x8', 'tan', 13, 5, 6, 90),
    b.p('plate_1x8', 'tan', 13, 5, 7, 90),
    b.p('plate_1x8', 'tan', 13, 5, 10, 90),
    b.p('plate_1x8', 'tan', 13, 5, 11, 90),
  ])
  b.step('Bridge rails', 'Add the bridge rails.', [
    b.p('brick_1x4', 'white', 14, 6, 6, 90),
    b.p('brick_1x4', 'white', 14, 6, 11, 90),
  ])
  b.step('Road plates', 'Lay the approach road.', [
    b.p('plate_1x6', 'black', 13, 1, 14, 90),
    b.p('plate_1x6', 'black', 13, 1, 15, 90),
    b.p('plate_1x4', 'yellow', 15, 1, 16, 90),
  ])
  b.step(
    'Site finish',
    'Pin the last curb plates and site markers.',
    [
      b.p('plate_1x4', 'green', 2, 1, 16, 90),
      b.p('plate_1x4', 'green', 8, 1, 16, 90),
      b.p('brick_1x1', 'black', 12, 1, 4),
      b.p('brick_1x1', 'black', 12, 4, 4),
      b.p('plate_1x1_round', 'yellow', 12, 7, 4),
    ],
    { checkpoint: 'Garage and bridge are in. Walk the span before the trophy.' },
  )

  return b.finish({
    id: 'city-garage-bridge',
    number: '42155',
    title: 'City Garage & Bridge',
    subtitle: 'Grey-plate street scene with crystal windows',
    tier: 2,
    kit: 'standard',
    tags: ['city', 'baseplate', 'translucent', 'bridge'],
    trophy: { id: 'city-garage-bridge', name: 'City Planner', blurb: 'Finished City Garage & Bridge.' },
    coverPrompt:
      'Brick-built city garage and tan bridge on a grey baseplate, blue walls, crystal windows, catalog photo, white background, no logos.',
    celebrationPrompt:
      'A brick city garage and bridge at golden hour, clean architectural photo, no text.',
  })
}
