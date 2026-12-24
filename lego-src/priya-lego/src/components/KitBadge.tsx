import { KITS } from '../data/inventory'
import type { KitId } from '../data/types'

export function KitBadge({ kit }: { kit: KitId }) {
  const info = KITS.find((item) => item.id === kit)!
  return (
    <span className={`kit-badge kit-${kit}`} style={{ background: info.accent }}>
      <span className="kit-badge-icon" aria-hidden="true">
        {kit === 'mega' ? '■' : kit === 'duplo' ? '●' : '▪'}
      </span>
      {info.name}
    </span>
  )
}
