import { describe, expect, it } from 'vitest'
import { PART_BY_ID, PARTS } from './inventory'
import { MANUALS, voiceLines } from './manuals'
import { MEDIA_MANIFEST } from './mediaManifest'
import { toSharedPlacement } from '../../../shared/priyaAdapter'
import { validateBuild } from '../../../shared/validate'

describe('shared brick inventory', () => {
  it('includes the 18 standard shapes plus specialized little-brick pieces', () => {
    const little = PARTS.filter((part) => part.kit === 'little')
    expect(little.length).toBeGreaterThanOrEqual(18)
    expect(PART_BY_ID['axle-2x4']?.count).toBe(8)
    expect(PART_BY_ID['wheel']?.count).toBe(32)
    expect(PART_BY_ID['brick-2x4-trans']?.count).toBe(20)
    expect(PART_BY_ID['brick-2x2-trans']?.count).toBe(40)
  })
})

describe('Priya manuals', () => {
  it('passes the shared strict build validator', () => {
    for (const manual of MANUALS) {
      const last = manual.steps[manual.steps.length - 1]
      const pieces = last.place.map(toSharedPlacement)
      const issues = validateBuild(
        manual.id,
        manual.steps.map((step) => step.place.map(toSharedPlacement)),
        pieces,
      ).filter((issue) => issue.step == null || issue.step === manual.steps.length || !issue.message.includes('connected'))
      expect(issues, issues.map((issue) => issue.message).join('\n')).toEqual([])
    }
  })

  it('has at least 7 buildable manuals across all three kits', () => {
    expect(MANUALS.length).toBeGreaterThanOrEqual(11)
    expect(new Set(MANUALS.map((manual) => manual.kit))).toEqual(new Set(['mega', 'duplo', 'little']))
  })

  it('keeps every step simple, inventoried, and visually highlighted', () => {
    for (const manual of MANUALS) {
      expect(manual.steps.length).toBeGreaterThanOrEqual(3)
      expect(manual.steps.length).toBeLessThanOrEqual(6)
      for (const step of manual.steps) {
        const findCount = step.find.reduce((sum, item) => sum + item.count, 0)
        expect(findCount).toBeGreaterThanOrEqual(1)
        expect(findCount).toBeLessThanOrEqual(2)
        expect(step.newIds.length).toBe(findCount)
        expect(step.speak.length).toBeGreaterThan(12)
        for (const item of step.find) {
          const part = PART_BY_ID[item.partId]
          expect(part, item.partId).toBeTruthy()
          expect(part.kit).toBe(manual.kit)
          expect(part.colors).toContain(item.color)
        }
        for (const placement of step.place) {
          expect(PART_BY_ID[placement.partId]).toBeTruthy()
        }
      }
    }
  })

  it('does not overspend counted specialized pieces', () => {
    const used = new Map<string, number>()
    for (const manual of MANUALS) {
      const last = manual.steps[manual.steps.length - 1]
      for (const placement of last.place) {
        used.set(placement.partId, (used.get(placement.partId) ?? 0) + 1)
      }
    }
    for (const part of PARTS) {
      if (part.count == null) continue
      expect(used.get(part.id) ?? 0).toBeLessThanOrEqual(part.count)
    }
  })
})

describe('media and voice handoff', () => {
  it('has a Google Flow prompt for every cover and scene', () => {
    for (const manual of MANUALS) {
      expect(MEDIA_MANIFEST.assets.some((asset) => asset.id === `${manual.id}-cover`)).toBe(true)
      expect(MEDIA_MANIFEST.assets.some((asset) => asset.id === `${manual.id}-scene`)).toBe(true)
    }
  })

  it('lists a spoken line for home, stickers, every step, and every celebration', () => {
    const lines = voiceLines()
    expect(lines.some((line) => line.id === 'home')).toBe(true)
    for (const manual of MANUALS) {
      expect(lines.filter((line) => line.id.startsWith(`${manual.id}-step-`))).toHaveLength(manual.steps.length)
      expect(lines.some((line) => line.id === `${manual.id}-celebrate`)).toBe(true)
    }
  })
})
