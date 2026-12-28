import { useEffect, useState } from 'react'
import { ajayPuzzle, type AjayPuzzle } from '../../../shared/brickMath'
import type { Placement } from '../engine/types'
import { BrickScene } from '../render/BrickScene'
import { BRICK_HEX } from '../../../shared/draw'
import { nextPuzzle, recordPuzzle } from '../state/brickMath'
import { speakLine, unlockNarration } from '../voice/narrator'

const INK: Record<string, string> = { red: BRICK_HEX.red, blue: BRICK_HEX.blue, yellow: BRICK_HEX.yellow, green: BRICK_HEX.green }

/** The picture is made of pieces from the box, so he can build the question for real. */
function puzzlePieces(puzzle: AjayPuzzle, help: number): Placement[] {
  const { groups = 0, each = 0, total = 0, part = 0, colors = [] } = puzzle.data
  const out: Placement[] = []
  const add = (part: Placement['part'], color: Placement['color'], x: number, y: number, z: number, rot: Placement['rot'] = 0) =>
    out.push({ id: `q${out.length}`, part, color, x, y, z, rot })
  if (puzzle.kind === 'groups') {
    const brick = each === 2 ? 'brick_1x2' : each === 4 ? 'brick_2x2' : 'brick_2x3'
    for (let i = 0; i < groups; i += 1) add(brick, 'blue', i * 3, 0, 0)
  } else if (puzzle.kind === 'plates') {
    for (let i = 0; i < groups; i += 1) add('brick_2x2', 'red', 0, i * 3, 4)
    for (let i = 0; i < (help > 0 ? groups * 3 : 3); i += 1) add('plate_2x2', 'yellow', 4, i, 0)
  } else if (puzzle.kind === 'fraction') {
    add(total === 4 ? 'plate_1x4' : 'plate_1x8', 'dark_gray', 0, 0, 0, 90)
    for (let i = 0; i < part; i += 1) add('plate_1x1', 'yellow', i, 1, 0)
  } else if (puzzle.kind === 'missing') {
    for (let i = 0; i < total; i += 1) add(i < part ? 'brick_1x1' : 'plate_1x1', i < part ? 'red' : 'white', i, 0, 0)
  } else {
    colors.forEach((color, i) => add('brick_2x2', color as Placement['color'], i * 2.4, 0, 0))
  }
  return out
}

export function MilestonePuzzle({ manualId, step, opens, onOpen }: { manualId: string; step: number; opens: string; onOpen: () => void }) {
  const [puzzle] = useState(() => { const next = nextPuzzle(); return ajayPuzzle(next.kind, next.level) })
  const [misses, setMisses] = useState(0)
  const [tried, setTried] = useState<string[]>([])
  const [done, setDone] = useState(false)
  const help = Math.min(misses, 2)

  useEffect(() => { void speakLine(puzzle.ask) }, [puzzle])

  const choose = (choice: string) => {
    unlockNarration()
    if (done || tried.includes(choice)) return
    if (choice === puzzle.answer) {
      setDone(true)
      recordPuzzle(manualId, step, puzzle.kind, misses)
      void speakLine(misses > 0 ? 'You kept at it. Steps open!' : 'You worked that out. Steps open!')
      return
    }
    setTried([...tried, choice])
    setMisses(misses + 1)
    void speakLine(misses === 0 ? puzzle.hint : 'Here it is. Tap the answer to go on.')
  }

  return (
    <div className="puzzle">
      <div className="step-head">
        <div className="badge">★</div>
        <div>
          <div className="sub-badge">BRICK MATH</div>
          <h2 style={{ margin: '4px 0 0' }}>{puzzle.ask}</h2>
        </div>
      </div>
      <div className="manual-stage puzzle-art"><BrickScene pieces={puzzlePieces(puzzle, done ? 2 : help)} /></div>
      <div className="puzzle-help" aria-live="polite">
        {done ? `${puzzle.worked}. ${misses > 0 ? 'You kept at it!' : 'You worked that out!'}` : help === 2 ? puzzle.worked : help === 1 ? `Not that one. ${puzzle.hint}` : 'Take your time. Use real bricks if you like.'}
      </div>
      <div className="puzzle-choices">
        {puzzle.choices.map((choice) => (
          <button
            key={choice}
            disabled={tried.includes(choice) || (done && choice !== puzzle.answer)}
            className={(done || help === 2) && choice === puzzle.answer ? 'glow' : ''}
            onClick={() => choose(choice)}
          >
            {INK[choice] && <span className="swatch" style={{ background: INK[choice] }} />}
            {choice}
          </button>
        ))}
      </div>
      <div className="footer-nav" style={{ marginTop: 'auto' }}>
        <button onClick={() => { unlockNarration(); void speakLine(puzzle.ask) }}>Read it to me</button>
        {done && <button className="primary" onClick={onOpen}>{opens}</button>}
      </div>
    </div>
  )
}
