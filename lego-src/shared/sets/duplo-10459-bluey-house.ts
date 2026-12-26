import type { OwnedSetDef } from '../types'

/**
 * LEGO DUPLO 10459 Bluey's Family House with Memory Game.
 * Official set: 83 pieces, including 6 openable window frames, doors,
 * Heeler house wall/roof bricks, and Bluey, Bingo, and Chilli figures.
 * Counts below map those real elements onto the shared DUPLO part ids.
 */
export const DUPLO_10459_BLUEY_HOUSE: OwnedSetDef = {
  id: 'duplo-10459-bluey-house',
  name: "LEGO DUPLO 10459 Bluey's Family House",
  defaultQty: 1,
  parts: [
    { part: 'duplo_brick_1x2', count: 8, colors: ['duplo_blue', 'duplo_yellow', 'blue', 'yellow'], perColorCap: 4 },
    { part: 'duplo_brick_2x2', count: 10, colors: ['duplo_blue', 'duplo_yellow', 'duplo_orange', 'blue', 'yellow', 'orange', 'pink', 'white'], perColorCap: 4 },
    { part: 'duplo_brick_2x3', count: 8, colors: ['duplo_orange', 'duplo_yellow', 'orange', 'yellow'], perColorCap: 6 },
    { part: 'duplo_brick_2x4', count: 10, colors: ['duplo_blue', 'duplo_yellow', 'duplo_orange', 'blue', 'yellow', 'orange'], perColorCap: 4 },
    { part: 'duplo_plate_2x4', count: 3, colors: ['duplo_white', 'white'], perColorCap: 3 },
    { part: 'duplo_window', count: 6, colors: ['duplo_yellow', 'duplo_orange', 'yellow', 'orange', 'duplo_blue', 'blue'], perColorCap: 3 },
    { part: 'duplo_door', count: 2, colors: ['duplo_yellow', 'duplo_white', 'yellow', 'white', 'duplo_orange', 'orange'], perColorCap: 1 },
    { part: 'duplo_slope', count: 8, colors: ['duplo_orange', 'duplo_yellow', 'orange', 'yellow', 'white'], perColorCap: 6 },
    { part: 'duplo_baseplate_green', count: 1, colors: ['green', 'lime', 'duplo_green'] },
  ],
}
