import type { Manual } from '../data/types'
import { BrickSvg } from '../components/BrickSvg'

const COLORS = ['#e23b2f', '#f2cd37', '#1f9d63', '#2f6fed', '#f48fb1', '#f07d12']

export function CelebrateScreen({
  manual,
  onHome,
  onAgain,
  onHear,
}: {
  manual: Manual
  onHome: () => void
  onAgain: () => void
  onHear: () => void
}) {
  const last = manual.steps[manual.steps.length - 1]
  return (
    <div className="app-shell">
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 28 }, (_, index) => (
          <span
            key={index}
            style={{
              left: `${(index * 17) % 100}%`,
              background: COLORS[index % COLORS.length],
              animationDelay: `${(index % 8) * 0.12}s`,
            }}
          />
        ))}
      </div>
      <section className="celebrate-card">
        <div className="star-row" aria-hidden="true">★ ★ ★</div>
        <div className="manual-stage">
          <BrickSvg kit={manual.kit} placements={last.place} />
        </div>
        <div className="nav-row" style={{ marginTop: 16 }}>
          <button className="giant-btn btn-home" onClick={onHome} aria-label="Home">
            ⌂
          </button>
          <button className="giant-btn btn-hear" onClick={onHear} aria-label="Hear again">
            🔊
          </button>
          <button className="giant-btn btn-next" onClick={onAgain} aria-label="Build it again">
            ↻
          </button>
        </div>
      </section>
    </div>
  )
}
