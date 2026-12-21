import { bell, blend, ease, fade, mix, Piece, sides, tau, type Dye, type Field, type Pin } from '../../fitting/pattern'
import { band, button, inset, welt } from '../../fitting/seams'
import type { Outfit } from './garments'
import { layer } from './motion'

const { abs, sin, cos, PI, min } = Math
const pearl = 0xf1dfc4

// Distinct overlapping flecks of thread on a continuous surface: the
// little running stitches end *in* the cloth, never suspended above it.
export function stitchLine(cut: Piece, ink: Dye, line: (t: number, rise: number) => Pin,
  count: number, radius = .43) {
  for (let i = 0; i < count; i++) {
    cut.cord(i % 4 ? ink : fade(ink, .79), radius, t => line((i + .81 * t) / count,
      .91 * sin(PI * t) - .27), 4, 4)
  }
}

/** Open needle lace. Two threads cross over the middle of each scallop,
 * split around a picot and meet the next repeat under a rolled edge. */
function lace(cut: Piece, line: (u: number, drop: number, lift: number) => Pin, n: number, dye: Dye) {
  cut.cord(fade(dye, .73), 1.06, t => line(t, 0, 0), n * 6)
  for (let i = 0; i < n; i++) {
    for (const side of sides) cut.cord(dye, .58, t => {
      const u = .5 + side * (.162 + .34 * sin(tau * t + .61))
      return line((i + u) / n, 8.16 * t, side * .51 * cos(tau * t))
    }, 13, 5)
    cut.cord(fade(dye, 1.07), .72, t => line((i + t) / n, 7.8 + 3.1 * sin(t * PI), .04), 9, 5)
    cut.cord(dye, .54, t => line((i + .5 + .133 * sin(tau * t)) / n, 11.9 - 1.61 * cos(tau * t), 0), 9, 4)
  }
}

// An actual chain stitch, not a decal. In the children's garments each
// loop changes handedness where the needle turned at the end of a run.
function chain(cut: Piece, ink: Dye, n: number, line: (u: number, offset: number, d: number) => Pin) {
  for (let i = 0; i < n; i++) {
    cut.cord(i % 2 ? ink : fade(ink, 1.19), .67, t => {
      const a = tau * t, x = i + .48 - .51 * cos(a)
      return line(x / n, 2.29 * sin(a) * (.86 - .12 * cos(a)), .44 * cos(a))
    }, 13, 5)
  }
}

/** Buttonholes, stems, and two crossing threads on each recessed disk. */
export function placket(s: Outfit, at: Field, low: number, high: number, n: number, cloth: Dye, buttonInk: Dye,
  offset = 0, metal = false) {
  const edge = (k: number): [number, number][] => [[offset + k * .098, low], [offset + k * .103, high]]
  const facing = new Piece(), buttons = new Piece(), work = new Piece()
  inset(facing, at, cloth, edge(-1), edge(1), 4, 9, 39)
  for (const k of sides) {
    welt(facing, at, fade(cloth, .77), edge(k), 1.06, 4, 43)
    stitchLine(work, fade(cloth, 1.21), (t, d) => at(offset + k * .074, mix(low, high, t), 5.84 + d), 61)
  }
  for (let j = 0; j < n; j++) {
    const h = mix(low, high, (j + .48) / n), a = offset - .012
    button(buttons, at, a, h, buttonInk, metal ? 7.71 : 6.4, 10.34)
    for (const k of sides) {
      work.cord(fade(cloth, .62), .86, t => at(a + .069 * t, h + k * .006 * sin(PI * t), 7.81), 8)
      if (!metal) work.cord(fade(cloth, .64), .57, t => at(a + .029 * (t - .5),
        h + k * .0071 * (t - .5), 12.85 + .53 * sin(t * PI)), 6)
    }
    buttons.cord(fade(buttonInk, 1.12), .57, t => at(a + .029 * cos(tau * t), h + .0076 * sin(tau * t), 12.94), 21, 5)
  }
  const suffix = offset === 0 ? '' : offset > 0 ? ' left' : ' right'
  layer(s.f, 'Placket' + suffix, facing, 'cloth', 'coat')
  layer(s.f, 'Stems and buttons' + suffix, buttons, metal ? 'filigree' : 'satin', 'coat')
  layer(s.f, 'Buttonhole twist' + suffix, work, 'satin', 'coat')
}

function sleeves(s: Outfit) {
  const { f, frill, forest, sail, captain, city, face, border, braid, key } = s
  const gathered = frill || captain || key === 'michaelSchool'
  const folded = s.sitter.person === 'smee' || sail
  const finish = gathered ? pearl : sail || city ? border : face
  const width = captain ? .163 : folded ? .132 : frill ? .096 : .082
  const edge = gathered ? .927 : .991
  const shirt = new Piece(), braidWork = new Piece(), needle = new Piece(), trim = new Piece()
  for (const { side, at } of s.arms) {
    // Both elbow and cuff seams follow the same twist solution as the
    // sleeve. A soft inset opens out as the elbow bends.
    for (const k of sides) {
      const seam = (t: number, delta: number, d: number) => {
        const h = mix(.118, edge - width, t)
        return at(side * (k * 1.51 + .163 * sin(6 * t)) + delta, h, d)
      }
      shirt.cord(fade(face, .79), 1.54, t => seam(t, 0, .84), 49, 7)
      stitchLine(needle, fade(face, 1.44), (t, d) => seam(t, .064, 1.37 + d), 76)
    }
    if (key === 'johnIsland' || key === 'michaelIsland' || key === 'michaelGrown' || key === 'smee') {
      const gusset = (k: number): [number, number][] => [
        [PI + .44 * k, .47], [PI + .794 * k, .51], [PI + .83 * k, .631], [PI + .46 * k, .68],
      ]
      inset(shirt, at, blend(face, border, .61), gusset(-1), gusset(1), 3.9, 16, 23)
      for (const k of sides) {
        welt(shirt, at, border, gusset(k), 1.53, 4.34, 22)
        stitchLine(needle, braid, (t, d) => at(PI + k * (.37 + .373 * sin(PI * t)), .481 + .182 * t, 6.42 + d), 22)
      }
    }
    const cuff = (u: number, t: number, lift = 0) => {
      const a = tau * u
      const start = edge - width + .0172 * sin(a + side) + .0074 * cos(2 * a)
      const height = mix(start, edge, t)
      const cuff = (captain ? 17 : folded ? 9.47 : 3) * (1 - t) ** 1.54
      const crinkle = .92 * sin(6 * a + 7 * t)
      return at(a, height, 3.31 + cuff + crinkle + 2.3 * sin(PI * t) + lift)
    }
    const dye = captain || folded || forest ? border : finish
    shirt.patch(56, 11, (u, t) => [cuff(u, t), fade(dye, .88 + .099 * sin(7 * tau * u + t * 8))])
    for (const h of [0, 1]) {
      shirt.patch(56, 3, (u, t) => [cuff(u, h, -t * (captain ? 22 : folded ? 14 : 8)), fade(dye, .73 - .18 * t)])
      braidWork.cord(braid, captain ? 2.06 : 1.18, u => cuff(u, h), 64, 6)
      stitchLine(needle, fade(dye, 1.36), (t, d) => cuff(t, .12 + h * .76, .49 + d), 54)
    }
    // An embroidered wave, a crossed cable or a roll of openwork.
    for (const k of sides) {
      braidWork.cord(k > 0 ? braid : fade(braid, 1.19), .91, u => cuff(u,
        .47 + k * .16 * sin((captain ? 11 : 8) * tau * u), 1.16 + .57 * k * cos(8 * tau * u)), 127)
    }
    chain(braidWork, gathered ? pearl : braid, 27, (u, h, d) => cuff(u, .47 + h * .043, 1.47 + d))
    if (gathered) {
      const frill = (u: number, t: number, drop = 0, d = 0) => {
        const fan = sin(16 * tau * u + 1.41 * t)
        const overhang = (2.91 + (captain ? 12 : 7) * t) * (1 + .413 * fan)
        return at(tau * u, mix(edge - .007, .991, t) + drop / 703, overhang + d)
      }
      trim.patch(104, 9, (u, t) => [frill(u, t), fade(finish, .85 + .133 * sin(16 * tau * u + t))])
      lace(trim, (u, drop, d) => frill(u, 1, drop, d), captain ? 24 : 19, finish)
    } else {
      for (const j of [0, 1]) button(trim, at, side * (1.44 + .287 * j), edge - width * .46, city ? 0xab8b53 : pearl, 4.69, 9.36)
    }
    if (frill || city || folded) {
      // Shoulder cap piping and a spray of narrow hand-set tucks.
      for (let j = 0; j < 11; j++) {
        const a = -.39 + (j - 5) * .172
        shirt.cord(fade(face, 1.16), 1.63, t =>
          at(a * side + .068 * sin(PI * t), .128 + t * (.178 - .037 * abs(a)), .73 + 1.7 * sin(PI * t)), 17, 5)
      }
    }
  }
  layer(f, 'Set-in sleeves and return cuffs', shirt, 'cloth', 'coat')
  layer(f, 'Cuff interlace', braidWork, captain ? 'filigree' : 'satin', 'coat')
  layer(f, 'Backstitch along the arm', needle, 'satin', 'coat')
  layer(f, gathered ? 'Drawn lace cuffs' : 'Cuff links', trim, gathered ? 'satin' : 'filigree', 'coat')
}

function yoke(s: Outfit) {
  const { f, body, border, face, braid, captain, city, forest, frill } = s
  const fall = new Piece(), picot = new Piece(), cord = new Piece()
  const gathered = frill || captain
  const ink = forest ? border : frill && s.key !== 'wendyOld' ? pearl : captain || city ? 0xf3e5cd : border
  // Hook's starched wheel is a separate silhouette. The children's
  // collars turn down into a rounded split, the grown women's into a V.
  const collar = (u: number, t: number, down = 0, d = 0) => {
    const a = mix(.043, tau - .043, u), front = cos(a)
    const fringe = captain ? sin(26 * a + .57 * t) + .28 * cos(52 * a) : .31 * cos(17 * a + 1.12 * t)
    const curve = captain ? .054 : city ? .072 : frill ? .142 + .042 * front : .118
    const turn = captain ? 1 : ease(0, .067, min(u, 1 - u))
    const h = .982 - t * curve * (.58 + .42 * turn) - .016 * front
    const r = (captain ? 43 : gathered ? 15 : 9) * t
    const at = body(a + (captain ? .009 : .004) * t * fringe, h, 9 + r + 4.37 * sin(PI * t) + d)
    at.p.y += (captain ? .0103 : .0037) * t * fringe - down * .001
    return at
  }
  const count = captain ? 208 : 144
  fall.patch(count, 13, (u, t) => [collar(u, t), fade(ink, .87 + .097 * sin(PI * t) + .051 * sin(17 * tau * u))])
  fall.patch(count, 3, (u, t) => [collar(u, 0, 0, -13 * t), fade(ink, .76)])
  for (const h of [0, 1]) cord.cord(h ? fade(ink, .79) : ink, 1.61, u => collar(u, h), count)
  for (const u of [0, 1]) cord.cord(ink, 1.38, t => collar(u, t), 19)
  if (gathered) lace(picot, (u, h, d) => collar(u, 1, h, d), captain ? 57 : 48, ink)
  else {
    for (const h of [.618, .788]) picot.cord(braid, 1.29, u => collar(u, h, 0, 1.23), 116, 7)
    stitchLine(picot, ink, (t, d) => collar(t, .867, 0, d + .72), 119)
  }
  chain(cord, captain ? 0xb59c79 : fade(ink, .76), 63, (u, h, d) => collar(u, .77 + .028 * h, 0, 1.19 + d))
  // Placket tucks pull together at the yoke. Below the throat they
  // separate into individual vertical seams, each with a turned edge.
  if (!city && !captain) for (const k of sides) for (let j = 0; j < 6; j++) {
    const t = j / 5
    const x = (.172 + .113 * j) * k
    const at = (u: number, v: number) => {
      const a = x + k * (.084 * u + .06 * v)
      const h = .428 + .093 * t + .422 * v
      return body(a, h, .46 + 3.38 * sin(PI * u) * sin(PI * v))
    }
    fall.patch(4, 21, (u, v) => [at(u, v), fade(face, .8 + .29 * sin(PI * u))])
  }
  layer(f, captain ? 'Starched wheel' : 'Yoke and pintucks', fall, 'satin', 'coat')
  layer(f, 'Collar picots', picot, 'satin', 'coat')
  layer(f, 'Chained collar border', cord, 'satin', 'coat')
}

function stocking(s: Outfit) {
  const { f, top, key, forest, captain, breeches, braid, border, stocking, leg } = s
  const trim = new Piece(), edge = new Piece(), stitches = new Piece()
  const hip = f.p.thighL.y, base = f.p.footL.y - .007, rise = hip + .139 - base
  const aboveHem = top.fall ? (top.fall[0] * .001 + .081 - base) / rise : .438
  for (const { side, at } of s.legs) {
    const plain = !breeches && !top.fall
    const h = plain ? .135 : aboveHem
    // Close-set ribs between the stocking's back seam and its clock.
    if (!plain) for (let j = 0; j < 31; j++) {
      const a = tau * j / 31
      trim.cord(fade(stocking, 1.18), .96, t => at(a + .036 * sin(4 * t + side),
        .012 + (h - .016) * t, .5), Math.max(11, Math.ceil(h * 71)), 5)
    }
    const n = plain ? 107 : 59
    for (const k of sides) {
      const limit = plain ? .823 : min(h, .39)
      const seam = plain ? PI / 2 : PI
      const offset = k * (key === 'georgeEvening' ? .121 : .042)
      const ink = plain ? fade(leg, 1.14) : fade(stocking, .73)
      edge.cord(ink, 1.03, t => at(seam + offset, .008 + limit * t, 1.56), n)
      stitchLine(stitches, fade(ink, 1.37), (t, d) => at(seam + offset, .008 + limit * t, 1.97 + d), n)
    }
    if (key === 'georgeEvening') {
      for (const k of sides) {
        trim.patch(7, 69, (u, t) => {
          const a = PI / 2 + k * (.112 * u + .014)
          return [at(a, .03 + .818 * t, 2.36 + 1.12 * sin(u * PI)), fade(braid, .69 + .29 * cos(t * 14 + 8 * u))]
        })
      }
    }
    if (breeches || plain) {
      const end = plain ? .04 : .416
      band(trim, at, end - .023, end + .022, plain ? leg : border, captain ? 7 : 4)
      for (const k of sides) {
        edge.cord(captain ? braid : fade(leg, 1.26), 1.36, u => at(tau * u, end + k * .017, captain ? 9.13 : 6.13), 46)
      }
      if (breeches) {
        for (let i = 0; i < 3; i++) button(edge, at, PI * .5, .435 + .039 * i, braid, 4.78, 9.14)
        // VII and X: the extra layer over the knees. Follow the crease
        // and the shin on a real knee bend, not just a rigid patch.
        if (key === 'johnIsland' || key === 'michaelIsland' || forest || s.sitter.person === 'smee') {
          const h = (f.p.calfL.y - base) / rise
          const patch = (k: number): [number, number][] => [
            [k * .57, h - .077], [k * .901, h - .049], [k * .87, h + .069], [k * .41, h + .116],
          ]
          inset(trim, at, blend(leg, border, .46), patch(-1), patch(1), 5.71, 17, 19)
          for (const k of sides) welt(trim, at, border, patch(k), 1.43, 6.03, 28)
          for (let j = 0; j < 18; j++) {
            const x = (j - 9) * .079
            stitches.cord(j % 3 ? braid : border, .65, t =>
              at(x + .027 * sin(PI * t), h + .027 * bell(x, .091, .32) + .026 * (t - .5), 10 + sin(PI * t)), 6, 5)
          }
        }
      }
    }
    if (top.fall) for (const k of sides) {
      // Embroidered stocking clocks, left and right of the outer ankle.
      edge.cord(fade(stocking, .71), 1.13, t => at(PI / 2 + k * .44 * sin(t * PI), .037 + t * .124, 1.67), 21)
      for (let j = 0; j < 5; j++) edge.cord(fade(stocking, 1.39), .93, t =>
        at(PI / 2 + k * .296 * t, .059 + .0138 * j + .018 * t, 1.44), 8)
    }
  }
  layer(f, key === 'georgeEvening' ? 'Silk trouser braid' : 'Ribbed hose and turnbacks', trim, 'cloth', 'leg')
  layer(f, 'Outer seams and stocking clocks', edge, 'satin', 'leg')
  layer(f, 'Breeches backstitch', stitches, 'cloth', 'leg')
}

export function needlework(s: Outfit) {
  sleeves(s)
  yoke(s)
  stocking(s)
}
