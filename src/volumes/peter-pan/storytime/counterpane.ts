import {
  BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Float32BufferAttribute, Mesh, type Vector3,
} from 'three'
import { ease, mix, vec, type Direction } from '../direction'
import { stock } from '../materials'
import { castOff, folds } from './bed'

const { PI, sin, cos, exp } = Math
const cols = 256, rows = 54
const seam = (x: number) => Math.pow(Math.abs(cos(x * PI)), 16)

// Two fitted positions of the SAME piece of quilting. A stitched diamond
// retains its length of warp when the children concertina it at the foot.
// Leave the far berth flat: nobody is tucked into Peter's place.
function cut(lap: Vector3, roll: Vector3, u: number, v: number) {
  const i = Math.floor(u), off = u - i - .5, x = -2.555 + .55 * u
  // A broad crown covers both bent knees; the valley belongs in the
  // gap between pairs, not on top of the slippers.
  const swell = 1 - .41 * (2 * off) ** 6
  const seamLine = seam(2 * u + 4 * v) + seam(2 * u - 4 * v)
  const hem = .014 * sin(2 * PI * Math.min(v * 6, .99))
  const tuck = .005 * sin(u * 32 + 11 * v) + .004 * sin(43 * v + sin(u * 11))
  const trim = .016 - .006 * seamLine + hem + tuck
  const thigh = i < 7 ? .27 + .35 * (.91 - folds[i][0]) : 0
  const fall = 1 - ease(v, .51, .75)
  const knees = thigh * exp(-((v - .142) ** 2) * 39)
  const toes = .107 * exp(-((v - .427) ** 2) * 135)
  const tent = i < 7 ? (.123 + knees * .771 + toes) * swell * fall * (1 - ease(u, 6.84, 7)) : 0
  lap.set(x, .487 + trim + tent, -2.91 + v * 1.065 + .012 * sin(13 * u + v * 3))
  const fold = 8 * PI * v + .52 * sin(5 * u) * sin(PI * v)
  roll.set(x, .512 + trim + .044 * sin(PI * v) - .033 * cos(fold),
    -1.964 + .233 * v - .032 * sin(fold) + .023 * sin(3 * u + v * 2))
}

export function counterpane(d: Direction) {
  const geo = new BufferGeometry()
  const spread: number[] = [], bundled: number[] = [], uv: number[] = [], dye: number[] = []
  const triangles: number[] = [], a = vec(0, 0, 0), b = a.clone()
  const tint = new Color()
  for (let j = 0; j <= rows; j++) for (let i = 0; i <= cols; i++) {
    const u = 8 * i / cols, v = j / rows
    cut(a, b, u, v)
    spread.push(...a.toArray())
    bundled.push(...b.toArray())
    uv.push(u * .55, v * 1.16)
    const diamond = Math.floor(2 * u + 4 * v) + Math.floor(2 * u - 4 * v)
    const colour = j <= 3 ? 0xf5e8cc : i % 32 === 0 || j === 5 || j === 51 ? 0xd89f54 :
      j < 8 || j > 49 ? 0x8f4034 : diamond % 2 ? 0x4d7a75 : 0x799489
    tint.setHex(colour).multiplyScalar(.91 + .09 * cos(7 * u + 12 * v))
    dye.push(tint.r, tint.g, tint.b)
    const k = j * (cols + 1) + i
    if (j && i) triangles.push(k - cols - 2, k - 1, k, k - cols - 2, k, k - cols - 1)
  }
  const flat = new Float32Array(spread), thrown = new Float32Array(bundled)
  const live = new Float32BufferAttribute(d.start >= 63 || d.chapter === 12 ? thrown : flat, 3)
  geo.setAttribute('position', live)
  geo.setAttribute('color', new Float32BufferAttribute(dye, 3))
  geo.setAttribute('uv', new Float32BufferAttribute(uv, 2))
  geo.setIndex(triangles)
  geo.computeVertexNormals()
  const mat = stock('linen', 0xfff6ec, .36).clone()
  mat.vertexColors = true
  mat.side = DoubleSide
  const quilt = new Mesh(geo, mat)
  quilt.name = 'The seven gables · turned-back quilt'
  quilt.castShadow = quilt.receiveShadow = true
  d.s.live.add(quilt)
  if (d.v.beat !== 'groan') return
  live.setUsage(DynamicDrawUsage)
  // Allow the edge under the next boy to follow without a vertical step.
  d.after(p => {
    const progress = folds.map((_, i) => castOff(p, i))
    for (let i = 0; i <= cols; i++) {
      const u = i / 32 - .5, l = Math.max(0, Math.min(6, Math.floor(u)))
      const r = Math.min(6, l + 1), w = mix(progress[l], progress[r], ease(u, l, l + 1))
      for (let j = 0; j <= rows; j++) {
        const k = (j * (cols + 1) + i) * 3
        for (let axis = k; axis < k + 3; axis++) live.array[axis] = mix(flat[axis], thrown[axis], w)
      }
    }
    live.needsUpdate = true
    geo.computeVertexNormals()
    geo.computeBoundingSphere()
  })
}
