import * as T from 'three'
import { paint, type Paint } from '../../furniture/finishes'
import { model, sequence, signs, tau, type P, type Sample, type Workshop } from '../../furniture/workshop'
import { half, mesh } from '../workshop'

const { cos, sin } = Math
const rope = paint('satin', 0xb09467)
const twine = paint('satin', 0xc5a36b)
const hawser = paint('satin', 0x997444)
const vermilion = paint('satin', 0xbf4024)
const canvas = paint('satin', 0xeee4cb)

/** Lay three round yarns in a moving frame, cutting them off at their
 * intersection. The valleys have separate normals, without three hidden
 * cylinders inside every length of rope. Pitch follows arc length. */
function laid(m: Workshop, colour: Paint, path: P[], radius: number, closed = false) {
  const curve = new T.CatmullRomCurve3(path.map(p => new T.Vector3(...p)), closed)
  curve.arcLengthDivisions = Math.max(200, path.length * 6)
  const turns = Math.max(1, Math.round(curve.getLength() / (8.6 * radius)))
  const n = 15 * turns
  const frames = curve.computeFrenetFrames(n, closed)
  const centers = curve.getSpacedPoints(n)
  const offset = .434, ply = 1 - offset
  const valley = .5 * offset + Math.sqrt(ply * ply - .75 * offset * offset)
  const arc = Math.acos((.5 * valley - offset) / ply)
  for (let k = 0; k < 3; k++) {
    const point = (u: number, j: number, scale = 1): Sample => {
      const v = j / n
      const a = (k / 3 + v * turns) * tau
      const b = a + (u * 2 - 1) * arc
      const p = centers[j], normal = frames.normals[j], binormal = frames.binormals[j]
      const r = radius * scale * (1 + .018 * sin(v * tau * (turns + 3)))
      const x = r * (offset * cos(a) + ply * cos(b)), y = r * (offset * sin(a) + ply * sin(b))
      const shade = .701 + .314 * sin(Math.PI * u) + .047 * sin(5 * a + k)
      return [p.x + x * normal.x + y * binormal.x, p.y + x * normal.y + y * binormal.y,
        p.z + x * normal.z + y * binormal.z, shade]
    }
    m.patch(colour, 6, n, (u, _v, _i, j) => point(u, j))
    if (!closed) {
      for (const j of [0, n]) m.patch(colour, 6, 1, (u, v) => point(u, j, 1 - v), false, j === 0)
    }
  }
  return curve
}

function whipping(m: Workshop, a: T.Vector3, b: T.Vector3, radius: number) {
  const dir = b.clone().sub(a).normalize()
  const normal = new T.Vector3().crossVectors(dir, new T.Vector3(0, 1, 0)).normalize()
  const binormal = new T.Vector3().crossVectors(dir, normal)
  const loops = sequence(85, i => {
    const t = i / 84, angle = 6 * tau * t
    return a.clone().lerp(b, t).addScaledVector(normal, radius * cos(angle))
      .addScaledVector(binormal, radius * sin(angle)).toArray()
  })
  m.tube(twine, loops, a.distanceTo(b) / 11.4, 6)
}

export function railRope(m: Workshop) {
  const line = laid(m, rope, [[0, .602, 0], [.018, .45, -.38], [.019, .392, -.758],
    [.01, .452, -1.13], [0, .604, -1.521]], .018)
  for (const t of [.096, .874]) whipping(m, line.getPointAt(t), line.getPointAt(t + .03), .0182)
}

export function belayingTurns(m: Workshop) {
  const turns = sequence(152, i => {
    const u = i / 151, angle = tau * (4.22 * u + .19)
    const r = .11 - .031 * Math.max(0, 1 - Math.min(u, 1 - u) * 36)
    return [r * cos(angle), .539 + .112 * u + .004 * cos(angle + .93), r * sin(angle)] as P
  })
  laid(m, rope, turns, .0129)
  laid(m, rope, [[-.061, .524, -.074], [-.091, .532, -.055], [-.112, .553, -.035], [-.127, .577, -.013],
    [-.116, .634, .056], [-.095, .662, .036], [-.081, .647, -.016]], .0126)
}

export function buoy(m: Workshop) {
  // Keep the stitching and piping proud of the canvas cover, and pass the
  // four grips through short sleeves over the white binding bands.
  const at = (a: number, r: number, depth = 0): P => [r * cos(a), r * sin(a), depth]
  m.patch(vermilion, 24, 128, (u, v) => {
    const a = v * tau, b = u * tau
    const tube = .074 + .0012 * sin(32 * a) + .0009 * cos(23 * a)
    return [...at(a, .322 + tube * cos(b), -tube * sin(b)), .918 + .082 * sin(a * 17 + 2 * b)]
  }, true)
  for (const r of [.249, .395]) {
    m.tube(vermilion, sequence(96, i => at(i * tau / 96, r)), .004, 6, 0, true)
  }
  const line = sequence(96, i => {
    const a = i * tau / 96
    return at(a, .441 - .03 * cos(4 * a), .012)
  })
  laid(m, twine, line, .011, true)
  for (let i = 0; i < 4; i++) {
    const a = i * half
    m.patch(canvas, 24, 14, (u, v) => {
      const t = a + (v - .5) * .367, b = u * tau
      const r = .0784 + .0013 * cos(v * tau * 3)
      return [...at(t, .322 + r * cos(b), -r * sin(b)), .92 + .078 * sin(v * Math.PI)]
    }, true)
    for (const s of signs) {
      const seam = sequence(32, j => {
        const b = tau * j / 32
        return at(a + s * .181, .322 + .0795 * cos(b), .0795 * sin(b))
      })
      m.tube(canvas, seam, .0036, 5, 0, true)
      const t = a + s * .043
      m.tube(canvas, [at(t, .379, -.042), at(t, .419, -.011), at(t, .427, .012),
        at(t, .416, .029), at(t, .383, .042)], .006, 6, 12)
    }
  }
}

export function dockLines(m: Workshop) {
  const coil = sequence(245, i => {
    const u = i / 244, a = (6.43 * (u - 1) - .281) * tau
    const r = .108 + .227 * u + .002 * sin(3 * a)
    return [.71 + r * cos(a), .047 + .0017 * sin(2.1 * a), -3.42 + .84 * r * sin(a)] as P
  })
  coil.push([.821, .046, -3.761], [1.008, .05, -3.924], [1.071, .064, -4.191], [1.063, .069, -4.449])
  // A final turn around the foot of the adjacent pile.
  for (let i = 0; i <= 46; i++) {
    const a = 2.62 + tau * 1.26 * i / 46
    coil.push([1.163 + .12 * cos(a), .071 + .042 * i / 46, -4.563 + .12 * sin(a)])
  }
  coil.push([1.163, .115, -4.703], [1.189, .097, -4.762], [1.174, .076, -4.843], [1.103, .047, -4.914])
  const curve = laid(m, hawser, coil, .014)
  whipping(m, curve.getPointAt(.0008), curve.getPointAt(.0041), .0145)
  whipping(m, curve.getPointAt(.996), curve.getPointAt(.9993), .0145)
  m.at([-1.175, .704, -6.184], [0, half, 0], () => m.at([0, 0, .153], [0, 0, 0], () => buoy(m)))
}

/** Keep the eye on the bow cleat as the hull heaves and rolls. Three fixed
 * displacement fields avoid rebuilding a braided mesh on every animation tick. */
export function painter(parent: T.Group, craft: T.Group, center: number, edge: number, hemp: T.Material) {
  const yaw = craft.rotation.y, c = cos(yaw), s = sin(yaw)
  const x0 = craft.position.x - center, y0 = craft.position.y, z0 = craft.position.z - edge
  const bow = (x: number, y: number, z: number): P => [x0 + x * c + z * s, y0 + y, z0 - x * s + z * c]
  const template = model('Timber pier · painter', m => {
    const line = laid(m, rope, [[1.185, .557, -3.06], [1.35, .27, -3.13], [1.64, .061, -3.2],
      [2.011, .013, -3.256], bow(-.229, .477, 1.465), bow(-.062, .476, 1.567),
      bow(-.028, .479, 1.636), bow(.013, .475, 1.646), bow(.024, .474, 1.574),
      bow(.012, .478, 1.54), bow(-.015, .488, 1.536)], .0125)
    whipping(m, line.getPointAt(.767), line.getPointAt(.785), .013)
  })
  const geometry = (template.children[0] as T.Mesh).geometry
  if (!geometry.morphAttributes.position) {
    const p = geometry.attributes.position
    const fields = sequence(3, () => new T.BufferAttribute(new Float32Array(3 * p.count), 3))
    for (let i = 0; i < p.count; i++) {
      const follow = T.MathUtils.smoothstep(p.getX(i), 1.343, 2.255)
      const x = ((p.getX(i) - x0) * c - (p.getZ(i) - z0) * s) * follow
      const y = (p.getY(i) - y0) * follow
      fields[0].setXYZ(i, 0, follow, 0)
      fields[1].setXYZ(i, -c * y, x, s * y)
      fields[2].setXYZ(i, c * x, y, -s * x)
    }
    geometry.morphAttributes.position = fields
    geometry.morphTargetsRelative = true
  }
  const line = mesh(parent, geometry, hemp, center, 0, edge)
  line.name = template.name
  const weights = line.morphTargetInfluences!
  return () => {
    weights[0] = craft.position.y - y0
    weights[1] = sin(craft.rotation.z)
    weights[2] = cos(craft.rotation.z) - 1
  }
}
