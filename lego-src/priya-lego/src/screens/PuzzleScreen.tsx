import { useEffect, useState } from 'react'
import { BrickSvg } from '../components/BrickSvg'
import type { ColorId, Placement } from '../data/types'
import { priyaPuzzle, type PriyaPuzzle } from '../../../shared/brickMath'

const spots = (colors: string[], stacked: boolean): Placement[] =>
  colors.map((color, i) => ({
    id: `z${i}`,
    partId: 'mega-2x2',
    color: color as ColorId,
    x: stacked ? 0 : (i % 3) * 2.6,
    y: stacked ? 0 : Math.floor(i / 3) * 3,
    z: stacked ? i : 0,
  }))

/** Real big blocks. Every choice is drawn at the same size, so taller really looks taller. */
function Blocks({ colors, stacked = false, room = colors.length }: { colors: string[]; stacked?: boolean; room?: number }) {
  return <BrickSvg kit="mega" placements={spots(colors, stacked)} frameOf={spots(Array.from({ length: room }, () => 'red'), stacked)} />
}

/** One picture question in the middle of a build. No reading needed. */
export function PuzzleScreen({ kind, onSay, onDone }: { kind: PriyaPuzzle['kind']; onSay: (text: string) => void; onDone: () => void }) {
  const [puzzle] = useState(() => priyaPuzzle(kind))
  const [missed, setMissed] = useState<number[]>([])
  const [done, setDone] = useState(false)

  useEffect(() => { onSay(puzzle.speak) }, [puzzle, onSay])

  return (
    <div className="app-shell">
      <div className="puzzle-page">
        {puzzle.show.length > 0 && (
          <div className="pz-row" aria-hidden="true">
            {puzzle.show.map((color, i) => <span key={i} className="pz-one"><Blocks colors={[color]} /></span>)}
            <span className="pz-one pz-gap" />
          </div>
        )}
        <div className="pz-choices">
          {puzzle.choices.map((stack, i) => (
            <button
              key={i}
              aria-label={`Choice ${i + 1}`}
              disabled={missed.includes(i)}
              className={`pz-choice pz-${kind} ${(done || missed.length > 0) && i === puzzle.answer ? 'glow' : ''}`}
              onClick={() => {
                if (done) return
                if (i === puzzle.answer) {
                  setDone(true)
                  onSay('You looked so carefully!')
                } else {
                  setMissed([...missed, i])
                  onSay(puzzle.help)
                }
              }}
            >
              <Blocks colors={stack} stacked={kind === 'taller'} room={Math.max(...puzzle.choices.map((choice) => choice.length))} />
            </button>
          ))}
        </div>
        <div className="nav-row">
          <button className="giant-btn btn-hear" aria-label="Hear again" onClick={() => onSay(puzzle.speak)}>🔊</button>
          {done ? <button className="giant-btn btn-next" aria-label="Next" onClick={onDone}>▶</button> : null}
        </div>
      </div>
    </div>
  )
}
