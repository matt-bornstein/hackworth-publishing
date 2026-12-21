import { Quaternion, type Group, type Vector3 } from 'three'
import { hold, mix, peak, point, vec, type Direction, type Performer } from '../direction'
import { prop } from '../props'
import { blockAndAxe, brushwood } from './coppice'
import { east, type Place } from './people'

const { sin } = Math

/** Set down over the knees. Use the same piece of wood, in world space,
 * from the bottom of the shaft right through the release of the fingers. */
export function load(a:Performer, item:Group, put:Vector3, u:number, grip:number, soft = false) {
  const yaw = a.yaw * (1 - u)
  const front = vec(0, -.069, soft ? .264 : .233).applyAxisAngle(vec(0, 1, 0), a.yaw)
  item.position.copy(a.at('chest')).add(front).lerp(put, u)
  item.rotation.set(0, yaw, .031 * sin(a.steps * 6.28) * (1 - u), 'YXZ')
  for (const [sign, side] of [[-1, 'right'], [1, 'left']] as const) {
    const target = soft ? point(item, .19 * sign, -.024, -.058) : point(item.getObjectByName(side)!)
    a.hand(side, target, grip, soft ? .42 : .68, soft ? .28 : .61, vec(0, 1, 0))
  }
}

export const bedding = vec(-.63, .056, -.36)
export const fuel = vec(-.39, .049, -.594)

export function provisions(d:Direction) {
  const pillow = prop(d.s, 'pillow'), logs = brushwood(d.s.live, false)
  pillow.position.copy(bedding)
  logs.position.copy(fuel)
  return { pillow, logs }
}

export const sawyer:Place = [-3.06, .92, 0]
export const apprentice:Place = [3.7, 2.34, 0]

/** A series of separately timed cuts with a real cheek, kerf and chips.
 * The last cut in 6:94 stops the work. The head is left in the notch. */
export function cutting(d:Direction, a:Performer, blows:number[], take:number, leave:number, where = sawyer) {
  const { stool, notch, axe, edge, flakes } = blockAndAxe(d.s.live)
  const [x, z] = where
  stool.position.set(x, 0, z + .57)
  d.s.block(stool.position.x, stool.position.z, .94, .35)
  const chop = (p:number) => Math.max(0, ...blows.map(at => {
    const t = d.phase(p) - d.phase(at)
    return hold(t, -.79, -.28, -.24, 0)
  }))
  d.block(p => {
    const work = hold(p, take - .3, take, leave, leave + .17)
    a.mood.bend += work * mix(.72, -.06, chop(p))
    a.watch(notch, work)
  })
  d.contact(p => {
    const u = chop(p)
    const wrist = hold(p, take - .22, take, leave, leave + .17)
    const impact = new Quaternion().setFromAxisAngle(vec(1, 0, 0), 1.92)
    const target = point(notch).sub(edge.position.clone().applyQuaternion(impact))
    const grip = target.clone().lerp(a.local(-.081, 1.47, .36), u)
    const hand = a.hand('right', grip, wrist, .94)
    axe.position.copy(target).lerp(hand, wrist)
    axe.rotation.x = mix(1.92, -.58, u)
    a.hand('left', point(axe, 0, .067, .004), wrist, .89)
    const at = blows.findLast(n => p >= n)
    const dt = at === undefined ? -1 : d.phase(p) - d.phase(at)
    flakes.forEach((flake, i) => {
      const f = dt / (.39 + .035 * i)
      flake.visible = f >= 0 && f < 1
      flake.position.set((i % 2 ? -1 : 1) * (.41 + i * .052) * f, .441 * (1 - f) + .32 * peak(f, 0, .33, 1),
        .41 * sin(i * 5) * f)
      flake.rotation.set(i + f * 5, f * 9, f * 7)
    })
  })
}

// The brothers stand half a pace back from the others in the dark.
export const recruits:Place[] = [
  sawyer, [-.06, -2.63, 0], [2.54, 2.11, -1.98],
  [1.52, 1.29, -2.84], [-3.67, -2.28, east], [3.6, -2.54, -east],
  [1.65, -.76, -1.29], [1.26, -.17, -1.62],
]

/** The brothers are being pulled, not merely walking on parallel rails.
 * The leader takes the nearer wrist after both arms have reached out. */
export function lead(leader:Performer, child:Performer, u:number) {
  const meet = leader.at('armR').lerp(child.at('armL'), .5).add(vec(0, -.18, 0))
  child.hand('left', meet, u, .34)
  leader.hand('right', child.at('handL', 0, -.002, 0), u, .83)
}
