import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function duploGearTrain(): Manual {
  const b = new ManualBuilder('gear')

  b.step('Machine plate', 'Set the grey DUPLO machine plate.', [
    b.p('duplo_baseplate', 'duplo_gray', 0, 0, 0),
  ])
  b.step('Left housing', 'Build the left housing wall.', [
    b.p('duplo_brick_2x4', 'duplo_blue', 1, 1, 2),
    b.p('duplo_brick_2x4', 'duplo_blue', 1, 1, 6),
  ])
  b.step('Right housing', 'Build the right housing wall.', [
    b.p('duplo_brick_2x4', 'duplo_red', 13, 1, 2),
    b.p('duplo_brick_2x4', 'duplo_red', 13, 1, 6),
  ])
  b.step('Rear wall', 'Close the rear wall.', [
    b.p('duplo_brick_2x4', 'duplo_yellow', 4, 1, 1, 90),
    b.p('duplo_brick_2x4', 'duplo_yellow', 8, 1, 1, 90),
  ])
  b.step('Window bay', 'Stand the window wall.', [
    b.p('duplo_window', 'duplo_white', 4, 1, 13),
    b.p('duplo_door', 'duplo_green', 8, 1, 13),
  ])
  b.step('Housing course two', 'Raise the side walls.', [
    b.p('duplo_brick_2x4', 'duplo_blue', 1, 4, 2),
    b.p('duplo_brick_2x4', 'duplo_blue', 1, 4, 6),
    b.p('duplo_brick_2x4', 'duplo_red', 13, 4, 2),
    b.p('duplo_brick_2x4', 'duplo_red', 13, 4, 6),
  ])
  b.step('Drive bed', 'Lay the drive bed plates.', [
    b.p('duplo_plate_2x4', 'duplo_gray', 4, 1, 5),
    b.p('duplo_plate_2x4', 'duplo_gray', 6, 1, 5),
    b.p('duplo_plate_2x4', 'duplo_gray', 8, 1, 5),
  ])
  b.step('Gear posts', 'Stand matching gear posts.', [
    b.p('duplo_brick_2x2', 'duplo_black', 4, 2, 5),
    b.p('duplo_brick_2x2', 'duplo_black', 8, 2, 5),
  ])
  b.step('First gear pair', 'Mesh two gears four studs apart.', [
    b.p('duplo_gear', 'duplo_orange', 4, 5, 5),
    b.p('duplo_gear', 'duplo_green', 8, 5, 5),
  ], { checkStuds: true })
  b.step('Second gear pair', 'Mesh the next pair at the same height.', [
    b.p('duplo_gear', 'duplo_blue', 4, 5, 11),
    b.p('duplo_gear', 'duplo_red', 8, 5, 11),
  ])
  b.step('Compound posts', 'Stand the compound posts.', [
    b.p('duplo_brick_2x2', 'duplo_white', 4, 2, 7),
    b.p('duplo_brick_2x2', 'duplo_white', 8, 2, 7),
  ])
  b.step('Roof beams', 'Span the housing roof beams.', [
    b.p('duplo_plate_2x4', 'duplo_black', 1, 7, 2),
    b.p('duplo_plate_2x4', 'duplo_black', 13, 7, 2),
  ])
  b.step('Roof deck', 'Deck the machine roof.', [
    b.p('duplo_brick_2x4', 'duplo_yellow', 1, 8, 2),
    b.p('duplo_brick_2x4', 'duplo_yellow', 13, 8, 2),
  ])
  b.step('Side braces', 'Brace the side walls.', [
    b.p('duplo_brick_1x2', 'duplo_white', 3, 1, 3),
    b.p('duplo_brick_1x2', 'duplo_white', 12, 1, 3),
  ])
  b.step('Car dock', 'Park the red car base beside the machine.', [
    b.p('duplo_car', 'duplo_red', 0, 1, 10),
  ])
  b.step(
    'Spin check',
    'Spin the orange drive gear and watch the train.',
    [
      b.p('duplo_brick_2x2', 'duplo_green', 10, 1, 3),
    ],
    { checkpoint: 'Gear train is meshed. One slow turn should walk the whole line.' },
  )

  return b.finish({
    id: 'duplo-gear-train',
    number: 'AJ-08',
    title: 'Compound Gear Machine',
    subtitle: 'Same-height gears at the table pitch, plus the real car base',
    tier: 3,
    kit: 'duplo',
    tags: ['duplo', 'gears', 'machine'],
    trophy: { id: 'duplo-gear-train', name: 'Gear Master', blurb: 'Finished the Compound Gear Machine.' },
    coverPrompt:
      'Plastic building bricks DUPLO gear machine with colorful spinning gears, window wall, red car base, grey baseplate, no logos.',
    celebrationPrompt:
      'A colorful plastic-brick gear machine with spinning gears, clean playful studio photo, no text.',
  })
}
