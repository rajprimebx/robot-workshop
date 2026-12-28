import type { ColorId, OwnedSetDef } from '../types'

/** Sixteen opaque colors in one MANNIDOO 1,600-piece box. */
export const MANNIDOO_OPAQUE: ColorId[] = [
  'white',
  'black',
  'dark_gray',
  'light_gray',
  'red',
  'orange',
  'yellow',
  'lime',
  'green',
  'blue',
  'dark_blue',
  'light_blue',
  'pink',
  'purple',
  'brown',
  'tan',
]

/**
 * One MANNIDOO 1,600 box. There are no solid 2×4 bricks in this set.
 * Translucent 2×4 ×20 and 2×2 ×40 come from the specialized packs.
 * Per-color caps keep a single box from being treated as an unlimited parts bin.
 */
export const MANNIDOO_1600: OwnedSetDef = {
  id: 'mannidoo-1600',
  name: 'MANNIDOO 1,600',
  defaultQty: 1,
  parts: [
    { part: 'brick_2x2', count: 80, colors: 'any-opaque', perColorCap: 10 },
    { part: 'brick_2x3', count: 40, colors: 'any-opaque', perColorCap: 6 },
    { part: 'brick_1x4', count: 48, colors: 'any-opaque', perColorCap: 8 },
    { part: 'brick_1x3', count: 40, colors: 'any-opaque', perColorCap: 6 },
    { part: 'brick_1x2', count: 96, colors: 'any-opaque', perColorCap: 12 },
    { part: 'brick_1x1', count: 64, colors: 'any-opaque', perColorCap: 12 },
    { part: 'brick_2x2_corner', count: 24, colors: 'any-opaque', perColorCap: 4 },
    { part: 'slope_2x2', count: 24, colors: 'any-opaque', perColorCap: 4 },
    { part: 'slope_1x2', count: 32, colors: 'any-opaque', perColorCap: 6 },
    { part: 'plate_2x2', count: 64, colors: 'any-opaque', perColorCap: 10 },
    { part: 'plate_2x2_corner', count: 20, colors: 'any-opaque', perColorCap: 4 },
    { part: 'plate_1x2', count: 64, colors: 'any-opaque', perColorCap: 10 },
    { part: 'plate_1x3', count: 32, colors: 'any-opaque', perColorCap: 6 },
    { part: 'plate_1x4', count: 40, colors: 'any-opaque', perColorCap: 8 },
    { part: 'plate_1x6', count: 24, colors: 'any-opaque', perColorCap: 4 },
    { part: 'plate_1x8', count: 20, colors: 'any-opaque', perColorCap: 4 },
    { part: 'plate_1x1', count: 40, colors: 'any-opaque', perColorCap: 8 },
    { part: 'brick_2x4_trans', count: 20, colors: 'translucent', perColorCap: 10 },
    { part: 'brick_2x2_trans', count: 40, colors: 'translucent', perColorCap: 20 },
    { part: 'axle_plate_2x6', count: 2, colors: ['black'] },
    { part: 'axle_plate_2x4', count: 8, colors: ['black'] },
    { part: 'axle_plate_2x2', count: 4, colors: ['black'] },
    { part: 'wheel', count: 32, colors: ['black'] },
    { part: 'baseplate_24x24', count: 2, colors: ['green', 'light_gray'], perColorCap: 1 },
  ],
}
