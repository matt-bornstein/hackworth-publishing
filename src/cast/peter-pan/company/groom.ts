import { seed } from '../../amontillado/dermis/plate'
import { stitch } from '../../amontillado/loom'
import { blend, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import { degree, direction, measure, polar } from '../../fitting/scalp'
import { brush, parting, whirl, type Comb, type PortraitFit, type PortraitHair } from '../../portrait'
import { breeze, filaments, mark, yarn, type Finish } from './atelier'
import { expression } from './expression'
import type { Fitting } from './studies'

const { abs, cos, PI, sin } = Math

function fringe(g: Comb, fitting: Fitting) {
  const [cut, , , , , sweep] = fitting.sitter.comb
  const curls = cut === 'ringlets' || cut === 'curl', clipped = cut === 'crop'
  const number = curls ? 35 : 23
  for (let j = -number; j <= number; j++) {
    const a = j * 52 / number + 2 * sin(37 * j)
    const peak = g.edge(a), end = peak - 8 + 2.6 * sin(j * 17)
    const comb = a - .83 * sweep * (1 - .013 * abs(a))
    const roll = curls ? 5.4 : clipped ? 1.7 : 3.4
    g.lock(t => polar(mix(comb, a, t) + roll * sin(j + 5 * t),
      end + 10.1 * t + 1.1 * sin(j + 3 * t)), .26 + .35 * (.5 + .5 * sin(j * 3 + 1)),
    roll, .84 * roll, .43 + .19 * cos(j * 5), 6)
  }
}

export function cut(fitting: Fitting): PortraitHair {
  const [style, root, tips, top, depth, sweep, temple, peak, nape, silver] = fitting.sitter.comb
  const curly = style === 'curl' || style === 'ringlets'
  const split = style === 'part' || style === 'braid' || style === 'knot'
  return {
    dye: [root, tips], loft: [depth, top], silver, sweep: Math.abs(sweep),
    line: [temple + 1, peak, temple - 1.6, fitting.sitter.young ? 94 : 102, nape],
    part: split ? sweep : undefined, kink: curly ? 1.46 : style === 'wave' ? .94 : .26,
    crown(g) {
      if (split) parting(g, 7.74, -6.9, .68 + .59 * sin(sweep))
      else if (curly) whirl(g, style === 'curl' ? 4.86 : -3.41, sweep * .048, depth * .72)
      else brush(g, sweep * .89, style === 'wave' ? 1.43 : .42, top * .26)
      fringe(g, fitting)
    },
  }
}

// Re-sample skin after sizing the head. Lift in real millimetres. Rigid
// to the skull above the occiput; the ends of long plaits ride on the coat.
function roots(f: PortraitFit) {
  const centre = f.p.head.clone().setY(f.p.eyeL.y)
  const surface = measure(f.face.geometry, centre)
  const at = (a: number, b: number, lift = 0): Pin => {
    const d = direction(a, b)
    return { p: d.multiplyScalar(surface(d) + mm * lift).add(centre), bind: 'head' }
  }
  return { centre, at }
}
type Scalp = ReturnType<typeof roots>

// Fine loose fibres from the actual boundaries of the fitted undergrowth.
// Sample its prescribed root on the skull and feather out the hairline;
// no second opaque helmet underneath. Fibre UVs run along the shaft.
function flyaway(f: PortraitFit, fitting: Fitting, scalp: Scalp, dye: Finish) {
  const tuft = new Piece(), random = seed(mark(fitting))
  const [style, root, light, , loft, sweep, , , , silver] = fitting.sitter.comb
  const { userData: { hairline, roots }, attributes: { position, uv } } = f.hair.geometry
  for (let j = 0; j < hairline.length; j++) {
    const point = v().fromBufferAttribute(position, hairline[j]).sub(scalp.centre)
    const a = Math.atan2(point.x, point.z) / degree, b = Math.acos(point.normalize().y) / degree
    for (let k = 0; k < (point.z > .44 ? 8 : 5); k++) {
      const x = a + 1.84 * random(), y = b + (random() - .41) * 4.28
      const tilt = sweep * .24 + 6.7 * (random() - .5)
      const length = 2.9 + random() * (style === 'crop' ? 4 : 8)
      const phase = random() * tau, r = .047 + .069 * random()
      const colour = random() < silver * .7 ? 0xbaae9c : blend(root, light, random() ** 2 * .58)
      const height = .81 + loft * random() * .37
      tuft.patch(7, 1, (t, u) => {
        const turn = tilt * t + .52 * sin(phase + 6 * t) + (u - .5) * r * (1 - .88 * t ** 2)
        const lift = -.28 + height * sin(PI * t * .8)
        return [scalp.at(x + turn, y - length * t, lift), fade(colour, .71 + .31 * t)]
      })
    }
  }
  stitch(f, 'Down at the hairline', tuft, dye)
  const crown = new Piece()
  for (const start of roots as number[]) {
    let n = 0
    while (start + n + 1 < uv.count && uv.getX(start + n + 1) > uv.getX(start + n)) n++
    if (!n) continue
    const stride = n + 1
    const wide = start >= stride && uv.getX(start - stride) === uv.getX(start) && uv.getY(start - stride) < uv.getY(start)
    for (let j = 0; j < (wide ? 11 : 4); j++) {
      const row = wide && j % 2 ? -stride : stride
      const s = random() * (wide ? 1.51 : .91), turn = random() * tau
      const w = .051 + random() * .104, lift = random() * 2.41 + .47
      const ink = random() < silver ? 0xc2b7a9 : blend(root, light, .12 + .53 * random())
      crown.patch(n, 1, (t, u) => {
        const i = start + Math.round(t * n), p = v().fromBufferAttribute(position, i)
        const tangent = v().fromBufferAttribute(position, i + row).sub(p)
        const ray = p.clone().sub(scalp.centre).normalize()
        const wave = .32 * cos(11 * t + turn) + .17 * cos(23 * t + 3 * turn)
        p.addScaledVector(tangent, s * ease(0, .24, t))
          .addScaledVector(tangent.normalize(), (2 * u - 1) * w * mm * (1 - .92 * t ** 1.4))
          .addScaledVector(ray, mm * (lift + wave) * sin(.86 * PI * t))
        return [{ p, bind: 'head' }, fade(ink, .71 + .28 * t)]
      })
    }
  }
  stitch(f, 'Combed crown filaments', crown, dye)
}

// Sweep across the temples and lay a visibly different fringe round
// every face. The small curls turn back into the previous row; the longer
// waves break the outline at the ear. The wig has its own rolled sides.
function relief(f: PortraitFit, fitting: Fitting, scalp: Scalp, dye: Finish) {
  const [cut, base, light, , loft, sweep, , , nape, silver] = fitting.sitter.comb
  const roll = cut === 'ringlets' ? 2.19 : cut === 'curl' ? 2.71 : cut === 'wave' ? 1.32 : .38
  const random = seed(mark(fitting) - 193)
  const locks = new Piece(), wires = new Piece()
  for (const k of sides) {
    for (let j = 0; j < 52; j++) {
      const r = (j + .25 * random()) / 52, phase = tau * random()
      const fall = mix(73, nape, ease(.26, .78, r))
      const angle = 43 + 133 * r, reach = (cut === 'crop' ? 14 : 31) + 9 * sin(phase)
      const lift = loft * (.91 + .38 * random())
      const width = 3.1 + 3 * random()
      const path = (t: number, w: number, height: number) => {
        const arc = sin(PI * t), wrap = phase + roll * tau * t
        const a = angle + w * width * (1 - .91 * t ** 2) + .56 * abs(sweep) * arc
        const b = fall - reach * (1 - t) + 2.67 * roll * sin(wrap)
        return scalp.at(k * (a + .9 * roll * cos(wrap)), b,
          mix(-.31, lift + height + 2.64 * roll * cos(wrap) + arc * 4.1, ease(0, .21, t)))
      }
      const ink = blend(base, light, .085 + .36 * random())
      locks.patch(16, 4, (t, u) => {
        const w = 2 * u - 1
        return [path(t, w, 1.26 - 4.6 * w * w), fade(ink, .97 + .16 * cos(t * 7 + w * 3))]
      })
      for (let h = 0; h < 9; h++) {
        const side = 1.7 * (random() - .5), turn = random() * tau
        const pigment = random() < silver ? 0xbba896 : blend(base, light, .07 + .51 * random())
        wires.patch(17, 1, (t, u) => {
          const w = side + (u - .5) * .032 + .12 * sin(8 * t + turn)
          return [path(t, w, 2.39 + .63 * sin(t * 16 + turn) - 4 * w * w), pigment]
        })
      }
    }
  }
  stitch(f, 'Temple and nape locks', locks, dye).userData.refineAs = 'Hair'
  stitch(f, 'Stray ends at the ear', wires, dye)
}

function plaits(f: PortraitFit, fitting: Fitting, scalp: Scalp, dye: Finish) {
  const { sitter, who } = fitting
  const [style, root, light, , , , , , , silver] = sitter.comb
  const double = who === 'lily', twist = style === 'braid', bun = style === 'knot'
  const colour = double ? 0x287579 : who === 'starkey' ? 0x412e2a : 0x80503d
  const bands = new Piece(), strands = new Piece()
  const n = double ? 2 : 1, centre = scalp.centre, random = seed(mark(fitting) + 784)
  for (let i = 0; i < n; i++) {
    const side = double ? 2 * i - 1 : 0
    const start = scalp.at(180 - 39 * side, bun ? 103 : 118, 3).p
    const length = double ? 249 : twist ? 223 : 118
    const path = (t: number, phase: number, lateral: number, radius: number): Pin => {
      const turn = phase + (twist ? 6.4 : .84) * tau * t
      const p = start.clone()
      const lift = (1 - .51 * t) * mm
      if (bun) {
        const a = tau * (t + phase * .05)
        p.x += mm * (37 + radius) * cos(a)
        p.y += mm * (31 + radius) * sin(a)
        p.z -= mm * (26 + lateral - 24 * cos(phase) * sin(t * PI) + 11 * sin(12 * t))
      } else {
        p.y -= length * t * mm
        p.x += mm * (side * 27 * t + 6 * sin(6 * t + side)) + lift * (lateral + radius * sin(turn))
        p.z = mix(p.z, -.156 - .014 * sin(PI * t), ease(0, .65, t)) + lift * radius * cos(twist ? turn * 2 : turn)
      }
      return { p, bind: bun ? 'head' : ['head', 'chest', .86 * ease(.13, .81, t)] }
    }
    // Wind three hanks over and under one another. Individual fine
    // threads leave the plait before the little binding and fan out below.
    for (let j = 0; j < 214; j++) {
      const phase = j % 3 * tau / 3 + .27 * (random() - .5)
      const thin = j % 7 !== 0
      const width = thin ? .13 : 5.6, lateral = (random() - .5) * (bun ? 28 : 18)
      const radius = (bun ? 19 : twist ? 12 : 18) * (.46 + .68 * random())
      const span = bun ? 1 : .88 + .12 * random()
      const ink = random() < silver ? 0xb9a895 : blend(root, light, .06 + .47 * random())
      const anchor = scalp.at(180 - 33 * side + 36 * (random() - .5), 74 + random() * 23, -.32)
      strands.patch(42, thin ? 1 : 3, (t, u) => {
        const w = 2 * u - 1, lock = (1 - .85 * t ** 4) * width
        const pin = path(t * span, phase, lateral + w * lock + 1.1 * sin(j + 26 * t), radius)
        pin.p.lerp(anchor.p, 1 - ease(0, .187, t))
        pin.p.x += mm * w * width * (1 - ease(0, .187, t))
        return [pin, fade(ink, .84 - .16 * w * w + .14 * cos(7 * t + j))]
      })
    }
    const tape = (a: number, t: number) => {
      const level = bun ? .47 : .768
      const pin = path(level, 0, 0, 0)
      const r = mm * ((bun ? 31 : 16.2) + .79 * cos(18 * t))
      if (bun) pin.p.copy(start).add(v(0, 0, -.012))
      pin.p.add(v(r * sin(a), .017 * (t - .5), r * cos(a)))
      return pin
    }
    bands.patch(46, 10, (u, t) => [tape(tau * u, t), fade(colour, .87 + .12 * cos(11 * t))])
    for (const h of [.09, .91]) bands.cord(0xd1b288, .76, t => tape(tau * t, h), 46, 5)
  }
  const tie = stitch(f, 'Woven hair ties', bands, yarn(f, 'satin', .41))
  const hair = stitch(f, bun ? 'Coiled knot' : twist ? 'Interlaced braids' : 'Tarred queue', strands, dye)
  if (!bun) for (const m of [tie, hair]) breeze(m, (p, forward) => {
    const weight = ease(.087, .283, centre.y - p.y)
    if (forward) p.z -= .051 * weight
    else p.x += .039 * weight
  })
}

// Horsehair rolls are the actual coiffure for this appearance. The fine
// lengths curve along hollow cylinders and end in visible spirals.
function benchWig(f: PortraitFit, scalp: Scalp, hair: Finish) {
  const rolls = new Piece(), filaments = new Piece()
  for (const side of sides) for (let i = 0; i < 9; i++) {
    const root = scalp.at(88 * side, 69, 3).p
    const at = (turn: number, u: number, r: number): Pin => {
      const a = side * (turn + .65 * u)
      const p = root.clone().addScaledVector(v(
        side * (6.5 + 5.41 * sin(.34 * i) - 14 * u ** 2) + r * sin(a),
        18 - 18.2 * i + r * cos(a) - 2 * sin(u * PI), 41 - 98 * u + .68 * i), mm)
      return { p, bind: 'head' }
    }
    rolls.patch(22, 13, (u, t) => [at(u * tau, t, 10.7 + .37 * cos(31 * t)),
      blend(0xb3a394, 0xf5ebd9, .41 + .23 * cos(t * 36 + u * 9))])
    for (const h of [0, 1]) {
      rolls.cord(0xe9decd, 1.36, u => at(tau * u * 3, h, 1.84 + u * 9), 61, 5)
      rolls.cord(0xa99784, .72, u => at(tau * u, h, 10.72), 28, 5)
    }
    for (let j = 0; j < 43; j++) filaments.patch(16, 1, (t, u) => {
      const a = 2.42 * j + t * tau * 1.08
      return [at(a, .92 * j / 43 + .08 * t + .0021 * u, 11.3 + .73 * sin(7 * t + j)),
        fade(0xe4d6c0, .87 + .164 * sin(j * 15))]
    })
  }
  stitch(f, 'Judge’s wig · nine rolls each side', rolls, hair)
  stitch(f, 'Curled horsehair', filaments, hair)
}

export function barber(f: PortraitFit, fitting: Fitting) {
  const fibre = filaments(f)
  f.hair.material.setValues(filaments(f, true))
  expression(f, fitting, fibre)
  const scalp = roots(f), style = fitting.sitter.comb[0]
  flyaway(f, fitting, scalp, fibre)
  if (style === 'wig') benchWig(f, scalp, fibre)
  else relief(f, fitting, scalp, fibre)
  if (style === 'braid' || style === 'knot' || style === 'queue') plaits(f, fitting, scalp, fibre)
}
