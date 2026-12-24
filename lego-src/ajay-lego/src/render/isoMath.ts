import { boundsOf, footprintOffsets, rotatedSize } from '../engine/geometry'
import { partDef } from '../data/parts'
import type { Placement, ViewAngle } from '../engine/types'

export const SX = 15
export const SY = 8.5
export const PH = 6.2

export interface Point {
  x: number
  y: number
}

export function iso(x: number, y: number, z: number): Point {
  return { x: (x - z) * SX, y: (x + z) * SY - y * PH }
}

export function rotatePlacement(placement: Placement, view: ViewAngle, span: { w: number; d: number }): Placement {
  const { w, d } = rotatedSize(placement.part, placement.rot)
  const x = placement.x
  const z = placement.z
  if (view === 0) return placement
  if (view === 1) {
    return { ...placement, x: z, z: span.w - x - w, rot: rotateRot(placement.rot, 1) }
  }
  if (view === 2) {
    return { ...placement, x: span.w - x - w, z: span.d - z - d, rot: rotateRot(placement.rot, 2) }
  }
  return { ...placement, x: span.d - z - d, z: x, rot: rotateRot(placement.rot, 3) }
}

function rotateRot(rot: Placement['rot'], turns: number): Placement['rot'] {
  const order: Array<NonNullable<Placement['rot']>> = [0, 90, 180, 270]
  const current = rot ?? 0
  const index = order.indexOf(current)
  return order[(index + turns) % 4]
}

export function sceneSpan(placements: Placement[]): { w: number; d: number } {
  const bounds = boundsOf(placements)
  return {
    w: Math.max(1, bounds.maxX - Math.min(0, bounds.minX)),
    d: Math.max(1, bounds.maxZ - Math.min(0, bounds.minZ)),
  }
}

export { topologicalDepthSort } from '../../../shared/depthSort'

export function depthKey(placement: Placement): number {
  const { w, d } = rotatedSize(placement.part, placement.rot)
  return placement.x + placement.z + w + d + placement.y * 0.01
}

export function topStuds(placement: Placement): Array<{ x: number; z: number }> {
  const def = partDef(placement.part)
  if (def.kind === 'wheel' || def.kind === 'gear' || def.kind === 'slope') return []
  return footprintOffsets(placement).map(({ dx, dz }) => ({
    x: placement.x + dx + 0.5,
    z: placement.z + dz + 0.5,
  }))
}
