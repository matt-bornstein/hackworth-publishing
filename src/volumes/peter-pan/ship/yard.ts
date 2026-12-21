import {
  BufferGeometry, DoubleSide, Float32BufferAttribute, InstancedMesh, Mesh, MeshStandardMaterial,
  type Group, type Matrix4,
} from 'three'
import { material as atelier, paint, type Paint } from '../../../furniture/finishes'
import { Workshop, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { group, material } from '../../../world/workshop'
import { stock } from '../materials'

export { frame, panel, piercing, rectangle, rim } from '../../amontillado/campo/stonework'

export const zero: P = [0, 0, 0]
export const clamp = (x: number) => Math.max(0, Math.min(1, x))
export const oak = paint('veneer', 0xf2cf9e), heart = paint('veneer', 0xbc8a68)
export const plank = paint('satin', 0xffeed8), tar = paint('satin', 0x494041)
export const oxblood = paint('satin', 0xb74e39), bottle = paint('veneer', 0x42887c)
export const iron = paint('bindings', 0xb1aaa5), rust = paint('bindings', 0xbf754b)
export const verdigris = paint('metal', 0x639087), pinchbeck = paint('metal', 0xe5b367)
export const linen = paint('batiste', 0xfff2d7), hemp = paint('batiste', 0xb88d57)
export const shroud = paint('batiste', 0x413a31), sailcloth = paint('damask', 0xffe9c2)
export const reef = paint('alabaster', 0xb9b7b1), sand = paint('enamel'), bark = paint('lotus')
export const dye = (p: Paint, tint: number) => paint(p.finish, tint)

// Batch by trade. Apply wetness and physical UV repeats to the shared scans
// without ever tinting, rescaling or changing flags on another set's stock.
const scans = {
  veneer: ['timber', 1.32, .24], satin: ['plank', 1.2, .62], bindings: ['iron', .46, .49],
  batiste: ['linen', .27, .19], damask: ['linen', .34, .35],
  alabaster: ['reef', 2, .68], enamel: ['sand', 2.7, .49], lotus: ['bark', 1.16, .69],
} as const

function finish(id: Paint['finish']) {
  return material(`Jolly Roger · ${id}`, () => {
    const src = scans[id as keyof typeof scans]
    const m = src ? stock(src[0], 0xffffff, src[1], src[2]).clone() : atelier(id).clone()
    m.vertexColors = true
    if (id === 'damask' || id === 'batiste' || id === 'glass') m.side = DoubleSide
    if (id === 'metal') m.roughness = .46
    return m
  }) as MeshStandardMaterial
}

/** A ship's fitting or a whole run of identical fittings. Keep independent
 * drawing frames for moving parts, use one indexed buffer per finish. */
export function carve(parent: Group, name: string, draw: (m: Workshop) => void, frames?: Matrix4[]) {
  const m = new Workshop()
  draw(m)
  for (const [id, b] of m.batches) {
    const g = new BufferGeometry()
    g.setAttribute('position', new Float32BufferAttribute(b.xyz, 3))
    g.setAttribute('normal', new Float32BufferAttribute(b.normal, 3))
    g.setAttribute('color', new Float32BufferAttribute(b.color, 3))
    g.setAttribute('uv', new Float32BufferAttribute(b.uv, 2))
    g.setIndex(b.indices)
    const mat = finish(id)
    const o = frames ? new InstancedMesh(g, mat, frames.length) : new Mesh(g, mat)
    if (o instanceof InstancedMesh) frames!.forEach((f, i) => o.setMatrixAt(i, f))
    o.name = g.name = name
    o.castShadow = o.receiveShadow = !mat.transparent && id !== 'filament'
    parent.add(o)
  }
}

export function station(s: Stage, name: string, x = 0, z = 0, width = 0, depth = width) {
  if (width) s.block(x, z, width, depth)
  const anchor = group(s.fixed, x, 0, z), drawing = group(anchor)
  anchor.name = drawing.name = name
  return drawing
}

export function joint(s: Stage, name: string, x: number, y: number, z: number, yaw = 0) {
  const g = group(s.live, x, y, z, yaw)
  g.name = name
  return g
}

/** A square-shanked bolt peened over a dished backing washer. Axis +Y. */
export function bolt(m: Workshop, p: P, r: number, metal = iron) {
  m.at(p, zero, () => {
    m.turn(metal, zero, [[-.26*r, 1.54*r, .47], [.12*r, 1.42*r], [.23*r, .87*r, .62]], 14, 1, false)
    m.turn(metal, zero, [[.13*r, r], [.55*r, .95*r], [.76*r, .71*r]], 8)
  })
}
