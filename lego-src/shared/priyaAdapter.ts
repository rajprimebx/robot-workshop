import type { ColorId, PartId, SharedPlacement } from './types'

const PART_MAP: Record<string, PartId> = {
  'brick-2x2': 'brick_2x2',
  'brick-1x3': 'brick_1x3',
  'brick-1x2': 'brick_1x2',
  'slope-2x2': 'slope_2x2',
  'brick-1x4': 'brick_1x4',
  'brick-2x3': 'brick_2x3',
  'brick-2x2-corner': 'brick_2x2_corner',
  'brick-1x1': 'brick_1x1',
  'round-1x1': 'plate_1x1',
  'plate-1x1': 'plate_1x1',
  'plate-2x2-corner': 'plate_2x2_corner',
  'plate-2x2': 'plate_2x2',
  'slope-1x2': 'slope_1x2',
  'plate-1x3': 'plate_1x3',
  'plate-1x2': 'plate_1x2',
  'plate-1x4': 'plate_1x4',
  'brick-2x4-trans-set': 'brick_2x4_trans',
  'plate-1x6': 'plate_1x6',
  'plate-1x8': 'plate_1x8',
  'axle-2x6': 'axle_plate_2x6',
  'axle-2x4': 'axle_plate_2x4',
  'axle-2x2': 'axle_plate_2x2',
  wheel: 'wheel',
  'brick-2x4-trans': 'brick_2x4_trans',
  'brick-2x2-trans': 'brick_2x2_trans',
  'baseplate-green': 'baseplate_24x24',
  'baseplate-grey': 'baseplate_24x24',
  'mega-2x2': 'mega_2x2',
  'mega-2x4': 'mega_2x4',
  'mega-slope': 'mega_slope',
  'duplo-2x2': 'duplo_brick_2x2',
  'duplo-2x4': 'duplo_brick_2x4',
  'duplo-slope': 'duplo_slope',
  'duplo-window': 'duplo_window',
  'duplo-door': 'duplo_door',
  'duplo-gear': 'duplo_gear',
  'duplo-car': 'duplo_car',
  'duplo-base-grey': 'duplo_baseplate',
  'duplo-base-green': 'duplo_baseplate_green',
}

const COLOR_MAP: Record<string, ColorId> = {
  red: 'red',
  orange: 'orange',
  yellow: 'yellow',
  green: 'green',
  lime: 'lime',
  teal: 'teal',
  blue: 'blue',
  darkBlue: 'dark_blue',
  cyan: 'cyan',
  purple: 'purple',
  pink: 'pink',
  white: 'white',
  black: 'black',
  brown: 'brown',
  tan: 'tan',
  darkGray: 'dark_gray',
  lightGray: 'light_gray',
  clear: 'trans_clear',
  transBlue: 'trans_blue',
  transClear: 'trans_clear',
}

export interface PriyaPlacement {
  id: string
  partId: string
  color: string
  x: number
  y: number
  z: number
  rot?: 0 | 90
}

export function toSharedPlacement(placement: PriyaPlacement): SharedPlacement {
  const part = PART_MAP[placement.partId]
  if (!part) throw new Error(`Unmapped Priya part ${placement.partId}`)
  // Priya stores height in z; shared validator uses y as height.
  return {
    id: placement.id,
    part,
    color: COLOR_MAP[placement.color] ?? 'red',
    x: placement.x,
    y: placement.z,
    z: placement.y,
    rot: placement.rot,
    h:
      placement.partId === 'duplo-window' || placement.partId === 'duplo-door'
        ? 2
        : placement.partId.startsWith('mega-') || placement.partId.startsWith('duplo-')
          ? 1
          : undefined,
  }
}
