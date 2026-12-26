import { describe, expect, it } from 'vitest'
import { AJAY_ORDER, ajayPuzzle, isMilestone, nextLevel, priyaPuzzle, type Level } from './brickMath'

describe('Brick Math', () => {
  it('always has four different choices and exactly one right answer', () => {
    for (const kind of AJAY_ORDER) for (const level of [1, 2, 3] as Level[]) for (let i = 0; i < 400; i += 1) {
      const p = ajayPuzzle(kind, level)
      expect(p.choices, `${kind} ${level}`).toHaveLength(4)
      expect(new Set(p.choices).size).toBe(4)
      expect(p.choices).toContain(p.answer)
      const d = p.data
      if (kind === 'groups') expect(Number(p.answer)).toBe(d.groups! * d.each!)
      if (kind === 'plates') expect(Number(p.answer)).toBe(d.groups! * 3)
      if (kind === 'missing') expect(Number(p.answer) + d.part!).toBe(d.total)
      if (kind === 'fraction') {
        const [n, m] = p.answer.split('/').map(Number)
        expect(n / m).toBe(d.part! / d.total!)
        const same = p.choices.filter((c) => { const [x, y] = c.split('/').map(Number); return x / y === n / m })
        expect(same).toHaveLength(1)
      }
      expect(p.hint).not.toContain(`= ${p.answer}`)
    }
  })
  it('keeps Priya to short lines and one right picture', () => {
    for (const kind of ['count', 'pattern', 'taller'] as const) for (let i = 0; i < 400; i += 1) {
      const p = priyaPuzzle(kind)
      expect(p.speak.split(/\s+/).length).toBeLessThanOrEqual(8)
      expect(p.help.split(/\s+/).length).toBeLessThanOrEqual(8)
      expect(p.answer).toBeGreaterThanOrEqual(0)
      expect(new Set(p.choices.map((c) => c.join())).size).toBe(p.choices.length)
      if (kind === 'taller') expect(p.choices[p.answer].length).toBe(Math.max(...p.choices.map((c) => c.length)))
      if (kind === 'count') expect(p.speak).toContain(` ${p.choices[p.answer].length} `)
    }
  })
  it('places milestones but never after the last step, and moves levels gently', () => {
    expect([4, 8, 12].map((n) => isMilestone(n, 12))).toEqual([true, true, false])
    expect(nextLevel(2, 1, 0)).toEqual({ level: 3, streak: 0 })
    expect(nextLevel(1, 1, 2)).toEqual({ level: 1, streak: 0 })
    expect(nextLevel(2, 1, 1)).toEqual({ level: 2, streak: 0 })
  })
})
