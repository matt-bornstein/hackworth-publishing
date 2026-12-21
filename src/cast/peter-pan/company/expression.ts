import type { Vector3 } from 'three'
import { seed } from '../../amontillado/dermis/plate'
import { form } from '../../amontillado/forms'
import { stitch } from '../../amontillado/loom'
import { removeAtlasHair } from '../../amontillado/whiskers'
import { blend, disk, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { mark, type Finish } from './atelier'
import type { Fitting } from './studies'

const { PI, abs, cos, floor, max, min, sin } = Math
type Triangle = {
  a: number; b: number; c: number; x: number; y: number
  u: number; v: number; w: number; h: number; area: number
}
type Bearing = { face: Triangle; u: number; v: number; p: Vector3 }

// Orthographic projection onto the neutral face. The mesh is fixed in this
// chart, but the triangle and barycentrics identify all six moving surfaces.
// Index 4 mm cells so we can locate the actual edge of a lid per follicle.
function projection(mesh: PortraitFit['face'], f: PortraitFit) {
  const { index, attributes: { position: p, color } } = mesh.geometry
  const cells = new Map<number, Triangle[]>()
  const bin = (q: number) => floor(250 * q)
  const ids = index!.array
  for (let i = 0; i < ids.length; i += 3) {
    const a = ids[i], b = ids[i + 1], c = ids[i + 2]
    if (mesh === f.face && (color.getW(a) > .95 || p.getZ(a) < f.p.head.z - .009 ||
      p.getY(a) < f.p.lips.y - .067 || p.getY(a) > f.p.eyeL.y + .054)) continue
    const x = p.getX(a), y = p.getY(a)
    const u = p.getX(b) - x, v = p.getY(b) - y, w = p.getX(c) - x, h = p.getY(c) - y
    const area = u * h - v * w
    if (abs(area) < 1e-13) continue
    const tri = { a, b, c, x, y, u, v, w, h, area }
    for (let row = bin(y + min(0, v, h)); row <= bin(y + max(0, v, h)); row++) {
      for (let col = bin(x + min(0, u, w)); col <= bin(x + max(0, u, w)); col++) {
        const key = row * 256 + col
        if (!cells.has(key)) cells.set(key, [])
        cells.get(key)!.push(tri)
      }
    }
  }
  return (x: number, y: number): Bearing | undefined => {
    let nearest: Triangle | undefined, depth = -Infinity, u = 0, v = 0
    for (const tri of cells.get(bin(x) + bin(y) * 256) ?? []) {
      const q = ((x - tri.x) * tri.h - (y - tri.y) * tri.w) / tri.area
      const r = ((y - tri.y) * tri.u - (x - tri.x) * tri.v) / tri.area
      if (q < 0 || r < 0 || q + r > 1) continue
      const z = p.getZ(tri.a) * (1 - q - r) + p.getZ(tri.b) * q + p.getZ(tri.c) * r
      if (z > depth) { depth = z; u = q; v = r; nearest = tri }
    }
    return nearest && { face: nearest, u, v, p: v3(x, y, depth) }
  }
}
const v3 = v

function chart(f: PortraitFit) {
  const find = projection(f.face, f), globe = projection(f.eyes, f)
  const bearings: Bearing[] = [], pitch: number[] = []
  const locate = (x: number, y: number) => {
    const base = find(x, y)
    if (!base) throw new Error(`${f.role}: no skin at ${x}, ${y}`)
    return base
  }
  const at = (base: Bearing, p: Vector3, rollY = 0, rollZ = 0): Pin => {
    bearings.push(base)
    pitch.push(rollY, rollZ)
    return { p, bind: 'head' }
  }
  function finish(name: string, cut: Piece, options: Finish) {
    const part = stitch(f, name, cut, options)
    const rest = part.geometry.attributes.position
    if (bearings.length !== rest.count) throw new Error(`Unregistered surface in ${name}`)
    const morphs = f.face.geometry.morphAttributes.position!
    for (const [shape, index] of Object.entries(f.face.morphTargetDictionary!).sort((a, b) => a[1] - b[1])) {
      const delta = morphs[index], points = new Float32Array(rest.array)
      for (let i = 0; i < bearings.length; i++) {
        const { face: { a, b, c }, u, v } = bearings[i]
        for (let j = 0; j < 3; j++) {
          points[3 * i + j] += delta.getComponent(a, j) * (1 - u - v) +
            delta.getComponent(b, j) * u + delta.getComponent(c, j) * v
        }
        if (shape === 'blink') {
          points[3 * i + 1] += pitch[2 * i]
          points[3 * i + 2] += pitch[2 * i + 1]
        }
      }
      form(part, shape, points)
    }
    part.userData.followsFace = true
    bearings.length = pitch.length = 0
    return part
  }
  return { find, globe, locate, at, finish }
}
type Chart = ReturnType<typeof chart>

// Intersect the real fitted globe and lid. At each x, find a point of
// visible sclera then bisect both margins; do not use the brow card or a
// fixed height in a particular donor. A child's socket has a larger span.
function aperture(c: Chart, eye: Vector3, side: number, k: number) {
  const span = (t: number) => eye.x + side * k * mix(-.0084, .0119, t)
  function station(t: number) {
    const x = span(t)
    const open = (y: number) => {
      const lens = c.globe(x, eye.y + y * mm)
      if (!lens) return false
      const lid = c.find(x, lens.p.y)
      return !lid || lid.p.z < lens.p.z
    }
    let centre = -1.8
    if (!open(centre)) {
      centre = -8
      while (centre < 6 && !open(centre)) centre += .25
      if (centre >= 6) return undefined
    }
    const edge = (dir: number) => {
      let inside = centre, outside = dir * 12
      for (let i = 0; i < 13; i++) {
        const y = .5 * (inside + outside)
        if (open(y)) inside = y
        else outside = y
      }
      return eye.y + outside * mm
    }
    return { x, bottom: edge(-1), top: edge(1) }
  }
  const strip = Array.from({ length: 73 }, (_, i) => station(i / 72)).filter(s => !!s)
  if (strip.length < 43) throw new Error('Too little of the fitted eye is visible')
  return (t: number) => {
    const q = t * (strip.length - 1), i = min(strip.length - 2, floor(q)), a = strip[i], b = strip[i + 1]
    return { x: mix(a.x, b.x, q - i), bottom: mix(a.bottom, b.bottom, q - i), top: mix(a.top, b.top, q - i) }
  }
}

function lids(c: Chart, f: PortraitFit, fitting: Fitting, fibre: Finish) {
  const { sitter } = fitting, random = seed(mark(fitting))
  const scale = sitter.frame[8] * (1 + .01 * sitter.study.orbit[3] + (sitter.young ? .08 : 0))
  const margins = sides.map(side => aperture(c, side > 0 ? f.p.eyeL : f.p.eyeR, side, scale))
  const hairs = new Piece()
  for (const [i, edge] of margins.entries()) for (const upper of [true, false]) {
    const n = upper ? 84 : 39
    for (let j = 0; j < n; j++) {
      const s = (j + .13 + .74 * random()) / n
      const { x, top, bottom } = edge(s)
      const y = (upper ? top : bottom) + (upper ? 1 : -1) * mm * (.43 + .39 * random())
      const root = c.locate(x, y)
      const len = (.66 + .34 * sin(PI * s)) * ((upper ? 5.3 : 2.14) + 1.84 * random())
      const fan = (.57 * s - .17 + .16 * (random() - .5)) * sides[i]
      const tilt = upper ? -.04 + .18 * random() : -.26 - .19 * random()
      const curl = upper ? .35 + .26 * random() : -.16 - .2 * random()
      const width = (upper ? .031 : .024) * (.76 + .58 * random())
      const angle = upper ? .74 + .2 * random() : 0
      const ink = blend(sitter.comb[1], sitter.comb[2], .16 + .52 * random() ** 2)
      hairs.patch(7, 4, (t, u) => {
        const r = width * (1 - .926 * t ** 1.35)
        const dy = len * t * (tilt + curl * t) + r * sin(tau * u)
        const dz = len * t * (1 - .23 * t * t)
        const p = root.p.clone().addScaledVector(v(len * t * fan + r * cos(tau * u), dy, dz - .125), mm)
        return [c.at(root, p, mm * (dy * (cos(angle) - 1) - dz * sin(angle)),
          mm * (dz * (cos(angle) - 1) + dy * sin(angle))), fade(ink, .71 + .41 * t)]
      })
    }
  }
  c.finish('Lash fibres', hairs, fibre)

  const water = new Piece()
  for (const margin of margins) {
    const bed = Array.from({ length: 65 }, (_, i) => {
      const t = i / 64, { x, bottom } = margin(t)
      const rise = mm * (.27 + .23 * (1 - t) ** 3) * (.48 + .52 * sin(PI * t))
      const root = c.locate(x, bottom - .00012), eye = c.globe(x, bottom - .00012 + rise)!
      return { root, rise, depth: max(.00008, root.p.z - eye.p.z + .00003) }
    })
    water.patch(64, 7, (u, t) => {
      const { root, rise, depth } = bed[Math.round(u * 64)]
      const p = root.p.clone()
      p.y += rise * (1 - cos(PI * .5 * t))
      p.z -= depth * sin(PI * .5 * t)
      return [c.at(root, p), blend(0xd4aaa1, 0xf6efe5, ease(0, .24, u))]
    })
  }
  const film = c.finish('Lower tear film', water, {
    transparent: true, depthWrite: false, opacity: .16, clearcoat: 1, clearcoatRoughness: .129,
    ior: 1.336, roughness: .16, specularIntensity: .48,
  })
  film.castShadow = false
}

function brows(c: Chart, f: PortraitFit, fitting: Fitting, fibre: Finish) {
  const { sitter } = fitting, { comb, study } = sitter
  const random = seed(mark(fitting) + 214), strands = new Piece()
  const [, , , , inner, arch] = study.orbit
  const grey = comb[0] === 'wig' ? .22 : comb[9]
  const brown = comb[0] === 'wig' ? 0x67402a : comb[1]
  const number = sitter.young ? 244 : 319
  for (const side of sides) {
    const eye = side > 0 ? f.p.eyeL : f.p.eyeR
    const origin = abs(eye.x) * 1000 - 19 + .41 * study.skull[0]
    const run = 41 + .53 * study.planes[0] + (sitter.young ? 0 : 2)
    const arc = (u: number) => 14.3 + inner * (1 - u) + (5.5 + arch) * sin(PI * (u - .05)) -
      2.21 * u ** 3 + .52 * side * cos(3.1 * u - study.mouth[4])
    for (let j = 0; j < number; j++) {
      const r = .946 * ((j + random()) / number) ** 1.126
      const weight = ease(.99, .34, r) * .75 + .25
      const h = (random() - .5) * (sitter.young ? 5.2 : 7.1) * weight
      const color = random() < grey * .6 ? blend(0x807465, 0xd3c7b4, random()) :
        blend(brown, comb[2], .09 + random() ** 2 * .51)
      const flat = ease(0, .28, r), length = (.081 + .127 * random()) * (.23 + .77 * flat)
      const height = (random() - .49) * 3.51 + 2.8 * (1 - flat)
      const width = (.084 + .067 * random()) * (.69 + .31 * weight)
      const rise = .39 + 1.46 * random()
      strands.patch(8, 1, (t, u) => {
        const s = r + min(1.017 - r, length) * t
        const edge = (2 * u - 1) * width * (1 - .91 * t ** 1.61)
        const x = side * mm * (origin + s * run - edge * (1 - flat))
        const y = eye.y + mm * (arc(s) + h * (1 - .76 * t) + height * t + edge + .86 * sin(t * PI))
        const base = c.locate(x, y)
        const p = base.p.clone()
        p.z += mm * mix(-.22, rise * (.61 + .39 * sin(PI * t)), ease(0, .28, t))
        return [c.at(base, p), fade(color, .7 + .33 * t)]
      })
    }
  }
  c.finish('Brow fibres', strands, fibre)
}

// Grow moustaches from the philtrum and the upper edge of the vermilion,
// not a fixed strip over the speaking mouth. The longer hairs turn outwards.
function whiskers(c: Chart, f: PortraitFit, fitting: Fitting, fibre: Finish) {
  const { sitter } = fitting, [reach, up, length, width] = sitter.beard!
  const random = seed(mark(fitting) + 11791), [, root, light] = sitter.comb
  for (const lip of [false, true]) {
    if (lip ? !reach : !length) continue
    const cut = new Piece()
    for (const side of sides) for (let j = 0; j < (lip ? 292 : 399); j++) {
      const t = random(), crest = lip ? 9 + 8.44 * random() : -18 - 11 * random() + 12 * t * t
      const spread = (lip ? 1.2 + 20 * t : width * t)
      const x = spread * side * mm, y = f.p.lips.y + crest * mm
      const foot = c.find(x, y)
      if (!foot) continue // sparse edges under the mandibular angle
      const phase = random() * tau, lengthwise = .72 + .37 * random()
      const edge = j % 9 ? .073 + .119 * random() : 1.1 + .81 * random()
      const ink = random() < sitter.comb[9] ? 0xb3a799 : blend(root, light, .08 + .51 * random() ** 1.6)
      const dx = lip ? reach * lengthwise - .68 * spread : -spread * .57
      const dy = lip ? up - 3.14 - 4 * sin(PI * t) : -length * lengthwise * (1 - .51 * t ** 2)
      const loft = (lip ? 3.57 : 5.26) + random() * 4
      cut.patch(12, j % 9 ? 1 : 3, (s, u) => {
        const rim = 2 * u - 1, arc = sin(PI * s)
        const wave = (.51 * sin(13 * s + phase) + .33 * cos(17 * s + phase)) * s
        const w = edge * rim * (1 - .94 * s ** 2.3)
        const p = foot.p.clone()
        p.x += side * mm * (dx * s + (lip ? .41 * wave : w + wave))
        p.y += mm * (dy * s + (lip ? w + wave + 1.74 * arc : -.083 * wave))
        p.z += mm * (-.23 + loft * arc + 1.46 * wave + (lip ? -5.9 : 9) * s - w * rim * arc)
        return [c.at(foot, p), fade(ink, .63 + .41 * s + .12 * arc)]
      })
    }
    c.finish(lip ? 'Upper lip whiskers' : 'Chin whiskers', cut, fibre)
  }
}

function pudding(c: Chart, f: PortraitFit) {
  const fruit = new Piece(), anchor = c.locate(-.046, f.p.eyeR.y - .03)
  for (const k of sides) fruit.patch(24, 24, (u, t) => {
    const { r, a } = disk(u, t)
    const crease = .61 * sin(a * 9 + 2 * r) + .22 * cos(a * 17 - 3 * r) + .17 * sin(31 * r)
    const x = r * sin(a) * (5.47 + crease)
    const y = r * cos(a) * k * (6.37 + .43 * crease)
    const z = 2.11 + k * (3.92 + r * crease) * Math.sqrt(max(0, 1 - r * r)) + .31 * x
    return [c.at(anchor, anchor.p.clone().addScaledVector(v(x, y, z), mm)), fade(0x5a2d1d, .96 + crease * .47)]
  })
  c.finish('Christmas pudding · raisin', fruit, { roughness: .62, clearcoat: .41, clearcoatRoughness: .31 })
}

export function expression(f: PortraitFit, fitting: Fitting, fibre: Finish) {
  removeAtlasHair(f)
  const surface = chart(f)
  lids(surface, f, fitting, fibre)
  brows(surface, f, fitting, fibre)
  if (fitting.sitter.beard) whiskers(surface, f, fitting, fibre)
  if (fitting.look === 'pudding') pudding(surface, f)
}
