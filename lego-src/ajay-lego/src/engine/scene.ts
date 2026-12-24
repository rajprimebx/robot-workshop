import { translatePlacement } from './geometry'
import type { Manual, Placement, ScenePiece } from './types'

interface AssemblyState {
  pieces: Placement[]
  combinedInto?: string
  offset: { dx: number; dy: number; dz: number }
}

function emptyState(): AssemblyState {
  return { pieces: [], offset: { dx: 0, dy: 0, dz: 0 } }
}

export function resolveAssemblies(manual: Manual, throughStep: number): Map<string, AssemblyState> {
  const assemblies = new Map<string, AssemblyState>()
  const limit = Math.max(0, Math.min(throughStep, manual.steps.length))
  for (let i = 0; i < limit; i += 1) {
    const step = manual.steps[i]
    if (!assemblies.has(step.assembly)) assemblies.set(step.assembly, emptyState())
    const current = assemblies.get(step.assembly)!
    current.pieces.push(...step.placements)
    if (step.combine) {
      if (!assemblies.has(step.combine.from)) assemblies.set(step.combine.from, emptyState())
      if (!assemblies.has(step.combine.onto)) assemblies.set(step.combine.onto, emptyState())
      const from = assemblies.get(step.combine.from)!
      from.combinedInto = step.combine.onto
      from.offset = { dx: step.combine.dx, dy: step.combine.dy, dz: step.combine.dz }
    }
  }
  return assemblies
}

function worldOffset(
  assemblies: Map<string, AssemblyState>,
  name: string,
): { dx: number; dy: number; dz: number } {
  let dx = 0
  let dy = 0
  let dz = 0
  let cursor: string | undefined = name
  const seen = new Set<string>()
  while (cursor) {
    if (seen.has(cursor)) break
    seen.add(cursor)
    const state = assemblies.get(cursor)
    if (!state?.combinedInto) break
    dx += state.offset.dx
    dy += state.offset.dy
    dz += state.offset.dz
    cursor = state.combinedInto
  }
  return { dx, dy, dz }
}

function rootAssembly(assemblies: Map<string, AssemblyState>, name: string): string {
  let cursor = name
  const seen = new Set<string>()
  while (true) {
    if (seen.has(cursor)) return cursor
    seen.add(cursor)
    const next = assemblies.get(cursor)?.combinedInto
    if (!next) return cursor
    cursor = next
  }
}

export function sceneForStep(manual: Manual, stepIndex: number, isolateAssembly = true): ScenePiece[] {
  const step = manual.steps[stepIndex]
  if (!step) return completedScene(manual)
  const assemblies = resolveAssemblies(manual, stepIndex + 1)
  const newIds = new Set(step.placements.map((p) => p.id))
  const focusRoot = rootAssembly(assemblies, step.assembly)
  const pieces: ScenePiece[] = []

  for (const [name, state] of assemblies) {
    const root = rootAssembly(assemblies, name)
    const showingCombine = Boolean(step.combine)
    if (isolateAssembly && showingCombine) {
      const onto = step.combine!.onto
      const from = step.combine!.from
      if (name !== onto && name !== from && root !== onto) continue
    } else if (isolateAssembly && root !== focusRoot && name !== step.assembly) {
      continue
    }
    const offset = worldOffset(assemblies, name)
    for (const placement of state.pieces) {
      const world = translatePlacement(placement, offset.dx, offset.dy, offset.dz)
      pieces.push({
        ...world,
        assembly: name,
        isNew: newIds.has(placement.id) || (step.combine?.from === name && stepIndex >= 0),
      })
    }
  }

  if (step.combine) {
    return pieces.map((piece) => ({
      ...piece,
      isNew: piece.assembly === step.combine?.from,
    }))
  }

  return pieces
}

export function completedScene(manual: Manual): ScenePiece[] {
  return sceneForStep(manual, manual.steps.length - 1, false).map((piece) => ({
    ...piece,
    isNew: false,
  }))
}

export function previousScene(manual: Manual, stepIndex: number): ScenePiece[] {
  if (stepIndex <= 0) return []
  return sceneForStep(manual, stepIndex - 1, true).map((piece) => ({ ...piece, isNew: false }))
}

export function allPlacements(manual: Manual): Placement[] {
  return completedScene(manual)
}

export function countPieces(manual: Manual): number {
  return manual.steps.reduce((sum, step) => sum + step.placements.length, 0)
}
