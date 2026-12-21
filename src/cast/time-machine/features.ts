import type { Vector3 } from 'three'
import { direction, measure } from '../fitting/scalp'
import { blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../fitting/pattern'
import type { PortraitFit } from '../portrait'
import { isEloi, isMorlock, type Sitter, type Victorian } from './studies'

const { abs, cos, hypot, max, min, PI, sin } = Math
const gilt = 0xd7a95d, oldGold = 0xa4763f, milk = 0xf9f0d5, felt = 0x24232e
const pin = (p: Vector3): Pin => ({ p, bind: 'head' })

// A radius is measured in the actual sculpt, not in the GLB's old face.
function profile(f: PortraitFit, overHair = false) {
  const centre = f.p.eyeL.clone().lerp(f.p.eyeR, .5).setZ(f.p.head.z)
  const distance = measure((overHair ? f.hair : f.face).geometry, centre)
  return {
    centre,
    at: (d: Vector3, lift = 0) => centre.clone().addScaledVector(d, distance(d) + mm * lift),
  }
}

// Width, turn at the ends, chin curtain, side whisker, root and glint.
const barbers: Partial<Record<Victorian, number[]>> = {
  traveller: [42, 2, 0, 36, 0x564336, 0xb8aa9c],
  filby: [52, 17, 0, 19, 0x833216, 0xe57636],
  doctor: [0, 0, 0, 45, 0x877768, 0xeee3ca],
  mayor: [51, -16, 0, 56, 0x473026, 0xb79272],
  psychologist: [39, -6, 41, 21, 0x22191a, 0x634b43],
  editor: [62, 8, 0, 0, 0x351c12, 0x885839],
  silent: [46, -12, 86, 59, 0x251a17, 0x6d5040],
  cabman: [57, -17, 0, 29, 0x332117, 0x91735b],
  lamps: [36, -4, 0, 42, 0x685541, 0xc0ad90],
}

function whiskers(f: PortraitFit, id: Victorian) {
  const pattern = barbers[id]
  if (!pattern) return
  const [span, tip, length, burn, root, glint] = pattern
  const { centre, at } = profile(f), hair = new Piece()
  function lock(d: Vector3, trail: Vector3, across: Vector3, bow: Vector3, width: number, k: number) {
    const dye = blend(root, glint, .35 + .3 * sin(77 * k))
    const axis = across.clone().normalize()
    const depth = at(d).distanceTo(centre)
    // Embed the full root cross-section in the skin. Roll the two
    // edges under the centre ridge and taper the free end into a brush.
    hair.patch(width > 2 ? 4 : 1, 11, (u, t) => {
      const w = 2 * u - 1, ripple = sin(PI * t)
      const ray = d.clone().addScaledVector(axis, mm * width * .27 * w / depth).normalize()
      const p = at(ray, -.51)
      const end = at(d, 0).addScaledVector(trail, mm * t)
        .addScaledVector(axis, mm * width * w * (.31 + .32 * ripple) * (1 - .94 * t ** 4))
        .addScaledVector(bow, mm * ripple)
        .addScaledVector(d, mm * (3 - 4 * w * w + 1.3 * cos(19 * t + k)) * ripple)
      return [pin(p.lerp(end, ease(0, .23, t))), fade(dye, .76 + t * .22 + .13 * cos(7 * u + 3 * t))]
    })
  }
  for (const k of sides) {
    // Two curled ends leave a window over the actual speaking lips.
    if (span) for (let j = 0; j < 16; j++) {
      const u = j / 15
      const d = f.p.lips.clone().sub(centre).add(v(k * (.003 + .019 * u), .013 + .004 * u, -.005)).normalize()
      const dx = (span - 7 - 12 * u) * k
      lock(d, v(dx, tip - 7 + 7 * sin(j * 3.7), -4 - .31 * abs(dx)), v(0, 1, 0),
        v(4 * k, -3.6 - 2 * sin(j), 14), j % 2 ? 6 : 1.6, j + k)
    }
    if (burn) for (let j = 0; j < 19; j++) {
      const a = k * (52 + j * 1.41)
      lock(direction(a, 89 + 7 * cos(17 * j)), v(k * (4 - burn * .21), -burn - 14 * sin(j * 1.6), 19),
        v(0, 0, 1), v(9 * k, -3, 4), j % 3 ? 12 : 1.8, 22 + j)
    }
  }
  if (length) {
    for (let j = -24; j <= 24; j++) {
      const u = j / 24, a = u * (id === 'silent' ? 58 : 25)
      const b = 132 - 9 * abs(u) + 3 * sin(j)
      lock(direction(a, b), v(-a * .69, -length + 18 * u * u + 6 * sin(j * 5.7), 17 + 9 * cos(j * 2.6)),
        v(1), v(10 * u, 3, 12), j % 3 ? 14 : 1.3, j)
    }
  }
  f.stitch(length ? 'Cut beard and whiskers' : 'Whiskers', hair,
    { normalMap: f.hair.material.normalMap, roughness: .64, sheen: .22, sheenColor: glint })
}

// The gold rims sit in front of the brow. Separate transparent glass
// leaves the lid and the visible part of the iris entirely unobstructed.
function spectacles(f: PortraitFit, id: Victorian) {
  const frame = new Piece(), glass = new Piece()
  const { p } = f
  const doctor = id === 'doctor', professor = id === 'scholar'
  const w = min(p.eyeL.x - .004, doctor ? .027 : .025)
  const h = doctor ? .023 : id === 'journalist' ? .0195 : professor ? .025 : .021
  const y = p.eyeL.y - (doctor ? .005 : professor ? .008 : 0)
  const z = p.eyeL.z + .042
  const metal = id === 'journalist' ? 0xbc9361 : doctor ? gilt : oldGold
  const sideSize = profile(f).at(direction(87, 84)).x + .007
  for (const k of sides) {
    const pivot = p.eyeL.x * k
    const oval = (a: number, r = 1) =>
      v(pivot + w * sin(a) * r, y + h * cos(a) * r, z - k * .003 * sin(a) * r)
    frame.cord(metal, doctor ? 1.44 : 1.18, u => pin(oval(u * tau)), 48, 7)
    const side = oval(PI * k * .5), x = k * sideSize
    frame.stud(pin(side), v(0, 0, 1), 2.6, metal, 1.6)
    frame.cord(metal, 1.17, u => {
      const hinge = ease(0, .21, u)
      return pin(v(mix(side.x, x, hinge) - k * .012 * ease(.86, 1, u),
        y + .009 * sin(u * PI) - .022 * ease(.76, 1, u), mix(side.z, p.head.z - .032, u ** 1.24)))
    }, 24)
    glass.patch(12, 12, (u, t) => {
      const { a, r } = disk(u, t)
      const lens = oval(a, r)
      lens.z += .002 * (1 - r * r)
      return [pin(lens), 0xd9ede9]
    })
  }
  frame.cord(metal, 1.51, u => pin(v((2 * u - 1) * (p.eyeL.x - w * .956), y + .29 * h + .005 * sin(u * PI),
    z + .003 + .004 * sin(u * PI))), 18)
  f.stitch('Gold spectacles', frame, { metalness: .76, roughness: .29 })
  f.stitch('Reading glass', glass, { transparent: true, opacity: .095, roughness: .08, depthWrite: false })
}

/** Support the hat at the widest occupied section of the actual dressed
 * hair. A top hat's hollow flared cylinder, the porters' short peak and
 * Mrs Watchett's gathered cap need very different amounts of room. */
function millinery(f: PortraitFit, id: Victorian) {
  const linen = id === 'watchett'
  const peak = id === 'cabman' || id === 'porter' || id === 'parcels' || id === 'lamps'
  const brim = id === 'passenger' || id === 'commuter'
  const y = f.p.eyeL.y + (linen ? .055 : .039), z = f.p.head.z - .007
  let extent = .065, height = 0
  for (const { geometry } of [f.face, f.hair]) {
    const a = geometry.attributes.position
    for (let i = 0; i < a.count; i++) if (a.getY(i) > y - .006) {
      extent = max(extent, hypot(a.getX(i), (a.getZ(i) - z) / 1.145))
      height = max(height, a.getY(i) - y)
    }
  }
  const rx = extent + .004, rz = rx * 1.145
  const high = max(height + .017, linen ? .08 : peak ? .086 : brim ? .104 : id === 'doctor' ? .163 : .184)
  const fabric = linen ? milk : id === 'passenger' ? 0x4c2531 : id === 'commuter' ? 0x574535 :
    id === 'cabman' ? 0x493833 : peak ? 0x263645 : felt
  const ribbon = linen ? 0xfff6ec : brim ? 0xa55858 : 0x111724
  const wool = new Piece(), finish = new Piece()
  const round = (a: number, h: number, r: number, w = 0) =>
    pin(v(sin(a) * (rx * r + w), y + h, z + cos(a) * (rz * r + w)))
  const roof = linen ? .54 : peak ? .76 : brim ? .94 : 1.126
  wool.patch(64, 18, (u, t) => {
    const a = u * tau, puff = sin(PI * t)
    const billow = linen ? .14 * puff + .049 * cos(16 * a) : peak ? .116 * puff : -.033 * puff
    const radius = 1 + billow + (roof - 1) * (roof < 1 ? t ** 5 : t ** 2)
    return [round(a, high * t, radius), fade(fabric, .9 + .13 * puff + .07 * cos(10 * a))]
  })
  wool.patch(16, 16, (u, t) => {
    const { a, r } = disk(u, t)
    return [round(a, high + (linen || peak ? .017 : .003) * (1 - r * r),
      r * (roof + (linen ? .049 * cos(16 * a) : 0))), fabric]
  })
  const peakAngle = (u: number) => peak ? (2 * u - 1) * .969 : u * tau
  const brimEdge = (a: number, t: number) => {
    const spread = peak ? .056 * cos(a * 1.29) : linen ? .016 : brim ? .083 : .045
    const slope = peak ? -.023 : linen ? .009 * cos(16 * a) : .016 * sin(a) ** 2 - .008 * cos(a)
    return round(a, t * t * slope, .894 + .106 * t, t * spread)
  }
  wool.patch(64, 6, (u, t) => [brimEdge(peakAngle(u), t), fade(fabric, 1 - .17 * sin(t * PI))])
  wool.cord(ribbon, 2.24, u => brimEdge(peakAngle(u), 1), 64)
  wool.patch(64, 6, (u, t) => [round(tau * u, .004 + t * .029, 1.034 + .048 * sin(PI * t)),
    fade(ribbon, .91 + .16 * cos(4 * tau * t))])
  if (peak) {
    finish.stud(round(0, .023, 1.09), v(0, 0, 1), 13, gilt)
    for (const k of sides) finish.cord(oldGold, 1.76, u => round(k * (u * .93 + .064), .021 - .014 * sin(u * PI), 1.084), 21)
  } else if (brim) {
    for (const k of sides) for (let j = 0; j < 4; j++) {
      wool.patch(14, 6, (u, t) => {
        const a = -1.31 + k * (.42 + j * .03) * sin(u * PI)
        const h = .022 + .0034 * j + .028 * (2 * t - 1) * sin(.3 + u * 2.54)
        return [round(a, h, 1.08 + .28 * u), fade(ribbon, .78 + .21 * sin(t * 7 + j))]
      })
    }
    finish.stud(round(-1.32, .027, 1.257), v(-1, .2, .3), 14, gilt, 11)
  }
  f.stitch(`Millinery · ${id}`, wool, { normalMap: f.fabric.material.normalMap, roughness: .8, sheen: .21 })
  if (finish.count) f.stitch('Hat pin', finish, { metalness: .72, roughness: .31 })
}

function circlet(f: PortraitFit) {
  const { at } = profile(f, true)
  const wire = new Piece(), petals = new Piece()
  for (const k of sides) {
    wire.cord(gilt, 1.9, t => pin(at(direction(k * 77 * t, 32 + 49 * t), 2)), 42, 7)
  }
  const bud = at(direction(-62, 72), 6)
  const normal = direction(-62, 90)
  const across = v(normal.z, 0, -normal.x)
  for (let j = 0; j < 6; j++) petals.patch(8, 9, (u, t) => {
    const a = j * tau / 6 + (2 * u - 1) * (.083 + .59 * sin(PI * t))
    const r = .003 + .027 * t
    const p = bud.clone().addScaledVector(across, sin(a) * r)
    p.y += cos(a) * r
    p.addScaledVector(normal, .006 * sin(PI * u) + .008 * t * t)
    return [pin(p), fade(0xfff9e7, .81 + .19 * t)]
  })
  wire.stud(pin(bud), normal, 7, gilt, 7)
  wire.stud(pin(at(direction(0, 32), 3)), direction(0, 32), 9, milk, 7)
  f.stitch('Weena · wire and pearl', wire, { metalness: .57, roughness: .34 })
  f.stitch('Weena · flower at the temple', petals, { sheen: .49, roughness: .46 })
}

// Keep the fine scuffs on the moving joints. No printed pictures or
// theatrical blood; the little dry marks recur under the lamp in 16:8.
function scuffs(f: PortraitFit) {
  const { centre, at } = profile(f)
  for (const cheek of [false, true]) {
    const scar = new Piece()
    scar.patch(14, 4, (u, t) => {
      const w = 2 * t - 1
      const d = f.p.lips.clone().sub(centre).add(cheek
        ? v(-.041 + .017 * u, .046 - .022 * u + mm * w, -.024)
        : v(.004 + .021 * u, -.024 - .006 * u + .0014 * w + .0007 * sin(13 * u), -.008))
      return [pin(at(d.normalize(), .16 + .93 * sin(PI * u) * (1 - w * w))), blend(0x895541, 0xc69577, abs(w))]
    })
    f.stitch(cheek ? 'Mark on the cheek' : 'Half-healed cut', scar, { roughness: .78 })
  }
  const scratches = new Piece()
  for (const side of ['L', 'R']) {
    const axis = f.p['f31' + side].clone().sub(f.p['hand' + side]).normalize()
    const across = f.p['f21' + side].clone().sub(f.p['f51' + side]).normalize()
    const dorsal = axis.clone().cross(across).normalize().multiplyScalar(side === 'R' ? 1 : -1)
    for (const digit of [2, 3, 4]) {
      const joint = `f${digit}1${side}`
      scratches.cord(0x935e49, .97, t => ({
        p: f.p[joint].clone().addScaledVector(axis, -.007 + t * .012)
          .addScaledVector(across, .003 * sin(t * 4 + digit)).addScaledVector(dorsal, .011),
        bind: ['hand' + side, joint, t],
      }), 8)
    }
  }
  f.stitch('Scars on the knuckles', scratches)
}

export function features(f: PortraitFit, id: Sitter, hat: boolean) {
  if (id === 'weena') circlet(f)
  if (isEloi(id) || isMorlock(id)) return
  if (id === 'traveller') scuffs(f)
  if (id in barbers) whiskers(f, id)
  if (id === 'doctor' || id === 'psychologist' || id === 'journalist' || id === 'scholar') spectacles(f, id)
  if (hat || id === 'watchett') millinery(f, id)
}
