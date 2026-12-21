import { Color, Euler, Group, InstancedMesh, Matrix4, type MeshStandardMaterial } from 'three'
import { paint } from '../../../furniture/finishes'
import { Workshop, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, material } from '../../../world/workshop'
import { stock } from '../materials'

export type Draw = (m: Workshop) => void
export const origin: P = [0, 0, 0]
const unit: P = [1, 1, 1]
export const iron = paint('metal', 0x443e38), verdigris = paint('metal', 0x52685c)
export const claret = paint('damask', 0x912939), petrol = paint('damask', 0x305456)
export const vellum = paint('batiste', 0xf4dda7), lampBlack = paint('satin', 0x1e1812)

// The plain satin pass carries the hand-cut substrate. Keep its metre UVs
// and vertex tints (including the shadow *in* the cuts), changing only the
// stock under it. Never turn on vertex colours on another shop's material.
export const ground = (tint = 0xffffff) => paint('satin', tint)
export function scan(...args: Parameters<typeof stock>) {
  return material(`Palazzo · ${args.join(':')}`, () => {
    const m = stock(...args).clone()
    m.vertexColors = true
    return m
  }) as MeshStandardMaterial
}

function pattern(draw: Draw, substrate?: MeshStandardMaterial) {
  const m = new Workshop()
  draw(m)
  return Array.from(m.batches, ([finish, batch]) => {
    const part = batch.mesh(finish)
    if (finish === 'satin' && substrate) part.material = substrate
    return part
  })
}

export function carve(parent: Group, draw: Draw, substrate?: MeshStandardMaterial) {
  for (const part of pattern(draw, substrate)) {
    part.name = parent.name
    parent.add(part)
  }
}

type Casting = {
  master: ReturnType<typeof pattern>
  matrices: Matrix4[]
  values: number[]
}

/** Keep the names and mounting points of individual arrangements. The
 * recurring motifs (balusters, architraves, runners of fruit, window
 * furniture...) get one indexed casting per finish for this production. */
export class Palace {
  readonly s: Stage
  private readonly moulds = new Map<string, Casting>()

  constructor(s: Stage) { this.s = s }

  place(name: string, [x, y, z]: P, yaw = 0, w = 0, d = w) {
    const mark = group(this.s.fixed, x, y, z, yaw), model = group(mark)
    model.name = mark.name = name
    if (w) {
      const a = Math.abs(Math.cos(yaw)), b = Math.abs(Math.sin(yaw))
      this.s.block(x, z, w*a + d*b, w*b + d*a)
    }
    return model
  }

  live(name: string, at: P, yaw = 0) {
    const g = group(this.s.live, ...at, yaw)
    g.name = name
    return g
  }

  stamp(parent: Group, name: string, at: P, spin: P, draw: Draw,
    scale = unit, value = 1, substrate?: MeshStandardMaterial) {
    let cast = this.moulds.get(name)
    if (!cast) {
      cast = { master: pattern(draw, substrate), matrices: [], values: [] }
      this.moulds.set(name, cast)
    }
    const frame = new Matrix4().makeRotationFromEuler(new Euler(...spin, 'YXZ'))
    const e = frame.elements
    for (let k = 0; k < 3; ++k) for (let i = 0; i < 3; ++i) e[4*k+i] *= scale[k]
    frame.setPosition(...at)
    parent.updateWorldMatrix(true, false)
    cast.matrices.push(frame.premultiply(parent.matrixWorld))
    cast.values.push(value)
  }

  cast() {
    const tint = new Color()
    for (const [name, { master, matrices, values }] of this.moulds) {
      for (const part of master) {
        const copies = new InstancedMesh(part.geometry, part.material, matrices.length)
        copies.name = name
        copies.castShadow = part.castShadow
        copies.receiveShadow = part.receiveShadow
        for (let i = 0; i < matrices.length; ++i) {
          copies.setMatrixAt(i, matrices[i])
          copies.setColorAt(i, tint.setScalar(values[i]))
        }
        this.s.fixed.add(copies)
      }
    }
    this.moulds.clear()
  }
}
