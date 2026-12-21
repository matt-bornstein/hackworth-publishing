import {
  Color, Euler, Group, InstancedMesh, LOD, Matrix4, Mesh, Quaternion, Vector3,
  type BufferGeometry, type MeshStandardMaterial,
} from 'three'
import { pi } from '../../../furniture/workshop'
import type { Rect, Stage } from '../../../world/stage'
import { group, random } from '../../../world/workshop'
import { boneWall, relic } from '../crypt-stock'
import { at, clamp, ease, mix } from '../phrasing'
import { impression } from '../relics/bones'
import { distances, impress, type Detail } from '../relics/carving'
import { efflorescence } from './age'
import type { Finishes } from './finishes'

const { floor, max, min, sin } = Math
// The last low rank is swept towards the aisle, clearing the working
// strip in front of the two stacks. Montresor later sits on this bank.
const sweep = .94
const mark = (x: number, y: number, z: number, roll = 0, yaw = 0, tilt = 0) => ({
  p: new Vector3(x, y, z),
  q: new Quaternion().setFromEuler(new Euler(roll, yaw, tilt, 'YXZ')),
})
type Mark = ReturnType<typeof mark>
type Slot = { mesh: InstancedMesh, i: number }
type Deposit = {
  geometry: BufferGeometry, home: Mark, scale: Vector3, slots: Slot[], cell: LOD, inner: boolean,
}

// No old limestone lining on the fourth side. Weave a second, close bed
// of transverse shins behind the skulls and end-on bones instead. Leave
// some real chinks, but no long slit showing a fresh white mortar joint.
function innerRank(plan: Group) {
  const levels = distances(plan, 0, 1.05, .221, 2.36, 6.12)
  const frames: Matrix4[] = [], colors: Color[] = [], rng = random(1514)
  for (let j = 0; j < 62; j++) for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * .295 + (j % 2 - .5) * .11
    const y = .03 + j * .0335 + .004 * (rng() - .5)
    const turn = pi * ((i + j) % 2) + .03 * (rng() - .5)
    const { p, q } = mark(x, y - 1.05, j % 2 ? -.013 : .016, .082 * (rng() - .5), turn, .055 * (rng() - .5))
    frames.push(new Matrix4().compose(p, q, new Vector3(.967, .95, .866)))
    colors.push(new Color(0xe7d8bc).multiplyScalar(.41 + rng() * .22))
  }
  levels.forEach((target, i) => impress(target, impression('tibia', 0, i as Detail), frames, colors))
  return levels[0].parent
}

/** Use the ossuary artist's arrangement as the *destination* of the
 * scattered bones. Take only the deposits, never the architectural
 * backing: the new eleven courses are the backing on this side. Tie all
 * LODs to a single pose by their original placement, not by draw order
 * (distant skulls are batched differently). */
function recover(root: Group, finish: Finishes) {
  const plan = new Group(), cells: LOD[] = []
  boneWall(plan, 0, -.074, .188, 0, 1.235, 2.214, 714)
  const inner = innerRank(plan)
  plan.updateMatrixWorld()
  plan.traverse(o => { if (o instanceof LOD) cells.push(o) })
  const deposits: Deposit[] = [], matrix = new Matrix4(), draws: InstancedMesh[] = []
  const anchors = cells.map(cell => {
    const parts = new Map<string, Deposit>()
    cell.traverse(o => {
      if (!(o instanceof InstancedMesh)) return
      draws.push(o)
      o.material = finish.cortex(o.material as MeshStandardMaterial)
      for (let i = 0; i < o.count; i++) {
        o.getMatrixAt(i, matrix)
        matrix.premultiply(o.matrixWorld)
        const id = matrix.elements.slice(12, 15).join()
        let bone = parts.get(id)
        if (!bone) {
          const home = mark(0, 0, 0), scale = new Vector3()
          matrix.decompose(home.p, home.q, scale)
          // Shorten the end-on ranks to admit the cross-bones. Stagger
          // the shafts so the hollows do not line up through the depth.
          if (cell !== inner) {
            const { x, y } = o.geometry.boundingBox!.getSize(new Vector3())
            if (x > .38) {
              home.p.y += clamp((home.p.z - .36) * .212, -.018, .018)
              if (home.p.z < .31) home.p.z += .019
            } else if (x > .26 && y < .14) {
              home.p.z = .395
              scale.x *= .89
            }
          }
          bone = { geometry: o.geometry, home, scale, slots: [], cell, inner: cell === inner }
          parts.set(id, bone)
          deposits.push(bone)
        }
        bone.slots.push({ mesh: o, i })
      }
    })
    const at = cell.getWorldPosition(new Vector3())
    root.add(cell)
    return { cell, at }
  })
  return { deposits, anchors, draws }
}

// Lay the top of the eventual wall down first. The material that is now
// on the outside of the heap will be the foundation of the new rampart.
function heap() {
  const rand = random(2895), wiggle = (d: number) => d * (rand() - .5)
  let heads = 0, long = 0, short = 0, ribs = 0, ties = 0

  function scatter(i: number, wide: boolean) {
    const n = wide ? 10 : 14
    return mark(-1.986 + wiggle(wide ? .095 : .27),
      (wide ? .548 : .349) + floor(i / n) * (wide ? .062 : .051) + wiggle(.027),
      .568 + (i % n) * (.89 / n) + wiggle(.073),
      rand() * pi, (i % 2) * pi + wiggle(.87), wiggle(.24))
  }
  function stations(geometry: BufferGeometry, inner: boolean): [Mark, Mark?] {
    if (inner) {
      const i = ties++
      const aside = mark(-2.305 + i % 9 * .07, .029 + floor(i / 36) * .049,
        .682 + floor(i % 36 / 9) * .299, rand() * pi, pi / 2 + wiggle(.09), wiggle(.066))
      if (i < 116) return [aside]
      const j = i - 116
      if (j < 64) return [
        mark(-1.602 + j % 4 * .294 + wiggle(.026), .032 + floor(j / 4) * .055,
          .639 + wiggle(.025), rand() * pi, pi * (j % 2), wiggle(.148)), aside,
      ]
      if (j < 96) return [
        mark(-.432, .031 + floor((j - 64) / 2) * .056, j % 2 ? .454 : .165,
          rand() * pi, pi / 2 + wiggle(.04), wiggle(.151)), aside,
      ]
      return [mark(-1.617 + j % 4 * .294, .523 + floor((j - 96) / 4) * .053,
        .709 + wiggle(.071), rand() * pi, pi * (j % 2) + wiggle(.36), wiggle(.089)), aside]
    }
    if (!geometry.boundingBox) geometry.computeBoundingBox()
    const size = geometry.boundingBox!.getSize(new Vector3())
    if (size.y > .14) {
      const i = heads++, yaw = wiggle(2.54)
      if (i < 5) return [mark(-1.731 + i * .181, .105, 1.17 + wiggle(.095), wiggle(.56), yaw, wiggle(.48))]
      if (i < 10) return [mark(-2.18 + (i - 5) * .226, .108, 1.52 + wiggle(.142), wiggle(1.27), yaw, wiggle(1.46))]
      const j = i - 10, front = j >= 6
      return [
        mark(-1.685 + (j % 6) * .186, front ? .987 : 1.16, (front ? .435 : .157) + wiggle(.087),
          wiggle(.51), yaw, wiggle(.46)),
        mark(-2.116 + (j % 2) * .233, 1.041 - .055 * (j % 3), .592 + floor(j / 2) * .173,
          wiggle(.83), yaw + .96, wiggle(1.34)),
      ]
    }
    if (size.x > .38) {
      const i = long++, turn = i % 2 * pi + wiggle(.17)
      if (i < 14) return [mark(i % 2 ? -1.11 : -1.49, .336 + floor(i / 7) * .074,
        .629 + (i % 7) * .071, pi / 2 + wiggle(.64), turn, wiggle(.066))]
      // A sloping face obscures the two nearer columns, then folds back
      // over the stones themselves. Ends alternate in the untidy stack.
      const j = i - 14, x = -1.517 + j % 3 * .395 + wiggle(.04), layer = floor(j / 3)
      const z = layer < 12 ? .601 + .019 * sin(layer) : .065 + ((layer - 12) % 6) * .084
      const y = layer < 12 ? .044 + layer * .073 : (z < .27 ? 1.08 : .91) + floor((layer - 12) / 6) * .071
      return [mark(x, y + wiggle(.023), z, rand() * pi, turn, wiggle(.142)), scatter(j, true)]
    }
    if (size.x > .26) {
      const i = short++, turn = pi * (i % 2) + wiggle(.26)
      if (i < 60) return [mark((i % 2 ? -1.147 : -1.445) + wiggle(.038),
        .034 + floor(i / 12) * .058, .646 + floor(i % 12 / 2) * .083 + wiggle(.017),
        rand() * pi, turn, wiggle(.08))]
      const j = i - 60
      if (j < 30) return [mark(j < 6 ? -.461 : -.49, .034 + .061 * floor(j / 2),
        j % 2 ? .41 : .155, rand() * pi, pi / 2 + wiggle(.13), wiggle(.114)), scatter(j, false)]
      if (j < 60) return [mark(-1.61 + j % 4 * .298, .553 + .062 * floor((j - 30) / 4),
        .645 + wiggle(.065), rand() * pi, turn, wiggle(.224)), scatter(j, false)]
      if (j < 75) return [mark(-1.951, .245 + floor((j - 60) / 5) * .049,
        .171 + j % 5 * .071, rand() * pi, turn, wiggle(.227)), scatter(j, false)]
      const k = j - 75
      return [mark(-2.15 + k % 3 * .148, .186 + .057 * floor(k / 9), .651 + floor(k % 9 / 3) * .301,
        rand() * pi, pi / 2 + wiggle(.71), wiggle(.133)),
        mark(-2.207, .349 + .062 * floor(k / 9), .611 + (k % 9) * .097, rand() * pi, wiggle(.26))]
    }
    const i = ribs++
    return [mark(-1.745 + i % 5 * .233, .115 + .184 * floor(i / 5), .693,
      1.23 + wiggle(1.66), wiggle(.51), wiggle(1.18)), scatter(i, false)]
  }
  return stations
}

type Place = (position: Vector3, rotation: Quaternion) => void

// A tilted jaw or condyle can sit several centimetres below its nominal
// half-height. Fit the bottom course to the flagstones at both ends.
function ground(geometry: BufferGeometry, scale: Vector3, at: Mark) {
  if (at.p.y > .148) return
  const up = new Vector3(0, 1, 0).applyQuaternion(at.q.clone().invert()).multiply(scale)
  const point = new Vector3(), vertices = geometry.attributes.position
  let low = Infinity
  for (let i = 0; i < vertices.count; i++) low = min(low, point.fromBufferAttribute(vertices, i).dot(up))
  if (at.p.y + low < .01) at.p.y = .001 - low
}

// The first bone comes away in the hand. These are the three measured
// wrist marks in the wall script; the other bones tumble away below it.
function firstLoad(root: Group, finish: Finishes) {
  const hand = group(root), bone = relic(hand, 'femur', 3)
  hand.name = 'First bone lifted clear'
  bone.position.set(0, .012, -.012)
  bone.traverse(o => { if (o instanceof Mesh) o.material = finish.cortex(o.material) })
  const lift = at(75, 'pile of bones'), cast = at(75, 'Throwing'), free = at(75, 'uncovered')
  return (p: number, uncover: number, rampart: number) => {
    const lifting = uncover > 0 && uncover < 1
    const pull = lifting ? ease(p, lift, cast) : uncover
    const swing = lifting ? ease(p, cast, free) : uncover
    const drop = clamp((uncover - .807) / .193), returnToWall = ease(rampart, .08, .151)
    const x = mix(mix(-1.077, -1.232, pull), -.771, swing)
    const y = mix(mix(.532, .58, pull), .659, swing)
    const z = mix(mix(.891, .823, pull), 1.05, swing)
    hand.position.set(
      mix(mix(x, -1.55, drop), -.813, returnToWall),
      mix(mix(y, .039, drop * drop), .142, returnToWall) + .364 * sin(pi * returnToWall),
      mix(mix(z, 1.832, drop), .458, returnToWall))
    hand.rotation.set(.14 * pull + 2 * pi * drop, -.51 + .766 * swing - .19 * returnToWall,
      .25 * pull - .37 * swing + .12 * drop)
  }
}

export function mound(s: Stage, finish: Finishes) {
  const root = group(s.live), bench = group(root, -1.26, .54, .85)
  root.name = 'The displaced fourth wall · heap and rampart'
  bench.name = 'Mound of bones · seat'
  const { deposits, anchors, draws } = recover(root, finish)
  const stations = heap(), rand = random(7381)
  const poses: ((uncover: number, rampart: number) => void)[] = []
  const frame = new Matrix4(), p = new Vector3(), q = new Quaternion(), local = new Vector3()
  const work: Rect = [0, 0, 0, 0], scatter: Rect = [0, 0, 0, 0]
  const built: Rect = [0, 0, 0, 0]
  s.walls.push(work, scatter, built)

  function track(from: Mark, thrown: Mark | undefined, home: Mark, place: Place) {
    if (!thrown && from.p.x > -1.75 && from.p.z < 1.3) {
      const { x, y, z } = from.p
      thrown = { p:new Vector3(x,y,z+sweep), q:from.q }
    }
    const start = .634 * clamp(1 - from.p.y / 1.22) + .122 * rand()
    const placed = min(1, .091 + .857 * home.p.y / 2.1 + .042 * rand())
    const flight = .062 + rand() * .023, spin = (rand() - .5) * 5
    poses.push((uncover, rampart) => {
      p.copy(from.p)
      q.copy(from.q)
      if (thrown) {
        const u = clamp((uncover - start) / .211)
        p.lerp(thrown.p, u)
        p.y += u * (1 - u) * 1.07
        p.z += .235 * sin(pi * u)
        q.slerp(thrown.q, u)
        q.multiply(tumble.setFromAxisAngle(roll, spin * sin(pi * u)))
      }
      const v = clamp(1 - (placed - rampart) / flight)
      if (v > 0) {
        const carry = max(p.y, home.p.y) + .144
        p.x = mix(p.x, home.p.x, ease(v, .127, .865))
        p.y = mix(mix(p.y, carry, ease(v, 0, .538)), home.p.y, ease(v, .6, 1))
        p.z = mix(p.z, home.p.z, ease(v, .435, 1)) + .19 * sin(pi * v)
        q.slerp(home.q, ease(v, .03, .827))
      }
      place(p, q)
    })
  }

  const roll = new Vector3(0, 0, 1), tumble = new Quaternion()
  deposits.sort((a, b) => b.home.p.y - a.home.p.y)
  for (const { geometry, home, scale, slots, cell, inner } of deposits) {
    const [from, thrown] = stations(geometry, inner)
    ground(geometry, scale, from)
    if (thrown) ground(geometry, scale, thrown)
    ground(geometry, scale, home)
    track(from, thrown, home, (p, q) => {
      frame.compose(local.subVectors(p, cell.position), q, scale)
      for (const slot of slots) slot.mesh.setMatrixAt(slot.i, frame)
    })
  }

  // The actual bearing is the paired femoral heads. The upper surface
  // below Montresor's hips is at .54 m, including when the stores empty.
  function loose(kind: Parameters<typeof relic>[1], at: Mark, home: Mark, seed: number, cast?: Mark) {
    const piece = relic(bench, kind, seed)
    piece.traverse(o => {
      if (o instanceof Mesh) o.material = finish.cortex(o.material)
    })
    track(at, cast, home, (p, q) => {
      piece.position.subVectors(p, bench.position)
      piece.quaternion.copy(q)
    })
  }
  loose('femur', mark(-1.085, .494, .85, pi), mark(-.82, .045, .29, 1.63, .1), 0)
  loose('femur', mark(-1.436, .494, .767, pi, pi), mark(-.814, .048, .411, 1.46, pi), 1)
  loose('femur', mark(-1.398, .482, .936, 1.47), mark(-.833, .109, .37, 1.31, -.103), 2)
  loose('femur', mark(-1.149, .48, 1.026, 4.5), mark(-.829, .12, .272, 1.6, .081), 3)
  loose('skull', mark(-1.019, .728, .737, .132, .43, -.37), mark(-.822, .25, .357, .186, -.38, .04),
    2, mark(-1.934, .114, 1.786, .062, 1.26, .88))
  loose('rib', mark(-.856, .935, .638, 1.71, .19, -.56), mark(-.814, .093, .487, .474, -.171, .36),
    3, mark(-2.151, .043, 1.682, .426, .488))

  const bloom = efflorescence(root, deposits), leading = firstLoad(root, finish)
  let oldUncover = -1, oldRampart = -1
  return (paragraph: number, uncover: number, rampart: number, years: number) => {
    leading(paragraph, uncover, rampart)
    bloom(years * rampart)
    if (uncover === oldUncover && rampart === oldRampart) return
    oldUncover = uncover
    oldRampart = rampart
    bench.position.z = .85+sweep*ease(uncover,.39,.87)
    for (const { cell, at } of anchors) cell.position.set(
      mix(-1.391 - .383 * uncover, at.x, rampart), mix(.521, at.y, rampart), mix(.742, at.z, rampart))
    for (const place of poses) place(uncover, rampart)
    for (const mesh of draws) {
      mesh.instanceMatrix.needsUpdate = true
      mesh.boundingSphere = mesh.boundingBox = null
    }
    if (rampart >= 1) {
      work.fill(-1000)
      scatter.fill(-1000)
    } else {
      work[0] = -1.73; work[1] = -.856
      work[2] = .559+sweep*ease(uncover,.79,1)
      work[3] = 1.28+sweep*ease(uncover,.19,.43)
      scatter[0] = -2.348; scatter[1] = -1.7; scatter[2] = .49; scatter[3] = 1.647
    }
    if (rampart > 0) {
      built[0] = -1.056; built[1] = .645; built[2] = .18; built[3] = .547
    } else built.fill(-1000)
  }
}
