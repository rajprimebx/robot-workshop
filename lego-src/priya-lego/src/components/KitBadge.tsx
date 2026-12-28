import { BrickSvg } from './BrickSvg'
import type { ColorId, KitId } from '../data/types'

const SAMPLE: Record<KitId, { partId: string; color: ColorId }> = {
  mega: { partId: 'mega-2x2', color: 'red' },
  duplo: { partId: 'duplo-gear', color: 'green' },
  little: { partId: 'brick-2x2', color: 'blue' },
}

const SIZE: Record<KitId, number> = { mega: 62, duplo: 54, little: 34 }

/** The kit is shown by a real piece from its box: big block, gear, little brick. */
export function KitBadge({ kit }: { kit: KitId }) {
  return (
    <span className="kit-badge" role="img" aria-label={kit === 'mega' ? 'Big blocks' : kit === 'duplo' ? 'Table bricks and gears' : 'Little bricks'}>
      <span style={{ width: SIZE[kit], height: SIZE[kit] }}>
        <BrickSvg kit={kit} placements={[{ id: 'badge', x: 0, y: 0, z: 0, ...SAMPLE[kit] }]} />
      </span>
    </span>
  )
}
