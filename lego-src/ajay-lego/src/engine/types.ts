export type {
  Cell,
  ColorId,
  KitId,
  PartDef,
  PartId,
  PartKind,
  Rot,
} from '../../../shared/types'

export type Tier = 1 | 2 | 3
export type ViewAngle = 0 | 1 | 2 | 3

export interface ColorDef {
  id: import('../../../shared/types').ColorId
  name: string
  hex: string
  top: string
  left: string
  right: string
  translucent?: boolean
}

export interface Placement {
  id: string
  part: import('../../../shared/types').PartId
  color: import('../../../shared/types').ColorId
  x: number
  y: number
  z: number
  rot?: import('../../../shared/types').Rot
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
  checkStuds?: boolean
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
  kit: import('../../../shared/types').KitId
  tags: string[]
  pieceCount: number
  steps: ManualStep[]
  trophy: TrophyDef
  coverPrompt: string
  celebrationPrompt: string
  /** Finished models that stand apart on purpose. Normally one. */
  standalone?: number
}

export interface InventoryItem {
  part: import('../../../shared/types').PartId
  count: number
  colors: import('../../../shared/types').ColorId[] | 'any-opaque' | 'translucent'
  notes: string
}

export interface ScenePiece extends Placement {
  assembly: string
  isNew: boolean
}
