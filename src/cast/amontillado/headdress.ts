import { Group, type Vector3 } from 'three'
import { direction, measure } from '../fitting/scalp'
import { disk, ease, fade, mix, Piece, sides, tau, v, type Pin } from '../fitting/pattern'
import type { PortraitFit } from '../portrait'
import { bell } from './bells'
import { claret, finish, gilt, latten, saffron, silk, stitch } from './loom'
import type { Principal } from './sittings'

const { sin, cos, hypot, PI, max, floor } = Math
const pin = (p: Vector3): Pin => ({ p, bind: 'head' })
const steps = 96

// Form a hat block around the finished skull and *all* protruding curls.
// The sweatband beds into the combed hair; above its turn-in the section
// must accommodate both the locks and the worker's raised flyaways.
function block(f: PortraitFit, cloth: Piece, felt: number) {
  const origin = f.p.head.clone().setY(f.p.eyeL.y)
  const hair = measure(f.hair.geometry, origin), scalp = measure(f.face.geometry, origin)
  const bed = (a: number) => {
    const d = direction(a * 180 / PI, 72 - 10 * cos(a) - 2.7 * sin(a))
    return origin.clone().addScaledVector(d, max(hair(d), scalp(d)) - .0012)
  }
  const extent = new Float32Array(steps)
  let crown = 0
  for (const m of [f.face, f.hair]) {
    const p = m.geometry.attributes.position
    for (const i of m.geometry.index!.array) {
      const h = p.getY(i) - origin.y
      if (h < .009) continue
      const x = p.getX(i), z = p.getZ(i) - origin.z
      const a = Math.round(steps * Math.atan2(x, z) / tau), r = hypot(x, z)
      if (h < .022 + .019 * cos(tau * a / steps)) continue
      for (let k = -5; k <= 5; k++) {
        const slot = (a + k + steps) % steps
        extent[slot] = max(extent[slot], r - .00031 * k * k)
      }
      crown = max(crown, p.getY(i))
    }
  }
  const base = (a: number) => {
    const u = steps * a / tau, i = (floor(u) % steps + steps) % steps
    const foot = bed(a)
    const y = origin.y + .034 + .016 * cos(a) + .006 * sin(a)
    const outer = mix(extent[i], extent[(i + 1) % steps], u - floor(u))
    const r = max(outer, hypot(foot.x, foot.z - origin.z)) + .0082
    return { y, r }
  }
  cloth.patch(steps, 5, (u, t) => {
    const a = tau * u, { y, r } = base(a)
    const lip = bed(a).lerp(v(r * sin(a), y, origin.z + r * cos(a)), t)
    lip.y -= .003 * sin(PI * t)
    return [pin(lip), fade(felt, .48 + .39 * t)]
  })
  return { base, origin, crown }
}

function tricorn(f: PortraitFit) {
  const felt = new Piece(), braid = new Piece(), cockade = new Piece(), ink = 0x292730
  const { base, origin, crown } = block(f, felt, ink)
  const shell = (a: number, t: number, lift = 0) => {
    const { y, r } = base(a)
    const radius = r * (1 - .136 * t ** 4) + .0038 * sin(PI * t) + lift
    return pin(v(radius * sin(a), mix(y, crown + .015, t), origin.z + radius * cos(a)))
  }
  felt.patch(steps, 21, (u, t) => [shell(tau * u, t), fade(ink, .82 + .08 * sin(17 * tau * u))])
  felt.patch(24, 24, (u, t) => {
    const { a, r } = disk(u, t), at = shell(a, 1)
    at.p.lerp(v(0, crown + .015, origin.z), 1 - r)
    at.p.y += .011 * (1 - r * r)
    return [at, fade(ink, .76 + .17 * r)]
  })
  cockade.patch(steps, 6, (u, t) => [shell(tau * u, .025 + t * .198, .0014 + .001 * sin(PI * t)),
    fade(silk, .76 + .23 * sin(tau * 1.5 * t))])
  // Three cocked sides. Turn the beaver felt almost vertically between
  // the points and back in at the edge. Carry the binding round the bend.
  const brim = (a: number, t: number, thickness = 0) => {
    const at = shell(a, .053)
    const point = (.5 + .5 * cos(3 * a - .44)) ** 1.72
    const incline = 1.95 - 1.73 * point
    const rise = .116 * (1 - cos(t * incline)) / incline
    const throwOut = .116 * sin(t * incline) / incline - .031 * (1 - point) * t ** 4
    const r = throwOut + thickness * sin(incline * t)
    at.p.x += r * sin(a)
    at.p.z += r * cos(a)
    at.p.y += rise - .012 * t + thickness * -cos(incline * t) + .005 * t * sin(5 * a)
    return at
  }
  for (const k of sides) {
    felt.patch(144, 18, (u, t) => [brim(tau * u, t, .002 * k), fade(ink, .87 + .11 * k + .09 * sin(t * 11))])
  }
  felt.patch(144, 2, (u, t) => [brim(tau * u, 1, .004 * t - .002), ink])
  braid.cord(gilt, 2.34, u => brim(u * tau, 1), 144, 8)
  for (const k of sides) braid.cord(latten, .92, u => brim(tau * u, .944, k * .0023), 144)
  const angle = -PI / 3 + .146, centre = brim(angle, .76).p
  const outward = v(sin(angle), 0, cos(angle)), across = v(cos(angle), 0, -sin(angle))
  for (const [radius, color, lift] of [[.038, 0x342734, .008], [.026, 0x744034, .015], [.016, 0x2b2d40, .02]]) {
    cockade.patch(108, 7, (u, t) => {
      const a = tau * u, fold = sin(18 * a)
      const r = radius * (.18 + .82 * t + .036 * fold)
      const p = centre.clone().addScaledVector(across, r * sin(a)).addScaledVector(outward, lift + .0034 * fold)
      p.y += r * cos(a)
      return [pin(p), fade(color, .81 + .27 * fold)]
    })
  }
  braid.stud(pin(centre.clone().addScaledVector(outward, .023)), outward, 8.2, gilt, 6)
  stitch(f, 'Cocked tricorn', felt, finish(f, 'cloth'))
  stitch(f, 'Pleated cockade and ribbon', cockade, finish(f, 'satin'))
  stitch(f, 'Tricorn binding and pin', braid, finish(f, 'filigree'))
}

function motley(f: PortraitFit) {
  const velvet = new Piece(), braid = new Piece(), hardware = new Piece()
  const { base, origin } = block(f, velvet, claret)
  const tip = v(.114, 1.979, origin.z - .019)
  // The top of the cone lists under the fifth bell. Give the lower third
  // enough body to clear the back hair, then taper to a hand-sewn point.
  const crown = (a: number, t: number, lift = 0) => {
    const { y, r } = base(a)
    const taper = ease(.166, 1.077, t) ** .81
    const flute = 2.7 * sin(12 * a + 2 * t) + 1.8 * sin(6 * a - 11 * t) + 1.44 * sin(17 * a + 17 * t)
    const wrinkle = .0034 * sin(54 * t + 4 * cos(a * 3)) * (1 - ease(.04, .28, t))
    const turn = t ** 4.4
    const radius = (r + .004 + .001 * flute + wrinkle) * (1 - taper) + lift
    const p = v(tip.x * turn + radius * sin(a),
      mix(y, tip.y, t) + .03 * sin(PI * turn) - .0034 * sin(a * 2) * sin(PI * t),
      mix(origin.z, tip.z, t * t) + radius * cos(a))
    p.y += radius * .91 * sin(a) * ease(.74, 1, t)
    return pin(p)
  }
  for (let i = 0; i < 12; i++) {
    const dye = i % 2 ? saffron : claret
    velvet.patch(8, 44, (u, t) => {
      const a = (i + u) * tau / 12
      const shade = .8 + .16 * sin(PI * u) + .052 * sin(26 * t + i)
      return [crown(a, t), fade(dye, shade)]
    })
    const a = i * tau / 12
    braid.cord(i % 2 ? gilt : latten, 1.1, t => crown(a, .89 * t, .0008), 38, 5)
  }
  velvet.patch(24, 24, (u, t) => {
    const { a, r } = disk(u, t), at = crown(a, 1)
    at.p.lerp(tip, 1 - r)
    return [at, latten]
  })
  // Doubled velvet brow band and gold couched lozenges. The band
  // overlaps both the turned-in edge and the twelve independent gores.
  velvet.patch(steps, 11, (u, t) => {
    const a = u * tau, { r, y } = base(a)
    const radius = r + .012 + .0027 * sin(3 * PI * t)
    const p = v(radius * sin(a), y - .006 + .044 * t, origin.z + radius * cos(a))
    if (!t) p.lerp(v(r * sin(a), y, origin.z + r * cos(a)), .98)
    if (t === 1) p.lerp(crown(a, .119).p, .94)
    return [pin(p), fade(0x671f30, .79 + .21 * sin(5 * PI * t))]
  })
  const band = (a: number, h: number, lift = 0) => {
    const { r, y } = base(a), radius = r + .0152 + lift
    return pin(v(radius * sin(a), y + h, origin.z + radius * cos(a)))
  }
  for (const h of [.0021, .03]) braid.cord(gilt, 1.81, u => band(tau * u, h, -.001), steps)
  for (const k of sides) {
    braid.cord(k === 1 ? latten : gilt, 1.13, u =>
      band(tau * u, .0156 + k * .011 * sin(14 * tau * u)), 224, 5)
  }
  for (let j = 0; j < 28; j++) {
    const a = (j + .5) * tau / 28
    hardware.stud(band(a, .015), v(sin(a), 0, cos(a)), 2.35, gilt, 1.3)
  }
  const bells = new Group()
  bells.name = 'Cap and bells'
  f.face.skeleton.bones[f.ids.head].add(bells)
  for (const [i, a] of [1.1, -1.15, 2.41, -2.5].entries()) {
    // Stiffened points hold the brass clear of his ears as he reels.
    const lug = (t: number, w: number) => band(a + w * (.103 - .078 * t),
      .024 - .031 * t * t + .004 * (1 - w * w), .031 * t + .004 * sin(PI * t))
    velvet.patch(9, 11, (u, t) => [lug(t, 2 * u - 1), fade(i % 2 ? claret : saffron, .71 + .29 * sin(u * PI))])
    for (const k of sides) braid.cord(gilt, 1.3, t => lug(t, k), 13)
    const at = lug(1, 0)
    hardware.stud(at, v(sin(a), -.3, cos(a)), 4.5, latten, 2.9, true)
    bell(f, bells, i + 1, at.p, a)
  }
  hardware.stud(pin(tip), v(1, -.51, 0), 6.5, gilt, 5)
  bell(f, bells, 5, tip.clone().add(v(.004, -.003, 0)), PI / 2)
  stitch(f, 'Conical cap', velvet, finish(f, 'satin', .26))
  stitch(f, 'Couched gold and darts', braid, { ...finish(f, 'satin', .12), metalness: .31 })
  stitch(f, 'Pierced bell lugs', hardware, finish(f, 'filigree'))
}

export function headdress(f: PortraitFit, who: Principal, civil: boolean) {
  if (civil && who === 'Montresor') tricorn(f)
  if (!civil && who === 'Fortunato') motley(f)
}
