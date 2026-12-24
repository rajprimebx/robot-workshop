import { hasPublicAsset } from './availableAssets'

export type SpeakSource = 'mp3' | 'endpoint' | 'elevenlabs' | 'webspeech' | 'none'

export interface SpeakRequest {
  text: string
  clipPath?: string
}

let currentAudio: HTMLAudioElement | null = null
let speakToken = 0

function env(name: 'VITE_ELEVENLABS_API_KEY' | 'VITE_ELEVENLABS_VOICE_ID' | 'VITE_SPEECH_ENDPOINT'): string {
  const value = import.meta.env[name]
  return typeof value === 'string' ? value.trim() : ''
}

export function stopSpeaking(): void {
  speakToken += 1
  if (currentAudio) {
    currentAudio.pause()
    currentAudio.src = ''
    currentAudio = null
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

async function playUrl(url: string, token: number): Promise<boolean> {
  return new Promise((resolve) => {
    const audio = new Audio(url)
    currentAudio = audio
    audio.onended = () => {
      if (token === speakToken) currentAudio = null
      resolve(true)
    }
    audio.onerror = () => {
      if (token === speakToken) currentAudio = null
      resolve(false)
    }
    void audio.play().then(
      () => undefined,
      () => {
        if (token === speakToken) currentAudio = null
        resolve(false)
      },
    )
  })
}

async function clipExists(path: string): Promise<boolean> {
  try {
    if (!(await hasPublicAsset(path))) return false
    const response = await fetch(path, { method: 'HEAD' })
    const type = response.headers.get('content-type') ?? ''
    return response.ok && (type.includes('audio') || path.endsWith('.mp3'))
  } catch {
    return false
  }
}

async function speakWithEndpoint(text: string, token: number): Promise<boolean> {
  const endpoint = env('VITE_SPEECH_ENDPOINT')
  if (!endpoint) return false
  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
    })
    if (!response.ok) return false
    const blob = await response.blob()
    const url = URL.createObjectURL(blob)
    const played = await playUrl(url, token)
    URL.revokeObjectURL(url)
    return played
  } catch {
    return false
  }
}

async function speakWithElevenLabs(text: string, token: number): Promise<boolean> {
  const key = env('VITE_ELEVENLABS_API_KEY')
  if (!key) return false
  const voiceId = env('VITE_ELEVENLABS_VOICE_ID')
  if (!voiceId) return false
  try {
    const response = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'audio/mpeg',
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
    const played = await playUrl(url, token)
    URL.revokeObjectURL(url)
    return played
  } catch {
    return false
  }
}

function pickVoice(): SpeechSynthesisVoice | undefined {
  const voices = window.speechSynthesis.getVoices()
  return (
    voices.find((voice) => /samantha|karen|moira|google uk english female|female/i.test(voice.name)) ??
    voices.find((voice) => voice.lang.startsWith('en')) ??
    voices[0]
  )
}

async function speakWithWebSpeech(text: string, token: number): Promise<boolean> {
  if (typeof window === 'undefined' || !window.speechSynthesis || typeof SpeechSynthesisUtterance === 'undefined') {
    return false
  }
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.92
    utterance.pitch = 1.08
    utterance.volume = 1
    const voice = pickVoice()
    if (voice) utterance.voice = voice
    utterance.onend = () => resolve(token === speakToken)
    utterance.onerror = () => resolve(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  })
}

export async function speakInstruction(request: SpeakRequest): Promise<SpeakSource> {
  try {
    stopSpeaking()
    const token = speakToken
    const clip = request.clipPath

    if (clip && (await clipExists(clip)) && token === speakToken) {
      const played = await playUrl(clip, token)
      if (played) return 'mp3'
    }

    if (token !== speakToken) return 'none'

    if (await speakWithEndpoint(request.text, token)) return 'endpoint'
    if (token !== speakToken) return 'none'

    if (await speakWithElevenLabs(request.text, token)) return 'elevenlabs'
    if (token !== speakToken) return 'none'

    if (await speakWithWebSpeech(request.text, token)) return 'webspeech'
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
