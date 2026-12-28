export type KitId = 'mega' | 'duplo' | 'little'

export type ColorId =
  | 'red'
  | 'orange'
  | 'yellow'
  | 'green'
  | 'lime'
  | 'teal'
  | 'blue'
  | 'darkBlue'
  | 'cyan'
  | 'purple'
  | 'pink'
  | 'white'
  | 'black'
  | 'brown'
  | 'tan'
  | 'darkGray'
  | 'lightGray'
  | 'clear'
  | 'lightYellow'
  | 'coral'
  | 'transBlue'
  | 'transClear'

export type PartShape =
  | 'brick'
  | 'plate'
  | 'slope'
  | 'round'
  | 'corner'
  | 'axle'
  | 'wheel'
  | 'baseplate'
  | 'window'
  | 'door'
  | 'gear'
  | 'car'
  | 'mega'

export interface KitInfo {
  id: KitId
  name: string
  shortName: string
  badge: string
  accent: string
  who: string
}

export interface PartDef {
  id: string
  kit: KitId
  name: string
  shape: PartShape
  /** Width in kit studs (X). */
  w: number
  /** Depth in kit studs (Y). */
  d: number
  /** Height in kit layers. Little-brick layers are plates (brick = 3). */
  h: number
  colors: ColorId[]
  /** Exact count when the listing or photo gives one. */
  count?: number
  notes?: string
}

export interface InventoryColor {
  id: ColorId
  name: string
  hex: string
  letter: string
}

export interface FindItem {
  partId: string
  color: ColorId
  count: number
}

export interface Placement {
  id: string
  partId: string
  color: ColorId
  x: number
  y: number
  z: number
  rot?: 0 | 90
}

export interface ManualStep {
  id: string
  speak: string
  find: FindItem[]
  /** Full assembly after this step, including earlier pieces. */
  place: Placement[]
  newIds: string[]
}

export interface Manual {
  id: string
  kit: KitId
  title: string
  subtitle: string
  coverPrompt: string
  scenePrompt: string
  celebrateSpeak: string
  steps: ManualStep[]
}

export interface MediaAsset {
  id: string
  kind: 'cover' | 'scene' | 'background' | 'celebration'
  path: string
  prompt: string
  manualId?: string
}

export interface MediaManifest {
  version: 1
  artRoot: string
  audioRoot: string
  assets: MediaAsset[]
}

export interface StickerRecord {
  manualId: string
  completedAt: string
}
