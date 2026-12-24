import { getPart } from '../data/inventory'
import type { ColorId, KitId, PartDef, Placement } from '../data/types'
import {
  KIT_SCALE,
  colorHex,
  isTranslucent,
  polygon,
  project,
  shade,
  type KitScale,
  type Point,
} from '../lib/iso'

interface BrickSvgProps {
  kit: KitId
  placements: Placement[]
  highlightIds?: string[]
  className?: string
  showArrows?: boolean
  framing?: 'scene' | 'icon'
}

interface DrawnPart {
  placement: Placement
  part: PartDef
  highlight: boolean
}

function sizeOf(part: PartDef, rot?: 0 | 90): { w: number; d: number } {
  return rot === 90 ? { w: part.d, d: part.w } : { w: part.w, d: part.d }
}

function corners(
  x: number,
  y: number,
  z: number,
  w: number,
  d: number,
  h: number,
  scale: KitScale,
) {
  const p = (px: number, py: number, pz: number) => project(px, py, pz, scale)
  return {
    t0: p(x, y, z + h),
    t1: p(x + w, y, z + h),
    t2: p(x + w, y + d, z + h),
    t3: p(x, y + d, z + h),
    b1: p(x + w, y, z),
    b2: p(x + w, y + d, z),
    b3: p(x, y + d, z),
  }
}

function Stud({
  x,
  y,
  z,
  scale,
  color,
  opacity,
}: {
  x: number
  y: number
  z: number
  scale: KitScale
  color: string
  opacity: number
}) {
  const top = project(x, y, z, scale)
  const rx = scale.stud * 0.28
  const ry = scale.studY * 0.28
  return (
    <g opacity={opacity}>
      <ellipse cx={top.x} cy={top.y + ry * 0.35} rx={rx} ry={ry * 0.72} fill={shade(color, -0.18)} />
      <ellipse cx={top.x} cy={top.y} rx={rx} ry={ry} fill={shade(color, 0.22)} />
      <ellipse cx={top.x - rx * 0.2} cy={top.y - ry * 0.15} rx={rx * 0.35} ry={ry * 0.28} fill={shade(color, 0.45)} />
    </g>
  )
}

function BoxFaces({
  pts,
  color,
  opacity,
  highlight,
}: {
  pts: ReturnType<typeof corners>
  color: string
  opacity: number
  highlight: boolean
}) {
  const stroke = highlight ? '#ffb703' : shade(color, -0.35)
  const strokeWidth = highlight ? 2.4 : 0.8
  return (
    <g opacity={opacity}>
      <polygon points={polygon([pts.t3, pts.t2, pts.b2, pts.b3])} fill={shade(color, -0.08)} stroke={stroke} strokeWidth={strokeWidth} />
      <polygon points={polygon([pts.t1, pts.t2, pts.b2, pts.b1])} fill={shade(color, -0.22)} stroke={stroke} strokeWidth={strokeWidth} />
      <polygon points={polygon([pts.t0, pts.t1, pts.t2, pts.t3])} fill={shade(color, 0.12)} stroke={stroke} strokeWidth={strokeWidth} />
    </g>
  )
}

function SlopePart({
  placement,
  part,
  scale,
  highlight,
}: {
  placement: Placement
  part: PartDef
  scale: KitScale
  highlight: boolean
}) {
  const { w, d } = sizeOf(part, placement.rot)
  const color = colorHex(placement.color)
  const opacity = isTranslucent(placement.color) ? 0.78 : 1
  const h = part.h
  const low = Math.max(1, h * 0.28)
  const p = (px: number, py: number, pz: number) => project(px, py, pz, scale)
  const backL = p(placement.x, placement.y, placement.z + h)
  const backR = p(placement.x + w, placement.y, placement.z + h)
  const frontR = p(placement.x + w, placement.y + d, placement.z + low)
  const frontL = p(placement.x, placement.y + d, placement.z + low)
  const baseR = p(placement.x + w, placement.y, placement.z)
  const baseFR = p(placement.x + w, placement.y + d, placement.z)
  const baseFL = p(placement.x, placement.y + d, placement.z)
  const stroke = highlight ? '#ffb703' : shade(color, -0.35)
  return (
    <g opacity={opacity}>
      <polygon points={polygon([frontL, frontR, baseFR, baseFL])} fill={shade(color, -0.08)} stroke={stroke} strokeWidth={highlight ? 2.4 : 0.8} />
      <polygon points={polygon([backR, frontR, baseFR, baseR])} fill={shade(color, -0.22)} stroke={stroke} strokeWidth={highlight ? 2.4 : 0.8} />
      <polygon points={polygon([backL, backR, frontR, frontL])} fill={shade(color, 0.16)} stroke={stroke} strokeWidth={highlight ? 2.4 : 0.8} />
    </g>
  )
}

function WheelPart({
  placement,
  scale,
  highlight,
}: {
  placement: Placement
  scale: KitScale
  highlight: boolean
}) {
  const center = project(placement.x, placement.y, placement.z + 0.8, scale)
  const rx = scale.stud * 0.55
  const ry = scale.studY * 0.95
  return (
    <g>
      <ellipse cx={center.x} cy={center.y} rx={rx} ry={ry} fill="#1a1a1a" stroke={highlight ? '#ffb703' : '#000'} strokeWidth={highlight ? 2.4 : 1} />
      <ellipse cx={center.x} cy={center.y} rx={rx * 0.45} ry={ry * 0.45} fill="#6b7280" />
      <ellipse cx={center.x} cy={center.y} rx={rx * 0.18} ry={ry * 0.18} fill="#d1d5db" />
    </g>
  )
}

function GearPart({
  placement,
  scale,
  highlight,
}: {
  placement: Placement
  scale: KitScale
  highlight: boolean
}) {
  const color = colorHex(placement.color)
  const cx = placement.x + 1.5
  const cy = placement.y + 1.5
  const center = project(cx, cy, placement.z + 0.55, scale)
  const teeth = 8
  const outer = scale.stud * 2.05
  const inner = scale.stud * 1.48
  const points: Point[] = []
  for (let i = 0; i < teeth * 2; i += 1) {
    const angle = (Math.PI * i) / teeth - Math.PI / 2
    const radius = i % 2 === 0 ? outer : inner
    points.push({
      x: center.x + Math.cos(angle) * radius,
      y: center.y + Math.sin(angle) * radius * 0.58,
    })
  }
  return (
    <g>
      <polygon points={polygon(points)} fill={shade(color, -0.05)} stroke={highlight ? '#ffb703' : shade(color, -0.35)} strokeWidth={highlight ? 2.6 : 1} />
      <ellipse cx={center.x} cy={center.y} rx={scale.stud * 0.42} ry={scale.studY * 0.42} fill={shade(color, 0.25)} />
      <ellipse cx={center.x} cy={center.y} rx={scale.stud * 0.18} ry={scale.studY * 0.18} fill="#f8fafc" />
    </g>
  )
}

function WindowOrDoor({
  placement,
  part,
  scale,
  highlight,
}: {
  placement: Placement
  part: PartDef
  scale: KitScale
  highlight: boolean
}) {
  const { w, d } = sizeOf(part, placement.rot)
  const color = colorHex(placement.color)
  const pts = corners(placement.x, placement.y, placement.z, w, d, part.h, scale)
  const mid = project(placement.x + w / 2, placement.y + d, placement.z + part.h * 0.55, scale)
  return (
    <g>
      <BoxFaces pts={pts} color={color} opacity={1} highlight={highlight} />
      {part.shape === 'window' ? (
        <g>
          <rect x={mid.x - 16} y={mid.y - 18} width={32} height={26} rx={3} fill="#f8fbff" stroke="#7aa2c7" strokeWidth={2} />
          <line x1={mid.x} y1={mid.y - 18} x2={mid.x} y2={mid.y + 8} stroke="#7aa2c7" strokeWidth={2} />
          <line x1={mid.x - 16} y1={mid.y - 5} x2={mid.x + 16} y2={mid.y - 5} stroke="#7aa2c7" strokeWidth={2} />
        </g>
      ) : (
        <rect x={mid.x - 10} y={mid.y - 8} width={20} height={28} rx={3} fill="#8b5a2b" stroke="#5c3b1e" strokeWidth={2} />
      )}
    </g>
  )
}

function CarPart({
  placement,
  scale,
  highlight,
}: {
  placement: Placement
  scale: KitScale
  highlight: boolean
}) {
  const color = colorHex(placement.color)
  const pts = corners(placement.x, placement.y, placement.z, 4, 6, 1, scale)
  const wheels = [
    [placement.x - 0.2, placement.y + 1.1],
    [placement.x + 4.1, placement.y + 1.1],
    [placement.x - 0.2, placement.y + 4.6],
    [placement.x + 4.1, placement.y + 4.6],
  ]
  return (
    <g>
      <BoxFaces pts={pts} color={color} opacity={1} highlight={highlight} />
      {wheels.map(([x, y], index) => (
        <WheelPart
          key={index}
          placement={{ ...placement, id: `${placement.id}-w${index}`, x, y, color: 'black' }}
          scale={scale}
          highlight={false}
        />
      ))}
    </g>
  )
}

function StandardPart({
  placement,
  part,
  scale,
  highlight,
}: {
  placement: Placement
  part: PartDef
  scale: KitScale
  highlight: boolean
}) {
  const { w, d } = sizeOf(part, placement.rot)
  const color = colorHex(placement.color)
  const opacity = isTranslucent(placement.color) ? 0.8 : 1
  const pts = corners(placement.x, placement.y, placement.z, w, d, part.h, scale)
  const studs: Array<{ x: number; y: number }> = []
  if (part.shape !== 'round') {
    const step = part.kit === 'little' ? 1 : 1
    for (let ix = 0; ix < w; ix += step) {
      for (let iy = 0; iy < d; iy += step) {
        if (part.shape === 'corner' && ix > 0 && iy > 0) continue
        studs.push({ x: placement.x + ix + 0.5, y: placement.y + iy + 0.5 })
      }
    }
  }
  return (
    <g>
      <BoxFaces pts={pts} color={color} opacity={opacity} highlight={highlight} />
      {part.shape === 'round' ? (
        <Stud x={placement.x + 0.5} y={placement.y + 0.5} z={placement.z + part.h} scale={scale} color={color} opacity={opacity} />
      ) : (
        studs.map((stud) => (
          <Stud
            key={`${stud.x}-${stud.y}`}
            x={stud.x}
            y={stud.y}
            z={placement.z + part.h}
            scale={scale}
            color={color}
            opacity={opacity}
          />
        ))
      )}
      {part.shape === 'axle' ? (
        <>
          <Stud x={placement.x - 0.15} y={placement.y + 0.7} z={placement.z + 0.4} scale={scale} color="#4b5563" opacity={1} />
          <Stud x={placement.x + w + 0.15} y={placement.y + 0.7} z={placement.z + 0.4} scale={scale} color="#4b5563" opacity={1} />
          <Stud x={placement.x - 0.15} y={placement.y + d - 0.7} z={placement.z + 0.4} scale={scale} color="#4b5563" opacity={1} />
          <Stud x={placement.x + w + 0.15} y={placement.y + d - 0.7} z={placement.z + 0.4} scale={scale} color="#4b5563" opacity={1} />
        </>
      ) : null}
    </g>
  )
}

function Arrow({ target, scale }: { target: Placement; scale: KitScale }) {
  const tip = project(target.x + 0.8, target.y + 0.8, target.z + 3.2, scale)
  return (
    <g className="place-arrow">
      <path
        d={`M ${tip.x} ${tip.y - 28} L ${tip.x} ${tip.y - 8}`}
        stroke="#ef6c00"
        strokeWidth="5"
        strokeLinecap="round"
      />
      <polygon points={`${tip.x - 8},${tip.y - 12} ${tip.x + 8},${tip.y - 12} ${tip.x},${tip.y}`} fill="#ef6c00" />
    </g>
  )
}

function renderPart(item: DrawnPart, scale: KitScale) {
  const { placement, part, highlight } = item
  if (part.shape === 'wheel') return <WheelPart placement={placement} scale={scale} highlight={highlight} />
  if (part.shape === 'gear') return <GearPart placement={placement} scale={scale} highlight={highlight} />
  if (part.shape === 'window' || part.shape === 'door') {
    return <WindowOrDoor placement={placement} part={part} scale={scale} highlight={highlight} />
  }
  if (part.shape === 'car') return <CarPart placement={placement} scale={scale} highlight={highlight} />
  if (part.shape === 'slope') return <SlopePart placement={placement} part={part} scale={scale} highlight={highlight} />
  return <StandardPart placement={placement} part={part} scale={scale} highlight={highlight} />
}

export function BrickSvg({
  kit,
  placements,
  highlightIds = [],
  className,
  showArrows = false,
  framing = 'scene',
}: BrickSvgProps) {
  const scale = KIT_SCALE[kit]
  const drawn: DrawnPart[] = placements
    .map((placement) => ({
      placement,
      part: getPart(placement.partId),
      highlight: highlightIds.includes(placement.id),
    }))
    .sort((a, b) => {
      const aKey = a.placement.x + a.placement.y + a.placement.z * 0.2
      const bKey = b.placement.x + b.placement.y + b.placement.z * 0.2
      return aKey - bKey
    })

  const focus = drawn.filter((item) => item.part.shape !== 'baseplate')
  const framed = focus.length ? focus : drawn
  const points = framed.flatMap(({ placement, part }) => {
    const { w, d } = sizeOf(part, placement.rot)
    const pad = framing === 'icon' ? 0.15 : focus.length ? 1.1 : 0.2
    return [
      project(placement.x - pad, placement.y - pad, placement.z + part.h, scale),
      project(placement.x + w + pad, placement.y + d + pad, placement.z, scale),
      project(placement.x + w + pad, placement.y - pad, placement.z + part.h, scale),
      project(placement.x - pad, placement.y + d + pad, placement.z, scale),
    ]
  })

  const xs = points.map((point) => point.x)
  const ys = points.map((point) => point.y)
  const marginX = framing === 'icon' ? 10 : 18
  const marginTop = framing === 'icon' ? 12 : 28
  const marginBottom = framing === 'icon' ? 8 : 16
  const minX = (xs.length ? Math.min(...xs) : -40) - marginX
  const maxX = (xs.length ? Math.max(...xs) : 40) + marginX
  const minY = (ys.length ? Math.min(...ys) : -40) - marginTop
  const maxY = (ys.length ? Math.max(...ys) : 40) + marginBottom
  const width = Math.max(120, maxX - minX)
  const height = Math.max(120, maxY - minY)

  return (
    <svg
      className={className}
      viewBox={`${minX} ${minY} ${width} ${height}`}
      role="img"
      aria-label="Brick building picture"
    >
      {drawn.map((item) => (
        <g key={item.placement.id} className={item.highlight ? 'brick-new' : undefined}>
          {renderPart(item, scale)}
        </g>
      ))}
      {showArrows
        ? drawn
            .filter((item) => item.highlight)
            .map((item) => <Arrow key={`arrow-${item.placement.id}`} target={item.placement} scale={scale} />)
        : null}
    </svg>
  )
}

export function PartIcon({
  partId,
  color,
  className,
}: {
  partId: string
  color: ColorId
  className?: string
}) {
  const part = getPart(partId)
  return (
    <BrickSvg
      kit={part.kit}
      className={className}
      framing="icon"
      placements={[{ id: 'icon', partId, color, x: 0, y: 0, z: 0 }]}
    />
  )
}
