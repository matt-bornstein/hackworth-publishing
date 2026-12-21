import { MeshPhysicalMaterial, Vector3, type Mesh, type SkinnedMesh } from 'three'
import { sequence, tau } from '../../../furniture/workshop'
import { clamp, ease, hold, mix, point, turn, vec, type Performer } from '../direction'
import { half, pi } from '../firsts/room'
import { pinch } from '../lessons/articles'
import { ankle } from '../lessons/room'
import { prop } from '../props'
import { bronze, flax, gold, ink, inkBlue, ivory, joint, silver, stitches, work } from '../props/bench'
import { rotation } from './family'
import { strand } from './filament'
import { angle, loose, type Night } from './night'

const { sin, cos, max, min } = Math
export const ankleMark = vec(-.488, .27, -.731)
export const workSeat = vec(-.537, 0, -.308)
export const workStand = vec(-.438, 0, -.916)

/** Find seven points on the *fitted* cord around the back of the bark
 * shoe. This rigid part of the shoe has no toe flex. Keep the coordinates
 * in ankle space so the same points work through a geometry refinement. */
function welt(a: Performer) {
  const m = a.part('Waxed welt and instep cord') as SkinnedMesh
  const { position, skinIndex } = m.geometry.attributes
  const foot = m.skeleton.bones.findIndex(b => b.name === 'footL')
  const bind = m.skeleton.boneInverses[foot], p = new Vector3()
  return sequence(7, i => {
    const aim = vec(-.004 + i * .007, -.056 - i * .0007, -.067 + .023 * (i / 6) ** 2)
    const best = aim.clone()
    let gap = Infinity
    for (let j = 0; j < position.count; ++j) {
      if (skinIndex.getX(j) !== foot) continue
      p.fromBufferAttribute(position, j).applyMatrix4(bind)
      const d = aim.distanceToSquared(p)
      if (d < gap) { best.copy(p); gap = d }
    }
    return best
  })
}

function housewife({ d }: Night) {
  const pad = prop(d.s, 'sewing')
  pad.name = 'Wendy’s housewife'
  const flap = joint(pad, 'The needle book · turning leaf', -.093, 0, .017)
  work(flap, 'Rose linen needle book · worked initials', 'cloth', m => {
    const cotton = ink(0xb56058)
    m.block(cotton, [38, 0, 0], [76, 134, 4.8], 2.4, 7)
    m.block(ivory, [38, 0, -2.63], [66, 112, 1.94], .86, 4.5)
    for (const k of [6, 70]) {
      stitches(m, flax, 24, .82, (t, lift) => [k, 116 * (t - .5), 2.3 + lift])
    }
    for (const y of [-59, 59]) stitches(m, flax, 14, .82, (t, lift) => [5 + 66 * t, y, 2.3 + lift])
    m.tube(ivory, [[13, 9, 3], [19, -9, 3], [26, 6, 3], [32, -9, 3], [39, 9, 3]], 1.2, 7)
    m.tube(ivory, [[45, -10, 3], [45, 9, 3], [56, 9, 3], [62, 1, 3], [56, -9, 3], [45, -9, 3]], 1.2, 7)
  })
  work(flap, 'Three long pins and a hook and eye', 'steel', m => {
    for (let i = 0; i < 3; i++) {
      const x = 18 + i * 11
      m.tube(silver, [[x + 3, -40, -4.1], [x, -17, -3], [x, 8, -5], [x - 1, 34, -5]], [.1, .52, .61], 8, 18)
      m.bead(i === 1 ? gold : silver, [x - 1, 35, -5], 2, 13, 7)
    }
    for (const y of [-21, 14]) m.at([58, y, -4], [half, 0, 0], () => m.hoop(bronze, [0, 0, 0], 4, .92, 17))
  })
  work(pad, 'Reels of darning cotton', 'satin', m => {
    for (const k of [-1, 1]) m.at([k * 25, -45, 10], [0, 0, half], () => {
      for (const y of [-13, 13]) m.disc(flax, [0, y, 0], 12.3, 2.4, 30)
      for (let j = 0; j < 15; j++) {
        const y = (j - 7) * 1.52
        m.hoop(k < 0 ? inkBlue : gold, [0, y, 0], 9.2 + .43 * cos(j), 1.1, 27, 7)
      }
    })
  })
  const cap = prop(d.s, 'thimble')
  const needle = prop(d.s, 'needle')
  const eye = needle.getObjectByName('eye')!
  return { pad, flap, cap, needle, eye }
}

/** The seven bites are not a cycle. They straddle the warning, the
 * denial and his very deliberate gritting of the teeth. Stop after the
 * lock stitch. The live thread shortens as it is used up. */
export function mending(r: Night, bites: readonly number[]) {
  const { d, wendy: w, peter: a, cloth } = r
  const { pad, flap, cap, needle, eye } = housewife(r)
  const silk = new MeshPhysicalMaterial({
    name: 'Saffron · buttonhole twist', color: 0xffcd6c, roughness: .47,
    sheen: .86, sheenColor: 0xf8dc9d, sheenRoughness: .31, emissive: 0x362114,
  })
  const strandToEye = strand(d.s.live, 'Thread · heel to eye', silk, 96, true)
  const tail = strand(d.s.live, 'Thread · loose end through the eye', silk, 52, true)
  const loops = sequence(bites.length, j => strand(d.s.live, `Buttonhole stitch ${j + 1}`, silk, 23, true))
  let holes: Vector3[]
  const edge = cloth.root.getObjectByName('heelL')!
  const presented = (p: number) => hold(p, 39.489, 39.656, 41.698, 41.842)
  const onRug = vec(-3.22, .604, -.81)
  const end = bites.length - 1
  const needleRest = rotation(-half, .97)
  const fabric = cloth.root.getObjectByName('The frayed edge') as Mesh
  const colour = fabric.material as MeshPhysicalMaterial
  if (d.start === 42) {
    // Once the real shadows take over, let this last wrinkle of cloth
    // disappear into them without drawing a second shadow on the rug.
    colour.transparent = true
    colour.depthWrite = fabric.castShadow = false
  }
  function stitch(p: number, t: number) {
    const hand = hold(p, 39.602, 39.683, 39.738, 39.791) + hold(p, 42.01, 42.1, 46.703, 46.758)
    const open = hold(p, 39.66, 39.768, 41.865, 41.976)
    const tuck = ease(p, 46.593, 46.703)
    const take = ease(p, 39.61, 39.739)
    const wrap = ease(p, 42.014, 42.11)
    const knee = w.at('calfL').add(vec(-.084, .064, .093))
    const carried = w.local(.171, .994, .247)
    const grip = w.at('waist', .186, -.071, .101).lerp(knee, take).lerp(carried, wrap).lerp(onRug, tuck)
    pad.visible = p >= 39.615
    pad.position.copy(grip)
    pad.rotation.set(-half * take, 0, -.15)
    flap.rotation.y = -2.912 * open
    const margin = point(pad, .062, .023, .009)
    const support = w.hand('left', margin, hand, .382, .171)
    if (p > 42.1 && p < 46.703) pad.position.add(support.sub(margin))
    cap.position.copy(point(pad, .072, -.009, .024))
    cap.quaternion.identity()
    cap.visible = needle.visible = pad.visible
    const pin = point(pad, -.017, .038, .014)
    const engaged = hold(p, 39.708, 39.767, 41.801, 41.864)
    const work = hold(p, 39.767, bites[0], 41.691, 41.801)
    ankle(a, 'L', ankleMark, presented(p), .04, .074)
    holes ??= welt(a)
    const marks = holes.map(h => point(a.part('footL'), h.x, h.y, h.z))
    const join = ease(p, 39.698, bites[0])
    const sewn = ease(p, bites[end], 41.819)
    const creases = mix(.849, .089, .534 * join + .466 * sewn)
    const onFloor = ease(p, 41.842, 42.227)
    // The unattached silhouette can move only when Wendy is holding it.
    // From the first bite onwards it follows the fitted heel. It becomes
    // an ordinary projected shadow again as Peter starts to jump.
    const contact = marks[3].clone()
    const seam = marks[end].clone().sub(marks[0])
    const bearing = turn(angle, Math.atan2(-seam.z, seam.x), join)
    const yaw = turn(bearing, angle, onFloor)
    contact.y = mix(contact.y, .012, onFloor)
    cloth.sample(0, creases, t)
    colour.opacity = 1 - ease(p, 46.802, 47.11)
    cloth.root.visible = colour.opacity > 0
    const spread = 1.27 * (1 - .17 * creases)
    const pitch = -Math.asin(clamp((contact.y - .012) / spread, 0, .39)) * join
    cloth.root.rotation.set(pitch, yaw, 0, 'YXZ')
    cloth.root.position.set(0, 0, 0)
    const aligned = contact.sub(point(edge))
    cloth.root.position.copy(loose).lerp(aligned, join)
    const press = hold(p, 39.716, bites[0], 41.673, 41.748)
    const pinchAt = point(cloth.root, .023, .017, -.041)
    w.hand('left', pinchAt, press, .507, .314)
    pinch(w, 'left', pinchAt, .003, press)

    const count = bites.filter(x => p >= x).length
    const i = max(0, count - 1), next = min(end, i + 1)
    const span = count ? d.phase(bites[i + 1] ?? 41.691) - d.phase(bites[i]) : 1
    const fraction = count ? clamp((t - d.phase(bites[i])) / span) : 0
    const draw = sin(pi * fraction) ** 1.39
    const s = ease(fraction, .22, .83)
    const target = marks[i].clone().lerp(marks[next], s)
    // The point enters the woven cord, never the foot. The lift arcs to
    // the sewing hand's own side before coming back to the next hole.
    const q = rotation(pi + .39 + .491 * draw, .348 + .271 * sin(fraction * pi), -.188 + .216 * draw)
    const pinchPoint = target.sub(vec(0, .038, 0).applyQuaternion(q))
    pinchPoint.x += (.081 - .004 * i) * draw
    pinchPoint.y += (.189 - .009 * i) * draw
    pinchPoint.z += .054 * draw * sin(t * 3.1)
    needle.quaternion.copy(needleRest).slerp(q, work)
    needle.position.copy(pin).lerp(pinchPoint, work)
    const solved = w.hand('right', needle.position, engaged, .591, .39, vec(-1, -.29, .06))
    if (p >= 39.767 && p <= 41.801) needle.position.copy(solved)
    pinch(w, 'right', needle.position, .0008, engaged)

    // Seven discrete return loops over the gathered edge. Their free
    // arcs tighten in turn with the pull of the long thread.
    for (const [j, loop] of loops.entries()) {
      const tighten = d.u(p, bites[j], bites[j] + (j === end ? .031 : .05))
      loop.mesh.visible = p >= bites[j] && p < 42.232
      const first = marks[j], last = marks[Math.min(j + 1, end)]
      const bend = point(cloth.root, .055 + .00491 * (j - 2.5), .002, -.008)
      loop.shape((v, out) => {
        const arc = 4 * v * (1 - v)
        out.lerpVectors(first, last, v).lerp(bend, arc)
        out.y += (.0026 + .024 * (1 - tighten)) * sin(v * tau) * arc
      }, () => .00069)
    }
    const top = point(eye), seamEnd = marks[i].clone().lerp(marks[next], ease(fraction, .819, 1))
    const short = point(pad, -.052, .021, .013)
    const drawOff = hold(p, 39.722, bites[0], 41.656, 41.754)
    const foot = short.lerp(seamEnd, drawOff)
    const progress = i + fraction
    const slack = .038 + (.14 - .009 * progress) * (1 - draw)
    const flutter = .029 * sin(5.37 * t + progress) * drawOff
    const through = vec(0, 0, .0034).applyQuaternion(needle.quaternion)
    const exit = top.clone().add(through), entry = top.clone().sub(through)
    strandToEye.mesh.visible = tail.mesh.visible = needle.visible
    strandToEye.shape((v, out) => {
      out.lerpVectors(top, foot, v)
      const bow = sin(pi * v)
      out.x += bow * mix(.031, flutter, drawOff) + .012 * sin(tau * v) * bow
      out.z += bow * (.021 + drawOff * (.012 + flutter))
      out.y = max(.013, out.y - drawOff * slack * bow + .004 * bow * (1 - drawOff))
      if (v < .058) out.lerp(exit.clone().lerp(top, 1 - v * 48), 1 - ease(v, .021, .058))
    }, () => .000481)
    tail.shape((v, out) => {
      const short = .052 * v
      out.copy(top)
      out.x += .01 * sin(5 * v) + v * .031 * drawOff * cos(t * 6.12)
      out.z -= .004 * (1 - cos(v * pi)) + v * .019 * cos(4 * t) * drawOff
      out.y -= short * drawOff - .003 * sin(v * pi)
      if (v < .087) out.lerp(entry.clone().lerp(top, 1 - v * 26), 1 - ease(v, .039, .087))
    }, () => .00044)
  }
  d.contact(stitch)
}
