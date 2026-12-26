import { battleMech } from './battleMech'
import { castleDragon } from './castleDragon'
import { cityGarageBridge } from './cityGarageBridge'
import { crystalCitadel } from './crystalCitadel'
import { duploGearTrain } from './duploGearTrain'
import { iceCrystalRocket } from './iceCrystalRocket'
import { loveSculpture } from './loveSculpture'
import { mirrorButterfly } from './mirrorButterfly'
import { monsterTruck } from './monsterTruck'
import { turboRaceCar } from './turboRaceCar'
import { windowHouse } from './windowHouse'
import type { Manual } from '../../engine/types'

export const MANUALS: Manual[] = [
  turboRaceCar(),
  iceCrystalRocket(),
  monsterTruck(),
  battleMech(),
  cityGarageBridge(),
  loveSculpture(),
  crystalCitadel(),
  duploGearTrain(),
  mirrorButterfly(),
  castleDragon(),
  windowHouse(),
]

export function getManual(id: string): Manual | undefined {
  return MANUALS.find((manual) => manual.id === id)
}

export const TIER_LABEL: Record<Manual['tier'], string> = {
  1: 'Advanced Builder',
  2: 'Master Builder',
  3: 'Architect Challenge',
}
