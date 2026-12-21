import { Group } from 'three'
import { blend, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { Outfit } from './garments'
import { layer } from './motion'

const { abs, cos, PI, sin } = Math

// Wendy's mantle really changes wearers. Cut it from the same pattern
// both times, with the same off-centre tie, hem damage and ivory piping.
// Two long slits free the arms. Hook wears his much further back.
export function cloak(s: Outfit) {
  const { f, key, body } = s
  const hook = key === 'hook'
  const group = new Group()
  group.name = hook ? 'Hook cloak' : 'Wendy cloak'
  f.face.parent!.getObjectByName('Fittings')!.add(group)
  const shell = new Piece(), silk = new Piece(), braid = new Piece(), pins = new Piece()
  const wool = hook ? 0x1e202c : 0x59405c, inside = hook ? 0x522c41 : 0x9b5a60
  const seam = hook ? 0xab8246 : 0xdec4a0
  const edge = (front: boolean, side: number, u: number, t: number, lining = 0): Pin => {
    const shoulder = ease(0, .113, t), loose = ease(.41, 1, t)
    const slit = shoulder * ease(.68, .37, t)
    const split = 1.41 - (hook ? .81 : .65) * slit
    const opening = (hook ? .26 : .009) + (hook ? .61 : .054) * loose - .036 * side
    const a = side * (front ? mix(opening, split, u) : mix(1.41 + .84 * slit, PI, u))
    const h = .987 - t * (hook ? 1.72 : 1.78) + (front ? (hook ? .52 : .072) * (1 - u) ** 2 * loose : 0)
    const pin = body(a, h)
    // The two faces share the same articulated support and fold shapes.
    const flute = sin(15 * a + 1.41 * t + .54 * sin(6 * a)) + .41 * sin(33 * a + 4.7 * t)
    const r = (5.2 + 9.6 * t) * flute + lining
    const spread = mix(105, hook ? 225 : 226, shoulder) + (hook ? 104 : 57) * t * t
    const reach = mix(104, hook ? 179 : 183, shoulder) + (hook ? 36 : 35) * t * t
    pin.p.x = mm * (spread + r) * sin(a)
    pin.p.z = mm * ((reach + r) * cos(a) + mix(27, 2, shoulder) - 9 * t)
    pin.p.y += mm * (4.75 * sin(7 * a + .4) + 2.31 * sin(19 * a)) * t
    return pin
  }
  for (const k of sides) for (const front of [true, false]) {
    const n = front ? 34 : 54, rows = 53
    for (const inner of [false, true]) {
      const cut = inner ? silk : shell
      cut.patch(n, rows, (u, t) => {
        const base = inner ? inside : wool
        const wear = ease(.84, 1, t) * (.062 + .038 * sin(u * 31 + 2 * k))
        return [edge(front, k, u, t, inner ? -4.27 : 0),
          fade(blend(base, 0xa4856d, wear), .87 + .14 * sin(24 * u - t) + .066 * cos(t * 31))]
      })
    }
    const line = (u: number, t: number) => edge(front, k, u, t, -1.93)
    for (const t of [0, 1]) {
      braid.cord(t ? seam : inside, 2.91, u => line(u, t), n, 8)
      braid.cord(t ? seam : inside, 1.27, u => edge(front, k, u, t ? .987 : .017, .6), n)
    }
    if (front) braid.cord(seam, 2.71, t => line(0, t), rows, 8)
    braid.cord(inside, 2.92, t => line(front ? 1 : 0, .68 * t), 36, 8)
  }
  const boss = (k: number) => edge(true, k, hook ? .022 : .114, .066, 3.12)
  for (const k of sides) {
    const at = boss(k)
    pins.stud(at, v(.22 * k, 0, 1), hook ? 13 : 10, seam, 6.1)
    for (let j = 0; j < 11; j++) {
      const a = tau * j / 11, q = at.p.clone().add(v(.0084 * sin(a), .0084 * cos(a), .005))
      pins.stud({ p: q, bind: at.bind }, v(0, 0, 1), 1.78, hook ? 0xac8a5a : 0xffe4b8, 1.67)
    }
  }
  const a = boss(-1), b = boss(1)
  for (let i = 0; i < 17; i++) pins.cord(seam, .89, t => {
    const link = .0064 * sin(tau * t), w = .0037 * cos(tau * t)
    const q = a.p.clone().lerp(b.p, (i + .5) / 17)
    q.x += link
    q.y += -.021 * sin(PI * i / 16) + (i % 2 ? w : 0)
    q.z += .006 + (i % 2 ? 0 : w) + .018 * sin(PI * i / 16)
    return { p: q, bind: abs(i) < 9 ? a.bind : b.bind }
  }, 18, 6)
  group.add(layer(f, 'Storm mantle', shell, 'cloth', 'coat', .79),
    layer(f, 'Bias-cut cloak lining', silk, 'damask', 'coat', .41),
    layer(f, 'Bound vents', braid, 'satin', 'coat'),
    layer(f, 'Twin cloak bosses', pins, hook ? 'filigree' : 'satin'))
}
