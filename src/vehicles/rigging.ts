import { brass, matte, sides, steel, tau, walnut, type V, type Workshop } from './workshop.ts'
import { between, cord, fir, offset, pennant, side, type Frame } from './shipyard.ts'

const canvas = matte(0xfff3d9)
const tar = matte(0x433832)

// The same cut works for a four-sided gaff sail and a triangular topsail
// or jib. At the head of the latter leave a small flat for the headboard.
function sail(m: Workshop, tack: V, clew: V, throat: V, peak: V | null, gores: number, draft: number) {
  const head = peak ?? offset(throat, 0, -.012, -.054)
  function cloth(u: number, v: number): V {
    const at = between(between(tack, throat, v), between(clew, head, v), u)
    const fullness = Math.sin(u * Math.PI)
    const taper = 1 - v * (peak ? .36 : .986)
    const ripple = .017 * (1 - Math.cos(u * gores * tau))
    const tension = Math.sin(9 * Math.PI * (u - .384 * v)) * Math.exp(-4.6 * v)
      + Math.sin(11 * Math.PI * (u + .297 * v)) * Math.exp(-5.2 * (1 - v))
    const billow = (draft * fullness + ripple + .078 * fullness * tension) * Math.sin(v * Math.PI) ** .66
    return offset(at, taper * billow, -.098 * fullness * taper * (1 - v))
  }
  // Each bolt of cotton has its own shallow belly and shaded stitched edges.
  const columns = Array.from({ length: gores * 8 + 1 }, (_, i) =>
    (Math.floor(i / 8) + [0, .011, .044, .247, .5, .753, .956, .989][i % 8]) / gores)
  const rows = [0, .008, .036, .081, .129, .179, .19, .201, .249, .304, .315, .326, .39,
    .454, .535, .618, .701, .779, .848, .903, .945, .982, .995, 1]
  m.panel(canvas, rows.map(v => columns.map(u => cloth(u, v))), false,
    (i, j) => (i % 8 === 0 ? .642 : 1 - (Math.floor(i / 8) % 3) * .028) *
      (j === 0 || j === rows.length - 1 || (peak && (rows[j] === .19 || rows[j] === .315)) ? .775 : 1))
  m.pipe(cord, Array.from({ length: 13 }, (_, i) => cloth(i / 12, 0)), .014, 24, 6)
  m.rod(cord, clew, head, .019, 5)
  m.rod(cord, tack, throat, .022, 5)
  if (peak) {
    // Two rows of reef points hanging loose on either side.
    for (const v of [.19, .315]) {
      for (let i = 1; i < gores; i++) {
        const a = cloth(i / gores, v)
        m.ring(brass, a, [1, 0, .1], .036, .01, 10, 5)
        for (const s of sides) {
          m.pipe(cord, [a, offset(a, s * .055, -.054), offset(a, s * .064, -.212, .047)], .012, 4, 5)
        }
      }
    }
  }
}

function spar(m: Workshop, a: V, b: V, radius: number) {
  m.rod(fir, a, b, radius, 12, radius * .76)
  for (const u of [.027, .948]) {
    const r = radius * (1.095 - .24 * u)
    m.rod(brass, between(a, b, u), between(a, b, u + .016), r, 10, r, false)
  }
}

/** The lower shrouds are set up with paired lignum-vitae deadeyes.
 * An alternating lanyard runs through the three holes in each disc. */
function shroud(m: Workshop, start: V, hounds: V) {
  const s = Math.sign(start[0])
  const low = between(start, hounds, .031)
  const high = between(start, hounds, .073)
  m.rod(tar, high, hounds, .019, 6)
  m.rod(steel, offset(start, s * .01, -.166), low, .027)
  for (const p of [low, high]) {
    m.rod(walnut, offset(p, -.052), offset(p, .052), .1, 16)
    m.ring(tar, p, [1, 0, 0], .098, .018, 17, 6)
    for (const u of [-1, 0, 1]) {
      const v = u === 0 ? .045 : -.026
      m.rod(tar, offset(p, -.055, v, u * .052), offset(p, .055, v, u * .052), .017, 8)
    }
  }
  for (const u of [-1, 0, 1]) {
    const v = u === 0 ? .045 : -.026
    const x = s * (u === 0 ? -.062 : .062)
    m.rod(cord, offset(low, x, v, u * .052), offset(high, x, v, u * .052), .014, 6)
  }
}

function pinRail(m: Workshop, foot: V, s: number) {
  const at = (x: number, y: number, z = 0) => offset(foot, s * x, y, z)
  for (const t of sides) {
    m.rod(fir, at(.389, 0, t * .232), at(.389, .79, t * .232), .036)
    m.rod(brass, at(.389, .739, t * .232), at(.389, .866, t * .232), .049)
  }
  m.box(walnut, at(.397, .751), [.211, .068, .652], .016)
  for (let i = -1; i <= 1; i++) {
    m.rod(brass, at(.449, .601, .154 * i), at(.449, .869, .154 * i), .017, 8, .024)
    m.oval(fir, at(.449, .904, .154 * i), [.034, .068, .034], 10)
  }
  const coil: V[] = []
  for (let j = 0; j <= 52; j++) {
    const a = j * tau / 13
    coil.push(at(.517 + .0009 * j, .509 + .312 * Math.cos(a), (.097 + .00036 * j) * Math.sin(a)))
  }
  m.pipe(cord, coil, .014, 98, 6)
  m.pipe(cord, [at(.449, .823), coil[0], at(.539, .771, .007)], .017, 7)
}

function block(m: Workshop, at: V) {
  m.oval(walnut, at, [.082, .144, .106], 14)
  m.rod(brass, offset(at, -.099), offset(at, .099), .034, 10)
  for (const s of sides) {
    m.pipe(steel, [offset(at, 0, -.159), offset(at, s * .082), offset(at, 0, .159)], .018, 9, 6)
  }
}

function mast(m: Workshop, frames: Frame[], main: boolean) {
  const foot: V = main ? [0, 1.161, -1.358] : [0, 1.362, 4.253]
  const truck: V = main ? [0, 19.326, -2.314] : [0, 16.817, 3.521]
  const at = (y: number) => between(foot, truck, (y - foot[1]) / (truck[1] - foot[1]))
  const boom = at(main ? 3.317 : 3.22)
  const gaff = at(main ? 12.47 : 11.067)
  const clew: V = main ? [1.23, 3.71, -9.52] : [.842, 3.484, -.956]
  const peak: V = main ? [.966, 16.32, -7.407] : [.58, 14.08, .612]
  const spread = offset(gaff, 0, -.51, .019)
  const width = main ? 1.291 : 1.014
  m.rod(fir, foot, spread, .165, 28, .105)
  m.rod(fir, spread, truck, .103, 20, .047)
  m.rod(walnut, offset(spread, -width), offset(spread, width), .061)
  m.rod(brass, foot, offset(foot, 0, .293), .196, 16)
  m.rod(brass, offset(spread, 0, -.146), offset(spread, 0, .151), .128, 12)
  m.oval(brass, truck, [.081, .088, .081], 8)
  spar(m, boom, between(boom, clew, 1.038), .096)
  spar(m, gaff, between(gaff, peak, 1.053), .082)
  const tack = offset(boom, 0, .132, -.19)
  const throat = offset(gaff, 0, -.174, -.138)
  sail(m, tack, offset(clew, 0, .103), throat, offset(peak, 0, -.109), main ? 12 : 8, main ? .931 : .597)
  sail(m, offset(gaff, 0, .207, -.134), offset(peak, 0, .039, .165),
    offset(truck, 0, -.531, -.095), null, main ? 7 : 5, .491)
  for (let i = 0; i < 10; i++) {
    const u = i / 10
    m.ring(walnut, between(boom, gaff, u), [0, 1, 0], .18 - u * .04, .017, 20, 6)
  }

  for (const s of sides) {
    const perch = offset(spread, width * s)
    const plate = (i: number) => side(frames[i].rail, s)
    const aft = plate(main ? 13 : 21)
    const fore = plate(main ? 15 : 23)
    const hounds = offset(spread, s * .114)
    m.rod(tar, aft, perch, .018, 5)
    m.rod(tar, perch, truck, .016, 5)
    shroud(m, aft, hounds)
    shroud(m, fore, hounds)
    pinRail(m, foot, s)
    for (let j = 0; j < 16; j++) {
      const v = .107 + .045 * j
      m.rod(tar, between(aft, hounds, v), between(fore, hounds, v), .012, 4, .012, false)
    }
    const tackle = between(gaff, peak, .739)
    m.rod(cord, offset(truck, s * .055, -.317), offset(tackle, s * .057), .015, 5)
    m.rod(cord, offset(spread, s * .099), offset(foot, s * .449, .846), .013, 6)
  }
  const sheet = between(boom, clew, .875)
  const lead: V = main ? [0, 1.443, -8.939] : [0, 1.332, -.849]
  block(m, offset(sheet, 0, -.104))
  block(m, offset(lead, 0, .119))
  block(m, between(gaff, peak, .739))
  m.rod(cord, sheet, lead, .019, 5)
  m.rod(cord, offset(sheet, .054), offset(lead, .075), .019, 5)
  m.rod(tar, truck, clew, .014, 5)
  return truck
}

export function rig(m: Workshop, frames: Frame[]) {
  const main = mast(m, frames, true)
  const fore = mast(m, frames, false)
  pennant(m, offset(main, 0, -.274), 1.945, .485, matte(0xa92b22))
  m.rod(tar, offset(main, 0, -.353), fore, .021, 6)
  const bowsprit: V = [0, 2.481, 11.36]
  spar(m, [0, 1.586, 6.024], bowsprit, .128)
  m.rod(steel, [0, .539, 9.52], [0, 1.873, 9.446], .047)
  m.rod(tar, [0, .539, 9.52], bowsprit, .027)
  m.rod(tar, [0, .539, 9.52], [0, .361, 8.769], .027)
  const tack: V = [0, 2.144, 9.217]
  const head: V = [0, 12.291, 3.797]
  const jib: V = [.737, 3.232, 4.731]
  const flying: V = [.569, 3.48, 8.328]
  sail(m, tack, jib, head, null, 7, .721)
  sail(m, bowsprit, flying, offset(fore, 0, -.141), null, 5, .548)
  for (const s of sides) {
    m.rod(tar, bowsprit, side(frames[28].rail, s), .017, 5)
    m.rod(cord, flying, side(frames[25].rail, s), .016, 5)
    m.rod(cord, jib, side(frames[20].rail, s), .017, 5)
    m.rod(tar, offset(main, 0, -.316), side(frames[4].rail, s), .017, 5)
  }
}
