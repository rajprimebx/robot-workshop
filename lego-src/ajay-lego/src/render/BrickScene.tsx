import { drawScene } from '../../../shared/draw'
import type { Placement, ScenePiece, ViewAngle } from '../engine/types'
import { rotatePlacement, sceneSpan, SCALE } from './isoMath'

interface BrickSceneProps {
  pieces: ScenePiece[] | Placement[]
  view?: ViewAngle
  maxLayer?: number
  showArrows?: boolean
  /** Fade old pieces so the new ones show through. */
  xray?: boolean
  className?: string
}

export function BrickScene({ pieces, view = 0, maxLayer, showArrows = false, xray = false, className }: BrickSceneProps) {
  const raw = pieces as Placement[]
  const span = sceneSpan(raw)
  const shown = raw
    .map((piece) => rotatePlacement(piece, view, span))
    .filter((piece) => maxLayer == null || piece.y < maxLayer)
  const newIds = new Set((pieces as ScenePiece[]).filter((piece) => piece.isNew).map((piece) => piece.id))
  const { drawn, frame } = drawScene(shown, SCALE, { newIds, xray })
  const lift = showArrows ? 26 : 0

  return (
    <svg className={className} viewBox={`${frame.x} ${frame.y - lift} ${frame.w} ${frame.h + lift}`} role="img" aria-label="Brick picture">
      {drawn.map((piece) => (
        <g key={piece.id}>
          {piece.shapes.map((shape, i) => (
            <path key={i} d={shape.d} fill={shape.fill} stroke={shape.stroke} strokeWidth={shape.sw} strokeLinejoin="round" opacity={shape.opacity} />
          ))}
        </g>
      ))}
      {showArrows &&
        drawn.filter((piece) => newIds.has(piece.id)).map(({ id, tip }) => (
          <path key={`arrow-${id}`} d={`M${tip.x - 1.3} ${tip.y - 20}h2.6v10h4l-5.3 9l-5.3 -9h4z`} fill="#1d5fbf" stroke="#fff" strokeWidth="0.8" />
        ))}
    </svg>
  )
}

export function PartIcon({ part, color }: { part: Placement['part']; color: Placement['color'] }) {
  return <BrickScene pieces={[{ id: 'icon', part, color, x: 0, y: 0, z: 0 }]} className="part-icon" />
}
