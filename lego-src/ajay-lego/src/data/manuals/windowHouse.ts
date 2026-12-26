import { ManualBuilder } from './builder'
import type { Manual } from '../../engine/types'

export function windowHouse(): Manual {
  const b = new ManualBuilder('win')
  b.step('House plate', 'Set the grey DUPLO house plate.', [
    b.p('duplo_baseplate', 'duplo_gray', 0, 0, 0),
  ])
  b.step('Front windows', 'Stand two openable yellow windows.', [
    b.p('duplo_window', 'duplo_yellow', 2, 1, 2),
    b.p('duplo_window', 'duplo_yellow', 6, 1, 2),
  ])
  b.step('Side windows', 'Stand two openable orange windows.', [
    b.p('duplo_window', 'duplo_orange', 2, 1, 6),
    b.p('duplo_window', 'duplo_orange', 6, 1, 6),
  ])
  b.step('Front door', 'Stand the yellow door in front.', [
    b.p('duplo_door', 'duplo_yellow', 4, 1, 10),
  ])
  b.step('Upper windows', 'Add two more openable windows upstairs.', [
    b.p('duplo_window', 'duplo_yellow', 2, 7, 2),
    b.p('duplo_window', 'duplo_orange', 6, 7, 2),
  ], { checkStuds: true })
  b.step('Roof slopes', 'Cap the upstairs windows with orange roof slopes.', [
    b.p('duplo_slope', 'duplo_orange', 2, 13, 2),
    b.p('duplo_slope', 'duplo_orange', 6, 13, 2),
  ])
  b.step(
    'Garden bricks',
    'Plant two garden bricks by the door.',
    [
      b.p('duplo_brick_2x2', 'duplo_yellow', 1, 1, 12),
      b.p('duplo_brick_2x2', 'duplo_blue', 11, 1, 12),
    ],
    { checkpoint: 'Six windows can open. Nice careful check!' },
  )

  return b.finish({
    id: 'three-story-window-house',
    number: 'AJ-11',
    title: 'Three-Story Window House',
    subtitle: 'Openable windows from the family house set',
    tier: 1,
    kit: 'duplo',
    tags: ['duplo', 'house', 'windows'],
    trophy: { id: 'three-story-window-house', name: 'Window Builder', blurb: 'Finished the Three-Story Window House.' },
    coverPrompt:
      'Plastic building bricks DUPLO house with openable yellow and orange windows, no logos, white background.',
    celebrationPrompt:
      'A plastic-brick window house with open shutters, clean playful studio photo, no text.',
  })
}
