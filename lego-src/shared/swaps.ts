import { rotatedSize } from './geometry'
import { partDef } from './parts'
import type { OwnedSetQty, PartId, SharedPlacement } from './types'
import { validateInventoryBudget, validatePieces } from './validate'

/** Two smaller pieces that fill the same space. Solid 2x4 bricks are never offered. */
const SPLITS: Partial<Record<PartId, [PartId, PartId]>> = {
  brick_2x2: ['brick_1x2', 'brick_1x2'],
  brick_2x3: ['brick_1x3', 'brick_1x3'],
  brick_1x4: ['brick_1x2', 'brick_1x2'],
  brick_1x3: ['brick_1x2', 'brick_1x1'],
  brick_1x2: ['brick_1x1', 'brick_1x1'],
  brick_2x4_trans: ['brick_2x2_trans', 'brick_2x2_trans'],
  plate_2x2: ['plate_1x2', 'plate_1x2'],
  plate_1x8: ['plate_1x4', 'plate_1x4'],
  plate_1x6: ['plate_1x4', 'plate_1x2'],
  plate_1x4: ['plate_1x2', 'plate_1x2'],
  plate_1x3: ['plate_1x2', 'plate_1x1'],
  plate_1x2: ['plate_1x1', 'plate_1x1'],
}

export interface Swap {
  from: SharedPlacement
  to: [SharedPlacement, SharedPlacement]
}

function split(piece: SharedPlacement): [SharedPlacement, SharedPlacement] | undefined {
  const parts = SPLITS[piece.part]
  if (!parts) return undefined
  const { w } = rotatedSize(piece.part, piece.rot)
  const first: SharedPlacement = { ...piece, id: `${piece.id}-a`, part: parts[0] }
  const size = rotatedSize(first.part, first.rot)
  const alongX = size.w < w
  const second: SharedPlacement = {
    ...piece,
    id: `${piece.id}-b`,
    part: parts[1],
    x: piece.x + (alongX ? size.w : 0),
    z: piece.z + (alongX ? 0 : size.d),
  }
  return [first, second]
}

/** Offer a swap only if the whole finished build still passes every rule with it. */
export function findSwap(added: SharedPlacement[], finished: SharedPlacement[], owned: OwnedSetQty[], standalone = 1): Swap | undefined {
  const tried = new Set<string>()
  for (const from of added) {
    if (tried.has(from.part) || partDef(from.part).kit !== 'standard') continue
    tried.add(from.part)
    const placed = finished.find((piece) => piece.id === from.id)
    const to = placed && split(placed)
    if (!placed || !to) continue
    const next = [...finished.filter((piece) => piece.id !== from.id), ...to]
    const issues = [
      ...validatePieces('swap', next, { owned, requireConnected: true, standalone }),
      ...validateInventoryBudget('swap', next, owned),
    ]
    if (issues.length === 0) return { from: placed, to }
  }
  return undefined
}
