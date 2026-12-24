import type { ColorDef, ColorId } from '../engine/types'

function shade(hex: string, amount: number): string {
  const n = hex.replace('#', '')
  const num = Number.parseInt(n, 16)
  const r = Math.min(255, Math.max(0, ((num >> 16) & 255) + amount))
  const g = Math.min(255, Math.max(0, ((num >> 8) & 255) + amount))
  const b = Math.min(255, Math.max(0, (num & 255) + amount))
  return `#${[r, g, b].map((v) => v.toString(16).padStart(2, '0')).join('')}`
}

function color(id: ColorId, name: string, hex: string, translucent = false): ColorDef {
  return {
    id,
    name,
    hex,
    top: shade(hex, 28),
    left: shade(hex, -28),
    right: shade(hex, -12),
    translucent,
  }
}

export const COLORS: Record<ColorId, ColorDef> = {
  white: color('white', 'White', '#f4f4f0'),
  black: color('black', 'Black', '#1b1b1b'),
  dark_gray: color('dark_gray', 'Dark grey', '#5a5d62'),
  light_gray: color('light_gray', 'Light grey', '#b7bcc2'),
  red: color('red', 'Red', '#d01012'),
  orange: color('orange', 'Orange', '#f07a12'),
  yellow: color('yellow', 'Yellow', '#f2c200'),
  lime: color('lime', 'Lime', '#b6d322'),
  green: color('green', 'Green', '#1f9d3a'),
  dark_green: color('dark_green', 'Dark green', '#0f6b2c'),
  blue: color('blue', 'Blue', '#1d5fbf'),
  dark_blue: color('dark_blue', 'Dark blue', '#163a78'),
  light_blue: color('light_blue', 'Light blue', '#6eb6e8'),
  cyan: color('cyan', 'Cyan', '#2ec4d6'),
  pink: color('pink', 'Pink', '#f08ab4'),
  purple: color('purple', 'Purple', '#7a3db8'),
  brown: color('brown', 'Brown', '#6b3a22'),
  tan: color('tan', 'Tan', '#d8c39a'),
  teal: color('teal', 'Teal', '#0f9aa8'),
  trans_blue: color('trans_blue', 'Trans blue', '#4aa3e8', true),
  trans_clear: color('trans_clear', 'Trans clear', '#d9eef8', true),
  duplo_red: color('duplo_red', 'DUPLO red', '#e1261c'),
  duplo_blue: color('duplo_blue', 'DUPLO blue', '#1f6fe0'),
  duplo_yellow: color('duplo_yellow', 'DUPLO yellow', '#f5c518'),
  duplo_green: color('duplo_green', 'DUPLO green', '#2fad3a'),
  duplo_orange: color('duplo_orange', 'DUPLO orange', '#ff8a1f'),
  duplo_white: color('duplo_white', 'DUPLO white', '#f7f7f4'),
  duplo_black: color('duplo_black', 'DUPLO black', '#222222'),
  duplo_gray: color('duplo_gray', 'DUPLO grey', '#9aa0a6'),
}

export const OPAQUE_STANDARD: ColorId[] = [
  'white',
  'black',
  'dark_gray',
  'light_gray',
  'red',
  'orange',
  'yellow',
  'lime',
  'green',
  'dark_green',
  'blue',
  'dark_blue',
  'light_blue',
  'cyan',
  'pink',
  'purple',
  'brown',
  'tan',
]

export const TRANSLUCENT: ColorId[] = ['trans_blue', 'trans_clear']
