import { useState } from 'react'
import { Link } from 'react-router-dom'
import { COLLECTION_KITS, currentInventory } from '../data/inventory'
import { loadOwnedSets, saveOwnedSets } from '../../../shared/ownedSets'
import { OWNED_SET_CATALOG } from '../../../shared/sets'
import { partDef } from '../data/parts'
import type { Placement } from '../engine/types'
import { BrickScene } from '../render/BrickScene'

const KIT_SCENES: Record<(typeof COLLECTION_KITS)[number]['id'], Placement[]> = {
  shapes: [
    { id: 's1', part: 'brick_2x2', color: 'red', x: 0, y: 0, z: 0 },
    { id: 's2', part: 'brick_2x2', color: 'blue', x: 0, y: 3, z: 0 },
    { id: 's3', part: 'plate_1x4', color: 'yellow', x: 2, y: 0, z: 2 },
    { id: 's4', part: 'slope_2x2', color: 'green', x: 3, y: 1, z: 2 },
    { id: 's5', part: 'brick_1x2', color: 'orange', x: 4, y: 0, z: 0 },
  ],
  specialized: [
    { id: 'p1', part: 'axle_plate_2x4', color: 'black', x: 1, y: 0, z: 1 },
    { id: 'p2', part: 'wheel', color: 'black', x: 0, y: 0, z: 2 },
    { id: 'p3', part: 'wheel', color: 'black', x: 3, y: 0, z: 2 },
    { id: 'p4', part: 'brick_2x2_trans', color: 'trans_blue', x: 1, y: 1, z: 1 },
    { id: 'p5', part: 'brick_2x4_trans', color: 'trans_clear', x: 1, y: 4, z: 1 },
  ],
  colors: [
    { id: 'c1', part: 'brick_1x2', color: 'red', x: 0, y: 0, z: 0 },
    { id: 'c2', part: 'brick_1x2', color: 'orange', x: 1, y: 0, z: 0 },
    { id: 'c3', part: 'brick_1x2', color: 'yellow', x: 2, y: 0, z: 0 },
    { id: 'c4', part: 'brick_1x2', color: 'green', x: 3, y: 0, z: 0 },
    { id: 'c5', part: 'brick_1x2', color: 'blue', x: 0, y: 3, z: 0 },
    { id: 'c6', part: 'brick_1x2', color: 'purple', x: 1, y: 3, z: 0 },
    { id: 'c7', part: 'brick_1x2', color: 'pink', x: 2, y: 3, z: 0 },
    { id: 'c8', part: 'brick_1x2', color: 'white', x: 3, y: 3, z: 0 },
  ],
  duplo: [
    { id: 'd1', part: 'duplo_baseplate', color: 'duplo_gray', x: 0, y: 0, z: 0 },
    { id: 'd2', part: 'duplo_brick_2x4', color: 'duplo_blue', x: 2, y: 1, z: 2 },
    { id: 'd3', part: 'duplo_brick_2x2', color: 'duplo_yellow', x: 6, y: 1, z: 2 },
    { id: 'd4', part: 'duplo_gear', color: 'duplo_orange', x: 3, y: 4, z: 6 },
    { id: 'd5', part: 'duplo_gear', color: 'duplo_green', x: 6, y: 4, z: 6 },
  ],
  megabloks: [
    { id: 'm1', part: 'brick_2x2', color: 'red', x: 0, y: 0, z: 0 },
    { id: 'm2', part: 'brick_2x2', color: 'yellow', x: 0, y: 3, z: 0 },
    { id: 'm3', part: 'brick_2x2', color: 'blue', x: 2, y: 3, z: 0 },
    { id: 'm4', part: 'slope_2x2', color: 'green', x: 1, y: 6, z: 0 },
  ],
  love: [
    { id: 'l1', part: 'brick_1x2', color: 'red', x: 0, y: 0, z: 0 },
    { id: 'l2', part: 'brick_1x2', color: 'red', x: 0, y: 3, z: 0 },
    { id: 'l3', part: 'brick_1x2', color: 'red', x: 0, y: 6, z: 0 },
    { id: 'l4', part: 'brick_1x2', color: 'red', x: 1, y: 0, z: 0 },
    { id: 'l5', part: 'brick_2x2', color: 'red', x: 3, y: 0, z: 0 },
    { id: 'l6', part: 'brick_2x2', color: 'blue', x: 3, y: 3, z: 0 },
    { id: 'l7', part: 'brick_1x2', color: 'red', x: 6, y: 0, z: 0 },
    { id: 'l8', part: 'brick_1x2', color: 'red', x: 7, y: 3, z: 0 },
    { id: 'l9', part: 'brick_1x2', color: 'red', x: 6, y: 6, z: 0 },
  ],
}

export function CollectionPage() {
  const [owned, setOwned] = useState(() => loadOwnedSets())
  const inventory = currentInventory()
  return (
    <div className="book">
      <div className="book-bar">
        <Link to="/" style={{ color: '#f5c518', textDecoration: 'none', fontWeight: 800 }}>Shelf</Link>
        <div>Shared collection</div>
        <div>Family kit</div>
      </div>
      <div className="page">
        <h1>What the manuals are allowed to use</h1>
        <p>
          Small-brick manuals use the MANNIDOO set, wheels, translucent bricks, and 24×24 plates.
          DUPLO manuals use the table gears and large bricks. Priya can use the small blocks and the Mega Bloks bag.
        </p>
        <div className="kit-grid" style={{ margin: '16px 0' }}>
          {COLLECTION_KITS.map((kit) => (
            <figure key={kit.id}>
              <div className="kit-art">
                <BrickScene pieces={KIT_SCENES[kit.id]} frame="model" />
              </div>
              <figcaption>
                <strong>{kit.title}</strong>
                <div>{kit.caption}</div>
              </figcaption>
            </figure>
          ))}
        </div>
        <h2>My Sets</h2>
        <div className="kit-grid">
          {OWNED_SET_CATALOG.map((set) => {
            const qty = owned.find((item) => item.id === set.id)?.qty ?? set.defaultQty
            return (
              <label key={set.id} className="trophy">
                <strong>{set.name}</strong>
                <input
                  type="number"
                  min={0}
                  value={qty}
                  onChange={(event) => {
                    const next = saveOwnedSets(owned.map((item) => item.id === set.id ? { ...item, qty: Number(event.target.value) } : item))
                    setOwned(next)
                  }}
                />
              </label>
            )
          })}
        </div>
        <h2>Working inventory</h2>
        <ul>
          {inventory.map((item) => (
            <li key={item.part}>
              {item.count}× {partDef(item.part).name} — {item.notes}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
