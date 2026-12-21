import { blend, disk, ease, fade, mix, Piece, sides, tau, v, type Dye, type Pin } from '../../fitting/pattern'
import { band, belt, button, inset, knotted, pocket, roll, welt, type Edge } from '../../fitting/seams'
import type { Outfit } from './garments'
import { layer } from './motion'
import { placket, stitchLine } from './sewing'
import { child } from './studies'

const { sin, cos, PI } = Math
const silk = 0xf2e6cf

// Cross the same small five-petal flower in the garden, on the
// hand-me-down lawn and on Wendy's bridal sash. Later, only the buds.
function rosettes(cut: Piece, s: Outfit, count: number, h: number, ink: Dye, stem: Dye) {
  const { body } = s
  for (let j = 0; j < count; j++) {
    const a = (j + .55) * tau / count
    const top = h + .047 + .005 * sin(7 * a)
    const lean = .027 * cos(3 * a)
    cut.cord(stem, .79, t => body(a + lean * sin(PI * t), mix(h, top, t), 6.21), 13, 5)
    for (const side of sides) cut.patch(4, 7, (u, t) => {
      const width = .046 * (.027 + .92 * sin(PI * t)) * (u * 2 - 1)
      return [body(a + lean + width + side * t * .067, h + .024 * t + .009, 6.4 + 1.31 * sin(PI * u)), stem]
    })
    for (let k = 0; k < 5; k++) cut.patch(4, 6, (u, t) => {
      const d = tau * (k + u) / 5, r = .042 + t * (.69 + .31 * sin(PI * u))
      return [body(a + r * .051 * sin(d), top + r * .017 * cos(d), 6.3 + 1.67 * sin(PI * u) + .66 * t),
        fade(ink, .83 + .21 * t)]
    })
    button(cut, body, a, top, 0xb38e52, 2.33, 7.91)
  }
}

function skirts(s: Outfit) {
  const { f, body, hem, key, braid, border, face, forest } = s
  const tape = new Piece(), embroidery = new Piece(), gathers = new Piece()
  const blue = key === 'michaelSchool'
  const embroidered = !forest && key !== 'john'
  const base = blue ? border : face
  const thread = s.evening ? 0xe6cfad : s.frill ? blend(braid, silk, .54) : border
  // A flying figure can be seen from directly below. Return the opaque
  // lining to the stockings *before* their cut edge, gathered into soft
  // folds rather than leaving hollow, open tubes inside the garment.
  const lining = new Piece(), { hips, calfL, footL } = f.p
  lining.patch(32, 32, (u, t) => {
    const { a, r } = disk(u, t)
    const pin = body(a, hem + .143 + .052 * (1 - r), -3)
    const q = pin.p
    q.x *= r; q.z *= r
    q.y += .009 * r * sin(13 * a + 5 * r)
    const thigh = ease(calfL.y - .078, calfL.y + .114, q.y)
    const toe = .78 * ease(.012, .168, q.z) * ease(calfL.y - .078, footL.y + .054, q.y)
    const hip = ease(hips.y - .125, hips.y + .062, q.y)
    const leg = (k: string): [string, string, number] => hip ? ['thigh' + k, 'hips', hip] :
      toe ? ['calf' + k, 'foot' + k, toe] : ['calf' + k, 'thigh' + k, thigh]
    pin.bind = { left: leg('L'), right: leg('R'), fraction: ease(-.153, .153, q.x) }
    return [pin, fade(base, .44 + .23 * r + .061 * r * cos(13 * a))]
  })
  layer(f, 'Gathered cotton lining', lining, 'cloth', 'coat')
  // Narrow hand-turned bias strips catch two different highlights, like
  // a piping and its shadow. Put the return seam at the centre back.
  for (let j = 0; j < (blue ? 3 : 2); j++) {
    const y = hem + .029 + j * .038
    band(tape, body, y, y + .018, j ? base : blend(base, border, .31), 2.16, 108)
    tape.cord(thread, 1.04, u => body(tau * u, y + .014, 4.1), 117, 6)
    stitchLine(tape, fade(thread, 1.12), (u, d) => body(tau * u, y + .004, 4.53 + d), 129)
  }
  const smock = key === 'toddler' || key === 'jane' || key === 'margaret' || key === 'wendy'
  if (smock || blue) {
    const at = smock ? .643 : .447
    for (let i = 0; i < 5; i++) for (const k of sides) {
      gathers.cord(i % 2 ? thread : blue ? border : fade(face, .68), .86, t => {
        const a = 2.38 * (t - .5), wave = sin(17 * tau * t)
        return body(a, at + .032 * i + k * .0147 * wave, 6.1 + .73 * k * cos(17 * tau * t))
      }, 167, 5)
    }
    for (let i = 0; i < 17; i++) {
      button(gathers, body, 2.38 * ((i + .5) / 17 - .5), at + .062, thread, 1.93, 6.31)
    }
  } else if (!forest) {
    const sash = key === 'wendyBride' ? 0xe8a4b3 : border
    const shade = key === 'wendyBride' ? 0xc58090 : braid
    knotted(s, .247, sash, shade, key === 'wendyBride' ? .63 : 2.61, s.evening ? .741 : .514)
    for (const k of sides) gathers.cord(shade, 1.17, t => body(t * tau, .296 + k * .033, 9.47), 74)
  }
  if (key === 'wendyOld' || key === 'janeGrown') {
    // Pockets for the darning and the folded handkerchief.
    pocket(s, .92, .062, .59, .26, border, face, braid, -.037)
    pocket(s, -.92, .062, .59, .26, border, face, braid, .037)
  }
  if (embroidered) rosettes(embroidery, s, s.frill ? 19 : 11, hem + (blue ? .151 : .116),
    blue ? border : thread, blue ? braid : fade(thread, .71))
  if (gathers.count) layer(f, smock ? 'Diamond smocking' : 'Sash cord', gathers, 'satin', 'coat')
  layer(f, blue ? 'Three rows of blue braid' : 'Twin bias hems', tape, 'satin', 'coat')
  if (embroidered) layer(f, 'Garden flower sampler', embroidery, 'satin', 'coat')
}

function pearl(cut: Piece, at: Pin, radius: number, dye: Dye) {
  cut.patch(13, 9, (u, t) => {
    const a = u * tau, h = (t - .5) * 3.086, r = radius * cos(h)
    const q = at.p.clone().add(v(sin(a) * r, radius * sin(h), cos(a) * r))
    return [{ p: q, bind: at.bind }, fade(dye, .86 + .08 * sin(3 * a + 9 * h))]
  })
}

function jewels(s: Outfit) {
  const { f, key, body } = s
  const ring = new Piece(), gold = 0xe1af62
  const { f41L, f42L } = f.p
  const centre = f41L.clone().lerp(f42L, .264), axis = f42L.clone().sub(f41L).normalize()
  const u = axis.clone().cross(v(0, 1)).normalize(), n = u.clone().cross(axis)
  const radius = (s.sitter.person === 'mary' ? .0092 : .0088) * s.sitter.body[4]
  ring.patch(54, 12, (t, w) => {
    const a = tau * t, b = w * tau, r = radius + .0011 * cos(b)
    const p = centre.clone().addScaledVector(u, r * cos(a)).addScaledVector(n, r * sin(a))
      .addScaledVector(axis, .0024 * sin(b))
    return [{ p, bind: 'f41L' }, fade(gold, .89 + .11 * cos(b))]
  })
  layer(f, 'Plain wedding ring', ring, 'filigree')
  if (key !== 'maryEvening') return
  const necklace = new Piece(), brooch = new Piece(), bracelet = new Piece()
  // The long drop sits just off centre in the chest frame. Her right
  // hand finds it at 2:21; the child's bracelet encircles the left cuff.
  const drape = (t: number) => {
    const x = 2 * t - 1
    return body(x * 1.38 - .068, .455 + .443 * x * x, 14.6 + 1.1 * sin(PI * t))
  }
  necklace.cord(0xb9986c, 1.47, drape, 72)
  for (let i = 0; i <= 53; i++) {
    const t = i / 53
    pearl(necklace, drape(t), .00381 + .00168 * sin(PI * t), i % 3 ? 0xffedc6 : 0xf9dfbc)
  }
  for (let j = 0; j < 17; j++) {
    const a = tau * j / 17, h = .422 + .024 * cos(a)
    brooch.stud(body(.068 * sin(a) - .068, h, 15.2), v(0, 0, 1), 1.71, gold, 2.1)
  }
  necklace.cord(gold, 1.21, t => body(-.068, .422 + t * .034, 15.48), 8)
  pearl(necklace, body(-.068, .422, 15.63), .0094, 0x8daaa6)
  const at = s.arms.find(arm => arm.side === 1)!.at
  for (const k of sides) bracelet.cord(gold, 1.47, t => at(tau * t, .897 + k * .017, 12.8), 54)
  for (let j = 0; j < 22; j++) {
    const a = tau * j / 22
    pearl(bracelet, at(a, .897 + .004 * sin(6 * a), 13.3), .0063, j % 2 ? 0xd6b370 : 0x57817a)
  }
  const strand = layer(f, 'George’s necklace', necklace, 'satin', 'coat')
  strand.material.setValues({ roughness: .29, clearcoat: .73, clearcoatRoughness: .19, iridescence: .21 })
  layer(f, 'Seed pearl setting', brooch, 'filigree', 'coat')
  layer(f, 'Wendy’s borrowed bracelet', bracelet, 'filigree', 'coat')
}

function sailor(s: Outfit) {
  const { f, body, border, face, braid, key } = s
  const mate = key === 'johnSailor'
  const square = new Piece(), cord = new Piece(), collar = new Piece()
  const side = (k: number, d: number): Edge => [
    [k * (.026 + d * .04), .568 - .014 * d], [k * (.34 + d * .34), .792], [k * (.796 + d * 1.08), .941],
  ]
  for (const k of sides) {
    inset(square, body, border, side(k, 0), side(k, 1), 6.3, 14, 29)
    for (const d of [.67, .84]) welt(cord, body, braid, side(k, d), 1.63, 10.74, 33)
    for (const t of [0, 1]) {
      const flag = (u: number) => body(k * mix(1.48, PI, u), mix(.586, .911, t), t ? 14 : 21)
      cord.cord(braid, 1.43, flag, 31)
    }
    collar.patch(31, 21, (u, t) => [body(k * mix(1.48, PI, u), mix(.586, .911, t),
      21 - 7 * t + 2.61 * sin(u * 13 + 3 * t)), border])
  }
  if (mate) {
    for (const k of sides) placket(s, body, .089, .648, 5, face, 0xb08a57, .343 * k, true)
  } else {
    placket(s, body, .183, .567, 4, border, silk)
    for (let i = 0; i < 4; i++) band(square, body, .217 + .074 * i, .253 + .074 * i, fade(braid, .79), 1.6)
  }
  knotted(s, .031, mate ? 0x7a3b37 : border, braid, -.92, .27)
  layer(f, 'Squared collar and bib', collar, 'cloth', 'coat')
  layer(f, 'Naval facing', square, 'cloth', 'coat')
  layer(f, 'Twin sailor stripes', cord, 'satin', 'coat')
}

// A real interlocking cable above the ribs of John's sweater. The same
// machine would be a luxury on the island; there the boys get mismatched
// braces, mended pockets and asymmetrical hide reinforcements.
function football(s: Outfit) {
  const { f, body, face, braid, border } = s
  const rib = new Piece(), knit = new Piece()
  roll(s, border, 17, 8.13, 5)
  for (let j = 0; j < 67; j++) {
    const a = j * tau / 67
    rib.cord(j % 2 ? border : face, 2.21, t => body(a, mix(s.hem, .17, t), 2.31 + .46 * sin(18 * t)), 17)
  }
  for (const side of sides) for (let row = 0; row < 4; row++) for (const k of sides) {
    const path = (t: number, d: number) => body(
      side * (.168 + .294 * row) + k * .066 * sin(6 * tau * t) + d,
      .173 + .592 * t, 4.7 + k * 2.75 * cos(6 * tau * t))
    knit.cord(fade(face, 1.29), 2.34, t => path(t, 0), 111)
    knit.cord(fade(face, 1.51), .86, t => path(t, .017), 111, 5)
  }
  for (let j = 0; j < 3; j++) band(rib, body, .101 + j * .026, .114 + j * .026, j === 1 ? face : braid, 4.21)
  layer(f, 'Ribbed football welt', rib, 'cloth', 'coat')
  layer(f, 'Knitted cables', knit, 'cloth', 'coat')
}

function braces(s: Outfit) {
  const { f, key, body, braid, border, face } = s
  const mended = new Piece(), brass = new Piece()
  const small = key === 'michaelIsland'
  for (const k of sides) {
    const suspender = (d: number): Edge => [
      [k * .721 + .079 * d, .054], [k * .598 + .108 * d, .391], [k * .876 + .091 * d, .783],
      [k * 1.297 + .094 * d, .885],
    ]
    inset(mended, body, small ? 0x6d543f : border, suspender(-1), suspender(1), 6.48, 8, 37)
    for (const d of sides) welt(mended, body, braid, suspender(d), 1.21, 6.98, 37)
    for (let i = 0; i < 2; i++) brass.cord(0xad8858, 1.69, t =>
      body(.608 * k + .132 * sin(tau * t), .341 + i * .022 + .017 * cos(tau * t), 11.6), 28)
    button(brass, body, k * .717, .117, 0x987752, 6.53, 14)
  }
  pocket(s, small ? -.93 : 1.02, .34, .637, .223, blend(face, border, .53), border, braid, .042)
  belt(s, .069, .071, border, 0xab8558)
  placket(s, body, .162, .853, 6, face, 0xb69d78)
  layer(f, 'Pieced suspenders', mended, 'calf', 'coat')
  layer(f, 'Braces and toggles', brass, 'filigree', 'coat')

  // Wendy's darning is visible even from behind the mound. Weave actual
  // warp and weft over the worn spots; the colours don't quite match.
  const darning = new Piece()
  for (const { at, side } of s.legs) {
    const location = (a: number, h: number, d: number) => at(
      (small ? .55 : 2.47) + .45 * a + .083 * h, .191 + .033 * side + .047 * h, d)
    for (let i = 0; i < 16; i++) {
      const x = (i - 7.5) / 8
      const end = 1 - .28 * x ** 2
      for (const k of sides) {
        const yarn = k < 0 ? s.stocking : blend(s.stocking, braid, .43)
        darning.cord(yarn, .76, t => {
          const y = (2 * t - 1) * end, rise = 2.32 + k * .73 * sin(y * PI * 8 + i * PI)
          const z = rise * ease(0, .056, Math.min(t, 1 - t))
          return k < 0 ? location(x, y, z) : location(y, x, z)
        }, 39, 4)
      }
    }
  }
  layer(f, 'Mended stockings', darning, 'cloth', 'leg')
}

function sleep(s: Outfit) {
  const { f, key, body, hem, face, braid, border } = s
  const stitching = new Piece(), plaits = new Piece()
  const broad = key === 'michael'
  const low = broad ? hem + .071 : .246
  placket(s, body, low, .866, broad ? 7 : 5, face, silk)
  for (const side of sides) for (let j = 0; j < 5; j++) {
    const a = side * (.21 + j * .173)
    const seam = (t: number, w: number) => {
      const h = mix(low + .047, .81, t)
      return body(a + .046 * w * side, h, 4.3 + 2.6 * sin(w * PI) + 1.97 * sin(14 * t + a))
    }
    plaits.patch(4, 31, (u, t) => [seam(t, u), fade(face, .82 + .21 * sin(PI * u))])
    stitchLine(stitching, broad ? border : fade(border, 1.12), (t, d) => {
      const pin = seam(t, .6)
      pin.p.z += d * .001
      return pin
    }, 48)
  }
  for (const side of sides) {
    const line = (t: number) => body(side * (.181 + t * 1.29), .804 - .093 * sin(PI * t), 6.17)
    plaits.cord(border, 1.62, line, 54, 7)
    for (let i = 0; i < 24; i++) stitching.cord(braid, .76, u => {
      const t = (i + .5 + .38 * cos(tau * u)) / 24
      return body(side * (.181 + t * 1.29), .779 - .093 * sin(PI * t) + .018 * sin(tau * u), 6.46)
    }, 13)
  }
  if (broad) {
    for (let j = 0; j < 3; j++) band(plaits, body, hem + .013 + .024 * j, hem + .021 + .024 * j,
      j === 1 ? face : border, 2.21, 77)
    // The flannel suit is still a nursery garment. Soft loops, no
    // pockets or hard fastenings to catch the side of his basket.
    const hemstitch = new Piece()
    for (const { at } of s.legs) for (const k of sides) {
      hemstitch.cord(border, 1.31, u => at(tau * u, .094 + .009 * k * sin(12 * tau * u), 3.31), 131)
      stitchLine(hemstitch, fade(face, 1.21), (u, d) =>
        at(tau * u, .096 + .009 * k * cos(12 * tau * u), 2.97 + d), 53)
    }
    layer(f, 'Flannel ankle loops', hemstitch, 'cloth', 'leg')
  }
  layer(f, 'Nightshirt box pleats', plaits, 'cloth', 'coat')
  layer(f, 'Tiny feather stitches', stitching, 'satin', 'coat')
}

export function family(s: Outfit) {
  const { key, f, face, border, body } = s
  if (s.top.fall) skirts(s)
  if (key === 'john' || key === 'michael') sleep(s)
  if (s.sail) sailor(s)
  if (key === 'johnSchool') football(s)
  if (key === 'johnIsland' || key === 'michaelIsland') braces(s)
  if (s.frill && !s.forest) {
    const back = s.evening || key === 'wendy'
    placket(s, body, .357, .861, 6, face, silk, back ? PI : 0)
    if (!child(s.sitter) && key !== 'wendyBride') {
      const waist = new Piece()
      for (const k of sides) {
        const line: Edge = [[k * 2.54, .34], [k * 2.11, .716], [k * 1.77, .841]]
        welt(waist, body, fade(face, .72), line, 1.61, 4.2, 36)
      }
      layer(f, 'Bias back seams', waist, 'satin', 'coat')
    }
  }
  if (key === 'michaelSchool') {
    const bib = new Piece()
    for (const k of sides) {
      const pleat = (d: number): Edge => [[k * .811 + d * .123, .066], [k * .928 + d * .16, .68], [k * 1.324 + d * .16, .915]]
      inset(bib, body, face, pleat(-1), pleat(1), 6, 11, 31)
      for (const d of sides) welt(bib, body, border, pleat(d), 1.92, 6.7, 37)
    }
    band(bib, body, .237, .308, border, 8.7)
    layer(f, 'Blue-bound pinafore', bib, 'cloth', 'coat')
  }
  if (s.sitter.person === 'mary' || !child(s.sitter) && s.frill) jewels(s)
}
