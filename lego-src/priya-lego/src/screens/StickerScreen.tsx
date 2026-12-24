import { MANUALS } from '../data/manuals'
import { CoverArt } from '../components/CoverArt'

export function StickerScreen({
  stickers,
  onHome,
  onOpen,
}: {
  stickers: string[]
  onHome: () => void
  onOpen: (manualId: string) => void
}) {
  return (
    <div className="app-shell">
      <section className="sticker-page">
        <button className="icon-btn btn-home" onClick={onHome} aria-label="Home">
          Home
        </button>
        <h2>My Stars</h2>
        <div className="sticker-grid">
          {MANUALS.map((manual) => {
            const got = stickers.includes(manual.id)
            return (
              <button
                key={manual.id}
                className={`sticker-slot ${got ? 'got' : ''}`}
                onClick={() => onOpen(manual.id)}
              >
                <CoverArt manual={manual} />
                <div className="star-stamp" style={{ position: 'static' }}>{got ? '★' : '☆'}</div>
              </button>
            )
          })}
        </div>
      </section>
    </div>
  )
}
