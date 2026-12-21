import { Vector3, type Group } from 'three'
import { pi, sequence } from '../../../furniture/workshop'
import type { Rect, Stage } from '../../../world/stage'
import { group, mesh } from '../../../world/workshop'
import { clamp, ease, mix } from '../phrasing'
import type { Finishes } from './finishes'
import { bedding, repoint } from './mortar'
import { cut, hew, jamb } from './stone'

const { abs, floor, max, min, sin } = Math

// Unstack from the top, front pair first. The broad capstone and the two
// short closers support the back pair of piles. No duplicates in reserve.
function store(index: number) {
  if (index === 22) return new Vector3(-.82, .0865, .143)
  if (index >= 20) return new Vector3(index === 20 ? -1.536 : -1.272, .0865, .143)
  const layer = (index < 10 ? 4 : 10) - floor(index / 2)
  return new Vector3((index % 2 ? -1.403 : -.82) + .007 * sin(index),
    .0865 + layer * .1735, (index < 10 ? .42 : .143) + .004 * sin(index * 4))
}

function carry(g: Group, i: number, pile: Vector3, seat: Vector3, u: number) {
  const lift = ease(u, .10, .31), over = ease(u, .31, .63), press = ease(u, .84, .95)
  const exertion = sin(pi * ease(u, .14, .69))
  const up = mix(pile.y, max(.62, pile.y + .218), lift)
  const above = seat.y > 1.91 ? .004 : .024
  const align = mix(up, seat.y + above, ease(u, .33, .705)) + .047 * exertion
  const clear = mix(pile.z, .389, ease(u, .174, .335))
  g.position.set(mix(pile.x, seat.x, over), mix(align, seat.y, press),
    mix(clear, seat.z, ease(u, .688, .903)))
  g.rotation.set(-.073 * exertion, .024 * sin(i * 2.56) * (1 - lift) + .12 * exertion,
    .041 * sin(i * 17.3) * exertion, 'YXZ')
}

function hoist(g: Group, pile: Vector3, target: Vector3, u: number) {
  // Two heaves, a change of purchase, and the right heel set down on
  // the lip. The left end stands proud of the jamb until squared up.
  const heave = ease(u, .05, .18), swing = ease(u, .18, .42)
  const change = sin(pi * ease(u, .255, .362))
  const down = ease(u, .411, .5), square = ease(u, .5, .792)
  const push = ease(u, .793, 1)
  const waist = mix(pile.y, .723, heave)
  const chest = mix(waist, 1.445, ease(u, .18, .314)) - .045 * change
  const high = mix(chest, 2.024, ease(u, .315, .412))
  const front = mix(pile.z, .402, ease(u, .086, .227))
  g.position.set(mix(mix(pile.x, -.269, swing), target.x, square), mix(high, target.y, down),
    mix(mix(front, .321, down), target.z, push))
  g.rotation.set(-.097 * change, .293 * swing * (1 - square),
    -.055 * sin(pi * swing) + .029 * change, 'YXZ')
}

/** Occupancy of the stacks follows their depletion; the in-flight stone
 * occupies only its own rotated plan. The masonry grows from the left,
 * not across the whole entrance when the first stone is picked up. */
function footprints(s: Stage) {
  const moving: Rect = [0, 0, 0, 0], wall: Rect = [0, 0, 0, 0]
  const stacks = sequence(4, () => [0, 0, 0, 0] as Rect)
  s.walls.push(wall, moving, ...stacks)
  function clear() {
    for (const r of stacks) r.fill(-1000)
    wall.fill(-1000)
    moving.fill(-1000)
  }
  function place(i: number, u: number, g: Group, span: number, edge: number) {
    if (u === 1) {
      wall[0] = -jamb
      wall[1] = i ? jamb : edge
      wall[2] = -.088
      wall[3] = .172
      return
    }
    const { x, z } = g.position
    const store = i < 20 ? i % 2 + (i < 10 ? 0 : 2) : i === 22 ? 2 : 3
    const r = u ? moving : stacks[store]
    g.updateMatrix()
    const e = g.matrix.elements
    const dx = .5 * (span * abs(e[0]) + .18 * abs(e[4]) + .255 * abs(e[8]))
    const dz = .5 * (span * abs(e[2]) + .18 * abs(e[6]) + .255 * abs(e[10]))
    r[0] = r[0] === -1000 ? x - dx : min(r[0], x - dx)
    r[1] = max(r[1], x + dx)
    r[2] = r[2] === -1000 ? z - dz : min(r[2], z - dz)
    r[3] = max(r[3], z + dz)
  }
  return { clear, place }
}

export function courses(s: Stage, finish: Finishes) {
  const wall = group(s.live), mortar = group(s.live)
  wall.name = 'Eleven courses · building stone'
  mortar.name = 'Eleven courses · lime and sand'
  const work = sequence(23, i => {
    const layout = cut(i), { span, row, right } = layout
    const label = `Course ${row + 1} · ${i === 22 ? 'closing stone' : right ? 'right' : 'left'}`
    const g = group(wall), stone = hew(i, span)
    g.name = label
    g.userData = { course: row + 1, index: i, width: span - .018 }
    mesh(g, stone.geometry, finish.stone, 0, 0, 0).name = label
    return { g, label, layout, hand: stone.hand, pile: store(i), bed: bedding(mortar, finish, i, layout) }
  })
  const blocks = work.map(w => w.g), slab = blocks[22], grip = new Vector3()
  const seal = repoint(mortar, finish), plan = footprints(s)
  let active = blocks[0]

  function palm(index: number, target = new Vector3()) {
    const { g, hand } = work[index]
    return target.copy(hand).applyQuaternion(g.quaternion).add(g.position)
  }

  function sample(tiers: number, slide: number, plaster: number) {
    // The last unit of tiers includes two smaller jamb stones after the
    // tenth course. The closing stone alone is on the slide track.
    const progress = tiers < 9 ? 2 * tiers : 18 + (tiers - 9) * 4
    const pick = floor(progress)
    plan.clear()
    for (let i = 0; i < work.length; i++) {
      const { g, label, layout, pile, bed } = work[i]
      const u = i === 22 ? slide : clamp(progress - i)
      if (i === 22) hoist(g, pile, layout.centre, u)
      else carry(g, i, pile, layout.centre, u)
      bed(u)
      plan.place(i, u, g, layout.span, layout.rightEdge)
      g.name = i === pick ? 'active' : label
      if (i === pick) {
        active = g
        palm(i, grip)
      }
    }
    seal(plaster)
    return progress + slide
  }
  return { blocks, slab, grip, palm, get active() { return active }, sample }
}
