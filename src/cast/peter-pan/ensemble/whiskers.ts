import type { MeshPhysicalMaterialParameters } from 'three'
import { seed } from '../../amontillado/dermis/plate'
import { form } from '../../amontillado/forms'
import { stitch } from '../../amontillado/loom'
import { blend, ease, fade, mm, Piece, tau, v } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { scale } from '../leads/studies'
import type { Extra, Sitter } from './studies'

// Half-width of the brush; length and kick of the ends; length below
// the chin; fraction silver. No decal and no beard painted on the neck.
type Trim = [width: number, span: number, kick: number, beard: number, grey: number]
const cuts: Partial<Record<Extra, Trim>> = {
  admirer: [24, 14, 8, 0, 0],
  coachman: [31, 23, -12, 0, .49],
  porter: [0, 0, 0, 8, .05],
  man: [20, 13, -4, 26, .83],
  driver: [28, 10, -.8, 0, .13],
  sailor: [23, 16, -2, 38, .09],
  sailor2: [0, 0, 0, 22, .58],
}

const { sin, cos, PI, abs, sqrt, max, min } = Math

export function whiskers(f: PortraitFit, s: Sitter, material: MeshPhysicalMaterialParameters) {
  const cut = cuts[s.person]
  if (!cut) return
  const [width, span, kick, beard, grey] = cut
  const { face, p: { lips } } = f, { attributes, index, morphAttributes } = face.geometry
  const { position, color, normal } = attributes
  const edges = index!.array, random = seed(79 * s.seed)
  const unit = mm * s.head[0] / scale(s)
  const a = v(), b = v(), c = v(), root = v()
  // Scatter by projected area over the actual skin triangles. Keep the
  // triangle and its barycentric weights, not just a nearest bone.
  for (const upper of [true, false]) {
    if (!(upper ? width : beard)) continue
    const piece = new Piece()
    const tufts: { a: number, b: number, c: number, u: number, t: number, end: number }[] = []
    for (let i = 0; i < edges.length; i += 3) {
      const j = edges[i], k = edges[i + 1], l = edges[i + 2]
      if (color.getW(j) > .95 || normal.getZ(j) < .12) continue
      a.fromBufferAttribute(position, j).sub(lips).divideScalar(unit)
      if (abs(a.x) > 65 || a.y > 38 || a.y < -46 || a.z < -55) continue
      b.fromBufferAttribute(position, k).sub(lips).divideScalar(unit).sub(a)
      c.fromBufferAttribute(position, l).sub(lips).divideScalar(unit).sub(a)
      const area = abs(b.x * c.y - c.x * b.y) * .5
      const n = Math.floor(area * (upper ? 1.67 : .59) + random())
      for (let h = 0; h < n; h++) {
        const t = sqrt(random()), u = t * random(), w = t - u
        root.copy(a).addScaledVector(b, u).addScaledVector(c, w)
        const { x, y, z } = root, side = Math.sign(x), distance = abs(x)
        if (upper) {
          const inner = 13.3 - 5.9 * (distance / width) ** 1.4
          if (distance < 1.21 || distance > width || abs(y - inner) > 4.13 || z > 2.9) continue
        } else {
          const jaw = ease(18, 55, distance)
          if (distance > 52 || y > -12.2 + 34.5 * jaw || y < -32.7 + 17.3 * jaw) continue
        }
        const tuft = random() > .81, split = s.person === 'sailor'
        const arc = upper ? ease(4, width, distance) : ease(0, 56, distance)
        const length = (upper ? span : beard) * (.56 + .58 * random()) * (upper ? .79 + .33 * arc : 1 - .46 * arc)
        const dx = side * length * (upper ? .88 : (split ? .23 : .04) - .43 * arc)
        const dy = upper ? -min(y - 5, 3.46) - 4 * arc : -length * (split ? .82 + .18 * sin(.14 * distance) : 1)
        const turn = upper ? kick * arc : 0
        const radius = (tuft ? .88 : .12) * (.63 + .74 * random())
        const curl = random() * tau, flare = 1 + random() * (upper ? 2.3 : 4.68)
        const ink = random() < grey ? blend(0x968276, 0xe6d9c6, random()) : blend(...s.hair, .34 * random())
        piece.patch(11, tuft ? 3 : 1, (r, v0) => {
          const q = 2 * v0 - 1, ridge = 1 - q * q, upright = sin(r * PI)
          const spread = q * radius * (1 - .926 * r ** 1.73)
          const wave = sin(11 * r + curl) * r * (upper ? .48 : 1.17)
          const depth = -.18 + r * flare + upright * (2.72 + ridge) + r * .76 * cos(r * 9 + curl)
          const at = v(x + dx * r + (upper ? side * .29 * spread : wave + spread),
            y + dy * r + turn * r ** 3 + (upper ? wave + spread : .19 * spread * side),
            z + depth)
          return [{ p: at.multiplyScalar(unit).add(lips), bind: 'head' }, fade(ink, .61 + .31 * r + .15 * ridge)]
        })
        tufts.push({ a: j, b: k, c: l, u, t: w, end: piece.count })
      }
    }
    const mesh = stitch(f, upper ? 'Brushed moustache' : 'Clipped jaw and chin', piece, material)
    const names = Object.entries(face.morphTargetDictionary!).sort((a, b) => a[1] - b[1])
    const delta = v()
    for (const [name, i] of names) {
      const shifted = new Float32Array(mesh.geometry.attributes.position.array)
      const d = morphAttributes.position![i]
      let from = 0
      for (const tuft of tufts) {
        const { a: j, b: k, c: l, u, t, end } = tuft
        delta.fromBufferAttribute(d, j).multiplyScalar(max(0, 1 - u - t))
          .addScaledVector(b.fromBufferAttribute(d, k), u).addScaledVector(c.fromBufferAttribute(d, l), t)
        for (; from < end; from++) {
          shifted[3 * from] += delta.x
          shifted[3 * from + 1] += delta.y
          shifted[3 * from + 2] += delta.z
        }
      }
      form(mesh, name, shifted)
    }
    mesh.userData.followsFace = true
  }
}
