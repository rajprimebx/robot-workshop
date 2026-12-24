import { OPAQUE_STANDARD, TRANSLUCENT } from './colors'
import type { ColorId, InventoryItem, PartId } from '../engine/types'

/**
 * Shared family brick inventory for the manuals.
 *
 * The MANNIDOO 1,600-piece listing shows 18 shapes and 16 colors but does not
 * print per-shape counts. Standard-kit counts below are conservative working
 * estimates so manuals never assume more pieces than a bulk set of this size
 * can reasonably supply. Specialized counts (wheels, axle plates, translucent
 * bricks, 24×24 baseplates) are the printed pack quantities.
 *
 * DUPLO / gear counts are conservative tallies of pieces visible on the BRIO
 * table. Mega Bloks First Builders stay in the family collection for Priya and
 * are not used in Ajay's expert manuals.
 */
export const INVENTORY: InventoryItem[] = [
  { part: 'brick_2x4', count: 140, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'brick_2x2', count: 160, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'brick_2x3', count: 70, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'brick_1x4', count: 90, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'brick_1x3', count: 80, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'brick_1x2', count: 180, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'brick_1x1', count: 90, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'brick_2x2_corner', count: 48, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'slope_2x2', count: 48, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'slope_1x2', count: 56, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'plate_2x2', count: 110, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'plate_2x2_corner', count: 40, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'plate_1x2', count: 130, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'plate_1x3', count: 70, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'plate_1x4', count: 90, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'plate_1x6', count: 48, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'plate_1x8', count: 40, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'plate_1x1_round', count: 60, colors: 'any-opaque', notes: 'MANNIDOO 1,600 set, estimated' },
  { part: 'brick_2x4_trans', count: 28, colors: 'translucent', notes: '20 specialized + a few from the 1,600 set' },
  { part: 'brick_2x2_trans', count: 40, colors: 'translucent', notes: 'Printed specialized pack quantity' },
  { part: 'axle_plate_2x6', count: 2, colors: ['black'], notes: 'Printed specialized pack quantity' },
  { part: 'axle_plate_2x4', count: 8, colors: ['black'], notes: 'Printed specialized pack quantity' },
  { part: 'axle_plate_2x2', count: 4, colors: ['black'], notes: 'Printed specialized pack quantity' },
  { part: 'wheel', count: 32, colors: ['black'], notes: 'Printed specialized pack quantity' },
  { part: 'baseplate_24x24', count: 2, colors: ['green', 'light_gray'], notes: '1 green + 1 grey sticky baseplate' },
  { part: 'duplo_brick_2x4', count: 24, colors: 'any-opaque', notes: 'Visible on the BRIO table, conservative' },
  { part: 'duplo_brick_2x3', count: 12, colors: 'any-opaque', notes: 'Visible on the BRIO table, conservative' },
  { part: 'duplo_brick_2x2', count: 28, colors: 'any-opaque', notes: 'Visible on the BRIO table, conservative' },
  { part: 'duplo_brick_1x2', count: 16, colors: 'any-opaque', notes: 'Visible on the BRIO table, conservative' },
  { part: 'duplo_plate_2x4', count: 10, colors: 'any-opaque', notes: 'Visible on the BRIO table, conservative' },
  { part: 'duplo_gear', count: 8, colors: 'any-opaque', notes: 'Blue, green, orange, red spinning gears' },
  { part: 'duplo_window', count: 3, colors: 'any-opaque', notes: 'House wall / window pieces' },
  { part: 'duplo_door', count: 2, colors: 'any-opaque', notes: 'House wall / door pieces' },
  { part: 'duplo_car', count: 1, colors: ['duplo_blue', 'blue', 'dark_blue'], notes: 'Car base with yellow wheels' },
  { part: 'duplo_wheel', count: 4, colors: ['duplo_yellow', 'yellow'], notes: 'Yellow wheels on the car base' },
  { part: 'duplo_baseplate', count: 2, colors: ['duplo_gray', 'light_gray', 'dark_gray'], notes: 'Large grey DUPLO baseplates' },
]

export const INVENTORY_BY_PART: Record<string, InventoryItem> = Object.fromEntries(
  INVENTORY.map((item) => [item.part, item]),
)

export function allowedColors(part: PartId): ColorId[] | 'any-opaque' | 'translucent' {
  return INVENTORY_BY_PART[part]?.colors ?? 'any-opaque'
}

export function colorAllowed(part: PartId, color: ColorId): boolean {
  const allowed = allowedColors(part)
  if (allowed === 'any-opaque') return OPAQUE_STANDARD.includes(color) || color.startsWith('duplo_')
  if (allowed === 'translucent') return TRANSLUCENT.includes(color)
  return allowed.includes(color)
}

export const COLLECTION_KITS = [
  {
    id: 'shapes',
    title: 'MANNIDOO 18 shapes',
    caption: 'Standard bricks, plates, slopes, and corner pieces.',
  },
  {
    id: 'specialized',
    title: 'Wheels, axles, crystal bricks, baseplates',
    caption: '46 wheel/axle pieces, translucent 2×4 and 2×2 bricks, green and grey 24×24 plates.',
  },
  {
    id: 'colors',
    title: '1,600-piece color mix',
    caption: 'Sixteen opaque colors plus the specialized translucent bricks.',
  },
  {
    id: 'duplo',
    title: 'DUPLO table and spinning gears',
    caption: 'Large grey baseplates, house walls, car base, and interlocking gears.',
  },
  {
    id: 'megabloks',
    title: 'Mega Bloks First Builders',
    caption: '150 large toddler blocks. Priya can use these; they stay out of the expert manuals.',
  },
  {
    id: 'love',
    title: 'LOVE sculpture challenge',
    caption: 'The manuals in this app match an advanced builder who already finished this kind of set.',
  },
] as const
