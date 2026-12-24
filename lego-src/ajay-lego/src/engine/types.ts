export type KitId = 'standard' | 'duplo' | 'megabloks'
export type Tier = 1 | 2 | 3
export type Rot = 0 | 90 | 180 | 270
export type ViewAngle = 0 | 1 | 2 | 3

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
  | 'duplo_car'
  | 'duplo_wheel'
  | 'duplo_baseplate'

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

export interface ColorDef {
  id: ColorId
  name: string
  hex: string
  top: string
  left: string
  right: string
  translucent?: boolean
}

export interface Placement {
  id: string
  part: PartId
  color: ColorId
  x: number
  y: number
  z: number
  rot?: Rot
}

export interface CombineOp {
  from: string
  onto: string
  dx: number
  dy: number
  dz: number
}

export interface ManualStep {
  n: number
  title: string
  speak: string
  assembly: string
  placements: Placement[]
  combine?: CombineOp
  checkpoint?: string
  view?: ViewAngle
  highlightLayer?: number
}

export interface TrophyDef {
  id: string
  name: string
  blurb: string
}

export interface Manual {
  id: string
  number: string
  title: string
  subtitle: string
  tier: Tier
  kit: KitId
  tags: string[]
  pieceCount: number
  steps: ManualStep[]
  trophy: TrophyDef
  coverPrompt: string
  celebrationPrompt: string
}

export interface InventoryItem {
  part: PartId
  count: number
  colors: ColorId[] | 'any-opaque' | 'translucent'
  notes: string
}

export interface Cell {
  x: number
  y: number
  z: number
}

export interface ScenePiece extends Placement {
  assembly: string
  isNew: boolean
}
