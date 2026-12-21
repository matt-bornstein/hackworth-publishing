import type { MeshPhysicalMaterial, MeshPhysicalMaterialParameters, SkinnedMesh } from 'three'
import type { PortraitFit } from '../portrait'
import { finish as closeSeams, tailor, type Suit, type Top } from '../fitting/wardrobe'
import { bell, blend, ease, fade, folds, mix, Piece, sides, tau, type Field } from '../fitting/pattern'
import { band, button, pocket, welt } from '../fitting/seams'
import { courtShoes } from './cordwainer'
import { claret, finish, gilt, latten, linen, saffron, stitch } from './loom'
import { bough, hose, linenWork } from './passementerie'
import type { Principal } from './sittings'

const { cos, sin, PI, abs } = Math

// All sections are half-measures in millimetres. Fit the shape of each
// man, then allow for the thickness of the interlined visiting coats.
function pattern(full: boolean, civil: boolean): Top {
  const motley = full && !civil
  const pad = civil ? 7 : 0
  const ground = full ? civil ? 0x384b3d : claret : civil ? 0x25344a : 0x373238
  return {
    name: full ? civil ? 'Fortunato · myrtle velvet' : 'Fortunato · claret motley' :
      civil ? 'Montresor · Genoa blue' : 'Montresor · charcoal worsted',
    frame: full ? [
      [193 + pad, 151 + pad, 130 + pad], [198 + pad, 175 + pad, 135 + pad],
      [210 + pad, 166 + pad, 138 + pad], [205 + pad, 129 + pad, 121 + pad],
    ] : [
      [173 + pad, 129 + pad, 109 + pad], [145 + pad, 119 + pad, 103 + pad],
      [179 + pad, 144 + pad, 113 + pad], [189 + pad, 117 + pad, 103 + pad],
    ],
    neck: full ? [82, 74, 10] : [72, 66, 7],
    arm: full ? [78 + pad, 70 + pad, 53, 56 + pad, 39] : [71 + pad, 57 + pad, 47, 49 + pad, 37],
    length: motley ? 36 : civil ? 69 : 52,
    hemline: a => motley ? 4.3 * sin(12 * a) : 34 * bell(a, 0, .24) - 11 * cos(3 * a),
    crumple: full ? .87 : 1.14,
    dye(a, h) {
      // The torso's inward-facing neck return belongs to the shirt.
      if (h > .968) return linen
      const nap = .91 + .067 * sin(14 * a + h * 9) + .059 * cos(32 * h + 5 * sin(4 * a))
      const rub = bell(h, .096, .082) * bell(abs(a), 1.21, .28)
      return blend(fade(ground, nap), 0xab8366, .044 * rub)
    },
    relief(a, h) {
      const pull = (full ? 4.9 : 2.87) * bell(h, .334, .159) * sin(h * 56 + 4.2 * cos(2 * a))
      const hollow = bell(h, .72, .14) * bell(abs(a), 1.45, .67)
      return pull + hollow * (4.34 * cos(5 * a + h * 42) - 7) +
        (full ? 4.2 : -3.4) * bell(h, .39, .21) * cos(a)
    },
    armRelief(a, t) {
      return 4.35 * cos(t * 74 + 2.34 * sin(a * 2)) * bell(t, .58, .109) +
        (motley ? 1.4 : 4.27) * sin(a * 6 + 5 * t) * bell(t, .205, .123)
    },
  }
}

// Supplementary cuts below the waist must follow exactly the same
// sit/kneel deltas as Fabric. Keep their own finish, not a painted panel.
function garment(s: Suit, name: string, piece: Piece, material: MeshPhysicalMaterialParameters) {
  const m = stitch(s.f, name, piece, material)
  folds(m.geometry, s.f.p.hips.y, s.f.p.calfL.y)
  m.updateMorphTargets()
  m.userData.followsCloth = true
  m.userData.refineAs = 'Fabric'
}

function skirts(s: Suit, ground: number, full: boolean) {
  const { body, coat } = s
  const lining = full ? 0x724731 : 0x543143
  for (const k of sides) {
    // Two side-pleated skirts. Front cutaway clears his raised thigh;
    // the central vent lets the halves travel with different legs.
    const fall = (u: number, t: number, inside = 0) => {
      const drop = full ? .607 : .643
      const length = drop * (.7 + .3 * ease(0, .39, u))
      const a = k * mix(.81 + 1.07 * t ** .82, PI - .047 * t, u)
      const h = .168 - (length + .168) * t
      const crease = (15 * sin(a * 13 + 2.4 * h) + 6 * cos(a * 21 - 4 * h)) * bell(u, .47, .27)
      const pin = body(a, h, 2.9 + inside + t * (28 + crease + 4.18 * sin(7 * a + 4 * h)))
      pin.p.x += k * .011 * t
      pin.p.z -= .038 * t * t
      return pin
    }
    for (const d of [0, -3.7]) coat.patch(34, 34, (u, t) => {
      const wear = .053 * ease(.93, 1, t) * (.63 + .28 * cos(u * 33))
      const dye = blend(d ? lining : ground, 0xaf8862, wear)
      return [fall(u, t, d), fade(dye, .87 + .067 * cos(23 * u + t) + .067 * sin(19 * u + 4 * t))]
    })
    for (const u of [0, 1]) {
      coat.patch(2, 34, (v, t) => [fall(u, t, -3.7 * v), lining])
      coat.cord(fade(ground, 1.28), 2.26, t => fall(u, t, -1.34), 34)
    }
    coat.patch(34, 2, (u, t) => [fall(u, 1, -3.7 * t), lining])
    coat.cord(fade(ground, 1.6), 1.83, u => fall(u, .971, .47), 34)
    for (const u of [.38, .46]) coat.cord(fade(ground, .72), 1.65, t => fall(u, t, .51), 34)
    button(coat, body, k * 2.53, .148, gilt, 9.25, 9.3)
  }
}

function fronts(s: Suit, full: boolean, civil: boolean, facing: number, lining: number) {
  const vest = new Piece(), braid = new Piece(), fasteners = new Piece()
  const opening = (h: number) => .351 + .171 * bell(h, .039, .228) + .18 * ease(.672, .954, h)
  const waistcoat: Field = (a, h, lift = 0) => {
    const rib = 1.67 * cos(27 * a + sin(h * 37)) + 2.1 * sin(55 * h + 6 * a) * bell(h, .218, .176)
    return s.body(a, h, 7.23 + rib + lift)
  }
  for (const k of sides) {
    const front = (u: number, t: number, d = 0) => {
      const cutaway = .045 * (2 * u - .844) ** 2
      const h = mix(-.061 + cutaway, .944, t)
      return waistcoat(k * opening(h) * 1.036 * u, h, d - k * .93)
    }
    vest.patch(16, 53, (u, t) => [front(u, t), fade(lining, .9 + .07 * sin(u * 18 + 24 * t))])
    vest.patch(16, 2, (u, t) => [front(u, 0, -11 * t), fade(lining, .69)])
    vest.patch(2, 53, (u, t) => [front(0, t, -11 * u), fade(lining, .57)])
    vest.cord(fade(lining, 1.43), 1.67, u => front(u, 0, .3), 16)
    const lapel: Field = (a, h, lift = 0) => {
      const edge = k * opening(h) + a
      return s.body(edge, h, lift + 12.4 + 4.2 * sin(PI * h))
    }
    // Wide unnotched embroidered foreparts with a curved return. They
    // sit forward of the figured waistcoat, opening into the linen stock.
    const panel = (u: number, t: number, d = 0) => {
      const h = mix(.007, .948, t)
      const a = k * u * (.243 + .108 * t)
      return lapel(a, h, d - 13 * u ** 3 + 1.7 * sin(PI * u))
    }
    s.coat.patch(10, 46, (u, t) => [panel(u, t), fade(facing, .86 + .14 * sin(PI * u))])
    for (const u of [0, 1]) s.coat.patch(2, 46, (x, t) => [panel(u, t, -13 * x), fade(facing, .69)])
    s.coat.patch(10, 2, (u, t) => [panel(u, 0, -13 * t), facing])
    braid.cord(civil ? gilt : 0x715744, 1.54, t => panel(0, t, .9), 46)
    braid.cord(civil ? latten : 0x5b4539, .81, t => panel(.092, t, 1.12), 46)
    if (civil) {
      const strip: Field = (a, h, lift = 0) => lapel(.109 * k + a, h, lift)
      bough(braid, strip, .052, .904, 12, 2.1, k)
    }
    // Long seams draw the shoulder line back to the waist, away from
    // the swinging sleeve. Cut a pocket mouth under each shaped flap.
    welt(s.coat, s.body, fade(facing, .7), [[k * 2.57, .11], [k * 2.66, .38], [k * 2.21, .88]], 1.62, 2, 41)
    pocket(s, k * 1.047, .247, .67, .138, fade(facing, .8), facing, latten, k * .037)
  }
  const count = full ? 10 : 9
  for (let j = 0; j < count; j++) {
    const h = .027 + .705 * j / (count - 1), a = -.018
    const dye = civil ? gilt : 0xa47b56
    button(fasteners, waistcoat, a, h, dye, full ? 6.9 : 6.12, 4.1)
    // Gimp-edged buttonholes and a pair of crossed stitches.
    for (const k of sides) braid.cord(fade(lining, 1.78), .82, u =>
      waistcoat(.03 + u * .101, h + k * .005 * sin(PI * u), 2.15), 6, 5)
    for (const k of sides) fasteners.cord(fade(dye, .53), .49, u =>
      waistcoat(a + k * (u - .5) * .031, h + .007 * (u - .5), 6.53), 4, 4)
  }
  garment(s, 'Figured waistcoat', vest, finish(s.f, 'damask', .28))
  garment(s, 'Forepart embroidery', braid, { ...finish(s.f, 'satin', .25), metalness: civil ? .34 : .12 })
  garment(s, 'Waistcoat buttons', fasteners, finish(s.f, 'filigree'))
}

// The gold parts really are separate interleaved pieces of satin. Sample
// the same rows as the supporting garment so that a deep elbow compression
// or a step cannot cause alternating specks of the undercolour to show.
function stripes(s: Suit) {
  const jacket = new Piece(), breeches = new Piece(), cord = new Piece()
  function piece(cut: Piece, at: Field, n: number, side: number, width: number, rows: number, low: number, high: number) {
    for (let i = 0; i < n; i += 2) {
      const panel = (u: number, t: number, d = 0) => {
        const a = tau * (i + u + (side < 0 ? 1 : 0)) / n
        return at(a, mix(low, high, t), d + 2.26 + 1.74 * sin(PI * u))
      }
      cut.patch(width, rows, (u, t) => {
        const golden = fade(saffron, .827 + .13 * sin(PI * u) + .061 * sin(17 * t + 3 * i))
        const loss = .17 * ease(.78, 1, t) * bell(u, .68, .17)
        return [panel(u, t), blend(golden, 0xbe7444, loss)]
      })
      for (const u of [0, 1]) {
        cut.patch(1, rows, (x, t) => [panel(u, t, -3.4 * x), fade(saffron, .65)])
        cut.cord(u ? latten : gilt, 1.09, t => panel(u, t, .22), rows, 5)
      }
      for (const t of [0, 1]) cut.patch(width, 1, (u, x) => [panel(u, t, -3.4 * x), fade(saffron, .65)])
    }
  }
  const rows = Math.ceil(37 * (1 - s.hem))
  piece(jacket, s.body, 12, 1, 6, rows - 3, s.hem, 1 - 3 * (1 - s.hem) / rows)
  for (const { at, side } of s.arms) piece(jacket, at, 8, side, 4, 36, 0, .9)
  for (const { at, side } of s.legs) piece(breeches, at, 6, side, 6, 28, 23 / 56, 51 / 56)
  // Bodice ties and tiny eyelets are above his waist chain. The braid
  // stops below the collar so his arm can come right up to his throat.
  for (const k of sides) {
    cord.cord(0x671b28, 2.41, t => s.body(k * .074, .36 + .51 * t, 5.4), 34, 6)
    for (let j = 0; j < 8; j++) {
      const h = .39 + .063 * j
      button(s.metal, s.body, k * .069, h, gilt, 3.63, 7.1)
      if (j) cord.cord(linen, 1.49, t =>
        s.body(.069 * k * (1 - 2 * t), h - .063 * t, 8.4 + (2.97 + k * 1.63) * sin(PI * t)), 11)
    }
  }
  band(cord, s.body, .034, .122, 0x761c2b, 8, 72)
  for (const h of [.052, .101]) cord.cord(latten, 1.48, u => s.body(tau * u, h, 10.58), 72)
  garment(s, 'Parti-striped satin', jacket, finish(s.f, 'damask', .46))
  garment(s, 'Eyelet lacing and sash', cord, finish(s.f, 'satin', .42))
  const legs = stitch(s.f, 'Striped breeches', breeches, finish(s.f, 'damask', .61))
  legs.userData.refineAs = 'Trim'
}

export function habits(f: PortraitFit, who: Principal, civil: boolean) {
  const full = who === 'Fortunato', motley = full && !civil
  const facing = full ? 0x516451 : civil ? 0x374664 : 0x433941
  const pants = full ? civil ? 0x544537 : claret : civil ? 0x26324b : 0x35303a
  const hoseColor = civil ? 0xd8c6aa : 0x504852
  const s = tailor(f, pattern(full, civil), {
    width: full ? [34, 57, 59, 91] : [31, 49, 53, 79], crease: .16, ripple: .68,
    relief(a, h) {
      return 3.41 * cos(92 * h + 2 * sin(4 * a)) * bell(h, .542, .086) +
        2.67 * cos(12 * a) * bell(h, .479, .056)
    },
    dye(a, h, k) {
      if (h >= (full ? .408 : .421)) return fade(pants, .9 + .06 * sin(11 * a + h))
      const dye = motley ? (k > 0 ? saffron : claret) : hoseColor
      return fade(dye, .88 + .053 * sin(18 * a) + .062 * cos(6 * a - h * 39))
    },
  }, { last: 'court', upper: 0x302322, edge: 0x57382a, sole: 0x251c1b })
  if (civil) skirts(s, full ? 0x384b3d : 0x25344a, full)
  if (motley) stripes(s)
  else fronts(s, full, civil, facing, full ? 0xb98649 : civil ? 0x793443 : 0x612734)
  linenWork(s, full, civil, facing)
  hose(s, full, motley, motley ? 0x692133 : pants)
  courtShoes(s, full, civil)
  closeSeams(s)
  f.fabric.material.setValues(finish(f, motley ? 'satin' : 'cloth', .51))
  f.trim.material.setValues(finish(f, 'cloth', .62))
  f.jewels.material.setValues(finish(f, 'calf', .77))
  const metal = f.face.parent!.getObjectByName(s.top.name + ' · hardware') as SkinnedMesh
  metal.userData.refineAs = 'Jewels'
  ;(metal.material as MeshPhysicalMaterial).setValues(finish(f, 'filigree'))
}
