import { OWNED_SET_BY_ID, OWNED_SET_CATALOG } from './sets'
import { DUPLO_OPAQUE } from './sets/brio-duplo-gears'
import { MANNIDOO_OPAQUE } from './sets/mannidoo-1600'
import { canonicalPart } from './parts'
import type { ColorId, OwnedSetQty, PartId, SetPartStock } from './types'

export const OWNED_SETS_KEY = 'family-owned-brick-sets-v1'

export function defaultOwnedSets(): OwnedSetQty[] {
  return OWNED_SET_CATALOG.map((set) => ({ id: set.id, qty: set.defaultQty }))
}

export function loadOwnedSets(): OwnedSetQty[] {
  if (typeof localStorage === 'undefined') return defaultOwnedSets()
  try {
    const raw = localStorage.getItem(OWNED_SETS_KEY)
    if (!raw) return defaultOwnedSets()
    const parsed = JSON.parse(raw) as OwnedSetQty[]
    const byId = new Map(parsed.map((item) => [item.id, Math.max(0, Math.floor(item.qty) || 0)]))
    return OWNED_SET_CATALOG.map((set) => ({
      id: set.id,
      qty: byId.has(set.id) ? (byId.get(set.id) as number) : set.defaultQty,
    }))
  } catch {
    return defaultOwnedSets()
  }
}

export function saveOwnedSets(next: OwnedSetQty[]): OwnedSetQty[] {
  const clean = OWNED_SET_CATALOG.map((set) => {
    const found = next.find((item) => item.id === set.id)
    return { id: set.id, qty: Math.max(0, Math.floor(found?.qty ?? set.defaultQty)) }
  })
  if (typeof localStorage !== 'undefined') {
    localStorage.setItem(OWNED_SETS_KEY, JSON.stringify(clean))
  }
  return clean
}

type StockColors = SetPartStock['colors']

export interface CombinedStock {
  part: PartId
  count: number
  colors: StockColors
  /** One entry per set listing, so a color only counts where it really comes in the box. */
  limits: Array<{ colors: StockColors; cap: number }>
}

export function combinedPool(owned: OwnedSetQty[] = defaultOwnedSets()): Map<PartId, CombinedStock> {
  const pool = new Map<PartId, CombinedStock>()
  for (const item of owned) {
    const def = OWNED_SET_BY_ID[item.id]
    if (!def || item.qty <= 0) continue
    for (const stock of def.parts) {
      const part = canonicalPart(stock.part)
      const current = pool.get(part) ?? { part, count: 0, colors: [], limits: [] }
      current.count += stock.count * item.qty
      current.limits.push({ colors: stock.colors, cap: (stock.perColorCap ?? stock.count) * item.qty })
      current.colors = typeof stock.colors === 'string'
        ? stock.colors
        : typeof current.colors === 'string'
          ? current.colors
          : [...new Set([...current.colors, ...stock.colors])]
      pool.set(part, current)
    }
  }
  return pool
}

function listed(part: PartId, color: ColorId, colors: StockColors): boolean {
  if (colors === 'any-opaque') return (part.startsWith('duplo_') ? DUPLO_OPAQUE : MANNIDOO_OPAQUE).includes(color)
  if (colors === 'translucent') return color === 'trans_blue' || color === 'trans_clear'
  return colors.includes(color)
}

/** How many of this part in this color the owned sets hold. */
export function colorLimit(part: PartId, color: ColorId, stock: CombinedStock | undefined): number {
  return (stock?.limits ?? []).reduce((sum, limit) => sum + (listed(part, color, limit.colors) ? limit.cap : 0), 0)
}

export function stockFor(part: PartId, owned?: OwnedSetQty[]): CombinedStock | undefined {
  return combinedPool(owned).get(canonicalPart(part))
}

export function colorAllowedInPool(part: PartId, color: ColorId, owned?: OwnedSetQty[]): boolean {
  return colorLimit(canonicalPart(part), color, stockFor(part, owned)) > 0
}

export function inventoryRows(owned?: OwnedSetQty[]): SetPartStock[] {
  return [...combinedPool(owned).values()].map((item) => ({
    part: item.part,
    count: item.count,
    colors: item.colors,
  }))
}
