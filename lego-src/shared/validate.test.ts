import { describe, expect, it } from 'vitest'
import { axleSockets } from './geometry'
import { topologicalDepthSort } from './depthSort'
import { defaultOwnedSets } from './ownedSets'
import { DUPLO_GEAR_PITCH_STUDS } from './sets'
import { validateBuild, validatePieces } from './validate'
import type { SharedPlacement } from './types'

describe('shared owned-set validator', () => {
  it('rejects solid 2x4 bricks and half-stud coordinates', () => {
    const issues = validatePieces('demo', [
      { id: 'a', part: 'brick_2x4', color: 'red', x: 0, y: 0, z: 0 },
      { id: 'b', part: 'brick_2x2', color: 'blue', x: 0.5, y: 0, z: 2 },
    ])
    expect(issues.some((item) => item.message.includes('Solid 2×4'))).toBe(true)
    expect(issues.some((item) => item.message.includes('non-integer'))).toBe(true)
  })

  it('gives a 2x6 axle four wheel sockets and a 2x4 axle two short-end sockets', () => {
    expect(axleSockets({ id: 'long', part: 'axle_plate_2x6', color: 'black', x: 1, y: 0, z: 1 })).toHaveLength(4)
    expect(axleSockets({ id: 'short', part: 'axle_plate_2x4', color: 'black', x: 1, y: 0, z: 1 })).toHaveLength(2)
  })

  it('requires meshing gears to share height and pitch', () => {
    const issues = validatePieces('gears', [
      { id: 'g1', part: 'duplo_gear', color: 'blue', x: 0, y: 0, z: 0 },
      { id: 'g2', part: 'duplo_gear', color: 'red', x: DUPLO_GEAR_PITCH_STUDS, y: 1, z: 0 },
    ])
    expect(issues.some((item) => item.message.includes('same height'))).toBe(true)
  })

  it('accepts a simple connected 2x2 stack within one owned set', () => {
    const pieces: SharedPlacement[] = [
      { id: 'p1', part: 'brick_2x2', color: 'red', x: 0, y: 0, z: 0 },
      { id: 'p2', part: 'brick_2x2', color: 'blue', x: 0, y: 3, z: 0 },
    ]
    expect(validateBuild('stack', [pieces], pieces, defaultOwnedSets())).toEqual([])
  })
})

describe('topological depth sort', () => {
  it('draws a brick after the plate it sits on', () => {
    const plate: SharedPlacement = { id: 'plate', part: 'plate_1x8', color: 'black', x: 0, y: 0, z: 0 }
    const brick: SharedPlacement = { id: 'brick', part: 'brick_2x2', color: 'red', x: 0, y: 1, z: 0 }
    const sorted = topologicalDepthSort([brick, plate])
    expect(sorted.map((piece) => piece.id)).toEqual(['plate', 'brick'])
  })
})
