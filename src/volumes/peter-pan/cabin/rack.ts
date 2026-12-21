import type { Group } from 'three'
import { front, pi, signs } from '../../../furniture/workshop'
import { vec, type Performer } from '../direction'
import { prop } from '../props'
import { bolt, carve, heart, iron, oak, pinchbeck, station, zero } from '../ship/yard'
import { boys, edge, type Boy, type Deck } from './company'
import { unlocking } from './irons'
import { searchlight } from './light'

export type Armed = 'peter' | Exclude<Boy,'slightly'>
const order = ['peter',...unlocking] as const
export function slot(i: number) {
  return vec(1.007,.802,8.061+i*.172)
}

/** Close to the inside of the starboard jamb, prizes from ships of
 * every size. The blades stand point down in separate slotted cradles.
 * A lamp, not a sword, is waiting for Slightly. */
export function rack(c: Deck) {
  const {s,start}=c.d
  const wall=station(s,'The cabin · boarding rack')
  s.block(1.22,8.744,.471,1.599)
  carve(wall,'Slotted oak and individual brass crooks',m=>{
    m.block(heart,[1.415,.665,8.744],[.051,1.104,1.608],.009)
    for(const y of [.212,.524,.763,1.09]) {
      m.block(oak,[1.364,y,8.744],[.089,.074,1.649],.007)
      for(const k of signs) m.at([1.314,y,8.744+k*.766],[0,0,pi/2],()=>bolt(m,zero,.012))
    }
    for (const [i,role] of order.entries()) {
      const z=slot(i).z
      if (role==='slightly') {
        m.block(oak,[1.143,.418,z],[.477,.038,.22],.007)
        m.block(pinchbeck,[.928,.442,z],[.014,.018,.22],.002)
        for (const k of signs) {
          m.rod(iron,[.947,.409,z+k*.074],[1.316,.189,z+k*.074],.014)
        }
        continue
      }
      for (const h of [.707,.386]) {
        const curve=h>.5 ? .064 : .026
        m.block(heart,[1.202,h,z],[.292,.052,.068],.005)
        for (const k of signs) m.tube(pinchbeck,[
          [1.338,h+.041,z+k*.02],[1.174,h+.001,z+k*.02],[1.057,h,z+k*.022],
          [1.006,h,z+k*.025],[.973,h+.008,z+k*.025],[.968,h+curve,z+k*.023],
        ],.0074,11,28)
        m.at([1.067,h,z],front,()=>m.hoop(iron,zero,.023,.005,26,7))
        bolt(m,[1.102,h+.026,z],.008,pinchbeck)
      }
    }
  })
  const swords={} as Record<Armed,Group>
  for (const [i,k] of order.entries()) {
    if (k==='slightly') continue
    const sword=prop(s,k==='michaelIsland'?'dagger':'sword')
    sword.name=`Boarding steel · ${k}`
    sword.position.copy(slot(i))
    sword.rotation.x=pi
    swords[k]=sword
  }
  const light=searchlight(s)
  if (start<54) c.d.after((_p,t)=>light(t,slot(order.indexOf('slightly')),-pi/2,0,0,vec(0,0,0),0))
  return {swords,light}
}

export type Rack = ReturnType<typeof rack>

export function carry(a: Performer, sword: Group, reached=1) {
  const grip=a.hand('right',a.local(-.28,1.04,.32),reached,.93)
  edge(sword,grip,a.local(-.36,1.52,.777))
}

export function hiddenArms(c: Deck, arms: Rack, t: number) {
  for (const key of boys) {
    const a=c.child[key]
    if (key==='slightly') {
      const grip=a.hand('right',a.local(-.28,1.015,.34),1,.86)
      arms.light(t,grip,a.yaw,.11*Math.sin(t*2.1),0,vec(0,0,0))
    } else carry(a,arms.swords[key])
  }
}
