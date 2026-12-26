import { axleSockets, cellKey, footprintOffsets, isIntegerCoord, occupiedCells, studCells } from './geometry'
import { colorAllowedInPool, colorLimit, combinedPool, defaultOwnedSets, stockFor } from './ownedSets'
import { canonicalPart, partDef } from './parts'
import { DUPLO_GEAR_PITCH_STUDS, OWNED_SET_CATALOG } from './sets'
import type { OwnedSetQty, SharedPlacement, ValidationIssue } from './types'

export type { ValidationIssue }

function issue(manualId: string, message: string, step?: number): ValidationIssue {
  return { manualId, step, message }
}

function height(piece: SharedPlacement): number {
  return piece.h ?? partDef(piece.part).h
}

function footKeys(piece: SharedPlacement): Set<string> {
  return new Set(footprintOffsets(piece).map(({ dx, dz }) => `${piece.x + dx},${piece.z + dz}`))
}

/** Studs of `low` that really push into the underside of `high`. Kits do not mix. */
export function studContact(low: SharedPlacement, high: SharedPlacement): number {
  if (low.id === high.id || partDef(low.part).kit !== partDef(high.part).kit) return 0
  const highKind = partDef(high.part).kind
  if (highKind === 'wheel' || highKind === 'baseplate' || highKind === 'car') return 0
  if (low.y + height(low) !== high.y) return 0
  const foot = footKeys(high)
  return studCells(low).filter((cell) => foot.has(`${cell.x},${cell.z}`)).length
}

/** A wheel holds only when it is exactly on an axle pin, height included. */
function wheelOnPin(wheel: SharedPlacement, axle: SharedPlacement): boolean {
  return (
    partDef(wheel.part).kind === 'wheel' &&
    axleSockets(axle).some((socket) => socket.x === wheel.x && socket.y === wheel.y && socket.z === wheel.z)
  )
}

/** Touching side by side is NOT connected. Only studs and axle pins hold. */
function holds(a: SharedPlacement, b: SharedPlacement): boolean {
  return studContact(a, b) > 0 || studContact(b, a) > 0 || wheelOnPin(a, b) || wheelOnPin(b, a)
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
        if (holds(current, other)) {
          seen.add(other.id)
          stack.push(other)
        }
      }
    }
  }
  return components
}

/** Teeth reach about one stud past the gear's own studs. */
function inGearReach(gear: SharedPlacement, other: SharedPlacement): boolean {
  return occupiedCells(other).some(
    (cell) =>
      cell.y === gear.y && cell.x >= gear.x - 1 && cell.x <= gear.x + 2 && cell.z >= gear.z - 1 && cell.z <= gear.z + 2,
  )
}

function slopeUnder(piece: SharedPlacement, pieces: SharedPlacement[]): boolean {
  const footprint = footprintOffsets(piece)
  return pieces.some((other) => {
    if (partDef(other.part).kind !== 'slope') return false
    if (other.y + height(other) !== piece.y) return false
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

/** Two bricks high is the most two stacks may rise side by side with no tie. */
const MAX_UNTIED = 6

/** Unbroken vertical runs of bricks in one column. */
function runs(members: SharedPlacement[]): Array<[number, number]> {
  const out: Array<[number, number]> = []
  for (const piece of [...members].sort((left, right) => left.y - right.y)) {
    const last = out.at(-1)
    if (last && piece.y <= last[1]) last[1] = Math.max(last[1], piece.y + height(piece))
    else out.push([piece.y, piece.y + height(piece)])
  }
  return out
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
    return {
      key,
      members,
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
      // A tie would break the run, so two long touching runs are a loose seam.
      const seam = runs(a.members).some(([low, high]) =>
        runs(b.members).some(([bLow, bHigh]) => Math.min(high, bHigh) - Math.max(low, bLow) > MAX_UNTIED),
      )
      if (seam) {
        issues.push(issue(manualId, `Untied seam between stacks ${a.members[0].id} and ${b.members[0].id}; add a spanning brick`, step))
      }
    }
  }
  return issues
}

export function validatePieces(
  manualId: string,
  pieces: SharedPlacement[],
  options: { step?: number; owned?: OwnedSetQty[]; requireConnected?: boolean; standalone?: number } = {},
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
    for (const cell of occupiedCells(piece)) {
      const key = cellKey(cell)
      const prev = seen.get(key)
      if (prev && prev !== piece.id) {
        issues.push(issue(manualId, `Collision at ${key} between ${prev} and ${piece.id}`, options.step))
      }
      seen.set(key, piece.id)
    }
  }

  for (const piece of pieces) {
    const def = partDef(piece.part)
    if (def.kind === 'baseplate') continue
    if (slopeUnder(piece, pieces)) {
      issues.push(issue(manualId, `${piece.id} sits on a slope face`, options.step))
    }
    if (def.kind === 'wheel') {
      if (!pieces.some((other) => wheelOnPin(piece, other))) {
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
    if (def.kind === 'gear') {
      const crowd = pieces.find((other) => !['gear', 'baseplate'].includes(partDef(other.part).kind) && inGearReach(piece, other))
      if (crowd) issues.push(issue(manualId, `Gear ${piece.id} would rub on ${crowd.id}`, options.step))
    }
    const supported = piece.y === 0 || pieces.some((other) => studContact(other, piece) > 0)
    if (!supported) {
      issues.push(issue(manualId, `${piece.part} ${piece.id} is floating`, options.step))
    }
  }

  if (options.requireConnected && connectedComponentCount(pieces) !== (options.standalone ?? 1)) {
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
    const [part, color] = key.split(':')
    const stock = pool.get(part as SharedPlacement['part'])
    const limit = colorLimit(part as SharedPlacement['part'], color as SharedPlacement['color'], stock)
    if (stock && count > limit) {
      issues.push(issue(manualId, `Uses ${count}× ${key}, the sets hold ${limit}`))
    }
  }
  return issues
}

export function validateBuild(
  manualId: string,
  assemblies: SharedPlacement[][],
  completed: SharedPlacement[],
  owned: OwnedSetQty[] = defaultOwnedSets(),
  standalone = 1,
): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  assemblies.forEach((pieces, index) => {
    // Middle steps may lie loose on the table. The finished build may not.
    issues.push(...validatePieces(manualId, pieces, { step: index + 1, owned }))
  })
  issues.push(...validatePieces(manualId, completed, { owned, requireConnected: true, standalone }))
  issues.push(...validateInventoryBudget(manualId, completed, owned))
  return issues
}

/** Which sets a build still needs, given the sets on the shelf. Empty means ready. */
export function missingSets(pieces: SharedPlacement[], owned: OwnedSetQty[]): string[] {
  const short = (sets: OwnedSetQty[]) =>
    validateInventoryBudget('', pieces, sets).length +
    pieces.filter((piece) => !colorAllowedInPool(piece.part, piece.color, sets)).length
  let sets = owned
  let left = short(sets)
  const needs: string[] = []
  while (left > 0) {
    const options = OWNED_SET_CATALOG.map((set) => {
      const next = [...sets.filter((item) => item.id !== set.id), { id: set.id, qty: (sets.find((item) => item.id === set.id)?.qty ?? 0) + 1 }]
      return { set, next, left: short(next) }
    }).sort((a, b) => a.left - b.left)
    if (!options[0] || options[0].left >= left) return needs.length ? needs : ['More bricks']
    needs.push(options[0].set.name)
    sets = options[0].next
    left = options[0].left
  }
  return needs
}
