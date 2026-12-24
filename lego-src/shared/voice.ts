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

export function unlockAudio(): void {
  if (unlocked || typeof window === 'undefined') return
  try {
    const audio = audioElement()
    audio.muted = true
    void audio.play().then(
    () => {
      audio.pause()
      audio.muted = false
      unlocked = true
    },
    () => {
      audio.muted = false
    },
  )
    unlocked = true
  } catch {
    unlocked = true
  }
}

export function hush(): void {
  speakToken += 1
  if (sharedAudio) {
    sharedAudio.pause()
    sharedAudio.removeAttribute('src')
    sharedAudio.load()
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

export async function playClip(url: string, token: number): Promise<boolean> {
  const audio = audioElement()
  audio.pause()
  audio.src = url
  try {
    await audio.play()
  } catch {
    return false
  }
  return new Promise((resolve) => {
    const done = (ok: boolean) => {
      audio.onended = null
      audio.onerror = null
      resolve(ok && token === speakToken)
    }
    audio.onended = () => done(true)
    audio.onerror = () => done(false)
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
