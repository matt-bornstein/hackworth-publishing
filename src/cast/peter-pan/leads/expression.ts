import { FrontSide, type BufferGeometry, type MeshPhysicalMaterialParameters } from 'three'
import { seed } from '../../amontillado/dermis/plate'
import { form } from '../../amontillado/forms'
import { stitch } from '../../amontillado/loom'
import { blend, ease, fade, mix, mm, Piece, sides, tau, v, type Pin } from '../../fitting/pattern'
import type { PortraitFit } from '../../portrait'
import { scale, type Sitting } from './studies'

const { abs, cos, floor, max, min, PI, sin } = Math
type Bearing = { z: number; a: number; b: number; c: number; u: number; w: number }

// Index the anterior triangles in 4 mm bins. We need the exposed triangle,
// not just the nearest vertex: the outside of a cheek has a different
// slope from a closed eyelid or the shelf carrying the tear meniscus.
function projection(g: BufferGeometry, f: PortraitFit) {
  const { position: p, color } = g.attributes, ids = g.index!.array
  const bins = new Map<number, number[]>()
  const bin = (x: number) => floor(250 * x)
  for (let i = 0; i < ids.length; i += 3) {
    const a = ids[i], b = ids[i + 1], c = ids[i + 2]
    if (g === f.face.geometry && color.getW(a) > .95) continue
    if (p.getZ(a) < f.p.eyeL.z - .079 || abs(p.getX(a)) > .14) continue
    const x = p.getX(a), y = p.getY(a)
    const x0 = bin(min(x, p.getX(b), p.getX(c))), x1 = bin(max(x, p.getX(b), p.getX(c)))
    const y0 = bin(min(y, p.getY(b), p.getY(c))), y1 = bin(max(y, p.getY(b), p.getY(c)))
    for (let k = y0; k <= y1; k++) for (let j = x0; j <= x1; j++) {
      const key = k * 128 + j
      if (!bins.has(key)) bins.set(key, [])
      bins.get(key)!.push(i)
    }
  }
  return (x: number, y: number) => {
    let hit: Bearing | undefined
    for (const i of bins.get(bin(y) * 128 + bin(x)) ?? []) {
      const a = ids[i], b = ids[i + 1], c = ids[i + 2]
      const dx = x - p.getX(a), dy = y - p.getY(a)
      const bx = p.getX(b) - p.getX(a), by = p.getY(b) - p.getY(a)
      const cx = p.getX(c) - p.getX(a), cy = p.getY(c) - p.getY(a)
      const det = bx * cy - by * cx
      if (abs(det) < 1e-13) continue
      const u = (dx * cy - dy * cx) / det, w = (bx * dy - by * dx) / det
      if (u < 0 || w < 0 || u + w > 1) continue
      const z = p.getZ(a) * (1 - u - w) + p.getZ(b) * u + p.getZ(c) * w
      if (!hit || z > hit.z) hit = { z, a, b, c, u, w }
    }
    return hit
  }
}

// All six targets use the same barycentric roots. Eyelashes additionally
// roll with the tarsal plate; glints, whiskers and brows don't skate across
// the cheek when changing expression or receiving the close-up buffers.
class Layer extends Piece {
  private base: Bearing[] = []
  private rolls: number[] = []

  pin(hit: Bearing, x: number, y: number, z: number, dy = 0, dz = 0): Pin {
    this.base.push(hit)
    this.rolls.push(dy, dz)
    return { p: v(x, y, z), bind: 'head' }
  }

  lay(f: PortraitFit, name: string, stock: MeshPhysicalMaterialParameters) {
    const mesh = stitch(f, name, this, stock), g = mesh.geometry
    const keys = Object.entries(f.face.morphTargetDictionary!).sort((a, b) => a[1] - b[1])
    for (const [target, key] of keys) {
      const change = f.face.geometry.morphAttributes.position![key]
      const points = new Float32Array(g.attributes.position.array)
      for (let i = 0; i < this.count; i++) {
        const { a, b, c, u, w } = this.base[i]
        for (let j = 0; j < 3; j++) {
          points[3 * i + j] += change.getComponent(a, j) * (1 - u - w) +
            change.getComponent(b, j) * u + change.getComponent(c, j) * w
        }
        if (target === 'blink') {
          points[3 * i + 1] += this.rolls[2 * i]
          points[3 * i + 2] += this.rolls[2 * i + 1]
        }
      }
      form(mesh, target, points)
    }
    mesh.userData.followsFace = true
    return mesh
  }
}

type Chart = ReturnType<typeof projection>

export const waterline = 'Lower tear menisci'

function lids(f: PortraitFit, s: Sitting, skin: Chart, hair: MeshPhysicalMaterialParameters) {
  const globe = projection(f.eyes.geometry, f), lashes = new Layer(), film = new Layer()
  const random = seed(s.seed * 563), unit = mm * s.head[0] / scale(s)
  const n = 72, arcs = 9
  for (const side of sides) {
    const eye = side > 0 ? f.p.eyeL : f.p.eyeR
    // Scan a section vertically. This finds the turned margin even when
    // the rim of the globe is proud of the skin, or one eye is on a bias.
    const edge = (t: number, up: number) => {
      const x = eye.x + side * unit * mix(-8.24, 10.63, t)
      let lo = -1, hi = 10.2
      for (let j = 0; j < 13; j++) {
        const offset = (lo + hi) * .5, y = eye.y + offset * up * unit
        const z = globe(x, y)?.z ?? eye.z
        if ((skin(x, y)?.z ?? 0) - z > .34 * unit) hi = offset
        else lo = offset
      }
      const y = eye.y + up * hi * unit
      return { x, y }
    }
    const rows = Array.from({ length: n + 1 }, (_, i) => {
      const t = side > 0 ? i / n : 1 - i / n
      const { x, y } = edge(.05 + .85 * t, -1)
      const pool = ease(.42, 0, t)
      const height = (.36 + .23 * pool) * (.34 + .66 * sin(PI * (.05 + .93 * t))) * unit
      const at = skin(x, y)!, tip = globe(x, y + height)!
      return { x, y, height, at, span: max(.19 * unit, at.z - tip.z + .04 * unit), pool }
    })
    film.patch(n, arcs, (u, t) => {
      const { x, y, height, at, span, pool } = rows[Math.round(u * n)]
      const a = t * PI / 2
      return [film.pin(at, x, y + height * (1 - cos(a)), at.z - span * sin(a)),
        blend(0xcbb8b1, 0xb76e63, pool)]
    })
    for (const up of [1, -1]) {
      const upper = up > 0, count = upper ? 93 : 43
      for (let j = 0; j < count; j++) {
        const t = (j + .14 + .72 * random()) / count
        const p = edge(t, up)
        const y = p.y + up * unit * ((upper ? .29 : .53) + .39 * random())
        const hit = skin(p.x, y)!
        const length = (upper ? 4.92 + 2.11 * random() : 2.46 + 1.76 * random()) * (.57 + .46 * sin(PI * t))
        const fan = side * (.62 * t - .17 + .2 * (random() - .5))
        const arch = up * (.29 + .24 * random()), slope = upper ? -.19 + .16 * random() : -.27 - .16 * random()
        const turn = upper ? .69 + .21 * random() : -.063
        const radius = (.029 + .018 * random()) * (upper ? 1 : .78)
        const ink = blend(...s.hair, .04 + .46 * random() ** 2)
        lashes.patch(8, 4, (r, u) => {
          const w = radius * (1 - .918 * r ** 1.6), a = tau * u
          const x = p.x + unit * (fan * length * r + w * sin(a))
          const dy = unit * (length * r * (slope + arch * r) + w * cos(a))
          const dz = unit * length * r * (1 - .139 * r * r)
          const pin = lashes.pin(hit, x, y + dy, hit.z + dz - .11 * unit,
            dy * (cos(turn) - 1) - dz * sin(turn), dz * (cos(turn) - 1) + dy * sin(turn))
          return [pin, fade(ink, .53 + .46 * r)]
        })
      }
    }
  }
  lashes.lay(f, 'Lash fibres', hair)
  const water = film.lay(f, waterline, {
    roughness: .15, clearcoat: 1, clearcoatRoughness: .116, ior: 1.336,
    side: FrontSide, transparent: true, depthWrite: false, opacity: .21,
  })
  // Piece ordinarily measures fabric in metres. Here V is a dimensionless
  // fill coordinate: the foot stays put and the free edge can rise fully.
  const { uv } = water.geometry.attributes
  for (let i = 0; i < uv.count; i++) {
    uv.setXY(i, (i % (n + 1)) / n, (Math.floor(i / (n + 1)) % (arcs + 1)) / arcs)
  }
  water.castShadow = false
}

function eyebrows(f: PortraitFit, s: Sitting, skin: Chart, hair: MeshPhysicalMaterialParameters) {
  const random = seed(s.seed * 571)
  const arc = new Layer(), [y0, arch, width, cant] = s.brow
  const unit = mm * s.head[0] / scale(s), silver = s.study.pigment[2] > 60
  for (const side of sides) {
    const line = (t: number) => y0 + arch * sin(PI * (.94 * t - .063)) - 3.61 * t ** 4 + cant * side * (1 - .4 * t)
    const count = Math.floor(216 + width * 32)
    for (let i = 0; i < count; i++) {
      const start = .954 * ((i + random()) / count) ** 1.14, slope = ease(0, .31, start)
      const lift = width * (.6 + .43 * slope) * (1 - .86 * start * start)
      const d = (2 * random() - 1) * lift
      const stray = i % 13 === 3
      const length = (.64 + .57 * slope) * (.091 + .137 * random())
      const radius = (.058 + .065 * random()) * (stray ? .6 : 1)
      const height = 1.8 * (1 - slope) + (random() - .53) * (stray ? 6.28 : 3.34)
      const dye = blend(...s.hair, .02 + .37 * random() ** 1.5)
      const pigment = silver ? blend(dye, 0x493531, .49 * random()) : dye
      arc.patch(9, 1, (t, u) => {
        const r = start + t * min(1.048 - start, length)
        const x = unit * side * (12.81 + 42.3 * r)
        const taper = radius * (1 - .9 * t ** 1.7)
        const sweep = line(r) + d * (1 - .81 * t) + (height + .19) * t + 1.04 * sin(PI * t)
        const y = f.p.eyeL.y + (sweep + (2 * u - 1) * taper) * unit
        const point = skin(x, y)!
        const z = point.z + unit * (-.17 + ease(0, .22, t) * ((stray ? 1.26 : .61) + .64 * sin(PI * t)))
        return [arc.pin(point, x, y, z), fade(pigment, .71 + .41 * t)]
      })
    }
  }
  arc.lay(f, 'Brow fibres', hair)
}

// John has grown a full beard. Smee has the salt-and-ginger whiskers of
// a sailor who trims them himself. Roots hug the moving jaw; the free
// end of the brush follows its own root instead of riding the neck.
function whiskers(f: PortraitFit, s: Sitting, skin: Chart, hair: MeshPhysicalMaterialParameters) {
  const john = s.person === 'john'
  const random = seed(s.seed * 871)
  const unit = mm * s.head[0] / scale(s), lips = f.p.lips
  for (const side of sides) {
    const brush = new Layer()
    for (let j = 0; j < (john ? 1290 : 1030); j++) {
      const r = random(), arc = sin(PI * r)
      const x = (john ? 53 * r : 31 + 24 * r) * side
      const y = (john ? -14 + 31 * r ** 2 : 3 + 23 * r) - (john ? 13 : 22) * random()
      const q = skin(x * unit, lips.y + y * unit)
      if (!q) continue
      const length = (john ? 33 - 17 * r : 15 + 17 * arc) * (.61 + .5 * random())
      const phase = random() * tau, bend = random() * 3 + 3.75, tuft = j % 6 === 0
      const width = (tuft ? 1.98 : .154) * (.49 + .36 * random())
      const ink = !john && random() < .31 ? blend(0x795a4a, 0xc9bba5, random()) : blend(...s.hair, .44 * random())
      brush.patch(11, tuft ? 3 : 1, (t, u) => {
        const w = 2 * u - 1, tip = sin(PI * t)
        const offset = -(john ? 4.8 * r : 7.31) * t + .95 * sin(5 * t + phase) * t
        const lift = t * (bend + 5.12 * tip + .96 * sin(12 * t + phase))
        const depth = lift + (tuft ? 1.24 * (1 - w * w) * tip : 0) - .14
        return [brush.pin(q, unit * (x + side * offset + w * width * (1 - .917 * t * t)),
          lips.y + unit * (y - length * t), q.z + unit * depth), fade(ink, .72 + .28 * t + .13 * tip)]
      })
    }
    brush.lay(f, `${john ? 'Jaw beard' : 'Salt whiskers'} ${side > 0 ? 'left' : 'right'}`, hair)
  }
}

export function expression(f: PortraitFit, s: Sitting, hair: MeshPhysicalMaterialParameters) {
  const skin = projection(f.face.geometry, f)
  lids(f, s, skin, hair)
  eyebrows(f, s, skin, hair)
  if (s.person === 'smee' || s.person === 'john' && s.height > 1.5) whiskers(f, s, skin, hair)
}
