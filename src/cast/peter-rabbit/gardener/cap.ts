import { finish, stitch } from '../../amontillado/loom'
import { blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import { Comb, degree, direction, measure, polar } from '../../fitting/scalp'
import type { PortraitFit } from '../../portrait'
import { thread } from './atelier'

const { min, max, sin, cos, PI } = Math
const rim = (a: number) => 65 - 7 * cos(a) + 2.8 * sin(3 * a + .4)
const signed = (a: number) => a > 180 ? a - 360 : a

// Just the band of hair around the ears and behind the cap. Its roots
// and both boundaries are set into the final, resized skull surface.
function fringe(f: PortraitFit, silver: boolean) {
  const g = new Comb(f, {
    dye: silver ? [0xb3a499, 0xfffcf1] : [0x572f25, 0xbe6738],
    loft: silver ? [7.9, 4.1] : [9.3, 5], line: [39, 47, 43, silver ? 108 : 99, 119],
  })
  const across = 144, rows = 15
  const directionAt = (u: number, t: number) => {
    const a = 54 + 252 * u, b = g.edge(signed(a))
    return { a, b: mix(min(b - 6, rim(a * degree) - 4), b, t) }
  }
  g.sheet(rows, across, 102, 306, (t, u) => {
    const { a, b } = directionAt(u, t)
    const rise = sin(PI * t) * ease(0, .052, min(u, 1 - u))
    const cut = max(0, rise) ** .63 * (5.3 + 1.07 * sin(41 * t + 77 * u))
    return [g.at(direction(a, b), cut - .41), g.pigment(.17 + .09 * sin(83 * u - 29 * t))]
  }, false)
  const strays = new Piece()
  for (const side of sides) for (let j = 0; j < 92; j++) {
    const k = j * 19.864 + side, start = .004 + (j + .52) / 193
    const sweep = (.039 + .026 * sin(k)) * (1 - 1.57 * start)
    const lead = (t: number) => {
      const u = start + sweep * t + .0067 * sin(7 * t + k)
      return directionAt(side > 0 ? u : 1 - u, .09 + .18 * cos(k) + .84 * t)
    }
    const lift = 6 + 5.47 * sin(k * .75)
    g.lock(t => {
      const { a, b } = lead(t)
      return polar(a, b)
    }, 9.3 + 3.2 * cos(k), 5.12, lift, .53 + .33 * cos(k), 8)

    // A fringe of curling loose strokes breaks the line against the wash.
    for (let n = 0; n < 7; n++) {
      const arc = k + 2.4 * n
      const ink = g.pigment(.42 + .37 * cos(arc))
      strays.patch(10, 1, (t, u) => {
        const { a, b } = lead(t)
        const twist = .94 * sin(arc + t * 7) + 1.84 * sin(arc)
        const d = direction(a + twist + (u - .5) * (.142 - .12 * t), b + t * (2.2 + 4 * sin(arc)))
        const height = -.39 + ease(0, .28, t) * (6.2 + lift * t + 2.73 * sin(arc + 9 * t))
        return [{ p: g.at(d, height), bind: 'head' }, ink]
      })
    }
  }
  g.finish(f)
  const boundary: number[] = []
  for (let j = 0; j <= across; j++) boundary.push(j * (rows + 1), j * (rows + 1) + rows)
  f.hair.geometry.userData.hairline = boundary
  f.face.parent!.add(f.hair)
  const { normalMap, roughnessMap } = f.hair.material
  stitch(f, 'Flyaway temple curls', strays, { roughness: .74, normalMap, roughnessMap, sheen: .2 })
  return g
}

/** The little three-pronged tuft on the yellow cap can be read from the
 * back of the onion bed. The baker's linen gathers under a tall, soft roll. */
export function cap(f: PortraitFit, work: 'garden' | 'bakery') {
  const garden = work === 'garden', g = fringe(f, garden)
  const crown = new Piece(), seams = new Piece(), wool = finish(f, 'cloth')
  const colour = garden ? 0xe3b04e : 0xfff3da
  const edging = garden ? 0xa26a32 : 0xd7c2a4
  const seam = garden ? 0xffdf94 : 0xfffaef
  const hair = measure(f.hair.geometry, g.center)
  const gores = garden ? 6 : 24
  const at = (a: number, t: number, d = 0): Pin => {
    const axis = direction(a / degree, (1 - t) * rim(a))
    const ridge = cos(gores * a + .37 * sin(7 * t))
    const tuck = sin(PI * t) * (.67 * sin(17 * t + 3 * a) + ridge)
    const size = garden ? 11 + 13 * t + 10 * sin(PI * t) + tuck * 3.3 :
      10 + 52 * t + 23 * sin(PI * t) + tuck * 5.4
    const p = g.center.clone().addScaledVector(axis, max(g.radius(axis) + (size + d) * mm, hair(axis) + (.003 + d * mm)))
    p.x += (garden ? -.023 : .016) * t * t
    p.y += (garden ? .012 : .021) * t + .008 * sin(PI * t) * cos(a + 1.6)
    p.z += (garden ? .017 : -.013) * t * t
    return { p, bind: 'head' }
  }
  // The disc chart has no collapsed ring at the crown.
  crown.patch(52, 52, (u, t) => {
    const { a, r } = disk(u, t)
    return [at(a, 1 - r), fade(colour, 1 + .088 * r * cos(gores * a) + .042 * sin(7 * a + r * 11))]
  })
  crown.patch(144, 5, (u, t) => {
    const a = tau * u, d = direction(a / degree, rim(a))
    const inner = g.center.clone().addScaledVector(d, g.radius(d) - .002)
    return [{ p: inner.lerp(at(a, 0).p, t), bind: 'head' }, fade(edging, .58 + .24 * t)]
  })
  const band = (a: number, t: number, h = 0) =>
    at(a, (garden ? .108 : .204) * t, 2.43 + 2.37 * sin(PI * t) + h)
  crown.patch(144, 8, (u, t) => [band(u * tau, t), blend(edging, colour, .22 + .57 * sin(PI * t))])
  for (const y of [0, 1]) {
    seams.cord(edging, 1.73, u => band(u * tau, y), 144)
    thread(seams, seam, 89, (u, h) => band(u * tau, .15 + .7 * y, h))
  }
  for (let i = 0; i < (garden ? 6 : 8); i++) {
    const a = tau * i / (garden ? 6 : 8) + .16
    const along = (t: number, h = 0, x = 0) => at(a + x, mix(garden ? .11 : .21, .96, t), 1.25 + h)
    seams.cord(edging, 1.24, u => along(u), 35)
    thread(seams, seam, 20, (u, h) => along(u, h, .035))
  }
  if (garden) {
    // Short curled peak, one corner crumpled. Turn the lining under it.
    const peak = (u: number, t: number, h: number) => {
      const a = (u - .5) * 2.61
      const lip = band(a, .078)
      const length = (.046 + .042 * cos(a * 2.3)) * t
      lip.p.add(v(.4 * sin(a) * length, h * mm - .312 * length + .011 * t ** 3 * sin(3 * a), cos(a) * length))
      return lip
    }
    for (const side of sides) crown.patch(68, 9, (u, t) =>
      [peak(u, t, 1.6 * side), side > 0 ? colour : edging])
    seams.cord(0x7f502b, 2.1, u => peak(u, 1, 0), 68)
    thread(seams, seam, 47, (u, h) => peak(u, .87, 1.72 + h))
    const tuft = at(0, 1)
    crown.stud(tuft, v(0, 1), 14.3, edging, 9.4)
    for (let i = 0; i < 21; i++) {
      const branch = i % 3 - 1, a = i * 2.4
      const dye = blend(0xb67532, 0xf8cc74, .51 + .47 * sin(a))
      seams.cord(dye, 1.07 + .61 * sin(i), t => {
        const spread = .004 + .0036 * t
        const p = tuft.p.clone().add(v(spread * sin(a + 4 * t) + branch * .039 * t * t,
          .009 * t + t * (branch ? .029 : .052) + .008 * sin(t * 8 + a) * t,
          spread * cos(a + 4 * t) - .018 * branch * t + .007 * sin(PI * t)))
        return { p, bind: 'head' }
      }, 14)
    }
  }
  const hat = stitch(f, garden ? 'Saffron work cap' : 'Gathered bakehouse cap', crown, wool)
  hat.userData.refineAs = 'Fabric'
  stitch(f, garden ? 'Peak, six darts and wool tuft' : 'Bound linen and running stitches', seams, wool)
}
