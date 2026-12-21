import {
  BufferGeometry, DynamicDrawUsage, Float32BufferAttribute, InstancedMesh, Matrix4, Mesh,
  MeshPhysicalMaterial, SphereGeometry, type Vector3,
} from 'three'
import { radial, sequence, tau, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { ease, mix, ramp, vec } from '../direction'
import { centre, ink, inkBlue, ivory, joint, work } from '../props/bench'
import { strand } from './filament'

const { sin, cos, exp, sqrt, max, min, PI } = Math
const milk = 0xfff6de
export const basin = vec(-1.69, 0, 3.19)

function syrup(color: number) {
  return new MeshPhysicalMaterial({
    name: 'Sugar and malt · skin of the draught', color, roughness: .162, ior: 1.37,
    clearcoat: .42, clearcoatRoughness: .075,
  })
}

// There is a finite time between leaving the lip and hitting the receiver.
// Close the upstream end first. The last bead then runs down the column,
// quite independent of whether this frame was entered on a forwards seek.
export function pour(s: Stage, name: string, radius: number, tint = milk) {
  const fall = strand(s.live, name, syrup(tint), 48)
  return (u: number, from: Vector3, to: Vector3, t: number) => {
    const lead = ramp(u, 0, .16), last = ramp(u, .84, 1)
    const duty = ease(u, 0, .21) * (1 - ease(u, .66, 1))
    fall.mesh.visible = u > 0 && u < 1
    fall.shape((v, point) => {
      const f = mix(last, lead, v)
      point.lerpVectors(from, to, f)
      point.y = mix(from.y, to.y, .12 * f + .88 * f * f)
      point.z += sin(PI * f) * radius * .27 * sin(13 * t - 4 * f)
    }, v => {
      const f = mix(last, lead, v)
      const drop = exp(-(((v - .83) * 10) ** 2)) * (1 - duty)
      return radius * (.14 + .86 * duty + .87 * drop) * (1 - .32 * f + .041 * sin(24 * t - 6 * f))
    })
  }
}

/** Creamware with thick walls and a recessed foot. The raised letters and
 * indigo waves are actually applied to the curved face, including the back. */
export function dish(s: Stage) {
  const root = joint(s.live, 'Nana’s bowl', ...basin.toArray())
  const ochre = ink(0xb97642), slip = ink(0xdcb474), dark = ink(0x263d52)
  work(root, 'Nana · salt glaze and corded rim', 'enamel', m => {
    m.turn(slip, centre, [
      [5, 0], [5, 84], [4, 94], [0, 97], [0, 109], [2, 112], [6, 114],
      [11, 127], [14, 129], [24, 130], [62, 130], [65, 133], [68, 135],
      [72, 135], [75, 133], [77, 128], [77, 122], [75, 119], [72, 117],
    ], 100, 1, false)
    m.turn(ivory, centre, [
      [72, 117], [53, 114], [42, 108], [35, 100], [30, 89], [26, 72],
      [24, 48], [23, 22], [23, 0],
    ], 100, 1, false)
    for (const y of [16, 19, 58, 63, 69]) m.hoop(y > 66 ? ochre : inkBlue,
      [0, y, 0], y > 66 ? 134 : y > 61 ? 131 : 129, y === 19 || y === 58 ? 2 : 1.2, 112, 9)
    for (const offset of [0, PI]) {
      const curve = (x: number, y: number, r = 131): P => [r * sin(offset + x / 131), y, r * cos(offset + x / 131)]
      for (let k = 0; k < 4; k++) {
        const x = (k - 1.5) * 29
        const letter = k % 2 ? [[-10, 27], [0, 51], [10, 27]] : [[-9, 27], [-9, 51], [9, 27], [9, 51]]
        m.tube(dark, letter.map(([dx, h]) => curve(x + dx, h)), 2.35, 12)
        for (const [dx, h] of letter) m.bead(dark, curve(x + dx, h), 2.3, 12, 6)
        if (k % 2) m.rod(dark, curve(x - 6, 36), curve(x + 6, 36), 1.76)
      }
      for (const k of [1, -1]) {
        m.tube(inkBlue, sequence(81, i => curve(k * (68 + i * 1.76), 39 + 8 * cos(i * PI / 10))), 1.6, 7)
        for (let i = 0; i < 13; i++) {
          const x = k * (76 + 10 * i), h = 39 + 11 * sin(i * PI / 2)
          m.bead(i % 2 ? ochre : ivory, curve(x, h), [2.82, 3.2, 2.83], 9, 5)
        }
      }
    }
    radial(52, a => {
      m.bead(inkBlue, [125 * sin(a), 77, 125 * cos(a)], [1.71, .82, 1.77], 9, 4)
    })
    m.hoop(ochre, [0, 72, 0], 116.7, 1.13, 89, 7)
  })

  // Use a single central vertex, then unbroken rings out to the meniscus.
  // The white impact and the slower tongue strokes produce different waves.
  const g = new BufferGeometry(), sides = 72, rows = 28, total = sides * rows + 1
  const pos = new Float32BufferAttribute(new Float32Array(total * 3), 3).setUsage(DynamicDrawUsage)
  const uv = new Float32BufferAttribute(new Float32Array(total * 2), 2)
  g.setAttribute('position', pos)
  g.setAttribute('uv', uv)
  const index = []
  for (let j = 1; j <= rows; j++) for (let i = 0; i < sides; i++) {
    const a = 1 + (j - 1) * sides + i, b = 1 + (j - 1) * sides + (i + 1) % sides
    if (j === 1) index.push(0, a, b)
    else index.push(a - sides, a, b, b, b - sides, a - sides)
    uv.setXY(a, j / rows * sin(i * tau / sides), j / rows * cos(i * tau / sides))
  }
  g.setIndex(index)
  const surface = new Mesh(g, syrup(milk))
  surface.name = 'Not milk · ripples in the bowl'
  surface.receiveShadow = true
  root.add(surface)
  const beads = new InstancedMesh(new SphereGeometry(1, 12, 8), surface.material, 29)
  beads.name = 'First impact · rebound'
  beads.frustumCulled = false
  root.add(beads)
  const m = new Matrix4()
  const height = (amount: number) => .0231 + .007 * sqrt(amount)
  function fill(amount: number, t: number, pour = 0, lap = 0, shake = 0) {
    const h = height(amount)
    const radius = .089 * Math.pow(max(.0001, amount), .25)
    const strike = ramp(pour, .12, 1)
    const impact = sin(PI * strike)
    surface.visible = amount > .0001
    for (let i = 0; i < total; i++) {
      const x = uv.getX(i) * radius, z = uv.getY(i) * radius, r = Math.hypot(x, z)
      const trough = impact * (.0014 * cos(347 * r - t * 19) - .003 * exp(-((r * 182) ** 2)))
      const scoop = lap * .0015 * sin(256 * Math.hypot(x + .023, z + .017) - 17.4 * t)
      const slosh = shake * (.023 * x * sin(11 * t) + .017 * z * cos(7 * t))
      const edge = .0009 * exp(-((radius - r) * 800))
      pos.setXYZ(i, x, h + edge + trough + scoop + slosh, z)
    }
    pos.needsUpdate = true
    g.computeVertexNormals()
    g.computeBoundingSphere()
    g.boundingBox = null
    beads.visible = impact > 1e-6
    for (let i = 0; i < beads.count; i++) {
      const u = ramp(strike, .021 * i, .22 + .021 * i + .08 * sin(i))
      const a = i * 2.39996, rise = 4 * u * (1 - u)
      const r = .006 + (.039 + .016 * sin(i * .7)) * u
      const k = max(.00001, rise * (.0013 + .0009 * sin(i)))
      const y = h + min(.04, .019 + .016 * cos(i * 3.3)) * rise
      beads.setMatrixAt(i, m.makeScale(k, k * (2 - rise), k).setPosition(r * sin(a), y, r * cos(a)))
    }
    beads.instanceMatrix.needsUpdate = true
  }
  fill(0, 0)
  return { root, fill, height }
}
