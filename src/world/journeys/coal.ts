import { paint, tone } from '../../furniture/finishes'
import { sequence, signs, tau } from '../../furniture/workshop'
import { actor, alternate, pace } from '../acting'
import { parcel, teacup } from '../boroughs/belongings'
import { coffeeUrn, lampShade, paperbacks } from '../boroughs/counters'
import { black, brass, Detail, glass, iron, lamp, matte, nickel, plates, stain, trim } from '../boroughs/detail'
import { barrel, crate } from '../boroughs/freight'
import { Masonry } from '../boroughs/masonry'
import { board, bolt, panel, rivet, surround } from '../boroughs/relief'
import type { Stage } from '../stage'
import { box, contact, group, half, PI, sign, surface } from '../workshop'
import { ashCreek } from './creek'
import { hat } from './millinery'
import { takeStatement } from './notebook'
import { automobile } from './traffic'

const { sin,cos }=Math
const oak=paint('veneer',0x735335), ash=paint('veneer',0xa9815b)
const steel=iron(0x424949), rust=iron(0x854432), verdigris=iron(0x34504b)
const dark=matte(0x272328)

function weighbridge(m:Detail) {
  m.block(steel,[0,.088,.034],[1.316,.171,1.598],.032,.071)
  for (let j=0;j<8;j++) {
    const z=.731-.174*j
    m.at([0,.199,z],[-half,0,0],()=>board(m,oak,1.23,.169,.076,j))
    for(const k of signs) m.at([k*.487,.237,z],[-half,0,0],()=>bolt(m,rust,[0,0,0],.024))
  }
  m.turn(verdigris,[0,0,-.624],[[.124,.234],[.245,.218],[.298,.157],[1.223,.112],[1.276,.189]],24)
  m.flutes(steel,[0,0,-.624],16,[[.317,.171,0],[.429,.16,.018],[1.131,.142,.021],[1.228,.144,0]])
  m.at([0,1.61,-.528],[half,0,0],()=>{
    m.turn(verdigris,[0,0,0],[[-.25,.109],[-.159,.281],[-.121,.374],[.063,.412],[.087,.391]],32)
    m.hoop(brass,[0,.094,0],.367,.019,38)
    m.disc(trim,[0,.089,0],.342,.02,36)
    for(let i=-31;i<=31;i++) m.at([0,.103,0],[0,.082*i,0],()=>{
      m.block(dark,[0,0,-.292],[i%4 ? .006 : .014,.007,i%4 ? .045 : .078])
    })
    m.beam(black,[0,.122,0],[.168,.122,-.206],.018)
    m.disc(brass,[0,.126,0],.031,.037,14)
  })
  m.panel(glass,[0,1.611,-.388],.49,.452)
  m.at([-.089,.238,.037],[0,-.081,0],()=>parcel(m,.699,.272,.42))
}

function weighHouse(s:Stage) {
  const x=-45,z=-9.265
  const g=group(s.fixed,x,0,z),m=new Detail()
  const brick=surface('brick',0xb38261),red=new Masonry('brick',brick)
  box(g,surface('garage',0xb1a295),11.438,.167,6.133,0,-.049,0)
  box(g,brick,11.543,4.524,.228,0,2.221,-2.916)
  red.wall([0,.039,-2.801],11.487,4.271)
  s.block(x,z-2.85,11.533,.421)
  for(const k of signs) {
    const u=5.628*k
    box(g,brick,.273,1.242,5.86,u,.609,0)
    box(g,brick,.274,1.197,5.84,u,3.861,0)
    red.wall([5.489*k,.038,0],5.85,1.188,-k*half)
    red.wall([5.769*k,.038,0],5.85,1.188,k*half)
    m.at([u,2.238,0],[0,k*half,0],()=>{
      for (let j=-3;j<=3;j++) {
        const a=.831*j
        m.panel(glass,[a,0,0],.812,2.054)
        surround(m,steel,[a,0,.039],.739,1.946,.067)
        m.block(steel,[a+.418,0,0],[.064,2.097,.237])
        for (let i=-1;i<=1;i++) m.block(rust,[a,.496*i,0],[.824,.046,.066])
      }
      m.block(steel,[-2.866,0,0],[.147,2.192,.291])
      for (const d of signs) m.block(steel,[0,d,0],[5.913,.087,.351])
    })
    for(const v of [-2.67,.32,2.716]) {
      m.block(steel,[5.442*k,2.173,v],[.129,4.338,.197])
      m.block(rust,[5.442*k,.234,v],[.239,.461,.306],.014)
    }
    s.block(x+u,z,.561,5.919)
    // High-sheeted roof; turn down a lip on each corrugation.
    m.at([0,4.768,1.686*k],[k*.217,0,0],()=>{
      for(const d of signs) m.patch(steel,488,4,(a,b)=>[
        12.148*(a-.5),.022*cos(a*PI*122)+.034*d,3.609*(.5-b),
        .784+.219*sin(a*122*PI),12*a,3.5*b,
      ],false,d<0)
    })
    m.block(rust,[0,4.376,k*3.134],[12.127,.144,.276])
    for(let i=-5;i<=5;i++) {
      const u=i*1.081
      m.beam(steel,[u,4.297,k*3.162],[u,5.021,0],.146)
      m.beam(steel,[u,4.234,k*1.713],[u,4.964,0],.071)
      if(k>0) m.block(steel,[u,4.213,0],[.136,.148,6.713])
    }
    m.block(steel,[k*2.879,2.163,2.742],[.169,4.351,.221])
    s.block(x+k*2.879,z+2.742,.248,.293)
    for(const d of signs) m.beam(steel,[k*2.879,3.426,2.742],[k*2.879+d*.96,4.203,2.742],.092)
    m.rod(black,[k*2.89,3.295,-.291],[k*2.89,4.353,-.291],.01)
    m.turn(steel,[k*2.89,2.926,-.291],[[.143,.321],[.193,.312],[.323,.093],[.46,.061]],24)
    m.bead(lamp,[k*2.89,3.039,-.291],.124,18,8)
    s.lightAt(x+k*2.89,3.039,z-.291,0xffbd74,s.late ? 14.8 : 7.6,6.7)
  }
  red.mount(g)
  m.block(verdigris,[0,3.81,3.013],[5.611,.736,.13],.019)
  sign(g,'COAL   •   PUBLIC SCALES',5.413,.604,0,3.808,3.081,'#2e423b','#ded1ab')
  for(const d of signs) {
    m.block(oak,[3.426*d,2.213,-2.714],[1.076,1.682,.126],.02)
    m.print(d>0 ? plates.calendar : plates.oil,[3.426*d,2.213,-2.644],.978,1.562)
    surround(m,brass,[3.426*d,2.213,-2.642],.967,1.557,.034)
  }
  m.at([-.178,.037,-1.148],[0,.111,0],()=>weighbridge(m))
  s.block(x-.178,z-1.148,1.522,1.823)
  m.at([3.613,.037,-.823],[0,0,0],()=>{
    m.block(oak,[0,.463,0],[3.176,.927,.915],.046)
    m.block(ash,[0,.946,0],[3.336,.117,1.007],.016)
    for(let i=-1;i<=1;i++) panel(m,oak,ash,[i*1.013,.451,.468],.957,.791,.077)
    m.at([-1.297,1.01,-.149],[0,.139,0],()=>lampShade(m))
    m.at([1.247,1.009,-.073],[0,-.221,0],()=>coffeeUrn(m))
    m.at([-.662,1.008,-.137],[0,.114,0],()=>paperbacks(m,4))
    m.at([-.387,1.011,.22],[-half,0,.081],()=>m.print(plates.bill,[0,0,0],.334,.326))
    teacup(m,[.72,1.008,.23])
    m.disc(trim,[.391,1.018,.146],.146,.022,28)
    for(let i=0;i<3;i++) m.block(i===1 ? matte(0x90492c) : matte(0xc68948),[.392,1.064+.038*i,.132],[.178,.037,.126],.011)
  })
  s.block(x+3.613,z-.823,3.379,1.051)
  for(let j=0;j<3;j++) {
    const u=-4.857+j*.991
    crate(m,[u,.043,1.711],.967)
    if(j!==2) barrel(m,[u,.84,1.711])
  }
  s.block(x-3.866,z+1.711,3.022,.996)
  stain(g,[1.128,.04,-.477],2.321,1.977,'oil',.513)
  m.mount(g,'weigh house and scale office')
}

function windingEngine(s:Stage) {
  const x=35.392,z=10.658
  const g=group(s.fixed,x,0,z),m=new Detail(),rotor=new Detail()
  box(g,surface('gray'),4.445,.278,2.398,0,.094,0)
  for(const d of signs) {
    const u=1.117*d
    m.block(steel,[u,.731,0],[.311,1.041,1.637],.033)
    m.block(rust,[u,.266,0],[.476,.136,1.877],.019)
    for (const k of signs) {
      m.beam(steel,[u,.239,k*.906],[u,1.259,0],.146)
      m.at([u,.331,.814*k],[-half,0,0],()=>bolt(m,nickel,[0,0,0],.068))
      for(let j=-1;j<=1;j++) rivet(m,rust,[u,.792+.161*j,.842],.041)
    }
    rotor.disc(rust,[0,.923*d,0],.813,.139,48)
    rotor.hoop(steel,[0,1.012*d,0],.706,.044,48)
    rotor.hoop(rust,[0,1.444*d,0],.847,.079,48)
    for(let i=0;i<15;i++) {
      const a=i*tau/15
      rotor.beam(steel,[0,1.444*d,0],[.83*sin(a),1.444*d,.83*cos(a)],.079,.114,.009)
      rotor.bead(nickel,[.634*sin(a),1.018*d,.634*cos(a)],.036)
    }
  }
  rotor.disc(steel,[0,0,0],.548,1.827,48)
  rotor.disc(tar,[0,0,0],.117,3.284,28)
  rotor.tube(tone(nickel,.61),sequence(839,i=>{
    const a=tau*i/28
    return [.579*sin(a),-.834+i*.001976,.579*cos(a)]
  }),.031,9)
  const drum=group(s.live,x,1.227,z)
  rotor.mount(drum,'the cable windlass')
  drum.rotation.z=-half
  s.ticks.push(t=>{drum.rotation.x=t*.644})
  m.mount(g,'flywheel bearings')
  s.block(x,z,4.501,2.42)
  contact(g,0,-.014,0,5.667,3.294)
}

const tar=iron(0x2f312d)

function workers(s:Stage) {
  actor(s,'guest',-41.428,-11.082,[-41.36,-10.084],alternate(.47,'reach','idle'),
    {name:'The public weighmaster',color:'#634537',prop:'letter',fit:hat(s,'cloth',0x563729)})
  actor(s,'guest',0,0,0,pace([-33.724,4.369],[-24.6,4.369],[-26.36,6.8],'reach',3.272,3.54),
    {name:'A driver collecting his load',color:'#595a50',fit:hat(s,'cloth',0x555453)})
  actor(s,'guest',36.114,9.036,[35.13,10.671],alternate(2.713,'reach','idle'),
    {name:'The winding man',color:'#5a594b',fit:hat(s,'cloth',0x42463e)})
  if(!s.late) {
    actor(s,'guest',23.938,5.562,[24.311,6.94],alternate(.14,'reach','listen'),{name:'A platform labourer',color:'#807d70'})
    actor(s,'guest',25.089,5.506,[23.938,5.562],alternate(5.84),
      {name:'A coal tally clerk',color:'#6e6056',prop:'letter',fit:hat(s,'cloth',0x787268)})
    actor(s,'guest',-6.448,-7.126,[-6.34,-8.523],alternate(3.8,'reach','idle'),
      {name:'A worker at the ash skip',color:'#86817f',fit:hat(s,'cloth',0x797774)})
    actor(s,'guest',0,0,0,pace([-16.682,-3.842],[-10.762,-3.842],[-13.91,-9.077],'idle',3.79,2.31),
      {name:'A man grey with fly ash',color:'#77716c',delay:3.086})
    actor(s,'guest',0,0,0,pace([-11.853,5.23],[-9.061,5.23],[-10,10],'reach',4.44,.273),
      {name:'A cinder sorter',color:'#544d45',fit:hat(s,'cloth',0x52493f)})
  }
  if (s.id==='walk') {
    actor(s,'guest',-40.648,-9.112,[-41.42,-11],'listen',{name:'A motorist at the coffee counter',color:'#584d40'})
    actor(s,'guest',10.796,-4.331,[.731,-1.72],'idle',{name:'A man at the restaurant door',color:'#726952'})
  }
}

function witnesses(s:Stage) {
  const scene=s.id
  if(scene==='accident') {
    automobile(s,'ford',14.741,2.994,-half)
    s.company.push(()=>{
      actor(s,'guest',0,0,0,pace([12.001,1.881],[5.743,.127],[2.01,-2.91],'kneel',4.071,0),
        {name:'The returning motorist',color:'#6c5850',fit:hat(s,'cloth',0x645847)})
      actor(s,'lady',12.573,2.84,[2,-2.91],alternate(2.99,'listen','reach'),{name:'His passenger',color:'#73463f'})
    })
  }
  if(scene!=='crowd'&&scene!=='wilson')return
  automobile(s,'ford',10.644,2.461,-half)
  if(scene==='crowd') {
    automobile(s,'ford',-9.563,2.873,half)
    automobile(s,'taxi',15.831,1.969,-half)
  }
  s.company.push(()=>{
    if(scene==='crowd') {
      takeStatement(s)
      actor(s,'lady',5.737,-2.019,[3.7,-3.24],'listen',{name:'A woman at the edge of the crowd',color:'#7b5359',fit:hat(s,'cloche',0x713541)})
      actor(s,'guest',5.691,-3.661,[3,-3],alternate(2.23,'listen','talk'),{name:'A driver speaking to the crowd',color:'#64574c'})
      actor(s,'guest',6.866,-2.768,[3.11,-2.34],'idle',{name:'A cab passenger',color:'#536067'})
      actor(s,'guest',0,0,0,pace([13.047,.036],[6.676,.036],[3.12,-2.15],'listen',6.747,3.103),{name:'A newly arrived cabman',color:'#3f4c51',fit:hat(s,'uniform',0x363e45)})
      actor(s,'lady',-5.069,-1.599,[2.5,-4.61],'listen',{name:'A witness from across the road',color:'#67413a'})
      actor(s,'guest',-5.981,-1.974,[-5.1,-1.6],alternate(1.93,'talk','idle'),{name:'Her companion',color:'#453e42'})
    } else {
      actor(s,'guest',4.903,-5.471,[2.17,-8.52],alternate(4.136,'listen','idle'),{name:'A man keeping vigil',color:'#454341'})
      actor(s,'guest',1.652,-4.978,[3.7,-7.41],'listen',{name:'The last stranger',color:'#635a53',fit:hat(s,'cloth',0x614838)})
      actor(s,'lady',0,0,0,pace([7.66,-.379],[13.61,-.379],[3.66,-5.4],'listen',6.02,2.07),{name:'A neighbour leaving the garage',color:'#594f6d'})
    }
  })
}

export function coalDistrict(s:Stage) {
  ashCreek(s)
  weighHouse(s)
  windingEngine(s)
  witnesses(s)
  s.company.push(()=>workers(s))
  if(s.id==='walk'||s.id==='fuel')s.hideaway(40.913,9.016,-half)
  else if(s.id==='accident'||s.id==='crowd')s.hideaway(-47.343,7.628,PI)
  else s.hideaway(-49.159,-10.86,half)
}
