import { COLORS } from '../data/colors'
import { partDef } from '../data/parts'
import { rotatedSize } from '../engine/geometry'
import type { Placement, ScenePiece, ViewAngle } from '../engine/types'
import { iso, PH, rotatePlacement, sceneSpan, SX, SY, topologicalDepthSort, topStuds } from './isoMath'

interface BrickSceneProps {
  pieces: ScenePiece[] | Placement[]
  view?: ViewAngle
  maxLayer?: number
  showArrows?: boolean
  className?: string
  frame?: 'all' | 'model'
}

function poly(points: Array<{ x: number; y: number }>): string {
  return points.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
}

function shadeFor(colorId: Placement['color']) {
  return COLORS[colorId]
}

function BrickShape({
  piece,
  highlight,
}: {
  piece: Placement
  highlight: boolean
}) {
  const def = partDef(piece.part)
  const color = shadeFor(piece.color)
  const { w, d } = rotatedSize(piece.part, piece.rot)
  const y0 = piece.y
  const y1 = piece.y + def.h
  const opacity = color.translucent ? 0.72 : 1
  const stroke = highlight ? '#f5c518' : 'rgba(0,0,0,0.28)'
  const sw = highlight ? 2.2 : 0.7

  if (def.kind === 'wheel' || def.kind === 'gear') {
    const c = iso(piece.x + 0.5, piece.y + def.h * 0.45, piece.z + 0.5)
    const rx = def.kind === 'gear' ? 16 : 13
    const ry = def.kind === 'gear' ? 16 : 13
    return (
      <g opacity={opacity}>
        <ellipse cx={c.x} cy={c.y} rx={rx} ry={ry} fill={color.hex} stroke={stroke} strokeWidth={sw} />
        <ellipse cx={c.x} cy={c.y} rx={rx * 0.38} ry={ry * 0.38} fill="#111" />
        {def.kind === 'gear' &&
          Array.from({ length: 8 }, (_, i) => {
            const a = (Math.PI * 2 * i) / 8
            return (
              <rect
                key={i}
                x={c.x + Math.cos(a) * 14 - 2.5}
                y={c.y + Math.sin(a) * 14 - 2.5}
                width="5"
                height="5"
                fill={color.top}
              />
            )
          })}
      </g>
    )
  }

  const x0 = piece.x
  const z0 = piece.z
  const x1 = piece.x + w
  const z1 = piece.z + d

  const top = [iso(x0, y1, z0), iso(x1, y1, z0), iso(x1, y1, z1), iso(x0, y1, z1)]
  const left = [iso(x0, y0, z1), iso(x1, y0, z1), iso(x1, y1, z1), iso(x0, y1, z1)]
  const right = [iso(x1, y0, z0), iso(x1, y0, z1), iso(x1, y1, z1), iso(x1, y1, z0)]

  let topPoints = top
  if (def.lShape) {
    const cells = [
      [x0, z0],
      [x0 + 1, z0],
      [x0, z0 + 1],
    ]
    return (
      <g opacity={opacity}>
        {cells.map(([cx, cz]) => {
          const cellTop = [iso(cx, y1, cz), iso(cx + 1, y1, cz), iso(cx + 1, y1, cz + 1), iso(cx, y1, cz + 1)]
          const cellLeft = [iso(cx, y0, cz + 1), iso(cx + 1, y0, cz + 1), iso(cx + 1, y1, cz + 1), iso(cx, y1, cz + 1)]
          const cellRight = [iso(cx + 1, y0, cz), iso(cx + 1, y0, cz + 1), iso(cx + 1, y1, cz + 1), iso(cx + 1, y1, cz)]
          return (
            <g key={`${cx}-${cz}`}>
              <polygon points={poly(cellLeft)} fill={color.left} stroke={stroke} strokeWidth={sw} />
              <polygon points={poly(cellRight)} fill={color.right} stroke={stroke} strokeWidth={sw} />
              <polygon points={poly(cellTop)} fill={color.top} stroke={stroke} strokeWidth={sw} />
            </g>
          )
        })}
      </g>
    )
  }
  if (def.kind === 'slope') {
    const high = iso(x0, y1, z1)
    const lowA = iso(x0, y0 + 1, z0)
    const lowB = iso(x1, y0 + 1, z0)
    const highB = iso(x1, y1, z1)
    topPoints = [lowA, lowB, highB, high]
  }

  return (
    <g opacity={opacity}>
      <polygon points={poly(left)} fill={color.left} stroke={stroke} strokeWidth={sw} />
      <polygon points={poly(right)} fill={color.right} stroke={stroke} strokeWidth={sw} />
      <polygon points={poly(topPoints)} fill={color.top} stroke={stroke} strokeWidth={sw} />
      {topStuds(piece).map((stud) => {
        const p = iso(stud.x, y1, stud.z)
        return (
          <g key={`${stud.x}-${stud.z}`}>
            <ellipse cx={p.x} cy={p.y} rx={SX * 0.28} ry={SY * 0.28} fill={color.hex} stroke="rgba(0,0,0,0.18)" strokeWidth="0.6" />
            <ellipse cx={p.x - 1} cy={p.y - 1} rx={SX * 0.12} ry={SY * 0.1} fill="rgba(255,255,255,0.35)" />
          </g>
        )
      })}
    </g>
  )
}

export function BrickScene({
  pieces,
  view = 0,
  maxLayer,
  showArrows = false,
  className,
  frame = 'all',
}: BrickSceneProps) {
  const raw = pieces as Placement[]
  const span = sceneSpan(raw)
  const rotated = raw
    .map((piece) => rotatePlacement(piece, view, span))
    .filter((piece) => (maxLayer == null ? true : piece.y < maxLayer))
  const bases = rotated.filter((piece) => partDef(piece.part).kind === 'baseplate')
  const rest = topologicalDepthSort(rotated.filter((piece) => partDef(piece.part).kind !== 'baseplate'))
  const ordered = [...bases, ...rest]

  const framed = frame === 'model'
    ? rotated.filter((piece) => partDef(piece.part).kind !== 'baseplate')
    : rotated
  const boundPieces = framed.length > 0 ? framed : rotated
  const projected = boundPieces.flatMap((piece) => {
    const def = partDef(piece.part)
    const { w, d } = rotatedSize(piece.part, piece.rot)
    return [
      iso(piece.x, piece.y, piece.z),
      iso(piece.x + w, piece.y + def.h, piece.z + d),
      iso(piece.x, piece.y + def.h, piece.z),
      iso(piece.x + w, piece.y, piece.z + d),
    ]
  })

  const minX = Math.min(...projected.map((p) => p.x), 0) - 28
  const maxX = Math.max(...projected.map((p) => p.x), 40) + 28
  const minY = Math.min(...projected.map((p) => p.y), 0) - 36
  const maxY = Math.max(...projected.map((p) => p.y), 40) + 28
  const width = Math.max(120, maxX - minX)
  const height = Math.max(120, maxY - minY)

  return (
    <svg
      className={className}
      viewBox={`${minX} ${minY} ${width} ${height}`}
      role="img"
      aria-label="Brick assembly diagram"
    >
      <rect x={minX} y={minY} width={width} height={height} fill="#f7f4ee" />
      {ordered.map((piece) => {
        const scene = piece as ScenePiece
        const highlight = Boolean(scene.isNew)
        const def = partDef(piece.part)
        const { w, d } = rotatedSize(piece.part, piece.rot)
        const tip = iso(piece.x + w / 2, piece.y + def.h + 2.4, piece.z + d / 2)
        return (
          <g key={piece.id}>
            <BrickShape piece={piece} highlight={highlight} />
            {showArrows && highlight && (
              <g>
                <line
                  x1={tip.x}
                  y1={tip.y - 16}
                  x2={tip.x}
                  y2={tip.y - 2}
                  stroke="#1d5fbf"
                  strokeWidth="2.4"
                />
                <polygon
                  points={`${tip.x - 5},${tip.y - 6} ${tip.x + 5},${tip.y - 6} ${tip.x},${tip.y + 1}`}
                  fill="#1d5fbf"
                />
              </g>
            )}
          </g>
        )
      })}
    </svg>
  )
}

export function PartIcon({ part, color }: { part: Placement['part']; color: Placement['color'] }) {
  return (
    <BrickScene
      pieces={[{ id: 'icon', part, color, x: 0, y: 0, z: 0 }]}
      className="part-icon"
    />
  )
}

void PH
