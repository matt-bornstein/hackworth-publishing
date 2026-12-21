import type { Vector3 } from 'three'
import { tailor, type Legs, type Suit, type Top } from '../fitting/wardrobe'
import { bell, blend, disk, ease, fade, mix, Piece, sides, tau, v, type Dye, type Field, type Print } from '../fitting/pattern'
import { band, button, inset, welt, type Edge } from '../fitting/seams'
import type { Shoes } from '../fitting/shoes'
import type { Bind } from '../fitting/cut'
import type { PortraitFit } from '../portrait'
import { cards, type Identity } from './watches'

export const linen = 0xefe0c1, brass = 0xc98940, gilt = 0xf1c465, seal = 0x362d2b, pewter = 0xaab8bc
export const claret = 0x9e2e32, indigo = 0x172c46, cord = 0xb58758, nacre = 0xe1d8c7
const { PI, sin, cos, max } = Math

// A mantle, a shirt and a pressure suit are three different patterns, over
// the same measurements. Allowance is in millimetres over the underlayer.
type Pattern = Partial<Omit<Top, 'frame' | 'name'>> & {
  pad?: number
  leg?: Partial<Legs>
  last?: Shoes['last']
  upper?: number
  edge?: number
  sole?: number
  mud?: number
  bare?: boolean
}
export function cut(f: PortraitFit, id: Identity, title: string, pattern: Pattern = {}): Suit {
  const { pad = 6, leg, last = 'buskin', upper = seal, edge = 0x815d3a,
    sole = 0x241e21, mud, bare, ...details } = pattern
  const { name, coat, build, study } = cards[id]
  const [hip, waist, belly, ribs, front, back, span, b, thigh] = build
  const top: Top = {
    name: `${name} · ${title}`, dye: coat,
    frame: [
      [hip + pad, 54 + .47 * hip + pad, 53 + .39 * hip + pad],
      [waist + pad, belly + pad, back * .61 + 33 + pad],
      [ribs + pad, front + pad, back + pad],
      [span + .58 * pad, front * .68 + 24 + pad, back * .75 + 17 + pad],
    ],
    neck: [64 + b * .25 + pad * .28, 57 + b * .27 + pad * .28, 16],
    arm: [b + 11 + pad, b + pad, .67 * b + 11 + pad, .71 * b + 11 + pad, 38 + pad + .22 * (b - 58)],
    ...details,
  }
  const s = tailor(f, top, {
    dye: 0x373844, width: [65, 31 + .44 * thigh, 23 + .45 * thigh, thigh], ...leg,
  }, { last: bare ? 'deck' : last, upper, edge, sole, mud, size: .89 + .00132 * thigh })
  if (bare) bareFeet(s, study.pigment[0])
  return s
}

// Two square charts over half an ellipsoid. No collapsed rows at the poles.
export function bead(cut: Piece, ink: Dye, joint: Bind, p: Vector3, rx: number, ry: number, rz: number, n = 6) {
  for (const k of sides) cut.patch(n, n, (u, t) => {
    const { a, r } = disk(u, t)
    const h = k * Math.sqrt(max(0, 1 - r * r))
    return [{ p: p.clone().add(v(rx * r * sin(a), ry * h, rz * r * cos(a) * k)), bind: joint }, fade(ink, .91 + .09 * h)]
  })
}

// Lost in the Pacific (8:2); also the feet that hold a stone at Manaar
// (26:36). The weight-bearing heel and ball stay in Leg.plant's sole plane.
function bareFeet(s: Suit, tone: number) {
  const foot = s.shoes = new Piece()
  const nail = blend(tone, 0xffccae, .41)
  for (const k of sides) {
    const bind = k > 0 ? 'footL' : 'footR'
    const p = s.f.p[bind], x = p.x, z = p.z
    const ground = (angle: number, r: number) => {
      const u = cos(angle), forward = .051 + .106 * r * u
      const arch = .02 * bell(forward, .044, .041) * ease(.6, -.9, sin(angle) * k)
      const w = .037 + .009 * u + .005 * bell(u, .62, .33)
      return v(x + w * r * sin(angle), arch + .002 * r, z + forward)
    }
    foot.patch(10,10,(u,t) => {
      const { a, r } = disk(u, t)
      return [{ p: ground(a, r), bind }, blend(tone, 0xe59175, .23)]
    })
    foot.patch(40,20,(u,t) => {
      const a = u * tau, end = ground(a, 1), raised = t * t
      const instep = ease(0, 1, mix(t, raised, .5 + .5 * cos(a)))
      const ankle = v(x + .037 * sin(a), p.y + .052, z + .04 * cos(a))
      const high = end.y + .012 * sin(t * PI) + t * (ankle.y - end.y)
      end.lerp(ankle, instep)
      end.y = mix(high, .032 * ease(0, .32, t) + (ankle.y - .032) * ease(.37, 1, t), ease(0, 1, cos(a)))
      return [{ p: end, bind }, fade(tone, .92 + .09 * sin(t * PI))]
    })
    for (let j = 0; j < 5; j++) {
      const toe = v(x + k * [-.033,-.011,.008,.026,.041][j], .0148 - .00095 * j,
        z + .166 - .0019 * j * j)
      const w = [.013,.0098,.0091,.0082,.0073][j]
      bead(foot, tone, bind, toe, w, .0145 - .001 * j, .037 - .002 * j)
      bead(foot, nail, bind, toe.clone().add(v(0,.013 - .001 * j,.016)), .68 * w,.002,.007,4)
    }
  }
}

export function broadcloth(dye: number, edge: number, grain = 1): Print {
  return (a, h) => blend(dye, edge, .05 * grain * (1 + cos(19 * a - 3 * h)) +
    .028 * grain * (1 + sin(73 * h + 2 * sin(a * 9))))
}

export function seams(s: Suit, ink: Dye, edge: Dye) {
  const { coat, body, hem } = s
  for (const k of sides) {
    welt(coat, body, ink, [[k * 1.22,hem+.008],[k * 1.48,.4],[k * 1.32,.812]], 1.59, 2, 24)
    welt(coat, body, edge, [[k * 2.38,hem+.013],[k * 2.61,.355],[k * 2.08,.763]], 1.25, 2, 25)
  }
}

export function lacing(s: Suit, at: Field, a: number, h: number, w: number, height: number, n: number, ink: Dye) {
  for (let i = 0; i <= n; i++) for (const k of sides) {
    const p = a + w * k, t = h + height * i / n
    button(s.metal, at, p, t, brass, 4.8, 5)
    if (!i) continue
    s.coat.cord(ink, 2, u => at(mix(p, a - w * k, u), t - height * u / n,
      8 + sin(u * PI) * (2 + 2 * k)), 7)
  }
}

export function epaulettes(s: Suit, bark: Dye, fringe: Dye, drop: number, bars: number) {
  const { body, metal, coat } = s
  for (const k of sides) {
    // Boards round the shoulder seam in the very same skin as the armhole.
    const edge = (d: number): Edge => [[k * (1.5 + .44 * d),.778],[k * (1.5 + .51 * d),.858],
      [k * (1.56 + .21 * d),.977]]
    inset(coat,body,bark,edge(-1),edge(1),9,10,12,8)
    for (const d of sides) welt(metal,body,fringe,edge(d),2.6,10,20)
    for (let j = 0; j < bars; j++) {
      const h = .867 + .022 * j
      welt(metal,body,fringe,[[k*1.19,h],[k*1.5,h+.012],[k*1.87,h]],2.84,18,13)
    }
    button(metal,body,k * 1.54,.959,fringe,8.3,14)
    if (!drop) continue
    // Gold wire bullion with separate doubled ends, not a printed patch.
    for (let j = 0; j < 13; j++) {
      const a = k * (1.09 + .068 * j)
      metal.cord(j % 2 ? fringe : fade(fringe,.73), 3.4, t => body(a + k * .031 * sin(PI * t),
        .807 - t * drop * (.8 + .17 * sin(PI * j / 12)), 11 + 17 * t), 8)
    }
  }
}

export function stock(s: Suit, ink: Dye, pin: Dye, size = 1) {
  band(s.coat, s.body,.902,.997,ink,8)
  for (const k of sides) {
    const a = .17 * size * k
    inset(s.coat,s.body,ink,[[a,.75],[a*.26,.921]],[[a*1.61,.799],[a*1.26,.95]],14,7,12,9)
    s.coat.patch(14,8,(u,t) => {
      const p = k * (.02 + u * size * (.36 + .023 * sin(PI*t)))
      const y = .902 + (.058 + .073 * u) * (t - .5) + k * .027 * u
      return [s.body(p,y,13 + 14 * sin(PI * u) + 4 * cos(3 * PI * t)),fade(ink,.84+.28*sin(t*7))]
    })
  }
  button(s.metal,s.body,0,.904,pin,10,24)
}

export function braid(s: Suit, h: number, ink: Dye, count: number) {
  for (const { at, side } of s.arms) {
    for (let j = 0; j < count; j++) {
      const y = h + j * .029
      band(s.coat, at, y, y + .014, ink, 4, 32)
    }
    for (let i = 0; i < 3; i++) button(s.metal,at,-side*1.671,.886+.032*i,ink,4.5,8)
  }
}
