import { BRIO_DUPLO_GEARS, DUPLO_GEAR_PITCH_STUDS } from './brio-duplo-gears'
import { DUPLO_10459_BLUEY_HOUSE } from './duplo-10459-bluey-house'
import { MANNIDOO_1600 } from './mannidoo-1600'
import { MEGABLOKS_150 } from './megabloks-150'
import type { OwnedSetDef } from '../types'

export { BRIO_DUPLO_GEARS, DUPLO_10459_BLUEY_HOUSE, DUPLO_GEAR_PITCH_STUDS, MANNIDOO_1600, MEGABLOKS_150 }

export const OWNED_SET_CATALOG: OwnedSetDef[] = [
  MANNIDOO_1600,
  BRIO_DUPLO_GEARS,
  MEGABLOKS_150,
  DUPLO_10459_BLUEY_HOUSE,
]

export const OWNED_SET_BY_ID: Record<string, OwnedSetDef> = Object.fromEntries(
  OWNED_SET_CATALOG.map((set) => [set.id, set]),
)
