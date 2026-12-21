import { Color, type Vector3 } from 'three'
import { seed } from '../../amontillado/dermis/plate'
import { blend, ease, fade, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import { degree, direction, measure, polar } from '../../fitting/scalp'
import { brush, parting, whirl, type PortraitFit, type PortraitHair } from '../../portrait'
import { bead, filaments, yarn } from '../company/atelier'
import { expression } from '../leads/expression'
import { scale } from '../leads/studies'
import type { Extra, Sitter } from './studies'
import { whiskers } from './whiskers'

const { sin, cos, PI } = Math
const styles: Record<Extra, Omit<PortraitHair, 'dye'>> = {
  suitor: { line: [42, 53, 44, 101, 117], loft: [6, 14], part: -17, sweep: 18, kink: .64,
    crown: g => parting(g, 10, 4, 1.3) },
  admirer: { line: [48, 56, 46, 106, 119], loft: [9, 10], sweep: 8, kink: 1.41,
    crown: g => whirl(g, 2.42, .31, 3) },
  clerk: { line: [46, 54, 44, 94, 115], loft: [5, 9], part: 26, sweep: 24, kink: .25,
    crown: g => parting(g, 4, -2, .67) },
  nurse: { line: [43, 55, 47, 95, 126], loft: [10, 16], part: 3, sweep: 29, kink: 1.13,
    crown: g => parting(g, 9, -6, 2.4) },
  hostess: { line: [49, 54, 48, 97, 127], loft: [12, 21], sweep: 16, kink: 1.69, silver: .088,
    crown: g => whirl(g, 3.73, -.21, 7.14) },
  coachman: { line: [27, 47, 33, 112, 121], loft: [6, 8], sweep: 27, kink: .61, silver: .42,
    crown: g => brush(g, -5, .27, 1.84) },
  maid: { line: [50, 55, 46, 97, 123], loft: [7, 8], sweep: 22, kink: .43, part: -4,
    crown: g => parting(g, 4.6, -11, .47) },
  porter: { line: [42, 51, 41, 98, 112], loft: [5, 7], sweep: 11, kink: 1.31, silver: .06,
    crown: g => whirl(g, -2.86, .76, 2.2) },
  bridegroom: { line: [39, 57, 44, 95, 115], loft: [5, 13], sweep: 13, kink: .63, part: 20,
    crown: g => parting(g, 15, 3, 1.09) },
  schoolboy: { line: [49, 56, 51, 93, 110], loft: [6, 9], sweep: -7, kink: .74,
    crown: g => brush(g, 15, 1.23, 3.14) },
  lady: { line: [45, 53, 47, 96, 122], loft: [12, 17], sweep: 26, kink: 1.43,
    crown: g => brush(g, -9, 1.74, 4.8) },
  pupil: { line: [51, 57, 49, 91, 118], loft: [9, 13], part: 0, sweep: 8, kink: 1.87,
    crown: g => parting(g, -2, -5, 3.17) },
  man: { line: [22, 33, 26, 110, 118], loft: [6, 6], sweep: 23, kink: .37, silver: .63,
    crown: g => brush(g, 23, .87, 1.7) },
  boy: { line: [51, 59, 52, 98, 122], loft: [13, 18], sweep: -5, kink: 2.17,
    crown: g => whirl(g, -2.49, -.41, 7.8) },
  girl: { line: [47, 56, 51, 100, 129], loft: [11, 14], part: 8, sweep: 17, kink: 1.85,
    crown: g => parting(g, 6, -4, 3.26) },
  driver: { line: [35, 46, 37, 101, 120], loft: [5, 8], part: -22, sweep: 8, kink: 1.1, silver: .12,
    crown: g => parting(g, 4, -7, 1.41) },
  sailor: { line: [37, 53, 32, 109, 134], loft: [15, 19], sweep: 14, kink: 2.34, silver: .03,
    crown: g => whirl(g, 1.81, -.39, 8.13) },
  sailor2: { line: [31, 44, 41, 113, 126], loft: [9, 7], sweep: 7, kink: 1.56, silver: .51,
    crown: g => whirl(g, 2.86, .54, 2.4) },
  guard: { line: [43, 52, 44, 97, 132], loft: [7, 11], sweep: 26, kink: .82, part: -12,
    crown: g => parting(g, 3, -8, 1.15) },
  guard2: { line: [34, 51, 39, 102, 113], loft: [6, 10], sweep: 12, kink: .87, silver: .37,
    crown: g => brush(g, 14, .82, 3.32) },
  guard3: { line: [48, 52, 47, 95, 116], loft: [8, 15], sweep: 7, kink: 1.29,
    crown: g => whirl(g, 2.23, -.91, 6.6) },
  guard4: { line: [43, 52, 40, 99, 125], loft: [8, 13], sweep: 31, kink: .58, silver: .11,
    crown: g => brush(g, -6, .36, 2.6) },
}

// These strokes are combed on the sculpt before its final growth pass.
// Keep the centre strand of every lock rooted. The direction and width
// of the fan change between a child, a cropped nape and a pinned roll.
export function coiffure(s: Sitter): PortraitHair {
  const style = styles[s.person]
  return {
    ...style, dye: s.hair,
    crown(g) {
      style.crown(g)
      const random = seed(s.seed), weight = style.kink!
      const free = s.person === 'sailor' || s.person === 'boy'
      for (const k of sides) for (let i = 0; i < 17; i++) {
        const a = (49 + 1.69 * i) * k, b = 41 + 22 * random()
        const wave = random() * tau, rise = style.loft[0] * (.51 + .6 * random())
        const span = (free ? 34 : 24) + 18 * random() + style.sweep * .45
        g.lock(t => polar(a + k * (span * t + weight * 2.4 * sin(t * 13 + wave)),
          b + (free ? 36 : 19) * t + weight * 2.9 * cos(t * 11 + wave)),
        i % 3 ? 6 + random() * 7 : .93, rise, free ? 6 : 1, .13 + .51 * random(), 10)
      }
      // The forelock falls across the part, never across the optical axis.
      for (let i = -12; i <= 12; i++) {
        const a = i * 3 + random() - .5, b = g.edge(a)
        const rake = (style.part ?? 0) * -.64 + style.sweep * .24
        const phase = random() * tau
        g.lock(t => polar(a + rake * t + 2 * sin(6 * t + phase), b - 14 + (free ? 20 : 13) * t),
          .72 + 1.64 * random(), style.loft[1] * (.39 + .52 * random()), free ? 4.13 : 1.41, .16 + .44 * random(), 8)
      }
    },
  }
}

const pin = (p: Vector3): Pin => ({ p, bind: 'head' })

// A separate layer of individual tapered shafts. Its roots come from the
// *grown* guide and scalp and retain that geometry through a detail swap.
function strays(f: PortraitFit, s: Sitter) {
  const cut = new Piece(), random = seed(s.seed * 127)
  const { attributes: { position, uv, color }, userData } = f.hair.geometry
  const centre = f.p.head.clone().setY(f.p.eyeL.y), tint = new Color()
  const { silver = 0, kink } = styles[s.person]
  for (const root of userData.roots as number[]) {
    let n = 0
    while (root + n + 1 < uv.count && uv.getX(root + n + 1) > uv.getX(root + n)) n++
    const stride = n + 1
    const broad = uv.getX(root - stride) === uv.getX(root) && uv.getY(root - stride) < uv.getY(root)
    tint.fromBufferAttribute(color, root + Math.round(n * .56))
    for (let j = 0; j < (broad ? 7 : 2); j++) {
      const k = broad && j % 2 ? -1 : 1, wave = random() * tau
      const width = .04 + random() * .086, drift = (.81 + .5 * random()) * random()
      const rise = .72 + random() * (j === 0 ? 3.62 : 1.65)
      const dye = random() < silver * .54 ? blend(0x978477, 0xe8ddcb, random()) : fade(tint, .49 + 1.22 * random())
      cut.patch(n, 1, (t, u) => {
        const i = root + Math.round(n * t), p = v().fromBufferAttribute(position, i)
        const across = v().fromBufferAttribute(position, i + k * stride).sub(p)
        const arch = sin(PI * t), w = width * (2 * u - 1) * (1 - .93 * t * t)
        const out = p.clone().sub(centre).normalize()
        p.addScaledVector(across, (drift + .12 * sin(9 * t + wave)) * ease(0, .25, t))
          .addScaledVector(across.normalize(), w * mm)
          .addScaledVector(out, mm * (rise * arch + t * (.77 + .36 * kink! * cos(12 * t + wave))))
        return [pin(p), dye]
      })
    }
  }
  const edge = userData.hairline as number[], skin = measure(f.face.geometry, centre)
  for (let i = 0; i < edge.length; i++) {
    const a = v().fromBufferAttribute(position, edge[i]).sub(centre)
    const b = v().fromBufferAttribute(position, edge[(i + 1) % edge.length]).sub(centre)
    for (let j = 0; j < (a.z > .032 ? 5 : 3); j++) {
      const d = a.clone().lerp(b, random()).normalize()
      const side = v(d.z, 0, -d.x).normalize(), up = d.clone().cross(side)
      const lean = 10 * (random() - .5) + 4 * d.x, width = .052 + random() * .061
      const length = .067 + random() * .113, gap = random() * .051, phase = random() * tau
      const dye = blend(...s.hair, .06 + .41 * random())
      cut.patch(7, 1, (t, u) => {
        const across = mm * (lean * t + (2 * u - 1) * width * (1 - .89 * t) + .53 * sin(6 * t + phase))
        const ray = d.clone().addScaledVector(side, across * 10).addScaledVector(up, t * length - gap).normalize()
        const rise = -.27 + 2.31 * sin(2.54 * t)
        return [pin(ray.multiplyScalar(skin(ray) + rise * mm).add(centre)), fade(dye, .71 + .33 * t)]
      })
    }
  }
  return { cut, centre, skin }
}

// Longitude, colatitude, breadth, height and depth of the wound hair,
// followed by pitch of the spiral and the binding. Double coils have
// opposite handedness; a comb instead of a ribbon holds the hostess's.
type Roll = [number, number, number, number, number, number, number]
const rolls: Partial<Record<Extra, Roll[]>> = {
  nurse: [[181, 102, 45, 36, 28, 2.76, 0x273953]],
  hostess: [[176, 56, 54, 41, 39, -4.16, 0xd9ac60]],
  maid: [[190, 111, 36, 26, 26, 3.2, 0x312831]],
  pupil: [[-112, 66, 35, 36, 34, -1.92, 0xc8964c], [112, 65, 36, 35, 34, 1.96, 0xc8964c]],
  lady: [[168, 109, 48, 33, 34, -2.92, 0x396050]],
  girl: [[-143, 110, 25, 39, 25, 2.06, 0x702637], [143, 107, 27, 38, 25, -2.07, 0x702637]],
  guard: [[184, 109, 34, 25, 23, 3.9, 0x476654]],
  guard4: [[159, 89, 32, 38, 31, -2.38, 0x9f513c]],
}

function wind(f: PortraitFit, s: Sitter, { centre, skin }: ReturnType<typeof strays>,
  finish: ReturnType<typeof filaments>) {
  const coils = rolls[s.person]
  if (!coils) return
  const plaits = new Piece(), tape = new Piece(), comb = s.person === 'hostess'
  const random = seed(s.seed + 608), unit = mm * s.head[0] / scale(s)
  for (const [a, b, rx, ry, rz, bias, ink] of coils) {
    const normal = direction(a, b), x = v(cos(a * degree), 0, -sin(a * degree))
    const y = normal.clone().cross(x), base = centre.clone().addScaledVector(normal, skin(normal))
    const at = (u: number, t: number, h: number) => pin(base.clone().addScaledVector(x, u * unit)
      .addScaledVector(y, t * unit).addScaledVector(normal, h * unit))
    const point = (turn: number, t: number, relief: number) => {
      const r = sin(.22 + 2.84 * t), k = turn + bias * t
      const depth = rz * (.66 - cos(.22 + 2.84 * t)) + relief * sin(PI * t)
      return at((rx + relief) * r * cos(k), (ry + relief) * r * sin(k), depth)
    }
    for (let i = 0; i < 34; i++) {
      const start = i * tau / 34, lift = 3.34 + 1.7 * random(), phase = tau * random()
      plaits.patch(23, 5, (t, u) => {
        const hill = sin(PI * u), twist = start + (u - .5) * .24 + .049 * cos(8 * t + phase)
        return [point(twist, t, hill * lift + 1.03 * sin(7 * t + phase)), blend(...s.hair, .06 + .34 * hill)]
      })
      for (let j = 0; j < 6; j++) {
        const tone = blend(...s.hair, random() * .61), offset = .18 * (random() - .5)
        plaits.patch(20, 1, (t, u) => {
          const a = start + offset + .051 * cos(8 * t + phase) + (2 * u - 1) * .0035
          return [point(a, t, lift + .78 * cos(7 * t + j)), tone]
        })
      }
    }
    bead(plaits, at(0, 0, rz * 1.55), v(6, 6, 6), s.hair[0])
    if (comb) {
      for (let j = -4; j <= 4; j++) {
        const h = ry * 1.1 - .46 * j * j
        tape.cord(ink, 1.37, t => at(j * (6.3 + 1.42 * t), h - 29 * (1 - t), rz - 8 * t), 13)
        bead(tape, at(j * 7.72, h, rz - 8), v(3.6, 3.6, 3.6), 0xf8e1af)
      }
      tape.cord(ink, 1.84, t => at(61.76 * (t - .5), ry * 1.1 - .46 * (8 * t - 4) ** 2, rz - 8), 24)
    } else {
      // Fold a narrow tape over the roll. Both piped selvedges return
      // into the hair; the ends cross behind the nape.
      for (const k of sides) {
        const wrap = (u: number, t: number) => point(
          1.4 + .3 * (t - .5) + (k > 0 ? 0 : PI - 2 * bias * (1 - u)), u, 6.6 + sin(t * PI))
        tape.patch(36, 9, (u, t) => [wrap(u, t), fade(ink, .79 + .21 * sin(PI * t))])
        for (const t of [0, 1]) tape.cord(fade(ink, 1.34), .61, u => wrap(u, t), 36, 4)
      }
      bead(tape, at(0, 0, rz * 1.66), v(8.4, 6, 4.8), ink)
    }
  }
  f.stitch('Wound locks', plaits, finish)
  f.stitch(comb ? 'Gilt comb and seed pearls' : 'Woven hair tape', tape, yarn(f, comb ? 'filigree' : 'satin'))
}

export function groom(f: PortraitFit, s: Sitter) {
  const material = filaments(f)
  f.hair.material.setValues(filaments(f, true))
  const traces = strays(f, s)
  f.stitch('Crown and temple wisps', traces.cut, material)
  wind(f, s, traces, material)
  expression(f, s, material)
  whiskers(f, s, material)
}
