import type { Scale } from '../../../shared/draw'

/** One layer is a plate for little bricks and a whole brick for the big kits. */
export const KIT_SCALE: Record<'mega' | 'duplo' | 'little', Scale> = {
  little: { sx: 16, sy: 9.1, ph: 7.4 },
  duplo: { sx: 18, sy: 10.2, ph: 24.8 },
  mega: { sx: 22, sy: 12.5, ph: 27 },
}
