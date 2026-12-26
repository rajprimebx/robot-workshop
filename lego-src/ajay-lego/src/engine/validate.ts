import { validateBuild, validatePieces, type ValidationIssue as SharedIssue } from '../../../shared/validate'
import { defaultOwnedSets } from '../../../shared/ownedSets'
import { resolveAssemblies } from './scene'
import type { Manual, Placement } from './types'

export interface ValidationIssue {
  manualId: string
  step?: number
  message: string
}

function completedPieces(manual: Manual): Placement[] {
  const assemblies = resolveAssemblies(manual, manual.steps.length)
  const world: Placement[] = []
  const roots = [...assemblies.entries()].filter(([, state]) => !state.combinedInto).map(([name]) => name)
  const preferred = roots.includes('main') ? 'main' : roots[0]
  for (const [name, state] of assemblies) {
    let dx = 0
    let dy = 0
    let dz = 0
    let cursor: string | undefined = name
    const guard = new Set<string>()
    while (cursor && assemblies.get(cursor)?.combinedInto) {
      if (guard.has(cursor)) break
      guard.add(cursor)
      const current = assemblies.get(cursor)
      if (!current) break
      dx += current.offset.dx
      dy += current.offset.dy
      dz += current.offset.dz
      cursor = current.combinedInto
    }
    if (preferred && (cursor ?? name) !== preferred && roots.length > 1) continue
    for (const piece of state.pieces) {
      world.push({ ...piece, x: piece.x + dx, y: piece.y + dy, z: piece.z + dz })
    }
  }
  return world
}

export function validateAssemblyPieces(manualId: string, step: number, pieces: Placement[]): ValidationIssue[] {
  return validatePieces(manualId, pieces, { step, owned: defaultOwnedSets(), requireConnected: true })
}

export function validateManual(manual: Manual): ValidationIssue[] {
  const issues: ValidationIssue[] = []
  const ids = new Set<string>()
  manual.steps.forEach((step, index) => {
    if (step.n !== index + 1) issues.push({ manualId: manual.id, step: step.n, message: 'Step numbers must be sequential' })
    if (!step.speak.trim()) issues.push({ manualId: manual.id, step: step.n, message: 'Spoken cue is empty' })
    for (const placement of step.placements) {
      if (ids.has(placement.id)) issues.push({ manualId: manual.id, step: step.n, message: `Duplicate placement id ${placement.id}` })
      ids.add(placement.id)
    }
    const assemblies = resolveAssemblies(manual, index + 1)
    const focus = assemblies.get(step.assembly)
    if (focus && !step.combine) {
      issues.push(
        ...validatePieces(manual.id, focus.pieces, {
          step: step.n,
          owned: defaultOwnedSets(),
          requireConnected: false,
        }),
      )
    }
    if (step.combine || index === manual.steps.length - 1) {
      const world = completedPieces({ ...manual, steps: manual.steps.slice(0, index + 1) })
      issues.push(
        ...validatePieces(manual.id, world, {
          step: step.n,
          owned: defaultOwnedSets(),
          requireConnected: index === manual.steps.length - 1,
          standalone: manual.standalone,
        }),
      )
    }
  })
  const completed = completedPieces(manual)
  issues.push(...validateBuild(manual.id, [completed], completed, defaultOwnedSets(), manual.standalone))
  return dedupe(issues)
}

function dedupe(issues: SharedIssue[]): ValidationIssue[] {
  const seen = new Set<string>()
  return issues.filter((item) => {
    const key = `${item.manualId}|${item.step ?? ''}|${item.message}`
    if (seen.has(key)) return false
    seen.add(key)
    return true
  })
}

export function validateCatalog(manuals: Manual[]): ValidationIssue[] {
  return manuals.flatMap((manual) => validateManual(manual))
}
