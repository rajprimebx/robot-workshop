import { partDef } from '../data/parts'
import type { Cell, Placement, Rot } from './types'

export function normalizeRot(rot: Rot | undefined): Rot {
  return rot ?? 0
}

export function rotatedSize(part: Placement['part'], rot: Rot | undefined): { w: number; d: number } {
  const def = partDef(part)
  const r = normalizeRot(rot)
  if (r === 90 || r === 270) return { w: def.d, d: def.w }
  return { w: def.w, d: def.d }
}

function lCells(rot: Rot): Array<{ dx: number; dz: number }> {
  switch (rot) {
    case 0:
      return [
        { dx: 0, dz: 0 },
        { dx: 1, dz: 0 },
        { dx: 0, dz: 1 },
      ]
    case 90:
      return [
        { dx: 0, dz: 0 },
        { dx: 0, dz: 1 },
        { dx: 1, dz: 1 },
      ]
    case 180:
      return [
        { dx: 1, dz: 0 },
        { dx: 0, dz: 1 },
        { dx: 1, dz: 1 },
      ]
    case 270:
      return [
        { dx: 0, dz: 0 },
        { dx: 1, dz: 0 },
        { dx: 1, dz: 1 },
      ]
  }
}

export function footprintOffsets(placement: Placement): Array<{ dx: number; dz: number }> {
  const def = partDef(placement.part)
  const rot = normalizeRot(placement.rot)
  if (def.lShape) return lCells(rot)
  const { w, d } = rotatedSize(placement.part, rot)
  const cells: Array<{ dx: number; dz: number }> = []
  for (let dx = 0; dx < w; dx += 1) {
    for (let dz = 0; dz < d; dz += 1) {
      cells.push({ dx, dz })
    }
  }
  return cells
}

export function occupiedCells(placement: Placement): Cell[] {
  const def = partDef(placement.part)
  const cells: Cell[] = []
  for (const { dx, dz } of footprintOffsets(placement)) {
    for (let dy = 0; dy < def.h; dy += 1) {
      cells.push({ x: placement.x + dx, y: placement.y + dy, z: placement.z + dz })
    }
  }
  return cells
}

export function studCells(placement: Placement): Cell[] {
  const def = partDef(placement.part)
  if (def.kind === 'wheel' || def.kind === 'gear') return []
  const top = placement.y + def.h
  return footprintOffsets(placement).map(({ dx, dz }) => ({
    x: placement.x + dx,
    y: top,
    z: placement.z + dz,
  }))
}

export function cellKey(cell: Cell): string {
  return `${cell.x},${cell.y},${cell.z}`
}

export function axleSockets(placement: Placement): Cell[] {
  const def = partDef(placement.part)
  if (def.kind !== 'axle') return []
  const { w, d } = rotatedSize(placement.part, placement.rot)
  const y = placement.y
  const rot = normalizeRot(placement.rot)
  if (w === d) {
    if (rot === 90 || rot === 270) {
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
  if (w > d) {
    const midZ = placement.z + Math.floor((d - 1) / 2)
    return [
      { x: placement.x - 1, y, z: midZ },
      { x: placement.x + w, y, z: midZ },
    ]
  }
  const midX = placement.x + Math.floor((w - 1) / 2)
  return [
    { x: midX, y, z: placement.z - 1 },
    { x: midX, y, z: placement.z + d },
  ]
}

export function translatePlacement(placement: Placement, dx: number, dy: number, dz: number): Placement {
  return {
    ...placement,
    x: placement.x + dx,
    y: placement.y + dy,
    z: placement.z + dz,
  }
}

export function boundsOf(placements: Placement[]): {
  minX: number
  maxX: number
  minY: number
  maxY: number
  minZ: number
  maxZ: number
} {
  if (placements.length === 0) {
    return { minX: 0, maxX: 1, minY: 0, maxY: 1, minZ: 0, maxZ: 1 }
  }
  let minX = Infinity
  let maxX = -Infinity
  let minY = Infinity
  let maxY = -Infinity
  let minZ = Infinity
  let maxZ = -Infinity
  for (const placement of placements) {
    const def = partDef(placement.part)
    const { w, d } = rotatedSize(placement.part, placement.rot)
    minX = Math.min(minX, placement.x)
    maxX = Math.max(maxX, placement.x + w)
    minY = Math.min(minY, placement.y)
    maxY = Math.max(maxY, placement.y + def.h)
    minZ = Math.min(minZ, placement.z)
    maxZ = Math.max(maxZ, placement.z + d)
  }
  return { minX, maxX, minY, maxY, minZ, maxZ }
}
