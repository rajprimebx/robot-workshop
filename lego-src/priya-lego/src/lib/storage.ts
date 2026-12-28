import type { StickerRecord } from '../data/types'

const STICKER_KEY = 'priya-brick-stickers'
const MUTE_KEY = 'priya-brick-muted'

export function loadStickers(): StickerRecord[] {
  try {
    const raw = localStorage.getItem(STICKER_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as StickerRecord[]
    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function saveSticker(manualId: string): StickerRecord[] {
  const current = loadStickers().filter((item) => item.manualId !== manualId)
  const next = [...current, { manualId, completedAt: new Date().toISOString() }]
  localStorage.setItem(STICKER_KEY, JSON.stringify(next))
  return next
}

export function hasSticker(manualId: string, stickers = loadStickers()): boolean {
  return stickers.some((item) => item.manualId === manualId)
}

export function loadMuted(): boolean {
  return localStorage.getItem(MUTE_KEY) === '1'
}

export function saveMuted(muted: boolean): void {
  localStorage.setItem(MUTE_KEY, muted ? '1' : '0')
}
