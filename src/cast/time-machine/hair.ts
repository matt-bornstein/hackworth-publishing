import { brush, parting, whirl, type Comb, type PortraitHair } from '../portrait'
import { degree, direction, mix, polar, q, smooth } from '../fitting/scalp'
import { sides, v } from '../fitting/cut'
import { isEloi, isMorlock, type Eloi, type Morlock, type Sitter, type Victorian } from './studies'

const { sin, cos, abs, PI } = Math

/** Low pinned hair. The plaits start in two fans above the ears, turn
 * around the nape and thread in and out of a coil on the occiput. */
function coil(g: Comb, y: number, width: number, tilt: number) {
  parting(g, 3, -13, .6)
  const centre = g.at(direction(180, 90 - y * .51), 14)
  for (const k of sides) for (let j = 0; j < 11; j++) {
    const root = k * (112 + j * 6), low = 61 + .13 * j * j
    const start = k * (j * .53 + .7)
    g.sheet(32, 4, 245, 19, (u, t) => {
      const w = 2 * t - 1, lift = 1 - w * w, roll = start + k * 6.7 * u
      const tuck = smooth((u - .79) / .21)
      const radius = width * (.76 + .17 * sin(j * 1.4)) + w * 9 + 2.8 * cos(roll * 4)
      const x = cos(roll) * radius
      const fall = v(x, sin(roll) * radius * .85 + tilt * x,
        12 * tuck - (15 + 12 * sin(j * 1.83) + lift * 6 + 4 * sin(roll * 4)))
        .multiplyScalar(g.mm).add(centre)
      const d = direction(root + k * (w * 6 + 24 * u), low + 13 * u)
      const base = g.at(d, mix(-.4, 8 + 4 * lift, smooth(11 * u)))
      return [base.lerp(fall, smooth(4 * u)), g.pigment(.16 + .24 * lift + .11 * sin(j * 5 + u * 9))]
    })
  }
}

// A few lengths have broken free of the old brushed-back wave, but the
// widow's peak and the sweep of the temples identify the man throughout.
function swept(g: Comb, loosen: number) {
  brush(g, -15, .73 + 2 * loosen, 2.6 + 13 * loosen)
  for (let i = -5; i <= 5; i++) {
    const start = polar(3 * i, 35 + 5 * sin(i))
    const end = q(3 * i + 9, 51 + 8 * loosen + 2 * cos(i))
    g.lock(u => start.clone().lerp(end, u).add(q(14 * sin(u * PI), -7 * sin(5 * u))),
      7, 6.2, 3 + 10 * loosen * cos(i) ** 2, .53 + .19 * sin(i * 19), 10)
  }
  for (const k of sides) for (let i = -3; i <= 3; i++) {
    g.lock(u => polar(k * (56 + i * 2 + 51 * u), 51 + i * 2 + 11 * u + 4 * sin(5 * u + i)),
      i % 2 ? 1.5 : 9, 6, 2 + 7 * loosen, .68 + .17 * cos(i * 7))
  }
}

const london: Record<Victorian, PortraitHair> = {
  traveller: { dye: [0x483933, 0xb9ada2], line: [32, 49, 37, 112, 118], loft: [6, 10], sweep: 29,
    silver: .49, crown: g => swept(g, 0) },
  narrator: { dye: [0x331f17, 0x86513b], line: [44, 52, 46, 97, 116], loft: [4, 9], sweep: 18,
    part: -14, crown: g => parting(g, -7, 5, .78) },
  filby: { dye: [0x892d13, 0xf4813c], line: [46, 52, 41, 104, 113], loft: [9, 14], sweep: 7,
    kink: 2.1, crown: g => {
      whirl(g, -2.3, .62, 10)
      for (let i = -10; i <= 10; i++) {
        const a = i * 4.7
        g.lock(u => polar(a + sin(u * 5) * 13, g.edge(a) - 1 - 30 * u), 12, 9, 15 + 11 * cos(i * 7), .61, 9)
      }
    } },
  doctor: { dye: [0x827663, 0xf5e5ca], line: [24, 37, 27, 108, 112], loft: [6, 3], sweep: 31,
    silver: .51, part: 7, crown: g => parting(g, -10, -2) },
  mayor: { dye: [0x39291e, 0xa98063], line: [34, 44, 37, 112, 117], loft: [8, 5], sweep: 17,
    part: 16, silver: .37, crown: g => parting(g, 8, -10, 1.55) },
  youth: { dye: [0x936036, 0xf9d995], line: [52, 56, 48, 89, 121], loft: [8, 15], sweep: 4,
    part: 0, kink: 2, crown: g => parting(g, 13, 7, 4) },
  psychologist: { dye: [0x241c1b, 0x6b5552], line: [38, 51, 34, 106, 124], loft: [3, 7],
    sweep: 33, silver: .16, crown: g => brush(g, 24, .26, 1) },
  editor: { dye: [0x38231b, 0x9d6541], line: [49, 57, 46, 92, 110], loft: [4, 14], sweep: 23,
    part: -19, crown: g => parting(g, 8, -13, 1.33) },
  journalist: { dye: [0x140e0f, 0x443633], line: [50, 54, 52, 101, 117], loft: [6, 12],
    sweep: -4, kink: 1.8, crown: g => whirl(g, 3.8, 1.6, 7) },
  silent: { dye: [0x1d1517, 0x67483d], line: [41, 48, 36, 107, 128], loft: [10, 8], sweep: -1,
    kink: 1.4, part: 11, crown: g => parting(g, 14, 9, 4) },
  watchett: { dye: [0x37281e, 0xa48872], line: [48, 52, 46, 93, 123], loft: [4, 6], sweep: 23,
    part: 2, silver: .22, crown: g => coil(g, -12, 28, .084) },
  servant: { dye: [0x241f1c, 0x76675a], line: [40, 51, 41, 89, 109], loft: [3, 5], sweep: 32,
    part: -16, silver: .18, crown: g => parting(g, -8, -12) },
  hillyer: { dye: [0x311b11, 0x794832], line: [52, 55, 48, 99, 112], loft: [5, 13], sweep: 11,
    kink: 1.5, crown: g => brush(g, -27, 2, 5) },
  cabman: { dye: [0x291d18, 0x8e7058], line: [37, 48, 34, 115, 122], loft: [7, 4], sweep: -5,
    silver: .33, kink: 2, crown: g => whirl(g, 1.25, -.96, 6) },
  scholar: { dye: [0x76614b, 0xf4e6d1], line: [19, 24, 20, 106, 121], loft: [11, 2.6], sweep: 11,
    silver: .58, crown: g => brush(g, 35, .23, 1) },
  porter: { dye: [0x181613, 0x664f41], line: [41, 53, 45, 101, 108], loft: [3, 5], sweep: 10,
    crown: g => whirl(g, -1.14, 3, 3) },
  parcels: { dye: [0x120e0c, 0x503124], line: [49, 55, 50, 94, 115], loft: [4, 6], sweep: 4,
    kink: 2.4, crown: g => whirl(g, 5.4, -.72, 4) },
  lamps: { dye: [0x514438, 0xc0a98d], line: [30, 43, 33, 116, 116], loft: [8, 5], sweep: 23,
    silver: .52, crown: g => brush(g, -8, 1.78, 2) },
  passenger: { dye: [0x1b1314, 0x573126], line: [49, 56, 51, 97, 122], loft: [7, 9], sweep: 23,
    part: 0, kink: 1.22, crown: g => coil(g, 3, 36, -.13) },
  commuter: { dye: [0x59251a, 0xaa4b2e], line: [47, 53, 43, 95, 120], loft: [7, 10], sweep: 19,
    part: 13, crown: g => coil(g, -21, 26, .31) },
  clerk: { dye: [0x432218, 0xa36144], line: [45, 51, 50, 99, 111], loft: [4, 7], sweep: 21,
    part: 14, crown: g => parting(g, -2, 1, .97) },
}

// 5:3. A cropped line visible around cheek and neck even from below.
// Each curtain ringlet winds around its own radial axis, starting under
// the skin rather than on the combed foundation. Give it a split tip.
function ringlets(g: Comb, curl: number, lean: number, spring: number) {
  whirl(g, .52 * curl, lean, spring)
  for (const side of sides) for (let j = 0; j < 13; j++) {
    const a = side * (63 + 9.4 * j)
    const phase = lean + j * 7.82 + side
    const start = direction(a, 56 + 5 * cos(phase))
    const root = g.at(start, 0)
    const across = v(cos(a * degree), 0, -sin(a * degree))
    const out = direction(a, 90)
    const length = 91 + 26 * smooth((j - 1) / 7) + 6 * sin(phase) + spring * .7
    const r = (9 + 2 * cos(phase)) * g.mm
    for (const fine of [false, true]) g.sheet(16, fine ? 1 : 4, length, fine ? 1.8 : 19, (u, t) => {
      const w = 2 * t - 1
      const d = start.clone().addScaledVector(across, .07 * w).normalize()
      const theta = phase + (fine ? .41 : 0) + curl * u * (1 + .1 * cos(phase))
      const flare = r * (1 - .71 * u ** 8)
      const b = (fine ? .085 : 1) * w * (1 - .91 * u ** 5)
      const lift = (fine ? 6 : 5 - 6 * w * w) + 3 * sin(theta * 2)
      const point = root.clone().addScaledVector(across, flare * (cos(theta) + b))
        .addScaledVector(out, (20 + 10 * sin(u * PI) + lift) * g.mm + flare * sin(theta))
      point.y -= g.mm * length * u
      const pigment = .28 + .13 * sin(phase + u * 4) + (fine ? .43 : .33 * (1 - w * w))
      return [g.at(d, -.41).lerp(point, smooth(4.7 * u)), g.pigment(pigment)]
    })
  }
}

function crop(dye: PortraitHair['dye'], line: PortraitHair['line'], loft: PortraitHair['loft'],
  curl: number, lean: number, spring: number): PortraitHair {
  return { dye, line, loft, sweep: 6 * sin(lean), kink: 2.2,
    crown: g => ringlets(g, curl, lean, spring) }
}

const orchard: Record<Eloi, PortraitHair> = {
  weena:     crop([0xab6924, 0xffdf85], [48, 55, 50, 94, 117], [10, 13], 10.7, -.7, 7),
  purple:    crop([0x743d2b, 0xd5895b], [46, 53, 43, 99, 114], [8, 15], -8.2, 2, 10),
  check:     crop([0x51291a, 0xb7794d], [52, 51, 48, 94, 122], [7, 10], 12.4, .4, 5),
  teacher:   crop([0xb88f56, 0xffedbd], [45, 57, 47, 97, 115], [11, 9], -9.4, -1.8, 8),
  blossom:   crop([0x8b4625, 0xef9f56], [44, 56, 46, 101, 123], [9, 14], 9.1, .86, 6),
  saffron:   crop([0x603822, 0xc48651], [52, 53, 49, 91, 115], [10, 11], -9.8, .3, 9),
  apricot:   crop([0xa76c3a, 0xffd299], [48, 55, 42, 95, 111], [6, 12], 13.4, -.51, 4),
  porcelain: crop([0x613721, 0xc67d51], [46, 52, 51, 97, 121], [8, 13], -8.7, -2.1, 6),
  borage:    crop([0x904d30, 0xe5a174], [42, 49, 45, 93, 109], [6, 8], -10.2, -.2, 7),
  fern:      crop([0x7c4124, 0xba8a4b], [48, 52, 44, 95, 119], [10, 15], 8.4, 1.7, 9),
  coral:     crop([0x633221, 0xa16849], [50, 55, 49, 97, 121], [11, 10], -11.7, 2.9, 5),
  iris:      crop([0x895135, 0xd99866], [48, 54, 51, 103, 123], [9, 15], 9.7, -2.1, 8),
  rose:      crop([0xac7343, 0xe3b467], [44, 56, 49, 96, 120], [8, 14], 11.6, .7, 8),
  citron:    crop([0x976637, 0xefbb84], [43, 52, 41, 94, 116], [8, 11], -12.2, .97, 4),
  hazel:     crop([0x6c3822, 0xb97547], [49, 54, 52, 92, 118], [6, 16], -7.4, -1, 10),
  lagoon:    crop([0x925330, 0xe1a474], [46, 53, 44, 96, 116], [11, 9], 13.6, -2.2, 7),
  small:     crop([0x99572c, 0xfbb869], [50, 54, 51, 89, 117], [8, 12], 12.2, -.4, 6),
}

// The thin locks over the nape merge into a separately skinned dorsal
// fringe on the shoulders. This section turns with the head.
function lank(g: Comb, drift: number, fall: number, wave: number) {
  brush(g, drift, wave, 6)
  for (const side of sides) for (let j = 0; j < 17; j++) {
    const a = (68 + j * 7.1) * side, phase = j * 7.11 + side
    const length = fall - 59 * cos(a * degree) + 24 * sin(phase)
    const end = v(107 * sin(a * degree), -length, -85 + 87 * cos(a * degree))
    const across = v(cos(a * degree), 0, -sin(a * degree))
    for (const fine of [false, true]) g.sheet(15, fine ? 1 : 4, length, fine ? 1.6 : 25, (u, t) => {
      const w = 2 * t - 1
      const d = direction(a + 4 * w, 55 + 24 * u + 7 * sin(phase))
      const base = g.at(d, mix(-.44, 13 + 6 * (1 - w * w), smooth(9 * u)))
      const billow = 1 + .62 * wave
      const fringe = end.clone().addScaledVector(across, drift * u * .38 + w * (fine ? .8 : 13) * (1 - .94 * u ** 3)
        + billow * (6 * sin(8 * u + phase) + (fine ? 6 : 0)))
      fringe.z -= (1 - w * w) * 9 + billow * sin(11 * u + phase) * 6 + (fine ? 11 : 0)
      fringe.y += (1 - u) * length
      const f = .12 + .22 * abs(cos(phase + u)) + (fine ? .49 : .34 * (1 - w * w))
      return [base.lerp(fringe.multiplyScalar(g.mm).add(g.center), smooth((u - .21) / .54)), g.pigment(f)]
    })
  }
}
const underground: Record<Morlock, PortraitHair> = {
  fugitive: { dye: [0xb7a78b, 0xfff0cc], line: [38, 46, 42, 105, 122], loft: [11, 7],
    sweep: 9, kink: 2.3, crown: g => lank(g, -22, 158, 2.3) },
  scout: { dye: [0xc2b499, 0xf6efd9], line: [42, 51, 39, 97, 113], loft: [6, 10],
    sweep: 24, kink: .7, crown: g => lank(g, 19, 176, .7) },
  runner: { dye: [0xb4a88e, 0xe4dabc], line: [43, 47, 45, 92, 117], loft: [8, 6],
    sweep: 28, kink: 1.4, crown: g => lank(g, -8, 128, 1.4) },
  carrier: { dye: [0xad9875, 0xffefcb], line: [35, 51, 36, 102, 123], loft: [10, 12],
    sweep: 15, kink: 1.8, crown: g => lank(g, 6, 164, 1.8) },
  fingers: { dye: [0xb9ab89, 0xf6efce], line: [46, 53, 47, 111, 128], loft: [7, 5],
    sweep: 20, kink: .28, crown: g => lank(g, 28, 192, .28) },
  climber: { dye: [0xac9d85, 0xece1be], line: [40, 48, 46, 103, 119], loft: [9, 11],
    sweep: 6, kink: 2.87, crown: g => lank(g, -17, 174, 2.87) },
  sentinel: { dye: [0xb2a792, 0xf2edce], line: [29, 45, 36, 109, 124], loft: [12, 6],
    sweep: 17, kink: 1.28, crown: g => lank(g, -6, 148, 1.28) },
  groper: { dye: [0xb8aa85, 0xfff2d4], line: [39, 52, 43, 104, 114], loft: [8, 13],
    sweep: 14, kink: 3, crown: g => lank(g, 24, 181, 3) },
}

export type Dressing = 'brushed' | 'wet' | 'wind' | 'ash' | 'later'
export function hair(id: Sitter, state: Dressing): PortraitHair {
  if (isMorlock(id)) return underground[id]
  if (isEloi(id)) return orchard[id]
  const base = london[id]
  if (id === 'narrator' && state === 'later') {
    return { ...base, line: [42, 51, 44, 96, 115], silver: .43, dye: [0x3d2b21, 0xb39076] }
  }
  if (id !== 'traveller' || state === 'brushed') return base
  const ash = state === 'ash', wet = state === 'wet'
  return { ...base, dye: ash ? [0x756b60, 0xded7c8] : wet ? [0x352c27, 0x9b8f82] : base.dye,
    loft: wet ? [4, 5] : [9, 14], kink: ash ? 3.1 : 2, sweep: ash ? 18 : 26, silver: ash ? .65 : .44,
    crown: g => swept(g, ash ? 1 : wet ? .46 : .73) }
}
