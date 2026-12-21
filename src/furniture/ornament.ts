import { brass, bronze, dial, ebony, gilt, tone, type Paint } from './finishes.ts'
import { front, pi, radial, ring, sequence, signs, type P, type Workshop } from './workshop.ts'

/** Water-leaf relief: sculpt two cupped lobes either side of the midrib.
 * Local +Y points up the leaf and +Z out of the carving. */
export function leaf(m: Workshop, p: Paint, [x, y, z]: P, length: number, width: number, curl = 0) {
  m.patch(p, 6, 7, (u, v) => {
    const t = 2 * u - 1, s = v === 1 ? 0 : Math.sin(v * pi)
    const w = width * s ** .74 * (1 - .11 * Math.cos(v * pi * 6))
    const rib = Math.abs(t) < .1 ? .65 : .12 + .28 * Math.sin(pi * Math.abs(t))
    const depth = (rib + .085 * Math.sin(16 * v)) * w
    return [x + t * w + curl * v ** 2, y + length * v, z + depth, .66 + .55 * rib + .13 * v]
  }, false, length < 0)
}

/** Period slotted screw, raised just above its seat in the XZ plane. */
export function screw(m: Workshop, [x, y, z]: P, r: number, p = brass) {
  m.turn(p, [x, y, z], [[0, r], [r * .21, r], [r * .35, r * .74]], 10, 1, false)
  m.face(p, [x, y + .35 * r, z], ring(.74 * r, 10))
  m.at([x, y + .36 * r, z], [0, x * 39 + z * 47, 0], () => {
    m.block(ebony, [0, 0, 0], [1.58 * r, .04 * r, .18 * r])
  })
}

/** Fluted shell crest, drawn on a vertical panel facing +Z. */
export function shell(m: Workshop, [x, y, z]: P, r: number, p = gilt) {
  function fan(u: number, v: number, back = false): P {
    const a = (u - .5) * 2.61, rib = Math.sin(pi * 9 * u) ** 2
    const l = r * (.066 + .932 * v) * (1 - .133 * a * a - .061 * (1 - rib))
    const depth = back ? -.04 : .116 * Math.sin(v * pi) + .075 * v * rib
    return [x + l * Math.sin(a), y + l * Math.cos(a), z + depth * r]
  }
  m.patch(p, 36, 5, (u, v) => [...fan(u, v), .65 + .36 * Math.sin(pi * 9 * u) ** 2])
  m.patch(tone(p, .66), 36, 1, (u, v) => fan(u, v, true), false, true)
  for (const side of [0, 1]) {
    m.patch(p, 1, 5, (u, v) => fan(side, v, !!u), false, !side)
  }
  m.patch(p, 36, 1, (u, v) => fan(u, 1, !!v))
  m.tube(p, sequence(37, i => fan(i / 36, 1)), .017 * r, 5)
  m.bead(brass, [x, y, z + r * .04], [.23 * r, .14 * r, .13 * r], 12)
}

export function rosette(m: Workshop, [x, y, z]: P, r: number, p = brass) {
  m.at([x, y, z], front, () => {
    m.disc(bronze, [0, 0, 0], r, .22 * r, 20)
    m.hoop(p, [0, r * .12, 0], .89 * r, .11 * r, 20, 5)
    m.bead(gilt, [0, r * .21, 0], [.29 * r, .22 * r, .29 * r], 7, 3)
  })
  radial(8, a => m.at([x, y, z], [0, 0, a], () => {
    leaf(m, p, [0, .15 * r, .116 * r], .67 * r, .181 * r)
  }))
}

/** Pairs of rolled acanthus leaves flanking a central cartouche. */
export function garland(m: Workshop, [x, y, z]: P, span: number, p: Paint) {
  for (const s of signs) {
    const u = s * span / 2, w = span * .009
    m.tube(p, [[x, y, z], [x + u * .35, y + w, z], [x + u * .78, y + w * 5, z],
      [x + u, y + w * 3, z], [x + u * .89, y + w, z], [x + u * .82, y + w * 2, z]],
    [w * 1.5, w, w * .7, w * .65, w * .4, w * .85], 5, 16)
    for (let i = 0; i < 4; i++) {
      m.at([x + u * (.18 + .128 * i), y + w * (.36 + i), z], [0, 0, -s * (.65 + .08 * i)], () => {
        leaf(m, p, [0, 0, 0], 5 * w, 1.15 * w, -s * .87 * w)
        leaf(m, p, [0, -.2 * w, 0], -3.2 * w, .95 * w, s * 2.3 * w)
      })
    }
  }
}

/** Circular enamel dial. The texture's top is toward local -Z. */
export function dialFace(m: Workshop, center: P, radius: number, which: 0 | 1 | 2) {
  m.face(dial, center, ring(radius, 44), false, (x, z) =>
    [(which + .5 + .495 * x / radius) / 3, 2 / 3 - .33 * z / radius])
}

/** Outward-rolling cabriole with an ormolu sabot. Plan rotation decides the splay. */
export function cabriole(m: Workshop, p: Paint, top: P, angle: number, splay: number, width: number) {
  const h = top[1]
  m.at([top[0], 0, top[2]], [0, angle, 0], () => {
    const profile: P[] = [[0, .022, splay], [0, .16 * h, .76 * splay],
      [0, .38 * h, .44 * splay], [0, .79 * h, .96 * splay], [0, h * .93, .64 * splay], [0, h, 0]]
    m.tube(p, profile, [.62 * width, .51 * width, .55 * width, width, 1.08 * width, width], 9, 14)
    m.turn(brass, [0, 0, splay], [[0, width * .61], [.009, width * .8], [.026, width * .76], [.036, .61 * width]], 10)
    m.bead(brass, [0, .018, splay + .36 * width], [.7 * width, .015, width], 9)
    m.tube(gilt, [[0, .76 * h, .93 * splay + width], [0, .81 * h, .98 * splay + width],
      [0, .9 * h, .74 * splay + width], [0, h, width]], [.001, .004, .006, .002], 5)
    m.at([0, h * .81, splay + width], [-pi / 7, 0, 0], () => shell(m, [0, 0, 0], width))
  })
}
