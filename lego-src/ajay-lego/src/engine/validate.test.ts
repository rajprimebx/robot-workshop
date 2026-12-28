import { describe, expect, it } from 'vitest'
import { MANUALS } from '../data/manuals'
import { defaultOwnedSets } from '../../../shared/ownedSets'
import { findSwap } from '../../../shared/swaps'
import { completedScene, countPieces } from './scene'
import { validateCatalog, validateManual } from './validate'

describe('manual catalog', () => {
  it('includes at least seven expert manuals', () => {
    expect(MANUALS.length).toBeGreaterThanOrEqual(7)
  })

  it('keeps every manual physically buildable from the shared inventory', () => {
    const issues = validateCatalog(MANUALS)
    expect(issues, issues.map((issue) => `${issue.manualId} #${issue.step ?? '-'} ${issue.message}`).join('\n')).toEqual(
      [],
    )
  })

  it('matches advertised piece counts', () => {
    for (const manual of MANUALS) {
      expect(countPieces(manual)).toBe(manual.pieceCount)
      expect(validateManual(manual)).toEqual([])
    }
  })

  it('uses short spoken cues', () => {
    for (const manual of MANUALS) {
      for (const step of manual.steps) {
        expect(step.speak.split(/\s+/).length).toBeLessThanOrEqual(16)
      }
    }
  })
})

describe('swap cards', () => {
  it('never offers a solid 2x4 and keeps the finished build valid', () => {
    let offered = 0
    for (const manual of MANUALS) for (const step of manual.steps) {
      const swap = findSwap(step.placements, completedScene(manual), defaultOwnedSets(), manual.standalone)
      if (!swap) continue
      offered += 1
      expect(swap.to.some((piece) => piece.part === 'brick_2x4')).toBe(false)
    }
    expect(offered).toBeGreaterThan(20)
  })

  it('praises effort, never "smart"', () => {
    expect(JSON.stringify(MANUALS)).not.toMatch(/\bsmart|genius|clever\b/i)
  })
})
