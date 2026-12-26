import { KITS } from '../data/inventory'
import { manualsForKit } from '../data/manuals'
import type { Manual } from '../data/types'
import { CoverArt } from '../components/CoverArt'
import { KitBadge } from '../components/KitBadge'
import { publicUrl } from '../lib/publicUrl'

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
          <img className="mascot-avatar" src={publicUrl('art/daisy-bunny.webp')} alt="Daisy the Bunny" />
          <h1 className="brand-title">Priya's Brick Book</h1>
        </div>
        <div className="topbar">
          <button className="icon-btn btn-hear" onClick={onHear} aria-label="Hear again">
            🔊
          </button>
          <button className="icon-btn btn-mute" onClick={onToggleMute} aria-label={muted ? 'Unmute' : 'Mute'}>
            {muted ? '🔇' : '🔈'}
          </button>
          <button className="icon-btn btn-stickers" onClick={onStickers} aria-label="Star stickers">
            ★
          </button>
        </div>
      </header>

      <figure className="hero-banner">
        <img src={publicUrl('art/hero-banner.webp')} alt="Playroom table with plastic building bricks" />
      </figure>
      <section className="home-hero">
        <img className="mascot-avatar large" src={publicUrl('art/daisy-bunny.webp')} alt="Daisy the Bunny" />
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
