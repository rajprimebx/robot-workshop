import { boundsOf, rotatedSize } from '../engine/geometry'
import type { Placement, ViewAngle } from '../engine/types'

/** One brick is 1.2 studs tall, like the real ones. */
export const SCALE = { sx: 15, sy: 8.5, ph: 6.9 }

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
