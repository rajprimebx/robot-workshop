import { COLORS } from '../data/inventory'
import type { Manual } from '../data/types'
import { BrickSvg, PartIcon } from '../components/BrickSvg'
import { KitBadge } from '../components/KitBadge'

interface ManualScreenProps {
  manual: Manual
  stepIndex: number
  muted: boolean
  onBack: () => void
  onNext: () => void
  onHear: () => void
  onHome: () => void
  onToggleMute: () => void
}

export function ManualScreen({
  manual,
  stepIndex,
  muted,
  onBack,
  onNext,
  onHear,
  onHome,
  onToggleMute,
}: ManualScreenProps) {
  const step = manual.steps[stepIndex]
  const last = stepIndex === manual.steps.length - 1

  return (
    <div className="app-shell">
      <div className="manual-page">
        <div className="manual-head">
          <button className="icon-btn btn-home" onClick={onHome} aria-label="Home">
            ⌂
          </button>
          <KitBadge kit={manual.kit} />
          <div className="step-orb" aria-label={`Step ${stepIndex + 1}`}>
            {stepIndex + 1}
          </div>
          <button className="icon-btn btn-mute" onClick={onToggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? '🔇' : '🔈'}
          </button>
        </div>

        <div className="manual-stage">
          <BrickSvg kit={manual.kit} placements={step.place} highlightIds={step.newIds} showArrows />
        </div>

        <aside className="find-box">
          <p className="find-title" aria-label="Find these blocks">🔎</p>
          <div className="find-row">
            {step.find.map((item) => (
              <div className="find-item" key={`${item.partId}-${item.color}`}>
                <div className="part-icon">
                  <PartIcon partId={item.partId} color={item.color} />
                </div>
                <span className="color-dot" style={{ background: COLORS[item.color].hex }} />
                <span className="find-count">{'● '.repeat(item.count).trim()}</span>
              </div>
            ))}
          </div>
        </aside>

        <div className="progress-dots" aria-hidden="true">
          {manual.steps.map((item, index) => (
            <span key={item.id} className={`dot ${index <= stepIndex ? 'on' : ''}`} />
          ))}
        </div>

        <div className="nav-row">
          <button className="giant-btn btn-back" onClick={onBack}>
            ◀
          </button>
          <button className="giant-btn btn-hear" onClick={onHear} aria-label="Hear again">
            🔊
          </button>
          <button className="giant-btn btn-next" onClick={onNext} aria-label={last ? 'Done' : 'Next'}>
            {last ? '★' : '▶'}
          </button>
        </div>
      </div>
    </div>
  )
}
