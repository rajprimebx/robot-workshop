import { footprintOffsets, rotatedSize } from './geometry'
import { partDef } from './parts'
import type { SharedPlacement } from './types'

/** A solid box: x and z on the table, y up. The viewer sits toward +x, +z and +y. */
export interface Box {
  x0: number
  x1: number
  y0: number
  y1: number
  z0: number
  z1: number
}

const overlap = (a0: number, a1: number, b0: number, b1: number) => Math.min(a1, b1) - Math.max(a0, b0) > 1e-6

/** Do two boxes cover any of the same spot in the picture? `rise` = layer height ÷ (2 × stud height) on screen. */
function sharePicture(a: Box, b: Box, rise: number): boolean {
  return (
    overlap(a.x0 - a.z1, a.x1 - a.z0, b.x0 - b.z1, b.x1 - b.z0) &&
    overlap(a.x0 - a.y1 * rise, a.x1 - a.y0 * rise, b.x0 - b.y1 * rise, b.x1 - b.y0 * rise) &&
    overlap(a.z0 - a.y1 * rise, a.z1 - a.y0 * rise, b.z0 - b.y1 * rise, b.z1 - b.y0 * rise)
  )
}

/** True when box `a` must be painted before box `b`. */
export function boxBehind(a: Box, b: Box, rise: number): boolean {
  if (!sharePicture(a, b, rise)) return false
  return a.x1 <= b.x0 || a.z1 <= b.z0 || a.y1 <= b.y0
}

/** Paint order that never hides a brick behind one that sits further back or lower. */
export function depthSortBoxes<T>(items: T[], boxesOf: (item: T) => Box[], rise: number): T[] {
  const boxes = items.map(boxesOf)
  const waiting = items.map(() => 0)
  const after: number[][] = items.map(() => [])
  for (let i = 0; i < items.length; i += 1) {
    for (let j = 0; j < items.length; j += 1) {
      if (i !== j && boxes[i].some((a) => boxes[j].some((b) => boxBehind(a, b, rise)))) {
        after[i].push(j)
        waiting[j] += 1
      }
    }
  }
  const done = new Set<number>()
  const out: T[] = []
  while (out.length < items.length) {
    let next = items.findIndex((_, i) => !done.has(i) && waiting[i] === 0)
    if (next < 0) next = items.findIndex((_, i) => !done.has(i))
    done.add(next)
    out.push(items[next])
    for (const j of after[next]) waiting[j] -= 1
  }
  return out
}

/** Corner pieces are split into cells so a brick can sit in the notch. */
export function pieceBoxes(piece: SharedPlacement): Box[] {
  const def = partDef(piece.part)
  const y0 = piece.y
  const y1 = piece.y + (piece.h ?? def.h)
  if (def.lShape) {
    return footprintOffsets(piece).map(({ dx, dz }) => ({
      x0: piece.x + dx, x1: piece.x + dx + 1, y0, y1, z0: piece.z + dz, z1: piece.z + dz + 1,
    }))
  }
  const { w, d } = rotatedSize(piece.part, piece.rot)
  return [{ x0: piece.x, x1: piece.x + w, y0, y1, z0: piece.z, z1: piece.z + d }]
}

export const AJAY_RISE = 6.9 / 17

export function topologicalDepthSort<T extends SharedPlacement>(pieces: T[], rise = AJAY_RISE): T[] {
  return depthSortBoxes(pieces, pieceBoxes, rise)
}
