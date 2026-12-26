import { useState } from 'react'
import { loadOwnedSets } from '../../../shared/ownedSets'
import { toSharedPlacement } from '../../../shared/priyaAdapter'
import { missingSets } from '../../../shared/validate'
import { KITS } from '../data/inventory'
import { MANUALS, manualsForKit } from '../data/manuals'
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

/** Show only builds the family has the bricks for. My Sets lives in Ajay's app and is shared. */
function readyManuals(): Set<string> {
  const owned = loadOwnedSets()
  return new Set(
    MANUALS.filter((manual) => missingSets(manual.steps[manual.steps.length - 1].place.map(toSharedPlacement), owned).length === 0).map((manual) => manual.id),
  )
}

export function HomeScreen({ stickers, onOpen, onStickers, onHear, muted, onToggleMute }: HomeScreenProps) {
  const [ready] = useState(() => readyManuals())
  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <img className="mascot-avatar" src={publicUrl('art/daisy-bunny.webp')} alt="Daisy the Bunny" />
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

      {KITS.map((kit) => (
        <section className="kit-section" key={kit.id}>
          <div className="kit-heading">
            <KitBadge kit={kit.id} />
          </div>
          <div className="card-grid">
            {manualsForKit(kit.id).filter((manual) => ready.has(manual.id)).map((manual) => (
              <button key={manual.id} className="build-card" aria-label={manual.title} onClick={() => onOpen(manual)}>
                {stickers.includes(manual.id) ? <span className="star-stamp">★</span> : null}
                <CoverArt manual={manual} />
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  )
}
