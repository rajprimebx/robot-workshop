import type { OwnedSetDef } from '../types'

/**
 * Center-to-center spacing, in DUPLO studs, for two meshing gears on this table.
 * Measure the real BRIO/DUPLO gear table and change this one number if the
 * physical gears sit closer or farther than 4 studs.
 */
export const DUPLO_GEAR_PITCH_STUDS = 4

export const BRIO_DUPLO_GEARS: OwnedSetDef = {
  id: 'brio-duplo-gears',
  name: 'BRIO DUPLO gears table',
  defaultQty: 1,
  parts: [
    { part: 'duplo_brick_2x4', count: 16, colors: 'any-opaque', perColorCap: 6 },
    { part: 'duplo_brick_2x3', count: 8, colors: 'any-opaque', perColorCap: 4 },
    { part: 'duplo_brick_2x2', count: 20, colors: 'any-opaque', perColorCap: 6 },
    { part: 'duplo_brick_1x2', count: 12, colors: 'any-opaque', perColorCap: 4 },
    { part: 'duplo_plate_2x4', count: 8, colors: 'any-opaque', perColorCap: 4 },
    { part: 'duplo_gear', count: 8, colors: ['duplo_blue', 'duplo_green', 'duplo_orange', 'duplo_red', 'blue', 'green', 'orange', 'red'] },
    { part: 'duplo_window', count: 3, colors: ['duplo_white', 'duplo_yellow', 'white', 'yellow'] },
    { part: 'duplo_door', count: 2, colors: ['duplo_green', 'duplo_yellow', 'green', 'yellow'] },
    { part: 'duplo_slope', count: 4, colors: ['duplo_orange', 'duplo_red', 'orange', 'red'] },
    { part: 'duplo_car', count: 1, colors: ['duplo_red', 'red'] },
    { part: 'duplo_wheel', count: 4, colors: ['duplo_yellow', 'yellow'] },
    { part: 'duplo_baseplate', count: 2, colors: ['duplo_gray', 'light_gray'] },
    { part: 'duplo_baseplate_green', count: 1, colors: ['green', 'duplo_green'] },
  ],
}
