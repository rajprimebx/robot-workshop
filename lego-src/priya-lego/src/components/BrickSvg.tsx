import { drawScene } from '../../../shared/draw'
import { toSharedPlacement } from '../../../shared/priyaAdapter'
import { getPart } from '../data/inventory'
import type { ColorId, KitId, Placement } from '../data/types'
import { KIT_SCALE } from '../lib/iso'

interface BrickSvgProps {
  kit: KitId
  placements: Placement[]
  highlightIds?: string[]
  className?: string
  showArrows?: boolean
  /** Frame the picture as if these were here, so two pictures share one size. */
  frameOf?: Placement[]
}

export function BrickSvg({ kit, placements, highlightIds = [], className, showArrows = false, frameOf }: BrickSvgProps) {
  const newIds = new Set(highlightIds)
  const { drawn, frame: own } = drawScene(placements.map(toSharedPlacement), KIT_SCALE[kit], { newIds })
  const frame = frameOf ? drawScene(frameOf.map(toSharedPlacement), KIT_SCALE[kit]).frame : own
  const lift = showArrows ? 34 : 0
  return (
    <svg className={className} viewBox={`${frame.x} ${frame.y - lift} ${frame.w} ${frame.h + lift}`} role="img" aria-label="Brick building picture">
      {drawn.map((piece) => (
        <g key={piece.id}>
          {piece.shapes.map((shape, i) => (
            <path key={i} d={shape.d} fill={shape.fill} stroke={shape.stroke} strokeWidth={shape.sw} strokeLinejoin="round" opacity={shape.opacity} />
          ))}
        </g>
      ))}
      {showArrows
        ? drawn.filter((piece) => newIds.has(piece.id)).map(({ id, tip }) => (
            <g key={`arrow-${id}`} className="place-arrow">
              <path d={`M${tip.x - 2.5} ${tip.y - 30}h5v14h6l-8.5 14l-8.5 -14h6z`} fill="#ef6c00" stroke="#fff" strokeWidth="1.2" />
            </g>
          ))
        : null}
    </svg>
  )
}

export function PartIcon({ partId, color, className }: { partId: string; color: ColorId; className?: string }) {
  return <BrickSvg kit={getPart(partId).kit} className={className} placements={[{ id: 'icon', partId, color, x: 0, y: 0, z: 0 }]} />
}
