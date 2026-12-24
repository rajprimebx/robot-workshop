import { canonicalPart, partDef } from './parts'
import type { Cell, Rot, SharedPlacement } from './types'

export function normalizeRot(rot: Rot | undefined): Rot {
  return rot ?? 0
}

export function rotatedSize(part: SharedPlacement['part'], rot: Rot | undefined): { w: number; d: number } {
  const def = partDef(part)
  const r = normalizeRot(rot)
  if (r === 90 || r === 270) return { w: def.d, d: def.w }
  return { w: def.w, d: def.d }
}

function lCells(rot: Rot): Array<{ dx: number; dz: number }> {
  switch (rot) {
    case 0:
      return [{ dx: 0, dz: 0 }, { dx: 1, dz: 0 }, { dx: 0, dz: 1 }]
    case 90:
      return [{ dx: 0, dz: 0 }, { dx: 0, dz: 1 }, { dx: 1, dz: 1 }]
    case 180:
      return [{ dx: 1, dz: 0 }, { dx: 0, dz: 1 }, { dx: 1, dz: 1 }]
    case 270:
      return [{ dx: 0, dz: 0 }, { dx: 1, dz: 0 }, { dx: 1, dz: 1 }]
  }
}

export function footprintOffsets(placement: SharedPlacement): Array<{ dx: number; dz: number }> {
  const def = partDef(placement.part)
  const rot = normalizeRot(placement.rot)
  if (def.lShape) return lCells(rot)
  const { w, d } = rotatedSize(placement.part, rot)
  const cells: Array<{ dx: number; dz: number }> = []
  for (let dx = 0; dx < w; dx += 1) {
    for (let dz = 0; dz < d; dz += 1) cells.push({ dx, dz })
  }
  return cells
}

export function occupiedCells(placement: SharedPlacement): Cell[] {
  const def = partDef(placement.part)
  const height = placement.h ?? def.h
  const cells: Cell[] = []
  for (const { dx, dz } of footprintOffsets(placement)) {
    for (let dy = 0; dy < height; dy += 1) {
      cells.push({ x: placement.x + dx, y: placement.y + dy, z: placement.z + dz })
    }
  }
  return cells
}

export function studCells(placement: SharedPlacement): Cell[] {
  const def = partDef(placement.part)
  if (def.kind === 'wheel' || def.kind === 'gear' || def.kind === 'slope') return []
  const top = placement.y + (placement.h ?? def.h)
  return footprintOffsets(placement).map(({ dx, dz }) => ({
    x: placement.x + dx,
    y: top,
    z: placement.z + dz,
  }))
}

export function cellKey(cell: Cell): string {
  return `${cell.x},${cell.y},${cell.z}`
}

export function axleSockets(placement: SharedPlacement): Cell[] {
  const part = canonicalPart(placement.part)
  const def = partDef(part)
  if (def.kind !== 'axle') return []
  const { w, d } = rotatedSize(part, placement.rot)
  const y = placement.y
  const long = Math.max(w, d)
  const sockets: Cell[] = []

  if (part === 'axle_plate_2x6' || long === 6) {
    // 4 sockets: 2 on each long side.
    if (d >= w) {
      const zA = placement.z + 1
      const zB = placement.z + d - 2
      sockets.push(
        { x: placement.x - 1, y, z: zA },
        { x: placement.x - 1, y, z: zB },
        { x: placement.x + w, y, z: zA },
        { x: placement.x + w, y, z: zB },
      )
    } else {
      const xA = placement.x + 1
      const xB = placement.x + w - 2
      sockets.push(
        { x: xA, y, z: placement.z - 1 },
        { x: xB, y, z: placement.z - 1 },
        { x: xA, y, z: placement.z + d },
        { x: xB, y, z: placement.z + d },
      )
    }
    return sockets
  }

  // 2×4 and 2×2: sockets on the short ends.
  if (d >= w) {
    const midX = placement.x + Math.floor((w - 1) / 2)
    return [
      { x: midX, y, z: placement.z - 1 },
      { x: midX, y, z: placement.z + d },
    ]
  }
  const midZ = placement.z + Math.floor((d - 1) / 2)
  return [
    { x: placement.x - 1, y, z: midZ },
    { x: placement.x + w, y, z: midZ },
  ]
}

export function isIntegerCoord(value: number): boolean {
  return Number.isInteger(value)
}
