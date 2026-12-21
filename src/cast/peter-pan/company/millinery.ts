import { Group } from 'three'
import { rigid, stitch } from '../../amontillado/loom'
import { disk, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import { degree, direction, measure } from '../../fitting/scalp'
import type { PortraitFit } from '../../portrait'
import { bead, brass, milk, needle, pewter, yarn } from './atelier'
import type { Fitting } from './studies'

const { abs, atan2, cos, floor, hypot, max, PI, round, sin } = Math
const pin = (p: ReturnType<typeof v>): Pin => ({ p, bind: 'head' })
type Block = 'bear' | 'storm' | 'mob' | 'school' | 'kerchief' | 'sailor' | 'tar' | 'watch'
const names: Record<Block, string> = {
  bear: 'Bearskin cap', storm: 'Sea bonnet', mob: 'Maid’s cap', school: 'School cap',
  kerchief: 'Knotted headcloth', sailor: 'Sailor cap', tar: 'Tarpaulin', watch: 'Watch cap',
}
const n = 96

// Head-local centre of the sweatband, shared with the loose hat at VIII:121.
export const tarpaulinSeat = [0, .087, -.006] as const

// Envelope the convex sections of the *actual* hair, allowing for the ends
// added by the close-up worker. The centre is the ear axis, not the eye.
// Only the turned-in sweatband goes under the dressed surface.
function block(f: PortraitFit, slope: number) {
  const centre = f.p.head.clone().setY(f.p.eyeL.y)
  const scalp = measure(f.face.geometry, centre), groom = measure(f.hair.geometry, centre)
  const bed = (a: number) => {
    const d = direction(a / degree, 71.4 - 9.27 * cos(a) + 2.1 * slope * sin(a))
    return centre.clone().addScaledVector(d, max(scalp(d), groom(d)) - .0018)
  }
  let crown = .08
  const extent = new Float32Array(n)
  const base = (a: number) => .034 + .016 * cos(a) - slope * .0061 * sin(a)
  for (const part of [f.face, f.hair]) {
    const p = part.geometry.attributes.position
    for (let i = 0; i < p.count; i++) {
      const y = p.getY(i) - centre.y
      if (y < .007) continue
      const x = p.getX(i) - centre.x, z = p.getZ(i) - centre.z
      const a = atan2(x, z)
      if (y < base(a) - .009) continue
      const j = round(n * a / tau), r = hypot(x, z)
      for (let k = -7; k <= 7; k++) {
        const idx = (j + k + n) % n
        extent[idx] = max(extent[idx], r - .00024 * k * k)
      }
      crown = max(crown, y)
    }
  }
  const width = (a: number) => {
    const q = a * n / tau, j = (floor(q) + n) % n
    return mix(extent[j], extent[(j + 1) % n], q - floor(q)) + .0087
  }
  return { centre, base, bed, crown, width }
}

export function headwear(f: PortraitFit, fitting: Fitting, style: Block, ground: number, edging: number, tilt: number) {
  const cloth = new Piece(), binding = new Piece()
  const { centre, base, bed, crown, width } = block(f, tilt)
  const school = style === 'school', roundCap = style === 'bear' || school
  const mob = style === 'mob', tar = style === 'tar', floppy = style === 'kerchief' || style === 'sailor'
  const size = crown + (mob ? .029 : .015)
  // The tarpaulin hands off to the open prop at 8:121. Its 110 × 122 mm
  // opening, eight gores, pitch and soft-set brim are world measurements;
  // undo the portrait's scale around the measured head-local reference.
  const unit = fitting.sitter.frame[1] * 1e-6 / fitting.sitter.frame[0]
  const flange = f.p.head.clone().add(v(...tarpaulinSeat))
  const outline = (a: number, t: number, lift = 0) => {
    if (tar) {
      const bow = 6 + lift - 7 * t ** 4 + sin(PI * t) * (4 + 1.57 * cos(8 * a) + 1.23 * sin(7 * PI * t + 3 * a))
      return pin(flange.clone().addScaledVector(v((110 + bow) * sin(a), 150 * t, (122 + bow) * cos(a) - 5 * t), unit))
    }
    const rib = cos(a * (mob ? 24 : 11) + t * 2)
    const fullness = (mob ? .013 : floppy ? .0026 : .0056) * sin(t * PI)
    const top = mob ? .28 : .33
    const r = width(a) * (1 - top * t ** 4) + fullness * (1 + (mob ? .58 : .31) * rib) + lift * mm
    const y = mix(base(a), size, t)
    return pin(centre.clone().add(v(r * sin(a) + tilt * .006 * t ** 2, y, r * cos(a) - .007 * t)))
  }
  cloth.patch(n, 5, (u, t) => {
    const a = tau * u, at = bed(a).lerp(outline(a, 0).p, t)
    at.y -= .0031 * sin(PI * t)
    return [pin(at), fade(ground, .43 + .37 * t)]
  })
  cloth.patch(n, 25, (u, t) => {
    const a = tau * u
    const crease = (floppy ? .0023 : .00092) * sin(28 * t + 3 * sin(4 * a)) * sin(PI * t)
    const at = outline(a, t, 1000 * crease)
    return [at, fade(ground, .87 + .081 * cos(18 * a + 7 * t) + 23 * crease)]
  })
  const dome = (a: number, r: number) => {
    const at = outline(a, 1)
    const apex = tar ? flange.clone().addScaledVector(v(0, 150, -5), unit) : centre.clone().add(v(tilt * .006, size, -.007))
    at.p.lerp(apex, 1 - r)
    at.p.y += tar ? unit * (4.3 + 2.87 * sin(PI * (1 - r) * .52)) : .021 * (1 - r * r)
    return at
  }
  cloth.patch(24, 24, (u, t) => {
    const { a, r } = disk(u, t)
    return [dome(a, r), fade(ground, .91 + .074 * cos(9 * a) * r)]
  })
  if (tar) cloth.patch(n, 2, (u, t) => {
    const q = outline(tau * u, 1)
    q.p.y += 4.3 * unit * t
    return [q, ground]
  })
  const turn = mob ? .173 : style === 'watch' ? .39 : .233
  const band = (u: number, t: number, lift = 0) => outline(u * tau, (turn + .026) * t - .018,
    lift + 2.7 + 2.34 * sin(PI * t) + .75 * cos(4 * PI * t))
  binding.patch(n, 13, (u, t) => [band(u, t), fade(edging, .83 + .151 * sin(5 * PI * t))])
  for (const t of [0, 1]) {
    binding.patch(n, 1, (u, w) => [band(u, t, -w * 5), fade(edging, .66)])
    binding.cord(fade(edging, 1.52), 1.96, u => band(u, t, .87), n, 5)
    needle(binding, fade(edging, 1.8), 83, (u, lift) => band(u, .1 + .8 * t, lift), .53)
  }
  if (roundCap || style === 'watch' || tar) {
    const darts = school ? 6 : style === 'watch' ? 12 : 8
    for (let j = 0; j < darts; j++) {
      const a = (j + (tar ? 0 : .5)) * tau / darts
      binding.cord(fade(ground, .58), 1.43, t => outline(a, mix(turn, 1, t), 1), 24, 5)
      if (roundCap) binding.cord(fade(ground, .76), 1.37, t => dome(a, mix(1, .117, t)), 14, 5)
      needle(binding, fade(ground, 1.56), 13, (u, lift) => outline(a + .029, mix(turn, 1, u), lift + .91), .55)
    }
    if (roundCap) bead(binding, dome(0, 0), v(8.6, 5, 8.6), edging)
  }
  if (school || tar || style === 'storm' || mob) {
    const brim = (u: number, t: number, h: number) => {
      const a = school ? (2 * u - 1) * 1.04 : tau * u
      if (tar) {
        const set = (12.1 * sin(3 * a) + 3.4 * sin(5 * a)) * t * t + 1.35 * sin(3 * PI * t) * sin(8 * a)
        const at = pin(flange.clone().addScaledVector(v(mix(113, 207, t) * sin(a), set, mix(125, 220, t) * cos(a)), unit))
        at.p.y += h
        return at
      }
      const width = school ? .063 * cos(1.47 * a) : mob ? .021 : .061
      const droop = mob ? .016 * sin(23 * a) : school ? -.026 : -.047 * (1 - cos(a))
      const at = outline(a, mob ? .136 : .045, .9 + t * width * 1000)
      at.p.y += droop * t * t + .003 * sin(3 * a - t) + h
      return at
    }
    const step = mob ? 192 : n
    for (const k of sides) cloth.patch(step, 12, (u, t) =>
      [brim(u, t, k * .00135), fade(ground, .86 + .094 * k - .076 * cos(t * 23))])
    cloth.patch(step, 2, (u, t) => [brim(u, 1, .0027 * (t - .5)), edging])
    binding.cord(edging, 1.96, u => brim(u, 1, 0), step)
    needle(binding, fade(edging, 1.6), step, (u, lift) => brim(u, .92, .00167 + lift * mm))
    if (tar) for (let i = 0; i < 8; i++) {
      binding.cord(fade(ground, .73), 1.46, t => brim(i / 8, t, .00186), 18)
      needle(binding, fade(ground, 2.2), 16, (t, d) => brim(i / 8 + .00255, t, .00185 + d * mm))
    }
    if (mob) for (let i = 0; i < 64; i++) {
      binding.cord(milk, .66, t => brim((i + t) / 64, 1 + .414 * sin(PI * t), -.003 * sin(PI * t)), 11, 4)
    }
  }
  if (floppy || mob) {
    const a = PI - tilt * .51
    const at = outline(a, .174, 3)
    bead(binding, at, v(16, 14, 11), edging, 12)
    for (const k of sides) {
      const end = (u: number, t: number) => {
        const w = 2 * u - 1, spread = .0084 * (1 + .56 * sin(PI * t))
        return pin(at.p.clone().add(v(.039 * k * t + w * spread, -.089 * (1 + .17 * k) * t + .009 * abs(w) * t,
          -.021 * t - .012 * sin(9 * t) - .0027 * cos(u * 7 + 2 * t))))
      }
      binding.patch(7, 22, (u, t) => [end(u, t), fade(edging, .89 + .12 * sin(8 * u + t))])
      binding.cord(fade(edging, 1.37), .89, t => end(0, t), 22)
    }
  }
  const name = names[style]
  const hat = stitch(f, name, cloth, tar ?
    { ...yarn(f, 'calf', .19), clearcoat: .68, clearcoatRoughness: .35, roughness: .63 } : yarn(f, 'cloth', .64))
  const trim = stitch(f, name + ' · hand-bound edges', binding, yarn(f, floppy || mob ? 'satin' : 'cloth', .49))
  hat.add(trim)
  if (style === 'bear') {
    const pile = new Piece(), length = fitting.sitter.comb[4] * .67
    for (let j = 0; j < 1109; j++) {
      const a = j * 2.39996 % tau, start = .313 + .68 * ((.21 + j * .7549) % 1)
      const width = .0091 + .0041 * sin(j * 13)
      pile.patch(2, 5, (u, t) => {
        const w = 2 * u - 1
        const pin = outline(a + width * w * (1 - .9 * t) + .016 * t, start - .099 * t,
          -.88 + length * (1 - .28 * w * w) * sin(2.36 * t))
        return [pin, fade(ground, .71 + .34 * t + .18 * cos(j * 34))]
      })
    }
    hat.add(stitch(f, 'Guard hair on the crown', pile, yarn(f, 'cloth', .84)))
  }
}

// 5:11. Pierce the projecting lobe, then hang the silver *from the hoop*.
// A second, perpendicular link is the free joint. Flutes, edge beads,
// broken milling and the obverse/reverse are relief in solid geometry.
export function eight(f: PortraitFit) {
  const { color, position, skinIndex } = f.face.geometry.attributes
  const hoops = new Piece(), silver = yarn(f, 'filigree')
  for (const side of sides) {
    const spot = v(), p = v()
    let best = -Infinity
    for (let i = 0; i < position.count; i++) {
      if (color.getW(i) > .95 || skinIndex.getX(i) !== f.ids.head) continue
      p.fromBufferAttribute(position, i)
      const score = side * p.x - .45 * abs(p.z - f.p.head.z + .012) - .94 * abs(p.y - f.p.eyeL.y + .047)
      if (score > best) { best = score; spot.copy(p) }
    }
    const centre = spot.clone().add(v(.003 * side, -.0095))
    hoops.cord(0xc2b6a2, 1.34, t => pin(centre.clone().add(v(.011 * cos(tau * t), .011 * sin(tau * t)))), 31, 7)
    bead(hoops, pin(spot), v(2.6, 2.7, 2.5), brass, 7)
    const hinge = new Group()
    hinge.name = side > 0 ? 'Left piece of eight' : 'Right piece of eight'
    hinge.position.copy(centre).sub(f.p.head)
    hinge.position.y -= .011
    hinge.userData.suspension = side
    f.face.skeleton.bones[f.ids.head].add(hinge)
    const coin = new Piece()
    const circle = (a: number, r: number, z: number) => {
      const w = 17.9 + .34 * sin(3 * a + side) + .17 * cos(8 * a)
      return pin(v(w * r * sin(a), -23.37 + w * r * cos(a), z).multiplyScalar(mm))
    }
    coin.cord(pewter, .91, t => pin(v(0, -.003 + .004 * cos(tau * t), .0034 * sin(tau * t))), 26)
    coin.patch(96, 5, (u, t) => [circle(u * tau, 1 + .015 * sin(PI * t), 2.5 * t - 1.25),
      fade(pewter, .67 + .23 * sin(71 * u))])
    for (const k of sides) {
      coin.patch(24, 24, (u, t) => {
        const { a, r } = disk(u, t)
        return [circle(a, r, k * 1.25), fade(pewter, .62 + .16 * sin(6 * a + r * 13))]
      })
      coin.cord(pewter, .74, u => circle(u * tau, .93, 1.31 * k), 64)
      for (let i = 0; i < 24; i++) bead(coin, circle(tau * i / 24, .83, 1.31 * k), v(.65, .71, .43), 0xcfc9bc, 4)
      // Opposite faces: the four arms of a cross, and paired pillars.
      if (k === 1) for (let j = 0; j < 4; j++) {
        const a = j * PI / 2 + .13
        coin.cord(0xdcd5c1, 1.01, u => circle(a, u * .65, 1.33), 7, 5)
        coin.cord(pewter, .58, u => circle(a + (u - .5) * .52, .614, 1.73), 11, 5)
      } else for (const a of sides) {
        coin.cord(pewter, 1.21, t => pin(v(a * .006, -.033 + .019 * t, -.00146)), 11, 6)
        coin.cord(0xc5bdb2, .53, t => pin(v(a * .006 + .002 * sin(21 * t), -.033 + .019 * t,
          -.00148 - .0016 * cos(21 * t))), 31, 5)
      }
    }
    rigid(hinge, 'Milled silver · ' + (side > 0 ? 'L' : 'R'), coin, silver)
    hinge.rotation.y = side * 1.1
  }
  stitch(f, 'Pierced hoops', hoops, silver)
}
