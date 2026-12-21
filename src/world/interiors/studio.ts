import * as T from 'three'
import { brass, gilt, paint, tone, type Paint } from '../../furniture/finishes'
import { garland, shell } from '../../furniture/ornament'
import { Workshop, mix, signs, type P, type XY } from '../../furniture/workshop'
import { group, material, texture } from '../workshop'

/**
 * Original room-*.webp artwork. The stucco rosette is an offline heightfield
 * with multi-scale cavity shading. Axminster, brocade, voile and leaded lights
 * are original repeat drawings; rain is a normal bake of beads and runnels.
 * Papers: original illustrations, lettering rasterized in Liberation Serif
 * and Mono (SIL OFL), with titles and passages from the 1925 novel.
 */
export const print = {
  tattle: 0, post: 1, letter: 2, schedule: 3, music: 4, tribune: 5, bonds: 6, certificate: 7,
  mother: 8, cody: 9, sound: 10, bridge: 11, world: 12, china: 13,
  rye: 14, sauterne: 15, ale: 16, champagne: 17, economics: 18, peter: 19, lectures: 20, cassidy: 21,
}

export const flat = (color: number) => paint('satin', color)
export const fabric = (color: number) => paint('batiste', color)
export const velvet = (color: number) => paint('damask', color)
export const enamel = (color: number) => paint('lacquer', color)
export const iron = paint('metal', 0x39332c)
export const copper = paint('metal', 0xd6814c)
export const porcelain = enamel(0xf7ecd2)
export const darkWood = paint('veneer', 0x613225)

// Reserve three drawing inks in the furniture workshop *for this set only*.
// They receive room-local materials on export, never modifying furniture.
export const papers = paint('enamel')
export const parget = paint('bindings')
export const brocade = paint('lotus')

export function atlas(id: number, u: number, v: number): XY {
  const sub = id >= print.rye
  const tile = sub ? 14 + Math.floor((id - 14) / 4) : id
  const x = tile % 4 + (sub ? (id % 2) * .5 : 0)
  const y = 3 - Math.floor(tile / 4) + (sub && (id - 14) % 4 < 2 ? .5 : 0)
  const extent = sub ? .48 : .98
  return [(x + .01 + u * extent) / 4, (y + .01 + v * extent) / 4]
}

export function craft(parent: T.Object3D, name: string, draw: (m: Workshop) => void) {
  const g = group(parent)
  g.name = name
  const m = new Workshop()
  draw(m)
  for (const [finish, data] of m.batches) {
    const textile = finish === 'lotus', relief = finish === 'bindings'
    const tile = textile ? 'room-brocade' : relief ? 'room-parget' : finish === 'enamel' ? 'room-papers' : ''
    const obj = data.mesh(tile ? 'satin' : finish)
    if (tile) {
      obj.material = material(tile, () => {
        const map = texture(tile)
        return new T.MeshStandardMaterial({
          name: tile, map, vertexColors: true, roughness: textile ? .84 : relief ? .63 : .48,
          bumpMap: relief || textile ? map : null, bumpScale: relief ? .006 : .00064,
          side: textile ? T.DoubleSide : T.FrontSide,
        })
      }) as T.MeshStandardMaterial
    }
    g.add(obj)
  }
  return g
}

/** A mitred, stepped cross section. Each rail has its own normals at the
 * joint. Radii and recess shading are in the profile, not painted lines. */
const cyma = [
  [0, 0, .43], [0, .34, .74], [.13, .54, 1], [.23, .6, 1.15],
  [.36, .41, .79], [.5, .39, .63], [.58, .54, .93], [.73, .77, 1.1],
  [.91, .78, 1], [1, .61, .83], [1, 0, .49],
]
const rail = [[0, 0, .38], [.18, .48, .72], [.35, .7, 1], [.8, .69, 1], [1, 0, .52]]
const corners = [[-1,1],[1,1],[1,-1],[-1,-1],[-1,1]]
export function moulding(
  m: Workshop, p: Paint, [x,y,z]: P, w: number, h: number, breadth: number, ornate = false,
) {
  const profile = ornate ? cyma : rail
  for (let edge = 0; edge < 4; edge++) {
    m.patch(p, 1, profile.length - 1, (_u, _v, i, j) => {
      const [a, b] = corners[edge + i], [r, d, light] = profile[j]
      const dx = a * (w / 2 + breadth * r), dy = b * (h / 2 + breadth * r)
      return [x + dx, y + dy, z + breadth * d, light, x + dx, y + dy]
    })
  }
}

/** Flat or slightly curled printed sheet. Default: vertical, facing +Z. */
export function leaf(m: Workshop, id: number, [x,y,z]: P, w: number, h: number, table = false, curl = 0) {
  m.patch(papers, curl ? 12 : 1, curl ? 5 : 1, (u,v) => {
    const a = (u - .5) * w, b = (v - .5) * h
    const r = curl * (u ** 5 + .4 * (v - .4) ** 4 + .2 * Math.sin(u * 8))
    const pos: P = table ? [x + a, y + r, z - b] : [x + a, y + b, z + r]
    return [...pos, 1, ...atlas(id,u,v)]
  })
}

export function frame(
  m: Workshop, center: P, w: number, h: number, id: number | null, ornament = false,
) {
  const [x,y,z] = center
  const r = Math.min(.079, w * .069)
  m.block(darkWood, [x, y, z - r * .32], [w + r * 2.42, h + r * 2.42, r * .56], r * .08)
  if (id !== null) leaf(m, id, center, w, h)
  moulding(m, brass, center, w * .999, h * .999, r * 1.2, true)
  moulding(m, gilt, [x,y,z + .61 * r], w + r * 1.72, h + r * 1.72, r * .21)
  if (!ornament) return
  garland(m, [x, y + h / 2 + r * .6, z + r], w * .72, gilt)
  shell(m, [x, y + h / 2 + r * .55, z + r], r * 1.7)
  for (const side of signs) {
    for (const edge of signs) m.at([x + side * w / 2, y + edge * h / 2, z + r * .95],
      [0, 0, -side * edge * .8 + (edge < 0 ? Math.PI : 0)], () => shell(m, [0,0,0], r * 1.42))
  }
}

export function field(
  m: Workshop, face: Paint, trim: Paint, [x,y,z]: P, w: number, h: number, r = .046,
) {
  const shade = [.53, .97, 1, .59]
  m.patch(face, 3, 3, (_u, _v, i, j) => {
    const a = x + ([-w/2, -w*.4, w*.4, w/2][i])
    const b = y + ([-h/2, -h*.4, h*.4, h/2][j])
    return [a,b,z,shade[i] * shade[j],a,b]
  })
  moulding(m, trim, [x,y,z - .001], w, h, r, true)
  moulding(m, tone(trim, .83), [x,y,z], w - r * 1.56, h - r * 1.56, r * .25)
}

/** Convex, aged silvering; sky and lights give highlights without a second
 * scene render. The back of the fluted frame actually meets the wall. */
export function mirror(m: Workshop, [x,y,z]: P, w: number, h: number, ornate = true) {
  frame(m, [x,y,z], w,h,null,ornate)
  const silvering = paint('metal', 0x98aba8)
  m.patch(silvering, 12, 16, (u,v) => {
    const curve = (u - .5) ** 2 + (v - .5) ** 2
    return [x + (u - .5) * w, y + (v - .5) * h, z + .06 * (.5 - curve),
      mix(.53, 1.2, v) * (1 - .93 * curve)]
  })
}
