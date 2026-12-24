import { hasPublicAsset } from '../availableAssets'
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

let muted = false

if (typeof document !== 'undefined') {
  bindVisibilityHush()
}

export function setMuted(next: boolean) {
  muted = next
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
  if (await hasPublicAsset(clip) && token === currentSpeakToken()) {
    try {
      if (await playClip(clip, token)) return 'clip'
    } catch {
      // Fall through to Web Speech.
    }
  }
  if (token !== currentSpeakToken()) return 'none'
  if (await speakBrowser(text, token)) return 'speech'
  return 'none'
}

export function stopSpeaking() {
  hush()
}
