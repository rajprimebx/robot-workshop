import { useState } from 'react'
import { COLORS } from '../data/inventory'
import type { Manual } from '../data/types'
import { PartIcon } from './BrickSvg'

const WORDS = ['One', 'Two', 'Three', 'Four', 'Five', 'Six']

/** Tap to count: every tap lights one dot and says its number. */
export function FindItem({ item, onSay }: { item: Manual['steps'][number]['find'][number]; onSay: (text: string) => void }) {
  const [count, setCount] = useState(0)
  return (
    <button
      className={`find-item find-tap ${count === item.count ? 'counted' : ''}`}
      aria-label={`Count ${COLORS[item.color].name}`}
      onClick={() => {
        const next = count >= item.count ? 1 : count + 1
        setCount(next)
        onSay(`${WORDS[next - 1]}${next === item.count ? '!' : ''}`)
      }}
    >
      <div className="part-icon">
        <PartIcon partId={item.partId} color={item.color} />
      </div>
      <span className="tap-dots" aria-hidden="true">
        {Array.from({ length: item.count }, (_, i) => (
          <span key={i} className={`tap-dot ${i < count ? 'on' : ''}`} style={i < count ? { background: COLORS[item.color].hex } : undefined} />
        ))}
      </span>
    </button>
  )
}
