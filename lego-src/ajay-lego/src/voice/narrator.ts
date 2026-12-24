import { hasPublicAsset } from '../availableAssets'
import { publicUrl } from '../publicUrl'

export type NarrationSource = 'clip' | 'elevenlabs' | 'speech' | 'none'

let currentAudio: HTMLAudioElement | null = null

function stopCurrent() {
  if (currentAudio) {
    currentAudio.pause()
    currentAudio = null
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

async function clipExists(url: string): Promise<boolean> {
  try {
    if (!(await hasPublicAsset(url))) return false
    const response = await fetch(url, { method: 'HEAD' })
    return response.ok
  } catch {
    return false
  }
}

async function playUrl(url: string): Promise<void> {
  stopCurrent()
  const audio = new Audio(url)
  currentAudio = audio
  await audio.play()
}

async function speakWithElevenLabs(text: string): Promise<boolean> {
  const key = import.meta.env.VITE_ELEVENLABS_API_KEY as string | undefined
  const voice = (import.meta.env.VITE_ELEVENLABS_VOICE_ID as string | undefined) ?? '21m00Tcm4TlvDq8ikWAM'
  if (!key) return false
  const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voice}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'xi-api-key': key,
    },
    body: JSON.stringify({
      text,
      model_id: 'eleven_multilingual_v2',
    }),
  })
  if (!response.ok) return false
  const blob = await response.blob()
  const url = URL.createObjectURL(blob)
  await playUrl(url)
  return true
}

function speakWithBrowser(text: string): boolean {
  if (typeof window === 'undefined' || !window.speechSynthesis) return false
  stopCurrent()
  const utterance = new SpeechSynthesisUtterance(text)
  utterance.rate = 0.96
  utterance.pitch = 1
  window.speechSynthesis.speak(utterance)
  return true
}

export async function speakStep(manualId: string, step: number, text: string): Promise<NarrationSource> {
  const clip = publicUrl(`audio/steps/${manualId}/${step}.mp3`)
  if (await clipExists(clip)) {
    try {
      await playUrl(clip)
      return 'clip'
    } catch {
      // Fall through to live voices.
    }
  }
  try {
    if (await speakWithElevenLabs(text)) return 'elevenlabs'
  } catch {
    // Fall through to Web Speech.
  }
  if (speakWithBrowser(text)) return 'speech'
  return 'none'
}

export function stopSpeaking() {
  stopCurrent()
}
