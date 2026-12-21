import type { MeshPhysicalMaterialParameters } from 'three'
import { seed } from '../../amontillado/fibres'
import { form } from '../../amontillado/forms'
import { finish, stitch } from '../../amontillado/loom'
import { bell, blend, disk, ease, fade, folds, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import { band, belt, button, inset, pocket, roll, welt } from '../../fitting/seams'
import { finish as close, tailor, type Suit, type Top } from '../../fitting/wardrobe'
import type { PortraitFit } from '../../portrait'
import { studies, type Fairy } from './studies'
import { wings } from './wings'

const { sin, cos, PI } = Math
const linen = 0xf3e4c9

function draft(who: Fairy): Top {
  const [ground, facing] = studies[who].dye
  const beech = who === 'tink', flower = who === 'mab'
  const garment: Pick<Top, 'name' | 'frame' | 'arm' | 'neck' | 'length' | 'fall' | 'hemline'> = beech ? {
    name: 'Copper beech · lined leaf gown',
    frame: [[196, 138, 129], [164, 129, 113], [183, 152, 118], [173, 111, 109]],
    arm: [77, 59, 44, 48, 34], neck: [66, 64, 16], fall: [294, 256, 191, 16, 11.8],
    hemline: a => 13.6 * cos(8 * a) - 5.4 * sin(16 * a),
  } : flower ? {
    name: 'Hawthorn · fluted silk',
    frame: [[192, 132, 122], [149, 115, 101], [176, 139, 119], [184, 127, 114]],
    arm: [74, 69, 48, 58, 32], neck: [69, 68, 12], fall: [159, 249, 191, 21, 14],
    hemline: a => 14 * cos(7 * a) + 4 * sin(14 * a),
  } : {
    name: 'Cobweb · aubergine wool and mauve',
    frame: [[164, 117, 111], [138, 101, 96], [167, 128, 115], [189, 104, 114]],
    arm: [74, 56, 42, 47, 37], neck: [72, 73, 11], length: 159,
    hemline: a => 48 * cos(a) - 16 * sin(4 * a),
  }
  return {
    ...garment, crumple: beech ? 1.12 : flower ? .93 : .72,
    dye(a, h) {
      if (h > .95) return linen
      const tucked = .092 * cos(9 * a + 3.1 * sin(7 * h)) + .057 * sin(h * 26 + 4 * a)
      const lining = ease(-.04, -.63, h)
      return fade(blend(ground, facing, .21 * lining), .94 + tucked)
    },
    sleeve(a, h) {
      const joint = h < .27 ? ground : beech ? 0xe3bb8b : flower ? 0xece2be : facing
      return fade(joint, .93 + .087 * sin(8 * a - 2 * h))
    },
    relief(a, h) {
      const tucks = 2.31 * cos(18 * a + 2 * h) * bell(h, .64, .22)
      return tucks + bell(h, .314, .11) * 2.63 * sin(56 * h - 4 * sin(3 * a))
    },
    armRelief(a, t) {
      return (flower ? 18 : 8) * bell(t, .194, .096) * (.54 + .46 * cos(a * 9 + 6 * t))
        + (beech ? 8.11 : 13) * sin(7 * a + 1.8 * t) * bell(t, .79, .11)
    },
  }
}

// All applied work below the waist takes the same seated and kneeling
// offsets as the base coat. The loose leaves have a third, outward-only
// flare driven from the flight cue, carried through both detail tiers.
function cloth(s: Suit, name: string, cut: Piece, material: MeshPhysicalMaterialParameters, loose = false) {
  const { f } = s, m = stitch(f, name, cut, material)
  folds(m.geometry, f.p.hips.y, f.p.calfL.y)
  m.updateMorphTargets()
  if (!loose) m.userData.followsCloth = true
  else {
    const points = new Float32Array(m.geometry.attributes.position.array)
    for (let i = 0; i < points.length; i += 3) {
      const air = ease(f.p.hips.y, .17, points[i + 1])
      points[i] *= 1 + .146 * air
      points[i + 1] += .041 * air * air
      points[i + 2] *= 1 + .25 * air
    }
    form(m, 'flare', points)
    m.userData.billows = true
  }
  return m
}

// On the fitted skirt, draw eight long skeleton leaves or two staggered
// whorls of hawthorn petals. The returned hem really turns under. Both
// the relief and the veins continue around the back of the dress.
function skirts(s: Suit, who: 'tink' | 'mab') {
  const [ground, facing, gold, light] = studies[who].dye, leaf = who === 'tink'
  const n = leaf ? 8 : 7
  for (let row = 0; row < (leaf ? 1 : 2); row++) {
    const panels = new Piece(), ribs = new Piece()
    for (let j = 0; j < n; j++) {
      const axis = tau * (j + .5 * row) / n, ink = j % 2 ? ground : blend(ground, gold, .136)
      const tip = row ? .52 : .96
      const reach = (.196 - s.hem) * (tip + .034 * cos(11 * axis))
      function petal(w: number, t: number, d = 0): Pin {
        const turn = sin(t * PI), fan = leaf ? .98 - .71 * t ** 4 : .53 + .59 * turn ** .61
        const a = axis + PI / n * w * fan + (leaf ? .088 * sin(t * 4) : .17 * t * (row ? -1 : 1))
        const y = .196 - reach * t + (leaf ? .071 : .127) * t ** 3 * w * w
        const depth = 5.21 + 13 * row + 3.2 * sin(t * PI * 6 + w) + 8.2 * t
          + (leaf ? 5.2 : 12.6) * (1 - w * w) * turn
        return s.body(a, y, depth + d)
      }
      panels.patch(15, 45, (u, t) => {
        const ivory = .069 * sin(15 * u + 6 * t) + .14 * sin(PI * u)
        return [petal(2 * u - 1, t), fade(ink, .84 + ivory)]
      })
      for (const side of sides) {
        panels.patch(2, 45, (u, t) => [petal(side, t, -3.9 * u), fade(ink, .72)])
        ribs.cord(fade(gold, .81), 1.49, t => petal(side, t, 0), 45, 5)
        for (let i = 0; i < (leaf ? 11 : 4); i++) {
          const start = .075 + (i + (side > 0 ? .27 : 0)) * (leaf ? .067 : .168)
          const vein = (u: number, branch = 0) =>
            petal(side * (.963 * u + .12 * branch), start + .15 * u + .017 * sin(u * PI) - .066 * branch, 1.31)
          ribs.cord(leaf ? gold : light, leaf ? 1.16 : 1.42, vein, 12, 5)
          if (leaf) for (const offset of [.24, .52]) {
            ribs.cord(gold, .64, t => vein(offset + .117 * t, t), 6, 4)
          }
        }
      }
      panels.patch(15, 3, (u, t) => [petal(u * 2 - 1, 1, -4.1 * t), blend(ink, facing, t)])
      ribs.cord(gold, 1.52, t => petal(0, t, 1.6), 45)
      ribs.cord(gold, 1.27, t => petal(2 * t - 1, 1), 17)
    }
    const name = leaf ? 'Copper beech' : row ? 'Inner corolla' : 'Outer corolla'
    cloth(s, name, panels, finish(s.f, leaf ? 'satin' : 'damask', .48), true).userData.refineAs = 'Fabric'
    cloth(s, name + ' · veins', ribs, {
      ...finish(s.f, 'satin'), metalness: .366, emissive: light, emissiveIntensity: 0,
      userData: { uptake: .27, radiance: .256 },
    }, true)
  }
}

function tink(s: Suit) {
  const { body, f } = s, [, facing, gold] = studies.tink.dye
  const yoke = new Piece(), seam = new Piece(), leather = new Piece(), tools = new Piece()
  // The square is an applied ivory bib over a closed bodice. A centre
  // vein, then paired diagonal shoots of couched copper wire.
  inset(yoke, body, linen, [[-.417, .727], [-.54, .887], [-.9, .979]],
    [[.417, .727], [.54, .887], [.9, .979]], 7, 22, 29)
  for (const k of sides) {
    welt(seam, body, gold, [[0, .727], [k * .417, .727], [k * .54, .887], [k * .9, .979]], 2.88, 10, 41)
    seam.cord(gold, 1.26, t => body(k * .074, .319 + .396 * t, 2.8), 29)
    for (let j = 0; j < 9; j++) {
      const base = .333 + j * .04
      const point = (r: number, w: number) => body(
        k * (.074 + .66 * r), base + .072 * r + .022 * w * sin(PI * r), 4.2 + w)
      seam.cord(fade(gold, .84), .94, t => point(t, 0), 19, 5)
      for (const arm of sides) seam.cord(gold, .69, t => point(.45 + .26 * t, arm * t), 9, 5)
      button(s.metal, body, k * .074, base, gold, 3.34, 5.1)
    }
    for (let i = 0; i < 14; i++) {
      seam.cord(0xc6a56d, .58, t => body(k * (.027 + i * .026 + .016 * t), .741, 9.82), 3, 4)
    }
  }
  for (let j = 0; j < 6; j++) {
    const h = .758 + j * .035
    button(s.metal, body, 0, h, gold, 5.31, 13.4)
    for (const k of sides) seam.cord(0xbf874f, .57, t =>
      body(.04 * (t - .5), h + k * .009 * (t - .5), 15.6), 7, 5)
  }
  band(leather, body, .216, .303, 0x643628, 7.8, 72)
  for (const h of [.23, .288]) seam.cord(0xe4ac75, .92, t => body(t * tau, h, 10.6), 72)
  // The riveter's pouch holds a turned handle and hammer head. Their
  // lower ends actually enter the pockets, not a floating belt prop.
  const bag = (u: number, t: number, lift = 0) => body(-.83 + .72 * u, .066 + t * (.19 + .017 * u),
    11 + lift + 22 * sin(PI * u) * ease(0, .21, t) + 2.41 * cos(11 * u + t))
  leather.patch(31, 18, (u, t) => [bag(u, t), fade(0x8a4c32, .83 + .13 * sin(u * 11))])
  for (const side of [0, 1]) leather.patch(3, 18, (u, t) => [bag(side, t, -12 * u), facing])
  leather.patch(31, 3, (u, t) => [bag(u, 0, -14 * t), 0x683728])
  for (const h of [.068, .94]) seam.cord(0xd99d60, 1.14, t => bag(t, h, 1.3), 31)
  for (let i = 0; i < 14; i++) {
    const eye = bag(.049 + i * .069, .89, 2.34)
    tools.stud(eye, eye.p.clone().setY(0).normalize(), 2.41, gold, 1.69, true)
  }
  const handle = (t: number) => body(-.617 - .146 * t, .19 + .29 * t, 18)
  leather.cord(0x965239, 6.2, handle, 21, 11)
  tools.cord(0x80503e, 10.23, t => body(-.934 + .387 * t, .464 + .018 * t, 18), 18, 11)
  for (const k of [-.934, -.547]) {
    tools.stud(body(k, k < -.6 ? .464 : .482, 18), v(-cos(k), 0, sin(k)), 10.26, gold, 3.15)
  }
  for (let j = 0; j < 2; j++) {
    const spike = (t: number) => body(-.391 + .071 * j + t * .067, .19 + t * (.157 + j * .047), 16)
    tools.cord(0xc9c4b6, 3.58, spike, 15, 8)
    tools.stud(spike(1), v(0, 1, 0), 6.03, gold, 1.8)
  }
  pocket(s, 1.056, .254, .544, .219, 0x71341f, 0x935736, gold, .029)
  cloth(s, 'Square lawn yoke', yoke, finish(f, 'cloth', .34))
  cloth(s, 'Raised leaf tracery', seam, { ...finish(f, 'satin', .22), metalness: .38 })
  cloth(s, 'Mending pouch and handle', leather, finish(f, 'calf', .73))
  cloth(s, 'Peening hammer and rivets', tools, finish(f, 'filigree'))
  skirts(s, 'tink')
}

function soil(s: Suit) {
  const mud = new Piece(), random = seed(9271)
  for (let j = 0; j < 62; j++) {
    const h = .38 + .27 * random(), a = (.34 + .77 * random()) * (j % 3 ? 1 : -1)
    const r = .013 + .077 * random() ** 2, y = .003 + .028 * random() ** 3
    mud.patch(7, 7, (u, t) => {
      const { a: turn, r: radius } = disk(u, t)
      const size = radius * (1 + .18 * cos(5 * turn + j))
      const point = s.body(a + r * cos(turn) * size, h + y * sin(turn) * size, 3.1 + 2.9 * (1 - radius))
      return [point, fade(j % 2 ? 0x644031 : 0x472f22, .73 + .41 * random())]
    })
  }
  const grit = cloth(s, 'Forest mud', mud, finish(s.f, 'calf'))
  grit.visible = false
  grit.userData.mud = true
}

function mab(s: Suit) {
  const [ground, facing, gold] = studies.mab.dye
  const petals = new Piece(), lace = new Piece()
  // Scalloped, openwork neck-piece above the high-standing gown.
  for (let i = 0; i < 21; i++) {
    const angle = tau * i / 21
    const petal = (t: number, w: number) => {
      const h = .971 - t * (.158 + .042 * cos(angle)) + w * w * .035 * t
      const a = angle + .151 * w * (.68 + .34 * sin(PI * t))
      return s.body(a, h, 12 + 14 * sin(PI * t) + 5.6 * (1 - w * w))
    }
    petals.patch(12, 18, (u, t) => [petal(t, 2 * u - 1), blend(ground, facing, t ** 3)])
    for (const k of sides) lace.cord(gold, 1.53, t => petal(t, k), 18)
    lace.cord(gold, 1.12, t => petal(1, 2 * t - 1), 16)
    for (const k of sides) lace.cord(ground, .93, t => petal(1 + .11 * sin(PI * t),
      (t - .5) * 1.74 + k * .25 * sin(t * tau * 1.5)), 23, 5)
  }
  for (const k of sides) {
    for (let j = 0; j < 7; j++) {
      const h = .351 + .057 * j, x = k * (.134 + .032 * j)
      const twig = (t: number, w: number) => s.body(x + k * .234 * t, h + .061 * t + .022 * w, 6 + sin(PI * t))
      lace.cord(facing, 1.2, t => twig(t, 0), 13)
      for (const d of sides) {
        petals.patch(5, 11, (u, t) => [twig(t, d * (.084 + sin(PI * t)) * (.22 + .76 * u)), fade(facing, .86 + .22 * u)])
      }
      button(s.metal, s.body, x, h, gold, 3.83, 7.2)
    }
  }
  stitch(s.f, 'Hawthorn collar and sprays', petals, finish(s.f, 'damask', .28)).userData.refineAs = 'Fabric'
  stitch(s.f, 'Scalloped picots', lace, finish(s.f, 'satin', .2))
  belt(s, .238, .075, facing, gold, -.83)
  skirts(s, 'mab')
}

function cobweb(s: Suit) {
  const [, facing, gold, silver] = studies.cobweb.dye
  const lace = new Piece(), jerkin = new Piece()
  for (const k of sides) {
    const edge = (t: number) => .72 - .33 * sin(PI * t) - .19 * t
    const flap = (t: number, u: number) =>
      s.body(k * (edge(t) + u * .6), .031 + .898 * t, 5.7 + 6 * sin(PI * u) + 2 * cos(6 * t + u))
    jerkin.patch(14, 42, (u, t) => [flap(t, u), fade(facing, .74 + .24 * sin(PI * u))])
    for (const u of [0, 1]) lace.cord(gold, 1.92, t => flap(t, u), 44)
    for (let j = 0; j < 9; j++) {
      const t = .12 + .085 * j, p = flap(t, .091)
      s.metal.stud(p, v(k * .5, 0, 1), 5.23, gold, 3.74, true)
    }
    // Two loose tails opening like a shuttle below the cord belt.
    const leaf = (u: number, t: number) => {
      const at = k * (.5 + .811 * u + .41 * t)
      return s.body(at, .27 - .51 * t - .173 * sin(PI * u) * t, 13 + 5 * cos(13 * u) + 18 * t)
    }
    jerkin.patch(19, 24, (u, t) => [leaf(u, t), blend(facing, 0x8a6689, .67 * t)])
    lace.cord(gold, 1.73, t => leaf(t, 1), 24)
  }
  // The web has a knotted hub, radii and a drooping capture spiral,
  // stitched onto a solid front. It is open between the strands.
  const silk = (angle: number, r: number, slack = 0) =>
    s.body(.47 * r * cos(angle), .591 + .235 * r * sin(angle) - slack, 10.9 - 4.6 * r)
  for (let i = 0; i < 13; i++) {
    const a = tau * i / 13
    lace.cord(gold, 1.56, t => silk(a, t), 23)
    for (let j = 1; j < 8; j++) {
      const r = j / 7
      lace.cord(silver, .66, t => silk(a + tau * t / 13, r, .017 * r * sin(t * PI)), 9, 5)
      s.metal.stud(silk(a, r), v(0, 0, 1), 1.96, silver, 1.64)
    }
  }
  s.metal.stud(silk(0, 0), v(0, 0, 1), 11.6, gold, 8.26)
  belt(s, .209, .106, 0x352537, gold, .72)
  pocket(s, -.81, .21, .58, .168, facing, 0x584061, gold)
  cloth(s, 'Shuttle jerkin', jerkin, finish(s.f, 'cloth', .49)).userData.refineAs = 'Fabric'
  cloth(s, 'Drawn silver web', lace, {
    ...finish(s.f, 'satin'), metalness: .46, emissive: silver, emissiveIntensity: 0, userData: { radiance: .37 },
  })
}

function sleeves(s: Suit, who: Fairy) {
  const [ground, facing, trim] = studies[who].dye
  const cuffs = new Piece(), lace = new Piece()
  roll(s, who === 'tink' ? linen : facing, who === 'mab' ? 23 : 14, 8)
  for (const { at, side } of s.arms) {
    const hem = (u: number, t: number) => {
      const a = u * tau, fall = .85 + .126 * t + .017 * cos(5 * a + side) * t
      return at(a, fall, 6 + 4.9 * sin(PI * t) + 2 * cos(9 * a))
    }
    cuffs.patch(55, 9, (u, t) => [hem(u, t), blend(ground, facing, .68 * (1 - t))])
    for (const h of [0, .19, 1]) lace.cord(trim, h ? 1.26 : 1.67, u => hem(u, h), 55)
    for (let j = 0; j < 11; j++) {
      for (const k of sides) lace.cord(j % 2 ? trim : linen, .86, t =>
        hem((j + .5 + .36 * k * sin(t * PI)) / 11, .195 + .81 * t), 13, 5)
      const p = hem((j + .5) / 11, .582)
      s.metal.stud(p, p.p.clone().sub(at(tau * (j + .5) / 11, .924, -14).p), 2.3, trim, 2.35)
    }
    for (let i = 0; i < 9; i++) {
      const seam = (u: number, t: number) => {
        const a = (i + u) * tau / 9 + side * t * .071
        return at(a, .124 + .183 * t, 4.6 + 7.8 * sin(PI * u) * sin(PI * t))
      }
      cuffs.patch(7, 11, (u, t) => [seam(u, t), fade(i % 3 ? ground : facing, .86 + .27 * sin(PI * u))])
      lace.cord(trim, 1.4, t => seam(0, t), 13)
    }
    band(cuffs, at, .291, .333, facing, 6.8, 36)
  }
  stitch(s.f, 'Inset sleeves and cuff returns', cuffs, finish(s.f, 'damask', .36)).userData.refineAs = 'Fabric'
  stitch(s.f, 'Cuff knotwork', lace, { ...finish(s.f, 'satin', .29), metalness: .32 })
}

export function fairy(f: PortraitFit, who: Fairy) {
  const [, facing, trim] = studies[who].dye
  const tinkerer = who === 'tink', shuttle = who === 'cobweb'
  const s = tailor(f, draft(who), {
    width: tinkerer ? [31, 47, 48, 84] : shuttle ? [42, 61, 64, 91] : [29, 42, 47, 73],
    dye: shuttle ? 0x4e385c : facing, crease: .36, ripple: .74,
    boot: shuttle ? [.381, 0x3c2730, 0x895846] : undefined,
  }, { last: tinkerer ? 'desert' : shuttle ? 'wrap' : 'rosette', upper: tinkerer ? 0x703424 : facing,
    sole: 0x321f24, edge: tinkerer ? 0xab6034 : trim })
  sleeves(s, who)
  if (who === 'tink') { tink(s); soil(s) }
  else if (who === 'mab') mab(s)
  else cobweb(s)
  wings(s, who)
  close(s)
  f.fabric.material.setValues(finish(f, shuttle ? 'cloth' : 'satin', .57))
  f.trim.material.setValues(finish(f, 'cloth', .44))
  f.jewels.material.setValues(finish(f, 'calf', .64))
}
