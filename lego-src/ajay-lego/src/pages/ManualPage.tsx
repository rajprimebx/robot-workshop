import { useEffect, useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import { getManual, TIER_LABEL } from '../data/manuals'
import { partDef } from '../data/parts'
import { completedScene, sceneForStep } from '../engine/scene'
import type { ViewAngle } from '../engine/types'
import { BrickScene, PartIcon } from '../render/BrickScene'
import { publicUrl } from '../publicUrl'
import { markComplete, rememberStep } from '../state/progress'
import { setMuted, speakStep, stopSpeaking, unlockNarration } from '../voice/narrator'

function groupParts(manualId: string, stepIndex: number) {
  const manual = getManual(manualId)
  if (!manual) return []
  const step = manual.steps[stepIndex]
  const counts = new Map<string, { part: typeof step.placements[0]['part']; color: typeof step.placements[0]['color']; count: number }>()
  for (const placement of step.placements) {
    const key = `${placement.part}:${placement.color}`
    const current = counts.get(key)
    if (current) current.count += 1
    else counts.set(key, { part: placement.part, color: placement.color, count: 1 })
  }
  return [...counts.values()]
}

export function ManualPage() {
  const { id = '' } = useParams()
  const [params] = useSearchParams()
  const manual = getManual(id)
  const requested = Number(params.get('step') ?? '')
  const startStep = Number.isFinite(requested) && requested > 0 ? requested - 1 : 0
  const [page, setPage] = useState<'cover' | 'build' | 'done'>(params.get('step') ? 'build' : 'cover')
  const [stepIndex, setStepIndex] = useState(startStep)
  const [view, setView] = useState<ViewAngle>(0)
  const [layer, setLayer] = useState<number | undefined>(undefined)
  const [autoplay, setAutoplay] = useState(false)
  const [muted, setMutedState] = useState(false)
  const [checkGlow, setCheckGlow] = useState(false)
  const [breath, setBreath] = useState(false)

  const step = manual?.steps[stepIndex]
  const scene = useMemo(() => (manual && step ? sceneForStep(manual, stepIndex) : []), [manual, step, stepIndex])
  const maxY = useMemo(() => Math.max(1, ...scene.map((piece) => piece.y + partDef(piece.part).h)), [scene])

  useEffect(() => {
    if (!manual || page !== 'build' || !step) return
    rememberStep(manual.id, step.n)
    if (autoplay) void speakStep(manual.id, step.n, step.speak)
    return () => stopSpeaking()
  }, [manual, page, step, autoplay])

  if (!manual) {
    return (
      <div className="book">
        <div className="page">
          <p>Manual not found.</p>
          <Link to="/">Back to shelf</Link>
        </div>
      </div>
    )
  }

  const parts = page === 'build' ? groupParts(manual.id, stepIndex) : []

  return (
    <div className="book">
      <div className="book-bar">
        <Link to="/" style={{ color: '#f5c518', textDecoration: 'none', fontWeight: 800 }}>Shelf</Link>
        <div>{manual.number} · {manual.title}</div>
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <button onClick={() => { const next = !muted; setMuted(next); setMutedState(next) }}>{muted ? 'Unmute' : 'Mute'}</button>
          <button onClick={() => setBreath(true)}>Calm Dragon Breath</button>
          <span>{page === 'build' ? `${stepIndex + 1} / ${manual.steps.length}` : TIER_LABEL[manual.tier]}</span>
        </div>
      </div>
      <div className={page === 'done' ? 'page celebrate-page' : 'page'}>
        {page === 'cover' && (
          <>
            <div className="kicker" style={{ color: '#9a3412' }}>{TIER_LABEL[manual.tier]}</div>
            <h1 style={{ margin: '6px 0 8px', fontSize: 'clamp(32px, 6vw, 56px)' }}>{manual.title}</h1>
            <p>{manual.subtitle}</p>
            <div className="manual-stage" style={{ marginTop: 16 }}>
              <BrickScene pieces={completedScene(manual)} view={view} frame="model" />
            </div>
            <div className="toolbar">
              <button onClick={() => setView(((view + 3) % 4) as ViewAngle)}>Rotate left</button>
              <button onClick={() => setView(((view + 1) % 4) as ViewAngle)}>Rotate right</button>
              <button className="primary" onClick={() => { setPage('build'); setStepIndex(0) }}>Open manual</button>
            </div>
          </>
        )}

        {page === 'build' && step && (
          <>
            <div className="step-head">
              <div className="badge">{step.n}</div>
              <div>
                {step.assembly !== 'main' && <div className="sub-badge">SUB-ASSEMBLY {step.assembly.toUpperCase()}</div>}
                {step.combine && <div className="sub-badge">ATTACH {step.combine.from.toUpperCase()}</div>}
                <h2 style={{ margin: '4px 0 0' }}>{step.title}</h2>
              </div>
            </div>
            <div className="parts-box">
              <strong>Parts needed for this step</strong>
              {parts.length === 0 && <span>Use the finished sub-assembly.</span>}
              {parts.map((part) => (
                <div className="part-chip" key={`${part.part}-${part.color}`}>
                  <PartIcon part={part.part} color={part.color} />
                  <div className="count">{part.count}×</div>
                  <div className="meta" style={{ color: '#444' }}>{partDef(part.part).name}</div>
                </div>
              ))}
            </div>
            <div className="manual-stage" style={{ outline: checkGlow ? '4px solid #f5c518' : undefined }}>
              <BrickScene pieces={scene} view={view} maxLayer={layer} showArrows frame="model" />
            </div>
            {breath && (
              <div className="checkpoint breath-modal">
                <img className="mascot-avatar large" src={publicUrl('art/dragon-mascot.webp')} alt="Dragon mascot" />
                <div>
                  Breathe in… breathe out… breathe in… breathe out…
                  <button onClick={() => setBreath(false)}>Back to this step</button>
                </div>
              </div>
            )}
            <div className="toolbar">
              <button onClick={() => setView(((view + 3) % 4) as ViewAngle)}>Rotate left</button>
              <button onClick={() => setView(((view + 1) % 4) as ViewAngle)}>Rotate right</button>
              <button onClick={() => setLayer(undefined)}>All layers</button>
              <button onClick={() => setLayer(Math.max(1, (layer ?? maxY) - 1))}>Inspect lower layer</button>
            </div>
            <div className="speak-row">
              <button className="primary" onClick={() => { unlockNarration(); void speakStep(manual.id, step.n, step.speak) }}>Read step aloud</button>
              {step.checkStuds && <button onClick={() => { setCheckGlow(true); window.setTimeout(() => setCheckGlow(false), 2000) }}>Check the Studs</button>}
              <button onClick={() => setLayer(step.highlightLayer)}>X-Ray</button>
              <label>
                <input type="checkbox" checked={autoplay} onChange={(event) => setAutoplay(event.target.checked)} /> Auto-play
              </label>
              <span>{step.speak}</span>
            </div>
            {step.checkpoint && <div className="checkpoint">{step.checkpoint}</div>}
            <div className="footer-nav" style={{ marginTop: 'auto' }}>
              <button onClick={() => (stepIndex === 0 ? setPage('cover') : setStepIndex(stepIndex - 1))}>Previous</button>
              <button
                className="primary"
                onClick={() => {
                  if (stepIndex >= manual.steps.length - 1) {
                    markComplete(manual.id)
                    setPage('done')
                  } else {
                    setStepIndex(stepIndex + 1)
                  }
                }}
              >
                {stepIndex >= manual.steps.length - 1 ? 'Finish build' : 'Next step'}
              </button>
            </div>
          </>
        )}

        {page === 'done' && (
          <>
            <figure className="hero-banner celebration-banner">
              <img src={publicUrl('art/celebration-banner.webp')} alt="Celebration trophy with plastic building bricks" />
            </figure>
            <img className="mascot-avatar large" src={publicUrl('art/dragon-mascot.webp')} alt="Dragon mascot" />
            <div className="kicker" style={{ color: '#9a3412' }}>Trophy unlocked</div>
            <h1>{manual.trophy.name}</h1>
            <p>{manual.trophy.blurb}</p>
            <div className="manual-stage" style={{ marginTop: 16 }}>
              <BrickScene pieces={completedScene(manual)} frame="model" />
            </div>
            <div className="toolbar">
              <Link className="primary" to="/trophies" style={{ textDecoration: 'none' }}>Open trophy shelf</Link>
              <Link to="/" style={{ alignSelf: 'center' }}>Back to manuals</Link>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
