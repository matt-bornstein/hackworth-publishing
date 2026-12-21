import * as T from 'three'
import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau, type P } from '../../furniture/workshop'
import { contact, half, PI, random } from '../workshop'
import { black, brass, Detail, iron, matte, nickel, plates, stain } from './detail'

const { cos, sin } = Math
const red=iron(0x9c291b), steel=iron(0x555856), rust=iron(0x874428), rubber=matte(0x302d2a)
const pine=paint('veneer',0x885d38), rag=paint('batiste',0xb9ad94)

function drum(m: Detail, at: P, angle: number) {
  m.at(at,[0,angle,0],()=>{
    m.turn(red,[0,0,0],[[0,.28],[.024,.287],[.05,.276],[.835,.276],[.867,.286],[.88,.276]],24)
    for (const y of [.021,.29,.59,.856]) m.disc(steel,[0,y,0],.291,.043,24)
    m.disc(brass,[-.155,.886,0],.039,.017,9)
    m.rod(rust,[0,.88,0],[0,1.21,0],.026)
    m.tube(steel,[[0,1.09,0],[.29,1.09,0],[.38,1.06,0],[.38,.961,0]],.017,8,7)
    m.beam(steel,[-.28,1.17,0],[.18,1.211,0],.03)
    m.at([0,.44,.281],[0,0,.018],()=>m.print(plates.oil,[0,0,0],.164,.241))
  })
}

function tire(m: Detail, at: P, turn: P, spokes=false) {
  m.at(at,turn,()=>{
    // Rolled beads and grooves, not a rubber torus. The same profile works
    // horizontally in the stack and on a wheel leaning against the wall.
    m.turn(rubber,[0,0,0],[
      [-.05,.29],[-.076,.313],[-.082,.369],[-.071,.399],[-.058,.411],[-.033,.412],
      [-.027,.404],[-.019,.413],[.011,.413],[.017,.402],[.023,.413],[.056,.412],
      [.069,.402],[.079,.378],[.081,.336],[.069,.293],[.045,.282],[-.05,.29],
    ],32,1,false)
    if (!spokes) return
    m.disc(steel,[0,0,0],.079,.19,16)
    m.disc(brass,[0,.11,0],.049,.036,8)
    m.hoop(rust,[0,.052,0],.281,.022)
    for (let i=0;i<12;i++) {
      const a=tau*i/12
      m.rod(pine,[.063*cos(a),.029,.063*sin(a)],[.286*cos(a),.046,.286*sin(a)],.027,.013)
    }
  })
}

function cans(m: Detail, [x,y,z]: P, n: number) {
  const rand=random(4448*x)
  for (let i=0;i<n;i++) {
    const u=x+.166*i, v=z+rand()*.109, h=.166+.118*rand()
    const p=[red,steel,rust,iron(0xd7b578)][i%4]
    m.turn(p,[u,y,v],[[0,.061],[h*.8,.061],[h*.82,.04],[h,.029]],9)
    m.disc(brass,[u,y+h,v],.032,.019,9)
    m.disc(tone(p,1.85),[u,y+h*.43,v],.062,.056,9)
    if (i%3===1) m.print(plates.oil,[u,y+h*.43,v+.062],.067,.087)
  }
}

function wrench(m: Detail, at: P, angle: number, size: number) {
  m.at(at,[0,0,angle],()=>{
    m.block(steel,[0,-size*.5,0],[.024,size,.013],.004)
    m.at([0,0,0],[half,0,0],()=>m.hoop(nickel,[0,0,0],.029,.009,11))
    m.tube(nickel,[[-.034,-size-.048,0],[-.032,-size-.013,0],[0,-size,0],[.032,-size-.013,0],[.031,-size-.048,0]],.013,7)
    m.block(steel,[0,-size-.005,0],[.04,.021,.018])
  })
}

function vise(m: Detail) {
  m.disc(steel,[0,.027,0],.138,.049,24)
  m.disc(red,[0,.061,0],.103,.03,18)
  m.block(red,[0,.143,0],[.28,.156,.146],.021)
  m.at([0,.138,0],[0,0,half],()=>m.disc(steel,[0,0,0],.059,.412,14))
  for (const k of signs) {
    const x=.092*k
    m.beam(red,[x,.135,0],[x*.8,.297,0],.075,.153,.011)
    m.block(nickel,[x*.69,.298,0],[.069,.038,.216],.007)
    m.bead(nickel,[.237,.14+k*.134,.014*k],.021)
  }
  m.rod(nickel,[.237,.011,-.016],[.237,.269,.016],.011)
  m.rod(steel,[.17,.138,0],[.268,.138,0],.036)
}

function grinder(m: Detail) {
  m.block(steel,[0,.022,0],[.27,.044,.19],.011)
  m.block(steel,[0,.109,0],[.105,.181,.163],.016)
  m.at([0,.201,0],[0,0,half],()=>{
    m.turn(iron(0x537064),[0,0,0],[[-.158,.057],[-.113,.107],[.113,.107],[.158,.057]],16)
    m.disc(steel,[0,0,0],.023,.46,12)
    for (const k of signs) {
      m.disc(matte(0xa69c8b),[0,k*.199,0],.115,.049,24)
      m.disc(nickel,[0,k*.23,0],.045,.026,16)
      m.disc(brass,[0,k*.249,0],.021,.021,6)
    }
    for (let i=0;i<12;i++) {
      const a=tau*i/12
      m.block(steel,[.105*sin(a),0,.105*cos(a)],[.013,.183,.013])
    }
  })
  m.tube(black,[[0,.031,-.041],[-.11,.01,-.183],[-.12,.017,-.31],[-.27,.003,-.331]],.009)
}

function drawer(m:Detail,x:number) {
  m.block(pine,[x,.663,0],[.641,.228,.041],.008)
  m.block(brass,[x,.671,.023],[.144,.063,.009])
  m.tube(steel,[[x-.05,.681,.034],[x,.648,.083],[x+.05,.681,.034]],.009,7,6)
}

export function wilsonDrawer(wood:T.Object3D,leash:T.Object3D) {
  const m=new Detail(), leather=new Detail()
  drawer(m,0)
  m.block(pine,[0,.576,-.22],[.632,.02,.426])
  for (const k of signs) m.block(pine,[k*.302,.67,-.211],[.023,.19,.406])
  m.mount(wood,'The middle drawer')
  for (let i=0;i<2;i++) {
    const cable=sequence<P>(36,j=>[.199*cos(j*tau/36),.007*sin(j*1.5)+.019*i,.078*sin(j*tau/36)])
    leather.tube(i ? nickel : paint('lacquer',0x673524),cable,i ? .007 : .014,6,0,true)
  }
  leather.hoop(nickel,[.198,.011,0],.033,.007,13)
  leather.mount(leash,'Silver braid and leather collar')
}

function bench(m: Detail, open: boolean) {
  m.block(pine,[0,.866,0],[2.39,.105,.756],.012)
  m.block(tone(pine,.71),[0,.17,0],[2.18,.071,.629])
  for (const k of signs) for (const j of signs)
    m.block(pine,[1.062*k,.42,.26*j],[.103,.84,.093])
  m.block(black,[0,.677,0],[2.04,.279,.582])
  for (let j=-1;j<=1;j++) if(j||!open)m.at([0,0,.316],[0,0,0],()=>drawer(m,.66*j))
  m.block(tone(pine,.69),[0,1.532,-.352],[2.28,1.19,.043])
  for (let i=0;i<8;i++) {
    const x=-1.028+i*.119
    m.rod(nickel,[x,1.943,-.332],[x,1.964,-.211],.008)
    wrench(m,[x,1.934,-.26],.047*sin(i*3),.409-i*.029)
  }
  // A small eccentric gear train and a shelf of re-ground spark plugs.
  for (let j=0;j<3;j++) {
    const x= -.004+j*.238, r=.085+j*.014
    m.at([x,1.72,-.302],[half,0,0],()=>{
      m.disc(steel,[0,0,0],r,.048,24)
      m.disc(black,[0,.024,0],r*.39,.006,13)
      for (let i=0;i<16;i++) m.at([0,0,0],[0,tau*i/16,0],()=>{
        m.block(steel,[0,0,r],[.017,.047,.021])
      })
    })
  }
  m.block(pine,[-.22,1.311,-.211],[1.026,.037,.235])
  for (let i=0;i<11;i++) {
    const x=-.657+.086*i
    m.disc(steel,[x,1.351,-.167],.022,.044,6)
    m.rod(matte(0xd0cbb6),[x,1.37,-.167],[x,1.42,-.167],.017,.012)
    m.disc(brass,[x,1.43,-.167],.009,.018,7)
  }
  m.print(plates.calendar,[.858,1.701,-.319],.427,.654)
  m.bead(steel,[.858,2.014,-.31],.014)
  m.at([-.872,.923,.207],[0,-.58,0],()=>vise(m))
  m.at([.835,.921,.027],[0,-.21,0],()=>grinder(m))
  m.at([-.233,.924,.16],[-half,0,.24],()=>m.print(plates.bill,[0,0,0],.177,.247))
  m.at([.22,.932,.06],[-half,0,.74],()=>wrench(m,[0,0,0],1.23,.247))
  cans(m,[-.63,.207,-.009],9)
  // Oiler with a tapered spout and loop handle.
  m.turn(red,[.38,.92,.212],[[0,.077],[.029,.077],[.099,.041],[.128,.026]],14)
  m.rod(brass,[.38,1.047,.212],[.345,1.211,.215],.015,.004)
  m.tube(steel,[[.422,1.032,.212],[.487,1.025,.215],[.48,.966,.218],[.441,.965,.222]],.009,6,10)
}

function engine(m: Detail) {
  // Half-stripped four-cylinder block on a low dolly, manifolds, cut-away
  // bores, head studs, the fan, pulley and flywheel left in place.
  m.block(rust,[0,.185,0],[1.16,.072,.618],.012)
  for (const k of signs) for (const i of signs) {
    m.at([.47*k,.092,.245*i],[half,0,0],()=>{
      m.disc(rubber,[0,0,0],.088,.057,12)
      m.disc(nickel,[0,0,0],.044,.061,10)
    })
  }
  m.block(steel,[0,.32,0],[.78,.201,.396],.036)
  m.block(iron(0x53665b),[0,.575,0],[.711,.342,.352],.021)
  m.block(steel,[0,.722,0],[.756,.042,.389])
  for (let i=0;i<4;i++) {
    const x=.17*(i-1.5)
    m.hoop(nickel,[x,.744,0],.071,.008,16)
    m.disc(black,[x,.744,0],.064,.006,24)
    for (const k of signs) {
      m.disc(nickel,[x,.79,.141*k],.01,.102,6)
      m.disc(brass,[x,.749,.141*k],.016,.023,6)
    }
    m.tube(rust,[[x,.58,.158],[x,.589,.25],[x+.037,.463,.266],[.259,.431,.266]],.029,8,6)
  }
  m.at([-.424,.471,0],[0,0,half],()=>{
    m.disc(rust,[0,0,0],.238,.074)
    m.hoop(steel,[0,.031,0],.226,.018)
    for (let i=0;i<12;i++) m.disc(black,[.18*sin(i*PI/6),.039,.18*cos(i*PI/6)],.034,.004,9)
  })
  m.rod(steel,[.334,.498,0],[.527,.492,0],.086,.05)
  for (let i=0;i<5;i++) m.at([.51,.492,0],[tau*i/5,.29,0],()=>m.block(steel,[0,.106,0],[.025,.18,.086],.009))
}

function hoist(m: Detail) {
  for (const h of [2.44,2.99]) m.disc(steel,[1.86,h,-2.31],.153,.103,12)
  m.at([1.86,2.55,-2.31],[half,0,0],()=>{
    m.disc(red,[0,0,0],.191,.146)
    m.disc(steel,[0,.073,0],.134,.023)
    m.disc(brass,[0,.101,0],.037,.036,7)
  })
  for (const k of signs) {
    for (let j=0;j<19;j++) {
      m.at([1.86+k*.11,2.96-j*.057,-2.31],[0,half*(j%2),0],()=>{
        m.tube(steel,sequence(8,i=>[.023*cos(i*PI/4),.042*sin(i*PI/4),0]),.006,4,0,true)
      })
    }
  }
  m.tube(rust,[[1.75,1.91,-2.31],[1.764,1.84,-2.31],[1.872,1.771,-2.31],[1.98,1.84,-2.31],[1.97,1.91,-2.31]],.033,8,10)
}

export function mechanic(g: T.Object3D, mourning: boolean) {
  const m=new Detail()
  m.at([-.62,.029,-6.31],[0,0,0],()=>bench(m,mourning))
  m.at([-4.29,.033,-2.446],[0,1.12,0],()=>engine(m))
  m.at([4.48,.029,-4.112],[0,-half,0],()=>{
    for (const k of signs) for (const d of signs) m.block(steel,[1.67*k,1.12,.235*d],[.067,2.202,.059])
    for (let i=0;i<5;i++) {
      const y=.16+.481*i
      m.block(pine,[0,y,0],[3.44,.069,.514])
      if (i===3 || i===4) cans(m,[-1.449+i*.11,y+.037,-.118],9+i)
      else for (let j=0;j<6;j++) {
        const u=(j-2.5)*.517
        m.block(tone(pine,.6+.3*((i+j)%3)),[u,y+.184,0],[.466,.299,.424])
        m.block(steel,[u,y+.162,.223],[.17,.072,.014])
        m.block(black,[u,y+.162,.241],[.102,.032,.012])
      }
    }
  })
  for (let i=0;i<5;i++) tire(m,[-4.23,.119+i*.16,-5.82],[0,i*.32,.033*i])
  tire(m,[-3.74,.446,-5.81],[1.36,.87,0],true)
  tire(m,[3.751,.441,-1.198],[1.4,-.33,0],true)
  tire(m,[4.198,.45,-1.069],[1.37,.07,0])
  drum(m,[-4.12,.036,-1.148],.413)
  drum(m,[3.38,.037,-5.86],-.47)
  hoist(m)
  // Frayed dust cover, draped over the back half of George's old Ford.
  m.at([2.03,0,-3.97],[0,-.11,0],()=>{
    const fold = (u:number,v:number) => .022*sin(u*67+v*4)+.012*cos(u*99-2*v)
    m.patch(rag,46,18,(u,v)=>{
      const a=(u-.5)*2, r=a**10, t=Math.max(0,.192-v)
      const b=fold(u,v)
      return [.862*a+b,2.152-.97*r-19*t*t+.66*b+.024*sin(7*v)-.026*u,-1.96+v*1.57+.12*u+.046*sin(13*u),.86+b*4-.27*r,u*2,v]
    },false,true)
  })
  // Wiped-out rags and oily sweeps lead to the bench.
  for (const [x,z] of [[-1.33,-5.028],[-.891,-5.293],[2.95,-2.11]]) {
    m.patch(rag,10,8,(u,v)=>{
      const e=sin(25*u+11*v)
      return [x+(u-.5)*.338+.032*sin(9*v),.071+.021*e+.016*cos(22*v),z-v*.278+.04*sin(12*u),.43+.2*e]
    })
  }
  const rand=random(8345)
  for (let i=0;i<41;i++) {
    const x=rand()*8-4, z=-rand()*6.11
    stain(g,[x,.039,z],.26+rand()*1.2,.21+rand()*.62,'oil',.17+rand()*.48,rand()*PI)
    if (i<12) m.disc(steel,[x,.043,z],.019,.018,6)
  }
  stain(g,[2.03,.04,-1.45],5.4,2.26,'ruts',.67,half-.11)
  for (const [x,z,w,d] of [[-.623,-6.031,3.76,1.57],[-4,-2,1.621,3.49],[4,-3.57,1.76,6.21],[-4,-5.8,2.16,1.46]]) {
    contact(g,x,.035,z,w,d)
  }
  m.mount(g,'the mechanic’s bay')
}
