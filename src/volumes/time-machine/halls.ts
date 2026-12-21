import { brass, bronze, gilt, ivory, paint, tone } from '../../furniture/finishes'
import { front, oval, pi, radial, signs, tau, type Workshop } from '../../furniture/workshop'
import { flowerBed, tree } from '../../world/garden'
import { cast, mount as frame } from '../../world/grounds/forge'
import { pave } from '../../world/grounds/paving'
import type { Stage } from '../../world/stage'
import { box, group, half, random, surface } from '../../world/workshop'
import { chalk, iron, leaf, mallow, origin, patina, pendant, piece, shadow } from './atelier'
import { score } from './blocking'
import { chambers } from './chambers'
import { arch, pillar, seat, skyline } from './monuments'
import type { Visit } from './story'

const { sin,cos }=Math
const ruby=paint('lacquer',0xb92e4f), orange=paint('satin',0xec9932)
function feast(m:Workshop) {
  const malachite=paint('alabaster',0x468c71)
  m.block(malachite,[0,.216,0],[3.877,.277,.991],.046,.133)
  m.block(shadow,[0,.073,0],[3.693,.144,.828],.053)
  m.outline(patina,[0,.241,0],oval(3.897,1.017,.133),.017)
  const rng=random(134)
  for(const k of signs)for(const j of signs)m.at([1.519*k,.195,.498*j],front,()=>{
    m.disc(iron,origin,.089,.027)
    m.hoop(bronze,origin,.092,.012,21)
  })
  for(let j=-2;j<=2;j++)m.at([j*.681,.356,.051*cos(8*j)],origin,()=>{
    m.turn(ivory,origin,[[0,.131],[.019,.178],[.064,.267],[.073,.276],[.083,.272],[.034,.151]],27)
    for(let n=0;n<16;n++){
      const a=n*2.3946,r=.218*Math.sqrt(n/16)
      const y=.247-r*.713,z=cos(a)*r,x=r*sin(a)
      m.at([x,y,z],[rng(),a,.319],()=>{
        if(j===0)m.turn(paint('satin',0xefca84),origin,[[-.076,.051],[.024,.101],[.084,.017]],3)
        else if (j<0){
          m.bead(ruby,origin,.066,12,7)
          radial(9,a=>m.bead(ruby,[.064*sin(a),0,.064*cos(a)],[.021,.043,.021]))
        }else m.bead(orange,origin,.079,12,9)
        m.bead(leaf,[.01,.077,0],[.047,.011,.022])
      })
    }
  })
}

function silk(m:Workshop,shade:number,height=.32) {
  const satin=paint('damask',shade)
  m.bead(satin,[0,height*.503,0],[.397,height*.561,.392],23,12)
  m.hoop(gilt,[0,height*.523,0],.394,.006,34)
  m.bead(tone(satin,.69),[0,height,0],.033)
}

function stainedLight(m:Workshop) {
  const colours=[0x60b3c4,0xffab51,0xe07474,0x9fb479,0xecf5cd,0x8370b2]
  m.block(shadow,[0,.493,0],[4.37,.986,.411])
  m.block(chalk,[0,1.016,0],[4.381,.224,.559],.032)
  for(let row=0;row<7;row++)for(let j=-2;j<=2;j++){
    const y=1.498+row*.759
    m.at([j*.786,y,0],origin,()=>{
      m.block(bronze,[-.388,0,0],[.049,.793,.076])
      m.block(bronze,[0,.369,0],[.807,.045,.079])
      if((row*7+j*3)%11<2) return
      const colour=colours[(row+j+6)%6]
      m.at(origin,[0,0,pi/4],()=>{
        m.block(paint('prism',colour),origin,[.52,.52,.042],.008)
        for(const k of signs)m.block(patina,[k*.268,0,0],[.022,.56,.053])
        m.at(origin,front,()=>{
          m.hoop(brass,origin,.124,.016)
          m.disc(paint('prism',0x9acfdf),origin,.098,.074,12)
        })
      })
    })
  }
}

function residence(s:Stage,v:Visit) {
  s.bounds=[-16.996,16.996,-20.289,16.114]
  s.inside=v.venue!=='portal'
  skyline(s)
  box(s.fixed,surface('lawn'),146,.24,146,0,-.147,0)
  box(s.fixed,surface('metal',0xb3bebe,.529),35,.2,29,0,-.109,-6.623)
  box(s.fixed,surface('stone'),21.915,1.062,28.618,0,8.773,-6.628)
  box(s.fixed,surface('stone'),21.919,8.711,.668,0,4.241,-20.968)
  const floor=group(s.fixed,0,0,-6.671)
  pave(floor,'marble',34.91,28.64,.003)
  // Inset ribbons follow the worn runs through the metal blocks.
  for(const k of signs)for(const x of [2.317,8.619]) {
    box(floor,surface('metal',0xb5c4b6),.329,.016,27.911,k*x,.002,0)
    box(floor,surface('metal',0x756a4b),.028,.018,27.911,k*x+.143,.003,0)
  }
  const entry=group(s.fixed,0,0,11.9)
  pave(entry,'flagstone',8.491,8.571,.001)
  const posts=[]
  for(const k of signs){
    for(let j=0;j<7;j++){
      const x=k*10.389,z=7.071-j*4.56
      posts.push(frame(x,0,z))
      s.block(x,z,1.062,1.062)
      if(j<6&&j!==1&&j!==4){
        piece(s,'Broken geometric lights',[x,0,z-2.28],k*half,stainedLight,4.584,.591)
      }
    }
    for(let j=0;j<4;j++){
      const z=-15.239+j*5.98
      tree(s.live,18.919*k,z,6.77+j*.967)
      if(j===2||j===3)piece(s,'Stone seats of the gallery',[14.226*k,0,z],-k*half,m=>seat(m,false),2.08,.713)
    }
    for(const z of [-9.13,7.086]){
      box(s.fixed,surface('stone'),7.18,7.776,.658,6.822*k,3.778,z)
      s.block(6.822*k,z,7.183,.659)
    }
    piece(s,'Gatepost of the hall',[k*3.257,0,7.115],0,m=>pillar(m,4.91),1.063)
    for(let j=0;j<3;j++) {
      const x=k*(4.591+j*2.127)
      piece(s,'Reeds on the portal',[x,0,7.55],0,m=>{
        m.flutes(chalk,origin,18,[[0,.37,0],[.379,.514,.067],[5.021,.399,.043],[6.626,.243,.021]])
        m.at([0,5.285,.319],front,()=>mallow(m,origin,.408))
      },.981)
    }
    piece(s,'Dusty brown hangings',[k*3.284,0,-8.688],0,m=>{
      const curtain=paint('damask',0x764839)
      for (const side of signs)m.patch(curtain,68,14,(u,v)=>[
        (u-.5)*(4.621-.851*sin(v*pi)),.066+.171*cos(8*u)+v*7.803,.203*cos(9*tau*u)+side*.014,
        .764+.224*cos(9*tau*u),u*2,v*3
      ],false,side<0)
      m.rod(bronze,[-2.49,7.896,0],[2.49,7.896,0],.067)
    },4.62,.529)
    tree(s.live,k*12.947,11.381,9.676)
    s.block(k*12.947,11.381,.964,.964)
    flowerBed(s.live,k*6.81,12.316,7.831,1.938,half,'blue')
    s.block(k*6.81,12.316,1.938,7.831)
  }
  cast(s.fixed,'Fluted hall piers',posts,m=>pillar(m,8.27))
  piece(s,'The weathered arch',[0,0,7.145],0,m=>arch(m,3.059,4.901,.791))
  for(let j=0;j<7;j++) {
    const z=7.071-j*4.56
    box(s.fixed,surface('stone'),21.647,1.988,.821,0,7.841,z)
    for(const k of signs) box(s.fixed,surface('stone'),.709,1.942,4.559,10.422*k,7.871,z-2.273)
  }
  const tables=[],cushions=[]
  for(let row=0;row<4;row++)for(const k of signs) {
    const x=k*5.311,z=-6.66+row*3.743
    tables.push(frame(x,0,z))
    s.block(x,z,3.886,1.04)
    for(const j of signs)for(const a of [-1.261,-.432,.432,1.261]){
      cushions.push(frame(x+a,0,z+j*.848))
      s.block(x+a,z+j*.848,.659,.649)
    }
  }
  cast(s.fixed,'Low tables of malachite',tables,feast)
  cast(s.fixed,'Saffron silk cushions',cushions,m=>silk(m,0xb97b48))
  const sleeping=Array.from({length:4},(_,i)=>[-6.044,-3.479,3.224,5.524].map(x=>frame(x,0,-18.677+i*2.112))).flat()
  cast(s.fixed,'Silk over the metal floor',sleeping,m=>{
    m.block(paint('damask',0x824f51),[0,.093,0],[1.471,.186,1.646],.074,.207)
    m.outline(brass,[0,.139,0],oval(1.473,1.653,.209),.006)
    m.bead(ivory,[0,.21,-.58],[.528,.085,.204],22,9)
  })
  sleeping.forEach(p=>s.block(p.elements[12],p.elements[14],1.465,1.645))
  if(v.venue==='hall'&&v.beat!=='avoidance'&&v.beat!=='sandals'){
    piece(s,'The chipped table',[0,0,0],0,feast,3.895,1.066)
    piece(s,'Cushion of the visitor',[-.437,0,-.923],0,m=>silk(m,0xba8358,.414),.791)
    piece(s,'Cushion of the teacher',[.687,0,-.838],0,m=>silk(m,0xa34e53),.791)
  }
  for(const z of [-13.889,-5.664,3.514]) {
    pendant(s,[5.791,5.973,z],8.286,'globe')
    s.lightAt(5.791,5.973,z,0xffe6b6,s.late?6.287:19.54,12.22)
  }
  s.hideaway(14.314,-16.306,.223)
}

export function halls(s:Stage,v:Visit) {
  residence(s,v)
  chambers(score(s))
}
