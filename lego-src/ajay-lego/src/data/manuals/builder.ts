import { axleSockets } from '../../engine/geometry'
import type {
  ColorId,
  CombineOp,
  Manual,
  ManualStep,
  PartId,
  Placement,
  Rot,
  Tier,
  TrophyDef,
  ViewAngle,
} from '../../engine/types'

export class ManualBuilder {
  readonly steps: ManualStep[] = []
  private seq = 0
  assembly = 'main'

  private readonly prefix: string

  constructor(prefix: string) {
    this.prefix = prefix
  }

  use(assembly: string): this {
    this.assembly = assembly
    return this
  }

  p(part: PartId, color: ColorId, x: number, y: number, z: number, rot: Rot = 0): Placement {
    this.seq += 1
    return {
      id: `${this.prefix}-${this.seq}`,
      part,
      color,
      x,
      y,
      z,
      rot,
    }
  }

  many(placements: Placement[]): Placement[] {
    return placements
  }

  wheelsFor(axle: Placement, color: ColorId = 'black'): Placement[] {
    return axleSockets(axle).map((socket) => this.p('wheel', color, socket.x, axle.y, socket.z))
  }

  step(
    title: string,
    speak: string,
    placements: Placement[],
    extra: Partial<Pick<ManualStep, 'checkpoint' | 'view' | 'highlightLayer' | 'combine' | 'checkStuds'>> = {},
  ): this {
    this.steps.push({
      n: this.steps.length + 1,
      title,
      speak,
      assembly: this.assembly,
      placements,
      ...extra,
    })
    return this
  }

  combine(title: string, speak: string, combine: CombineOp, view?: ViewAngle): this {
    this.steps.push({
      n: this.steps.length + 1,
      title,
      speak,
      assembly: combine.onto,
      placements: [],
      combine,
      view,
    })
    return this
  }

  finish(meta: {
    id: string
    number: string
    title: string
    subtitle: string
    tier: Tier
    kit: Manual['kit']
    tags: string[]
    trophy: TrophyDef
    coverPrompt: string
    celebrationPrompt: string
    standalone?: number
  }): Manual {
    const pieceCount = this.steps.reduce((sum, step) => sum + step.placements.length, 0)
    return { ...meta, pieceCount, steps: this.steps }
  }
}

export function row(
  b: ManualBuilder,
  part: PartId,
  color: ColorId,
  x: number,
  y: number,
  z: number,
  count: number,
  dx: number,
  dz: number,
  rot: Rot = 0,
): Placement[] {
  return Array.from({ length: count }, (_, i) => b.p(part, color, x + i * dx, y, z + i * dz, rot))
}
