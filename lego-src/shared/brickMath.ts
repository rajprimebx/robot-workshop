/**
 * Brick Math: short puzzles made from real brick facts.
 * A puzzle opens the next few steps. It never traps a child:
 * first miss = picture hint, second miss = worked answer to tap.
 */
export type Rng = () => number
export type Level = 1 | 2 | 3

export type AjayKind = 'groups' | 'fraction' | 'missing' | 'plates' | 'pattern'

export interface AjayPuzzle {
  kind: AjayKind
  ask: string
  hint: string
  worked: string
  choices: string[]
  answer: string
  /** Numbers or colors the picture is drawn from. */
  data: { groups?: number; each?: number; total?: number; part?: number; colors?: string[] }
}

const pick = (rng: Rng, lo: number, hi: number) => lo + Math.floor(rng() * (hi - lo + 1))

function shuffle<T>(rng: Rng, items: T[]): T[] {
  const out = [...items]
  for (let i = out.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rng() * (i + 1))
    ;[out[i], out[j]] = [out[j], out[i]]
  }
  return out
}

/** Four different whole-number choices, close to the answer, never below 1. */
function near(rng: Rng, answer: number, likely: number[]): string[] {
  const set = new Set<number>([answer])
  for (const value of [...likely, answer + 1, answer - 1, answer + 2, answer + 3]) {
    if (set.size === 4) break
    if (value >= 1) set.add(value)
  }
  return shuffle(rng, [...set]).map(String)
}

export const AJAY_ORDER: AjayKind[] = ['groups', 'plates', 'fraction', 'missing', 'pattern']

export function ajayPuzzle(kind: AjayKind, level: Level, rng: Rng = Math.random): AjayPuzzle {
  if (kind === 'groups') {
    const each = level === 1 ? 2 : level === 2 ? 4 : [4, 6][pick(rng, 0, 1)]
    const groups = level === 1 ? pick(rng, 2, 5) : level === 2 ? pick(rng, 3, 5) : pick(rng, 3, 6)
    const total = each * groups
    const count = Array.from({ length: groups }, (_, i) => each * (i + 1))
    return {
      kind,
      ask: `${groups} bricks. ${each} studs on each. How many studs?`,
      hint: `Count by ${each}s: ${count.slice(0, Math.min(2, groups - 1)).join(', ')}…`,
      worked: `${count.join(', ')}. ${groups} × ${each} = ${total}`,
      choices: near(rng, total, [total + each, total - each, groups + each]),
      answer: String(total),
      data: { groups, each, total },
    }
  }
  if (kind === 'plates') {
    const groups = level === 1 ? pick(rng, 1, 2) : level === 2 ? pick(rng, 2, 4) : pick(rng, 4, 6)
    const total = groups * 3
    return {
      kind,
      ask: `3 plates are as tall as 1 brick. How many plates match ${groups} ${groups === 1 ? 'brick' : 'bricks'}?`,
      hint: groups === 1 ? 'Stack plates until the tops line up.' : 'Add 3 plates for every brick.',
      worked: `${Array.from({ length: groups }, () => 3).join(' + ')} = ${total}`,
      choices: near(rng, total, [total + 3, total - 3, groups + 3]),
      answer: String(total),
      data: { groups, each: 3, total },
    }
  }
  if (kind === 'fraction') {
    if (level === 3) {
      const [part, answer] = ([[2, '1/4'], [4, '1/2'], [6, '3/4']] as const)[pick(rng, 0, 2)]
      return {
        kind,
        ask: `${part}/8 of this plate is yellow. Which fraction is the same?`,
        hint: 'Look at it in pairs of studs. There are 4 pairs.',
        worked: `${part}/8 = ${answer}`,
        choices: shuffle(rng, ['1/4', '1/2', '3/4', '1/3']),
        answer,
        data: { total: 8, part },
      }
    }
    const total = level === 1 ? 4 : 8
    const part = pick(rng, 1, total - 1)
    const others = shuffle(rng, Array.from({ length: total }, (_, i) => i + 1).filter((n) => n !== part)).slice(0, 3)
    return {
      kind,
      ask: 'What part of this plate is covered in yellow?',
      hint: `The bottom number is all the studs: ${total}. Now count the yellow ones.`,
      worked: `${part} yellow out of ${total} studs = ${part}/${total}`,
      choices: shuffle(rng, [part, ...others]).map((n) => `${n}/${total}`),
      answer: `${part}/${total}`,
      data: { total, part },
    }
  }
  if (kind === 'missing') {
    const total = level === 1 ? 6 : level === 2 ? pick(rng, 8, 12) : pick(rng, 13, 18)
    const part = pick(rng, level === 3 ? 6 : 2, total - 2)
    const rest = total - part
    return {
      kind,
      ask: `The wall is ${total} studs long. ${part} are built. How many more?`,
      hint: `Start at ${part}. Count up to ${total}.`,
      worked: `${part} + ${rest} = ${total}`,
      choices: near(rng, rest, [rest + 1, rest - 1, part]),
      answer: String(rest),
      data: { total, part },
    }
  }
  const [a, b, c] = shuffle(rng, ['red', 'blue', 'yellow', 'green']).slice(0, 3)
  const unit = level === 1 ? [a, b] : level === 2 ? [a, a, b] : [a, b, b, c]
  const length = unit.length * 2 + pick(rng, 0, unit.length - 1)
  const colors = Array.from({ length }, (_, i) => unit[i % unit.length])
  return {
    kind: 'pattern',
    ask: 'Which color brick comes next?',
    hint: 'Say the colors out loud. Find the part that repeats.',
    worked: `The part that repeats is ${unit.join(', ')}. Next is ${unit[length % unit.length]}.`,
    choices: shuffle(rng, ['red', 'blue', 'yellow', 'green']),
    answer: unit[length % unit.length],
    data: { colors },
  }
}

export interface PriyaPuzzle {
  kind: 'count' | 'pattern' | 'taller'
  speak: string
  help: string
  /** Picture row shown on top. */
  show: string[]
  /** Each choice is a stack of brick colors. */
  choices: string[][]
  answer: number
}

const PRIYA_COLORS = ['red', 'blue', 'yellow', 'teal', 'orange']

export function priyaPuzzle(kind: PriyaPuzzle['kind'], rng: Rng = Math.random): PriyaPuzzle {
  const [a, b] = shuffle(rng, PRIYA_COLORS)
  if (kind === 'pattern') {
    const unit = rng() < 0.5 ? [a, b] : [a, a, b]
    const length = unit.length * 2 + pick(rng, 0, unit.length - 1)
    const next = unit[length % unit.length]
    const choices = shuffle(rng, [[a], [b]])
    return {
      kind,
      speak: 'What comes next?',
      help: 'Say the colors with me. Tap this one.',
      show: Array.from({ length }, (_, i) => unit[i % unit.length]),
      choices,
      answer: choices.findIndex((choice) => choice[0] === next),
    }
  }
  if (kind === 'taller') {
    const heights = shuffle(rng, [2, 3, 4, 5]).slice(0, 2)
    const choices = heights.map((h, i) => Array.from({ length: h }, () => (i === 0 ? a : b)))
    return {
      kind,
      speak: 'Which tower is taller?',
      help: 'This one goes up higher. Tap it.',
      show: [],
      choices,
      answer: heights[0] > heights[1] ? 0 : 1,
    }
  }
  const n = pick(rng, 2, 5)
  const options = shuffle(rng, [n, ...shuffle(rng, [1, 2, 3, 4, 5, 6].filter((x) => x !== n)).slice(0, 2)])
  return {
    kind: 'count',
    speak: `Which one has ${n} bricks?`,
    help: `Let's count. This one has ${n}.`,
    show: [],
    choices: options.map((count) => Array.from({ length: count }, () => a)),
    answer: options.indexOf(n),
  }
}

/** Steps 4, 8, 12… end in a puzzle, but never the last step. */
export function isMilestone(stepNumber: number, totalSteps: number, every = 4): boolean {
  return stepNumber % every === 0 && stepNumber < totalSteps
}

/** Up after two first-try answers in a row, down after a worked answer. */
export function nextLevel(level: Level, streak: number, misses: number): { level: Level; streak: number } {
  if (misses >= 2) return { level: Math.max(1, level - 1) as Level, streak: 0 }
  if (misses > 0) return { level, streak: 0 }
  if (streak + 1 >= 2) return { level: Math.min(3, level + 1) as Level, streak: 0 }
  return { level, streak: streak + 1 }
}
