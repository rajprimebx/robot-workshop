import { OPAQUE_STANDARD, TRANSLUCENT } from './colors'
import {
  colorAllowedInPool,
  combinedPool,
  defaultOwnedSets,
  inventoryRows,
  loadOwnedSets,
} from '../../../shared/ownedSets'
import { canonicalPart } from '../../../shared/parts'
import type { ColorId, InventoryItem, PartId } from '../engine/types'

export const COLLECTION_KITS = [
  { id: 'shapes', title: 'MANNIDOO 18 shapes', caption: 'Standard bricks, plates, slopes, and corner pieces.' },
  { id: 'specialized', title: 'Wheels, axles, crystal bricks, baseplates', caption: 'Wheels, axle plates, translucent 2×4 and 2×2 bricks, green and grey 24×24 plates.' },
  { id: 'colors', title: '1,600-piece color mix', caption: 'Sixteen opaque colors plus the specialized translucent bricks.' },
  { id: 'duplo', title: 'DUPLO table and spinning gears', caption: 'Large grey baseplates, house walls, car base, and interlocking gears.' },
  { id: 'megabloks', title: 'Mega Bloks First Builders', caption: '150 large toddler blocks. Priya can use these; they stay out of the expert manuals.' },
  { id: 'love', title: 'LOVE sculpture challenge', caption: 'The manuals in this app match an advanced builder who already finished this kind of set.' },
] as const

export function currentInventory(): InventoryItem[] {
  return inventoryRows(loadOwnedSets()).map((row) => ({
    part: row.part,
    count: row.count,
    colors: row.colors,
    notes: `Owned sets × quantity, ${row.count} available`,
  }))
}

export const INVENTORY: InventoryItem[] = currentInventory()

export const INVENTORY_BY_PART: Record<string, InventoryItem> = Object.fromEntries(
  INVENTORY.map((item) => [item.part, item]),
)

export function allowedColors(part: PartId): ColorId[] | 'any-opaque' | 'translucent' {
  return combinedPool(defaultOwnedSets()).get(canonicalPart(part))?.colors ?? 'any-opaque'
}

export function colorAllowed(part: PartId, color: ColorId): boolean {
  if (colorAllowedInPool(part, color, defaultOwnedSets())) return true
  const allowed = allowedColors(part)
  if (allowed === 'any-opaque') return OPAQUE_STANDARD.includes(color) || color.startsWith('duplo_')
  if (allowed === 'translucent') return TRANSLUCENT.includes(color)
  return Array.isArray(allowed) && allowed.includes(color)
}
