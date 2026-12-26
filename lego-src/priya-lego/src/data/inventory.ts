import { BRICK_HEX } from '../../../shared/draw'
import type { ColorId, InventoryColor, KitId, KitInfo, PartDef } from './types'

export const KITS: KitInfo[] = [
  {
    id: 'mega',
    name: 'Big Mega Bloks',
    shortName: 'Mega Bloks',
    badge: 'BIG',
    accent: '#e23b2f',
    who: 'Chunky First Builders blocks from the 150-piece bag.',
  },
  {
    id: 'duplo',
    name: 'DUPLO & Gears',
    shortName: 'DUPLO',
    badge: 'DUPLO',
    accent: '#f0b429',
    who: 'Table DUPLO bricks, windows, doors, car, and spinning gears. Anyone can use these.',
  },
  {
    id: 'little',
    name: 'Little Bricks',
    shortName: 'Little',
    badge: 'LITTLE',
    accent: '#1f7a4d',
    who: 'MANNIDOO 1,600-piece standard bricks. Priya can use these small blocks.',
  },
]

export const COLORS: Record<ColorId, InventoryColor> = {
  red: { id: 'red', name: 'Red', hex: BRICK_HEX.red, letter: 'R' },
  orange: { id: 'orange', name: 'Orange', hex: BRICK_HEX.orange, letter: 'O' },
  yellow: { id: 'yellow', name: 'Yellow', hex: BRICK_HEX.yellow, letter: 'Y' },
  green: { id: 'green', name: 'Green', hex: BRICK_HEX.green, letter: 'G' },
  lime: { id: 'lime', name: 'Lime', hex: BRICK_HEX.lime, letter: 'L' },
  teal: { id: 'teal', name: 'Teal', hex: BRICK_HEX.teal, letter: 'T' },
  blue: { id: 'blue', name: 'Blue', hex: BRICK_HEX.blue, letter: 'B' },
  darkBlue: { id: 'darkBlue', name: 'Dark Blue', hex: BRICK_HEX.dark_blue, letter: 'D' },
  cyan: { id: 'cyan', name: 'Light Blue', hex: BRICK_HEX.light_blue, letter: 'L' },
  purple: { id: 'purple', name: 'Purple', hex: BRICK_HEX.purple, letter: 'P' },
  pink: { id: 'pink', name: 'Pink', hex: BRICK_HEX.pink, letter: 'P' },
  white: { id: 'white', name: 'White', hex: BRICK_HEX.white, letter: 'W' },
  black: { id: 'black', name: 'Black', hex: BRICK_HEX.black, letter: 'B' },
  brown: { id: 'brown', name: 'Brown', hex: BRICK_HEX.brown, letter: 'B' },
  tan: { id: 'tan', name: 'Tan', hex: BRICK_HEX.tan, letter: 'T' },
  darkGray: { id: 'darkGray', name: 'Dark Gray', hex: BRICK_HEX.dark_gray, letter: 'G' },
  lightGray: { id: 'lightGray', name: 'Light Gray', hex: BRICK_HEX.light_gray, letter: 'G' },
  lightYellow: { id: 'lightYellow', name: 'Light Yellow', hex: BRICK_HEX.light_yellow, letter: 'Y' },
  coral: { id: 'coral', name: 'Orange Red', hex: BRICK_HEX.coral, letter: 'O' },
  clear: { id: 'clear', name: 'Clear', hex: BRICK_HEX.trans_clear, letter: 'C' },
  transBlue: { id: 'transBlue', name: 'Ice Blue', hex: BRICK_HEX.trans_blue, letter: 'B' },
  transClear: { id: 'transClear', name: 'Clear', hex: BRICK_HEX.trans_clear, letter: 'C' },
}

const LITTLE_COLORS: ColorId[] = [
  'white',
  'red',
  'green',
  'orange',
  'purple',
  'tan',
  'black',
  'darkGray',
  'pink',
  'lime',
  'blue',
  'yellow',
  'brown',
  'cyan',
  'lightGray',
  'darkBlue',
]

const MEGA_COLORS: ColorId[] = ['red', 'orange', 'yellow', 'teal', 'blue', 'lime']

const DUPLO_COLORS: ColorId[] = [
  'lightYellow',
  'coral',
  'red',
  'orange',
  'yellow',
  'green',
  'lime',
  'blue',
  'cyan',
  'pink',
  'white',
  'black',
  'brown',
  'tan',
  'lightGray',
]

function little(
  id: string,
  name: string,
  shape: PartDef['shape'],
  w: number,
  d: number,
  h: number,
  extra?: Partial<PartDef>,
): PartDef {
  return { id, kit: 'little', name, shape, w, d, h, colors: LITTLE_COLORS, ...extra }
}

export const PARTS: PartDef[] = [
  little('brick-2x2', '2x2 brick', 'brick', 2, 2, 3),
  little('brick-1x3', '1x3 brick', 'brick', 1, 3, 3),
  little('brick-1x2', '1x2 brick', 'brick', 1, 2, 3),
  little('slope-2x2', '2x2 slope', 'slope', 2, 2, 3),
  little('brick-1x4', '1x4 brick', 'brick', 1, 4, 3),
  little('brick-2x3', '2x3 brick', 'brick', 2, 3, 3),
  little('brick-2x2-corner', '2x2 corner brick', 'corner', 2, 2, 3),
  little('brick-1x1', '1x1 brick', 'brick', 1, 1, 3),
  little('round-1x1', '1x1 square plate', 'plate', 1, 1, 1),
  little('plate-1x1', '1x1 square plate', 'plate', 1, 1, 1),
  little('plate-2x2-corner', '2x2 corner plate', 'corner', 2, 2, 1),
  little('plate-2x2', '2x2 plate', 'plate', 2, 2, 1),
  little('slope-1x2', '1x2 slope', 'slope', 1, 2, 3),
  little('plate-1x3', '1x3 plate', 'plate', 1, 3, 1),
  little('plate-1x2', '1x2 plate', 'plate', 1, 2, 1),
  little('plate-1x4', '1x4 plate', 'plate', 1, 4, 1),
  little('brick-2x4-trans-set', '2x4 translucent brick', 'brick', 2, 4, 3, {
    colors: ['transBlue', 'cyan'],
    notes: 'Shown in the 18-shape standard set as a light-blue translucent 2x4.',
  }),
  little('plate-1x6', '1x6 plate', 'plate', 1, 6, 1),
  little('plate-1x8', '1x8 plate', 'plate', 1, 8, 1),
  little('axle-2x6', '2x6 axle plate', 'axle', 2, 6, 1, {
    colors: ['black'],
    count: 2,
  }),
  little('axle-2x4', '2x4 axle plate', 'axle', 2, 4, 1, {
    colors: ['black'],
    count: 8,
  }),
  little('axle-2x2', '2x2 axle plate', 'axle', 2, 2, 1, {
    colors: ['black'],
    count: 4,
  }),
  little('wheel', 'wheel', 'wheel', 1, 1, 2, {
    colors: ['black'],
    count: 32,
  }),
  little('brick-2x4-trans', '2x4 ice brick', 'brick', 2, 4, 3, {
    colors: ['transBlue', 'transClear'],
    count: 20,
    notes: 'Specialized mix of transparent blue and white/clear 2x4 bricks.',
  }),
  little('brick-2x2-trans', '2x2 ice brick', 'brick', 2, 2, 3, {
    colors: ['transBlue', 'transClear'],
    count: 40,
    notes: 'Specialized mix of transparent blue and white/clear 2x2 bricks.',
  }),
  little('baseplate-green', 'green 24x24 baseplate', 'baseplate', 24, 24, 1, {
    colors: ['green'],
    count: 1,
  }),
  little('baseplate-grey', 'grey 24x24 baseplate', 'baseplate', 24, 24, 1, {
    colors: ['lightGray'],
    count: 1,
  }),

  {
    id: 'mega-2x2',
    kit: 'mega',
    name: 'big square block',
    shape: 'mega',
    w: 2,
    d: 2,
    h: 1,
    colors: MEGA_COLORS,
  },
  {
    id: 'mega-2x4',
    kit: 'mega',
    name: 'big long block',
    shape: 'mega',
    w: 2,
    d: 4,
    h: 1,
    colors: MEGA_COLORS,
  },
  {
    id: 'mega-slope',
    kit: 'mega',
    name: 'big slope block',
    shape: 'slope',
    w: 2,
    d: 2,
    h: 1,
    colors: MEGA_COLORS,
  },

  {
    id: 'duplo-2x2',
    kit: 'duplo',
    name: 'DUPLO square brick',
    shape: 'brick',
    w: 2,
    d: 2,
    h: 1,
    colors: DUPLO_COLORS,
  },
  {
    id: 'duplo-2x4',
    kit: 'duplo',
    name: 'DUPLO long brick',
    shape: 'brick',
    w: 2,
    d: 4,
    h: 1,
    colors: DUPLO_COLORS,
  },
  {
    id: 'duplo-slope',
    kit: 'duplo',
    name: 'DUPLO roof slope',
    shape: 'slope',
    w: 4,
    d: 2,
    h: 1,
    colors: ['orange'],
  },
  {
    id: 'duplo-window',
    kit: 'duplo',
    name: 'DUPLO window wall',
    shape: 'window',
    w: 4,
    d: 2,
    h: 3,
    colors: ['yellow'],
  },
  {
    id: 'duplo-door',
    kit: 'duplo',
    name: 'DUPLO door wall',
    shape: 'door',
    w: 4,
    d: 2,
    h: 3,
    colors: ['yellow'],
  },
  {
    id: 'duplo-gear',
    kit: 'duplo',
    name: 'spinning gear',
    shape: 'gear',
    w: 2,
    d: 2,
    h: 1,
    colors: ['blue', 'green', 'orange', 'red'],
  },
  {
    id: 'duplo-car',
    kit: 'duplo',
    name: 'DUPLO car with yellow wheels',
    shape: 'car',
    w: 2,
    d: 6,
    h: 1,
    colors: ['red'],
  },
  {
    id: 'duplo-base-grey',
    kit: 'duplo',
    name: 'big grey DUPLO baseplate',
    shape: 'baseplate',
    w: 16,
    d: 16,
    h: 1,
    colors: ['lightGray'],
  },
  {
    id: 'duplo-base-green',
    kit: 'duplo',
    name: 'green DUPLO plate',
    shape: 'baseplate',
    w: 12,
    d: 12,
    h: 1,
    colors: ['green'],
  },
]

export const PART_BY_ID: Record<string, PartDef> = Object.fromEntries(
  PARTS.map((part) => [part.id, part]),
)

export function getPart(partId: string): PartDef {
  const part = PART_BY_ID[partId]
  if (!part) {
    throw new Error(`Unknown part: ${partId}`)
  }
  return part
}

export function partsForKit(kit: KitId): PartDef[] {
  return PARTS.filter((part) => part.kit === kit)
}

export const LITTLE_SET_SHAPE_COUNT = 18
export const LITTLE_SET_COLOR_COUNT = 16
export const MEGA_BAG_COUNT = 150
