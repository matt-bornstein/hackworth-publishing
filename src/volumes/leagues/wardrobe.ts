import { Vector3 } from 'three'
import type { Actor, Blocking } from '../../cast'
import { appearance, changes, character, costume, ticket, type Part } from '../../cast/leagues/company'
import { tableaux } from '../../cast/leagues/tableaux'
import { atStation, type Crowd } from '../../cast/leagues/watches'
import { brass, bronze, gilt, ivory, paint, silver } from '../../furniture/finishes'
import { pi, radial, sequence, signs } from '../../furniture/workshop'
import { actor, type Cue } from '../../world/acting'
import type { Point, Stage } from '../../world/stage'
import { disposeScenery } from '../../world/workshop'
import { spyglass } from './ships'
import type { Visit } from './story'
import { book, form, gauge, green, ink, ring, sextant, stud, zero } from './yard'

export { roster } from '../../cast/leagues/company'
export { helmet } from '../../cast/leagues/diving'

const {cos,sin}=Math
const seal=paint('batiste',0x3d3435), white=paint('batiste',0xe9dcb3), ruby=paint('damask',0xa42827)

export function diving(v: Visit) {
  return ['shelf','meadow','forest','shadows','coral','glade','fishery','grotto','wrecks',
    'ridge','stonewood','city','icework'].includes(v.venue)||['boots','noLight','gift','shallow'].includes(v.motif)
}

export type Held = 'sextant'|'scope'|'paper'|'shell'|'notebook'|'cup'|'pearl'|'scarf'|'lamp'|
  'open'|'pen'|'watch'|'seal'|'bottle'|'roll'
function property(kind: Held) {
  return form(`Property · ${kind}`,m=>{
    switch(kind) {
      case 'sextant': return sextant(m)
      case 'scope': return spyglass(m)
      case 'open': return book(m,green,true)
      case 'watch': {
        gauge(m,zero,.047,.7)
        ring(m,gilt,[0,.054,0],.012,.003)
        m.tube(brass,[[0,.066,0],[.047,.028,0],[.078,-.121,0],[.116,-.033,0]],.0016,7,44)
        return
      }
      case 'seal':
        m.turn(ink,zero,[[-.082,.023],[0,.013],[.031,.019],[.071,.006]],19)
        m.disc(brass,[0,-.082,0],.024,.017)
        return
      case 'pen':
        m.rod(brass,[0,-.103,.031],[0,.148,0],.0025,.0032)
        for(let j=0;j<21;j++) for(const k of signs) {
          const f=j/21
          m.rod(ivory,[0,.036+f*.131,.013*(1-f)],[.021*sin(pi*f)*k,.079+f*.132,.015*(1-f)],.003,.001)
        }
        return
      case 'bottle':
        m.turn(green,zero,[[-.162,.036],[-.159,.043],[-.042,.045],[-.011,.024],[.049,.018]],25)
        m.disc(bronze,[0,.048,0],.021,.01)
        return
      case 'roll':
        m.disc(ivory,zero,.037,.307,27)
        for(const k of signs)m.hoop(ruby,[0,k*.042,0],.037,.007)
        return
      case 'notebook': case 'paper': {
        if(kind==='notebook') m.block(green,zero,[.154,.219,.028],.004)
        m.block(ivory,[0,0,.016],[.143,.204,.004],.001)
        for(let i=0;i<13;i++) m.block(ink,[.006,.077-i*.011,.019],[.08+.027*cos(i*9),.001,.001])
        stud(m,ruby,[.042,-.061,.019],.016)
        return
      }
      case 'scarf': return m.patch(white,12,10,(u,v)=>[u*.22,-v*.217,.033*sin(u*7+v*9)])
      case 'pearl':
        m.bead(seal,[0,-.049,0],[.052,.067,.047],23,11)
        m.hoop(gilt,zero,.022,.003)
        radial(9,a=>m.bead(ivory,[.021*cos(a),.016,.019*sin(a)],.011,13,7))
        return
      case 'shell':
        m.bead(paint('lacquer',0xd19080),zero,[.034,.067,.038],22,13)
        m.tube(ivory,sequence(69,i=>[.034*sin(i*.56),i*.00137-.043,.034*cos(i*.56)]),.004,6)
        return
      case 'cup':
        m.turn(silver,zero,[[-.064,.033],[-.056,.044],[.038,.05],[.045,.049],[.045,.043],[-.05,.038]],24)
        ring(m,brass,[.051,0,0],.032,.005)
        return
      case 'lamp':
        m.disc(bronze,[0,-.068,0],.069,.114)
        m.bead(paint('filament',0xadfafa),[0,-.176,0],[.061,.089,.061],20,12)
        m.hoop(brass,[0,-.181,0],.062,.007)
    }
  })
}

// Run after posing. A scope that has been dropped or handed off is under
// script control and no longer follows the eye of its original owner.
const aim = new Vector3(), forward = new Vector3(0, 0, 1)
export function focusScope(person: Actor) {
  const held = person.rightHand.getObjectByName('Nautilus · Property · scope')
  if (!held || held.parent !== person.rightHand) return
  person.root.getObjectByName('eyeR')!.getWorldPosition(aim)
  person.rightHand.worldToLocal(aim)
  if (aim.y < .42 && aim.z < -.121) {
    held.scale.z = Math.min(3.53, (aim.length() - .06) / .137)
    held.quaternion.setFromUnitVectors(forward, aim.normalize().negate())
  } else {
    held.rotation.set(-.43, .043, 0)
    held.scale.z = 1
  }
}

function fit(s: Stage, person: Actor, prop: Held) {
  const held=property(prop), details=s.script?.details??s.ticks
  if(prop==='open') {
    person.root.add(held)
    held.position.set(0,.869,.348)
    held.rotation.x=-.53
    // The left palm supports the outer board even when the right hand
    // leaves it to point to a word. A scripted hand-off takes precedence.
    const support=new Vector3()
    details.push(()=>{
      if(held.parent!==person.root)return
      person.root.worldToLocal(person.leftHand.getWorldPosition(support))
      held.position.set(support.x-.12,support.y-.006,support.z-.002)
    })
  } else person.rightHand.add(held)
  if(prop==='paper'||prop==='notebook')held.rotation.x=-.24
  if(prop==='watch')held.rotation.x=-.556
  if(prop==='scope')details.push(()=>focusScope(person))
  s.cleanup.push(()=>disposeScenery(held))
}

type Call = { delay:number; suit:boolean; prop?:Held; level?:number; blocking?:Blocking }

export function performer(s: Stage, v: Visit, part: Part, at: Point, facing: Point|number, cue: Cue,
  {delay,suit,prop,level,blocking}: Call) {
  const [name,,,scale]=part
  const id=character(v,part), look=changes(v,id,suit)
  tableaux(s,v,id)
  return actor(s,appearance(id,look.from,look.to),...at,facing,cue,{
    name,scale,delay,blocking,y:level??s.heightAt(...at),
    fit:person=>{
      costume(s,v,person,id,look,prop==='lamp')
      if(prop)fit(s,person,prop)
    },
  })
}

const stations=new WeakMap<Stage,Map<Crowd,number>>()
const labels: Record<Crowd,string> = {
  crew:'Sailor',watch:'Lookout',press:'Typesetter',lady:'Traveller',miner:'Miner',diver:'Diver',
  islander:'Island elder',porter:'Porter',mourner:'Crewman',oarsman:'Oarsman',teacher:'Reader',
}
export function extra(s: Stage, v: Visit, type: Crowd, x: number, z: number, face: Point|number,
  cue: Cue, blocking?: Blocking, level?: number, presence?: [first:number,last?:number]) {
  const index=s.company.length+1
  const watch=stations.get(s)??new Map<Crowd,number>()
  stations.set(s,watch)
  const number=watch.get(type)??0
  watch.set(type,number+1)
  const part=ticket(atStation(v,type,number),`${labels[type]} ${index}`)
  s.company.push(()=>{
    const suit=type==='diver'||type==='mourner'
    const prop=type==='press'?'paper':type==='miner'?'lamp':undefined
    const pivot=performer(s,v,part,[x,z],face,cue,{delay:1.88*index,suit,prop,level,blocking})
    const details=s.script?.details??s.ticks
    if(presence) details.push((_,line)=>{
      const p=line%10000
      pivot.visible=p>=presence[0]&&p<=(presence[1]??Infinity)
    })
  })
}
