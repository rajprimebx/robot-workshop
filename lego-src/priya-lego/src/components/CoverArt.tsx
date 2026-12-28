import type { Manual } from '../data/types'
import { BrickSvg } from './BrickSvg'

/** Always the real finished build, never decorated art, so it matches what she makes. */
export function CoverArt({ manual }: { manual: Manual }) {
  return (
    <div className="cover-fallback">
      <BrickSvg kit={manual.kit} placements={manual.steps[manual.steps.length - 1].place} />
    </div>
  )
}
