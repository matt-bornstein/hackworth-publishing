import {
  BufferAttribute, BufferGeometry, Color, DoubleSide, DynamicDrawUsage, Group, Matrix4, Mesh,
  MeshPhysicalMaterial, Sphere, type Object3D, type SkinnedMesh, type Vector3,
} from 'three'
import type { PortraitFit } from '../portrait'
import { bell, blend, clamp, ease, fade, mix, Piece, sides, tau, v } from '../fitting/pattern'
import { finish, gilt, latten, rigid, stitch } from './loom'
import type { DressState } from './sittings'

const { sin, cos, PI, abs, max, min } = Math

// Stations on Montresor's pattern. The armholes open immediately below
// the yoke. Keep the front sections INSIDE the arms: even when drawn shut
// he can hold the flambeau and reach his tools without tearing the cloth.
// y, half breadth, front, rear (mm), two openings and two sides of the slit
// (radians). The front edges lap at the sternum and part below the knees.
const draft = [
  [1517, 116, 134,  75, .281,  .281, 1.41, 1.41],
  [1501, 164, 138, 118, .206,  .206, 1.32, 1.32],
  [1454, 208, 169, 144, .123,  .123,  .421, 2.29],
  [1423, 215, 175, 148, .173,  .043,  .359, 2.19],
  [1361, 226, 183, 153, .234, -.061,  .366, 2.07],
  [1267, 209, 178, 158, .287, -.093,  .381, 2.09],
  [1178, 199, 163, 156, .535, -.091,  .791, 2.15],
  [1064, 200, 166, 151, .563, -.083,  .849, 2.19],
  [ 953, 214, 174, 158, .585, -.081,  .856, 2.23],
  [ 869, 217, 187, 163, .614, -.071,  .896, 2.18],
  [ 758, 236, 196, 183, .728, -.039, 1.065, 1.99],
  [ 611, 257, 218, 209, .965,  .039, 1.39, 1.39],
  [ 481, 279, 244, 237, .995,  .151, 1.44, 1.44],
  [ 353, 302, 264, 262, 1.03,  .237, 1.48, 1.48],
  [ 249, 319, 282, 279, 1.07,  .338, 1.51, 1.51],
]
const steps = 5, rows = (draft.length - 1) * steps, rim = 7
const stations = Array.from({ length: rows + 1 }, (_, j) => {
  const i = min(draft.length - 2, Math.floor(j / steps)), t = j / steps - i
  const [y, x, front, back, free, shut, inner, outer] =
    draft[i].map((value, k) => mix(value, draft[i + 1][k], k ? mix(t, ease(0, 1, t), .37) : t))
  const low = ease(1020, 249, y)
  return { y: y / 1000, x: x / 1000, front: front / 1000, back: back / 1000, free, shut, inner, outer, low,
    weight: ease(1011, 1045, y), high: ease(1045, 1178, y), lap: ease(1150, 874, y) }
})

const breadth = 21, back = 43, perHalf = (breadth + 2 + back) * (rows + 1)
const pieces = sides.flatMap((side, i) => [true, false].map(front => ({
  side, front, columns: front ? breadth : back,
  offset: i * perHalf + (front ? 0 : (breadth + 1) * (rows + 1)),
})))
const edges: number[][] = []
for (const { front, columns, offset } of pieces) {
  const at = (x: number, y: number) => offset + y * (columns + 1) + x
  if (front) edges.push(stations.map((_, j) => at(0, j)))
  edges.push(Array.from({ length: steps * 10 + 1 }, (_, j) => at(front ? columns : 0, steps + j)))
  for (const y of [0, rows]) edges.push(Array.from({ length: columns + 1 }, (_, x) => at(x, y)))
}

// The topology, grain and wear are fixed. Only position and normal are
// private streaming buffers on a live actor. No simulation history.
function sheet(f: PortraitFit, into: Group, name: string, layer: 'outer' | 'silk' | 'binding') {
  const index: number[] = [], colors: number[] = [], tex: number[] = []
  function patch(width: number, height: number, color: (x: number, y: number) => Color) {
    const start = colors.length / 3
    for (let y = 0; y <= height; y++) for (let x = 0; x <= width; x++) {
      const c = color(x, y)
      colors.push(c.r, c.g, c.b)
      const i = start + y * (width + 1) + x
      if (x && y) index.push(i - width - 2, i - width - 1, i - 1, i - 1, i - width - 1, i)
    }
  }
  const cord = layer === 'binding', lining = layer === 'silk'
  if (cord) {
    for (const e of edges) patch(rim, e.length - 1, (x, y) => {
      tex.push(.016 * x / rim, y * .014)
      return fade(x === 3 ? 0x986847 : 0x4c3135, .85 + .15 * cos(y + x * 3))
    })
  } else {
    for (const { front, columns, side } of pieces) patch(columns, rows, (i, j) => {
      const { y, low } = stations[j], u = i / columns
      tex.push((front ? 0 : .247) + i * .0124, (y - .249) / 1.2)
      const rub = .065 * ease(.92, 1, low + .032 * sin(19 * u + side)) * (.61 + .29 * cos(29 * u))
      const seam = front && i < 2
      const ground = seam ? (i ? 0x502737 : 0x74303c) : lining ? 0x81263a : 0x302e36
      const folds = .88 + .095 * sin(i + 9 * low) + .062 * sin(17 * u - 9 * y)
      return blend(fade(ground, folds), 0x967455, rub)
    })
  }
  const geometry = new BufferGeometry()
  geometry.setIndex(index)
  geometry.setAttribute('uv', new BufferAttribute(new Float32Array(tex), 2))
  geometry.setAttribute('color', new BufferAttribute(new Float32Array(colors), 3))
  for (const a of ['position', 'normal']) geometry.setAttribute(a,
    new BufferAttribute(new Float32Array(colors.length), 3).setUsage(DynamicDrawUsage))
  geometry.boundingSphere = new Sphere(v(0, .9), 1.16)
  const mat = new MeshPhysicalMaterial({ name, side: DoubleSide, vertexColors: true,
    ...finish(f, lining ? 'damask' : cord ? 'satin' : 'cloth', lining ? .28 : .69) })
  const m = new Mesh(geometry, mat)
  m.name = name
  m.castShadow = m.receiveShadow = true
  into.add(m)
}

function collar(f: PortraitFit, group: Group) {
  const roll = new Piece(), hook = new Piece()
  const at = (a: number, t: number, lift = 0) => {
    const r = .104 + .092 * t + lift + .003 * cos(7 * a + 2 * t)
    const p = v(r * sin(a), 1.538 - .032 * cos(a) - t * (.082 - .018 * cos(a)),
      .023 + (.099 + .052 * t + lift) * cos(a))
    return { p, bind: 'chest' }
  }
  for (const k of sides) {
    const fold = (u: number, t: number, lift = 0) => at(k * mix(.228, PI, u), t, lift)
    roll.patch(48, 12, (u, t) => [fold(u, t), fade(t < .16 ? 0x65293b : 0x39343b, .84 + .11 * sin(t * PI))])
    for (const t of [0, 1]) roll.cord(0x4f3238, 2.76, u => fold(u, t), 48)
    roll.cord(0x59343e, 2.13, t => fold(0, t), 15)
    // Two chased gilt bosses. Coordinates of the hook are local to the
    // fastening and the entire piece is set between live cloth vertices.
    const boss = v(.046 * k)
    hook.stud({ p: boss, bind: 'head' }, v(0, 0, 1), 11, latten, 5)
    for (let i = 0; i < 9; i++) {
      const a = i * tau / 9
      hook.stud({ p: boss.clone().add(v(.007 * sin(a), .007 * cos(a), .004)), bind: 'head' },
        v(0, 0, 1), 1.59, gilt, 1.4)
    }
  }
  for (let j = 0; j < 13; j++) {
    const t = j / 12, slope = -.73 * cos(PI * t)
    hook.cord(j % 2 ? gilt : latten, .89, u => {
      const x = .0053 * cos(tau * u), y = .0036 * sin(tau * u)
      return { p: v((t - .5) * .083 + x, -.018 * sin(PI * t) + x * slope + (j % 2 ? y : 0),
        .006 + .008 * sin(PI * t) + (j % 2 ? 0 : y)), bind: 'head' }
    }, 14, 5)
  }
  rigid(group, 'Cloak clasp', hook, finish(f, 'filigree'))
  stitch(f, 'Turned riding collar', roll, finish(f, 'cloth', .37))
}

const outside = 'Charcoal broadcloth', inside = 'Wine damask lining', binding = 'Corded cloak edges'

// At each height use the support plane of the articulated lower body.
// A parabolic continuation of the sphere profile (r - dy²/2r) keeps
// the sweep smooth just above a bent knee and below a lifted heel.
function lowerBody(face: SkinnedMesh) {
  const legs = ['R', 'L'].map(s => {
    const bone = (key: string) => face.skeleton.getBoneByName(key + s)!
    return { thigh: bone('thigh'), calf: bone('calf'), foot: bone('foot') }
  })
  const cushions = Array.from({ length: 36 }, () => ({ at: v(), r: 0 }))
  const hip = v(), knee = v(), heel = v(), toe = v()
  let n = 0
  function span(a: Vector3, b: Vector3, size: number, end: number, count: number) {
    for (let j = 0; j < count; j++) {
      const cushion = cushions[n++]
      cushion.at.lerpVectors(a, b, j / (count - 1))
      cushion.r = mix(size, end, j / (count - 1))
    }
  }
  function place(inverse: Matrix4) {
    n = 0
    for (const leg of legs) {
      leg.thigh.getWorldPosition(hip).applyMatrix4(inverse)
      leg.calf.getWorldPosition(knee).applyMatrix4(inverse)
      leg.foot.getWorldPosition(heel).applyMatrix4(inverse)
      toe.set(0, -.037, .162).applyMatrix4(leg.foot.matrixWorld).applyMatrix4(inverse)
      // The breeches merge into one seat at the hip instead of retaining
      // the entire diameter of both thighs up to the waistband.
      hip.x *= .77
      span(hip, knee, .111, .084, 7)
      span(knee, heel, .083, .073, 7)
      span(heel, toe, .094, .069, 4)
    }
  }
  function support(p: Vector3, direction: Vector3, roll: number, strength: number) {
    const scale = 1 / Math.sqrt(max(1e-9, direction.x ** 2 + direction.z ** 2))
    const x = direction.x * scale, z = direction.z * scale
    let lift = 0
    for (let i = 0; i < n; i++) {
      const { at, r } = cushions[i]
      const dy = p.y - at.y
      if (abs(dy) > .47) continue
      const h = r + roll - dy * dy / (2 * r)
      lift = max(lift, (at.x - p.x) * x + (at.z - p.z) * z + h)
    }
    p.x += x * lift * strength
    p.z += z * lift * strength
  }
  return { place, support }
}

/** Chest and pelvis carry the cloak. Below each hip the cloth hangs
 * independently, riding over the advancing knee or gathering clear of
 * the stones when he sits or kneels. Work in actor metres throughout. */
export function drape(face: SkinnedMesh, coat: SkinnedMesh, group: Object3D, privateFit = true) {
  const root = face.parent!, { bones, boneInverses } = face.skeleton
  const bind = (name: string) => {
    const m = group.getObjectByName(name) as Mesh
    if (privateFit) {
      const own = m.geometry = m.geometry.clone()
      const skin = face.material as MeshPhysicalMaterial
      skin.addEventListener('dispose', () => own.dispose())
    }
    return m.geometry
  }
  const outer = bind(outside), lining = bind(inside), trim = bind(binding)
  const a = outer.attributes.position, b = lining.attributes.position, c = trim.attributes.position
  const clasp = group.getObjectByName('Cloak clasp')!
  const points = [outer, lining, trim]
  const index = (name: string) => bones.findIndex(o => o.name === name)
  const waist = [index('hips'), index('waist'), index('chest')]
  const frames = waist.map(() => new Matrix4())
  const hips = bones[waist[0]]
  const legs = lowerBody(face)
  const inverse = new Matrix4(), frame = new Matrix4()
  const p = v(), q = v(), along = v(), normal = v(), across = v(), forward = v(1)
  const drape = coat.morphTargetInfluences!
  return ({ mask, cloak, swing, phase, breath, shock, damp }: DressState) => {
    root.updateWorldMatrix(true, false)
    inverse.copy(root.matrixWorld).invert()
    for (let i = 0; i < waist.length; i++) {
      const j = waist[i]
      bones[j].updateWorldMatrix(true, false)
      frames[i].multiplyMatrices(inverse, bones[j].matrixWorld).multiply(boneInverses[j])
    }
    legs.place(inverse)
    const sit = drape[0], kneel = drape[1], lowSeat = ease(.79, .57, hips.position.y)
    const gather = max(0, .781 - hips.position.y)
    for (const { offset, side, columns, front } of pieces) {
      const lap = max(sit, kneel * (side > 0 ? 1 : .28), .72 * lowSeat)
      for (let j = 0; j <= rows; j++) {
        const row = stations[j], { y, low, high, weight } = row
        // Linear skin on the fitted section, no double transforms on
        // the free-hanging length. Only three matrices per station.
        for (let d = 0; d < 16; d++) frame.elements[d] = mix(mix(
          frames[0].elements[d], frames[1].elements[d], weight), frames[2].elements[d], high)
        const tuck = kneel * ease(1.386, 1.184, y)
        const fall = max(row.lap * lap, tuck * (side > 0 ? 1 : .49))
        const wrist = sit * ease(1.28, 1.19, y) * ease(1.02, 1.087, y)
        // A raised left elbow concertinas the upper facing against his
        // sternum while he slips on the mask. Let the tuck out as his
        // fingers return to the fastening.
        const tuckIn = side === 1 && front ? (1 - ease(0, .53, cloak)) *
          (.81 + .19 * mask) * ease(1.159, 1.247, y) * ease(1.513, 1.436, y) : 0
        const free = mix(row.free, row.shut, clamp(cloak)) * (1 - .63 * tuckIn)
        const open = mix(mix(free, 1.371 + .094 * tuck, fall), .138, wrist)
        const opening = mix(row.inner, 1.732, fall) * (1 - .58 * tuckIn)
        const vent = front ? mix(opening, .305, wrist) : mix(row.outer, max(row.outer, 1.732), fall)
        const flex = swing * low * (.046 + .014 * sin(6 * y + phase * 3.5)) * (1 - .34 * damp)
        const weightShift = ease(1.12, .78, y)
        const support = ease(1.058 + .213 * lowSeat, .867 + .255 * lowSeat, y)
        const pull = .0036 * breath * bell(y, 1.34, .161) + .0037 * shock * sin(phase * 9 + 7 * y) * low
        for (let i = 0; i <= columns; i++) {
          const u = i / columns, angle = front ? mix(open, vent, u) : mix(vent, PI, u)
          const theta = side * angle, x = sin(theta), z = cos(theta)
          const dart = sin(16 * theta + 3.1 * y + .78 * sin(4 * theta - low))
          const fold = (.0043 + .013 * low) * (dart + .42 * sin(27 * theta + y * 6.2))
          const edge = front ? 1 - ease(0, .241, u) : 0
          const lapel = edge * (.008 * (1 + side) + .009 * (1 - cloak) + .0044 * sin(16 * y)) *
            (1 - ease(1.42, 1.503, y)) * (1 - .51 * tuckIn)
          const width = row.x + fold + lowSeat * .067 * weightShift + lapel
          const depth = (row.front + row.back) * .5 + fold + lapel + pull
          p.set(width * x, y, .5 * (row.front - row.back) + depth * z).applyMatrix4(frame)
          p.x += flex
          p.y += low * (gather + .0082 * cos(7 * theta) + .0064 * sin(19 * theta - low) + edge * .05)
          p.y += .057 * fall * bell(y, .98, .163)
          p.z += .024 * swing * sin(theta + y * 2) * low - sit * .178 * weightShift * ease(0, -.86, z)
          normal.set(x, .23 * ease(1.33, 1.52, y), z).transformDirection(frame)
          if (support) legs.support(p, normal, .009 + .53 * fold, support)
          const id = offset + j * (columns + 1) + i
          a.setXYZ(id, p.x, p.y, p.z)
          q.copy(p).addScaledVector(normal, -.0042)
          b.setXYZ(id, q.x, q.y, q.z)
        }
      }
    }
    // Roll the return around the openings, slit edges and bottom hem.
    let vertex = 0
    for (const edge of edges) for (let j = 0; j < edge.length; j++) {
      along.fromBufferAttribute(a, edge[min(j + 1, edge.length - 1)])
        .sub(q.fromBufferAttribute(a, edge[max(0, j - 1)])).normalize()
      p.fromBufferAttribute(a, edge[j])
      normal.copy(p).sub(q.fromBufferAttribute(b, edge[j])).normalize()
      p.lerp(q, .5)
      across.crossVectors(along, normal).normalize()
      for (let n = 0; n <= rim; n++) {
        q.copy(p).addScaledVector(normal, .0035 * cos(tau * n / rim))
          .addScaledVector(across, .0035 * sin(tau * n / rim))
        c.setXYZ(vertex++, q.x, q.y, q.z)
      }
    }
    const hook = 2 * steps * (breadth + 1) + 1
    p.fromBufferAttribute(a, hook)
    q.fromBufferAttribute(a, hook + perHalf)
    clasp.position.copy(p).lerp(q, .5)
    clasp.scale.x = p.distanceTo(q) / .092
    clasp.quaternion.setFromUnitVectors(forward, q.sub(p).normalize())
    for (const g of points) {
      g.attributes.position.needsUpdate = true
      g.computeVertexNormals()
    }
  }
}

export function roquelaire(f: PortraitFit) {
  const group = new Group()
  group.name = 'Roquelaire'
  f.face.parent!.getObjectByName('Fittings')!.add(group)
  sheet(f, group, outside, 'outer')
  sheet(f, group, inside, 'silk')
  sheet(f, group, binding, 'binding')
  collar(f, group)
  drape(f.face, f.fabric, group, false)({ mask: 0, cloak: 0, swing: 0, breath: 0, shock: 0, phase: 0, damp: 0 })
}
