import { AJAY_ORDER, nextLevel, type AjayKind, type Level } from '../../../shared/brickMath'

const KEY = 'ajay-brick-math-v1'

interface BrickMathState {
  on: boolean
  turn: number
  solved: Record<string, number[]>
  skill: Partial<Record<AjayKind, { level: Level; streak: number }>>
}

const START: BrickMathState = { on: true, turn: 0, solved: {}, skill: {} }

export function loadBrickMath(): BrickMathState {
  try {
    return { ...START, ...(JSON.parse(localStorage.getItem(KEY) ?? '{}') as Partial<BrickMathState>) }
  } catch {
    return START
  }
}

function save(next: BrickMathState) {
  try {
    localStorage.setItem(KEY, JSON.stringify(next))
  } catch {
    // Storage can be full or off. The build still works.
  }
}

export function setBrickMathOn(on: boolean) {
  save({ ...loadBrickMath(), on })
}

/** Which puzzle comes up next, and how hard. */
export function nextPuzzle(): { kind: AjayKind; level: Level } {
  const state = loadBrickMath()
  const kind = AJAY_ORDER[state.turn % AJAY_ORDER.length]
  return { kind, level: state.skill[kind]?.level ?? 2 }
}

export function isSolved(manualId: string, step: number): boolean {
  return (loadBrickMath().solved[manualId] ?? []).includes(step)
}

export function recordPuzzle(manualId: string, step: number, kind: AjayKind, misses: number) {
  const state = loadBrickMath()
  const now = state.skill[kind] ?? { level: 2 as Level, streak: 0 }
  save({
    ...state,
    turn: state.turn + 1,
    solved: { ...state.solved, [manualId]: [...(state.solved[manualId] ?? []), step] },
    skill: { ...state.skill, [kind]: nextLevel(now.level, now.streak, misses) },
  })
}

/** A fresh start on a build gets fresh puzzles. */
export function clearSolved(manualId: string) {
  const state = loadBrickMath()
  save({ ...state, solved: { ...state.solved, [manualId]: [] } })
}
