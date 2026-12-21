import { BufferGeometry } from 'three'
import { bell, blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../fitting/pattern'
import type { PortraitFit } from '../portrait'

const { sin, cos, max, min, PI, sqrt } = Math

type Sole = 'sock' | 'worn' | 'sandal' | 'split'

/** A low, jointed last. Roll the toe off the floor about the very same
 * contact line as Leg.plant. The sandal bed extends beyond the toes;
 * the knitted version has no hard outer sole or shoe heel at all. */
export function foot(f: PortraitFit, mode: Sole, tone: number, length: number, width: number, metal?: Piece) {
  const pair = new Piece(), sandal = mode === 'sandal', split = mode === 'split', worn = mode === 'worn'
  const nickel = 0x958f80, foil = 0xc9c7ab
  const h = sandal ? .011 : 0
  const toe = mm * length, heel = split ? .062 : .055
  for (const k of sides) {
    const bind = k > 0 ? 'footL' : 'footR', ankle = f.p[bind]
    const at = (x: number, y: number, z: number): Pin => ({ p: v(ankle.x + x, y, ankle.z + z), bind })
    const bed = (z: number) => 3.27 * max(z - .13, 0) ** 2 + 4.2 * min(z + .026, 0) ** 2 + .004 * bell(z, .043, .027)
    const last = (a: number, r: number, fore: number) => {
      const t = cos(a), z = (fore - heel + r * t * (fore + heel)) * .5
      const ball = .84 + .095 * t - .19 * bell(t, -.26, .33) + .156 * bell(t, .64, .38)
      return { x: mm * r * (width * sin(a) * ball - 5 * k * t), z }
    }
    const sole = (a: number, r: number, lift: number) => {
      const { x, z } = last(a, r, toe)
      return at(x, bed(z) + lift, z)
    }
    pair.patch(12, 12, (u, t) => {
      const { a, r } = disk(u, t)
      const stain = worn && k > 0 ? bell(u, .46, .33) * bell(t, .14, .24) : 0
      return [sole(a, r, 0), sandal ? nickel : blend(fade(tone, .59 + .17 * cos(11 * t)), 0x753d31, stain)]
    })
    if (sandal) {
      pair.patch(52, 6, (u, t) => [sole(tau * u, 1 + .033 * sin(PI * t), h * t), t === .5 ? nickel : foil])
      pair.patch(12, 12, (u, t) => {
        const { a, r } = disk(1 - u, t)
        return [sole(a, r, h), 0x7c6555]
      })
      pair.cord(foil, 1.3, u => sole(tau * u, 1, .008), 52)
    }
    const skin = (a: number, t: number, lift = 0): Pin => {
      const { x, z } = last(a, sandal ? .955 : 1, sandal ? toe - .039 : toe)
      const turn = ease(.53, 1, t)
      const R = mm * (width * .677 + lift + (worn && k > 0 ? 7 : 0))
      const instep = ease(.028, .14, z)
      const y = mix(h + bed(z), ankle.y + .04, t) - .014 * instep * sin(PI * t)
      const flare = (sandal ? .001 : .0035) * sin(PI * t) + mm * lift
      return at(mix(x, R * sin(a), turn) + sin(a) * flare, y, mix(z, R * cos(a), turn) + cos(a) * flare)
    }
    pair.patch(48, 18, (u, t) => {
      const a = tau * u
      const fray = worn ? .9 * sin(21 * a + 4 * cos(t * 23)) * sin(PI * t) : 0
      const stain = worn && k > 0 ? .88 * ease(.18, .94, -cos(a)) * ease(.69, .23, t + .074 * sin(8 * a)) : 0
      const shade = .88 + .059 * cos(a * (split ? 6 : 16)) + .068 * sin(t * (sandal ? 3 : 47))
      return [skin(a, t, fray), blend(fade(tone, shade), 0x824b3b, stain)]
    })
    if (sandal) {
      // Five round toe ends emerge individually from under the instep
      // strap. Map the two sides separately to avoid collapsed pole UVs.
      for (let j = -2; j <= 2; j++) for (const side of sides) {
        pair.patch(8, 8, (u, t) => {
          const { a, r } = disk(side > 0 ? u : 1 - u, t)
          const size = (1 - .088 * j) * mm * width * .192
          const x = k * mm * width * (.352 * j - .135) + r * sin(a) * size
          const z = toe + .024 * r * cos(a) - .037 - .004 * j - .0016 * j * j
          const y = h + size * 1.15 + bed(z) + side * size * sqrt(max(0, 1 - r * r))
          return [at(x, y, z), fade(tone, .84 + .12 * side)]
        })
      }
      // Undecorated, complicated *metalwork* (8:5): cold-formed hoops,
      // sliding cheek pieces, riveted to the edge of a laminated sole.
      const bands = metal!
      for (const row of [0, 1, 2]) {
        const tilt = row === 2 ? -.012 : row === 1 ? .021 : 0
        const strap = (u: number, t: number) => {
          const a = (u - .5) * PI, s = sin(a)
          const z = toe * (.697 - row * .259) + .016 * (t - .5) + k * tilt * s
          const crown = .042 + row * .022
          const w = mm * width * (1 - .129 * row)
          return at(s * (w + .002 * sin(t * PI)), .006 + cos(a) * (crown + .003 * sin(t * PI)), z)
        }
        bands.patch(20, 4, (u, t) => [strap(u, t), t === .5 ? nickel : foil])
        for (const side of sides) bands.stud(strap(side > 0 ? .97 : .03, .5), v(side), 3.4, nickel, 2.1)
      }
      for (const a of [1.43, -1.43]) bands.cord(nickel, 2.2, u => skin(a, .52 + .4 * u, 3), 10)
      bands.cord(foil, 3.11, u => skin(tau * u, .892, 2), 42)
    } else if (split) {
      // Narrow, bifurcated climbing pads have a darker edge where the
      // three ridges meet the iron rungs.
      for (let j = -1; j <= 1; j++) {
        pair.cord(0x767a73, 2.9, u => skin(j * (.434 + .27 * u), .032 + .53 * u, 2), 14)
      }
      pair.cord(0x838984, 3, u => skin(tau * u, .64 + .12 * cos(tau * u), 1), 41)
    } else {
      pair.cord(fade(tone, .69), 1.53, u => skin(1.13 * (2 * u - 1), .16 + .13 * sin(PI * u), 1), 24)
      for (let i = 0; i < (worn ? 21 : 4); i++) {
        const a = sin(i * 2.8) * .63 + (i % 3 ? PI : 0)
        pair.cord(i % 3 ? 0xa69982 : 0x857565, .82, t => skin(a + t * .16,
          .136 + (i % 6) * .054 + t * .075, 1.4 + (worn ? 5.13 : 1.72) * sin(t * PI)), 7, 4)
      }
    }
  }
  return pair
}

// XI–XV use no shoes. The grass, when tied on in XII, follows each ankle
// independently. The loops cross under the instep, never under the toe.
export function bindings(f: PortraitFit) {
  const grass = new Piece()
  for (const bind of ['footL', 'footR']) {
    const ankle = f.p[bind], left = bind === 'footL'
    for (let j = 0; j < 18; j++) grass.patch(41, 3, (u, t) => {
      const a = u * tau, w = 2 * t - 1
      const r = .049 + (left ? .008 : 0) + .004 * cos(7 * a + j) + .003 * sin(PI * t)
      const x = r * sin(a)
      const y = .028 + .005 * w + j * .0043 + .007 * cos(a * 2 + j * 1.87)
      const z = .009 + (r + .018 - .0007 * j) * cos(a)
      return [{ p: v(ankle.x + x, y, ankle.z + z), bind }, blend(0x6f7040, 0xc5ae75, .5 + .39 * sin(j * 5 + t * 4))]
    })
    for (let j = 0; j < 10; j++) grass.cord(j % 2 ? 0xc2a473 : 0x9a8a55, 1.47, t => {
      const w = sin(j * 1.39)
      return { bind, p: v(ankle.x + .055 * (left ? 1 : -1) + .048 * t * w, .079 + .029 * sin(4 * t + j) * t,
        ankle.z + .027 + t * .061 * cos(17 * j)) }
    }, 9, 5)
  }
  f.stitch('Grass bound round the feet', grass, { roughness: .93, normalMap: f.fabric.material.normalMap })
}

/** Take the left heel off square. Carry the wear into the outsole itself,
 * then seat the little iron nail on the sloping edge. */
export function looseHeel(f: PortraitFit) {
  const { footL } = f.p
  const { index, attributes: { position: sole, normal } } = f.jewels.geometry
  for (let i = 0; i < sole.count; i++) {
    const z = sole.getZ(i) - footL.z, y = sole.getY(i)
    if (sole.getX(i) < 0 || z > .017 || y > .037) continue
    const amount = ease(.016, -.038, z) * ease(.036, .021, y)
    sole.setXYZ(i, sole.getX(i) + .013 * amount, y + .006 * amount, sole.getZ(i) - .006 * amount)
  }
  const temp = new BufferGeometry().setIndex(index).setAttribute('position', sole)
  temp.computeVertexNormals()
  const n = temp.attributes.normal
  for (let i = 0; i < normal.count; i++) normal.setXYZ(i, n.getX(i), n.getY(i), n.getZ(i))
  // Keep the fastener on this ankle even after the rest of the hardware
  // has been stitched. The irregular contour is clearer in profile.
  const nail = new Piece()
  nail.cord(0x5c5950, 1.79, t => ({
    p: v(footL.x + .047 + .007 * t, .022 - .016 * t, footL.z - .041 - .013 * t), bind: 'footL',
  }), 4)
  nail.stud({ p: v(footL.x + .054, .008, footL.z - .054), bind: 'footL' }, v(.64, -.4, -.6), 4, 0x71685e)
  f.stitch('Nail in the loose heel', nail, { metalness: .72 })
}
