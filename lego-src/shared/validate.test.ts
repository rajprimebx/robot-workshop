import { describe, expect, it } from 'vitest'
import { axleSockets } from './geometry'
import { topologicalDepthSort } from './depthSort'
import { defaultOwnedSets } from './ownedSets'
import { DUPLO_GEAR_PITCH_STUDS } from './sets'
import { missingSets, validateBuild, validatePieces } from './validate'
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

describe('strict buildability', () => {
  const q = (id: string, part: SharedPlacement['part'], color: SharedPlacement['color'], x: number, y: number, z: number, rot: SharedPlacement['rot'] = 0): SharedPlacement => ({ id, part, color, x, y, z, rot })
  const bad: Record<string, SharedPlacement[]> = {
    'bricks that only touch side by side': [q('a', 'brick_2x2', 'red', 0, 0, 0), q('b', 'brick_2x2', 'blue', 2, 0, 0)],
    'two towers with no plate across': [q('a', 'brick_2x2', 'red', 0, 0, 0), q('b', 'brick_2x2', 'red', 0, 3, 0), q('c', 'brick_2x2', 'blue', 2, 0, 0), q('d', 'brick_2x2', 'blue', 2, 3, 0)],
    'three-high side by side stacks tied only on top': [...[1, 4, 7].flatMap((y) => [q(`a${y}`, 'brick_2x2', 'red', 0, y, 0), q(`b${y}`, 'brick_2x2', 'blue', 2, y, 0)]), q('base', 'baseplate_24x24', 'green', 0, 0, 0), q('top', 'plate_1x4', 'red', 0, 10, 0, 90)],
    'a wheel at the wrong height': [q('axle', 'axle_plate_2x4', 'black', 0, 0, 0), q('w', 'wheel', 'black', 0, 7, -1)],
    'a wheel inside a brick': [q('axle', 'axle_plate_2x4', 'black', 0, 0, 0), q('w', 'wheel', 'black', 0, 0, 4), q('p', 'plate_2x2', 'red', 0, 1, 2), q('x', 'brick_1x1', 'red', 0, 0, 4)],
    'a gear with nothing under it': [q('g1', 'duplo_gear', 'duplo_red', 0, 0, 0), q('g2', 'duplo_gear', 'duplo_blue', DUPLO_GEAR_PITCH_STUDS, 3, 0)],
    'gears the wrong distance apart': [q('t', 'duplo_baseplate', 'duplo_gray', 0, 0, 0), q('g1', 'duplo_gear', 'duplo_red', 2, 1, 2), q('g2', 'duplo_gear', 'duplo_blue', 5, 1, 2)],
    'a gear rubbing on a brick': [q('t', 'duplo_baseplate', 'duplo_gray', 0, 0, 0), q('g1', 'duplo_gear', 'duplo_red', 2, 1, 2), q('b', 'duplo_brick_2x2', 'duplo_blue', 4, 1, 2)],
    'a color that is not in the box': [q('a', 'brick_2x2', 'teal', 0, 0, 0)],
    'a small brick on a DUPLO plate': [q('t', 'duplo_baseplate', 'duplo_gray', 0, 0, 0), q('a', 'brick_1x1', 'red', 3, 1, 3)],
    'a piece on a slope': [q('s', 'slope_2x2', 'red', 0, 0, 0), q('p', 'plate_2x2', 'blue', 0, 3, 0)],
    'more light yellow bricks than the Bluey box has': [q('t', 'duplo_baseplate', 'duplo_gray', 0, 0, 0), ...[0, 2, 4].map((x) => q(`y${x}`, 'duplo_brick_2x4', 'light_yellow', x, 1, 0))],
  }
  for (const [name, pieces] of Object.entries(bad)) {
    it(`catches ${name}`, () => expect(validateBuild('bad', [pieces], pieces).length).toBeGreaterThan(0))
  }

  it('unlocks a build when its set is added', () => {
    const pieces = [q('a', 'duplo_brick_2x4', 'coral', 0, 0, 0)]
    const without = defaultOwnedSets().map((set) => (set.id === 'duplo-10459-bluey-house' ? { ...set, qty: 0 } : set))
    expect(missingSets(pieces, without)).toEqual(["LEGO DUPLO 10459 Bluey's Family House"])
    expect(missingSets(pieces, defaultOwnedSets())).toEqual([])
  })
})

describe('paint order', () => {
  it('keeps a front brick in front of a long low plate, both ways round', () => {
    const plate: SharedPlacement = { id: 'plate', part: 'plate_1x8', color: 'black', x: 2, y: 0, z: 0 }
    const back: SharedPlacement = { id: 'back', part: 'brick_2x2', color: 'red', x: 0, y: 0, z: 6 }
    const front: SharedPlacement = { id: 'front', part: 'brick_2x2', color: 'red', x: 3, y: 0, z: 0 }
    expect(topologicalDepthSort([front, plate, back]).map((piece) => piece.id)).toEqual(['back', 'plate', 'front'])
  })
})
