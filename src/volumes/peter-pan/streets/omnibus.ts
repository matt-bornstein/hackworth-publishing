import { brass, ebony, gilt, paint, tone, walnut } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, pi, radial, sequence, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { build, letters } from '../london/atelier'
import { blueSteel, cream, hinge, indiaRubber, leather, obstacle, origin, oxblood, pane } from './joinery'
import { bench, carriageLamp, runningGear } from './wheels'

const {sin,cos} = Math
const crimson=paint('lacquer',0xc1352f), slat=paint('veneer',0xce8652)

function bonnet(m:Workshop) {
  m.block(ebony,[0,.654,2.376],[1.404,.142,1.381],.029)
  m.mould(crimson,[0,0,2.516],[[.705,[[-.507,.614],[.507,.614],[.507,-.63],[-.507,-.63]]],
    [1.267,[[-.397,.614],[.397,.614],[.397,-.63],[-.397,-.63]]]])
  m.block(brass,[0,1.019,3.149],[.967,.772,.105],.032,.063)
  m.block(ebony,[0,.991,3.201],[.831,.58,.017],.005)
  for (let i=-23;i<=23;++i) m.rod(blueSteel,[.0172*i,.733,3.212],[.0172*i,1.256,3.212],.0045)
  for (let i=0;i<11;++i) m.rod(bronzeWire,[-.408,.743+.049*i,3.214],[.408,.743+.049*i,3.214],.003)
  m.turn(brass,[0,1.401,3.116],[[0,.04],[.024,.037],[.043,.056],[.055,.048]],19)
  m.rod(blueSteel,[0,.56,3.127],[0,.56,3.389],.021)
  m.rod(blueSteel,[0,.56,3.389],[0,.33,3.389],.021)
  m.rod(walnut,[0,.33,3.389],[0,.33,3.522],.026)
  for (const k of signs) {
    m.at([k*.66,1.102,3.037],origin,()=>carriageLamp(m))
    m.rod(blueSteel,[k*.63,.677,3.012],[k*.66,1.044,3.038],.026)
    for (let j=0;j<17;++j)
      m.rod(oxblood,[k*.501,.812,2.313+j*.039],[k*.428,1.175,2.313+j*.039],.012)
    m.block(blueSteel,[k*.733,.495,1.483],[.571,.053,.451],.014)
    for (const i of signs) m.rod(brass,[k*.738,.514,1.463+.129*i],[k*.643,.871,1.481+.129*i],.013)
  }
  m.at([.438,1.205,1.332],origin,()=>bench(m,.761,leather))
  m.rod(blueSteel,[.42,.715,1.941],[.42,1.671,1.764],.03)
  m.rod(brass,[-.24,.728,1.574],[-.235,1.245,1.555],.011)
  m.bead(ebony,[-.235,1.245,1.555],.035)
}
const bronzeWire=paint('metal',0x926644)

function framing(m:Workshop) {
  for (const k of signs) {
    m.block(blueSteel,[k*.578,.535,0],[.135,.197,6.124],.014)
    const x=1.012*k
    m.block(crimson,[x,1.193,-.592],[.073,.916,3.284],.029)
    for (const y of [.823,1.489,1.645]) {
      m.rod(gilt,[x+.04*k,y,-2.23],[x+.04*k,y,1.029],.005)
    }
    for (let j=0;j<5;++j) {
      const z=-2.207+j*.805
      m.block(cream,[x,2.049,z],[.076,.876,.059],.006)
      if (j===4) continue
      m.block(pane,[x,2.06,z+.401],[.007,.79,.748])
      m.block(walnut,[x,2.328,z+.401],[.044,.027,.771],.005)
      m.block(oxblood,[x+k*.035,1.176,z+.401],[.027,.486,.724],.006)
      for (const p of signs) m.bead(brass,[x+.052*k,1.39,z+.401+.327*p],.009)
    }
    m.block(crimson,[x,2.554,-.594],[.114,.217,3.322],.019)
    m.block(cream,[x,2.869,-.594],[.086,.401,3.376],.016)
    for (let j=0;j<9;++j) {
      const z=-2.268+.418*j
      m.disc(blueSteel,[x,3.214,z],.017,.591,10)
      m.turn(brass,[x,3.374,z],[[0,.026],[.04,.029],[.054,.023]],10)
    }
    for (const y of [3.291,3.488]) m.rod(blueSteel,[x,y,-2.29],[x,y,1.082],.019)
    m.block(cream,[0,1.16,k===1?1.002:-2.177],[k>0?2.026:.741,.815,.068],.018)
    if (k>0) {
      m.block(pane,[0,2.061,1.002],[2.026,.782,.032])
      m.block(cream,[0,2.034,1.002],[.046,.887,.059],.009)
    }
    // Longitudinal interior seating; transverse slatted benches upstairs.
    m.at([k*.711,1.205,-.609],[0,-k*pi/2,0],()=>bench(m,3.057,leather))
    for (const z of [-1.849,2.157]) {
      const r=z<0?.692:.628
      const arch=(t:number,w:number):P=>[(.65+.483*w)*k,.493+r*sin(.073+t*2.984),z+r*cos(.073+t*2.984)]
      m.patch(crimson,4,32,(u,t)=>arch(t,u),false,k<0)
      m.tube(ebony,sequence(35,i=>arch(i/34,1)),.019,8)
    }
  }
  m.block(walnut,[0,.739,-.226],[2.064,.072,5.689],.013)
  m.block(oxblood,[0,2.662,-.604],[2.184,.084,3.534],.019)
  for (let i=-6;i<=6;++i) m.block(slat,[.149*i,2.709,-.59],[.143,.021,3.338],.003)
  for (let j=0;j<4;++j) for (const k of signs) {
    const z=.661-j*.833
    m.at([.579*k,3.151,z],origin,()=>{
      for (const i of signs) {
        const x=.308*i
        m.tube(blueSteel,[[x,-.438,.122],[x,-.012,.122],[x,-.012,-.197],[x,.375,-.254]],.021,9)
        m.rod(blueSteel,[x,-.421,-.197],[x,-.012,-.197],.016)
      }
      for (let n=0;n<5;++n) {
        m.block(slat,[0,0,.144-n*.078],[.748,.031,.069],.006)
        m.at([0,.051+n*.072,-.196-.012*n],[-.153,0,0],()=>{
          m.block(tone(slat,.94),origin,[.739,.058,.042],.009)
          for (const i of signs) m.at([.305*i,0,.022],front,()=>screw(m,origin,.005))
        })
      }
    })
  }
}

/** A real outside spiral with nosed treads around a central post. The two
 * near handrails are the working supports for the two dismounts. */
function platform(m: Workshop) {
  m.block(crimson,[0,.619,-2.727],[2.072,.221,.969],.018)
  m.block(blueSteel,[1.031,.349,-2.753],[.433,.053,.909],.007)
  for (let i=0;i<13;++i) m.block(indiaRubber,[1.054,.378,-3.148+.066*i],[.332,.01,.047],.003)
  for (const z of [-3.153,-2.327]) {
    m.rod(brass,[1.02,.374,z],[1.02,2.349,z],.024,.024,14)
    for (const y of [.461,.853,1.541,2.18]) {
      m.turn(blueSteel,[1.02,y,z],[[-.034,.029],[0,.033],[.034,.029]],14)
    }
  }
  m.rod(brass,[1.02,2.34,-3.153],[1.02,2.34,-2.327],.018)
  const bend = (i:number)=>-pi*.54+i*.283
  m.disc(blueSteel,[-.472,1.747,-2.694],.046,2.029)
  for (let i=0;i<11;++i) {
    const y=.799+.182*i
    m.at([-.472,y,-2.694],[0,bend(i),0],()=>{
      m.block(walnut,[0,0,-.287],[.173,.034,.578],.012)
      m.rod(brass,[-.081,.018,-.556],[.081,.018,-.556],.005)
      m.disc(blueSteel,[0,.378,-.559],.013,.783,11)
    })
  }
  m.tube(brass,sequence(44,i=>{
    const j=10*i/43
    return [-.472-.559*sin(bend(j)),1.561+.182*j,-2.694-.559*cos(bend(j))]
  }),.018,10)
}

export function omnibus(s:Stage) {
  const root=hinge(s.live,'Motor omnibus · open top')
  build(root,'Radiator, crank and running board',bonnet)
  build(root,'Upper deck and saloon',framing)
  build(root,'Half-turn stair and back platform',platform)
  const wheel=hinge(root,'Steering wheel',[.42,1.624,1.766],m=>{
    m.hoop(walnut,origin,.201,.018,36,7)
    radial(4,a=>m.rod(blueSteel,origin,[.201*sin(a),0,.201*cos(a)],.011))
    m.disc(brass,origin,.041,.06)
  })
  const roller=runningGear(root,'solid',crimson,.897,[-1.849,.529],[2.157,.461])
  letters(root,'14  •  KENSINGTON',[0,2.523,1.11],2,.225,'#122e2b','#f3e7b5')
  for (const k of signs) {
    letters(root,'PICCADILLY    •    THE   PARK    •    HIGH   STREET',[1.069*k,2.866,-.591],3.239,.331,
      '#fff1cb','#74292a',k*pi/2)
    letters(root,'LONDON     GENERAL',[1.077*k,1.196,-.604],2.679,.318,'#982828','#ffdaa0',k*pi/2)
  }
  const stop=obstacle(s,root,2.308,6.762,0,.082)
  return {root,wheel,drive(x:number) {
    root.position.set(x,0,-1.589)
    root.rotation.y=pi/2
    roller(x)
    wheel.rotation.set(.236,.124*sin(x*.7),0)
    stop()
  }}
}
