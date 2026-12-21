import { Quaternion } from 'three'
import { sequence, signs } from '../../../furniture/workshop'
import { group } from '../../../world/workshop'
import { ease, hold, mix, point, vec, type Direction } from '../direction'
import { prop } from '../props'
import { bolt, bottle, carve, heart, hemp, iron, oak, oxblood, pinchbeck, shroud, tar, zero } from '../ship/yard'

const {sin}=Math

/** VIII:18, a recollection in the water behind the boat. A section of
 * the Roger comes up with her; the captive herself stays on the thwart.
 * The ladder is unguarded. Sail and ship disappear back into her silence. */
export function boarding(d: Direction, climb:number, knife:number, watch:number, boast:number, night:number) {
  const ship=group(d.s.live,-7.65,0,-2.04)
  ship.name='Tiger Lily remembers the undefended ship'
  const memory=d.actor('lily',0,0)
  memory.pivot.name='Tiger Lily · boarding'
  const blade=prop(d.s,'dagger')
  blade.name='Tiger Lily · knife across the teeth'
  const gleam=d.s.lightAt(-7.14,2.92,-.84,0x85d5ff,0,3.85)
  gleam.name='Blue edge of the empty ladder'
  const first=-.456, step=.296
  carve(ship,'Roger · boarding battens and ratlines',m=>{
    // Each end of the counter curves away under the surface.
    for(let j=0;j<11;j++) {
      const y=-.51+j*.265
      for(let k=0;k<2;k++) m.patch(k?tar:j===9?oxblood:j===10?bottle:heart,57,5,(u,v)=>{
        const x=2*u-1, edge=[0,.017,.027,.027,.024,.016][Math.round(v*5)]
        return [2.48*x,y+.265*v-3.2*x**4,(k?-.109:edge)-.08*x*x,
          .41+.58*Math.sin(Math.PI*(v*.77+.11)),x*2.48+.25*j,y+.265*v]
      },false,k===1)
    }
    for(const s of signs) {
      m.tube(heart,sequence(51,i=>{
        const x=i/50
        return [s*2.48*x,2.391-3.2*x**4,-.08*x*x]
      }),.07,14)
      for(const z of [.053,.169]) m.tube(shroud,[[s*.347,-.71,z],[s*.351,.84,z],
        [s*.346,2.314,z],[s*.345,2.449,.057],[s*.341,2.42,-.078]],.019,12,115,false,.06)
      for(let j=0;j<3;j++) m.tube(hemp,[[s*(.79+.163*j),1.34,.013],
        [s*(.85+.158*j),1.96,.096],[s*(.57+.066*j),3.55,-.084]],.016,12,89,false,.067)
      for(let k=0;k<2;k++) {
        const x=s*(.82+.53*k)
        m.block(tar,[x,.25,.032],[.13,1.56,.064],.011)
        for(let j=0;j<6;j++) m.at([x,-.32+.231*j,.063],[Math.PI/2,0,0],()=>bolt(m,zero,.015,iron))
      }
    }
    for(let j=0;j<10;j++) {
      const y=first+j*step
      m.block(oak,[0,y-.031,.127],[.811,.062,.16],.011)
      for(const s of signs) {
        m.block(iron,[s*.344,y-.03,.126],[.055,.072,.172],.006)
        bolt(m,[s*.344,y+.004,.13],.011,pinchbeck)
        for(const z of [.053,.169]) {
          m.hoop(hemp,[s*.351,y-.082,z],.019,.006,14,6)
          m.hoop(hemp,[s*.351,y-.071,z],.019,.006,14,6)
        }
      }
    }
  })
  const salute=d.phase(knife), down=d.phase(boast)
  const open=d.phase(18), end=d.phase(night)
  d.block((p,t)=>{
    const show=hold(t,open-1.25,d.phase(climb),down,end)
    const rung=3*ease(t,open,d.phase(watch))
    ship.position.y=-4.51*(1-show)
    ship.visible=memory.visible=blade.visible=show>.001
    gleam.intensity=show*3.54
    const foot=point(ship,.018*sin(rung*Math.PI),first+rung*step,.37)
    memory.place(foot.x,foot.z,Math.PI,foot.y,.12)
    memory.stride(rung*.276,.51*show)
    memory.mood.nod=-.23
    memory.mood.twist=.13*sin(rung*Math.PI)
    memory.mood.brow=-.41*show
    memory.mood.damp=1
    memory.watch(point(ship,mix(.73,-.84,ease(p,knife,watch)),2.72,-.05))
  })
  d.contact((_p,t)=>{
    if(!memory.visible) return
    const phase=3*ease(t,open,d.phase(watch))
    for(const k of signs) {
      const i=Math.floor(phase+.5*k)
      const f=ease(phase+.5*k-i,.18,.87)
      const aim=point(ship,.31*k,first+(4.94+i+f-.5*k)*step,.196+.083*sin(f*Math.PI))
      memory.hand(k<0?'left':'right',aim,1,.96)
    }
    blade.position.copy(memory.at('lips',0,-.004,.023))
    blade.quaternion.copy(memory.part('head').getWorldQuaternion(new Quaternion()))
    blade.rotateZ(Math.PI/2+.13*ease(t,salute,down))
    blade.rotateX(.105)
    blade.position.add(vec(0,.005,0))
  })
  return memory
}
