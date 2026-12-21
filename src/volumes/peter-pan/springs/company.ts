import { Group, Quaternion, type Object3D, type SkinnedMesh, type Vector3 } from 'three'
import { Joint, Leg } from '../../../cast/rig'
import { brass, gilt } from '../../../furniture/finishes'
import { model, radial } from '../../../furniture/workshop'
import { ease, hold, mix, peak, vec, type Direction, type Performer } from '../direction'
import type { nursery } from '../nursery'

export type Nursery = ReturnType<typeof nursery>
export const half = Math.PI / 2
export const seat = (a: Performer, y: number) => y - .43 * a.scale
export const eyes = (a: Performer) => a.at('eyeL').lerp(a.at('eyeR'), .5)

// The durations between consecutive printed words can differ by an order
// of magnitude. Measure a small reaction, or a catch of breath, in the
// continuous phrase coordinate rather than in fractions of short answers.
export const words = (d: Direction) => (n: number, phrase: string, note: string, occurrence = 1) =>
  d.phase(d.word(n, phrase, note, occurrence))

export function focus(d: Direction, name: string, second: boolean, at: (p: number) => Vector3) {
  const mark = new Group()
  mark.name = `Guide · ${name}`
  d.s.live.add(mark)
  d.guide(mark, name, second, 0)
  d.after(p => mark.position.copy(at(p)))
}

// Keep the mark over the face when a sleeper sits up or a child bows.
export function follow(d: Direction, first: Performer, second: Performer) {
  for (const a of [first, second]) {
    focus(d, a.pivot.name, a !== first, () => eyes(a).add(vec(0, .21, 0)))
  }
}

// Two visible rims, one worn smooth on the palm side. Do not parent this
// to the original hand: the finger and its circumference change with age.
export function weddingBand(d: Direction, w: Performer) {
  const band = model('Wendy · the wedding band', m => {
    m.turn(brass, [0, 0, 0], [
      [-.0016, .0088], [-.0022, .0092], [-.0021, .0099], [-.0014, .0103],
      [0, .0104], [.0014, .0103], [.0021, .0099], [.0022, .0092], [.0016, .0088], [-.0016, .0088],
    ], 72, .92, false)
    for (const k of [-1, 1]) radial(64, t => {
      m.bead(gilt, [.01014 * Math.sin(t), k * .00126, .00932 * Math.cos(t)], .00031, 6)
    })
  })
  d.s.live.add(band)
  d.after(() => {
    band.visible = w.visible
    const base = w.at('f41L'), next = w.at('f42L')
    band.position.copy(base).lerp(next, .43)
    band.quaternion.setFromUnitVectors(vec(0, 1, 0), next.sub(base).normalize())
    band.scale.setScalar(w.scale)
  })
}

/** The house's seated pose assumes a chair. Pull the heels forward on the
 * rug so that the knees, not the lower legs, are above the seat. During the
 * rise the heels come under the weight before the last extension. */
function rugRig(a: Performer) {
  const { bones, boneInverses } = (a.part('Face') as SkinnedMesh).skeleton
  const joints = Object.fromEntries(bones.map(b => [b.name, b]))
  const hip = new Joint(joints.hips)
  hip.point.setFromMatrixPosition(boneInverses[bones.indexOf(joints.hips)]).negate()
  const legs = [new Leg(joints, hip, 1), new Leg(joints, hip, -1)]
  const chain = legs.flatMap(l => [l.upper.bone, l.lower.bone, l.end.bone])
  const base = chain.map(() => new Quaternion())
  return (down: number) => {
    chain.forEach((bone, i) => base[i].copy(bone.quaternion))
    hip.rotation.copy(hip.bone.quaternion)
    hip.locate()
    const far = ease(down, .4, 1)
    for (const l of legs) {
      const k = l.side
      l.pole.set(k * (.11 + .63 * down), .93 * down, 1 - .82 * down)
      l.plant(.12 + .058 * down, k * .037 + far * .61, .43 * down, -.44 * far, .23 * k)
      l.solve()
    }
    chain.forEach((bone, i) => bone.quaternion.slerp(base[i], 1 - ease(down, 0, .29)))
  }
}

const legs = new WeakMap<Object3D, ReturnType<typeof rugRig>>()
export function rug(a: Performer, down: number) {
  if (!down) return
  const pose = legs.get(a.root) ?? rugRig(a)
  legs.set(a.root, pose)
  pose(down)
}

export function sit(a: Performer, x: number, z: number, yaw: number, down: number) {
  a.place(x, z, yaw, seat(a, 0) * down)
  a.pose('sit', down)
}

/** The same child, pillow and breath across the four cuts. Rotate about
 * the pelvis, not the heels; the feet remain under the turned-down quilt. */
export function inBed(d: Direction, n: Nursery, wake = Infinity, rise = Infinity) {
  const j = d.actor('jane', -2.66, .72, half)
  d.block((_, t) => {
    const up = ease(t, rise, rise + 1.08)
    const breath = .003 * Math.sin(t * 1.79) + .002 * Math.sin(t * 2.26 + .7)
    const pitch = -half * (1 - up), hip = mix(.831, .54, up) * j.scale
    j.place(-3.23 - Math.sin(pitch) * hip, .72, half,
      .663 + breath - hip * Math.cos(pitch), pitch)
    j.pose('sit', up)
    j.rest(1 - up)
    j.mood.lids = 1 - ease(t, wake, wake + .44) + peak(t, wake + .5, wake + .62, wake + .81)
    j.mood.tilt = .105 * (1 - up)
    j.mood.bend = .16 * Math.sin(Math.PI * up)
    j.mood.smile = .043
    n.michael.tuck(1 + 2.7 * breath - .22 * up)
    n.michael.cover.position.x = -3.1 + .866 * .37 * up
    n.michael.cover.scale.z = 1 - .37 * up
  })
  d.contact((_, t) => {
    const up = ease(t, rise, rise + 1.08)
    if (!up) return
    for (const side of ['R', 'L']) {
      // Parallel to the mattress, with a little bend at each knee.
      const blend = ease(up, 0, .17)
      const hinge = (name: string, x: number) => {
        const joint = j.part(name + side)
        joint.quaternion.slerp(new Quaternion().setFromAxisAngle(vec(1, 0, 0), x), blend)
      }
      hinge('thigh', -half * up - .09)
      hinge('calf', .19)
      hinge('foot', -.14)
    }
  })
  return j
}

// A bird's little preparatory dip, a second lift of the shoulders and a
// much longer last note. Wendy loses it before that last arch; Jane and
// Peter get the interval and even the cock of the head exactly alike.
export function crow(a: Performer, u: number, falter = false) {
  const dip = peak(u, 0, .11, .24), leap = peak(u, .13, .24, .34)
  const crest = hold(u, .32, .45, .73, 1) * (falter ? .27 : 1)
  const last = peak(u, .43, .59, .95) * (falter ? .11 : 1)
  a.mood.bend += .13 * dip - .11 * leap - .18 * crest
  a.mood.nod += .17 * dip - .26 * leap - .43 * crest
  a.mood.tilt += .1 * leap - .14 * last
  a.mood.lids += .56 * last
  a.mood.round += .34 * leap + .72 * last
  a.mood.jaw += .46 * leap + .62 * crest + .35 * last
  a.mood.brow += .32 * dip + .31 * crest
  a.mood.flush += .32 * last
}
