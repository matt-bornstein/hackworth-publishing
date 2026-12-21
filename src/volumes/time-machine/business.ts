import { type Object3D, type SkinnedMesh } from 'three'
import { Joint, Leg } from '../../cast/rig'
import { brass, bronze, ebony, ivory, lit, paint, silver } from '../../furniture/finishes'
import { type P, type Workshop } from '../../furniture/workshop'
import { group, spark } from '../../world/workshop'
import { iron, mount, origin } from './atelier'
import { arc, between, ease, hold, mix, point, type Part, type Score } from './blocking'

export function carry(object:Object3D,actor:Part,socket='rightHand',x=0,y=0,z=0) {
  const hand=actor.part(socket)
  object.position.set(...point(hand,x,y,z))
  hand.getWorldQuaternion(object.quaternion)
}

export function bend(p:Part,value:(at:number)=>number,r:Score) {
  r.posture(at=>{
    const lean=value(at)
    p.part('waist').rotateX(lean)
    p.part('neck').rotateX(-.42*lean)
  })
}

export function limp(r:Score,actor:Part,from:number,to:number) {
  r.posture(p=>{
    if(p<from||p>=to||actor.pose!=='walk')return
    const step=actor.part('footL').position
    const heel=actor.at('footL'),toe=actor.at('footR')
    const weight=Math.sin(actor.root.rotation.y)*(heel[0]-toe[0])+Math.cos(actor.root.rotation.y)*(heel[2]-toe[2])
    actor.part('waist').rotateZ(.063+.13*weight)
    actor.part('footL').rotateX(.11+.06*Math.abs(step.z))
    actor.part('head').rotateZ(-.04)
  })
}

/** Sitting on open grass is lower than a chair: move the pelvis, then
 * solve both legs forwards to heels on the ground rather than burying
 * the calves or raising the ground below the actor. */
export function grass(r:Score,actor:Part,from:number,to:number) {
  function fit() {
    const face=actor.part('Face') as SkinnedMesh
    const bones=Object.fromEntries(face.skeleton.bones.map(b=>[b.name,b]))
    const hips=new Joint(bones.hips)
    const legs=[new Leg(bones,hips,-1),new Leg(bones,hips,1)]
    return {hips,legs}
  }
  let rig:ReturnType<typeof fit>|undefined
  r.posture(p=>{
    if(p<from||p>=to)return
    const {hips,legs}=rig??=fit()
    hips.bone.position.y=.123
    hips.rotation.copy(hips.bone.quaternion)
    hips.locate()
    for(const leg of legs){
      leg.plant(.193,.713+leg.side*.046,0,-.552,leg.side*.189)
      leg.target.y=.103
      leg.solve()
    }
  })
}

export function meet(a:Part,b:Part,from:number,to:number,offset:P=[.202,1.022,.284]) {
  a.hand('left',from,to,()=>point(a.root,...offset))
  b.hand('right',from,to,()=>a.at('leftHand'))
}

/** In a grapple the second performer follows the retreating sleeve, not a
 * fixed position on the floor. Take up the slack in the approach step before
 * the fingers close, and release back onto the authored route afterwards.
 * The reach is measured from the shoulder, allowing for the shorter rigs. */
export function grasp(r:Score,actor:Part,side:'left'|'right',approach:number,from:number,to:number,
  withdraw:number,target:(p:number)=>P) {
  r.frame(p=>{
    const contact=hold(p,approach,from,to,withdraw)
    if(!contact)return
    const [x,y,z]=actor.at(side==='left'?'armL':'armR')
    const [u,v,w]=target(p)
    const distance=Math.hypot(u-x,w-z)
    const radius=actor.root.scale.y*.601
    const forward=Math.sqrt(Math.max(.033,radius*radius-(v-y)**2))
    if(distance<=forward)return
    const step=contact*Math.min(.517,distance-forward)/distance
    const pos=actor.root.position
    pos.x+=(u-x)*step
    pos.z+=(w-z)*step
  })
  actor.hand(side,from,to,target)
}

/** The match, its flare and the real point light fall as one object.
 * A dropped match goes dark before the next one can be struck. */
export function match(r:Score,actor:Part,strike:number,spent:number,drop?:P,side='rightHand') {
  const stick=group(r.s.live)
  stick.name='Safety match'
  mount(stick,'Deal splinter',origin,0,m=>{
    m.rod(ivory,[0,-.026,0],[0,.087,0],.0031)
    m.bead(ebony,[0,.089,0],.005)
  })
  const flame=mount(stick,'Sulphur flame',[0,.091,0],0,m=>{
    m.bead(lit,[0,.017,0],[.013,.031,.014])
    m.bead(paint('filament',0xff752c),[0,.049,0],[.007,.02,.009])
  })
  spark(flame,0,.022,0,0xffb85f,.38,.78)
  const lamp=r.s.lightAt(0,.023,0,0xffbc60,1.96,3.86)
  flame.add(lamp)
  const span=spent-strike
  r.frame(p=>{
    const f=ease(p,strike,spent)
    const light=p<strike?0:(.61+.39*ease(p,strike,strike+span*.04))*(1-ease(p,spent-span*.07,spent))
    stick.visible=p>=strike-.01&&(drop!==undefined||p<spent)
    flame.visible=light>0
    flame.position.y=.088-.062*f
    flame.scale.y=.79+.43*Math.sin(f*14)**2
    lamp.intensity=light*(1.79+.26*Math.cos(f*26))
    carry(stick,actor,side)
    if(drop){
      const progress=ease(p,spent-span*.13,spent+.019)
      stick.position.set(...between(stick.position.toArray(),drop,progress))
      stick.rotation.z+=progress*7.85
    }
  })
  return stick
}

export function matchbox(m:Workshop) {
  m.block(bronze,origin,[.102,.055,.074],.007)
  m.block(ivory,[0,.027,0],[.089,.003,.064])
  m.block(iron,[.051,0,0],[.002,.041,.061])
  for(let i=-2;i<=2;i++)m.block(brass,[i*.014,.03,0],[.006,.003,.043])
}

export function mace(m:Workshop) {
  m.turn(iron,origin,[[-.157,.024],[-.106,.029],[0,.027],[.598,.021],[.674,.037],[.703,.042]],24)
  m.bead(ebony,[0,.733,0],[.059,.106,.062],21,16)
  m.hoop(silver,[0,.729,0],.062,.008)
  for(let j=0;j<8;j++)m.hoop(bronze,[0,j*.015-.069,0],.03,.003)
}

export function bar(r:Score,player:Part,from=r.start,to=Infinity) {
  const shaft=mount(r.s.live,'Iron bar',origin,0,mace)
  r.frame(p=>{
    shaft.visible=p>=from&&p<to
    carry(shaft,player)
    shaft.rotateX(.531)
  })
  return shaft
}

/** At a transfer the smaller body is supported on the left, leaving
 * the right hand free to hold the iron. Use vertical lift only while
 * picking up and setting down, with no disappearing duplicate figure. */
export function lift(r:Score,host:Part,friend:Part,a:number,b:number,c=Infinity,d=Infinity,high=false) {
  const weight=(p:number)=>ease(p,a,b)*(1-(p<c?0:ease(p,c,d)))
  host.hand('left',a,d,p=>point(host.root,.334,.73+weight(p)*(high?.66:.27),.231))
  r.posture(p=>{
    const w=weight(p)
    if(!w)return
    const end=point(host.root,.319,high?1.094:.642,high?-.064:.16)
    const g=friend.root
    g.position.set(...between(g.position.toArray(),end,w))
    g.rotation.x=mix(g.rotation.x,.123,w)
    g.rotation.y=mix(g.rotation.y,host.root.rotation.y-(high?.36:1.51),w)
    g.rotation.z+=.27*w
  })
  friend.do(b,c,'sit')
  friend.hand('left',b,c,()=>host.at('neck',.092,.029,.062))
  friend.hand('right',b,c,()=>host.at('neck',-.073,.021,-.046))
}

export function throwTo(o:Object3D,at:P,landing:P,progress:number,peak:number) {
  o.position.set(...between(at,landing,progress))
  o.position.y+=peak*arc(progress,0,1)
  o.rotation.set(1.57*progress,progress*3.1,6.28*progress)
}
