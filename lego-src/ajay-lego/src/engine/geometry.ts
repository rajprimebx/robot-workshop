export {
  axleSockets,
  cellKey,
  footprintOffsets,
  occupiedCells,
  rotatedSize,
  studCells,
} from '../../../shared/geometry'
import { partDef } from '../data/parts'
import type { Placement } from './types'
import { rotatedSize } from '../../../shared/geometry'

export function boundsOf(placements: Placement[]) {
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

export function translatePlacement(placement: Placement, dx: number, dy: number, dz: number): Placement {
  return { ...placement, x: placement.x + dx, y: placement.y + dy, z: placement.z + dz }
}
