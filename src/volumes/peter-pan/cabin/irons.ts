import { InstancedMesh, Matrix4, Quaternion, Vector3 } from 'three'
import { front, pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { ease, hold, mix, point, vec, type Performer } from '../direction'
import { brass, bronze, centre, gold, iron, joint, mark, silver, work } from '../props/bench'
import { boys, type Boy, type Deck } from './company'

const {sin,cos} = Math

// The last in through the door is the nearest to the lock. A circle
// leaves Peter one pivot, rather than eight crossings in the dark.
export const unlocking = ['johnIsland','michaelIsland','twin2','curly','slightly','twin1','nibs','tootles'] as const
export const centreX=.104, centreZ=10.885
export function station(i: number) {
  const angle=pi-(i+.5)*pi/4
  return { angle, x: centreX+.758*sin(angle), z: centreZ+.758*cos(angle) }
}

/** The bit is small enough for the actual keyhole. The open bow and
 * turned shoulder, two metal stocks, wards, solder and beading are drawn
 * in millimetres. The little point beyond the shoulder enters the lock. */
export function wardKey(s: Stage) {
  const key=joint(s.live,'The cabin key')
  key.position.copy(onDesk)
  key.quaternion.copy(lying)
  mark(key,'bit',0,0,.068)
  work(key,'Key · scroll bow and milled shoulder','brass',m=>{
    for (const k of signs) {
      const path=sequence<P>(84,i=>{
        const a=tau*i/84
        return [16*sin(a),1.73*k,12.7*cos(a)-1]
      })
      m.tube(brass,path,1.87,12,0,true)
      m.tube(gold,path.map(([x,y,z])=>[x*.96,y*1.72,z*.96]),.56,7,0,true)
      m.tube(bronze,[[0,k*2.09,7.4],[7.5,k*2.1,1],[8.1,k*2.08,-3.1],[4,k*2.1,-4.6],
        [3,k*2.1,-2.9],[4.2,k*2.1,-1.6]],[1.32,1.1,.77],8,32)
    }
    radial(24,a=>m.bead(gold,[16*sin(a),0,12.7*cos(a)-1],[1.16,1.74,1.17],10,5))
    m.at(centre,front,()=>{
      m.turn(brass,centre,[[4,0],[5,2.35],[8,2.94],[11,3],[14,5.65],[16,6.12],
        [17,5.49],[18,3.9],[21,3.5],[24,4.14],[26,3.4]],36)
      for(const y of [16,19,24]) m.hoop(gold,[0,y,0],y===16?5.6:3.93,.72,40,8)
    })
  })
  work(key,'Key · hollow pipe, wards and bit','steel',m=>{
    m.at(centre,front,()=>{
      m.turn(silver,centre,[[23,2.52],[26,2.71],[35,2.11],[43,2.04],[48,2.38],
        [51,2.58],[53,3.2],[55,3.1],[57,2.3],[74,2.29],[74,1.41],[66,1.41]],32,1,false)
      for(const z of [28,45,49,53,58,59.1,60.2]) m.hoop(iron,[0,z,0],z===53?3.23:2.38,.36,28,6)
    })
    for(const z of [65.5,68.4,72.2]) {
      m.block(iron,[0,-3.46,z],[2.27,5.33,1.85],.22)
      m.block(silver,[0,-5.81,z],[2.41,1.43,1.88],.24)
    }
  })
  return key
}

const onDesk=vec(.862,.786,12.956)
const carpet=vec(.133,.014,10.421)
const lying=new Quaternion().setFromAxisAngle(vec(0,1,0),.73)

/** Reuse both cuffs and the same fifteen working links. Let their long
 * arc fall first, then roll the cuffs flat on top. The landing marks do
 * not follow the child's wrist when he takes flight. */
function landed(iron: Deck['irons'][number], player: Performer, i: number) {
  const cuffs=signs.map(k=>iron.root.getObjectByName(k<0?'Iron · right':'Iron · left')!)
  const links=iron.root.getObjectByName('Iron · alternating eyes')
  if (!(links instanceof InstancedMesh)) throw new Error('Missing chain of the wrist irons')
  const {x,z,angle}=station(i)
  const lay=new Quaternion().setFromAxisAngle(vec(0,1,0),angle)
  const at=(u:number,h:number,v:number)=>vec(u,h,v).applyQuaternion(lay).add(vec(x,0,z))
  const n=links.count, radius=.036*n/pi
  const flat=sequence(n,j=>{
    const a=pi*(j+.5)/n
    const q=lay.clone().multiply(new Quaternion().setFromAxisAngle(vec(0,1,0),a-pi/2))
    if (j%2) q.multiply(new Quaternion().setFromAxisAngle(vec(1,0,0),pi/2))
    return {q,pos:at(-radius*cos(a),.023,radius*sin(a))}
  })
  const ends=signs.map(k=>at(radius*k,.027,-.057*player.scale))
  const m=new Matrix4(), rot=new Quaternion(), pos=new Vector3(), scale=vec(1,1,1)
  const unit=vec(1,1,1)
  return (fall:number) => {
    if (fall<1) iron.fit(player)
    if (!fall) return
    for (const [j,cuff] of cuffs.entries()) {
      cuff.scale.setScalar(player.scale)
      if (fall===1) {
        cuff.position.copy(ends[j])
        cuff.quaternion.copy(lay)
      } else {
        cuff.position.lerp(ends[j],fall*fall)
        cuff.quaternion.slerp(lay,fall)
      }
    }
    for (const [j,end] of flat.entries()) {
      if (fall===1) m.compose(end.pos,end.q,unit)
      else {
        links.getMatrixAt(j,m)
        m.decompose(pos,rot,scale)
        const u=ease(fall,0,1-.24*sin(pi*j/n))
        m.compose(pos.lerp(end.pos,u*u),rot.slerp(end.q,u),scale.lerp(unit,u))
      }
      links.setMatrixAt(j,m)
    }
    links.boundingBox=links.boundingSphere=null
    links.instanceMatrix.needsUpdate=true
  }
}

export function release(c: Deck, locks: number[], found: number) {
  const {d,peter,child}=c
  const key=wardKey(d.s)
  const times=locks.map(p=>d.phase(p))
  const g=unlocking.map((k,i)=>{
    const iron=c.irons[boys.indexOf(k)]
    return { at:times[i], a:child[k], iron, chain:landed(iron,child[k],i) }
  })
  const start=d.phase(found)
  const free=times[7]+.22
  const spine=vec(0,0,1)
  const settle=lying.clone().multiply(new Quaternion().setFromAxisAngle(vec(0,1,0),pi*.5))

  d.contact((_p,t) => {
    const open=ease(t,free,free+.41)
    for (const {a,at,chain} of g) {
      const close=hold(t-at,-.53,-.24,.22,.66)
      if (t<at+.66) {
        const keep=1-ease(t-at,.18,.66)
        const wrist = a.at('chest',.082,-.121,.335)
        wrist.lerp(a.local(.017,mix(1.298,1.104,ease(a.scale,.57,.84)),.485),close)
        a.hand('left',wrist,keep,.28)
        a.hand('right',a.at('chest',-.117,-.116,.303),keep,.39)
      }
      chain(ease(t-at,.177,.593))
    }
    if (t<start-.65 || open===1) {
      key.position.copy(open===1?carpet:onDesk)
      key.quaternion.copy(open===1?settle:lying)
      return
    }
    const lift=ease(t,start-.06,start+.54)
    const hand=peter.local(-.178,1.07,.346)
    const grip=onDesk.clone().lerp(hand,lift)
    key.quaternion.copy(lying).slerp(peter.pivot.quaternion,lift)
    const active=g.find(({at})=>t>=at-.32 && t<at+.25)
    if (active) {
      const {at,a,iron}=active, elapsed=t-at
      const work=hold(elapsed,-.32,-.052,.069,.25)
      const centre=point(iron.lock)
      // The lock belongs to the scaled cuff; the one key is full-sized.
      const entry=point(iron.lock,0,0,.068/a.scale)
      grip.lerp(entry,work)
      const aim=centre.sub(entry).normalize()
      const q=new Quaternion().setFromUnitVectors(spine,aim)
      q.multiply(new Quaternion().setFromAxisAngle(spine,1.64*ease(elapsed,-.046,.069)))
      key.quaternion.slerp(q,work)
      peter.hand('left',a.at('handR'),work*.88,.32)
    }
    const handle=peter.hand('right',grip,ease(t,start-.65,start-.06)*(1-open),.62,.43)
    key.position.copy(t<start-.06?onDesk:handle).lerp(carpet,open*open)
    key.quaternion.slerp(settle,open)
  })
}

export function afterwards(c: Deck) {
  const key=wardKey(c.d.s)
  key.position.copy(carpet)
  key.quaternion.copy(lying).multiply(new Quaternion().setFromAxisAngle(vec(0,1,0),pi*.5))
  unlocking.forEach((k,i)=>landed(c.irons[boys.indexOf(k)],c.child[k],i)(1))
}

export function keyStation(k: Boy) {
  return station(unlocking.indexOf(k))
}
