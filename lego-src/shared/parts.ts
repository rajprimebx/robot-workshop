import type { PartDef, PartId } from './types'

export const PARTS: Record<PartId, PartDef> = {
  brick_1x1: { id: 'brick_1x1', name: 'Brick 1×1', kit: 'standard', kind: 'brick', w: 1, d: 1, h: 3 },
  brick_1x2: { id: 'brick_1x2', name: 'Brick 1×2', kit: 'standard', kind: 'brick', w: 1, d: 2, h: 3 },
  brick_1x3: { id: 'brick_1x3', name: 'Brick 1×3', kit: 'standard', kind: 'brick', w: 1, d: 3, h: 3 },
  brick_1x4: { id: 'brick_1x4', name: 'Brick 1×4', kit: 'standard', kind: 'brick', w: 1, d: 4, h: 3 },
  brick_2x2: { id: 'brick_2x2', name: 'Brick 2×2', kit: 'standard', kind: 'brick', w: 2, d: 2, h: 3 },
  brick_2x3: { id: 'brick_2x3', name: 'Brick 2×3', kit: 'standard', kind: 'brick', w: 2, d: 3, h: 3 },
  brick_2x4: { id: 'brick_2x4', name: 'Brick 2×4', kit: 'standard', kind: 'brick', w: 2, d: 4, h: 3 },
  brick_2x2_corner: { id: 'brick_2x2_corner', name: 'Corner brick 2×2', kit: 'standard', kind: 'corner', w: 2, d: 2, h: 3, lShape: true },
  slope_1x2: { id: 'slope_1x2', name: 'Slope 1×2', kit: 'standard', kind: 'slope', w: 1, d: 2, h: 3 },
  slope_2x2: { id: 'slope_2x2', name: 'Slope 2×2', kit: 'standard', kind: 'slope', w: 2, d: 2, h: 3 },
  plate_1x1: { id: 'plate_1x1', name: 'Square plate 1×1', kit: 'standard', kind: 'plate', w: 1, d: 1, h: 1 },
  plate_1x1_round: { id: 'plate_1x1_round', name: 'Square plate 1×1', kit: 'standard', kind: 'plate', w: 1, d: 1, h: 1 },
  plate_1x2: { id: 'plate_1x2', name: 'Plate 1×2', kit: 'standard', kind: 'plate', w: 1, d: 2, h: 1 },
  plate_1x3: { id: 'plate_1x3', name: 'Plate 1×3', kit: 'standard', kind: 'plate', w: 1, d: 3, h: 1 },
  plate_1x4: { id: 'plate_1x4', name: 'Plate 1×4', kit: 'standard', kind: 'plate', w: 1, d: 4, h: 1 },
  plate_1x6: { id: 'plate_1x6', name: 'Plate 1×6', kit: 'standard', kind: 'plate', w: 1, d: 6, h: 1 },
  plate_1x8: { id: 'plate_1x8', name: 'Plate 1×8', kit: 'standard', kind: 'plate', w: 1, d: 8, h: 1 },
  plate_2x2: { id: 'plate_2x2', name: 'Plate 2×2', kit: 'standard', kind: 'plate', w: 2, d: 2, h: 1 },
  plate_2x2_corner: { id: 'plate_2x2_corner', name: 'Corner plate 2×2', kit: 'standard', kind: 'corner', w: 2, d: 2, h: 1, lShape: true },
  brick_2x4_trans: { id: 'brick_2x4_trans', name: 'Trans brick 2×4', kit: 'standard', kind: 'brick', w: 2, d: 4, h: 3, translucent: true },
  brick_2x2_trans: { id: 'brick_2x2_trans', name: 'Trans brick 2×2', kit: 'standard', kind: 'brick', w: 2, d: 2, h: 3, translucent: true },
  axle_plate_2x2: { id: 'axle_plate_2x2', name: 'Axle plate 2×2', kit: 'standard', kind: 'axle', w: 2, d: 2, h: 1 },
  axle_plate_2x4: { id: 'axle_plate_2x4', name: 'Axle plate 2×4', kit: 'standard', kind: 'axle', w: 2, d: 4, h: 1 },
  axle_plate_2x6: { id: 'axle_plate_2x6', name: 'Axle plate 2×6', kit: 'standard', kind: 'axle', w: 2, d: 6, h: 1 },
  wheel: { id: 'wheel', name: 'Wheel', kit: 'standard', kind: 'wheel', w: 1, d: 1, h: 2 },
  baseplate_24x24: { id: 'baseplate_24x24', name: 'Baseplate 24×24', kit: 'standard', kind: 'baseplate', w: 24, d: 24, h: 1 },
  duplo_brick_1x2: { id: 'duplo_brick_1x2', name: 'DUPLO brick 1×2', kit: 'duplo', kind: 'brick', w: 1, d: 2, h: 3 },
  duplo_brick_2x2: { id: 'duplo_brick_2x2', name: 'DUPLO brick 2×2', kit: 'duplo', kind: 'brick', w: 2, d: 2, h: 3 },
  duplo_brick_2x3: { id: 'duplo_brick_2x3', name: 'DUPLO brick 2×3', kit: 'duplo', kind: 'brick', w: 2, d: 3, h: 3 },
  duplo_brick_2x4: { id: 'duplo_brick_2x4', name: 'DUPLO brick 2×4', kit: 'duplo', kind: 'brick', w: 2, d: 4, h: 3 },
  duplo_plate_2x4: { id: 'duplo_plate_2x4', name: 'DUPLO plate 2×4', kit: 'duplo', kind: 'plate', w: 2, d: 4, h: 1 },
  duplo_gear: { id: 'duplo_gear', name: 'Spinning gear', kit: 'duplo', kind: 'gear', w: 2, d: 2, h: 1 },
  duplo_window: { id: 'duplo_window', name: 'DUPLO window wall', kit: 'duplo', kind: 'window', w: 2, d: 4, h: 6 },
  duplo_door: { id: 'duplo_door', name: 'DUPLO door wall', kit: 'duplo', kind: 'door', w: 2, d: 4, h: 6 },
  duplo_slope: { id: 'duplo_slope', name: 'DUPLO roof slope', kit: 'duplo', kind: 'slope', w: 2, d: 4, h: 3 },
  duplo_car: { id: 'duplo_car', name: 'DUPLO car base', kit: 'duplo', kind: 'car', w: 4, d: 6, h: 2 },
  duplo_wheel: { id: 'duplo_wheel', name: 'DUPLO wheel', kit: 'duplo', kind: 'wheel', w: 1, d: 1, h: 2 },
  duplo_baseplate: { id: 'duplo_baseplate', name: 'DUPLO baseplate', kit: 'duplo', kind: 'baseplate', w: 16, d: 16, h: 1 },
  duplo_baseplate_green: { id: 'duplo_baseplate_green', name: 'Green DUPLO plate', kit: 'duplo', kind: 'baseplate', w: 12, d: 12, h: 1 },
  mega_2x2: { id: 'mega_2x2', name: 'Big square block', kit: 'megabloks', kind: 'mega', w: 2, d: 2, h: 3 },
  mega_2x4: { id: 'mega_2x4', name: 'Big long block', kit: 'megabloks', kind: 'mega', w: 2, d: 4, h: 3 },
  mega_slope: { id: 'mega_slope', name: 'Big slope block', kit: 'megabloks', kind: 'slope', w: 2, d: 2, h: 3 },
}

export function partDef(id: PartId): PartDef {
  return PARTS[id]
}

export function canonicalPart(id: PartId): PartId {
  return id === 'plate_1x1_round' ? 'plate_1x1' : id
}
