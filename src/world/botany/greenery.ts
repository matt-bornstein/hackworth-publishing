import * as T from 'three'
import { Vector3 as V } from 'three'
import { contact, group, material, random, texture } from '../workshop'
import { atlas, Growth, leaves, levels, plant, pose, radial, spiral, turn } from './growth'
import { leaf } from './lamina'

// Cutting back a stem produces several short new leaders below the cut.
// Each pair of cupped leaves is at right angles to the one below it.
function clippedFan() {
  const g = new Growth(p => .114 * Math.max(0, p.y))
  const fork = new V(.002, .02, -.003)
  g.sweep([new V(), fork, new V(.006, .052, .003)], [.0042, .0034, .0024], 5, 0x876445)
  for (let i = 0; i < 3; i++) {
    const a = i * spiral
    const path = [fork, radial(a, .017, .035), radial(a + .29, .033, .05), radial(a + .22, .041, .067 - .004 * i)]
    g.sweep(path, [.003, .0024, .0018, .0013], 3, 0x77844a)
    for (let j = 1; j <= 3; j++) for (const s of [-1, 1]) {
      const tilt = a + 1.57 * j + (s < 0 ? Math.PI : 0)
      const tip = radial(tilt, .042 - .004 * j, .012 + .003 * j + .004 * s)
      const shade = j === 3 ? (i ? 0x80a54a : 0x9fba56) : s < 0 ? 0x5c8739 : 0x467138
      leaf(g, 'box', path[j], tip, .017 - .001 * j, shade, tilt)
    }
  }
  return g.finish('Boxwood • cut stems and new leaders')
}

function boxwood(detail: boolean) {
  const shoot = new Growth(p => Math.max(0, p.y) * .16)
  if (detail) shoot.sweep([new V(), new V(.002, .046, 0)], [.0027, .0013], 4, 0x766745)
  for (let i = 0; i < (detail ? 7 : 4); i++) {
    const a = Math.floor(i / 2) * 1.57 + i * Math.PI
    const base = new V(.001, .008 + .0058 * i, 0)
    shoot.blade(base, radial(a, .036 - .0019 * i, .015 + .0024 * i), .012, .006,
      i > 4 ? 0xabc561 : i % 2 ? 0x699432 : 0x4a7a38, detail ? 2 : 1, 0, .93 * Math.sin(a))
  }
  return shoot.finish('Boxwood • opposite leaf pairs')
}
const cuttings = [clippedFan(), boxwood(true), boxwood(false)]

/** A clipped, bevelled mass with leaves in relief and actual shoots at the
 * pruning line. Grow tips against the same displaced surface as the core. */
export function hedge(parent: T.Object3D, x: number, z: number, length: number, height = 1, yaw = 0) {
  const g = group(parent, x, 0, z, yaw)
  const rand = random(x * 29817 + z * 18014)
  const body = new Growth()
  const phase = rand() * turn, w = length * .5, h = height * .5, d = .33
  const bevel = Math.min(.098, w * .45, h * .41)
  const limit = new V(w - bevel, h - bevel, d - bevel)
  const lower = limit.clone().negate()
  function cut(p: V) {
    const core = p.clone().clamp(lower, limit)
    const normal = p.sub(core).normalize()
    const q = core.addScaledVector(normal, bevel)
    const u = q.x * 1.87 + q.z * 5.61 + phase, v = q.y * 7.8
    const ripple = .017 * Math.sin(u * 3 - v) + .011 * Math.sin(17 * u + 3 * v) + .01 * Math.sin(44 * q.z - u * 2)
    // Subtle channels mark where adjacent clipped crowns meet.
    const seam = Math.max(0, Math.cos(q.x * 11.7 + .53 * Math.sin(u + .4 * v) + phase)) ** 5
    q.addScaledVector(normal, ripple - .049 * seam)
    q.y += h - .036
    q.z *= .69 + .31 * T.MathUtils.smoothstep(q.y, 0, .193)
    return { q, normal, seam }
  }
  const spans = Math.ceil(length / 3.8)
  const sections = Array.from({ length: spans }, () => [] as { matrix: T.Matrix4; tint: T.Color }[])
  const center = (i: number) => ((i + .5) / spans - .5) * length
  function cutting(q: V, normal: V) {
    q.addScaledVector(normal, -.027)
    const k = T.MathUtils.clamp(Math.floor((q.x + w) / length * spans), 0, spans - 1)
    q.x -= center(k)
    const a = Math.atan2(normal.x, normal.z) + rand() * .78 - .39
    const r = Math.acos(T.MathUtils.clamp(normal.y, -1, 1)) * .82 + rand() * .61 - .305
    const matrix = pose(q, a, r, .78 + rand() * .487, rand() * turn)
    const tint = new T.Color(rand() > .58 ? 0xdaeddc : 0xffefc9).multiplyScalar(.47 + q.y / height * .89)
    sections[k].push({ matrix, tint })
  }
  function face(origin: V, right: V, up: V) {
    const width = right.length(), tall = up.length()
    const nx = Math.max(4, Math.ceil(width / .091)), ny = Math.max(4, Math.ceil(tall / .091))
    const above: V[] = []
    for (let j = 0; j <= ny; j++) {
      let last = new V()
      for (let i = 0; i <= nx; i++) {
        const u = i / nx, v = j / ny
        const { q, normal, seam } = cut(origin.clone().addScaledVector(right, u).addScaledVector(up, v))
        const hue = Math.sin(q.x * 3.9 + phase + q.z * 2 - q.y * 4) + Math.sin(q.x * 11.3 + q.y * 13)
        const gain = (.39 + .79 * (q.y / height + .05)) * (1 + .097 * hue - .27 * seam)
        body.point(q, hue > .7 ? 0xf4fcc8 : 0xe4f0e3, gain, u * width * 1.23 + .04 * hue, v * tall * 1.23 + phase)
        // Anchor to the actual displaced triangle, not the bounding box.
        if (i && j) {
          const root = last.clone().lerp(above[i], .06 + .88 * rand()).lerp(q, .03 + .61 * rand())
          if (root.y > .012) cutting(root, normal)
        }
        above[i] = last = q
      }
      if (j) body.row(nx + 1)
    }
  }
  for (const s of [-1, 1]) {
    face(new V(-w * s, -h, d * s), new V(length * s, 0, 0), new V(0, height, 0))
    face(new V(w * s, -h, d * s), new V(0, 0, -2 * d * s), new V(0, height, 0))
  }
  face(new V(-w, h, d), new V(length, 0, 0), new V(0, 0, -d * 2))
  const hedgeMat = material('plant:box', () => new T.MeshStandardMaterial({
    vertexColors: true, map: texture('plant-box'), normalMap: texture('plant-box-n', true),
    normalScale: new T.Vector2(.75, .75), roughness: .82,
  }))
  plant(g, body.finish('Clipped boxwood'), hedgeMat)
  sections.forEach((tips, k) => {
    const tiers = levels(g, center(k), 0, 4.79, 7.2, 16)
    cuttings.forEach((shape, lod) => {
      const stride = [1, 3, 6][lod]
      const clumps = plant(tiers[lod], shape, leaves(), Math.ceil(tips.length / stride), lod < 2)
      for (let i = 0; i < clumps.count; i++) {
        const { matrix, tint } = tips[i * stride]
        clumps.setMatrixAt(i, matrix)
        clumps.setColorAt(i, tint)
      }
    })
  })
  contact(g, 0, .001, 0, length * 1.19, 1.86)
  return g
}

// A sheathing base opens into a V-shaped channel. The fold turns as the
// blade bows, so individual ridges catch the light differently in motion.
function blade(g: Growth, base: V, delta: V, width: number, color: number, twist: number) {
  const side = new V(delta.z, 0, -delta.x).normalize()
  for (const t of [0, .21, .44, .68, .87]) {
    const center = base.clone().addScaledVector(delta, t * (.21 + .79 * t))
    center.y = base.y + delta.y * t + .14 * Math.sin(t * Math.PI)
    const tangent = delta.clone().multiplyScalar(.21 + 1.58 * t)
    tangent.y = delta.y + .14 * Math.PI * Math.cos(t * Math.PI)
    tangent.normalize()
    const across = side.clone().applyAxisAngle(tangent, twist * (t - .2))
    const normal = tangent.cross(across)
    const r = width * (.73 + .37 * Math.sin(t * Math.PI) - .58 * t ** 2)
    const flank = center.clone().addScaledVector(normal, r * (.61 - .79 * t))
    const light = .39 + .93 * t
    g.point(flank.clone().addScaledVector(across, -r), color, light, ...atlas(2, 0, t))
    g.point(center, color, light * 1.18, ...atlas(2, .5, t))
    g.point(flank.addScaledVector(across, r), color, light, ...atlas(2, 1, t))
    if (t > 0) g.row(3)
  }
  const tip = g.point(base.clone().add(delta), color, 1.32, ...atlas(2, .5, 1))
  g.face(tip - 3, tip - 2, tip)
  g.face(tip - 2, tip - 1, tip)
}

function fescue(lod: number, seed = false) {
  const growth = new Growth(p => .149 * Math.max(p.y, 0) ** 1.55)
  const rand = random(seed ? 792 : 951), detail = lod < 2
  for (let i = 0; i < (detail ? 13 : 7); i++) {
    const a = i * spiral + rand(), s = rand(), root = radial(a, .42 * rand())
    const tip = radial(a + .73 * rand(), .16 + .49 * s, .78 + .67 * rand() - .42 * s)
    const width = (detail ? .029 : .042) * (.7 + .66 * rand())
    const color = [0x889e49, 0x657933, 0x98ad61, 0x788846][i % 4], twist = rand() * 2.4 - 1.2
    if (lod === 0) blade(growth, root, tip, width, color, twist)
    else growth.blade(root, tip, width, .12 * s, color, detail ? 2 : 1, 2, twist)
  }
  if (seed) {
    growth.sweep([new V(), new V(.03, .75, .05), new V(.2, 1.65, .19)], [.017, .013, .006], 3, 0xafa862)
    for (let i = 0; i < 12; i++) {
      const p = new V(.03, .75, .05).lerp(new V(.2, 1.65, .19), .64 + .031 * i)
      const grain = radial(i * spiral, .091 - .005 * i, .09)
      if (lod === 0) {
        const points = [0, .41, .7, 1, 1.36].map(t => p.clone().addScaledVector(grain, t))
        growth.sweep(points, [.004, .013, .016, .004, .001], 4, i % 3 ? 0xdabb7d : 0xaa9950)
      }
      growth.blade(p, grain, .016, .019, 0xd9b777, 1, 2)
    }
  }
  return growth.finish(seed ? 'Meadow grass • seed heads' : 'Red fescue')
}
const tufts = [fescue(0), fescue(1), fescue(2)]
const ears = [fescue(0, true), fescue(1, true)]

export function grasses(parent: T.Object3D, x: number, z: number, w: number, d: number, h: number) {
  const rand = random(x * 27739 + z * 12583)
  const cols = Math.ceil(w / 5), rows = Math.ceil(d / 5)
  const count = Math.ceil(Math.min(5100, w * d * 21) / (cols * rows))
  const g = group(parent, x, -.004, z)
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) {
    const u = ((i + .5) / cols - .5) * w, v = ((j + .5) / rows - .5) * d
    const [close, lawn, middle] = levels(g, u, v, 4.8, 6.5, 16.5)
    const ordinary = plant(close, tufts[0], leaves('grass'), count)
    const stems = plant(close, ears[0], leaves('grass'), Math.ceil(count * .087))
    for (let k = 0; k < count + stems.count; k++) {
      const p = new V((rand() - .5) * w / cols, 0, (rand() - .5) * d / rows)
      const patch = Math.sin((p.x + u) * 3.3) * Math.cos((p.z + v) * 4.1)
      const matrix = pose(p, rand() * turn, .08 * rand(), h * (.69 + .59 * rand() + .24 * patch))
      const tint = new T.Color(rand() + .32 * patch > .65 ? 0xf4df9d : 0xd4e6eb).multiplyScalar(.68 + rand() * .54)
      const t = k < count ? ordinary : stems
      t.setMatrixAt(k % count, matrix)
      t.setColorAt(k % count, tint)
    }
    // All distances use the same field, with a shorter draw at the last tier.
    for (const [part, shape, source, n] of [[lawn, tufts[1], ordinary, count], [lawn, ears[1], stems, stems.count],
      [middle, tufts[2], ordinary, Math.ceil(count * .72)]] as const) {
      const copy = plant(part, shape, leaves('grass'), 0, false)
      copy.instanceMatrix = source.instanceMatrix
      copy.instanceColor = source.instanceColor
      copy.count = n
    }
  }
}
