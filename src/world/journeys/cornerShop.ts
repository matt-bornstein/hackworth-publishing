import type { Object3D } from 'three'
import { paint, type Paint } from '../../furniture/finishes'
import { chair, table } from '../../furniture/tables'
import { sequence, signs, tau } from '../../furniture/workshop'
import { actor, alternate, linen, navy } from '../acting'
import { gladstone, teacup } from '../boroughs/belongings'
import { cashRegister, coffeeUrn, deskBell, lampShade, paperbacks } from '../boroughs/counters'
import { black, brass, Detail, glass, iron, lamp, matte, nickel, plates } from '../boroughs/detail'
import { goods } from '../boroughs/displays'
import { Masonry } from '../boroughs/masonry'
import { archivolt, hinge, panel, rivet, rosette, surround } from '../boroughs/relief'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, plane, put, sign, surface } from '../workshop'
import { hat } from './millinery'

const { sin,cos }=Math
const cherry=paint('veneer',0x763c20),walnut=paint('veneer',0x4d2917)
const gold=paint('metal',0xe5b756),ivory=paint('alabaster',0xdfd5bf)
const green=iron(0x2a4439),shellac=paint('lacquer',0x252126)

function counter(m:Detail,p:Paint,music:boolean) {
  m.block(walnut,[0,.461,0],[4.808,.91,.824],.047)
  m.block(ivory,[0,.939,0],[4.948,.116,.913],.022,.077)
  for(const d of signs) m.at([0,0,d*.414],[0,d>0 ? 0 : PI,0],()=>{
    for(let i=-2;i<=2;i++) {
      const x=i*.914
      panel(m,cherry,walnut,[x,.488,0],.899,.712,.066)
      surround(m,gold,[x,.487,.029],.656,.522,.018,true)
      rosette(m,p,[x,.49,.043],.181)
    }
    for(const y of [.108,.872]) m.block(brass,[0,y,.009],[4.703,.033,.036])
  })
  m.at([1.932,1.003,.023],[0,.18,0],()=>cashRegister(m))
  m.at([1.416,1,.173],[0,0,0],()=>deskBell(m))
  if(music) {
    m.at([-1.966,1,-.131],[0,-.139,0],()=>lampShade(m))
    m.at([.738,1.007,.083],[-half,0,.085],()=>m.print(plates.follies,[0,0,0],.351,.516))
    m.at([-.881,1,.041],[0,-.176,0],()=>paperbacks(m,5))
    m.disc(shellac,[-.086,1.022,0],.276,.021,48)
    m.disc(p,[-.086,1.037,0],.074,.011,32)
    m.hoop(gold,[-.086,1.047,0],.061,.004,24)
  } else {
    m.at([-1.963,1,-.091],[0,.094,0],()=>coffeeUrn(m))
    for(let i=-3;i<=3;i++) {
      const x=i*.341
      m.disc(ivory,[x,1.015,.108],.146,.026,22)
      m.turn(matte(i%2 ? 0x947144 : 0xc38547),[x,1.027,.108],
        [[0,.108],[.062,.126],[.081,.112],[.106,.079],[.127,.018]],18)
      for(let j=0;j<8;j++) m.bead(cream,[x+.083*sin(j*PI/4),1.121,.108+.083*cos(j*PI/4)],.029)
      m.bead(iron(0x9e3826),[x,1.162,.109],.032)
    }
    m.block(glass,[0,1.21,.332],[2.604,.427,.027],.006)
    m.block(glass,[0,1.43,.071],[2.607,.027,.554])
    for(const d of signs) m.rod(brass,[1.294*d,1.006,.329],[1.294*d,1.464,.329],.023)
  }
}

const cream=paint('satin',0xf3d8ac)

function portal(m:Detail,p:Paint) {
  for (const d of signs) {
    const x=1.239*d
    m.block(p,[x,1.521,-.016],[.186,3.113,.331],.022)
    m.block(cherry,[x,2.826,.171],[.279,.233,.092],.014)
    m.flutes(cherry,[x,0,.178],14,[[.097,.106,0],[.366,.108,.013],[2.477,.089,.014],[2.678,.123,0]])
    for(const y of [.419,1.639,2.537]) hinge(m,brass,[x,y,-.203],.17)
    for (const y of [.196,.351,2.562,2.711]) m.disc(gold,[x,y,.178],.128,.039,18)
    rosette(m,brass,[x,2.824,.226],.097)
  }
  m.block(cherry,[0,2.712,.019],[2.422,.112,.358])
  m.block(p,[0,3.013,0],[2.328,.527,.152])
  archivolt(m,brass,[0,2.766,.088],2.124,.363,.059)
  for(let j=-6;j<=6;j++) {
    const a=j*PI/14
    m.beam(green,[0,2.759,.108],[1.062*sin(a),2.761+.361*cos(a),.108],.021)
  }
  for(let j=-3;j<=3;j++) m.block(brass,[0,.058,.016+j*.054],[2.227,.014,.023])
}

function windowBay(m:Detail,p:Paint,d:number,music:boolean) {
  const x=d*2.547
  m.block(p,[x,.321,-.297],[2.517,.554,.829],.021)
  m.block(ivory,[x,.61,-.289],[2.568,.107,.871],.018)
  m.block(p,[x,2.962,-.211],[2.496,.536,.707])
  m.panel(glass,[x,1.688,.086],2.457,2.147)
  m.panel(glass,[x,1.688,-.713],2.457,2.147)
  m.at([x,.67,-.33],[0,0,0],()=>{
    if(music) {
      for(let i=-2;i<=2;i++) m.at([i*.442,d===1 ? .104 : .269,-.011],[0,.091*i,0],()=>{
        m.block(cherry,[0,0,0],[.429,d===1 ? .208 : .538,.511])
        m.block(brass,[0,.071,.267],[.178,.044,.019])
        const y=d===1 ? .411 : .582
        m.at([0,y,0],[half-.13,0,0],()=>{
          m.disc(shellac,[0,0,0],.203,.022,36)
          m.disc(i%2 ? green : p,[0,.018,0],.093,.021,24)
          m.hoop(gold,[0,.029,0],.081,.006,19)
          m.disc(brass,[0,.038,0],.008,.021,12)
        })
        m.print(i%2 ? plates.follies : plates.hour,[0,1.376,-.287],.416,.586)
      })
    } else {
      for(let i=-2;i<=2;i++) {
        const u=i*.446
        m.turn(brass,[u,0,0],[[0,.151],[.047,.154],[.078,.021],[.409,.021],[.447,.154]],18)
        for(let j=0;j<3;j++) {
          const y=.456+j*.096
          m.disc(cream,[u,y,0],.173,.046)
          m.disc(i%2 ? matte(0xa64733) : walnut,[u,y+.049,0],.168,.052)
        }
        m.turn(glass,[u,.456,0],[[0,.198],[.297,.198],[.361,.159],[.409,.069],[.42,0]],20,1,false)
        m.bead(gold,[u,.902,0],.036)
        m.print(i%2 ? plates.rose : plates.menu,[u,1.511,-.291],.371,.56)
      }
    }
  })
  for (const k of signs) {
    const z=k>0 ? .131 : -.678
    m.at([x,0,z],[0,k>0 ? 0 : PI,0],()=>{
      surround(m,cherry,[0,1.657,.018],2.339,1.998,.102)
      surround(m,brass,[0,1.657,.082],2.298,1.956,.039)
      for(let i=-2;i<=2;i++) {
        const u=i*.469
        panel(m,p,cherry,[u,.319,.011],.441,.356,.037)
        m.block(lamp,[u,2.939,.005],[.437,.282,.021])
        for (const j of signs) m.beam(green,[u-j*.217,2.803,.029],[u+j*.217,3.068,.029],.017)
        rivet(m,brass,[u,2.933,.041],.037)
      }
    })
  }
}

function turntable(s:Stage,g:Object3D) {
  const m=new Detail()
  m.block(walnut,[0,.458,0],[1.143,.923,.811],.034,.057)
  m.block(cherry,[0,.927,0],[1.189,.109,.859],.019)
  m.disc(black,[0,.994,0],.258,.027,48)
  for(const d of signs) m.at([0,0,.413*d],[0,d>0 ? 0 : PI,0],()=>{
    panel(m,cherry,walnut,[0,.448,0],.937,.671,.072)
    m.print(plates.theatre,[-.305,.473,.06],.207,.541)
    for(let j=-3;j<=3;j++) {
      const u=j*.081+.132
      m.block(black,[u,.471,.047],[.038,.447,.021],.007)
    }
  })
  m.tube(brass,[[-.418,.971,-.253],[-.491,1.117,-.251],[-.463,1.256,-.161],[-.327,1.137,.031],[-.114,1.067,.158]],.019,8,22)
  m.bead(nickel,[-.112,1.06,.161],[.061,.024,.046])
  m.rod(black,[-.104,1.063,.156],[-.099,1.026,.168],.005)
  m.tube(brass,[[.403,.965,-.148],[.549,1.116,-.328],[.491,1.478,-.311],[.27,1.56,-.212]],.046,9,24)
  m.at([.27,1.56,-.212],[.948,.321,.626],()=>{
    for(const k of signs) m.patch(k<0 ? gold : brass,100,21,(u,v)=>{
      const a=u*tau,r=.044+.481*v**3+.007*k+.034*cos(a*10)*v*v
      return [r*sin(a),v*.577,r*cos(a),.883+.152*cos(a*10),u,v]
    },true,k<0)
    m.tube(gold,sequence(101,j=>{
      const a=tau*j/100,r=.525+.034*cos(a*10)
      return [r*sin(a),.58,r*cos(a)]
    }),.012)
  })
  m.mount(g,'listening-room phonograph')
  const platter=group(s.live,35.391,1.066,-11.221)
  m.disc(shellac,[0,0,0],.272,.023,52)
  for(let i=0;i<9;i++) m.hoop(matte(0x39342f),[0,.012,0],.123+.017*i,.002,42)
  m.disc(iron(0x932c21),[0,.013,0],.102,.009,24)
  m.at([.002,.021,.027],[-half,0,0],()=>m.print(plates.show,[0,0,0],.121,.034))
  m.disc(brass,[0,.026,0],.008,.033,14)
  m.mount(platter,'a revolving 78')
  s.ticks.push(t=>{platter.rotation.y=-78*t*tau/60})
}

export function cornerShop(s:Stage,g:Object3D,k:number,p:Paint) {
  const music=k===1
  const m=new Detail(),stone=surface('stone')
  const block=(x:number,z:number,w:number,d:number)=>s.block((32.96+x)*k,(z-8.541)*k,w,d)
  const local=group(g,0,.051,0)
  box(g,surface(music ? 'oak' : 'tile'),8.244,.117,9.153,0,-.008,-4.426)
  box(g,surface('plaster'),8.214,.157,9.016,0,4.032,-4.487)
  box(g,surface('panel'),8.236,4.181,.271,0,2.011,-8.863)
  box(g,surface('wallpaper',music ? 0x958551 : 0xe8cca9),.232,4.157,7.751,-3.993,2.047,-5.129)
  const wall=new Masonry('stone',stone)
  for(const [z,d] of [[-2.296,2.018],[-7.264,3.48]]) {
    box(g,stone,.279,4.191,d,3.981,2.035,z)
    wall.wall([4.124,.013,z],d,4.066,half)
    wall.wall([3.838,.013,z],d,4.066,-half)
  }
  wall.mount(g)
  box(g,stone,.272,1.133,2.276,3.981,3.663,-4.421)
  portal(m,p)
  m.at([3.938,0,-4.42],[0,half,0],()=>portal(m,p))
  for(const d of signs) {
    windowBay(m,p,d,music)
    block(d*2.607,-.271,3.063,1.121)
  }
  block(-3.992,-4.511,.399,8.981)
  block(0,-8.804,8.256,.422)
  block(4.039,-1.624,.561,3.407)
  block(4.039,-7.238,.561,3.536)
  for(let i=-2;i<=2;i++) {
    m.block(cherry,[i*1.488,3.826,-4.464],[.191,.227,8.609],.018)
    m.block(cherry,[0,3.836,-4.502+1.689*i],[7.879,.225,.167],.017)
  }
  for(const d of signs) {
    const x=d*1.823
    m.block(walnut,[x,.416,-8.102],[3.583,.815,1.116],.018)
    m.block(ivory,[x,.861,-8.102],[3.659,.084,1.166],.014)
    m.at([x,.907,-8.142],[0,0,0],()=>goods(m,music ? 7 : 4,d))
    m.at([-3.836,1.936,-4.042+1.622*d],[0,half,0],()=>{
      m.block(walnut,[0,0,0],[1.283,1.898,.079],.016)
      m.print(music ? d>0 ? plates.follies : plates.hour : plates.menu,[0,0,.042],1.174,1.778)
      surround(m,brass,[0,0,.042],1.163,1.781,.077)
    })
    const z=-4.28+1.939*d
    m.rod(brass,[0,2.836,z],[0,3.927,z],.016)
    m.turn(gold,[0,2.879,z],[[0,.19],[.039,.202],[.158,.046]],23)
    m.turn(lamp,[0,2.872,z],[[-.291,.079],[-.257,.199],[-.127,.253],[-.031,.206],[0,.18]],23)
    s.lightAt(32.96*k,2.699,(z-8.541)*k,0xffd294,12,6.4)
  }
  block(0,-8.143,7.337,1.329)
  m.at([-.431,0,-5.993],[0,0,0],()=>counter(m,p,music))
  block(-.431,-5.993,4.983,.994)
  plane(local,surface('rug',music ? 0xa75d42 : 0xb07758),1.617,3.704,.012,.013,-2.64,true)
  const z=-2.68
  for(const d of signs) {
    const x=d*2.431
    if(music&&d>0) {
      turntable(s,group(local,x,0,z))
      block(x,z+.091,1.33,1.145)
    } else {
      put(local,table('cafe'),x,0,z)
      block(x,z,1.053,1.035)
      for(const u of signs) {
        put(local,chair(),x+.773*u,0,z,-u*half)
        block(x+.773*u,z,.533,.536)
        teacup(m,[x+.292*u,.761,z+.109*u])
      }
      m.at([x,.767,z-.168],[-half,0,.166],()=>m.print(music ? plates.hour : plates.menu,[0,0,0],.251,.311))
      contact(local,x,.004,z,2.71,1.603)
    }
  }
  if(music) {
    m.at([2.883,0,-6.847],[0,.188,0],()=>gladstone(m))
    block(2.883,-6.847,.547,.337)
  }
  m.mount(local,music ? 'record parlour' : 'corner pâtisserie')
  const door=group(local,4.194,3.426,-4.42,half)
  box(door,surface('cherry'),4.111,.676,.247,0,0,-.065)
  sign(door,music ? 'RECORDS   •   MUSIC' : 'TEA   •   PASTRIES',3.879,.537,0,0,.069)
  s.company.push(()=>{
    const parent=group(s.live,k*32.96,.051,-k*8.541,k>0 ? 0 : PI)
    actor(s,'guest',.446,-6.966,[.193,-5.122],alternate(.728,'reach','listen'),
      {parent,name:music ? 'The music dealer' : 'The tea-room cashier',color:music ? '#603339' : linen})
    actor(s,'lady',.176,-4.998,[.442,-6.927],alternate(6.428),
      {parent,name:music ? 'A singer choosing a record' : 'A customer ordering cakes',color:music ? '#a34c45' : '#596874',fit:hat(s,'cloche',music ? 0x963c2a : 0x395652)})
    actor(s,'guest',-3.204,z,half,music ? 'read' : 'sitTalk',
      {parent,name:music ? 'A man reading the playbill' : 'A patron taking tea',color:navy})
    if(!music) actor(s,'lady',-1.658,z,-half,'sit',{parent,name:'A lady at tea',color:'#b68e5b'})
  })
}
