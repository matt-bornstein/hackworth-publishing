import { brass, lacquer, matte, nickel, satin, sides, spline, tau, walnut, type Skin, type V, type Workshop } from './workshop.ts'

export type BoatKind = 'yacht' | 'launch' | 'rowboat'
// A table of offsets from aft to forward: sheer Z / half-beam / freeboard,
// waterline Z / half-beam, keel Z / depth. Separate water and deck lengths
// allow the long counter stern and overhanging bow of the schooner.
export type Station = [number, number, number, number, number, number, number]
export interface Frame { rail: V; water: V; keel: V }
export const white = lacquer(0xfff9e8)
export const navy = lacquer(0x122e43)
export const teak = satin(0xb9804e)
export const mahogany = lacquer(0x8e4020)
export const fir = lacquer(0xb87339)
export const cord = matte(0xd4b78e)
export const copper = satin(0x742f25)
const green = lacquer(0x184638)

export function between(a: V, b: V, t: number): V {
  return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t]
}

export function offset([x, y, z]: V, dx = 0, dy = 0, dz = 0): V {
  return [x + dx, y + dy, z + dz]
}

export function side([x, y, z]: V, s: number): V {
  return [s * x, y, z]
}

export function topside({ water, rail }: Frame, t: number, s = 1): V {
  const counter = Math.max(0, Math.min(1, (water[2] - rail[2]) / (rail[1] * .54)))
  const f = t + counter * (1 - Math.max(0, 1 - t * 1.52) ** 2 - t)
  const [x, , z] = between(water, rail, f)
  return [s * (x + .018 * rail[0] * Math.sin(t * Math.PI)), rail[1] * t, z]
}

function bottom({ water, keel }: Frame, t: number, s: number): V {
  const [x, , z] = between(keel, water, t)
  return [x * s, keel[1] * Math.sqrt(1 - t ** 2), z]
}

/** Loft the two halves through corresponding frames, closing each strake at both ends. */
export function hull(m: Workshop, kind: BoatKind, stations: Station[]) {
  const divisions = (stations.length - 1) * 3
  // The moored skiff is within touching distance of the pier. Fair its
  // planks between the original rib stations, preserving the fittings' offsets.
  const step = kind === 'rowboat' ? 3 : 1
  const count = divisions * step
  const rails = spline(stations.map(([z, x, y]) => [x, y, z]), count)
  const water = spline(stations.map(a => [a[4], 0, a[3]]), count)
  const keel = spline(stations.map(a => [kind === 'yacht' ? .023 : .004, -a[6], a[5]]), count)
  const frames = rails.map((rail, i): Frame => ({ rail, water: water[i], keel: keel[i] }))
  function strake(skin: Skin, profile: (frame: Frame, s: number) => V[], tones?: number[]) {
    for (const s of sides) {
      m.panel(skin, frames.map(f => profile(f, s)), s < 0, i => tones?.[i] ?? 1)
      const end = s < 0 ? frames[0] : frames.at(-1)!
      const left = profile(end, -1)
      const right = profile(end, 1)
      m.panel(skin, left.map((p, i) => [p, right[i]]), s < 0)
    }
  }
  function band(skin: Skin, ...heights: number[]) {
    strake(skin, (f, s) => heights.map(t => topside(f, t, s)))
  }
  const yacht = kind === 'yacht'
  const launch = kind === 'launch'
  const antifouling = yacht ? copper : launch ? navy : green
  strake(antifouling, (f, s) => [0, .28, .54, .76, .92, .986, 1].map(t => bottom(f, t, s)))
  m.panel(antifouling, keel.map(p => [side(p, -1), p]))
  band(yacht ? navy : launch ? white : green, 0, .102)
  if (yacht) {
    strake(white, (f, s) => [.102, .16, .25, .357, .495, .588, .66, .805, .853, .87].map(t => topside(f, t, s)),
      [.768, .879, .932, .98, 1, 1, 1, 1, .955, .861])
  } else if (launch) {
    for (let j = 0; j < 7; j++) {
      const t = .102 + .768 * j / 7
      const next = .102 + .768 * (j + 1) / 7
      strake(mahogany, (f, s) => [
        topside(f, t, s), offset(topside(f, t + .009, s), s * .002),
        offset(topside(f, t + .021, s), s * .002),
        offset(topside(f, .5 * (t + next), s), s * .001), topside(f, next, s),
      ], [.31, .825, 1, j % 2 ? .87 : .97, j % 2 ? .78 : .89])
    }
  } else {
    // Coved shadow under each lap, an eased outer land for the copper nails,
    // then a shallow belly. The lap fades almost flush at the stem.
    const land = [[0, 0], [.002, .003], [.003, .008], [.007, .011], [.015, .012],
      [.033, .0114], [.066, .009], [.104, .005], [.143, .0003], [.1536, 0]]
    for (let j = 0; j < 5; j++) {
      strake(white, (f, s) => land.map(([dt, out]) =>
        offset(topside(f, .102 + .1536 * j + dt, s), s * out * Math.min(1, f.rail[0] * 3.1))),
      [.29, .44, .61, .87, 1, .975, .982, .925, .874, .769])
    }
  }
  band(yacht ? brass : launch ? nickel : green, .87, .897)
  band(yacht ? navy : launch ? walnut : green, .897, .951)
  band(yacht ? white : launch ? mahogany : green, .951, 1)
  const radius = yacht ? .053 : launch ? .023 : .021
  const ribs = frames.filter((_, i) => i % step === 0)
  const sheer = ribs.map(f => f.rail)
  for (const s of sides) {
    m.pipe(launch ? nickel : walnut, sheer.map(p => side(p, s)), radius, divisions + 5)
    m.pipe(yacht ? brass : launch ? nickel : green, ribs.map(f => topside(f, .897, s)),
      radius * .31, divisions * 2, 7)
    m.pipe(walnut, ribs.map(f => topside(f, .951, s)), radius * .4, divisions * 2, 7)
  }
  m.rod(walnut, side(sheer[0], -1), sheer[0], radius)
  return ribs
}

/** Round over the margins of each plank, with seams dropping into the dark
 * caulking. Stagger the butts and fasteners as on a swept teak deck. */
export function deck(m: Workshop, frames: Frame[], planks: number, crown: number, skin = teak) {
  const big = planks > 20
  const columns = Array.from({ length: planks * 6 + 1 }, (_, i) => (
    Math.floor(i / 6) + [0, .022, .061, .5, .939, .978][i % 6]) * 2 / planks - 1)
  const rows = frames.map(({ rail: [w, y, z] }) => {
    // Fade both crown and caulking into the skiff's narrow stem cap.
    const taper = !big && skin === teak ? Math.min(1, w / .117) : 1
    return columns.map((u, i): V => [
      w * u, y + crown * taper * (1 - u * u) - [.004, .002, .0003, 0, .0003, .002][i % 6] * taper, z,
    ])
  })
  m.panel(skin, rows, true, (i, j) => {
    const plank = Math.floor(i / 6)
    const shade = [1, .877, .947, .91, 1.059][plank % 5]
    return shade * [.111, .273, .939, 1, .932, .281][i % 6] * (1 + .045 * Math.sin(j * .635 + i * .532))
  })
  for (let i = 0; i < planks; i++) {
    for (let j = 1 + i * 3 % 7; j < rows.length - 1; j += 7) {
      const [a, b] = [rows[j][6 * i + 1], rows[j][6 * i + 5]]
      if (b[0] - a[0] < .055 || (big && Math.abs(a[0]) < 1.21 && a[2] < 4 && a[2] > -6)) continue
      m.rod(walnut, offset(a, 0, .002), offset(b, 0, .002), .0025, 4, .0025, false)
      for (const s of sides) {
        const p = offset(between(a, b, s > 0 ? .27 : .73), 0, 0, .021 * s)
        m.rod(big ? walnut : brass, offset(p, 0, -.006), offset(p, 0, .006), big ? .008 : .005, 7)
      }
    }
  }
}

/** Continuous three-strand hawser. The lobes of the cross-section twist
 * around the fibre as the rope winds out from the middle of the flake. */
export function coil(m: Workshop, at: V, radius: number, strand: number) {
  const turns = 3
  const sections = 144
  const rows: V[][] = []
  for (let j = 0; j <= sections; j++) {
    const a = j / sections * tau * turns
    const r = radius - 2.12 * strand * turns * (1 - j / sections)
    const circle: V[] = []
    for (let i = 0; i <= 9; i++) {
      const phi = i * tau / 9
      const rho = strand * (.904 + .096 * Math.cos(3 * phi + 14 * a))
      const radial = r + rho * Math.cos(phi)
      circle.push(offset(at, radial * Math.cos(a), rho * Math.sin(phi), radial * Math.sin(a)))
    }
    rows.push(circle)
  }
  m.panel(cord, rows, false, (i, j) => .896 + .104 * Math.cos(i * tau / 3 + j / sections * tau * turns * 14))
  return offset(at, radius)
}

export function cleat(m: Workshop, at: V, scale = 1) {
  const [x, y, z] = at
  m.box(brass, [x, y + .004, z], [.066 * scale, .017 * scale, .191 * scale], .006)
  for (const s of sides) {
    m.rod(brass, [x, y, z + s * .041 * scale], [x, y + .065 * scale, z + s * .041 * scale], .022 * scale, 8, .016 * scale)
    m.rod(walnut, [x, y, z + s * .078 * scale], [x, y + .017 * scale, z + s * .078 * scale], .007 * scale, 6)
  }
  m.rod(brass, [x, y + .065 * scale, z - .122 * scale], [x, y + .065 * scale, z + .122 * scale], .021 * scale)
}

export function pennant(m: Workshop, at: V, length: number, height: number, cloth: Skin) {
  const rows: V[][] = []
  for (let j = 0; j <= 25; j++) {
    const u = j / 25
    const wave = Math.sin(u * Math.PI * 2.4)
    rows.push([0, .057, .32, .56, .84, .943, 1].map((t): V => offset(at,
      .136 * length * wave + .038 * height * Math.sin(u * 11 + t * 7) * Math.sin(u * Math.PI),
      height * ((t - .5) * (1 - u * .975) - .21 * u + .055 * wave), -length * u)))
  }
  m.panel(cloth, rows, false, (i, j) => i === 0 || i === 6 || j === 0 ? .59 : 1)
  m.rod(cord, rows[0][0], rows[0][6], height * .023)
}
