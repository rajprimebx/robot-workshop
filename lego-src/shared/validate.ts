import { axleSockets, cellKey, footprintOffsets, isIntegerCoord, occupiedCells, studCells } from './geometry'
import { colorAllowedInPool, combinedPool, defaultOwnedSets, stockFor } from './ownedSets'
import { canonicalPart, partDef } from './parts'
import { DUPLO_GEAR_PITCH_STUDS } from './sets'
import type { OwnedSetQty, SharedPlacement, ValidationIssue } from './types'

export type { ValidationIssue }

function issue(manualId: string, message: string, step?: number): ValidationIssue {
  return { manualId, step, message }
}

function neighbors(a: SharedPlacement, b: SharedPlacement): boolean {
  if (a.id === b.id) return false
  const aCells = occupiedCells(a)
  const bKeys = new Set(occupiedCells(b).map(cellKey))
  for (const cell of aCells) {
    const around = [
      { x: cell.x + 1, y: cell.y, z: cell.z },
      { x: cell.x - 1, y: cell.y, z: cell.z },
      { x: cell.x, y: cell.y + 1, z: cell.z },
      { x: cell.x, y: cell.y - 1, z: cell.z },
      { x: cell.x, y: cell.y, z: cell.z + 1 },
      { x: cell.x, y: cell.y, z: cell.z - 1 },
    ]
    if (around.some((next) => bKeys.has(cellKey(next)))) return true
  }
  const aStuds = new Set(studCells(a).map(cellKey))
  if (occupiedCells(b).some((cell) => aStuds.has(cellKey(cell)))) return true
  const bStuds = new Set(studCells(b).map(cellKey))
  if (occupiedCells(a).some((cell) => bStuds.has(cellKey(cell)))) return true
  for (const socket of axleSockets(a)) {
    if (b.part === 'wheel' && socket.x === b.x && socket.z === b.z) return true
  }
  for (const socket of axleSockets(b)) {
    if (a.part === 'wheel' && socket.x === a.x && socket.z === a.z) return true
  }
  if (partDef(a.part).kind === 'gear' && partDef(b.part).kind === 'gear' && a.y === b.y) {
    const dx = Math.abs(a.x - b.x)
    const dz = Math.abs(a.z - b.z)
    if ((dx === DUPLO_GEAR_PITCH_STUDS && dz === 0) || (dz === DUPLO_GEAR_PITCH_STUDS && dx === 0)) return true
  }
  return false
}

export function connectedComponentCount(pieces: SharedPlacement[]): number {
  if (pieces.length === 0) return 0
  const seen = new Set<string>()
  let components = 0
  for (const start of pieces) {
    if (seen.has(start.id)) continue
    components += 1
    const stack = [start]
    seen.add(start.id)
    while (stack.length) {
      const current = stack.pop()!
      for (const other of pieces) {
        if (seen.has(other.id)) continue
        if (neighbors(current, other)) {
          seen.add(other.id)
          stack.push(other)
        }
      }
    }
  }
  return components
}

function slopeUnder(piece: SharedPlacement, pieces: SharedPlacement[]): boolean {
  const footprint = footprintOffsets(piece)
  return pieces.some((other) => {
    if (partDef(other.part).kind !== 'slope') return false
    if (other.y + partDef(other.part).h !== piece.y) return false
    const otherFoot = new Set(footprintOffsets(other).map(({ dx, dz }) => `${other.x + dx},${other.z + dz}`))
    return footprint.some(({ dx, dz }) => otherFoot.has(`${piece.x + dx},${piece.z + dz}`))
  })
}

function columnKey(piece: SharedPlacement): string {
  return footprintOffsets(piece)
    .map(({ dx, dz }) => `${piece.x + dx},${piece.z + dz}`)
    .sort()
    .join('|')
}

function runningBondIssues(manualId: string, pieces: SharedPlacement[], step?: number): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const bricks = pieces.filter((piece) => {
    const kind = partDef(piece.part).kind
    return kind === 'brick' || kind === 'corner' || kind === 'mega'
  })
  const stacks = new Map<string, SharedPlacement[]>()
  for (const brick of bricks) {
    const key = columnKey(brick)
    const list = stacks.get(key) ?? []
    list.push(brick)
    stacks.set(key, list)
  }

  const stackList = [...stacks.entries()].map(([key, members]) => {
    const ys = members.flatMap((piece) => [piece.y, piece.y + partDef(piece.part).h])
    return {
      key,
      members,
      bottom: Math.min(...ys),
      top: Math.max(...ys),
      cells: new Set(key.split('|')),
    }
  })

  for (let i = 0; i < stackList.length; i += 1) {
    for (let j = i + 1; j < stackList.length; j += 1) {
      const a = stackList[i]
      const b = stackList[j]
      const adjacent = [...a.cells].some((cell) => {
        const [x, z] = cell.split(',').map(Number)
        return b.cells.has(`${x + 1},${z}`) || b.cells.has(`${x - 1},${z}`) || b.cells.has(`${x},${z + 1}`) || b.cells.has(`${x},${z - 1}`)
      })
      if (!adjacent) continue
      const overlapBottom = Math.max(a.bottom, b.bottom)
      const overlapTop = Math.min(a.top, b.top)
      const contiguous = (stack: typeof a) => {
        const ranges = stack.members
          .map((piece) => [piece.y, piece.y + (piece.h ?? partDef(piece.part).h)] as const)
          .sort((left, right) => left[0] - right[0])
        let height = 0
        let cursor = ranges[0]?.[0] ?? 0
        let end = cursor
        for (const [start, stop] of ranges) {
          if (start > end) {
            height = Math.max(height, end - cursor)
            cursor = start
          }
          end = Math.max(end, stop)
        }
        return Math.max(height, end - cursor)
      }
      if (contiguous(a) <= 6 || contiguous(b) <= 6) continue
      const tied = pieces.some((piece) => {
        if (a.members.some((member) => member.id === piece.id) || b.members.some((member) => member.id === piece.id)) {
          return false
        }
        const foot = new Set(footprintOffsets(piece).map(({ dx, dz }) => `${piece.x + dx},${piece.z + dz}`))
        const coversA = [...a.cells].some((cell) => foot.has(cell))
        const coversB = [...b.cells].some((cell) => foot.has(cell))
        return coversA && coversB && piece.y >= overlapBottom && piece.y <= overlapTop
      })
      if (!tied) {
        issues.push(issue(manualId, `Untied seam between stacks ${a.members[0].id} and ${b.members[0].id}; add a spanning brick`, step))
      }
    }
  }
  return issues
}

export function validatePieces(
  manualId: string,
  pieces: SharedPlacement[],
  options: { step?: number; owned?: OwnedSetQty[]; requireConnected?: boolean } = {},
): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const owned = options.owned ?? defaultOwnedSets()
  const seen = new Map<string, string>()

  for (const piece of pieces) {
    if (![piece.x, piece.y, piece.z].every(isIntegerCoord)) {
      issues.push(issue(manualId, `${piece.id} uses a non-integer stud coordinate`, options.step))
    }
    if (canonicalPart(piece.part) === 'brick_2x4') {
      issues.push(issue(manualId, `Solid 2×4 bricks are not in the owned MANNIDOO set (${piece.id})`, options.step))
    }
    if (!stockFor(piece.part, owned)) {
      issues.push(issue(manualId, `Part ${piece.part} is not in the owned sets`, options.step))
    } else if (!colorAllowedInPool(piece.part, piece.color, owned)) {
      issues.push(issue(manualId, `Color ${piece.color} is not available for ${piece.part}`, options.step))
    }
    if (partDef(piece.part).kind === 'wheel') continue
    for (const cell of occupiedCells(piece)) {
      const key = cellKey(cell)
      const prev = seen.get(key)
      if (prev && prev !== piece.id) {
        issues.push(issue(manualId, `Collision at ${key} between ${prev} and ${piece.id}`, options.step))
      }
      seen.set(key, piece.id)
    }
  }

  const studs = new Set(pieces.flatMap((piece) => studCells(piece).map(cellKey)))
  for (const piece of pieces) {
    const def = partDef(piece.part)
    if (def.kind === 'baseplate') continue
    if (slopeUnder(piece, pieces)) {
      issues.push(issue(manualId, `${piece.id} sits on a slope face`, options.step))
    }
    if (def.kind === 'wheel') {
      const onAxle = pieces.some((other) => axleSockets(other).some((socket) => socket.x === piece.x && socket.z === piece.z))
      const onCar = piece.part === 'duplo_wheel' && pieces.some((other) => other.part === 'duplo_car')
      if (!onAxle && !onCar && piece.y !== 0) {
        issues.push(issue(manualId, `Wheel ${piece.id} is not on a valid axle pin`, options.step))
      }
      continue
    }
    if (def.kind === 'gear') {
      const mates = pieces.filter((other) => other.id > piece.id && partDef(other.part).kind === 'gear')
      for (const mate of mates) {
        const dx = Math.abs(mate.x - piece.x)
        const dz = Math.abs(mate.z - piece.z)
        const dist = dx + dz
        const aligned = (dx === 0 && dz > 0) || (dz === 0 && dx > 0)
        if (!aligned || dist > DUPLO_GEAR_PITCH_STUDS + 1) continue
        if (mate.y !== piece.y) {
          issues.push(issue(manualId, `Gears ${piece.id} and ${mate.id} are not at the same height`, options.step))
        }
        if (dist !== DUPLO_GEAR_PITCH_STUDS) {
          issues.push(
            issue(
              manualId,
              `Gears ${piece.id} and ${mate.id} must be exactly ${DUPLO_GEAR_PITCH_STUDS} studs apart`,
              options.step,
            ),
          )
        }
      }
    }
    if (def.kind === 'gear' || def.kind === 'car') continue
    const footprint = occupiedCells(piece).filter((cell) => cell.y === piece.y)
    const supported =
      piece.y === 0 ||
      pieces.some((other) => partDef(other.part).kind === 'baseplate' && piece.y === other.y + partDef(other.part).h) ||
      footprint.some((cell) => studs.has(cellKey({ x: cell.x, y: piece.y, z: cell.z })))
    if (!supported) {
      issues.push(issue(manualId, `${piece.part} ${piece.id} is floating`, options.step))
    }
  }

  if (options.requireConnected !== false && pieces.length > 1 && connectedComponentCount(pieces) !== 1) {
    issues.push(issue(manualId, 'Assembly is not one connected piece', options.step))
  }

  if (options.requireConnected) {
    issues.push(...runningBondIssues(manualId, pieces, options.step))
  }
  return issues
}

export function validateInventoryBudget(
  manualId: string,
  pieces: SharedPlacement[],
  owned: OwnedSetQty[] = defaultOwnedSets(),
): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const pool = combinedPool(owned)
  const totals = new Map<string, number>()
  const byColor = new Map<string, number>()
  for (const piece of pieces) {
    const part = canonicalPart(piece.part)
    totals.set(part, (totals.get(part) ?? 0) + 1)
    const key = `${part}:${piece.color}`
    byColor.set(key, (byColor.get(key) ?? 0) + 1)
  }
  for (const [part, count] of totals) {
    const stock = pool.get(part as SharedPlacement['part'])
    if (!stock) {
      issues.push(issue(manualId, `Uses ${part} which is not in the owned sets`))
      continue
    }
    if (count > stock.count) {
      issues.push(issue(manualId, `Uses ${count}× ${part}, owned sets have ${stock.count}`))
    }
  }
  for (const [key, count] of byColor) {
    const [part] = key.split(':')
    const stock = pool.get(part as SharedPlacement['part'])
    if (stock && count > stock.perColorCap) {
      issues.push(issue(manualId, `Uses ${count}× ${key}, per-color cap is ${stock.perColorCap}`))
    }
  }
  return issues
}

export function validateBuild(
  manualId: string,
  assemblies: SharedPlacement[][],
  completed: SharedPlacement[],
  owned: OwnedSetQty[] = defaultOwnedSets(),
): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  assemblies.forEach((pieces, index) => {
    issues.push(...validatePieces(manualId, pieces, { step: index + 1, owned, requireConnected: pieces.length > 1 }))
  })
  issues.push(...validatePieces(manualId, completed, { owned, requireConnected: completed.length > 1 }))
  issues.push(...validateInventoryBudget(manualId, completed, owned))
  return issues
}
