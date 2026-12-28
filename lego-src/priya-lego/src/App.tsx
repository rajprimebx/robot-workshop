import { useEffect, useMemo, useRef, useState } from 'react'
import { unlockSpeech } from './lib/speech'
import { publicUrl } from './lib/publicUrl'
import { HOME_SPEAK, MANUAL_BY_ID, STICKER_SPEAK } from './data/manuals'
import { useNarration } from './hooks/useNarration'
import { loadStickers, saveSticker } from './lib/storage'
import { CelebrateScreen } from './screens/CelebrateScreen'
import { HomeScreen } from './screens/HomeScreen'
import { ManualScreen } from './screens/ManualScreen'
import { PuzzleScreen } from './screens/PuzzleScreen'
import { StickerScreen } from './screens/StickerScreen'

const PUZZLE_AFTER_STEP = 2

function puzzleKind(manualId: string): 'count' | 'pattern' | 'taller' {
  if (manualId === 'pattern-caterpillar') return 'pattern'
  if (['rainbow-rocket', 'tall-giraffe', 'cozy-castle', 'ice-castle-tower', 'blue-brick-house'].includes(manualId)) return 'taller'
  return 'count'
}

type View =
  | { name: 'home' }
  | { name: 'stickers' }
  | { name: 'manual'; manualId: string; stepIndex: number }
  | { name: 'celebrate'; manualId: string }

function parseHash(): View {
  const hash = window.location.hash.replace(/^#/, '')
  const parts = hash.split('/').filter(Boolean)
  if (parts[0] === 'stickers') return { name: 'stickers' }
  if (parts[0] === 'build' && parts[1] && MANUAL_BY_ID[parts[1]]) {
    if (parts[2] === 'done') return { name: 'celebrate', manualId: parts[1] }
    const stepIndex = Math.max(0, Number(parts[2] ?? '1') - 1)
    const manual = MANUAL_BY_ID[parts[1]]
    return {
      name: 'manual',
      manualId: parts[1],
      stepIndex: Math.min(stepIndex, manual.steps.length - 1),
    }
  }
  return { name: 'home' }
}

function writeHash(view: View) {
  if (view.name === 'home') window.location.hash = '#/'
  else if (view.name === 'stickers') window.location.hash = '#/stickers'
  else if (view.name === 'celebrate') window.location.hash = `#/build/${view.manualId}/done`
  else window.location.hash = `#/build/${view.manualId}/${view.stepIndex + 1}`
}

export default function App() {
  const [view, setView] = useState<View>(() => parseHash())
  const [stickers, setStickers] = useState(() => loadStickers().map((item) => item.manualId))
  const [started, setStarted] = useState(false)
  const lastSpeak = useRef('')
  const [puzzle, setPuzzle] = useState(false)
  const { muted, speak, say, replay, toggleMute } = useNarration()

  const go = (next: View) => {
    setView(next)
    writeHash(next)
  }

  useEffect(() => {
    const onHash = () => {
      setPuzzle(false)
      setView(parseHash())
    }
    window.addEventListener('hashchange', onHash)
    return () => window.removeEventListener('hashchange', onHash)
  }, [])

  useEffect(() => {
    if (!started) return
    const key = JSON.stringify(view)
    if (lastSpeak.current === key) return
    lastSpeak.current = key
    if (view.name === 'home') void speak(HOME_SPEAK, 'home.mp3')
    if (view.name === 'stickers') void speak(STICKER_SPEAK, 'stickers.mp3')
    if (view.name === 'manual') {
      const manual = MANUAL_BY_ID[view.manualId]
      const step = manual.steps[view.stepIndex]
      void speak(step.speak, `${manual.id}/step-${view.stepIndex + 1}.mp3`)
    }
    if (view.name === 'celebrate') {
      const manual = MANUAL_BY_ID[view.manualId]
      void speak(manual.celebrateSpeak, `${manual.id}/celebrate.mp3`)
    }
  }, [view, speak, started])

  const stickerIds = useMemo(() => stickers, [stickers])

  if (!started) {
    return (
      <div className="app-shell" style={{ display: 'grid', placeItems: 'center', minHeight: '100dvh' }}>
        <button
          className="giant-btn"
          style={{ width: 220, height: 220, borderRadius: 40, background: '#ef7d1a', fontSize: 72 }}
          aria-label="Start"
          onClick={() => {
            setStarted(true)
            unlockSpeech()
          }}
        >
          <img src={publicUrl('art/daisy-bunny.webp')} alt="" style={{ width: '78%', height: '78%', objectFit: 'cover', borderRadius: 28 }} />
        </button>
      </div>
    )
  }

  if (view.name === 'stickers') {
    return (
      <StickerScreen
        stickers={stickerIds}
        onHome={() => go({ name: 'home' })}
        onOpen={(manualId) => go({ name: 'manual', manualId, stepIndex: 0 })}
      />
    )
  }

  if (view.name === 'manual') {
    const manual = MANUAL_BY_ID[view.manualId]
    if (puzzle) {
      return (
        <PuzzleScreen
          kind={puzzleKind(manual.id)}
          onSay={say}
          onDone={() => {
            setPuzzle(false)
            go({ name: 'manual', manualId: manual.id, stepIndex: view.stepIndex + 1 })
          }}
        />
      )
    }
    return (
      <ManualScreen
        manual={manual}
        stepIndex={view.stepIndex}
        muted={muted}
        onHome={() => go({ name: 'home' })}
        onToggleMute={toggleMute}
        onHear={() => void replay()}
        onSay={say}
        onBack={() => {
          if (view.stepIndex === 0) go({ name: 'home' })
          else go({ name: 'manual', manualId: manual.id, stepIndex: view.stepIndex - 1 })
        }}
        onNext={() => {
          if (view.stepIndex >= manual.steps.length - 1) {
            setStickers(saveSticker(manual.id).map((item) => item.manualId))
            go({ name: 'celebrate', manualId: manual.id })
          } else if (view.stepIndex + 1 === PUZZLE_AFTER_STEP) {
            setPuzzle(true)
          } else {
            go({ name: 'manual', manualId: manual.id, stepIndex: view.stepIndex + 1 })
          }
        }}
      />
    )
  }

  if (view.name === 'celebrate') {
    const manual = MANUAL_BY_ID[view.manualId]
    return (
      <CelebrateScreen
        manual={manual}
        onHome={() => go({ name: 'home' })}
        onHear={() => void replay()}
        onAgain={() => go({ name: 'manual', manualId: manual.id, stepIndex: 0 })}
      />
    )
  }

  return (
    <HomeScreen
      stickers={stickerIds}
      muted={muted}
      onToggleMute={toggleMute}
      onHear={() => void replay()}
      onStickers={() => go({ name: 'stickers' })}
      onOpen={(manual) => go({ name: 'manual', manualId: manual.id, stepIndex: 0 })}
    />
  )
}
