import * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { sequence, signs } from '../../furniture/workshop'
import type { Stage } from '../stage'
import { group, half, material, plane, sign, surface, texture } from '../workshop'
import { exteriorDoor, steelCarriage } from './carriageRelief'
import { black, brass, Detail, glass, iron, lamp, matte, nickel, plates, trim } from './detail'
import { bolt, rivet, surround } from './relief'

const { sin, cos }=Math
const steel=iron(0x524c45), soot=iron(0x353435)

function bogie(m:Detail, x:number) {
  m.at([x,.62,0],[0,0,0],()=>{
    m.block(soot,[0,.207,0],[2.588,.188,1.822],.045)
    for (const k of signs) {
      const u=.917*k
      m.rod(steel,[u,0,-.836],[u,0,1.084],.103)
      for (const d of signs) m.at([u,0,d*.74],[half,0,0],()=>{
        m.turn(steel,[0,0,0],[[-.096,.424],[-.084,.44],[-.066,.408],[.059,.406],[.073,.394],[.071,.32],[.034,.316],[.063,.169],[.086,.152]],20)
        m.hoop(nickel,[0,.074,0],.382,.019,20,4)
      })
      m.block(steel,[u,.041,1.094],[.364,.313,.211],.034)
      m.at([u,.052,1.192],[half,0,0],()=>{
        m.disc(soot,[0,0,0],.121,.034,14)
        m.disc(nickel,[0,.016,0],.057,.043,9)
      })
      m.beam(steel,[u*1.24,.213,1.08],[k*.31,-.124,1.082],.079)
      // Individual helical springs and flanged brake shoes.
      m.tube(steel,sequence(38,i=>[k*.193+.083*cos(i*.894),.141-i*.008,1.083+.083*sin(i*.894)]),.021,5)
      for(const j of signs) {
        m.block(soot,[u+j*.428,.04,.794],[.106,.296,.135])
        m.beam(steel,[u+j*.446,.117,.861],[u+j*.295,.316,1.051],.043)
      }
    }
    m.block(steel,[0,-.116,1.072],[1.423,.074,.227])
    m.block(steel,[0,.163,1.092],[1.28,.089,.239])
    m.beam(steel,[-1.364,.252,1.146],[1.364,.252,1.146],.076)
  })
}

function vestibule(m:Detail,p:Paint,side:number) {
  const x=7.45*side
  m.block(soot,[x,2.27,1.517],[1.014,2.693,.118])
  m.block(p,[x,2.221,1.568],[.883,2.506,.087],.026)
  m.panel(black,[x,2.616,1.621],.597,1.051)
  m.panel(matte(0x907956),[x,2.621,1.625],.51,.963)
  m.block(brass,[x,2.627,1.634],[.533,.031,.014])
  m.block(tone(p,.51),[x,1.533,1.615],[.671,.781,.044],.027)
  for (const k of signs) {
    m.tube(nickel,[[x+k*.459,1.241,1.58],[x+k*.459,1.32,1.68],[x+k*.459,2.364,1.68],[x+k*.459,2.446,1.58]],.021,8,11)
    m.beam(steel,[x+k*.37,1.074,1.453],[x+k*.37,.603,1.701],.069)
    m.block(brass,[x+k*.346,1.989,1.627],[.091,.231,.025],.008)
    m.bead(nickel,[x+k*.346,2.031,1.668],.041)
    m.bead(lamp,[x+k*.396,3.39,1.591],.041)
  }
  for (let i=0;i<3;i++) {
    const h=1.011-.208*i,z=1.555+.111*i
    m.block(soot,[x,h,z],[.878,.053,.254],.009)
    m.block(nickel,[x,h,z+.128],[.872,.032,.025],.008)
    for(let j=0;j<5;j++) m.block(steel,[x,h+.031,z-.094+j*.043],[.86,.011,.014])
  }
  // Corrugated connections between the cars.
  m.at([8.006*side,1.02,0],[0,side*half,0],()=>{
    m.block(black,[0,1.146,0],[1.102,2.3,.41])
    for(let i=0;i<4;i++) m.block(soot,[0,1.128,.086*i],[1.18,2.356,.033],.009,.116)
    m.block(steel,[0,-.254,.288],[.383,.26,.487])
    m.tube(black,[[-.494,-.083,0],[-.445,-.529,.124],[-.367,-.31,.397]],.038,7,9)
  })
}

function roof(m:Detail,p:Paint) {
  // Curved eaves, raised clerestory and a radiused roof return at each end.
  const section=[
    [1.624,3.569],[1.657,3.63],[1.632,3.742],[1.54,3.829],[1.379,3.915],
    [.956,4.032],[.804,4.058],[.776,4.33],[.737,4.403],[.581,4.464],[.26,4.492],[0,4.5],
  ]
  const profile=[...section,...section.slice(0,-1).reverse().map(([z,y])=>[-z,y])]
  m.patch(soot,24,profile.length-1,(u,_v,_i,j)=>{
    const [z,y]=profile[j],a=2*u-1
    return [8.07*a,y-.19*a**24,z*(1-.068*a**24),.87-.12*cos(j*1.11),a*6,y+z*.43]
  })
  for (const k of signs) {
    m.block(soot,[0,3.608,1.58*k],[16.161,.091,.169])
    m.block(p,[0,4.195,.742*k],[14.598,.247,.123])
    m.block(black,[0,4.034,.832*k],[15.24,.072,.137])
    for (let i=-8;i<=8;i++) m.block(black,[.838*i,4.191,.8*k],[.651,.163,.021])
    for (const d of signs) m.block(soot,[7.518*d,3.853,.389*k],[1.005,.746,.781],.12)
  }
  for (let i=-6;i<=6;i++) {
    const x=1.181*i
    m.tube(steel,profile.map(([z,y])=>[x,y-.19*(x/8.07)**24,z]),.019,5)
    if (!(i%2)) m.turn(steel,[x,4.457,0],[[0,.146],[.084,.131],[.113,.217],[.184,.201],[.237,.068]],10)
  }
}

function rollingStock(parent:T.Object3D, winter:boolean, valley:boolean, lit:boolean) {
  const m=new Detail()
  const p=iron(winter ? 0xbe8328 : valley ? 0x39443d : 0x672e22)
  const piping=winter ? iron(0x752e15) : brass
  m.block(p,[0,2.291,0],[15.951,2.668,3.049],.099)
  m.block(soot,[0,.991,0],[15.966,.216,3.166],.061)
  for (const y of [1.12,1.738,3.19,3.566]) m.block(piping,[0,y,1.536],[13.946,.033,.05])
  const window=paint('damask')
  for (let i=-5;i<=5;i++) {
    const x=i*1.231
    m.block(tone(p,.55),[x,2.448,1.552],[1.084,1.391,.087],.024,.069)
    m.panel(window,[x,2.458,1.603],.944,1.216,[4*((i+5)%4),lit ? 8 : 0,4,8])
    m.block(piping,[x,2.656,1.611],[.991,.033,.033])
    m.block(piping,[x,1.824,1.604],[1.071,.049,.064])
    if (!valley) {
      steelCarriage(m,x,p,piping,winter)
      m.block(brass,[x,3.071,1.621],[1.023,.033,.033])
      for (const k of signs) m.block(brass,[x+.485*k,2.464,1.601],[.024,1.239,.057])
      m.panel(glass,[x,2.466,1.633],1,1.233)
    }
    const a=x+.61
    m.block(tone(p,.73),[a,2.089,1.535],[.041,2.063,.027])
    const rivets=valley ? 6 : 14
    for (let j=0;j<rivets;j++) rivet(m,p,[a,1.19+j*(1.898/rivets),1.549],.013,valley ? 7 : 11)
  }
  for (const k of signs) {
    vestibule(m,p,k)
    if (!valley) exteriorDoor(m,7.45*k,p)
    bogie(m,k*5.136)
    m.block(steel,[k*2.771,.711,0],[1.344,.41,1.351],.029)
    m.rod(steel,[k*.357,.628,.624],[k*2.882,.628,.624],.184)
    m.beam(soot,[k*5.319,.827,1.173],[k*3.61,.382,1.179],.081)
    m.beam(soot,[k*3.61,.387,1.182],[k*3.61,.916,1.182],.081)
    if (!winter) m.dial(plates.monogram,[k*5.318,1.431,1.562],.241)
  }
  m.block(soot,[0,.382,1.179],[7.232,.091,.061])
  if(!valley) {
    const w=winter ? 5.23 : 3.031
    surround(m,piping,[0,1.425,1.551],w,.479,.046)
    for(const k of signs) for (const i of signs) bolt(m,steel,[w*.5*k,i*.247+1.425,1.579],.013)
  }
  if (!winter) m.print(valley ? plates.island : plates.penn,[0,1.419,1.556],3.031,.496)
  roof(m,p)
  const map=material(`train windows ${lit}`,()=>new T.MeshBasicMaterial({
    map:texture('city-windows'), color:lit ? new T.Color(2.33,1.711,1.03) : 0xb0b3b4,
  }))
  m.mount(parent,'clerestory coaches',{damask:map},[[-16.53,0,0],[0,0,0],[16.53,0,0]])
  if (winter) for (const x of [-16.53,0,16.53])
    sign(parent,'CHICAGO, MILWAUKEE & ST. PAUL',5.23,.464,x,1.429,1.561,'#76391c','#f3ce8d')
}

export function railbed(parent:T.Object3D,halfLength=39) {
  const m=new Detail(),beam=new Detail()
  const timber=paint('veneer',0x59483b)
  beam.block(timber,[0,.056,0],[.223,.132,2.643])
  for(const k of signs) {
    const z=.731*k
    beam.block(steel,[0,.129,z],[.227,.042,.309])
    for (const j of signs) beam.disc(soot,[0,.153,z+.118*j],.028,.041,6)
    m.block(steel,[0,.156,z],[halfLength*2,.03,.172])
    m.block(steel,[0,.182,z],[halfLength*2,.083,.051])
    m.block(nickel,[0,.222,z],[halfLength*2,.04,.092])
  }
  const n=Math.floor(halfLength/.67)
  beam.mount(parent,'sleepers',{},sequence(n*2+1,i=>[(i-n)*.67,0,0]))
  m.mount(parent,'rails')
  plane(parent,surface('ashes',0x958577),halfLength*2,3.639,0,.004,0,true)
}

// The two creek spans lift independently of the banks. Leave no fixed
// sleepers or road surface strung across the water beneath a raised deck.
export const creek={center:53.5,half:8.42}
export function banks(length:number) {
  return [[-length,creek.center-creek.half],[creek.center+creek.half,length]]
}

export function railway(s:Stage,valley:boolean) {
  const track=group(s.fixed,0,valley ? 0 : -1,valley ? -15 : -4.126)
  const train=group(s.live,0,track.position.y,track.position.z)
  train.name='Clerestory coaches'
  if(s.id==='ashes') {
    for(const [a,b] of banks(103)) railbed(group(track,(a+b)/2), (b-a)/2)
  } else railbed(track,valley ? 103 : 39)
  rollingStock(train,s.id==='winter',valley,!valley || s.late)
  if (valley && s.id!=='ashes' && s.id!=='garage') {
    s.ticks.push(t=>{train.position.x=(5.1*t+114)%240-120})
  }
  const m=new Detail()
  for (const k of signs) {
    const x=valley ? k*14.34 : k*26.81
    m.at([x,0,2.028],[0,-half*k+.42,0],()=>{
      m.turn(steel,[0,0,0],[[0,.188],[.34,.171],[.417,.071],[5.39,.063]],12)
      for (const j of signs) m.rod(steel,[j*.166,0,-.208],[j*.166,5.12,-.208],.027)
      for (let i=0;i<13;i++) m.rod(steel,[-.169,i*.374+.31,-.208],[.169,i*.374+.31,-.208],.018)
      m.at([0,4.863,.16],[0,0,k*.47],()=>{
        m.block(iron(0xb53b29),[.82,0,0],[1.671,.247,.061])
        m.block(trim,[1.241,0,.031],[.177,.247,.022])
      })
      m.block(soot,[0,4.951,.167],[.406,.946,.23],.039,.117)
      for(const j of signs) {
        const y=4.91+j*.194
        m.bead(j===k ? lamp : matte(0x82251a),[0,y,.289],[.119,.119,.069],12,6)
        m.block(black,[0,y+.137,.348],[.291,.031,.217])
      }
    })
  }
  m.mount(track,'semaphore')
}
