import { useCallback, useEffect, useRef, useState } from 'react'
import { audioClipPath, speakInstruction, stopSpeaking } from '../lib/speech'
import { loadMuted, saveMuted } from '../lib/storage'

export function useNarration() {
  const [muted, setMuted] = useState(() => loadMuted())
  const last = useRef<{ text: string; clip?: string } | null>(null)

  const speak = useCallback(
    async (text: string, clipRelative?: string) => {
      last.current = { text, clip: clipRelative }
      if (muted) return
      await speakInstruction({
        text,
        clipPath: clipRelative ? audioClipPath(clipRelative) : undefined,
      }).catch(() => undefined)
    },
    [muted],
  )

  /** Say something short without changing what "hear again" repeats. */
  const say = useCallback(
    async (text: string) => {
      if (muted) return
      await speakInstruction({ text }).catch(() => undefined)
    },
    [muted],
  )

  const replay = useCallback(async () => {
    if (!last.current || muted) return
    await speakInstruction({
      text: last.current.text,
      clipPath: last.current.clip ? audioClipPath(last.current.clip) : undefined,
    }).catch(() => undefined)
  }, [muted])

  const toggleMute = useCallback(() => {
    setMuted((current) => {
      const next = !current
      saveMuted(next)
      if (next) stopSpeaking()
      return next
    })
  }, [])

  useEffect(() => () => stopSpeaking(), [])

  return { muted, speak, say, replay, toggleMute, stopSpeaking }
}
