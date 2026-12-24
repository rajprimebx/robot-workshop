import { KITS } from '../data/inventory'
import { manualsForKit } from '../data/manuals'
import type { Manual } from '../data/types'
import { CoverArt } from '../components/CoverArt'
import { KitBadge } from '../components/KitBadge'

interface HomeScreenProps {
  stickers: string[]
  onOpen: (manual: Manual) => void
  onStickers: () => void
  onHear: () => void
  muted: boolean
  onToggleMute: () => void
}

export function HomeScreen({ stickers, onOpen, onStickers, onHear, muted, onToggleMute }: HomeScreenProps) {
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <div className="brand-mark" aria-hidden="true">
            <svg viewBox="0 0 64 64" width="42" height="42">
              <rect x="10" y="28" width="44" height="24" rx="4" fill="#f2cd37" />
              <circle cx="22" cy="24" r="7" fill="#f7e27a" />
              <circle cx="42" cy="24" r="7" fill="#f7e27a" />
            </svg>
          </div>
          <h1 className="brand-title">Priya's Brick Book</h1>
        </div>
        <div className="topbar">
          <button className="icon-btn btn-hear" onClick={onHear} aria-label="Hear again">
            Hear
          </button>
          <button className="icon-btn btn-mute" onClick={onToggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? 'Muted' : 'Sound'}
          </button>
          <button className="icon-btn btn-stickers" onClick={onStickers} aria-label="Star stickers">
            Stars
          </button>
        </div>
      </header>

      <section className="home-hero">
        <svg className="hero-face" viewBox="0 0 88 88" aria-hidden="true">
          <circle cx="44" cy="44" r="40" fill="#ffe08a" />
          <circle cx="32" cy="38" r="5" fill="#1b2430" />
          <circle cx="56" cy="38" r="5" fill="#1b2430" />
          <path d="M30 54c8 10 20 10 28 0" stroke="#1b2430" strokeWidth="4" fill="none" strokeLinecap="round" />
        </svg>
        <p className="hero-copy">Tap a picture to build!</p>
      </section>

      {KITS.map((kit) => (
        <section className="kit-section" key={kit.id}>
          <div className="kit-heading">
            <KitBadge kit={kit.id} />
          </div>
          <div className="card-grid">
            {manualsForKit(kit.id).map((manual) => (
              <button key={manual.id} className="build-card" onClick={() => onOpen(manual)}>
                {stickers.includes(manual.id) ? <span className="star-stamp">★</span> : null}
                <CoverArt manual={manual} />
                <h3>{manual.title}</h3>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
