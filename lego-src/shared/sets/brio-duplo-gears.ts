import type { ColorId, OwnedSetDef } from '../types'

/** Colors the DUPLO-size bricks come in. */
export const DUPLO_OPAQUE: ColorId[] = [
  'duplo_red', 'duplo_blue', 'duplo_yellow', 'duplo_green', 'duplo_orange', 'duplo_white', 'duplo_black',
  'red', 'blue', 'yellow', 'green', 'orange', 'white', 'black', 'light_blue', 'lime', 'pink',
]

/**
 * Center-to-center spacing, in DUPLO studs, for two meshing gears on this table.
 * Measure the real BRIO/DUPLO gear table and change this one number if the
 * physical gears sit closer or farther than 4 studs.
 */
export const DUPLO_GEAR_PITCH_STUDS = 4

/** Counted from the family's table photo. Only pieces that can be seen there are listed. */
export const BRIO_DUPLO_GEARS: OwnedSetDef = {
  id: 'brio-duplo-gears',
  name: 'BRIO table with DUPLO and gears',
  defaultQty: 1,
  parts: [
    { part: 'duplo_brick_2x4', count: 20, colors: 'any-opaque', perColorCap: 4 },
    { part: 'duplo_brick_2x2', count: 60, colors: 'any-opaque', perColorCap: 6 },
    { part: 'duplo_gear', count: 8, colors: ['duplo_blue', 'duplo_green', 'duplo_orange', 'duplo_red', 'blue', 'green', 'orange', 'red'], perColorCap: 2 },
    { part: 'duplo_window', count: 2, colors: ['duplo_yellow', 'yellow'] },
    { part: 'duplo_slope', count: 1, colors: ['duplo_orange', 'orange'] },
    { part: 'duplo_car', count: 1, colors: ['duplo_red', 'red'] },
    { part: 'duplo_baseplate', count: 1, colors: ['duplo_gray', 'light_gray'] },
  ],
}
