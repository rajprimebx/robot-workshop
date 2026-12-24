import { footprintOffsets, rotatedSize } from './geometry'
import { partDef } from './parts'
import type { SharedPlacement } from './types'

function overlapsXY(a: SharedPlacement, b: SharedPlacement): boolean {
  const aFoot = footprintOffsets(a)
  const bFoot = new Set(footprintOffsets(b).map(({ dx, dz }) => `${b.x + dx},${b.z + dz}`))
  return aFoot.some(({ dx, dz }) => bFoot.has(`${a.x + dx},${a.z + dz}`))
}

/** True when `behind` must be painted before `front` in isometric view 0. */
export function isBehind(behind: SharedPlacement, front: SharedPlacement): boolean {
  if (behind.id === front.id) return false
  const behindTop = behind.y + partDef(behind.part).h
  const frontTop = front.y + partDef(front.part).h
  if (overlapsXY(behind, front)) {
    if (behindTop <= front.y) return true
    if (frontTop <= behind.y) return false
  }
  const behindSize = rotatedSize(behind.part, behind.rot)
  const frontSize = rotatedSize(front.part, front.rot)
  const behindFar = behind.x + behind.z
  const frontFar = front.x + front.z
  if (behindFar !== frontFar) return behindFar < frontFar
  const behindDepth = behindFar + behindSize.w + behindSize.d
  const frontDepth = frontFar + frontSize.w + frontSize.d
  if (behindDepth !== frontDepth) return behindDepth < frontDepth
  if (behind.y !== front.y) return behind.y < front.y
  return behind.id < front.id
}

export function topologicalDepthSort<T extends SharedPlacement>(pieces: T[]): T[] {
  const remaining = [...pieces]
  const sorted: T[] = []
  while (remaining.length) {
    const nextIndex = remaining.findIndex((candidate) =>
      remaining.every((other) => other.id === candidate.id || !isBehind(other, candidate)),
    )
    const index = nextIndex >= 0 ? nextIndex : 0
    sorted.push(remaining.splice(index, 1)[0])
  }
  return sorted
}
