import { depthSortBoxes, pieceBoxes, type Box } from './depthSort'
import { footprintOffsets, rotatedSize } from './geometry'
import { partDef } from './parts'
import type { ColorId, SharedPlacement } from './types'

/**
 * One drawing engine for both apps. Every shape here is drawn from the real
 * pieces: flat ten-tooth gears, slopes with studs on top, all-black wheels on
 * pins, L corner bricks, aqua and clear see-through bricks. No decoration.
 */

/** Screen size of one stud (sx, sy) and one layer (ph). */
export interface Scale {
  sx: number
  sy: number
  ph: number
}

export interface Shape {
  d: string
  fill: string
  stroke?: string
  sw?: number
  opacity?: number
}

export interface DrawnPiece {
  id: string
  shapes: Shape[]
  /** Spot above the piece for the arrow. */
  tip: { x: number; y: number }
}

type P3 = [number, number, number]
interface Pt {
  x: number
  y: number
}

/** Matched by eye to the family's bricks. */
export const BRICK_HEX: Record<ColorId, string> = {
  white: '#f3f1ea',
  black: '#1f1f21',
  dark_gray: '#54575c',
  light_gray: '#a9adb2',
  red: '#d3202a',
  orange: '#f58220',
  yellow: '#fbc916',
  lime: '#b4cc22',
  green: '#12813f',
  dark_green: '#0f5f30',
  blue: '#1556ad',
  dark_blue: '#1d3a72',
  light_blue: '#4aa3dc',
  cyan: '#4aa3dc',
  pink: '#ee9ad2',
  purple: '#43249b',
  brown: '#5b2c18',
  tan: '#dfc07d',
  teal: '#2f9d92',
  light_yellow: '#fbe06a',
  coral: '#ea5a2c',
  trans_blue: '#35bfdc',
  trans_clear: '#e3eef2',
  duplo_red: '#cf2027',
  duplo_blue: '#1656b4',
  duplo_yellow: '#fbd02e',
  duplo_green: '#1d8a45',
  duplo_orange: '#f0692a',
  duplo_white: '#f3f1ea',
  duplo_black: '#1f1f21',
  duplo_gray: '#a3a4a4',
}

export function tint(hex: string, amount: number): string {
  const num = Number.parseInt(hex.slice(1), 16)
  const mix = (channel: number) => {
    const next = amount >= 0 ? channel + (255 - channel) * amount : channel * (1 + amount)
    return Math.max(0, Math.min(255, Math.round(next))).toString(16).padStart(2, '0')
  }
  return `#${mix((num >> 16) & 255)}${mix((num >> 8) & 255)}${mix(num & 255)}`
}

export function project(x: number, y: number, z: number, scale: Scale): Pt {
  return { x: (x - z) * scale.sx, y: (x + z) * scale.sy - y * scale.ph }
}

const path = (points: Pt[]) => `M${points.map((p) => `${p.x.toFixed(1)} ${p.y.toFixed(1)}`).join('L')}Z`
const ellipse = (cx: number, cy: number, rx: number, ry: number) =>
  `M${(cx - rx).toFixed(1)} ${cy.toFixed(1)}a${rx.toFixed(1)} ${ry.toFixed(1)} 0 1 0 ${(rx * 2).toFixed(1)} 0a${rx.toFixed(1)} ${ry.toFixed(1)} 0 1 0 ${(-rx * 2).toFixed(1)} 0Z`

interface Ink {
  hex: string
  stroke: string
  sw: number
  opacity: number
}

/** Draw a convex solid: keep only the faces the viewer can see. */
function solid(faces: P3[][], ink: Ink, scale: Scale): Shape[] {
  const ray: P3 = [1, (2 * scale.sy) / scale.ph, 1]
  return faces.flatMap((face) => {
    const [a, b, c] = face
    const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
    const v = [c[0] - b[0], c[1] - b[1], c[2] - b[2]]
    const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
    if (n[0] * ray[0] + n[1] * ray[1] + n[2] * ray[2] <= 1e-6) return []
    const flat = Math.abs(n[0]) < 1e-6 && Math.abs(n[2]) < 1e-6
    const shade = flat ? 0.1 : n[1] > 1e-6 ? 0.02 : n[0] > 1e-6 ? -0.24 : -0.1
    return [{ d: path(face.map((p) => project(...p, scale))), fill: tint(ink.hex, shade), stroke: ink.stroke, sw: ink.sw, opacity: ink.opacity }]
  })
}

function boxFaces(b: Box): P3[][] {
  const { x0, x1, y0, y1, z0, z1 } = b
  return [
    [[x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0]],
    [[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]],
    [[x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1]],
  ]
}

const studSize = (part: SharedPlacement['part']) =>
  part.startsWith('mega') ? { r: 0.34, h: 0.42 } : part.startsWith('duplo') ? { r: 0.3, h: 0.28 } : { r: 0.3, h: 0.21 }

/** Studs are short round posts, drawn as two paths however many there are. */
function studs(spots: Array<[number, number]>, y: number, part: SharedPlacement['part'], ink: Ink, scale: Scale): Shape[] {
  if (spots.length === 0) return []
  const { r, h } = studSize(part)
  const rx = r * Math.SQRT2 * scale.sx
  const ry = r * Math.SQRT2 * scale.sy
  const up = h * Math.hypot(scale.sx, scale.sy)
  let sides = ''
  let tops = ''
  for (const [x, z] of spots) {
    const c = project(x, y, z, scale)
    sides += `M${(c.x - rx).toFixed(1)} ${(c.y - up).toFixed(1)}V${c.y.toFixed(1)}a${rx.toFixed(1)} ${ry.toFixed(1)} 0 0 0 ${(rx * 2).toFixed(1)} 0V${(c.y - up).toFixed(1)}Z`
    tops += ellipse(c.x, c.y - up, rx, ry)
  }
  const edge = tint(ink.hex, ink.hex === BRICK_HEX.black ? 0.25 : -0.3)
  return [
    { d: sides, fill: tint(ink.hex, -0.2), stroke: edge, sw: 0.5, opacity: ink.opacity },
    { d: tops, fill: tint(ink.hex, 0.16), stroke: edge, sw: 0.5, opacity: ink.opacity },
  ]
}

/** Which way the tall side faces: 0 +z, 1 +x, 2 -z, 3 -x. DUPLO roofs are wide pieces, so they start a turn on. */
function slopeTurn(piece: SharedPlacement): number {
  return ((piece.rot ?? 0) / 90 + (piece.part === 'duplo_slope' ? 1 : 0)) % 4
}

/** Real slopes keep a full-height row with studs, then drop to a thin lip. */
function slope(piece: SharedPlacement, b: Box, ink: Ink, scale: Scale): Shape[] {
  const turn = slopeTurn(piece)
  const alongZ = turn % 2 === 0
  const [a0, a1] = alongZ ? [b.z0, b.z1] : [b.x0, b.x1]
  const [c0, c1] = alongZ ? [b.x0, b.x1] : [b.z0, b.z1]
  const towardPlus = turn < 2
  const high = towardPlus ? a1 : a0
  const low = towardPlus ? a0 : a1
  const step = towardPlus ? a1 - (a1 - a0) / 2 : a0 + (a1 - a0) / 2
  const lip = b.y0 + (b.y1 - b.y0) * 0.16
  const at = (a: number, y: number, c: number): P3 => (alongZ ? [c, y, a] : [a, y, c])
  const profile: Array<[number, number]> = [[low, b.y0], [high, b.y0], [high, b.y1], [step, b.y1], [low, lip]]
  const ring = profile.map(([a, y], i) => {
    const [a2, y2] = profile[(i + 1) % profile.length]
    return [at(a, y, c0), at(a2, y2, c0), at(a2, y2, c1), at(a, y, c1)]
  })
  const caps = [profile.map(([a, y]) => at(a, y, c0)), profile.map(([a, y]) => at(a, y, c1))]
  const mid: P3 = [(b.x0 + b.x1) / 2, (b.y0 + b.y1) / 2 - 0.2 * (b.y1 - b.y0), (b.z0 + b.z1) / 2]
  const faces = [...ring, ...caps].map((face) => outward(face, mid))
  const row: Array<[number, number]> = []
  for (let c = c0 + 0.5; c < c1; c += 1) {
    const a = (high + step) / 2
    row.push(alongZ ? [c, a] : [a, c])
  }
  return [...solid(faces, ink, scale), ...studs(row, b.y1, piece.part, ink, scale)]
}

function outward(face: P3[], inside: P3): P3[] {
  const [a, b, c] = face
  const u = [b[0] - a[0], b[1] - a[1], b[2] - a[2]]
  const v = [c[0] - b[0], c[1] - b[1], c[2] - b[2]]
  const n = [u[1] * v[2] - u[2] * v[1], u[2] * v[0] - u[0] * v[2], u[0] * v[1] - u[1] * v[0]]
  const away = n[0] * (a[0] - inside[0]) + n[1] * (a[1] - inside[1]) + n[2] * (a[2] - inside[2])
  return away >= 0 ? face : [...face].reverse()
}

function corner(piece: SharedPlacement, y0: number, y1: number, ink: Ink, scale: Scale): Shape[] {
  const cells = footprintOffsets(piece)
  const has = (dx: number, dz: number) => cells.some((cell) => cell.dx === dx && cell.dz === dz)
  const sides = [...cells].sort((a, b) => a.dx + a.dz - b.dx - b.dz).flatMap(({ dx, dz }) => {
    const [top, front, right] = boxFaces({ x0: piece.x + dx, x1: piece.x + dx + 1, y0, y1, z0: piece.z + dz, z1: piece.z + dz + 1 })
    return solid([...(has(dx, dz + 1) ? [] : [front]), ...(has(dx + 1, dz) ? [] : [right])], ink, scale)
      .concat(solid([top], { ...ink, stroke: tint(ink.hex, 0.1), sw: 0.6 }, scale))
  })
  return [...sides, ...studs(cells.map(({ dx, dz }) => [piece.x + dx + 0.5, piece.z + dz + 0.5]), y1, piece.part, ink, scale)]
}

/** A round wheel standing up, seen from its axle direction. */
function wheelShape(cx: number, cy: number, cz: number, axis: 'x' | 'z', radius: number, half: number, hex: string, scale: Scale, stroke: string, sw: number): Shape[] {
  const edge = Math.hypot(scale.sx, scale.sy)
  const ring = (offset: number, r: number) =>
    Array.from({ length: 28 }, (_, i) => {
      const angle = (Math.PI * 2 * i) / 28
      const side = Math.cos(angle) * r
      const base = axis === 'x' ? project(cx + offset, cy, cz + side, scale) : project(cx + side, cy, cz + offset, scale)
      return { x: base.x, y: base.y - Math.sin(angle) * r * edge }
    })
  return [
    { d: path(hull([...ring(-half, radius), ...ring(half, radius)])), fill: tint(hex, -0.12), stroke, sw },
    { d: path(ring(half, radius)), fill: tint(hex, 0.12), stroke: tint(hex, 0.3), sw: 0.6 },
    { d: path(ring(half, radius * 0.5)), fill: tint(hex, 0.02), stroke: tint(hex, 0.34), sw: 0.6 },
    { d: path(ring(half, radius * 0.14)), fill: tint(hex, 0.45) },
  ]
}

function hull(points: Pt[]): Pt[] {
  const sorted = [...points].sort((a, b) => a.x - b.x || a.y - b.y)
  const cross = (o: Pt, a: Pt, b: Pt) => (a.x - o.x) * (b.y - o.y) - (a.y - o.y) * (b.x - o.x)
  const half = (list: Pt[]) => {
    const out: Pt[] = []
    for (const p of list) {
      while (out.length > 1 && cross(out[out.length - 2], out[out.length - 1], p) <= 0) out.pop()
      out.push(p)
    }
    return out.slice(0, -1)
  }
  return [...half(sorted), ...half([...sorted].reverse())]
}

interface Pin {
  x: number
  z: number
  axis: 'x' | 'z'
  side: 1 | -1
}

/** Where the pins really stick out: middle of the short ends, or near both ends of a 2×6. */
function pins(axle: SharedPlacement): Pin[] {
  const { w, d } = rotatedSize(axle.part, axle.rot)
  const long = axle.part === 'axle_plate_2x6'
  // 2×2 and 2×4 pins leave the short ends. 2×6 pins leave the long sides.
  const pinAxisX = long ? d > w : w >= d && !(axle.part === 'axle_plate_2x2' && (axle.rot ?? 0) % 180 === 0)
  const offsets = long ? [1, 5] : [1]
  return offsets.flatMap((offset) =>
    ([-1, 1] as const).map((side): Pin =>
      pinAxisX
        ? { x: side < 0 ? axle.x : axle.x + w, z: axle.z + offset, axis: 'x', side }
        : { x: axle.x + offset, z: side < 0 ? axle.z : axle.z + d, axis: 'z', side },
    ),
  )
}

function wheel(piece: SharedPlacement, all: SharedPlacement[], ink: Ink, scale: Scale): Shape[] {
  const cx = piece.x + 0.5
  const cz = piece.z + 0.5
  const pin = all
    .filter((other) => partDef(other.part).kind === 'axle' && Math.abs(other.y - piece.y) < 1)
    .flatMap(pins)
    .map((p) => ({ ...p, far: Math.hypot(p.x + (p.axis === 'x' ? p.side * 0.5 : 0) - cx, p.z + (p.axis === 'z' ? p.side * 0.5 : 0) - cz) }))
    .sort((a, b) => a.far - b.far)[0]
  const on = pin && pin.far < 1.2
  const axis = on ? pin.axis : 'x'
  const x = on ? (axis === 'x' ? pin.x + pin.side * 0.5 : pin.x) : cx
  const z = on ? (axis === 'z' ? pin.z + pin.side * 0.5 : pin.z) : cz
  return wheelShape(x, piece.y + 0.5, z, axis, 0.85, 0.4, ink.hex, scale, ink.stroke, ink.sw)
}

/** Flat ten-tooth gear with a middle hole and four small holes. Neighbours are turned so teeth fit gaps. */
function gear(piece: SharedPlacement, h: number, ink: Ink, scale: Scale): Shape[] {
  const cx = piece.x + 1
  const cz = piece.z + 1
  const thick = Math.min(h, 1) * (h > 1 ? 1 : scale.ph > 12 ? 0.4 : 1)
  const phase = Math.round((piece.x + piece.z) / 4) % 2 === 0 ? 0 : 0.5
  const outline = (y: number) => {
    const points: Pt[] = []
    for (let tooth = 0; tooth < 10; tooth += 1) {
      for (const [turn, r] of [[-0.32, 1.72], [-0.17, 2.2], [0.17, 2.2], [0.32, 1.72]]) {
        const angle = ((tooth + phase + turn) * Math.PI * 2) / 10
        points.push(project(cx + Math.cos(angle) * r, y, cz + Math.sin(angle) * r, scale))
      }
    }
    return path(points)
  }
  const top = piece.y + thick
  const hole = (dx: number, dz: number, r: number): Shape => {
    const c = project(cx + dx, top, cz + dz, scale)
    return { d: ellipse(c.x, c.y, r * Math.SQRT2 * scale.sx, r * Math.SQRT2 * scale.sy), fill: tint(ink.hex, -0.5) }
  }
  return [
    ...[0, 0.35, 0.7].map((part): Shape => ({ d: outline(piece.y + thick * part), fill: tint(ink.hex, -0.28), stroke: tint(ink.hex, -0.4), sw: 0.4 })),
    { d: outline(top), fill: tint(ink.hex, 0.06), stroke: ink.stroke, sw: ink.sw },
    hole(0, 0, 0.26),
    ...[[0.62, 0.62], [-0.62, 0.62], [0.62, -0.62], [-0.62, -0.62]].map(([dx, dz]) => hole(dx, dz, 0.17)),
  ]
}

/** The yellow house wall: studs on top and a white window with two panes. */
function windowWall(piece: SharedPlacement, b: Box, spots: Array<[number, number]>, ink: Ink, scale: Scale): Shape[] {
  const wideX = b.x1 - b.x0 >= b.z1 - b.z0
  const [c0, c1] = wideX ? [b.x0, b.x1] : [b.z0, b.z1]
  const quad = (u0: number, u1: number, v0: number, v1: number): string => {
    const at = (u: number, v: number) => {
      const c = c0 + (c1 - c0) * u
      const y = b.y0 + (b.y1 - b.y0) * v
      return wideX ? project(c, y, b.z1, scale) : project(b.x1, y, c, scale)
    }
    return path([at(u0, v0), at(u1, v0), at(u1, v1), at(u0, v1)])
  }
  const frame = { stroke: '#8a8d90', sw: 0.8 }
  return [
    ...solid(boxFaces(b), ink, scale),
    { d: quad(0.16, 0.84, 0.2, 0.86), fill: '#f6f4ee', ...frame },
    { d: quad(0.23, 0.47, 0.42, 0.79), fill: '#4d5a66', ...frame },
    { d: quad(0.53, 0.77, 0.42, 0.79), fill: '#4d5a66', ...frame },
    ...studs(spots, b.y1, piece.part, ink, scale),
  ]
}

/** The red car base, two studs wide and six long, on four yellow wheels. */
function car(piece: SharedPlacement, b: Box, spots: Array<[number, number]>, ink: Ink, scale: Scale): Shape[] {
  const alongZ = b.z1 - b.z0 >= b.x1 - b.x0
  const [a0, a1] = alongZ ? [b.z0, b.z1] : [b.x0, b.x1]
  const y = b.y0 + (b.y1 - b.y0) * 0.3
  const wheels = (near: boolean) =>
    [a0 + 1, a1 - 1].flatMap((a) =>
      alongZ
        ? wheelShape(near ? b.x1 + 0.3 : b.x0 - 0.3, y, a, 'x', 0.62, 0.28, '#fbd02e', scale, '#a38410', 0.8)
        : wheelShape(a, y, near ? b.z1 + 0.3 : b.z0 - 0.3, 'z', 0.62, 0.28, '#fbd02e', scale, '#a38410', 0.8),
    )
  return [...wheels(false), ...solid(boxFaces(b), ink, scale), ...studs(spots, b.y1, piece.part, ink, scale), ...wheels(true)]
}

export function drawPiece(piece: SharedPlacement, all: SharedPlacement[], scale: Scale, isNew = false, faded = false): Shape[] {
  const def = partDef(piece.part)
  const see = piece.color.startsWith('trans_')
  const hex = BRICK_HEX[piece.color]
  const ink: Ink = {
    hex,
    stroke: isNew ? '#ffb000' : tint(hex, hex === BRICK_HEX.black ? 0.3 : -0.38),
    sw: isNew ? 2.4 : 0.8,
    opacity: see ? 0.66 : 1,
  }
  const h = piece.h ?? def.h
  const { w, d } = rotatedSize(piece.part, piece.rot)
  const b: Box = { x0: piece.x, x1: piece.x + w, y0: piece.y, y1: piece.y + h, z0: piece.z, z1: piece.z + d }
  const spots = footprintOffsets(piece).map(({ dx, dz }): [number, number] => [piece.x + dx + 0.5, piece.z + dz + 0.5])
  let shapes: Shape[]
  if (def.kind === 'wheel') shapes = wheel(piece, all, ink, scale)
  else if (def.kind === 'gear') shapes = gear(piece, h, ink, scale)
  else if (def.kind === 'slope') shapes = slope(piece, b, ink, scale)
  else if (def.lShape) shapes = corner(piece, b.y0, b.y1, ink, scale)
  else if (def.kind === 'window' || def.kind === 'door') shapes = windowWall(piece, b, spots, ink, scale)
  else if (def.kind === 'car') shapes = car(piece, b, spots, ink, scale)
  else shapes = [...solid(boxFaces(b), ink, scale), ...studs(spots, b.y1, piece.part, ink, scale)]
  if (def.kind === 'axle') {
    const rods = pins(piece).map((pin): Shape => {
      const from = project(pin.x, piece.y + 0.5, pin.z, scale)
      const to = project(pin.x + (pin.axis === 'x' ? pin.side * 0.75 : 0), piece.y + 0.5, pin.z + (pin.axis === 'z' ? pin.side * 0.75 : 0), scale)
      return { d: `M${from.x} ${from.y}L${to.x} ${to.y}`, fill: 'none', stroke: '#3b3d41', sw: scale.sx * 0.2 }
    })
    shapes = [...rods.filter((_, i) => i % 2 === 0), ...shapes, ...rods.filter((_, i) => i % 2 === 1)]
  }
  return faded ? shapes.map((shape) => ({ ...shape, opacity: 0.16 })) : shapes
}

/** Space a piece really fills, for paint order. Gears and wheels stick out past their studs. */
function paintBoxes(piece: SharedPlacement): Box[] {
  const kind = partDef(piece.part).kind
  if (kind !== 'gear') return pieceBoxes(piece)
  return pieceBoxes(piece).map((b) => ({ ...b, x0: b.x0 - 1, x1: b.x1 + 1, z0: b.z0 - 1, z1: b.z1 + 1 }))
}

export interface SceneOptions {
  newIds?: Set<string>
  /** X-ray: fade everything that is not new. */
  xray?: boolean
}

/** Every piece in paint order, plus the picture frame around the model. */
export function drawScene(pieces: SharedPlacement[], scale: Scale, options: SceneOptions = {}) {
  const isBase = (piece: SharedPlacement) => partDef(piece.part).kind === 'baseplate'
  const bases = pieces.filter(isBase)
  const rest = depthSortBoxes(pieces.filter((piece) => !isBase(piece)), paintBoxes, scale.ph / (2 * scale.sy))
  const drawn: DrawnPiece[] = [...bases, ...rest].map((piece) => {
    const isNew = options.newIds?.has(piece.id) ?? false
    const { w, d } = rotatedSize(piece.part, piece.rot)
    const top = project(piece.x + w / 2, piece.y + (piece.h ?? partDef(piece.part).h), piece.z + d / 2, scale)
    return {
      id: piece.id,
      shapes: drawPiece(piece, pieces, scale, isNew, Boolean(options.xray) && !isNew && !isBase(piece)),
      tip: { x: top.x, y: top.y - scale.sy * 1.1 },
    }
  })
  const framed = rest.length ? rest : bases
  const pad = rest.length && bases.length ? 1 : 0
  const points = framed.flatMap((piece) => {
    const h = piece.h ?? partDef(piece.part).h
    return paintBoxes(piece).flatMap((b) => [
      project(b.x0 - pad, piece.y + h, b.z0 - pad, scale),
      project(b.x1 + pad, piece.y, b.z1 + pad, scale),
      project(b.x1 + pad, piece.y + h, b.z0 - pad, scale),
      project(b.x0 - pad, piece.y + h, b.z1 + pad, scale),
    ])
  })
  const xs = points.map((p) => p.x)
  const ys = points.map((p) => p.y)
  const m = scale.sx * 0.9
  const x = Math.min(...xs) - m
  const y = Math.min(...ys) - m
  return { drawn, frame: { x, y, w: Math.max(...xs) + m - x, h: Math.max(...ys) + m - y } }
}
