import { Group, type Vector3 } from 'three'
import type { burrow } from '../burrow'
import { ease, mix, turn, vec, type Direction, type Hand, type Performer, type Role, type XYZ } from '../direction'
import { prop } from '../props'
import { heels } from '../storytime/bed'

export type House = ReturnType<typeof burrow>
export const { PI: pi, cos, sin } = Math
export const half = pi / 2
export const work: XYZ = [-2.91,.37,.46]
export const bench: XYZ = [3.86,.38,3.05]
export const basket = vec(-3.04,.55,1.05)
export const fire = vec(-4.21,.55,.32)
export const knock = vec(4.24,.91,-2.09)
export const rack = vec(4.15,1.258,-1.397)
export const sides: Hand[] = ['right','left']
export const row = ['curly','twin1','twin2','john','tootles','nibs','slightly'] as const
export const places = ['tootles','nibs','slightly','john','michael','curly','twin1','twin2'] as const
export type Boy = typeof places[number]
export type Children = Record<Boy,Performer>
export const nights = {
  curly:'curlyNight', twin1:'twin1Night', twin2:'twin2Night', john:'john',
  tootles:'tootlesNight', nibs:'nibsNight', slightly:'slightlyNight', michael:'michael',
} satisfies Record<Boy,Role>

export function boys(d: Direction, dress: 'day'|'change'|'night' = 'day'): Children {
  const children = {} as Children
  for (const boy of places) {
    const day = boy==='john' ? 'johnIsland' : boy==='michael' ? 'michaelIsland' : boy
    const a = d.actor(dress==='night'?nights[boy]:day,0,0)
    if (dress==='change') a.look(nights[boy])
    children[boy] = a
  }
  return children
}

export function hostess(d: Direction) {
  const w = d.actor('wendyIsland',-1.59,0,half)
  const button = prop(d.s,'acorn')
  const chain = button.getObjectByName('chain')!
  chain.visible = true
  chain.scale.set(1,.96,1.12)
  d.after(()=>{
    button.position.copy(w.at('chest',0,.15,.139))
    w.part('chest').getWorldQuaternion(button.quaternion)
  })
  return w
}

// Two distinct pairs of rests. The gun comes home with Peter; leave the
// lower pair occupied by his hanger for the alarm in the next chapter.
export function weapons(d: Direction) {
  const sword = prop(d.s,'sword')
  sword.position.set(4.15,.825,-1.48)
  sword.rotation.set(half,0,half,'ZXY')
  if (d.v.beat==='tea'||d.v.beat==='complaints'||d.v.beat==='returning'||d.v.beat==='saturday') return
  prop(d.s,'pistol').position.copy(rack)
}

/** Some subjects change height by a metre or travel from the floor to
 * a berth. Mark the living face, not an offset above their old footprint. */
export function focus(d: Direction, label: string, subject: (p:number)=>Vector3, second = false) {
  const mark = new Group()
  mark.name = label
  d.s.live.add(mark)
  d.guide(mark,label,second,0)
  d.after(p=>mark.position.copy(subject(p)))
}

export const face = (a: Performer) => a.at('eyeL').lerp(a.at('eyeR'),.5).add(vec(0,.095,0))
export const yaw = (i: number) => i<4 ? 0 : i<8 ? pi : i===8 ? half : -half
export const berth = (i: number) => i===7 ? 1.82 : -2.28+i*.55
export const sign = (hand: Hand) => hand==='right' ? -1 : 1

/** Offsets in metres along a child's cross- and forward-axes, Y absolute. */
export function reach(a: Performer, cross: number, y: number, ahead: number) {
  const c = cos(a.yaw), s = sin(a.yaw)
  return vec(a.x+cross*c+ahead*s, y, a.z+ahead*c-cross*s)
}

// The shared sitting study sets the *unscaled hip joint*, not the seat,
// at .54. Allow for the rounded underside of the thigh and the hems.
export const seatY = (a: Performer, top=.36) => top-.445*a.scale
export function sit(a: Performer, [x,y,z]: XYZ, angle: number, amount = 1) {
  a.place(x,z,angle,amount*seatY(a,y))
  a.pose('sit',amount)
}

export function occupied(a: Performer, h: House, i: number, amount=1) {
  sit(a,h.seats[i],yaw(i),amount)
}

/** Swing from the same overhead point as the basket. With his back to
 * the left rim the little one's knees fit just inside the right one. */
export function rock(h: House, a: Performer, angle: number) {
  h.cradle(angle)
  const radius = 3.15-seatY(a,.62)
  a.place(-3.46-.09*cos(angle)+radius*sin(angle),-1.9,half,3.15-.09*sin(angle)-radius*cos(angle),-angle)
  a.pose('sit')
}

// The mattress crosses the whole basket: a stool pose alone would put
// the feet through its bottom. Raise both heels in the *rolling* frame.
export function inBasket(a: Performer) {
  heels(a,a.y+.445*a.scale,.538,.476)
}

export function tuck(h: House, a: Performer, angle: number) {
  h.cradle(angle)
  a.place(-3.46+2.44*sin(angle),-1.43,0,3.15-2.44*cos(angle),-half)
  a.pivot.rotateY(-angle)
  a.rest()
  a.mood.lids=1
}

/** Start from the actor's current route. Spring up at the footboard,
 * turn the feet out, fall back onto one named bolster. Pitch about X first,
 * then roll around LOCAL Y (the spine now runs north-south). */
export function settle(a: Performer, i: number, u: number, roll=0, doze=1) {
  if (u<=0) return
  const run = ease(u,0,.54), vault = ease(u,.39,.78), fall = ease(u,.64,1)
  const x = berth(i), head = [1.20,1.19,1.18,1.06,1.22,1.29,1.26,1.15][i]
  const z = mix(mix(a.z,-1.25,run),-3.39+head,vault)
  const floor = .48*vault+.19*sin(pi*vault)
  const y = mix(a.y,floor,run)+fall*(.112+.036*Math.abs(sin(roll)))
  const angle = turn(turn(a.yaw,pi,run),0,vault)
  const stride = Math.hypot(a.x-x,a.z+1.25)*run
  a.place(mix(a.x,x,run),z,angle,y,-half*fall)
  a.stride(stride,sin(pi*run),true)
  a.pose('jump',sin(pi*vault))
  a.rest(fall)
  a.pivot.rotateY(roll*fall)
  a.mood.lids = doze*fall
  a.mood.nod = (.1 + i%3*.026)*fall
  a.mood.tilt = .06*sin(i*2.1)*fall
}

/** The children do not all lie to the same pattern. Fold a hand under an
 * ear, over the middle, or tuck it along the seam. Keep arms inside each
 * .55 m berth on the turn. */
export function fold(a: Performer, i: number, weight=1) {
  if (weight<=0) return
  for (const hand of sides) {
    const s = sign(hand), cheek = (i+(s+1))%4===0
    const target = cheek ? a.at('head',s*.136,.018,.081) :
      a.at('waist',s*(i%3===0?.163:.052),.007+s*.045,.148)
    a.hand(hand,target,weight,.18)
  }
}

export function ask(a: Performer, amount: number, index=.1) {
  if (amount<=0) return
  const arm = a.at('armR')
  a.hand('right',reach(a,-.16,arm.y+.34*a.scale,.158),amount,.26,index)
}

/** Children crossing a gap can hold each other only when both hands
 * can reach; use the present shoulder line rather than a cached wrist. */
export function join(a: Performer, hand: Hand, b: Performer, other: Hand, amount: number, lift=0) {
  const at = a.at(hand==='right'?'armR':'armL').lerp(b.at(other==='right'?'armR':'armL'),.5)
  at.y += lift
  const held = a.hand(hand,at,amount,.56)
  b.hand(other,held,amount,.57)
}
