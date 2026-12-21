import { brush, whirl, type Comb, type PortraitFit, type PortraitHair } from '../portrait'
import { direction, measure, polar } from '../fitting/scalp'
import { blend, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../fitting/pattern'
import { fibre, flyaways, seed } from './fibres'
import { finish, silk, stitch } from './loom'
import type { Principal } from './sittings'
import { removeAtlasHair, whiskers } from './whiskers'

const { sin, cos, PI, abs } = Math
const hair: Record<Principal, PortraitHair['dye']> = {
  Montresor: [0x231c1b, 0x645045],
  Fortunato: [0x503628, 0xa68c72],
}
const pin = (p: ReturnType<typeof v>): Pin => ({ p, bind: 'head' })

// Side rolls cover the upper ear, not the cheek. Wind each successive
// ribbon further round its spindle, turning the tips back into the hair.
function rolls(g: Comb, full: boolean) {
  for (const k of sides) for (let j = 0; j < (full ? 14 : 9); j++) {
    const phase = j * 2.4 + k, row = full && j % 2 ? 1 : 0
    const width = j % 4 === 0 ? .54 : 6.9 + 1.57 * sin(phase)
    const from = 54 + .93 * j
    const curl = full ? 12.3 : 8.4
    const lift = full ? 9 : 5
    const light = .21 + .15 * cos(j * 6.77) + (j % 4 ? 0 : .29)
    g.sheet(17, width < 2 ? 1 : 4, 113, width, (u, t) => {
      const w = t * 2 - 1, turn = u * curl + phase
      const a = k * (from + 59 * u + 4 * sin(5 * u + j))
      const b = 63 + 6 * row + 17 * u + 4.3 * cos(turn) + w * width * .3 * (1 - .8 * u ** 3)
      const relief = lift + 4 * (1 - w * w) + 3.2 * sin(turn) + 2 * row
      const h = mix(-.43, relief - 7 * u ** 9, ease(0, .23, u))
      return [g.at(direction(a, b), h), g.pigment(light + .25 * (1 - w * w) + .07 * cos(3 * turn))]
    })
  }
}

export function coiffure(who: Principal): PortraitHair {
  const full = who === 'Fortunato'
  return {
    dye: hair[who], line: full ? [34, 49, 32, 100, 117] : [42, 56, 39, 103, 124],
    loft: full ? [7.2, 11.3] : [4.8, 9.1], sweep: full ? 9 : 24,
    kink: full ? 1.22 : .4, silver: full ? .29 : .146,
    crown(g) {
      if (full) whirl(g, 2.34, .44, 3.8)
      else brush(g, 10, .42, 1.8)
      rolls(g, full)
      // The soft down against the widow's peak catches the rim light.
      for (let i = -19; i <= 19; i++) {
        const a = i * 2.4, b = g.edge(a) + .71 * sin(i * 43)
        g.lock(u => polar(a + u * (full ? 7 : 13) + sin(i + u * 5), b - u * (8 + 5 * cos(i))),
          .44 + .28 * sin(i * 21), 2 + 1.5 * sin(i), .47, .34 + .21 * sin(i * 4), 5)
      }
    },
  }
}

export function barber(f: PortraitFit, who: Principal) {
  const full = who === 'Fortunato'
  const random = seed(full ? 5724 : 2819)
  const locks = new Piece(), cheek = new Piece(), ribbon = new Piece()
  removeAtlasHair(f)
  const finishHair = fibre(f)
  f.hair.material.setValues(fibre(f, true))
  const center = f.p.head.clone().setY(f.p.eyeL.y), scalp = measure(f.face.geometry, center)
  flyaways(f, who, finishHair, scalp)
  const root = (a: number, b: number, lift: number) => {
    const d = direction(a, b)
    return center.clone().addScaledVector(d, scalp(d) + lift * mm)
  }
  // A continuous, close-cut layer of dark down beds the sideburns.
  // Stagger the roots and broken ends of the much finer silvered layer
  // above. Both the width and the direction change down the cheekbone.
  for (const k of sides) {
    const sideburn = (r: number, t: number, lift: number, sweep = 0) => {
      const s = 2 * r - 1
      const a = 66.7 + s * (full ? 7.96 : 5.47) - t * (full ? 14.72 - 3.21 * s : 4.21)
      const b = 73.4 + (full ? 48 : 41) * t - 6.5 * s * s * t ** 3 + 2.54 * s * t
      return pin(root(k * (a + sweep - 2 * sin(PI * t)), b, lift))
    }
    cheek.patch(34, 38, (t, r) => {
      const edge = sin(PI * r) ** .52 * sin(PI * t) ** .68
      const shade = .084 + .043 * cos(28 * r + t * 3) + .035 * sin(37 * r - 4 * t)
      return [sideburn(r, t, -.41 + edge * 2.6), blend(...hair[who], shade)]
    })
    const count = full ? 426 : 348
    for (let j = 0; j < count; j++) {
      const r = (j + random()) / count, phase = random() * tau
      const tuft = j % 6 === 0, pale = random() < (full ? .146 : .049)
      const dye = pale ? blend(0x877562, 0xc4b9a8, random()) : blend(...hair[who], .045 + .34 * random())
      const radius = (tuft ? .43 : .082) * (.61 + .84 * random())
      const base = .821 * random() ** 1.8
      const length = .246 + .76 * random()
      const top = Math.min(.929 + (tuft ? .053 : .139) * random(), base + length)
      const rise = (full ? 1.72 : 1.29) + 2.36 * random()
      cheek.patch(13, tuft ? 3 : 1, (t, u) => {
        const w = u * 2 - 1, wave = sin(PI * t)
        const sweep = .97 * sin(phase + 7 * t) + .54 * cos(t * 11 + k) + w * radius * (1 - .92 * t ** 2)
        const relief = rise + wave * (.51 + .62 * cos(phase + t * 12)) - (tuft ? .67 * w * w : 0)
        return [sideburn(r, mix(base, top, t), mix(-.31, relief, ease(0, .23, t)), sweep),
          fade(dye, .61 + .13 * wave + .34 * t)]
      })
    }
  }
  // Gather independent locks at the occiput and carry them through the
  // black silk knot. The short queue clears the standing collar on a bow.
  const tie = center.clone().add(v(full ? -.005 : .004, full ? -.064 : -.073, full ? -.127 : -.12))
  for (let j = 0; j < 347; j++) {
    const r = j / 346, phase = j * 2.4, fine = j % 6 !== 0
    const ink = blend(...hair[who], .22 + .18 * cos(phase) + (fine ? .21 * random() : 0))
    const hairWidth = .064 + .141 * random(), tip = .72 + .45 * random()
    locks.patch(29, fine ? 1 : 4, (t, u) => {
      const w = 2 * u - 1, ridge = 1 - w * w, k = 2 * r - 1, wave = sin(8 * t + phase)
      const width = fine ? hairWidth * (1 - .93 * t ** 5) : (8 - 6 * ease(.1, .68, t)) * (1 - .949 * t ** 5)
      const a = 180 - k * (66 - 31 * t) + width * w * .51
      const d = 59 + 48 * t + 3 * wave
      const p = root(a, d, mix(-.42, (fine ? 14 : 7) + 5 * ridge + 1.7 * wave, ease(0, .12, t)))
      const free = ease(.705, 1, t), reach = (full ? .039 : .063) * (1 + .18 * cos(phase)) * tip
      const tipWidth = fine ? 1 : 1 - .971 * t ** 6
      const tail = tie.clone().add(v(.014 * k * (1 + .36 * free) + mm * (width * w + 2.2 * wave + free * 2 * sin(12 * t + j)),
        .11 * (.705 - t) - reach * free + .004 * wave,
        .013 * sin(phase) - free * (.014 + .005 * wave) - (fine ? .004 : .003 * ridge * tipWidth)))
      p.lerp(tail, ease(.2, .695, t))
      return [pin(p), fade(ink, .68 + .25 * ridge + .13 * cos(14 * t + j))]
    })
  }
  const tape = full ? 0x532531 : silk
  ribbon.patch(32, 8, (u, t) => {
    const a = tau * u, h = .0185 + .0011 * cos(t * 19 + sin(3 * a))
    return [pin(tie.clone().add(v(h * sin(a), .026 * (t - .5), h * cos(a)))), fade(tape, .76 + t * .32)]
  })
  for (const k of sides) {
    ribbon.patch(19, 7, (u, t) => {
      const arch = sin(PI * u), w = t * 2 - 1
      const p = tie.clone().add(v(k * (.008 + .043 * arch), w * (.008 + .009 * arch) + k * .006 * u,
        -.012 - .012 * sin(tau * u) - .004 * cos(tau * t)))
      return [pin(p), fade(tape, .83 + .16 * arch + .16 * cos(t * 7))]
    })
    ribbon.patch(8, 14, (u, t) => {
      const p = tie.clone().add(v(k * (.009 + .027 * t) + (u - .5) * .016, -.046 * t + .007 * abs(u - .5),
        -.014 - .01 * t - .006 * sin(t * 9 + k) - .003 * cos(u * 4)))
      return [pin(p), fade(tape, .78 + .26 * sin(PI * u))]
    })
  }
  // Only these head-bound meshes can take the worker's extra rigid
  // flyaways. The facial strands keep all six deformed surfaces.
  stitch(f, 'Sideburns and down', cheek, finishHair).userData.refineAs = 'Hair'
  stitch(f, 'Gathered queue', locks, finishHair).userData.refineAs = 'Hair'
  stitch(f, 'Queue ribbon', ribbon, finish(f, 'satin', .11))
  whiskers(f, who, finishHair)
}
