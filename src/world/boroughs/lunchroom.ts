import type * as T from 'three'
import { paint } from '../../furniture/finishes'
import { signs, tau } from '../../furniture/workshop'
import { box, group, half, sign, surface } from '../workshop'
import { teacup } from './belongings'
import { cashRegister, coffeeUrn, deskBell, seltzer } from './counters'
import { black, brass, Detail, glass, lamp, matte, nickel, plates, trim } from './detail'

const { sin, cos } = Math
const cream = paint('lacquer', 0xf4e6cc), oxblood = paint('lacquer',0x902b26)
const copper = paint('metal',0xd99759), wood = paint('veneer',0x6a4024), marble=paint('alabaster',0xeee1c1)

function sodaFountain(m: Detail) {
  m.block(nickel,[0,.027,0],[.879,.054,.421],.021,.057)
  for(let i=-12;i<=12;i++) m.block(black,[i*.031,.054,.129],[.012,.006,.113])
  m.block(oxblood,[0,.158,-.076],[.731,.241,.239],.019,.029)
  m.block(marble,[0,.278,-.076],[.779,.046,.264],.016,.033)
  for (let j=-2;j<=2;j++) {
    const x=j*.136
    m.disc(nickel,[x,.339,-.066],.054,.086)
    m.rod(brass,[x,.367,-.066],[x,.531,-.066],.014)
    m.bead(j%2 ? cream : oxblood,[x,.541,-.066],[.047,.031,.047],14,7)
    m.tube(nickel,[[x,.357,-.066],[x,.333,.087],[x,.298,.146],[x,.24,.146]],.011,7,9)
  }
  for(const k of signs) {
    const x=k*.304
    m.turn(nickel,[x,0,-.128],[[.286,.056],[.378,.041],[.591,.036],[.634,.074],[.671,.074]],18)
    m.bead(cream,[x,.754,-.128],[.107,.134,.107],18,10)
    m.hoop(copper,[x,.791,-.128],.101,.011)
    m.disc(nickel,[x,.894,-.128],.059,.038)
  }
  m.tube(brass,[[-.301,.611,-.128],[-.227,.871,-.128],[0,.936,-.128],[.227,.871,-.128],[.301,.611,-.128]],.024,8,21)
}

function pieSafe(m: Detail) {
  m.block(wood,[0,.037,0],[.744,.064,.412],.009)
  for(let i=0;i<2;i++) {
    const h=.08+i*.232
    if(i) m.block(glass,[0,h,0],[.698,.017,.397])
    for(const k of signs) {
      const x=.173*k
      m.disc(cream,[x,h+.019,0],.148,.019)
      m.turn(matte(0xd59b55),[x,h+.026,0],[[0,.094],[.052,.134],[.061,.132]],21)
      m.disc(k>0 ? oxblood : paint('lacquer',0x603333),[x,h+.089,0],.119,.014)
      for(let j=0;j<24;j++) m.bead(matte(0xd8a05b),
        [x+.128*cos(tau*j/24),h+.093,.128*sin(tau*j/24)],[.021,.017,.021],6,3)
      for(let j=-3;j<=3;j++) {
        const r=Math.sqrt(.015-(j*.031)**2)
        for (const a of [.79,-.79]) m.at([x,h+.097,0],[0,a,0],()=>m.block(trim,[j*.031,0,0],[.014,.007,r*2]))
      }
    }
  }
  for(const k of signs) for(const d of signs) m.rod(brass,[k*.349,.073,d*.189],[k*.349,.566,d*.189],.013)
  m.panel(glass,[0,.321,.194],.71,.502)
  m.block(brass,[0,.567,0],[.759,.032,.448],.01)
  m.block(glass,[0,.588,0],[.692,.019,.406])
}

function backBar(m:Detail) {
  m.block(wood,[0,.571,-2.538],[5.277,1.152,.814])
  m.block(marble,[0,1.171,-2.508],[5.328,.109,.883],.013)
  m.block(wood,[0,2.079,-2.905],[5.316,1.819,.173])
  m.block(brass,[0,2.92,-2.809],[5.451,.113,.3])
  const colors=[0x254534,0x84502e,0x963a2d,0x465e5a]
  for(let j=-2;j<=2;j++) {
    const x=1.023*j
    m.panel(paint('metal',0x987863),[x,2.027,-2.794],.941,1.501)
    for(const k of signs) m.block(brass,[x+.465*k,2.011,-2.757],[.037,1.661,.083])
    if (!j) {
      m.print(plates.menu,[0,1.991,-2.774],.89,1.401)
      continue
    }
    for(let i=0;i<2;i++) {
      const y=1.779+i*.48
      m.block(wood,[x,y,-2.68],[.956,.047,.306])
      for(let n=-2;n<=2;n++) {
        const u=x+.178*n,h=.281+.061*sin(3*n+j*5)
        m.turn(paint('lacquer',colors[(i+n+j+4)%4]),[u,y+.026,-2.627],
          [[0,.053],[h*.61,.054],[h*.789,.024],[h,.024]],12)
        m.disc(trim,[u,y+.116,-2.627],.055,.074,12)
        m.disc(nickel,[u,y+h+.038,-2.627],.026,.037,10)
      }
    }
  }
  for(const x of [-1.651,-1.078]) m.at([x,1.227,-2.327],[0,.236,0],()=>coffeeUrn(m))
  for(let j=0;j<9;j++) m.disc(cream,[1.227,1.241+j*.026,-2.309],.171,.019)
  m.at([1.935,1.228,-2.347],[0,-.197,0],()=>pieSafe(m))
}

/** A cut-away room behind the original street glazing and awning. The
 * shared yellow-brick block stays closed to the street, like the other shops. */
export function lunchroom(parent:T.Object3D) {
  const g=group(parent,8,0,0), m=new Detail()
  box(g,surface('tile'),5.634,.071,3.313,0,.01,-1.473)
  box(g,surface('plaster',0xceb586),5.611,3.11,.141,0,1.521,-3.099)
  box(g,surface('plaster'),5.711,.123,3.532,0,3.024,-1.536)
  for(const k of signs) box(g,surface('tile'),.112,2.94,3.273,k*2.672,1.519,-1.501)
  backBar(m)
  m.block(wood,[.31,.512,-1.164],[4.314,.942,.549],.047)
  m.block(marble,[.31,1.021,-1.137],[4.429,.106,.737],.023,.092)
  m.block(brass,[.31,.997,-1.135],[4.442,.023,.743],.007,.086)
  for(let i=0;i<3;i++) for(let j=0;j<24;j++)
    m.block((j+i)%2 ? cream : oxblood,[-1.719+j*.176,.411+i*.176,-.879],[.173,.174,.024])
  m.rod(nickel,[-1.829,.223,-.692],[2.413,.223,-.692],.026)
  for(let i=0;i<5;i++) {
    const x=-1.249+i*.806
    m.turn(nickel,[x,.044,-.327],[[0,.187],[.023,.198],[.066,.129],[.114,.074],
      [.607,.044],[.671,.113],[.703,.186]],20)
    m.hoop(nickel,[x,.278,-.327],.162,.014,19)
    m.rod(nickel,[x-.16,.278,-.327],[x+.16,.278,-.327],.012)
    m.rod(nickel,[x,.278,-.49],[x,.278,-.165],.012)
    m.rod(nickel,[x,.223,-.692],[x,.223,-.866],.014)
    m.turn(oxblood,[x,.731,-.327],[[0,.189],[.047,.214],[.097,.209],[.111,.168]],22)
    m.hoop(cream,[x,.802,-.327],.211,.007,22)
  }
  m.at([.32,1.081,-1.183],[0,-.048,0],()=>sodaFountain(m))
  m.at([1.91,1.077,-1.157],[0,-.149,0],()=>cashRegister(m))
  m.at([-1.342,1.08,-1.147],[0,.12,0],()=>pieSafe(m))
  m.at([1.47,1.079,-.957],[0,0,0],()=>deskBell(m))
  for(const x of [-.557,1.173]) teacup(m,[x,1.08,-.934])
  for(const x of [-.707,-.454,.898,1.131]) m.at([x,1.083,-1.232],[0,.74*x,0],()=>{
    seltzer(m,x<0 ? 0x45695c : 0x3b5669)
  })
  for(const x of [-1.676,-.303,1.147,2.182]) {
    m.rod(black,[x,2.584,-1.242],[x,3.011,-1.242],.013)
    m.turn(nickel,[x,2.579,-1.242],[[0,.104],[.092,.077],[.123,.032]],18)
    m.turn(lamp,[x,2.589,-1.242],[[-.232,.044],[-.194,.104],[-.109,.173],[-.044,.134],[0,.102]],20)
  }
  for (const k of signs) m.at([k*2.605,1.941,-1.127],[0,-half*k,0],()=>{
    m.block(wood,[0,0,0],[.672,.956,.047])
    m.print(k>0 ? plates.hour : plates.advert,[0,0,.026],.611,.898)
  })
  m.mount(g,'Michaelis’ lunch counter')
  sign(g,'PIE     •     SODA     •     COFFEE',2.32,.241,0,2.772,-2.591,'#702c1c','#ffdfa1')
}
