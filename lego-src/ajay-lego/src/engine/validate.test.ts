import { describe, expect, it } from 'vitest'
import { MANUALS } from '../data/manuals'
import { countPieces } from './scene'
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
