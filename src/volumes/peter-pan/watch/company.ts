import type { Object3D, Quaternion, Vector3 } from 'three'
import { ease, mix, vec, type Direction, type Performer, type Role } from '../direction'
import type { ship } from '../ship'
import { manacles } from './bonds'

export type Ship = ReturnType<typeof ship>
export type Mark = readonly [x:number, z:number]
export const { PI:pi } = Math
export const east = pi/2, west = -east

// The order is also the order up the stair. The two brothers are next
// to one another and Curly can be heard from the other side of Michael.
export const boys = ['tootles','slightly','twin1','nibs','johnIsland','michaelIsland','curly','twin2'] as const
export type Boy = typeof boys[number]
export const hands = ['smee','bill','cecco','mullins','noodler','cookson','starkey','giant','sailor','sailor2'] as const
export type Hand = typeof hands[number]
export const muster: Record<Hand,Mark> = {
  smee:[-.65,2.86], bill:[3.23,1.94], cecco:[3.65,3.4], mullins:[2.47,-2.72],
  noodler:[.81,-1.25], cookson:[.6,-2.12], starkey:[5.16,.91], giant:[2.59,-3.68],
  sailor:[1.07,1.86], sailor2:[1.02,.71],
}
export const row: Record<Boy,Mark> = {
  tootles:[1.65,2.07], slightly:[1.65,1.48], twin1:[1.65,.89], nibs:[1.65,.3],
  johnIsland:[1.65,-.29], michaelIsland:[1.65,-.88], curly:[1.65,-1.47], twin2:[1.65,-2.06],
}

function company<K extends Role>(d:Direction, names:readonly K[], marks:Record<K,Mark>, face: Mark) {
  const cast = {} as Record<K,Performer>
  for (const who of names) {
    const [x,z]=marks[who]
    cast[who]=d.actor(who,x,z,face)
  }
  return cast
}

export function watch(d:Direction) {
  const hook = d.actor('hook',4.18,-.1,west)
  const crew = company(d,hands,muster,[2,.3])
  // Not a second coat or hand. The long holder is out of his mouth
  // except during the idle bit of business with the pack of cards.
  d.after(p=>{hook.part('Hook holder').visible=p>=33 && p<34})
  d.block((p,t)=>{
    hook.mood.damp = ease(p,14.72,15.49)*(1-.82*ease(p,29.62,29.97))
    hook.mood.wind = .13*Math.sin(.85*t)
    for (const [i,role] of hands.entries()) {
      const man = crew[role]
      man.mood.wind = .16*Math.sin(.67*t+.9*i)
      man.mood.damp = .24+.08*Math.cos(i)
    }
  })
  return {crew,hook}
}
export type Watch = ReturnType<typeof watch>

/** The chains travel with their two wearers' wrists (not with the
 * stationary row). The solves below run before any particular gesture,
 * the ironwork after it, including on the strike against the barrel. */
export function prisoners(d:Direction) {
  const lads = company(d,boys,row,[4.18,-.1])
  for(const [i,role] of boys.entries()) {
    const boy = lads[role], irons=manacles(d.s)
    d.contact((_p,t)=>{
      if (!boy.visible) return
      const tense = boy.mood.grief, lift=.036*Math.sin(2.7*t+i)+.091*tense
      const knuckles = mix(.152,.071,tense)
      boy.hand('left', boy.local(knuckles,.81+lift,.299),1,.53+tense*.4)
      boy.hand('right',boy.local(-knuckles,.856+lift,.273),1,.59+tense*.34)
    })
    d.after(()=>{
      irons.root.visible = boy.visible
      if (boy.visible) irons.fit(boy)
    })
  }
  return lads
}
export type Boys = ReturnType<typeof prisoners>

export const gunwale = vec(5.65,1.02,-1.65), plankEnd = vec(7.77,.14,2.7)
export const barrel = vec(3.55,.82,-.1)

/** A glance can begin on a noun and end on another, crossing a cut
 * between paragraphs of very different lengths. */
export function glance(a: Performer, from: Parameters<Performer['watch']>[0],
  to: Parameters<Performer['watch']>[0], u:number) {
  a.watch(from,1-u)
  a.watch(to,u)
}

/** Put the last phalanx on a mark. Measure the grip offset with the
 * fingers already in their working pose; undo the measuring solve before
 * blending in the gesture, so neither end of a partial reach can snap. */
export function forefinger(a:Performer,side:'left'|'right',target:Vector3,strength:number,
  forward:Vector3,palm:Vector3) {
  if(strength<=0) return
  const letter=side==='left'?'L':'R'
  const saved:[Object3D,Quaternion][]=[]
  if(strength<1) a.part('collar'+letter).traverse(o=>saved.push([o,o.quaternion.clone()]))
  const aim=a.hand(side,target,1,1.16,.017,palm,forward)
  aim.add(target).sub(a.at('f23'+letter))
  for(const [o,q] of saved) o.quaternion.copy(q)
  a.hand(side,aim,strength,1.16,.017,palm,forward)
}
