import type * as T from 'three'
import { paint, tone, type Paint } from '../../furniture/finishes'
import { signs, tau, type P } from '../../furniture/workshop'
import { half, PI, surface } from '../workshop'
import { black, brass, Detail, iron, nickel, trim } from './detail'
import { Masonry } from './masonry'
import { board, bolt, hinge, panel, rivet, rosette, surround } from './relief'

const { cos,sin }=Math
const steel=iron(0x4a4b44), rust=iron(0x844b31), wood=paint('veneer',0x765338)
const putty=paint('satin',0xb7a580)
export const upstairs=[-2.85,0,2.85,6.64,9.22,12.45,14.68]
export const piers=[-4.84,4.887,10.961,15.841]

export function walls(g:T.Object3D,buff:T.Material) {
  const shell=new Masonry('buff',buff)
  const inner=new Masonry('gray',surface('gray',0xa49f9a))
  // Cuts are offsets from the centre of this 21-metre frontage. Sill
  // heights are absolute. The room behind the central sash must be visible.
  shell.wall([5.5,3.366,.011],20.991,3.582,0,[
    ...upstairs.map<[number,number,number,number]>(x=>[x-5.5,4.988,1.335,1.667]),
    [-5.5,3.352,7.341,1.248],[2.5,3.359,5.49,.941],
  ])
  shell.wall([5.5,7.339,.094],21,.362)
  for(const x of piers) shell.wall([x,.54,.179],.407,6.805)
  shell.wall([-5.001,.017,-3.493],6.964,7.207,-half,[[.438,1.197,3.481,1.896]])
  shell.wall([13.495,2.926,.011],4.805,.437)
  for(const k of signs) {
    // Inside and outside of the same jamb look in opposite directions.
    shell.wall([4.001*k,.009,-.001],1.984,3.351,0,[[0,.056,1.694,3.184]])
    inner.wall([k*4.82,1.209,-3.496],6.867,2.096,-half*k,
      k<0 ? [[-.441,1.197,3.482,1.896]] : [])
  }
  inner.wall([0,1.303,-6.811],9.668,2.006,0,[[-2.46,1.298,1.227,1.081]])
  shell.mount(g)
  inner.mount(g)
}

export function windowDetail(m:Detail,x:number) {
  const p=iron(0x4b3628)
  surround(m,p,[x,5.827,.151],1.248,1.631,.053)
  surround(m,putty,[x,5.827,.062],1.494,1.86,.042,true)
  // Soldier course above the opening; the middle unit drops below its neighbours.
  for(let i=-5;i<=5;i++) {
    const key=i===0
    const u=x+i*.146
    m.at([u,6.721,.242],[0,0,-i*.021],()=>{
      m.block(key ? trim : tone(putty,.762+.15*cos(x+i)),[0,0,0],[.142,key ? .243 : .169,.094],.01)
    })
  }
  for(const k of signs) {
    m.block(p,[x+k*.669,5.841,.18],[.022,1.711,.026],.006)
    m.block(putty,[x,4.921+.044*k,.216],[1.721,.038,.161],.012)
    m.at([x+k*.51,4.827,.126],[0,0,0],()=>{
      m.block(putty,[0,0,0],[.174,.134,.231],.017)
      m.beam(putty,[0,-.141,-.067],[0,0,.087],.118,.092,.013)
    })
  }
  m.block(steel,[x,5.821,.151],[1.331,.031,.031],.009)
  m.block(brass,[x,5.821,.174],[.109,.046,.023],.006)
  rivet(m,brass,[x,5.821,.187],.017)
}

export function officeDoor(m:Detail) {
  surround(m,wood,[0,1.218,.077],1.047,2.225,.104)
  surround(m,putty,[0,2.717,.068],1.032,.359,.047,true)
  surround(m,wood,[0,1.524,.166],.808,1.206,.052)
  for(const d of signs) {
    panel(m,wood,wood,[0,.46+.139*d,.139],.794,.207,.032)
    m.block(steel,[.459*d,1.544,.187],[.028,1.374,.028],.008)
    for(const y of [1.66,2.097]) {
      m.rod(trim,[.353*d,y,.158],[.353*d,y-.334,.166],.004)
    }
  }
  for(const y of [.279,1.16,2.171]) hinge(m,steel,[-.533,y,.151],.143)
  surround(m,brass,[.411,1.029,.166],.076,.217,.014,true)
  m.at([.411,1.052,.171],[half,0,0],()=>{
    m.turn(brass,[0,0,0],[[0,.061],[.013,.059],[.028,.044],[.037,.027],[.05,.024]],24)
  })
  m.bead(black,[.41,.958,.177],[.009,.011,.004],12)
  m.block(black,[.41,.94,.177],[.009,.021,.009])
  for(const x of [-.242,.242]) bolt(m,brass,[x,1.411,.168],.011,true)
  for(const y of [.916,1.16]) bolt(m,nickel,[.41,y,.17],.008,true)
  m.block(brass,[0,.136,.121],[.879,.136,.014],.006)
  for (const d of signs) for(const k of signs) bolt(m,steel,[.414*k,.134+.047*d,.131],.008,true)
}

export function doorTrack(m:Detail,k:number) {
  // Double sliding doors: tongued boards, paired hanging wheels, straps,
  // loose hasp, cheek plates and the return around each timber jamb.
  for(let i=0;i<11;i++) {
    const u=(3.186+i*.139)*k
    m.at([u,1.613,.07],[0,0,half],()=>board(m,tone(wood,.66+.24*(i%3)),3.146,.136,.088,i+18*k))
    for(const y of [.307,1.419,2.889]) rivet(m,steel,[u,y,.116],.009,7)
  }
  for(const y of [.235,1.332,2.971]) {
    for(let i=0;i<6;i++) bolt(m,steel,[(3.215+.267*i)*k,y,.191],.022)
  }
  for(const x of [3.301*k,4.379*k]) {
    m.block(rust,[x,3.117,.164],[.126,.419,.053],.009)
    m.at([x,3.299,.207],[half,0,0],()=>{
      m.turn(steel,[0,0,0],[[0,.131],[.033,.132],[.041,.112],[.067,.108],[.084,.132],[.102,.129]],22)
      m.hoop(nickel,[0,.104,0],.074,.007,18)
    })
    bolt(m,rust,[x,3.297,.308],.039)
    for(const y of [3.023,3.122]) bolt(m,steel,[x,y,.194],.017)
  }
  m.block(steel,[3.262*k,1.441,.123],[.111,.449,.021],.009)
  for (const y of [1.292,1.66]) {
    m.rod(nickel,[3.262*k,y,.119],[3.262*k,y,.193],.024)
    bolt(m,rust,[3.264*k,y,.203],.014)
  }
  for(const j of signs) for(const d of signs)
    bolt(m,steel,[3.877*k+j*.431,2.14+d*.646,.161],.014,true)
  // Raised inside battens and fasteners also read from the workbench.
  m.at([3.944*k,0,-.198],[0,PI,0],()=>{
    for(let i=-5;i<=5;i++) {
      m.at([i*.165,1.584,0],[0,0,half],()=>board(m,wood,3.063,.163,.038,i+13))
    }
    for(const y of [.421,2.716]) m.block(steel,[0,y,.037],[1.782,.127,.029],.008)
    m.beam(wood,[-.818,.494,.05],[.809,2.669,.049],.131,.062,.012)
  })
}

export function roofAndLintel(m:Detail) {
  const panels=33
  for(let i=0;i<panels;i++) {
    const z=-6.791+(i+.5)*.162
    m.at([0,3.301,z],[half,0,0],()=>board(m,tone(wood,.512+.111*sin(i)),9.661,.159,.051,i,21))
  }
  // Corrugated steel over the last joist and across the open lintel.
  // The underside is a formed sheet: peaks and troughs have distinct silhouettes.
  m.patch(steel,624,3,(u,v)=>{
    const peak=cos(156*PI*u)
    return [9.64*(u-.5),3.267+.022*peak,-1.482+v*1.459,.81-.127*peak,u*9,v]
  })
  for(let i=-3;i<=3;i++) {
    const x=1.293*i
    m.block(steel,[x,3.134,-.18],[1.279,.119,.092],.012)
    for(const d of signs) bolt(m,nickel,[x+d*.546,3.131,-.127],.017)
  }
  for(const y of [3.198,3.357]) m.block(rust,[0,y,.261],[9.496,.053,.087],.009)
  for(let j=-17;j<=17;j++) rivet(m,steel,[j*.262,3.285,.266],.023)
}

export function pumpCasting(m:Detail,p:Paint) {
  m.flutes(p,[0,0,0],28,[[.397,.216,0],[.448,.218,.011],[1.067,.218,.011],[1.158,.212,0]],.004)
  for(let i=0;i<16;i++) {
    const a=tau*i/16
    m.at([0,0,0],[0,a,0],()=>{
      for (const y of [.081,1.25,1.96]) rivet(m,nickel,[0,y,y<.1 ? .273 : y>1.5 ? .239 : .253],.012)
      if(i%2===0) m.disc(steel,[0,.057,.27],.021,.041,6)
    })
  }
  surround(m,brass,[0,.746,.246],.197,.341,.017,true)
  for(const k of signs) for(const d of signs) bolt(m,nickel,[.094*k,.741+.277*d,.246],.012,true)
  m.at([0,.997,.236],[half,0,0],()=>m.hoop(brass,[0,0,0],.064,.007))
  rosette(m,brass,[0,.997,.239],.057,6)
  for(const k of signs) m.at([0,2.311,.094*k],[half*k,0,0],()=>m.hoop(nickel,[0,0,0],.183,.008,36))
}

export function shopFittings(m:Detail,[x,,z]:P,w:number,open:boolean) {
  const p=iron(open ? 0x863c29 : 0x526456)
  const r=.44*w
  // Six tall bays separated by shaped glazing bars and a recessed skirting.
  for(let i=-3;i<=3;i++) {
    const u=x+r*i/3
    m.block(p,[u,1.793,z+.318],[.057,2.419,.027],.006)
    m.rod(putty,[u, .588,z+.327],[u,2.911,z+.327],.013,.013,10)
    for(const y of [.579,2.903]) bolt(m,brass,[u,y,z+.342],.009,true)
    if(i<3 && (!open || i>-3)) {
      panel(m,p,wood,[u+r/6,.33,z+.214],r/3-.035,.389,.045)
      surround(m,p,[u+r/6,1.78,z+.284],r/3-.121,2.238,.042)
    }
  }
  if(open) {
    m.at([x-2.11,1.434,z+.423],[0,0,0],()=>{
      surround(m,wood,[0,0,0],1.014,2.513,.082)
      surround(m,p,[0,.316,0],.763,1.612,.066)
      panel(m,p,wood,[0,-.841,0],.831,.531,.052)
      for (const y of [-1.017,.114,.986]) hinge(m,steel,[-.49,y,.042],.136)
      for(const y of [-.351,-.049]) bolt(m,brass,[.448,y,.049],.023)
      m.tube(brass,[[.448,-.351,.034],[.448,-.299,.089],[.448,-.101,.087],[.448,-.049,.032]],.017,9,10)
    })
  }
}
