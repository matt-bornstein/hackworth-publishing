import { Quaternion, type Object3D, type Vector3 } from 'three'
import { group } from '../../../world/workshop'
import { ease, hold, point, vec, type Direction, type Performer, type Role } from '../direction'
import { prop } from '../props'
import type { ship } from '../ship'
import { lashing, manacles } from '../watch/bonds'
import { machine } from '../watch/machine'
import { lantern, sewingLight, snuffed } from './light'

export type Ship = ReturnType<typeof ship>
export type XZ = [x: number, z: number]
export const east = Math.PI / 2, west = -east, bow = Math.PI
export const door = vec(.18, 1.28, 7.62)
export const towards = (x: number, z: number, tx: number, tz: number) => Math.atan2(tx-x, tz-z)

// Keep the identifications across the breaks, particularly the two boys
// who finish last in the file and the two sailors not named by Barrie.
export const boys = ['johnIsland','michaelIsland','tootles','nibs','slightly','curly','twin1','twin2'] as const
export const hands = ['smee','cookson','noodler','giant','mullins','sailor','sailor2'] as const
export const chorus = [...hands, 'starkey'] as const
export const crew = [...chorus, 'cecco', 'bill'] as const
export type Boy = typeof boys[number]
export type Hand = typeof hands[number]
export type Man = typeof crew[number]
export type Marks<K extends string> = Record<K, XZ>

export const ladder: Marks<Boy> = {
  johnIsland: [4.07,-1.82], michaelIsland: [4.41,-1.04], tootles: [4.35,-2.56], nibs: [3.59,-2.36],
  slightly: [3.35,-1.54], curly: [3.83,-.93], twin1: [5.02,-2.55], twin2: [5.04,-.72],
}
export const huddle: Marks<Man> = {
  smee: [-4.16,1.06], starkey: [-4.54,.29], bill: [-3.48,.73], cecco: [-3.55,1.51],
  cookson: [-4.59,1.82], noodler: [-3.81,-.05], giant: [-2.88,1.19], mullins: [-2.99,.07],
  sailor: [-3.05,2.04], sailor2: [-4.03,2.05],
}
// The last tiptoe. Leave an alley for Peter to pass between the boys.
export const rail: Marks<Boy> = {
  johnIsland: [4.97,-.62], michaelIsland: [4.25,-.51], tootles: [4.73,-2.22], nibs: [4.07,-2.18],
  slightly: [2.52,-2.54], curly: [1.92,-.33], twin1: [3.34,-2.14], twin2: [3.06,-.87],
}
export const prisoners: Marks<Boy> = {
  johnIsland: [2.67,.61], michaelIsland: [2.68,1.28], tootles: [1.66,.93], nibs: [1.67,1.58],
  slightly: [1.63,2.89], curly: [2.63,2.61], twin1: [1.66,2.23], twin2: [2.62,1.96],
}
export const audience: Marks<Exclude<Man, 'bill'>> = {
  smee: [-2.49,.12], starkey: [-1.93,1.54], cecco: [-.49,5.91], cookson: [-2.12,2.32],
  noodler: [-1.87,3.13], giant: [-.78,1.17], mullins: [.25,3.21],
  sailor: [-1.26,.37], sailor2: [-1.97,4.08],
}
export const deserted: Marks<Hand> = {
  smee: [-2.92,.48], cookson: [-2.4,2.85], noodler: [-1.58,3.37], giant: [-.27,1.99],
  mullins: [.18,3.46], sailor: [-1.39,1.15], sailor2: [-2.28,4.14],
}
export const mutineers: Marks<Hand> = {
  smee: [.79,6.78], cookson: [-1.51,4.14], noodler: [-1.89,3.33], giant: [-.62,3.07],
  mullins: [.45,4.15], sailor: [-1.34,2.6], sailor2: [-1.51,5.41],
}
export const atBay: Marks<Hand> = {
  smee: [1.18,1.96], cookson: [-1.13,2.06], noodler: [-1.91,2.65], giant: [-.75,1.33],
  mullins: [.65,1.38], sailor: [1.72,2.89], sailor2: [-1.55,3.57],
}
export const rush: Marks<Hand> = {
  smee: [1.47,-1.94], cookson: [-1.12,-2.17], noodler: [-1.75,-1.28], giant: [-.34,-1.26],
  mullins: [.35,-2.35], sailor: [1.84,-.86], sailor2: [-2,-2.6],
}
export const hidden: Record<Boy, [x:number,z:number,y:number]> = {
  johnIsland: [-3.92,4.57,2.46], michaelIsland: [-1.88,6.23,2.53],
  tootles: [3.63,4.05,2.34], nibs: [-4.85,3.91,2.35], slightly: [.49,7.12,1.85],
  curly: [4.85,4.61,2.52], twin1: [3.12,-6.57,2.12], twin2: [-2.55,6.33,2.21],
}
export const ring: Marks<Boy> = {
  johnIsland: [1.34,-1.48], michaelIsland: [-.2,.24], tootles: [-1.76,1.16], nibs: [-1.64,-1.38],
  slightly: [2.9,1.36], curly: [1.44,1.44], twin1: [-.09,-1.78], twin2: [.26,1.83],
}

function company<K extends Role>(d: Direction, keys: readonly K[], marks: Marks<K>, facing: XZ) {
  const players = {} as Record<K, Performer>
  for (const key of keys) {
    const [x,z] = marks[key]
    players[key] = d.actor(key,x,z,facing)
  }
  return players
}

// Bill and Cecco remain where they fell. The route from the gallery gives
// an observer a view of what the crew outside can hear but cannot see.
export function fallen(a: Performer, z: number) {
  a.place(-1.01, z, east, .174, -east, -.16)
  a.rest()
  a.mood.lids = 1
}

export function deck(d: Direction, set: Ship) {
  const s = d.s
  machine(s)
  const peter = d.actor(d.start === 58 ? 'peterCloak' : 'peter', 4.88,-1.65,west)
  const wendy = d.actor(d.start < 58 ? 'wendyCloak' : 'wendyIsland', 0,-3.08)
  const hook = d.actor('hook',-5.04,1,east)
  const child = company(d,boys,ladder,[4.88,-1.65])
  const men = company(d,crew,huddle,[-5.04,1])
  const knife = prop(s,'dagger')
  knife.name = 'The dagger brought aboard'
  const turns = lashing(s)
  const irons = boys.map(() => manacles(s))
  const lamp = lantern(s,'The captain’s lantern')
  const bonds = d.at(57,'bonds')
  d.block((p,t) => {
    if (d.start < 33) lamp.hang(t,sewingLight,.51,0)
    if (d.start >= 54) lamp.hang(t,snuffed,-.46,0,0,east)
    set.plank(1)
    set.wheel(0)
    set.cabin(0)
    if (d.start !== 44 && d.start !== 54) set.door(1)
    hook.mood.damp = .44
    peter.mood.damp = .92 - .53 * ease(p,6,58)
    if (p < 57) {
      wendy.mood.bend = -.046
      wendy.mood.pupil = 2.46
      wendy.mood.tears = .21 + .12 * Math.cos(t*.66)
    }
    if (d.start >= 22) fallen(men.bill,11.92)
    if (d.start >= 33) fallen(men.cecco,11.19)
    men.starkey.visible = d.start < 44
  })
  d.contact(p => {
    hook.part('Hook holder').visible = false
    if (p < bonds) {
      for (const k of [-1,1]) wendy.hand(k < 0 ? 'right' : 'left', wendy.at('chest',k*.214,-.28,.11),1,.59)
    }
    // The opposed faces of the cuffs must remain within one short chain
    // of each other while kneeling, shivering, or being taken below.
    if (p < 57) for (const [i,key] of boys.entries()) {
      const a = child[key], lift = .034 * Math.sin(i*3.1)
      for (const k of [-1,1]) {
        a.hand(k < 0 ? 'right' : 'left',a.at('chest',.096*k,-.114+lift*k,.331),1,.51)
      }
    }
  })
  d.after(p => {
    turns.fit(1, ease(p,bonds,bonds+.012))
    if (d.start < 54) irons.forEach((iron,i) => iron.fit(child[boys[i]]))
  })
  return {d,set,peter,wendy,hook,men,child,knife,irons,turns,lamp}
}
export type Deck = ReturnType<typeof deck>

/** Use a moving mark when the narrated subject leaves by the rail or is
 * no longer visible to the onlookers. Never point out into empty water. */
export function relay(d: Direction, label: string, who: (p:number) => Performer) {
  const mark = group(d.s.live)
  d.guide(mark,label,true,0)
  d.after(p => mark.position.copy(who(p).at('head',0,.24,0)))
}

type Target = Performer | Object3D | Vector3

// An eye movement gets a small lead on the noun; a question can be passed
// to someone else even in the last breath of a very short paragraph.
export function eyes(d: Direction, a: Performer, t: number, first: Target, ...changes: [number,Target][]) {
  let from = first
  for (const [at,to] of changes) {
    const u = ease(t-d.phase(at),-.126,.234)
    if (u < 1) {
      a.watch(from,1-u)
      if (u) a.watch(to,u)
      return
    }
    from = to
  }
  a.watch(from)
}

const straight = new Quaternion()

// Slightly counts on the hand that is free at the time. Unfold from the
// pointing finger outwards, thumb last; preserve the curl in unused digits.
export function fingers(a: Performer, side: 'L'|'R', number: number, weight: number) {
  for (const [i,digit] of [2,3,4,5,1].entries()) {
    const bend=weight*ease(number,i,i+1)
    if (bend) for (const joint of [1,2,3]) a.part(`f${digit}${joint}${side}`).quaternion.slerp(straight,bend)
  }
}

export function tally(a: Performer, lift: number, number = 1) {
  if (lift <= 0) return
  const hand = a.at('chest',-.088,.161,.295)
  a.hand('right',hand,lift,.95,.06)
  a.hand('left',a.at('chest',.094,.024,.318),lift,.56)
  fingers(a,'R',number,lift)
}

export function crow(a: Performer, elapsed: number) {
  const intake = hold(elapsed,-.7,-.24,-.08,.18)
  const call = hold(elapsed,-.08,.15,.66,1.06)
  a.mood.nod -= .17*intake+.38*call
  a.mood.brow += .42*intake
  a.mood.bend -= .11*intake+.16*call
  a.mood.jaw = .86*call
  a.mood.round = .78*call
  a.mood.lids += .22*call
  a.pose('yearn',.43*intake+.61*call)
}

const up = vec(0,1,0)

/** A straight blade travels with its grip, but the point has independent
 * direction. Resolve this only after the moving hand has come to rest. */
export function edge(blade: Object3D, grip: Vector3, to: Vector3) {
  blade.position.copy(grip)
  blade.quaternion.setFromUnitVectors(up,to.clone().sub(grip).normalize())
}

export function dagger({knife,peter}: Deck, lift = 0) {
  const grip = peter.hand('right',peter.local(-.29, .89+.44*lift, .27+.13*lift),1,.96)
  edge(knife,grip,peter.local(-.38,.56+1.2*lift,.6))
}

export function sheathe(blade: Object3D, a: Performer, side = -1) {
  edge(blade,a.at('hips',side*.224,.103,.076),a.at('hips',side*.243,-.36,-.173))
}

export function handle(set: Ship) {
  return point(set.leaf,1.38,1,-.11)
}
