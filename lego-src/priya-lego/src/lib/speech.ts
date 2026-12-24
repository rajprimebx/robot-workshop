import { hasPublicAsset } from './availableAssets'
import {
  bindVisibilityHush,
  currentSpeakToken,
  hush,
  nextSpeakToken,
  playClip,
  speakBrowser,
  unlockAudio,
} from '../../../shared/voice'

export type SpeakSource = 'mp3' | 'webspeech' | 'none'

export interface SpeakRequest {
  text: string
  clipPath?: string
}

if (typeof document !== 'undefined') {
  bindVisibilityHush()
}

export function stopSpeaking(): void {
  hush()
}

export function unlockSpeech(): void {
  unlockAudio()
}

export async function speakInstruction(request: SpeakRequest): Promise<SpeakSource> {
  try {
    unlockAudio()
    hush()
    const token = nextSpeakToken()
    const clip = request.clipPath
    if (clip && (await hasPublicAsset(clip)) && token === currentSpeakToken()) {
      const played = await playClip(clip, token)
      if (played) return 'mp3'
    }
    if (token !== currentSpeakToken()) return 'none'
    if (await speakBrowser(request.text, token)) return 'webspeech'
    return 'none'
  } catch {
    return 'none'
  }
}

export function audioClipPath(relativePath: string): string {
  const base = import.meta.env.BASE_URL || './'
  const normalizedBase = base.endsWith('/') ? base : `${base}/`
  return `${normalizedBase}audio/steps/${relativePath.replace(/^\//, '')}`
}

export { hush }
