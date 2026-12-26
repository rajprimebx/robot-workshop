import type { Manual } from '../data/types'
import { BrickSvg } from '../components/BrickSvg'
import { FindItem } from '../components/FindItem'
import { KitBadge } from '../components/KitBadge'

interface ManualScreenProps {
  manual: Manual
  stepIndex: number
  muted: boolean
  onBack: () => void
  onNext: () => void
  onHear: () => void
  onSay: (text: string) => void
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
  onSay,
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
              <FindItem key={`${step.id}-${item.partId}-${item.color}`} item={item} onSay={onSay} />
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
