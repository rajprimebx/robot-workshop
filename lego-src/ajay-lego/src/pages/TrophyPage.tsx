import { Link } from 'react-router-dom'
import { MANUALS } from '../data/manuals'
import { loadProgress } from '../state/progress'

export function TrophyPage() {
  const progress = loadProgress()
  return (
    <div className="book">
      <div className="book-bar">
        <Link to="/" style={{ color: '#f5c518', textDecoration: 'none', fontWeight: 800 }}>Shelf</Link>
        <div>Trophy shelf</div>
        <div>{progress.completed.length} / {MANUALS.length}</div>
      </div>
      <div className="page scroll">
        <h1>Master Builder shelf</h1>
        <div className="trophy-grid">
          {MANUALS.map((manual) => {
            const earned = progress.completed.includes(manual.id)
            return (
              <div key={manual.id} className={`trophy ${earned ? '' : 'locked'}`}>
                <div className="kicker" style={{ color: '#9a3412' }}>{earned ? 'Earned' : 'Locked'}</div>
                <h3>{manual.trophy.name}</h3>
                <p>{manual.trophy.blurb}</p>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}
