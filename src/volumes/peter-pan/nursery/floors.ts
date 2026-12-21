import { MeshStandardMaterial } from 'three'
import { bronze, paint, tone } from '../../../furniture/finishes'
import { oval, pi, ring, signs, type Workshop, type XY } from '../../../furniture/workshop'
import { material, random, texture } from '../../../world/workshop'
import { carve, cut, origin, scan, thread, type House } from './workroom'

function board(m: Workshop) {
  m.block(cut(), [0, -.011, 0], [1.767, .022, .178], .0018)
  for (const j of signs) for (const k of signs) {
    m.disc(bronze, [.85 * j, -.0003, .052 * k], .0033, .001, 8)
  }
}

function boards(p: House, x1: number, x2: number, z1: number, z2: number) {
  const g = p.place('Tongued floorboards · double-cut nails', [x1, 0, z1])
  const w = x2 - x1, d = z2 - z1, plank = scan('plank', 0xe4b991, 1.42, .066)
  const rng = random(Math.round(9 * x2 + 11 * z1))
  carve(g, m => m.block(cut(0x311e18), [w / 2, -.07, d / 2], [w, .114, d]))
  const rows = Math.ceil(d / .185), step = d / rows
  for (let j = 0; j < rows; j++) {
    const left = .54 + 1.016 * rng()
    let l = 0
    while (l < w - .001) {
      const span = w - l < 2.31 ? w - l : l ? 1.25 + .89 * rng() : left
      p.stamp(g, 'Pitch pine · eased arris and nail heads', [l + span / 2, -.00067 * rng(), step * (j + .5)],
        [0, j % 2 ? pi : 0, 0], board, [(span - .002) / 1.767, 1, (step - .00175) / .178], .837 + .251 * rng(), plank)
      l += span
    }
  }
}

const blue = paint('alabaster', 0x477783)
function tile(m: Workshop) {
  const r = .099, c = .069
  const edge: XY[] = [[c, r], [r, c], [r, -c], [c, -r], [-c, -r], [-r, -c], [-r, c], [-c, r]]
  m.mould(paint('alabaster', 0xfff2d2), origin, [
    [-.011, edge], [-.002, edge], [0, edge.map(([x, z]) => [x * .971, z * .971])],
  ])
  m.mould(blue, [.1, 0, .1], [[-.011, ring(.03, 4)], [-.002, ring(.03, 4)], [0, ring(.028, 4)]])
}

function tiles(p: House) {
  const ground = p.place('Bath floor · octagons and blue diamonds', [-7.65, 0, 1.1])
  carve(ground, m => m.block(cut(0x645b53), [1.7, -.039, 2.05], [3.4, .07, 4.1]))
  const rng = random(443)
  for (let i = 0; i < 17; i++) for (let j = 0; j < 21; j++) {
    p.stamp(ground, 'Bath · blue and white encaustic', [.1 + .2 * i, 0, 4.1 * (j + .5) / 21],
      origin, tile, [1, 1, 4.1 / 4.2], .798 + .199 * rng())
  }
}

/** Continuous woven nap, bound over a piping cord. The boards stay at
 * ground level; even the high spots on a runner clear a swinging door. */
function carpet(p: House, x: number, z: number, w: number, d: number, dye: number, border = true) {
  const g = p.place(border ? 'Axminster · a rubbed path between the beds' : 'Aubusson runner', [x, 0, z])
  const mat = material(`No. 14 · pile ${dye}:${border}`, () => {
    const map = texture(border ? 'room-axminster' : 'rug')
    return new MeshStandardMaterial({ name: 'woven pile', vertexColors: true, color: dye, map, bumpMap: map,
      bumpScale: .00183, roughness: .911 })
  }) as MeshStandardMaterial
  const rng = random(881)
  carve(g, m => {
    m.patch(cut(), 68, 51, (u, v) => {
      const X = w * (u - .5), Z = d * (v - .5)
      const ripple = Math.cos(7.4 * X + 2.1 * Z) * Math.sin(8.2 * Z + 3.9 * X)
      const path = Math.exp(-4 * X * X)
      return [X, .007 + .0021 * ripple - .0012 * path, Z, .949 + .056 * ripple - .16 * path, u, v]
    }, false, true)
    m.outline(tone(thread, .57), [0, .007, 0], oval(w, d, .016), .005, 8)
    for (const end of signs) {
      for (let x = -w * .5 + .015; x < w / 2; x += .014) {
        const length = (.039 + .036 * rng()) * end
        m.tube(tone(thread, .604 + .357 * rng()), [[x, .007, end * d / 2], [x + .003, .006, end * (d / 2 + .021)],
          [x + .015 * (rng() - .33), .003, end * d / 2 + length]], [.006, .005, .0026], 5)
      }
    }
  }, mat)
}

export function floors(p: House) {
  boards(p, -4.25, 4.25, -3.8, 5.2)
  boards(p, -1.95, 1.95, -4.6, -3.8)
  boards(p, 4.25, 10.5, -3.8, 5.2)
  boards(p, -10.5, -4.25, -3.8, 1.1)
  boards(p, -10.5, -7.65, 1.1, 5.2)
  tiles(p)
  boards(p, -10.5, 10.5, 5.2, 7.4)
  boards(p, -10.5, -1.12, 7.4, 8.6)
  boards(p, 1.12, 10.5, 7.4, 8.6)
  carpet(p, 0, .52, 4.06, 5.34, 0xf3e4d2)
  carpet(p, 3.15, -.915, .649, .668, 0xc78573, false)
  carpet(p, -7.18, -.191, 3.78, 1.638, 0xebcfa7, false)
  carpet(p, 7.51, 1.433, 4.64, 4.29, 0xe4d4b7)
  carpet(p, -5.61, 6.43, 7.592, 1.587, 0xc1ada5, false)
  carpet(p, 4.91, 6.43, 6.426, 1.587, 0xc1ada5, false)
}
