import type { OwnedSetDef } from '../types'

export const MEGABLOKS_150: OwnedSetDef = {
  id: 'megabloks-150',
  name: 'Mega Bloks First Builders 150',
  defaultQty: 1,
  parts: [
    { part: 'mega_2x2', count: 80, colors: ['red', 'orange', 'yellow', 'teal', 'blue', 'green', 'pink'], perColorCap: 20 },
    { part: 'mega_2x4', count: 40, colors: ['red', 'orange', 'yellow', 'teal', 'blue', 'green', 'pink'], perColorCap: 12 },
    { part: 'mega_slope', count: 30, colors: ['red', 'orange', 'yellow', 'teal', 'blue', 'green', 'pink'], perColorCap: 8 },
  ],
}
