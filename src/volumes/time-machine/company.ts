import { SkinnedMesh, type Group, type Object3D } from 'three'
import type { Actor } from '../../cast'
import { appearance, continuity, local } from '../../cast/time-machine/production'
import { company, type Player } from '../../cast/time-machine/studies'
import { brass, bronze, ebony, gilt, ivory, lit, paint, rosewood } from '../../furniture/finishes'
import { front, oval, radial, signs, type P } from '../../furniture/workshop'
import { actor, type Cue } from '../../world/acting'
import type { Point, Stage } from '../../world/stage'
import { disposeScenery, spark } from '../../world/workshop'
import { blush, iron, mount, origin, pocketWatch, posy, seaGlass, wreath, type Draw } from './atelier'
import type { Visit } from './story'

export type { Player }
const { sin,cos } = Math
type HandProp = 'garland'|'mallows'|'match'|'proof'|'watch'|'note'|'camera'|'lamp'|'lever'|'fruit'
type Options = {
  y?:number; parent?:Group; prop?:HandProp|'drink'|'book'; colour?:string; hat?:boolean
  delay?:number; speed?:number; flowers?:boolean; variant?:number; sleeping?:boolean
  fit?:(a:Actor)=>void
}

function attachment(s:Stage,parent:Object3D,key:string,draw:Draw,at:P=origin) {
  const obj = mount(parent,key,at,0,draw)
  // Actor.dispose detaches the entire rig before the stage's normal sweep.
  s.cleanup.push(()=>disposeScenery(obj))
  return obj
}

function props(s:Stage,v:Visit,a:Actor,item:HandProp) {
  const hand = a.rightHand
  const object = attachment(s,hand,`In hand · ${item}`,m=>{
    switch(item) {
      case 'mallows': return posy(m)
      case 'proof': return posy(m,true)
      case 'garland': return m.at([0,-.135,.018],front,()=>wreath(m,.14))
      case 'note':
        m.block(ivory,[0,.063,.018],[.135,.198,.003])
        for(let i=0;i<6;i++) m.block(iron,[0,.134-i*.014,.02],[.089-.01*cos(3*i),.0013,.001])
        m.bead(blush,[.032,.003,.021],[.018,.018,.002])
        m.at([.032,.003,.023],front,()=>{
          m.hoop(rosewood,origin,.012,.0009,22,5)
          m.rod(rosewood,[-.007,0,0],[.007,0,0],.001)
          m.rod(rosewood,[0,0,.007],[0,0,-.008],.001)
        })
        return
      case 'watch': return pocketWatch(m)
      case 'lever':
        m.disc(ivory,origin,.017,.172,24)
        m.bead(brass,[0,-.08,0],[.023,.01,.023])
        m.bead(amberGlass,[0,.09,0],.023)
        return
      case 'lamp':
        m.at([0,-.132,.021],front,()=>m.hoop(iron,origin,.136,.006))
        m.turn(brass,[0,-.411,.021],[[0,.087],[.032,.091],[.05,.064],[.079,.047],[.094,.057]],28)
        m.bead(lit,[0,-.265,.021],[.041,.092,.041],20,9)
        m.disc(paint('glass',0xffd193),[0,-.265,.021],.074,.182)
        m.disc(brass,[0,-.166,.021],.08,.023)
        return
      case 'camera':
        m.tube(rosewood,[[-.055,-.074,0],[-.054,0,0],[.054,0,0],[.055,-.074,0]],.012,8,18)
        m.block(ebony,[0,-.125,0],[.25,.174,.204],.012)
        for (const k of signs) {
          m.outline(brass,[0,-.125+k*.078,0],oval(.251,.213,.012),.004)
          m.bead(gilt,[k*.098,-.122,.105],.012)
          m.block(rosewood,[.125*k,-.125,-.075],[.009,.149,.021],.003)
          m.rod(brass,[.129*k,-.158,-.081],[.129*k,-.096,-.081],.0034)
          for(const j of signs) m.bead(gilt,[.121*k,-.125+j*.062,-.103],.005)
        }
        // Viewfinder, knurled winding drum and brass lens retaining ring.
        m.block(iron,[-.087,-.061,.097],[.041,.024,.03],.003)
        m.block(seaGlass,[-.087,-.061,.114],[.029,.017,.006],.002)
        m.disc(iron,[.089,-.036,-.064],.021,.021)
        m.flutes(brass,[.089,-.026,-.064],24,[[-.006,.023,.002],[.009,.023,.002]])
        m.disc(gilt,[.089,-.016,-.064],.014,.003)
        m.at([0,-.119,.114],front,()=>{
          m.disc(iron,origin,.071,.041)
          m.hoop(brass,[0,.027,0],.056,.007)
          radial(36,(a,i)=>m.at(origin,[0,a,0],()=>{
            m.block(i%3?gilt:ivory,[0,.021,.066],[.0016,.002,i%3?.004:.008])
          }))
          m.disc(ebony,[0,.028,0],.052,.01,32)
          m.bead(seaGlass,[0,.037,0],[.048,.016,.048],22,11)
        })
        return
      case 'fruit':
        m.bead(blush,[0,.028,0],[.059,.064,.069],22,12)
        m.rod(bronze,[0,.077,0],[.019,.124,0],.004)
        return
      case 'match':
        m.rod(ivory,[0,-.024,0],[0,.085,0],.0027)
        m.bead(lit,[0,.098,0],[.008,.021,.009])
    }
  })
  if (item==='camera') attachment(s,a.leftHand,'A packed knapsack',m=>{
    const leather=paint('damask',0x80502f)
    m.block(leather,[0,-.178,.02],[.25,.291,.237],.03)
    m.block(leather,[0,-.102,.126],[.239,.109,.043],.014,.028)
    m.tube(rosewood,[[-.068,-.048,0],[-.051,.014,0],[.052,.014,0],[.068,-.048,0]],.013,7,16)
    for(const k of signs) {
      m.block(rosewood,[k*.082,-.178,.02],[.031,.306,.249],.011)
      m.block(rosewood,[k*.082,-.148,.148],[.031,.169,.012],.004)
      m.at([k*.082,-.168,.155],front,()=>{
        m.outline(gilt,origin,oval(.043,.053,.007),.003,8)
        m.rod(gilt,[0,.002,-.025],[0,.003,.018],.002)
      })
      for(let j=0;j<12;j++)for(const side of signs) {
        const x=k*.082+side*.011, y=-.079-j*.012
        m.rod(ivory,[x,y,.155],[x,y-.006,.155],.00062)
      }
      m.tube(rosewood,[[k*.079,-.054,-.098],[k*.115,-.102,-.152],
        [k*.119,-.218,-.146],[k*.078,-.304,-.108]],.011,8,24)
    }
  })
  if (item==='match'||item==='lamp') {
    const y=item==='lamp'?-.26:.1
    const flame = spark(object,0,y,0,0xffab58,item==='lamp'?.84:.31,.7)
    const glow = s.lightAt(0,y,0,0xffbf77,item==='lamp'?2:.39,2.3)
    object.add(glow)
    const details = s.script?.details ?? s.ticks
    details.push((t:number,line:number)=>{
      flame.scale.y = (item==='lamp'?.84:.33)*(.88+.18*sin(t*14))
      if (item==='match') {
        object.visible = v.beat!=='tears'||line>=v.turn!
        glow.intensity = .41+.08*cos(t*12)
      }
    })
  }
  return object
}
const amberGlass = paint('prism',0xe99546)

function costume(s:Stage,v:Visit,a:Actor,who:Player,options:Options) {
  const details = s.script?.details ?? s.ticks
  const joint = (name:string)=>a.root.getObjectByName(name)!
  const [,,,,width,height] = company[who]
  a.root.scale.x = width/height
  a.root.scale.z = Math.sqrt(a.root.scale.x)
  if(options.speed) {
    const sample=a.act, rate=options.speed
    a.act=(cue,t,intensity,blocking)=>sample(cue,t*rate,intensity,blocking)
  }
  const change=continuity(a,v)
  if(change) details.push(change)
  if(who==='traveller') {
    if(options.flowers) {
      const chain=attachment(s,joint('neck'),'A garland of living flowers',m=>{
        m.at([0,-.024,.022],[.67,0,0],()=>wreath(m,.207))
      })
      if(v.beat==='thunder') details.push((_:number,line:number)=>{chain.visible=local(v,line)>=6.251})
    }
    if(v.beat==='pockets'||v.beat==='ford') {
      const flowers=attachment(s,joint('waist'),'A useful pocket',m=>posy(m),[.162,.116,.126])
      if(v.beat==='pockets') details.push((_:number,line:number)=>{flowers.visible=local(v,line)>=5.456})
    }
  }
  if(options.sleeping) {
    const head=joint('head'), face=joint('Face')
    details.push(()=>{
      head.rotateX(.34)
      head.rotateZ(.19)
      if(face instanceof SkinnedMesh) face.morphTargetInfluences![face.morphTargetDictionary!.blink]=1
    })
  }
  const item=options.prop
  if(item && item!=='book' && item!=='drink') props(s,v,a,item)
}

const walkOns = new WeakMap<Stage,Partial<Record<Player,number>>>()
function supporting(s:Stage,who:Player) {
  const count=company[who][3]
  if(count===1)return 0
  const next:Partial<Record<Player,number>>=walkOns.get(s)??{}
  walkOns.set(s,next)
  const id=next[who]??0
  next[who]=(id+1)%count
  return id
}

export function play(s:Stage,v:Visit,who:Player,at:Point,face:number|Point,cue:Cue,options:Options={}) {
  const [name,,,,,height] = company[who]
  const variant = options.variant??supporting(s,who)
  const role = appearance(v,who,variant,options.hat,options.colour)
  const prop = options.prop==='drink'||options.prop==='book'?options.prop:undefined
  return actor(s,role,...at,face,cue,{
    name,prop,parent:options.parent,scale:height,
    y:options.y??(options.parent?0:s.heightAt(...at)),delay:options.delay??variant*.71,
    fit:a=>{
      costume(s,v,a,who,options)
      options.fit?.(a)
    },
  })
}
