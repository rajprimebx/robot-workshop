import { colorAllowed, INVENTORY_BY_PART } from '../data/inventory'
import { partDef } from '../data/parts'
import {
  axleSockets,
  cellKey,
  occupiedCells,
  rotatedSize,
  studCells,
} from './geometry'
import { resolveAssemblies } from './scene'
import type { Manual, Placement, Tier } from './types'

export interface ValidationIssue {
  manualId: string
  step?: number
  message: string
}

const TIER_STEPS: Record<Tier, { min: number; max: number }> = {
  1: { min: 12, max: 16 },
  2: { min: 18, max: 24 },
  3: { min: 25, max: 45 },
}

function occupancyMap(pieces: Placement[]): Map<string, string> {
  const map = new Map<string, string>()
  for (const piece of pieces) {
    if (partDef(piece.part).kind === 'wheel') continue
    for (const cell of occupiedCells(piece)) {
      map.set(cellKey(cell), piece.id)
    }
  }
  return map
}

function studSet(pieces: Placement[]): Set<string> {
  const set = new Set<string>()
  for (const piece of pieces) {
    for (const cell of studCells(piece)) set.add(cellKey(cell))
  }
  return set
}

function hasBaseSupport(piece: Placement, pieces: Placement[]): boolean {
  const base = pieces.find((p) => partDef(p.part).kind === 'baseplate')
  if (!base) return piece.y === 0
  const { w, d } = rotatedSize(base.part, base.rot)
  const { w: pw, d: pd } = rotatedSize(piece.part, piece.rot)
  const onPlate =
    piece.x >= base.x &&
    piece.z >= base.z &&
    piece.x + pw <= base.x + w &&
    piece.z + pd <= base.z + d
  return piece.y === base.y + partDef(base.part).h && onPlate
}

function wheelSupported(wheel: Placement, pieces: Placement[]): boolean {
  for (const piece of pieces) {
    for (const socket of axleSockets(piece)) {
      if (socket.x === wheel.x && socket.z === wheel.z) return true
    }
  }
  return false
}

function gearSupported(gear: Placement, pieces: Placement[], studs: Set<string>): boolean {
  const below = [
    { x: gear.x, y: gear.y, z: gear.z },
    { x: gear.x + 1, y: gear.y, z: gear.z },
    { x: gear.x, y: gear.y, z: gear.z + 1 },
    { x: gear.x + 1, y: gear.y, z: gear.z + 1 },
  ]
  if (below.some((cell) => studs.has(cellKey(cell)))) return true
  return pieces.some(
    (piece) =>
      partDef(piece.part).kind === 'gear' &&
      piece.id !== gear.id &&
      Math.abs(piece.x - gear.x) + Math.abs(piece.z - gear.z) === 2 &&
      piece.y === gear.y,
  )
}

export function validateAssemblyPieces(
  manualId: string,
  step: number,
  pieces: Placement[],
): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const occupied = occupancyMap(pieces)
  const seen = new Map<string, string>()
  for (const piece of pieces) {
    if (partDef(piece.part).kind === 'wheel') continue
    for (const cell of occupiedCells(piece)) {
      const key = cellKey(cell)
      const prev = seen.get(key)
      if (prev && prev !== piece.id) {
        issues.push({
          manualId,
          step,
          message: `Collision at ${key} between ${prev} and ${piece.id}`,
        })
      }
      seen.set(key, piece.id)
    }
  }

  const studs = studSet(pieces)
  for (const piece of pieces) {
    const def = partDef(piece.part)
    if (def.kind === 'baseplate') continue
    if (def.kind === 'wheel') {
      const duploOk =
        piece.part === 'duplo_wheel' &&
        (piece.y === 0 ||
          hasBaseSupport(piece, pieces) ||
          pieces.some((other) => other.part === 'duplo_car'))
      if (!duploOk && !wheelSupported(piece, pieces)) {
        issues.push({
          manualId,
          step,
          message: `Wheel ${piece.id} is not seated on an axle socket`,
        })
      }
      continue
    }
    if (def.kind === 'gear') {
      const onTable = piece.y === 0 || hasBaseSupport(piece, pieces)
      if (!gearSupported(piece, pieces, studs) && !onTable) {
        issues.push({
          manualId,
          step,
          message: `Gear ${piece.id} has no stud or mesh support`,
        })
      }
      continue
    }

    const footprint = occupiedCells(piece).filter((cell) => cell.y === piece.y)
    const supported = footprint.some((cell) => {
      if (hasBaseSupport(piece, pieces) || piece.y === 0) return true
      return studs.has(cellKey({ x: cell.x, y: piece.y, z: cell.z }))
    })
    if (!supported) {
      issues.push({
        manualId,
        step,
        message: `${piece.part} ${piece.id} at (${piece.x},${piece.y},${piece.z}) has no clutch support`,
      })
    }
  }

  void occupied
  return issues
}

export function validateManual(manual: Manual): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const range = TIER_STEPS[manual.tier]
  if (manual.steps.length < range.min || manual.steps.length > range.max) {
    issues.push({
      manualId: manual.id,
      message: `Tier ${manual.tier} needs ${range.min}-${range.max} steps, found ${manual.steps.length}`,
    })
  }

  const ids = new Set<string>()
  const usage = new Map<string, number>()

  manual.steps.forEach((step, index) => {
    if (step.n !== index + 1) {
      issues.push({ manualId: manual.id, step: step.n, message: 'Step numbers must be sequential' })
    }
    if (!step.speak.trim() || step.speak.split(/\s+/).length > 16) {
      issues.push({
        manualId: manual.id,
        step: step.n,
        message: `Spoken cue must be one short sentence: "${step.speak}"`,
      })
    }
    if (step.placements.length === 0 && !step.combine) {
      issues.push({ manualId: manual.id, step: step.n, message: 'Step has no placements or combine' })
    }
    if (step.placements.length > 8) {
      issues.push({
        manualId: manual.id,
        step: step.n,
        message: `Step adds ${step.placements.length} pieces; keep visual load readable`,
      })
    }

    for (const placement of step.placements) {
      if (ids.has(placement.id)) {
        issues.push({
          manualId: manual.id,
          step: step.n,
          message: `Duplicate placement id ${placement.id}`,
        })
      }
      ids.add(placement.id)
      usage.set(placement.part, (usage.get(placement.part) ?? 0) + 1)
      if (!INVENTORY_BY_PART[placement.part]) {
        issues.push({
          manualId: manual.id,
          step: step.n,
          message: `Unknown or uninventoried part ${placement.part}`,
        })
      } else if (!colorAllowed(placement.part, placement.color)) {
        issues.push({
          manualId: manual.id,
          step: step.n,
          message: `Color ${placement.color} is not available for ${placement.part}`,
        })
      }
      const kit = partDef(placement.part).kit
      if (manual.kit === 'standard' && kit !== 'standard') {
        issues.push({
          manualId: manual.id,
          step: step.n,
          message: `Standard manual uses ${placement.part}`,
        })
      }
      if (manual.kit === 'duplo' && kit !== 'duplo') {
        issues.push({
          manualId: manual.id,
          step: step.n,
          message: `DUPLO manual uses ${placement.part}`,
        })
      }
    }

    const assemblies = resolveAssemblies(manual, index + 1)
    const focus = assemblies.get(step.assembly)
    if (focus) {
      issues.push(...validateAssemblyPieces(manual.id, step.n, focus.pieces))
    }
    if (step.combine) {
      const world: Placement[] = []
      const onto = step.combine.onto
      for (const [name, state] of assemblies) {
        let dx = 0
        let dy = 0
        let dz = 0
        let cursor: string | undefined = name
        const guard = new Set<string>()
        let root = name
        while (cursor && assemblies.get(cursor)?.combinedInto) {
          if (guard.has(cursor)) break
          guard.add(cursor)
          const current = assemblies.get(cursor)
          if (!current) break
          dx += current.offset.dx
          dy += current.offset.dy
          dz += current.offset.dz
          cursor = current.combinedInto
          root = cursor ?? root
        }
        if (name !== onto && root !== onto) continue
        for (const piece of state.pieces) {
          world.push({ ...piece, x: piece.x + dx, y: piece.y + dy, z: piece.z + dz })
        }
      }
      issues.push(...validateAssemblyPieces(manual.id, step.n, world))
    }
  })

  for (const [part, count] of usage) {
    const available = INVENTORY_BY_PART[part]?.count ?? 0
    if (count > available) {
      issues.push({
        manualId: manual.id,
        message: `Uses ${count}× ${part}, inventory has ${available}`,
      })
    }
  }

  return issues
}

export function validateCatalog(manuals: Manual[]): ValidationIssue[] {
  return manuals.flatMap((manual) => validateManual(manual))
}
