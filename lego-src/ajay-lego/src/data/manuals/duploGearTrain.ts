import { ManualBuilder } from './builder'
import type { ColorId, Manual } from '../../engine/types'
import { DUPLO_GEAR_PITCH_STUDS } from '../../../../shared/sets'

export function duploGearTrain(): Manual {
  const b = new ManualBuilder('gear')
  const pitch = DUPLO_GEAR_PITCH_STUDS
  // Three gears in a row, then one more in front of the last.
  const spots: Array<[number, number]> = [[2, 6], [2 + pitch, 6], [2 + pitch * 2, 6], [2 + pitch * 2, 6 + pitch]]
  const posts: ColorId[] = ['duplo_white', 'duplo_white', 'duplo_black', 'duplo_black']
  const gears: ColorId[] = ['duplo_orange', 'duplo_green', 'duplo_blue', 'duplo_red']
  const post = (i: number) => b.p('duplo_brick_2x2', posts[i], spots[i][0], 1, spots[i][1])
  const gear = (i: number) => b.p('duplo_gear', gears[i], spots[i][0], 4, spots[i][1])

  b.step('Grey table', 'Clear a space on the grey table.', [b.p('duplo_baseplate', 'duplo_gray', 0, 0, 0)])
  b.step('Back wall', 'Build the back wall with three long bricks.', [
    b.p('duplo_brick_2x4', 'duplo_blue', 1, 1, 1, 90), b.p('duplo_brick_2x4', 'duplo_blue', 5, 1, 1, 90), b.p('duplo_brick_2x4', 'duplo_blue', 9, 1, 1, 90),
  ])
  b.step('Wall row two', 'Cover the cracks with the next row.', [
    b.p('duplo_brick_2x2', 'duplo_red', 1, 4, 1), b.p('duplo_brick_2x4', 'duplo_red', 3, 4, 1, 90),
    b.p('duplo_brick_2x4', 'duplo_red', 7, 4, 1, 90), b.p('duplo_brick_2x2', 'duplo_red', 11, 4, 1),
  ], { checkStuds: true })
  b.step('First two posts', `Stand two white posts, ${pitch} studs apart.`, [post(0), post(1)])
  b.step('First two gears', 'Press on orange, then green.', [gear(0), gear(1)])
  b.step('Test two gears', 'Turn orange. Then add a black post and blue.', [post(2), gear(2)])
  b.step('Last gear', 'Add one more post and the red gear.', [post(3), gear(3)], { checkStuds: true })
  b.step('Wall top', 'Cap the wall with three yellow bricks.', [
    b.p('duplo_brick_2x4', 'duplo_yellow', 1, 7, 1, 90), b.p('duplo_brick_2x4', 'duplo_yellow', 5, 7, 1, 90), b.p('duplo_brick_2x4', 'duplo_yellow', 9, 7, 1, 90),
  ])
  b.step('Gear guess', 'Guess first: which way will red turn?', [
    b.p('duplo_brick_2x2', 'duplo_green', 2, 1, 12),
  ], { checkpoint: 'Turn orange slowly. Neighbors turn opposite ways!' })

  return b.finish({
    id: 'duplo-gear-train',
    number: 'AJ-08',
    title: 'Big Gear Machine',
    subtitle: 'Four gears in a line. Turn one, turn them all',
    tier: 3,
    kit: 'duplo',
    tags: ['duplo', 'gears', 'machine'],
    trophy: { id: 'duplo-gear-train', name: 'Gear Master', blurb: 'Finished the Big Gear Machine.' },
    coverPrompt:
      'Plastic building bricks DUPLO gear machine with colorful spinning gears, window wall, grey baseplate, no logos.',
    celebrationPrompt:
      'A colorful plastic-brick gear machine with spinning gears, clean playful studio photo, no text.',
  })
}
