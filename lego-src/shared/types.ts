export type KitId = 'standard' | 'duplo' | 'megabloks'
export type Rot = 0 | 90 | 180 | 270

export type ColorId =
  | 'white'
  | 'black'
  | 'dark_gray'
  | 'light_gray'
  | 'red'
  | 'orange'
  | 'yellow'
  | 'lime'
  | 'green'
  | 'dark_green'
  | 'blue'
  | 'dark_blue'
  | 'light_blue'
  | 'cyan'
  | 'pink'
  | 'purple'
  | 'brown'
  | 'tan'
  | 'teal'
  | 'light_yellow'
  | 'coral'
  | 'trans_blue'
  | 'trans_clear'
  | 'duplo_red'
  | 'duplo_blue'
  | 'duplo_yellow'
  | 'duplo_green'
  | 'duplo_orange'
  | 'duplo_white'
  | 'duplo_black'
  | 'duplo_gray'

export type PartId =
  | 'brick_1x1'
  | 'brick_1x2'
  | 'brick_1x3'
  | 'brick_1x4'
  | 'brick_2x2'
  | 'brick_2x3'
  | 'brick_2x4'
  | 'brick_2x2_corner'
  | 'slope_1x2'
  | 'slope_2x2'
  | 'plate_1x1'
  | 'plate_1x1_round'
  | 'plate_1x2'
  | 'plate_1x3'
  | 'plate_1x4'
  | 'plate_1x6'
  | 'plate_1x8'
  | 'plate_2x2'
  | 'plate_2x2_corner'
  | 'brick_2x4_trans'
  | 'brick_2x2_trans'
  | 'axle_plate_2x2'
  | 'axle_plate_2x4'
  | 'axle_plate_2x6'
  | 'wheel'
  | 'baseplate_24x24'
  | 'duplo_brick_1x2'
  | 'duplo_brick_2x2'
  | 'duplo_brick_2x3'
  | 'duplo_brick_2x4'
  | 'duplo_plate_2x4'
  | 'duplo_gear'
  | 'duplo_window'
  | 'duplo_door'
  | 'duplo_slope'
  | 'duplo_car'
  | 'duplo_wheel'
  | 'duplo_baseplate'
  | 'duplo_baseplate_green'
  | 'mega_2x2'
  | 'mega_2x4'
  | 'mega_slope'

export type PartKind =
  | 'brick'
  | 'plate'
  | 'slope'
  | 'corner'
  | 'round'
  | 'axle'
  | 'wheel'
  | 'baseplate'
  | 'gear'
  | 'window'
  | 'door'
  | 'car'
  | 'mega'

export interface PartDef {
  id: PartId
  name: string
  kit: KitId
  kind: PartKind
  w: number
  d: number
  h: number
  translucent?: boolean
  lShape?: boolean
}

export interface Cell {
  x: number
  y: number
  z: number
}

export interface SharedPlacement {
  id: string
  part: PartId
  color: ColorId
  x: number
  y: number
  z: number
  rot?: Rot
  /** Optional height override for kit-layer coordinates. */
  h?: number
}

export interface SetPartStock {
  part: PartId
  count: number
  colors: ColorId[] | 'any-opaque' | 'translucent'
  /** Max pieces of one color for this part in a single box. */
  perColorCap?: number
}

export interface OwnedSetDef {
  id: string
  name: string
  defaultQty: number
  parts: SetPartStock[]
}

export interface OwnedSetQty {
  id: string
  qty: number
}

export interface ValidationIssue {
  manualId: string
  step?: number
  message: string
}
