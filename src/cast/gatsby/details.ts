import { Color, DoubleSide, Group, Mesh, MeshPhysicalMaterial, type Vector3 } from 'three'
import { measure } from '../fitting/scalp'
import { bell, disk, ease, fade, mix, mm, sides, tau, v, type Dye } from '../fitting/pattern'
import { Cut, type Bind } from '../fitting/cut'
import type { PortraitFit } from '../portrait'

const { sin, cos, PI, abs, max } = Math
export const pearl = 0xffedcb, brass = 0xd9ab54, jet = 0x201c25, silver = 0xc1c8cd

// Two disk charts, rather than a collapsed row of vertices at each pole.
export function bead(c: Cut, dye: Dye, joint: Bind, point: Vector3, x: number,
  y = x, z = x, cuts = 4) {
  for (const k of sides) c.grid(cuts, cuts, (u, t) => {
    const { a, r } = disk(u, t)
    const ring = sin(r * PI / 2)
    return [v(x * cos(a) * ring, k * y * sin(a) * ring, k * z * cos(r * PI / 2)).add(point), dye, joint]
  })
}

// Fit small details to the sculpt itself. For each frontal point converge
// on the ray whose *outer hit* has the requested screen coordinates.
export function skin(f: PortraitFit) {
  const center = f.p.eyeL.clone().lerp(f.p.eyeR, .5)
  center.z = f.p.head.z
  const radius = measure(f.face.geometry, center)
  return (x: number, y: number, lift = 0) => {
    const d = v(x, y, 122), r = (x * x + y * y) * mm ** 2
    for (let i = 0; i < 9; i++) {
      const len = radius(d.normalize())
      d.set(mm * x, mm * y, Math.sqrt(max(.0003, len * len - r)))
    }
    return center.clone().addScaledVector(d.normalize(), radius(d) + mm * lift)
  }
}

export function finishFace(f: PortraitFit, tint: {
  eyes?: number; rouge?: number; lipstick?: number; nose?: number
  hand?: 'powder' | 'bruise' | 'broad' | 'round' | 'gloves'
}) {
  const { position, color, normal, skinIndex } = f.face.geometry.attributes
  const { eyeL, lips } = f.p
  const shade = new Color()
  for (let i = 0; i < color.count; i++) {
    const x = abs(position.getX(i)), y = position.getY(i), z = position.getZ(i)
    const h = 1000 * (y - eyeL.y), w = 1000 * x
    const joint = f.face.skeleton.bones[skinIndex.getX(i)].name
    if (tint.hand && /^(hand|f\d|thumb)/.test(joint)) {
      shade.fromBufferAttribute(color, i)
      switch (tint.hand) {
        case 'gloves':
          color.setW(i, .5)
          shade.setHex(0x302326)
          break
        case 'powder':
          shade.lerp(new Color(0xfff8eb), .51)
          color.setW(i, .575)
          break
        case 'bruise':
          if (joint === 'f51L' || joint === 'f52L') shade.multiply(new Color(0xa07ab8))
          break
        case 'round': case 'broad': {
          const thick = tint.hand === 'round' ? .0029 : .00184
          position.setXYZ(i, position.getX(i) + thick * normal.getX(i),
            y + thick * normal.getY(i), z + thick * normal.getZ(i))
        }
      }
      color.setXYZ(i, shade.r, shade.g, shade.b)
    }
    if (color.getW(i) > .95 || w > 80 || h < -104 || h > 27 || z < eyeL.z - .02) continue
    shade.fromBufferAttribute(color, i)
    const tired = bell(h, -14, 8) * bell(w, 32, 19)
    if (tint.eyes) shade.multiplyScalar(1 - tint.eyes * tired)
    if (tint.rouge) {
      const flush = tint.rouge * bell(h, -34, 17) * bell(w, 44, 21)
      shade.g *= 1 - .59 * flush
      shade.b *= 1 - .48 * flush
    }
    if (tint.lipstick && z > lips.z - .014) {
      const stain = tint.lipstick * bell(y, lips.y + .001, .009) * bell(w, 0, 25)
      shade.g *= 1 - .81 * stain
      shade.b *= 1 - .47 * stain
    }
    if (tint.nose) {
      const flush = bell(h, -38, 17) * bell(w, 0, 18)
      shade.lerp(new Color(tint.nose), .65 * flush)
    }
    color.setXYZ(i, shade.r, shade.g, shade.b)
  }
}

/** Distinct appliances fitted about the finished eye pivots. Keep both
 * lenses, bridge, hinges and temple hooks together on a removable frame. */
export function spectacles(f: PortraitFit, owl: boolean) {
  const glasses = new Group(), rims = new Cut(), glass = new Cut()
  const { p } = f
  const reach = owl ? .036 : .0255, h = owl ? .034 : .021, w = reach + .0045
  const front = p.eyeL.z + (owl ? .033 : .03)
  const horn = owl ? 0x392018 : 0x7f4525
  glasses.name = owl ? 'Owl spectacles' : 'Klipspringer’s tortoiseshells'
  glasses.position.set(0, p.eyeL.y, front).sub(p.head)
  for (const k of sides) {
    const center = k * w
    const radius = owl ? .0038 : .00216
    rims.grid(8, 52, (u, t) => {
      const a = u * tau, b = t * tau, pad = radius * (1 + .33 * cos(b))
      return [v(center + (reach + pad * sin(a)) * sin(b), (h + pad * sin(a)) * cos(b), pad * cos(a)),
        fade(horn, 1 + .45 * sin(87 * t + cos(a))), 'head']
    })
    bead(glass, 0xd0e6e6, 'head', v(center), reach, h, owl ? .0048 : .0032, 12)
    const hinge = k * (w + reach)
    rims.tube(horn, 'head', .00212, [
      v(hinge, .005), v(k * .082, .01, -.042), v(k * .083, .006, -.105),
      v(k * .079, -.003, -.138), v(k * .077, -.023, -.143),
    ], 21, 8)
    bead(rims, brass, 'head', v(hinge, .005, .001), .0042)
    bead(rims, pearl, 'head', v(k * .009, -.006, -.005), .003, .005, .002)
  }
  rims.tube(horn, 'head', owl ? .003 : .0022, [v(-.005, .006), v(0, .009, .004), v(.005, .006)], 12)
  for (const c of [rims, glass]) {
    const lens = c === glass
    const mesh = new Mesh(c.geometry(f.ids), new MeshPhysicalMaterial({
      vertexColors: true, side: DoubleSide, roughness: lens ? .105 : .39, clearcoat: .55,
      transparent: lens, depthWrite: !lens, opacity: lens ? .224 : 1,
    }))
    mesh.name = lens ? 'Ground lenses' : 'Hinged rims'
    mesh.receiveShadow = mesh.castShadow = true
    glasses.add(mesh)
  }
  f.face.skeleton.bones[f.ids.head].add(glasses)
}

// An isolated, removable dab on the cheekbone. It is gone in the lift.
export function lather(f: PortraitFit) {
  const patch = new Cut(), at = skin(f)
  for (let j = 0; j < 14; j++) {
    const x = 45 + 5 * cos(8.1 * j), y = -31 - 7 * sin(3.71 * j)
    bead(patch, j % 3 ? 0xfffefa : 0xdde4eb, 'head', at(x, y, .9), .0033, .0036, .0021)
  }
  f.stitch('McKee’s lather', patch, { roughness: .18, clearcoat: .36 })
}

// The singer's tear tracks are a separate moving effect in the score.
export function mascara(f: PortraitFit) {
  const trail = new Cut(), at = skin(f)
  for (const k of sides) {
    // Leave the lid aperture open. The beads are at the outer ends only.
    for (let i = 0; i < 5; i++) {
      bead(trail, jet, 'head', at(k * (40 + 2 * i), 4 + i * .4, 1.3), .00127)
    }
  }
  f.stitch('Beaded lashes', trail, { roughness: .16, clearcoat: .46 })
}

export function pencilBrows(f: PortraitFit) {
  const ink = new Cut(), at = skin(f)
  for (const k of sides) for (let j = 0; j < 3; j++) {
    ink.grid(2, 13, (u, t) => {
      const arch = 14 + 5 * t + (j ? 9 : 4) * sin(PI * (t - .14))
      return [at(k * (14 + 38 * t), arch + j * .88 + (1.33 - t) * (u - .5), 1.36),
        j ? 0x452720 : 0xa17459, 'head']
    })
  }
  f.stitch('Second line of brow pencil', ink)
}

export function beard(f: PortraitFit, dark: number, light: number, length: number) {
  const whiskers = new Cut(), at = skin(f), lip = (f.p.lips.y - f.p.eyeL.y) * 1000
  // The elder Gatz's beard is long enough to pull but very sparse.
  for (let i = -19; i <= 19; i++) {
    const s = i / 19, h = lip - 22 + 35 * s ** 2
    const root = at(48 * s, h, -.4), jaw = at(45 * s, h - 8, 1.8)
    const wind = length * (1 - .73 * s ** 2 + .15 * sin(i * 7.4))
    const end = jaw.clone().add(v(-.012 * s, -mm * wind, .002 + .006 * cos(i)))
    const mid = jaw.clone().lerp(end, .52).add(v(.0017 * cos(i), 0, .005 + .003 * sin(2.7 * i)))
    whiskers.tube(i % 3 ? light : dark, 'head', t => .00181 - .00162 * t ** 1.37,
      [root, jaw, mid, end], 12, 5)
  }
  f.stitch('Sparse grey chin whiskers', whiskers, { roughness: .82 })
}

export function moustache(f: PortraitFit, dark: number, light: number, slope: number) {
  const brush = new Cut(), at = skin(f)
  const lip = (f.p.lips.y - f.p.eyeL.y) * 1000
  for (const k of sides) for (let j = 0; j < 16; j++) {
    const d = j / 15, h = lip + 16 - 5 * d, w = 2 + 18 * d
    brush.tube(j % 4 ? dark : light, 'head', u => .00171 - .00157 * u ** 2, [
      at(k * w, h, -.8), at(k * (w + 4), h - 4, 1.64),
      at(k * (w + 10), h - 5 + slope * d, 2.4), at(k * (w + 13), h - 7 + slope * d, 2.55),
    ], 9, 5)
  }
  f.stitch('Combed moustache', brush, { roughness: .71 })
}

export function whiskers(f: PortraitFit) {
  const w = new Cut(), at = skin(f)
  for (const k of sides) for (let i = 0; i < 8; i++) {
    const u = i / 7, x = 6 + 7 * u
    w.tube(0x443531, 'head', t => .00065 - .00046 * t,
      [at(k * x, -42, -.8), at(k * x, -45, 1.4), at(k * (x + 3), -48 + 3 * cos(i), 2)], 6, 4)
  }
  f.stitch('Fine nostril whiskers', w, { roughness: .73 })
}

type Hat = 'lavender' | 'gold' | 'silver' | 'peaked' | 'yacht' | 'felt' | 'straw'

/** Take a hat block off the finished hair, not off a nominal head. The
 * rippled-brim tricorn and metal-thread travelling caps fit quite differently. */
export function millinery(f: PortraitFit, style: Hat, tint: number, ribbon: number) {
  const { p } = f, caps = new Cut(), trim = new Cut()
  const o = p.eyeL.clone().lerp(p.eyeR, .5)
  o.z = p.head.z - .008
  const peaked = style === 'peaked' || style === 'yacht'
  const lavender = style === 'lavender', metallic = style === 'gold' || style === 'silver'
  const straw = style === 'straw'
  const base = metallic ? .039 : peaked ? .049 : .051
  let w = .081, front = .094, top = .106
  const a = f.hair.geometry.attributes.position
  for (let i = 0; i < a.count; i++) {
    const y = a.getY(i) - o.y
    if (y < base - .008) continue
    w = max(w, abs(a.getX(i)) + .004)
    front = max(front, abs(a.getZ(i) - o.z) + .005)
    top = max(top, y + .007)
  }
  const relief = (t: number, b: number, out = 0) => {
    const height = (straw || peaked ? .103 : top - base + .023)
    const tip = t < .35 ? 1 : cos((t - .35) * PI / 1.3)
    const width = peaked ? 1 + .14 * sin(PI * t) : (metallic ? 1 : 1.04) + .017 * sin(tau * t)
    const r = tip * width + out
    const rise = t < .35 ? .35 * t : .1225 + .8775 * sin((t - .35) * PI / 1.3)
    const curl = lavender ? .013 * sin(b) : metallic ? .006 * cos(3 * b) : 0
    return v(r * w * sin(b), base + height * rise + curl * (1 - t), r * front * cos(b)).add(o)
  }
  caps.grid(64, 17, (u, t) => {
    const fold = sin(20 * tau * u + .87 * cos(7 * t))
    return [relief(t * .989, tau * u, .009 * fold * sin(PI * t)), fade(tint, .946 + .08 * fold), 'head']
  })
  bead(caps, tint, 'head', relief(1, 0), .006, .002, .006)
  trim.grid(64, 4, (u, t) => [relief(.04 + .28 * t, u * tau, .028 + .017 * sin(t * PI)), ribbon, 'head'])
  for (const t of [.04, .32]) trim.tube(fade(ribbon, 1.56), 'head', .0016,
    Array.from({ length: 49 }, (_, i) => relief(t, i * tau / 48, .029)), 48, 5)
  if (metallic) {
    for (let j = 0; j < 18; j++) trim.tube(j % 3 ? ribbon : pearl, 'head', .00094,
      Array.from({ length: 13 }, (_, i) => relief(.32 + .53 * i / 12, j * tau / 18 + .23 * sin(i * .37), .014)), 13, 4)
    for (let i = 0; i < 7; i++) bead(trim, i % 2 ? pearl : tint, 'head',
      relief(.19 + .105 * sin(i * tau / 7), .94 + .14 * cos(i * tau / 7), .07), .005)
  } else {
    const brim = (u: number, t: number) => {
      const b = peaked ? (u - .5) * 2.99 : u * tau
      const fold = lavender ? .5 + .5 * cos(3 * b + .48) : 0
      const reach = peaked ? .063 * cos(b) : lavender ? .066 + .029 * fold : straw ? .069 : .05
      const lip = lavender ? .078 * (1 - fold) ** 2 * t ** 2 - .024 * t : peaked ? -.025 * t :
        straw ? -.006 * t : .023 * sin(b) ** 2 * t - .021 * t
      return relief(0, b, -.017).add(v(sin(b) * t * reach, lip, cos(b) * t * reach))
    }
    const edge = peaked ? jet : ribbon
    caps.grid(64, 8, (u, t) => [brim(u, t), peaked ? jet : tint, 'head'])
    caps.tube(edge, 'head', .00257, Array.from({ length: 65 }, (_, i) => brim(i / 64, 1)), 64)
    if (peaked) {
      bead(trim, brass, 'head', relief(.451, 0, .053), .017, .012, .004)
      for (const k of sides) bead(trim, brass, 'head', relief(.137, k * 1.277, .06), .006)
    }
    if (lavender) for (let j = 0; j < 9; j++) {
      const b = tau * j / 9
      bead(trim, j % 2 ? pearl : ribbon, 'head', relief(.39, 1.23, .087)
        .add(v(.006 * sin(b), .022 * sin(b), .023 * cos(b))), .007, .013, .01)
    }
  }
  const label = lavender ? 'Three-cornered lavender hat' : metallic ? `Metal cloth · ${style}` :
    style === 'yacht' ? 'Yachting cap' : `${style} hat`
  f.stitch(label, caps, { roughness: metallic ? .47 : .74, metalness: metallic ? .38 : 0 })
  f.stitch(label + ' · braid', trim, { roughness: .37, metalness: metallic || peaked ? .68 : .12 })
}

export function dust(f: PortraitFit) {
  const { color, position } = f.hair.geometry.attributes
  const pigment = new Color(), ash = new Color(0xc5c0b7)
  for (let i = 0; i < color.count; i++) {
    const x = position.getX(i), h = position.getY(i) - f.p.eyeL.y
    const deposit = ease(-.06, .117, h) * mix(.15, .55, .5 + .5 * sin(280 * x - 131 * h))
    pigment.fromBufferAttribute(color, i).lerp(ash, deposit)
    color.setXYZ(i, pigment.r, pigment.g, pigment.b)
  }
}
