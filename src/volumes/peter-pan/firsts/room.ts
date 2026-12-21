import { Group, Vector3, type Object3D } from 'three'
import { Workshop } from '../../../furniture/workshop'
import { ease, mix, point, turn, vec, type Direction, type Performer } from '../direction'
import { animal, type Pose } from '../fauna'
import type { nursery } from '../nursery'

export type Nursery = ReturnType<typeof nursery>
export const pi = Math.PI, half = pi / 2
export const seat = (a: Performer, top: number) => top - .43 * a.scale
export const eyes = (a: Performer) => a.at('eyeL').lerp(a.at('eyeR'), .5)

export function piece(parent: Object3D, name: string, draw?: (m: Workshop) => void) {
  const root = new Group()
  root.name = name
  parent.add(root)
  if (draw) {
    const m = new Workshop()
    draw(m)
    for (const [finish, batch] of m.batches) root.add(batch.mesh(finish))
  }
  return root
}

// For relays, put the arrow over the current *visible* subject: neither a
// performer who has left the room nor a hand on a discarded costume.
export function focus(d: Direction, label: string, second: boolean, target: (p: number) => Vector3) {
  const marker = piece(d.s.live, label)
  d.guide(marker, label, second, 0)
  d.after(p => marker.position.copy(target(p)))
}

type Stop = [number, Vector3]
export function reach(p: number, ...path: Stop[]) {
  let i = 0
  while (i < path.length - 2 && p >= path[i + 1][0]) i++
  const [a, u] = path[i], [b, v] = path[i + 1]
  return u.clone().lerp(v, ease(p, a, b))
}

/** Put the socket (not the centre of the property) on the target. */
export function align(root: Group, socket: string, to: Vector3) {
  root.position.set(0, 0, 0)
  root.position.subVectors(to, point(root.getObjectByName(socket)!))
}

// Stretch a needle thread or a taut ribbon between the actual fitted grips.
export function join(line: Object3D, start: Vector3, end: Vector3) {
  const dir = end.clone().sub(start)
  line.visible = dir.lengthSq() > 1e-8
  if (!line.visible) return
  line.position.copy(start).lerp(end, .5)
  line.scale.y = dir.length()
  line.quaternion.setFromUnitVectors(vec(0, 1, 0), dir.normalize())
}

export type Bed = 'wendy' | 'michael' | 'john'
export const beds: Record<Bed, [number, number, number]> = {
  wendy: [-2.56, -1.18, half], michael: [-2.79, .72, half], john: [2.61, 2.10, -half],
}
export function asleep(a: Performer, where: Bed, lids = 1) {
  const [x, z, yaw] = beds[where]
  a.place(x, z, yaw, where === 'michael' ? .655 : .666, -half)
  a.rest()
  a.mood.tilt = where === 'wendy' ? .145 : -.11
  a.mood.lids = lids
}
export function sleepers(d: Direction, n: Nursery) {
  const wendy = d.actor('wendy', -2.56, -1.18)
  const michael = d.actor('michael', -2.79, .72)
  const john = d.actor('john', 2.61, 2.10)
  n.wendy.tuck(1)
  n.michael.tuck(1)
  n.john.tuck(1)
  d.block(() => {
    asleep(wendy, 'wendy')
    asleep(michael, 'michael')
    asleep(john, 'john')
  })
  return { wendy, michael, john }
}

type Step = [at: number, x: number, z: number, yaw: number, y?: number]

// Nana's four feet must agree on the amount of road already covered, even
// when the first visit is halfway through the spring at the window.
export function nurse(d: Direction, ...marks: Step[]) {
  const dog = animal(d.s, 'nana')
  const { root, jaw } = dog
  const back = root.getObjectByName('back')!
  function move(p: number, pose: Omit<Pose, 'phase'> = {}) {
    let [when, x, z, yaw, y = 0] = marks[0]
    let distance = 0, walk = 0
    for (const [at, u, v, face, h = 0] of marks.slice(1)) {
      const f = d.u(p, when, at)
      const span = Math.hypot(u - x, v - z)
      distance += span * f
      walk = Math.max(walk, Math.min(1, span * 3, f * 7, (1 - f) * 7))
      x = mix(x, u, f)
      z = mix(z, v, f)
      yaw = turn(yaw, face, f)
      y = mix(y, h, f)
      if (p < at) break
      when = at
    }
    root.position.set(x, y, z)
    root.rotation.set(0, yaw, 0)
    dog.sample({ phase: d.phase(p), walk, stride: distance / .74, ...pose })
  }
  return { root, back, jaw, move }
}
