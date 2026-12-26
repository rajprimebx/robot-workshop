import { knownAsset } from '../availableAssets'
import { publicUrl } from '../publicUrl'
import {
  bindVisibilityHush,
  currentSpeakToken,
  hush,
  nextSpeakToken,
  playClip,
  speakBrowser,
  unlockAudio,
} from '../../../shared/voice'

export type NarrationSource = 'clip' | 'speech' | 'none'

const MUTE_KEY = 'ajay-master-builder-muted'

function readMuted(): boolean {
  try {
    return localStorage.getItem(MUTE_KEY) === '1'
  } catch {
    return false
  }
}

let muted = readMuted()

if (typeof document !== 'undefined') {
  bindVisibilityHush()
}

export function setMuted(next: boolean) {
  muted = next
  try {
    localStorage.setItem(MUTE_KEY, next ? '1' : '0')
  } catch {
    // Still muted for this visit.
  }
  if (next) hush()
}

export function isMuted() {
  return muted
}

export function unlockNarration() {
  unlockAudio()
}

export async function speakStep(manualId: string, step: number, text: string): Promise<NarrationSource> {
  if (muted) return 'none'
  unlockAudio()
  hush()
  const token = nextSpeakToken()
  const clip = publicUrl(`audio/steps/${manualId}/${step}.mp3`)
  if (knownAsset(clip) && (await playClip(clip, token))) return 'clip'
  if (token !== currentSpeakToken()) return 'none'
  if (await speakBrowser(text, token)) return 'speech'
  return 'none'
}

/** Speak a line that has no recorded clip yet (Brick Math). */
export async function speakLine(text: string): Promise<NarrationSource> {
  if (muted) return 'none'
  unlockAudio()
  hush()
  return (await speakBrowser(text.replace(/×/g, 'times'), nextSpeakToken())) ? 'speech' : 'none'
}

export function stopSpeaking() {
  hush()
}
