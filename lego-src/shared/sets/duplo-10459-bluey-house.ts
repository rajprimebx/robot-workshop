import type { OwnedSetDef } from '../types'

/**
 * LEGO DUPLO 10459 Bluey's Family House with Memory Game (83 pieces).
 * Only the plain bricks our manuals can use are listed, with real counts from
 * the Brick Owl and Brickset inventories. The 4x4 house frames, printed doors,
 * curved roof bricks, food and figures are left out on purpose: the app does
 * not draw them, so no manual may ask for them.
 */
export const DUPLO_10459_BLUEY_HOUSE: OwnedSetDef = {
  id: 'duplo-10459-bluey-house',
  name: "LEGO DUPLO 10459 Bluey's Family House",
  defaultQty: 1,
  parts: [
    { part: 'duplo_brick_2x4', count: 3, colors: ['light_blue'] },
    { part: 'duplo_brick_2x4', count: 2, colors: ['light_yellow'] },
    { part: 'duplo_brick_2x4', count: 4, colors: ['coral'] },
    { part: 'duplo_brick_2x2', count: 1, colors: ['light_yellow'] },
    { part: 'duplo_brick_2x2', count: 1, colors: ['white', 'duplo_white'] },
  ],
}
