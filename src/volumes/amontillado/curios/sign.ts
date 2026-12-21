import {
  O, bezel, bright, bronze, casework, column, cos, disc, gold, ink, ivory, jewel, mix, part,
  pi, plate, rise, ruby, screw, sequence, signs, silver, sin, steel, tau, tone, wine, wire,
  type Group, type P, type Workshop, type XY,
} from './bench'
import { wheel } from './gears'

const radius=63, teeth=30, pitch=tau*radius/teeth

function cloak(m:Workshop,k:number) {
  const hem=(u:number,v:number,back=false):P=>{
    const fold=tau*6*u+.81*sin(pi*v)
    const width=171-76*v+14*sin(pi*v)
    return [k*(-60.6+width*u),mix(-347+6*cos(fold)+13*u,-41+40*sin(pi*u),v),
      (back?-6:6)+(9+4*v)*cos(fold)+12*v]
  }
  for(const back of [false,true])m.patch(back?wine:ink,84,17,(u,v)=>[
    ...hem(u,v,back),.91+.23*cos(tau*6*u),170*u,350*v,
  ],false,back!==(k<0))
  for(const edge of [0,1]) {
    m.patch(wine,84,1,(u,v)=>hem(u,edge,!!v),false,!!edge===(k<0))
    m.patch(wine,1,17,(u,v)=>hem(edge,v,!!u),false,!!edge===(k>0))
    for(const back of [false,true]) {
      m.tube(gold,sequence(85,i=>hem(i/84,edge,back)),2.68,7)
      m.tube(bright,sequence(18,i=>hem(edge,i/17,back)),2.4,6)
    }
  }
  for(let i=0;i<9;i++) {
    const [x,y,z]=hem(.046,i/12+.15)
    m.bead(gold,[x,y,z+2],4.18,12,6)
  }
  // Two brass dividers double as the cloak stiffeners.
  disc(m,bronze,[0,0,-84],13,232)
  const limb:XY[]=[[-13,0],[13,0],[15,-98],[10,-246],[0,-335],[-10,-246],[-15,-98]]
  plate(m,gold,33,11,limb)
  wire(m,bright,38,limb,1.4)
  for(let i=0;i<36;i++)m.rod(steel,[-11,-38-i*6,39],[i%5?-5:3,-38-i*6,39],.74)
  disc(m,bronze,[0,0,36],28,17)
  bezel(m,bright,[0,0,45],24,3)
  jewel(m,[0,0,48],17)
}

function trowel(m:Workshop) {
  // Folded swan-neck tang: blade behind the knuckles, handle in the fist.
  const blade:XY[]=[[-57,68],[-68,78],[-67,96],[-46,152],[-6,220],[0,225],
    [6,220],[46,152],[67,96],[68,78],[57,68]]
  plate(m,silver,-12,5,blade)
  wire(m,bright,-11,blade,1.68)
  for(const k of signs) {
    m.patch(steel,1,3,(u,v,_,i)=>{
      const [x,y]=blade[1+i]
      return [k*-x*u,y,-5-4*u,1.21-.34*v]
    },false,k<0)
    m.tube(bronze,[[k*39,99,-9],[k*19,108,-8],[0,155,-6]],[2.5,4,1.8],8,13)
    screw(m,[k*39,99,-7],5.3)
  }
  m.tube(steel,[[0,45,29],[0,71,29],[0,81,22],[0,83,3],[0,93,-2],[0,156,-5]],
    [9,8,7,7,5,1],13,29)
  m.turn(wine,[0,0,29],[[-61,10],[-56,16],[-45,14],[38,14],[50,16],[57,10]],28)
  for(const y of [-52,45,53])m.hoop(bright,[0,y,29],15,2.71)
  m.bead(ivory,[-18,0,11],[28,35,14],24,12)
  for(let i=0;i<4;i++) {
    const y=23-i*15
    m.tube(ivory,[[-25,y,11],[5,y,9],[20,y,16],[21,y,34],[14,y,45],
      [-3,y,49],[-11,y-1,46]],[8.6,8.2,8.6,7.9,7.3,6.9,2],13,26)
    m.bead(tone(ivory,1.16),[-3,y,55],[6,4,1.36],12,6)
  }
  m.tube(ivory,[[-33,-4,15],[-29,16,37],[-15,31,49],[2,31,53],[9,26,51]],
    [18,13,10,9,1],14,24)
  m.bead(tone(ivory,1.23),[2,30,60],[6,6,1.45],14,6)
  disc(m,bronze,[-18,0,-48],17,102)
}

export function sign(root:Group) {
  part(root,'Square and guide standards',O,m=>{
    casework(m,565,426,wine)
    for(const k of signs) {
      column(m,[k*radius,452,-145],19)
      disc(m,steel,[k*radius,452,-98],18,124)
      m.at([k*radius,452,-159],[0,pi,0],()=>jewel(m,O,16))
      m.at([0,86,13],[0,0,k*pi/4],()=>{
        m.block(gold,[0,88,0],[24,192,9],2)
        for(let i=0;i<22;i++)m.rod(steel,[-11,25+7*i,4.6],[i%4?-4:4,25+7*i,4.6],1)
      })
    }
    disc(m,bronze,[0,86,13],19,20)
    jewel(m,[0,86,23],15,ruby)
    m.turn(steel,[156,62,-42],[[0,19],[19,19],[26,8],[506,8],[512,12],[521,3]])
  })
  const leaves=signs.map(k=>part(root,k<0?'Left fold':'Right fold',[k*radius,452,146],m=>{
    cloak(m,k)
    m.at([0,0,-188],[0,0,k<0?pi/teeth:0],()=>wheel(m,radius,teeth))
  }))
  const tool=part(root,'Operative masonry',[0,0,36],m=>{
    trowel(m)
    // Actual rack: tooth space on the pitch line at the closed position.
    const path:XY[]=[]
    for(let i=-6;i<5;i++) {
      const y=281+pitch*(i+.5)
      path.push([131,y-4.9],[122,y-1.6],[122,y+1.6],[131,y+4.9])
    }
    path.push([144,346],[144,-41],[131,-41])
    plate(m,bronze,-78,11,path)
    for(const y of [-27,288]) {
      m.turn(gold,[156,y,-78],[[-16,14],[-12,16],[12,16],[16,14]])
      m.rod(gold,[136,y,-78],[156,y,-78],9)
    }
    m.tube(gold,[[-18,0,-92],[17,-27,-92],[117,-27,-92],[136,-27,-78]],10,10,20)
  })
  return (t:number)=>{
    const open=.54*(rise(t,1.37,2.49)-rise(t,4.49,5.84))
    for(let i=0;i<2;i++)leaves[i].rotation.z=signs[i]*open
    tool.position.y=171+radius*open
  }
}
