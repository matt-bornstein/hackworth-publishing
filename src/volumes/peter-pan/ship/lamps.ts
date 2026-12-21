import { BufferGeometry, Float32BufferAttribute, Points, PointsMaterial, type Group } from 'three'
import { brass, bronze, paint } from '../../../furniture/finishes'
import { screw } from '../../../furniture/ornament'
import { front, pi, radial, signs, type P, type Workshop } from '../../../furniture/workshop'
import type { Stage } from '../../../world/stage'
import { ball, canvasMap, group, lit, random, spark } from '../../../world/workshop'
import { bolt, carve, clamp, heart, iron, joint, pinchbeck, shroud, station, verdigris, zero } from './yard'

const { sin, cos } = Math
export const greenEye: P = [5.74,2.38,6.9]

function cage(m: Workshop, signal: boolean) {
  const metal=signal?verdigris:bronze
  m.turn(metal,zero,[[-.189,.091],[-.177,.11],[-.163,.108],[-.146,.074],[-.12,.087],
    [-.103,.111],[-.092,.109],[-.084,.093]],34)
  m.turn(brass,zero,[[-.103,.034],[-.069,.027],[-.044,.018],[-.042,.011]],21)
  m.disc(shroud,[0,-.036,0],.009,.024,11)
  m.turn(metal,zero,[[.101,.101],[.106,.124],[.121,.128],[.129,.117],[.178,.061],
    [.19,.061],[.192,.056]],42)
  radial(12,(a,i)=>m.at(zero,[0,a,0],()=>{
    m.rod(iron,[0,.183,.046],[0,.251,.046],.0056,.0068,7)
    if (i%2===0) {
      m.rod(brass,[0,-.103,.095],[0,.107,.101],.005,.006,9)
      m.at([0,-.097,.106],front,()=>screw(m,zero,.005))
      m.at([0,.109,.124],front,()=>bolt(m,zero,.005,brass))
    }
  }))
  m.turn(metal,zero,[[.235,.054],[.246,.068],[.253,.068],[.272,.046],[.284,.021]],32)
  m.at([0,.29,0],front,()=>m.hoop(iron,zero,.025,.005))
  const glass=paint('glass',signal?0x4affbf:0xffdda1)
  m.turn(glass,zero,[[-.085,.071],[-.062,.079],[.015,.073],[.082,.047],[.121,.051]],36,1,false)
  for (let j=0;j<6;j++) m.at(zero,[0,j*pi/3,0],()=>{
    m.patch(glass,4,3,(u,v)=>[(u-.5)*(.091+.007*v),-.09+.203*v,.083+.006*v])
    for(const k of signs) m.rod(bronze,[0,-.082,.084],[.045*k,.106,.091],.0019)
  })
  for(const h of [-.153,-.096,.123,.174,.248]) {
    m.hoop(pinchbeck,[0,h,0],h>.2?.068:h>.14?.064:h>.1?.124:h<-.14?.093:.107,.0029,39,7)
  }
  if (signal) {
    // A slot in the inboard shield leaves the green squint visible from
    // the deck. Concentric lenses throw a much wider beam over the creek.
    for(const y of [-.104,.023]) m.patch(verdigris,28,4,(u,v)=>{
      const a=pi*(u+.5)
      return [.121*sin(a),y+.084*v,.121*cos(a)]
    })
    for(let i=0;i<11;++i) m.hoop(glass,[0,i*.016-.08,0],.097,.008,44,8)
  }
}

function smoke(parent: Group, seed: number) {
  const n=34, positions=new Float32BufferAttribute(new Float32Array(n*3),3)
  const g=new BufferGeometry()
  g.setAttribute('position',positions)
  const m=new PointsMaterial({
    map:canvasMap(64,64,c=>{
      const rng=random(seed)
      for(let j=0;j<11;j++) {
        const x=32+15*(rng()-.5),y=32+15*(rng()-.5)
        const mist=c.createRadialGradient(x,y,0,x,y,11+12*rng())
        mist.addColorStop(0,'#fff8')
        mist.addColorStop(1,'#fff0')
        c.fillStyle=mist
        c.fillRect(0,0,64,64)
      }
    }),
    opacity:.082,color:0xb4a797,size:.135,transparent:true,depthWrite:false,
  })
  const soot=new Points(g,m)
  soot.name='Soot in the draught'
  soot.frustumCulled=false
  parent.add(soot)
  return (t:number)=>{
    for(let i=0;i<n;i++){
      const f=(i/n+.48*t)%1, a=t*2+9*f+seed
      positions.setXYZ(i,.18*f*f+.054*f*sin(a)+.008*cos(i),
        .234+.552*f,-.396*f**2+.043*f*cos(a)+.019*sin(i))
    }
    positions.needsUpdate=true
  }
}

type Lamp = {
  name: string
  at: P
  power: number
  range: number
  signal?: boolean
  principal?: boolean
  still?: boolean
}

/** The lamp, flame and source move on the same bail. Only the large
 * pendant over the waist throws a second shadow map. */
function lantern(s: Stage, {name, at:[x,y,z],power,range,signal,principal,still}: Lamp) {
  const bail=joint(s,name,x,y+.312,z)
  const shell=group(bail,0,-.312,0,signal?pi/2:0)
  carve(shell,name,m=>cage(m,!!signal))
  const flame=group(shell)
  const color=signal?0x32ffc0:0xffba70
  const wick=ball(flame,lit(signal?0x3affe2:0xff9e31,3.9),.018,.045,.015,0,.003,0)
  ball(flame,lit(signal?0x93ffde:0xfff99b,5),.012,.021,.012,0,-.017,.006)
  const glow=spark(flame,0,0,signal?.11:0,color,signal?1.26:.671,signal?.65:.48)
  const light=principal?s.practical(name,{
    at:[0,0,0],aim:[-.14,-3.83,.57],color,intensity:power,angle:1.337,range,near:.29,parent:shell,
  }):s.lightAt(0,0,0,color,power,range)
  if(!principal) shell.add(light)
  light.name=name
  let level=1
  const seed=91*x+31*z
  const plume=still?undefined:smoke(flame,Math.floor(seed))
  const burn=(t:number)=>{
    const w=sin(6.27*t+seed)*sin(9.1*t-2*seed)
    const flicker=.944+.071*w+.026*sin(21*t+seed)
    if(!still) {
      const wind=s.late?.046:.164
      bail.rotation.z=wind*(.76*sin(1.61*t)+.24*cos(3.11*t+seed))
      bail.rotation.x=.61*wind*sin(1.44*t+.044*seed)
    }
    wick.rotation.z=.162*sin(t*12+seed)
    wick.scale.y=.041*flicker
    light.intensity=power*level*flicker
    glow.scale.setScalar((signal?1.26:.671)*level*flicker)
    flame.visible=level>0
    plume?.(t)
  }
  s.ticks.push(burn)
  return (u:number)=>{
    level=clamp(u)
    burn(s.elapsed)
  }
}

export function lamps(s: Stage) {
  // Teynte stands directly below this fitting before coming on deck.
  const overhead: P=[0,2.2,-10.91]
  const supports=station(s,'Light irons, deck hooks and the green eye')
  carve(supports,'Crooks and lamp carriers',m=>{
    // Stay under the spanker boom; keep a clear four metres for flight.
    m.tube(iron,[[0,4.523,-3.23],[0,4.632,-2.45],[0,4.734,-1.29],
      [0,4.734,-.4],[0,4.621,-.32],[0,4.572,-.41]],.029,13,40)
    m.rod(iron,[0,5.249,-3.311],[0,4.725,-.763],.017,.013,10)
    for(const [x,y,z] of [[-1.51,1.874,-8.137],[1.149,1.92,7.276]]) {
      const k=z<0?-1:1
      m.block(heart,[x,y+.23,z+k*.227],[.118,.421,.144],.011)
      m.tube(iron,[[x,y+.379,z+k*.241],[x,y+.39,z+k*.075],[x,y+.32,z],
        [x,y+.287,z+k*.043]],.013,10,17)
    }
    const [x,y,z]=greenEye
    m.turn(heart,[x-.119,1.005,z],[[0,.073],[.093,.077],[.12,.059],[1.793,.046],[1.847,.068]],18)
    m.rod(brass,[x-.113,y+.371,z],[x+.035,y+.371,z],.016)
    m.rod(brass,[x,y+.371,z],[x,y+.307,z],.011)
    for(const h of [1.142,2.236,2.769]) m.hoop(brass,[x-.119,h,z],.057,.009)
    for(const [x,y,z] of [overhead,[-1.731,1.964,13.267],[-3.82,-.584,-8.443]]) {
      m.rod(iron,[x,y+.31,z],[x,y<0?-.126:2.545,z],.009)
      m.hoop(iron,[x,y<0?-.17:2.497,z],.037,.006)
    }
  })
  s.block(-1.51,-8.238,.292,.506)
  s.block(1.149,7.371,.281,.481)
  s.block(-1.731,13.267,.263,.263)
  lantern(s,{ name:'Waist · lamp below the boom',at:[0,4.277,-.39],
    power:s.late?47:14,range:17.7,principal:true })
  const signal=lantern(s,{name:'One green light over Kidd’s Creek',at:greenEye,power:9.5,range:7.2,signal:true})
  signal(s.late?1:0)
  lantern(s,{name:'Fo’c’sle door · port lantern',at:[-1.51,1.874,-8.137],power:5.6,range:5.9})
  lantern(s,{name:'Cabin door · hurricane glass',at:[1.149,1.92,7.276],power:5,range:4.42})
  lantern(s,{name:'Bunkroom oil lamp',at:overhead,power:5.23,range:4.63,still:true})
  lantern(s,{name:'A glimmer behind the bars',at:[-3.82,-.584,-8.443],power:2.61,range:3.87,still:true})
  return lantern(s,{name:'Cabin lamp · the watch on the nail',at:[-1.731,1.964,13.267],
    power:7.9,range:6.7,still:true})
}
