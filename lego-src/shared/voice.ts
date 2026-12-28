export const AJAY_VOICE_ID = 'eM1rtOCGALwDJQanVgGi'
export const PRIYA_VOICE_ID = '9nO2tsJve0IYjYjMK977'
export const ELEVENLABS_MODEL_ID = 'eleven_v4'

let sharedAudio: HTMLAudioElement | null = null
let unlocked = false
let speakToken = 0

function audioElement(): HTMLAudioElement {
  if (!sharedAudio) {
    sharedAudio = new Audio()
    sharedAudio.preload = 'auto'
  }
  return sharedAudio
}

/** A tiny silent sound. Playing it inside the first tap lets iPad Safari play clips later. */
const SILENCE = 'data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA='
const STALL_MS = 4000
let finishClip: ((ok: boolean) => void) | null = null

/** Call inside a tap. Keeps trying on later taps until the iPad says yes. */
export function unlockAudio(): void {
  if (unlocked || typeof window === 'undefined' || finishClip) return
  try {
    const audio = audioElement()
    audio.src = SILENCE
    const started = audio.play() as Promise<void> | undefined
    void started?.then(
      () => {
        unlocked = true
      },
      () => undefined,
    )
  } catch {
    // Try again on the next tap.
  }
}

if (typeof document !== 'undefined') {
  for (const type of ['touchend', 'pointerup', 'click']) document.addEventListener(type, unlockAudio, { capture: true })
}

export function hush(): void {
  speakToken += 1
  if (finishClip) {
    sharedAudio?.pause()
    finishClip(false)
  }
  if (typeof window !== 'undefined' && window.speechSynthesis) {
    window.speechSynthesis.cancel()
  }
}

export function currentSpeakToken(): number {
  return speakToken
}

export function nextSpeakToken(): number {
  speakToken += 1
  return speakToken
}

/** Play one clip. False means "use the iPad voice instead": blocked, broken, or stuck for 4 seconds. */
export function playClip(url: string, token: number): Promise<boolean> {
  const audio = audioElement()
  return new Promise((resolve) => {
    const done = (ok: boolean) => {
      if (finishClip !== done) return
      finishClip = null
      window.clearTimeout(stall)
      audio.onended = null
      audio.onerror = null
      audio.onplaying = null
      resolve(ok && token === speakToken)
    }
    finishClip = done
    const stall = window.setTimeout(() => {
      audio.pause()
      done(false)
    }, STALL_MS)
    audio.onplaying = () => window.clearTimeout(stall)
    audio.onended = () => done(true)
    audio.onerror = () => done(false)
    audio.src = url
    audio.play().catch(() => done(false))
  })
}

export function speakBrowser(text: string, token: number): Promise<boolean> {
  if (typeof window === 'undefined' || !window.speechSynthesis) return Promise.resolve(false)
  return new Promise((resolve) => {
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 0.94
    utterance.pitch = 1.05
    utterance.onend = () => resolve(token === speakToken)
    utterance.onerror = () => resolve(false)
    window.speechSynthesis.cancel()
    window.speechSynthesis.speak(utterance)
  })
}

export function bindVisibilityHush(): () => void {
  if (typeof document === 'undefined') return () => undefined
  const onChange = () => {
    if (document.hidden) hush()
  }
  document.addEventListener('visibilitychange', onChange)
  return () => document.removeEventListener('visibilitychange', onChange)
}
