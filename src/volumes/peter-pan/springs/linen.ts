import {
  BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Float32BufferAttribute, Mesh,
  Sphere, type Vector3,
} from 'three'
import type { Stage } from '../../../world/stage'
import { clamp, ease, mix, vec, type Performer } from '../direction'
import { pinch } from '../lessons/articles'
import { stock } from '../materials'
import { eyes } from './company'

const { abs, cos, max, PI, sign, sin } = Math

// Keep the weave in cloth space. Only the points and lighting normals
// change; the blue running stitch and tawny cross-stripe travel with them.
function cloth(s: Stage, name: string, nx: number, ny: number, metres: number, tint = 0xffffff) {
  const g = new BufferGeometry(), count = (nx + 1) * (ny + 1)
  const pos = new Float32BufferAttribute(new Float32Array(count * 3), 3).setUsage(DynamicDrawUsage)
  const uv = new Float32BufferAttribute(new Float32Array(count * 2), 2)
  const colour = new Float32BufferAttribute(new Float32Array(count * 3), 3)
  const indices: number[] = []
  for (let y = 0; y <= ny; y++) for (let x = 0; x <= nx; x++) {
    const i = x + y * (nx + 1)
    uv.setXY(i, x / nx, y / ny)
    colour.setXYZ(i, 1, 1, 1)
    if (x < nx && y < ny) indices.push(i, i + 1, i + nx + 1, i + nx + 1, i + 1, i + nx + 2)
  }
  g.setAttribute('position', pos)
  g.setAttribute('uv', uv)
  g.setAttribute('color', colour)
  g.setIndex(indices)
  const material = stock('linen', tint, metres).clone()
  material.side = DoubleSide
  material.vertexColors = true
  const surface = new Mesh(g, material)
  surface.castShadow = surface.receiveShadow = true
  surface.name = name
  s.live.add(surface)
  return { g, pos, colour, uv, finish() {
    pos.needsUpdate = true
    g.computeVertexNormals()
  } }
}

/** Small round sewn edges, also used for the strand through the steel
 * needle. The axis at each station is transported along the piece, not
 * from the previous frame. This keeps the twist on a rewound loose thread. */
export function cord(s: Stage, name: string, n: number, radius: number, tint: number) {
  const sides = 9, { pos, g, uv, finish } = cloth(s, name, sides, n, .041, tint)
  const path = Array.from({ length: n + 1 }, () => vec(0, 0, 0))
  const x = vec(1, 0, 0), y = vec(0, 1, 0), axis = vec(0, 0, 1)
  for (let j = 0; j <= n; j++) for (let i = 0; i <= sides; i++)
    uv.setXY(j * (sides + 1) + i, 2 * PI * radius * i / sides, j * radius * 3)
  return (at: (q: Vector3, i: number, u: number) => void) => {
    path.forEach((p, i) => at(p, i, i / n))
    y.set(0, 1, 0)
    for (const [j, p] of path.entries()) {
      axis.subVectors(path[Math.min(j + 1, n)], path[max(0, j - 1)]).normalize()
      if (abs(y.dot(axis)) > .998) y.set(0, 0, 1)
      x.crossVectors(y, axis).normalize()
      y.crossVectors(axis, x).normalize()
      for (let i = 0; i <= sides; i++) {
        const a = 2 * PI * i / sides
        const r = radius * (1 - .104 * sin(a * 3 - j * 1.84))
        const u = r * cos(a), v = r * sin(a)
        pos.setXYZ(j * (sides + 1) + i, p.x + x.x * u + y.x * v,
          p.y + x.y * u + y.y * v, p.z + x.z * u + y.z * v)
      }
    }
    finish()
    g.computeBoundingSphere()
  }
}

/** Jane's separate upper sheet. A lift from the knees, the cast over two
 * heads, then the fall behind the shoulders. Its front remains open to the
 * room. The two gathers are actual vertices, not detached prop sockets. */
export function sheet(s: Stage, w: Performer, j: Performer) {
  const nx = 144, ny = 92
  const { pos, g, colour, uv, finish } = cloth(s, 'Jane · the tent of sheets', nx, ny, .45)
  g.boundingSphere = new Sphere(vec(-2.97, 1.21, 1), 1.98)
  const edge = cord(s, 'French seam · blue piping', nx, .0038, 0x64818f)
  const scallop = cord(s, 'French seam · paired feather stitch', nx * 4, .0018, 0xd79c44)
  const tints = [0xfffcf5, 0x7c9fab, 0xeac689].map(c => new Color(c))
  const fold = new Float32Array(pos.count)
  for (let a = 0; a <= nx; a++) for (let b = 0; b <= ny; b++) {
    const k = b * (nx + 1) + a, u = a / nx, v = b / ny
    const wave = 2 * PI * (u * 11 + .12 * cos(6 * v + 13 * u)) + .6 * sin(v * 13 + u * 9)
    fold[k] = .011 * sin(wave) + .006 * sin(1.91 * wave - v * 2.7) + .004 * cos(93 * u - v * 19)
    const c = tints[b === 1 || b === 5 || a === 1 || a === nx - 1 ? 1 : b === 6 ? 2 : 0]
    colour.setXYZ(k, c.r, c.g, c.b)
    uv.setXY(k, 1.57 * u, 1.44 * v)
  }

  return (lift: number, sweep: number, high: number) => {
    const girl = eyes(j), mother = eyes(w)
    const air = sin(PI * sweep), caught = ease(sweep, .09, .56)
    // The shorter child and the much taller mother lean towards each
    // other to whisper. A canopy interpolated only from the two hands
    // cuts across a moving forehead. Give each crown its own support,
    // feathering the contact towards the temples and the chignon.
    function over(eye: Vector3, x: number, z: number) {
      const depth = z - eye.z + .046
      return eye.y + .191 - 3.1 * (x - eye.x) ** 2 - (depth > 0 ? 3.9 : 2.8) * depth ** 2
    }
    // Jane raises her corner first. Wendy instinctively takes the weight
    // when the child's elbow reaches full extension.
    function end(a: Performer, child: boolean, eye: Vector3, amt: number) {
      const reach = child ? -3.41 : -2.46
      const h = eye.y + mix(.016, .143, high)
      const target = vec(reach, mix(child ? .855 : .917, h, amt),
        mix(child ? 1.33 : 1.41, eye.z + .174, amt) + .045 * sin(amt * PI))
      return a.hand(child ? 'right' : 'left', target, 1, .6, .51)
    }
    const l = end(j, true, girl, ease(lift, 0, .81))
    const r = end(w, false, mother, ease(lift, .175, 1))
    pinch(j, 'right', l, .0038, 1)
    pinch(w, 'left', r, .0038, 1)
    for (let a = 0; a <= nx; a++) {
      const f = 2 * a / nx - .5, span = clamp(f), extra = f - span, wing = 2 * abs(extra)
      const sag = sin(PI * span)
      const x = mix(l.x, r.x, span) + sign(extra) * .32 * (wing - .21 * wing ** 3)
      const y = mix(l.y, r.y, span) - (.042 - .103 * lift) * sag - .26 * wing ** 1.63
      const z = mix(l.z, r.z, span) + .033 * sag
      const crown = mix(girl.y, mother.y, ease(x, girl.x, mother.x)) + .207
      const ridge = mix(crown, crown - .42, wing ** 1.9)
      for (let b = 0; b <= ny; b++) {
        const k = b * (nx + 1) + a, v = b / ny
        const load = ease(v, 0, .12) + (1 - ease(v, 0, .12)) * (sag + wing)
        const crease = fold[k] * load
        const foldDown = .072 * sin(PI * 6.4 * v) * (1 - lift)
        const lapY = y - mix(.51, .97, lift) * v ** 1.48 + foldDown
        const lapZ = z + .19 * (1 - (1 - v) ** 6) + .048 * sin(v * 17.5) * (1 - lift)
        const fall = ease(v, .44, 1)
        const tentY = mix(mix(y, ridge, ease(v, 0, .189)), .597 + .036 * wing, fall)
        const tentZ = mix(z, .397 - .064 * wing, 1 - (1 - v) ** 2.15)
        const height = mix(lapY, tentY, sweep) + 1.19 * air * v ** .84
        const depth = mix(lapZ, tentZ, sweep) + .115 * air * sin(PI * v)
        const side = .036 * extra * sin(PI * v * 2.53) + wing * crease * .5
        const surface = max(height, over(girl, x, depth), over(mother, x, depth))
        const tension = caught * ease(v, 0, .042)
        pos.setXYZ(k, x + side, mix(height, surface, tension) + crease * (1 - fall), depth + crease * (.53 + fall))
      }
    }
    finish()
    edge((p, i) => p.fromBufferAttribute(pos, i))
    // The cord meanders between the two narrowest blue stripes. Work in
    // the cloth's own frame to carry the relief through the turnover.
    const q = vec(0, 0, 0), top = vec(0, 0, 0)
    scallop((p, i) => {
      const u = i / 4, a = Math.min(nx - 1, Math.floor(u))
      const v = 3 + 1.14 * cos(PI * i / 6), b = Math.floor(v)
      const k = a + b * (nx + 1)
      p.fromBufferAttribute(pos, k).lerp(q.fromBufferAttribute(pos, k + 1), u - a)
      top.fromBufferAttribute(pos, k + nx + 1).lerp(q.fromBufferAttribute(pos, k + nx + 2), u - a)
      p.lerp(top, v - b).addScaledVector(q.fromBufferAttribute(g.attributes.normal, k), .00128)
    })
  }
}
