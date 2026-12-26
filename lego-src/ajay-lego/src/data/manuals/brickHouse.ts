import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

/** Uses the light blue, light yellow and orange-red long bricks from the Bluey box. */
export function brickHouse(): Manual {
  const b = new ManualBuilder('house')
  const long = 'duplo_brick_2x4'
  b.step('Grey table', 'Clear a space on the grey table.', [b.p('duplo_baseplate', 'duplo_gray', 0, 0, 0)])
  b.step('Back wall', 'Lay two light blue bricks for the back.', [b.p(long, 'light_blue', 4, 1, 4, 90), b.p(long, 'light_blue', 8, 1, 4, 90)])
  b.step('Side walls', 'Add two light yellow sides.', [b.p(long, 'light_yellow', 4, 1, 6), b.p(long, 'light_yellow', 10, 1, 6)])
  b.step('Row two sides', 'Cover the corners with yellow bricks.', [b.p(long, 'duplo_yellow', 4, 4, 4), b.p(long, 'duplo_yellow', 10, 4, 4)], { checkStuds: true })
  b.step('Row two back', 'Fill the back with light blue.', [b.p(long, 'light_blue', 6, 4, 4, 90)])
  b.step('Door posts', 'Add two white bricks by the door.', [b.p('duplo_brick_2x2', 'duplo_white', 4, 4, 8), b.p('duplo_brick_2x2', 'duplo_white', 10, 4, 8)])
  b.step('Roof back', 'Lay two red bricks across the back.', [b.p(long, 'duplo_red', 4, 7, 4, 90), b.p(long, 'duplo_red', 8, 7, 4, 90)])
  b.step('Roof front', 'Lay four orange-red bricks. Leave no gaps.', [
    b.p(long, 'coral', 4, 7, 6, 90), b.p(long, 'coral', 8, 7, 6, 90), b.p(long, 'coral', 4, 7, 8, 90), b.p(long, 'coral', 8, 7, 8, 90),
  ])
  b.step('Roof ridge', 'Lock the roof with three orange bricks.', [
    b.p(long, 'duplo_orange', 6, 10, 4, 90), b.p(long, 'duplo_orange', 6, 10, 6, 90), b.p(long, 'duplo_orange', 6, 10, 8, 90),
  ], { checkStuds: true })
  b.step('Chimney', 'Add a red chimney on top.', [b.p('duplo_brick_2x2', 'duplo_red', 8, 13, 4)], {
    checkpoint: 'Look inside. Can a figure walk through the door?',
  })

  return b.finish({
    id: 'family-brick-house',
    number: 'AJ-11',
    title: 'Family Brick House',
    subtitle: 'A big house with an open door',
    tier: 1,
    kit: 'duplo',
    tags: ['duplo', 'house'],
    trophy: { id: 'family-brick-house', name: 'House Builder', blurb: 'Finished the Family Brick House.' },
    coverPrompt: 'Exact picture of the finished Family Brick House build, plain background, no extra pieces, no text, no logos.',
    celebrationPrompt: 'The finished Family Brick House exactly as built, plain background, no text.',
  })
}
