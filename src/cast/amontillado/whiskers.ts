import type { MeshPhysicalMaterialParameters } from 'three'
import type { PortraitFit } from '../portrait'
import { blend, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../fitting/pattern'
import { seed } from './fibres'
import { form } from './forms'
import { lashes } from './lashes'
import { stitch } from './loom'
import type { Principal } from './sittings'

const { abs, min, max, sin, cos, PI, floor } = Math

// Discard the brow and lash cards by connectivity. In both heads the
// tips of the two lash islands extend beyond the globe (16.02 mm at
// most); the lids themselves belong to the skin chart. Keep all the
// original vertex indices, expression streams and ocular pivots.
export function removeAtlasHair(f: PortraitFit) {
  const { geometry, morphTargetDictionary } = f.face
  const { position, color } = geometry.attributes
  const lift = geometry.morphAttributes.position![morphTargetDictionary!.brow]
  const cards = new Set<number>(), ids = geometry.index!.array
  for (const i of ids) {
    if (color.getW(i) <= .95) continue
    const eye = position.getX(i) > 0 ? f.p.eyeL : f.p.eyeR
    const h = position.getY(i) - eye.y
    const lash = abs(h) < .012 && position.getZ(i) - eye.z > .0168
    if (lash || h > .008 && lift.getY(i) > .0012) cards.add(i)
  }
  let count
  do {
    count = cards.size
    for (let i = 0; i < ids.length; i += 3) {
      if (cards.has(ids[i]) || cards.has(ids[i + 1]) || cards.has(ids[i + 2])) {
        cards.add(ids[i]).add(ids[i + 1]).add(ids[i + 2])
      }
    }
  } while (cards.size !== count)
  geometry.setIndex(Array.from(ids).filter(i => !cards.has(i)))
}

// A 4 mm spatial index of forward-facing skin. Each hair point inherits
// the six displacements of its own triangle in exact barycentric proportion.
// In particular, use the moving skin, not the original GLB brow card.
type Facet = { a: number, b: number, c: number, x: number, y: number,
  bx: number, by: number, cx: number, cy: number, det: number }
function chart(f: PortraitFit) {
  const { index, attributes: { position: p, color } } = f.face.geometry
  const ids = index!.array, { eyeL, lips } = f.p
  const cells = new Map<number, Facet[]>()
  const bin = (x: number) => floor(x * 250)
  for (let i = 0; i < ids.length; i += 3) {
    const a = ids[i], b = ids[i + 1], c = ids[i + 2]
    if (color.getW(a) > .95 || p.getZ(a) < eyeL.z - .052 ||
      p.getY(a) < lips.y - .055 || p.getY(a) > eyeL.y + .054) continue
    const x = p.getX(a), y = p.getY(a)
    const bx = p.getX(b) - x, by = p.getY(b) - y, cx = p.getX(c) - x, cy = p.getY(c) - y
    const det = bx * cy - by * cx
    if (abs(det) < 1e-12) continue
    const triangle = { a, b, c, x, y, bx, by, cx, cy, det }
    for (let u = bin(x + min(0, bx, cx)); u <= bin(x + max(0, bx, cx)); u++) {
      for (let w = bin(y + min(0, by, cy)); w <= bin(y + max(0, by, cy)); w++) {
        const key = u + w * 256
        if (!cells.has(key)) cells.set(key, [])
        cells.get(key)!.push(triangle)
      }
    }
  }
  const bearings: number[][] = []
  function surface(x: number, y: number, lift: number): Pin {
    let z = 0, tri: number[] = []
    for (const row of cells.get(bin(x) + 256 * bin(y)) ?? []) {
      const dx = x - row.x, dy = y - row.y
      const u = (dx * row.cy - dy * row.cx) / row.det, w = (dy * row.bx - dx * row.by) / row.det
      if (u < 0 || w < 0 || u + w > 1) continue
      const { a, b, c } = row
      const depth = p.getZ(a) * (1 - u - w) + p.getZ(b) * u + p.getZ(c) * w
      if (depth > z) { z = depth; tri = [a, b, c, 1 - u - w, u, w] }
    }
    if (!z) throw new Error(`Off the follicle chart: ${f.role} ${x},${y}`)
    bearings.push(tri)
    return { p: v(x, y, z + lift * mm), bind: 'head' }
  }
  function set(name: string, cut: Piece, material: MeshPhysicalMaterialParameters, lashRoll?: number[]) {
    const m = stitch(f, name, cut, material)
    const rest = m.geometry.attributes.position.array
    const morphs = f.face.geometry.morphAttributes.position!
    const shapes = Object.entries(f.face.morphTargetDictionary!).sort((a, b) => a[1] - b[1])
    for (const [target, index] of shapes) {
      const delta = morphs[index], shaped = new Float32Array(rest)
      bearings.forEach(([a, b, c, wa, wb, wc], i) => {
        for (let j = 0; j < 3; j++) {
          shaped[3 * i + j] += wa * delta.getComponent(a, j) + wb * delta.getComponent(b, j) + wc * delta.getComponent(c, j)
        }
      })
      if (target === 'blink' && lashRoll) {
        for (let i = 0; i < shaped.length; i++) shaped[i] += lashRoll[i]
      }
      form(m, target, shaped)
    }
    m.userData.followsFace = true
    bearings.length = 0
  }
  return { surface, set }
}

export function whiskers(f: PortraitFit, who: Principal, finish: MeshPhysicalMaterialParameters) {
  const full = who === 'Fortunato', random = seed(full ? 6241 : 733)
  const { surface, set } = chart(f)
  const { hairs, roll } = lashes(f, who, surface)
  set('Lash fibres', hairs, finish, roll)
  const pigment = (silver: number) => random() < silver ?
    blend(0x8a7561, 0xb8aca1, random()) : blend(full ? 0x352019 : 0x1e1616, full ? 0x765640 : 0x4b342f, random())
  const brows = new Piece()
  for (const side of sides) {
    const inner = full ? 12.8 : 10.6, span = full ? 48 : 43
    const arch = (r: number) => (full ? 15.2 : 13.8) +
      (full ? 6.3 : 5.4) * sin(PI * (r - .085)) - 2.63 * r ** 3 + .69 * side * cos(3 * r)
    // Short erect hairs at the glabella, splaying into a sweep. A second
    // line grows down from the upper margin to meet it. Break the silhouette
    // with longer, paler hairs and a sparser, descending outer third.
    const count = full ? 378 : 316
    for (let j = 0; j < count; j++) {
      const s = .932 * ((j + random()) / count) ** 1.21
      const thick = (full ? 4.36 : 3.53) * (.56 + .44 * ease(0, .19, s)) * (1 - .77 * s ** 2)
      const root = thick * (2 * random() - 1), wisp = j % 9 === 0
      const width = (wisp ? .059 : .121) * (.6 + .83 * random()) * (1 - .39 * s)
      const tilt = mix(.35, 1, ease(0, .34, s))
      const reach = (.112 + .13 * random()) * tilt * (wisp ? 1.19 : 1)
      const lift = .61 + random() * (wisp ? 1.69 : 1.03)
      const rise = (random() - .47) * (wisp ? 6.73 : 3.38) + 2.1 * (1 - tilt)
      const ink = blend(pigment(full ? .067 : .023), 0x987252, full ? .126 : .194)
      brows.patch(7, 1, (t, u) => {
        // Keep both embedded roots exactly in place, thinning the shaft
        // as it emerges. The dark-haired sitter needs the lighter touch.
        const taper = mix(1, full ? .68 : .54, ease(0, .16, t))
        const w = (u * 2 - 1) * width * (1 - .88 * t ** 1.6) * taper
        const r = s + min(1.058 - s, reach) * t
        const x = inner + span * r - (1 - tilt) * w
        const y = arch(r) + root * (1 - .78 * t) + 1.13 * sin(PI * t) + rise * t + w
        const z = mix(-.24, lift * (.63 + .37 * sin(PI * t)), ease(0, .31, t))
        return [surface(mm * x * side, f.p.eyeL.y + y * mm, z), fade(ink, .67 + .38 * t)]
      })
    }
  }
  set('Brow fibres', brows, finish)

  const beard = new Piece()
  const centre = (s: number) => full ? 13.12 - 4.21 * sin(PI * s * .83) + .81 * s :
    -16.46 - s * 10.3
  const height = (s: number) => full ? 4.81 * (1.07 - .89 * s ** 1.76) : 9.24 * (1 - .94 * s ** 1.7)
  const stroke = (k: number, s: number, offset: number, rise: number) => {
    const x = full ? k * (1.43 + s * 32.7 + .36 * offset) : offset
    const y = centre(s) + (full ? offset + k * 1.02 * s : 0)
    return surface(mm * x, f.p.lips.y + y * mm, rise)
  }
  // A low shadowed brush underneath the loose shafts. Turn the ends of
  // Fortunato's moustache out, keeping both corners clear of the bottle.
  for (const k of full ? sides : [1]) {
    const dark = full ? 0x4b3125 : 0x281b1a
    beard.patch(32, 12, (s, u) => {
      const w = u * 2 - 1
      const body = (1 - w * w) * sin(PI * s) ** .49
      const depth = -.27 + body * (full ? 2.71 : 1.56)
      return [stroke(k, .87 * s, w * height(s) * .883, depth), fade(dark, .76 + .24 * body)]
    })
    const n = full ? 342 : 197
    for (let j = 0; j < n; j++) {
      const root = random() ** 1.4 * .68, reach = mix(root + .18, 1.123, random() ** .82)
      const margin = 2.03 * (random() - .5), curl = random() * tau
      const radius = .065 + .101 * random(), depth = .62 + 1.49 * random()
      const stray = (j % 11 ? 1.14 : 2.77) * (2 * random() - 1)
      const ink = pigment(full ? .091 : .031)
      beard.patch(full ? 12 : 8, 1, (t, u) => {
        const s = mix(root, reach, t), rim = height(min(1, s)), roll = sin(PI * t)
        const w = margin * rim + .77 * sin(t * 6.3 + curl) + stray * t - .61 * roll + .83 * cos(curl)
        const fuzz = (2 * u - 1) * radius * (1 - .895 * t ** 1.7)
        const growth = (full ? 3.1 : 1.74) * (1 - margin * margin) * sin(PI * min(1, s)) ** .49
        const z = mix(-.27, growth + depth + .5 * roll + (full ? 3.32 : 0) * t ** 4, ease(0, .29, t))
        return [stroke(k, s, w + fuzz, z), fade(ink, .67 + .22 * t + .22 * roll)]
      })
    }
  }
  set(full ? 'Parted moustache' : 'Clipped beard', beard, finish)
}
