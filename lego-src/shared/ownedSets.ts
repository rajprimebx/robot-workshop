import { OWNED_SET_BY_ID, OWNED_SET_CATALOG } from './sets'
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

export interface CombinedStock {
  part: PartId
  count: number
  colors: ColorId[] | 'any-opaque' | 'translucent'
  perColorCap: number
}

export function combinedPool(owned: OwnedSetQty[] = defaultOwnedSets()): Map<PartId, CombinedStock> {
  const pool = new Map<PartId, CombinedStock>()
  for (const item of owned) {
    const def = OWNED_SET_BY_ID[item.id]
    if (!def || item.qty <= 0) continue
    for (const stock of def.parts) {
      const part = canonicalPart(stock.part)
      const current = pool.get(part)
      const add = stock.count * item.qty
      const cap = (stock.perColorCap ?? stock.count) * item.qty
      if (!current) {
        pool.set(part, {
          part,
          count: add,
          colors: stock.colors,
          perColorCap: cap,
        })
      } else {
        current.count += add
        current.perColorCap += cap
        if (current.colors !== 'any-opaque' && stock.colors !== 'any-opaque') {
          if (current.colors === 'translucent' || stock.colors === 'translucent') {
            current.colors = 'translucent'
          } else {
            current.colors = [...new Set([...current.colors, ...stock.colors])]
          }
        } else if (stock.colors === 'any-opaque') {
          current.colors = 'any-opaque'
        }
      }
    }
  }
  return pool
}

export function stockFor(part: PartId, owned?: OwnedSetQty[]): CombinedStock | undefined {
  return combinedPool(owned).get(canonicalPart(part))
}

export function colorAllowedInPool(part: PartId, color: ColorId, owned?: OwnedSetQty[]): boolean {
  const stock = stockFor(part, owned)
  if (!stock) return false
  if (stock.colors === 'any-opaque') return !color.startsWith('trans_')
  if (stock.colors === 'translucent') return color === 'trans_blue' || color === 'trans_clear'
  return stock.colors.includes(color)
}

export function inventoryRows(owned?: OwnedSetQty[]): SetPartStock[] {
  return [...combinedPool(owned).values()].map((item) => ({
    part: item.part,
    count: item.count,
    colors: item.colors,
    perColorCap: item.perColorCap,
  }))
}
