import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { MANUALS, TIER_LABEL } from '../data/manuals'
import { completedScene } from '../engine/scene'
import type { KitId, Tier } from '../engine/types'
import { BrickScene } from '../render/BrickScene'
import { loadProgress } from '../state/progress'
import { publicUrl } from '../publicUrl'

export function HomePage() {
  const [tier, setTier] = useState<Tier | 'all'>('all')
  const [kit, setKit] = useState<KitId | 'all'>('all')
  const progress = loadProgress()
  const resume = progress.lastManual && progress.lastStep
    ? MANUALS.find((manual) => manual.id === progress.lastManual)
    : undefined
  const manuals = useMemo(
    () => MANUALS.filter((manual) => (tier === 'all' || manual.tier === tier) && (kit === 'all' || manual.kit === kit)),
    [tier, kit],
  )

  return (
    <div className="app-shell">
      <header className="topbar">
        <div className="brand-lockup">
          <img className="mascot-avatar" src={publicUrl('art/dragon-mascot.webp')} alt="Dragon mascot" />
          <div className="brand">Ajay <span>Master Builder</span></div>
        </div>
        <nav className="nav">
          <Link to="/trophies">Trophy shelf · {progress.completed.length}</Link>
          <Link to="/collection">Collection</Link>
        </nav>
      </header>
      <figure className="hero-banner">
        <img src={publicUrl('art/hero-banner.webp')} alt="Workshop table with plastic building bricks" />
      </figure>
      {resume && (
        <div className="hero">
          <Link className="primary" to={`/manual/${resume.id}?step=${progress.lastStep}`}>
            Keep building {resume.title}
          </Link>
        </div>
      )}
      <section className="hero">
        <h1>Icons-grade manuals for a builder who already finished LOVE.</h1>
        <p>
          Eleven expert booklets, built only from the family collection. Advanced, Master, and Architect
          challenges with sub-assemblies, crystal bricks, axles, and DUPLO gear trains.
        </p>
      </section>
      <div className="filters">
        {(['all', 1, 2, 3] as const).map((value) => (
          <button key={String(value)} className={`chip ${tier === value ? 'active' : ''}`} onClick={() => setTier(value)}>
            {value === 'all' ? 'All tiers' : TIER_LABEL[value]}
          </button>
        ))}
        {(['all', 'standard', 'duplo'] as const).map((value) => (
          <button key={value} className={`chip ${kit === value ? 'active' : ''}`} onClick={() => setKit(value)}>
            {value === 'all' ? 'All kits' : value === 'duplo' ? 'DUPLO / gears' : 'Small bricks'}
          </button>
        ))}
      </div>
      <div className="grid">
        {manuals.map((manual) => (
          <Link className="card" key={manual.id} to={`/manual/${manual.id}`}>
            <div className="card-art">
              <BrickScene pieces={completedScene(manual)} frame="model" />
            </div>
            <div className="card-body">
              <div className="kicker">{manual.number} · {TIER_LABEL[manual.tier]}</div>
              <h2>{manual.title}</h2>
              <div className="meta">{manual.steps.length} steps · {manual.pieceCount} pieces · {manual.subtitle}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  )
}
