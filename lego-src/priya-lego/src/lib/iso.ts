import { COLORS } from '../data/inventory'
import type { ColorId } from '../data/types'

export interface Point {
  x: number
  y: number
}

export interface KitScale {
  stud: number
  studY: number
  layer: number
}

export const KIT_SCALE: Record<'mega' | 'duplo' | 'little', KitScale> = {
  little: { stud: 16, studY: 9.2, layer: 6.4 },
  duplo: { stud: 18, studY: 10.4, layer: 20 },
  mega: { stud: 22, studY: 12.6, layer: 26 },
}

export function project(
  x: number,
  y: number,
  z: number,
  scale: KitScale,
): Point {
  return {
    x: (x - y) * scale.stud,
    y: (x + y) * scale.studY - z * scale.layer,
  }
}

export function shade(hex: string, amount: number): string {
  const raw = hex.replace('#', '')
  const num = Number.parseInt(raw, 16)
  const r = (num >> 16) & 255
  const g = (num >> 8) & 255
  const b = num & 255
  const mix = (channel: number) => {
    const next = amount >= 0 ? channel + (255 - channel) * amount : channel * (1 + amount)
    return Math.max(0, Math.min(255, Math.round(next)))
  }
  return `#${[mix(r), mix(g), mix(b)].map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

export function colorHex(color: ColorId): string {
  return COLORS[color].hex
}

export function isTranslucent(color: ColorId): boolean {
  return color === 'transBlue' || color === 'transClear' || color === 'clear' || color === 'cyan'
}

export function polygon(points: Point[]): string {
  return points.map((point) => `${point.x.toFixed(2)},${point.y.toFixed(2)}`).join(' ')
}
