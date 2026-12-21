import {
  O, bezel, blueSteel, boxwood, brass, cherry, coral, cos, damson, disc, ebony, front, gilt, ink,
  jade, jewel, leaf, lemon, milk, nickel, oval, paper, pi, pink, plate, plum, post, radial, ring,
  rose, screw, sea, sequence, signs, sin, sky, stroke, tau, teak, umber, walnut, wave, wire,
  type Drawer, type P, type Paint, type Workshop,
} from './bench'
import { bow, coil, petal, scroll, shoe, spoked, wavelet } from './notions'
import { boss, fan } from './journey-parts'

function cane(m:Workshop,h:number) {
  for(let i=0;i<7;i++) {
    const l=h/7
    m.turn(i%2?jade:leaf,[0,i*l,0],[[0,11],[4,14],[8,11],[l,12]],14)
    m.hoop(brass,[0,l*i+4,0],13,2,16)
    if(i>3)m.at([0,l*i,0],[0,0,i%2?-.89:.93],()=>petal(m,leaf,74,10,19))
  }
  m.at([0,h-2,0],O,()=>petal(m,lemon,49,11,9))
}

// The cheeks and both ears fit within the diameter of the rolling hoops.
function bearskin(m:Workshop) {
  for(const k of signs) {
    bezel(m,walnut,[0,0,52*k],113,7,54)
    bezel(m,gilt,[0,0,57*k],114,2.5,54)
    for(const j of signs)m.rod(brass,[0,0,52*k],[114*j,0,52*k],5)
  }
  m.bead(walnut,O,[108,108,88],36,19)
  radial(42,(a,i)=>m.at(O,[0,0,a],()=>{
    m.tube(i%3?teak:ebony,[[0,91,41],[-4,101,23],[-7,109,-9],[-18,112,-24]],[4,9,7,1],8,12)
  }))
  for(const k of signs) {
    m.bead(teak,[k*62,67,47],[27,27,19],18,9)
    m.bead(boxwood,[k*62,67,58],[18,19,11],16,8)
    m.bead(boxwood,[k*19,-17,83],[25,23,19],20,11)
    m.at([k*43,28,75],[0,.25*k,0],()=>{
      jewel(m,O,14,ink)
      m.bead(milk,[-4,5,10],3)
    })
    for(let i=0;i<4;i++)m.bead(ebony,[k*(13+6*i),-18-5*(i%2),100],1.8)
  }
  m.bead(ink,[0,-3,103],[17,11,8],23,12)
  m.at([0,-67,69],[.58,0,0],()=>bow(m,49,cherry))
}

// A curl chasing a candle all the way to the wick.
function taper(m:Workshop,h:number) {
  m.turn(brass,O,[[0,24],[8,26],[13,13],[35,21],[38,31],[43,30]],25)
  m.turn(ink,O,[[39,21],[h-13,19],[h,17],[h-3,9],[h-9,3]],26)
  m.tube(ebony,sequence<P>(91,i=>{
    const a=tau*i/18
    return [22*sin(a),49+(h-63)*i/90,22*cos(a)]
  }),[7,9,4],9)
  for(let i=0;i<5;i++)m.at(O,[0,i*tau/5,0],()=>{
    m.tube(blueSteel,[[0,h-4,12],[0,h,19],[1,h-13,22],[2,h-22-i*4,20]],[3,6,3,4],8,11)
  })
  m.rod(ebony,[0,h-8,0],[0,h+12,0],3)
}

const bend=(a:number):P=>[189*sin(a),175*cos(a),0]

function crocodile(m:Workshop) {
  const a0=-.5,length=tau+a0-.88
  bezel(m,brass,[0,0,-44],177,6,72)
  radial(6,a=>m.at([0,0,-44],[0,0,a],()=>{
    m.rod(rose,O,[0,177,0],5)
    scroll(m,[0,50,0],[53,143,0],gilt,3)
    disc(m,umber,[0,177,15],8,37)
  }))
  disc(m,walnut,[0,0,-21],19,43)
  boss(m,O,21,lemon)
  const path=sequence(89,i=>bend(a0-length*i/88))
  m.tube(jade,path,[27,38,41,37,17],18)
  m.tube(lemon,path.map(([x,y,z])=>[x*.88,y*.88,z]),[9,17,19,16,7],12)
  for(let i=0;i<29;i++) {
    const a=a0-length*i/29
    m.at(bend(a),[0,0,-a],()=>{
      const r=26+13*sin(pi*i/29)-Math.max(i-23,0)*2
      for(const k of signs)m.bead(i%2?jade:leaf,[0,r*.49,r*.81*k],[13,18,8],12,6)
      m.rod(leaf,[0,r-4,0],[-4,r+13,0],13,1)
      m.bead(gilt,[0,-4,r],[5,7,3],10,5)
      if(i===5||i===13)for(const k of signs) {
        m.tube(jade,[[0,0,18],[-19,27*k,26],[-4,44*k,17],[19,61*k,19]],[15,14,9,11],9,14)
        for(let j=-1;j<=1;j++)m.rod(paper,[19,(61+j*6)*k,18],[36,(61+j*9)*k,17],4,1)
      }
    })
  }
}

function jaws(m:Workshop,k:number) {
  m.bead(k>0?jade:leaf,[67,k*22,0],[84,18,32],32,12)
  m.tube(lemon,[[0,12*k,16],[65,13*k,27],[114,k*13,21],[138,17*k,6]],3.4,7,18)
  for(const j of signs)for(let i=0;i<7;i++) {
    const x=19+i*16+k*4
    m.rod(paper,[x,k*12,19*j],[x,k*(i%2?1:-3),19*j],4.8,1,9)
  }
  if(k>0) {
    m.bead(jade,[18,31,0],[34,31,34],24,11)
    for(const j of signs)m.at([22,41,27*j],[0,j<0?pi:0,0],()=>jewel(m,O,14,lemon))
    m.bead(ink,[133,34,6],[7,4,7],12,6)
    boss(m,[0,0,29],12,sky)
  }
}

// Leave a slot in the back of each tree for the lift comb. The front,
// inside and end grain are separate pieces of the same hollow turning.
function boltHole(m:Workshop,h:number,i:number) {
  const n=32, arc=tau-.48
  const surface=(u:number,y:number,r:number):P=>{
    const a=(u-.5)*arc
    return [r*sin(a),y,r*cos(a)]
  }
  for(const k of signs)m.patch(k>0?(i%2?walnut:teak):ebony,n,6,(u,v)=>
    [...surface(u,60+(h-60)*v,k>0?41+sin(u*9*tau):33),1,u*242,v*h],false,k<0)
  for(const j of [0,1])m.patch(boxwood,1,1,(u,v)=>
    [...surface(j,60+(h-60)*v,41-u*8),.8,8*u,v*h],false,j===0)
  m.patch(boxwood,n,1,(u,v)=>[...surface(u,h,41-v*8),.85],false)
  m.tube(brass,sequence(n+1,j=>surface(j/n,h,38)),2,6)
  for(let j=-3;j<=3;j++) {
    const a=.59*j
    m.at(O,[0,a,0],()=>{
      m.tube(j%2?umber:boxwood,[[0,60,41],[2,.37*h,42],[-2,.74*h,41],[1,h,41]],1.5,5,9)
      if(j%2)m.tube(walnut,[[0,91,37],[0,67,44],[0,64,52]],[10,7,3],8,8)
    })
  }
  m.at([0,h-51,43],O,()=>{
    for(const k of signs)m.at(O,[0,0,.81*k],()=>petal(m,k>0?leaf:jade,38,9,6))
    jewel(m,O,8,i===1?sky:cherry)
  })
}

function rabbit(m:Workshop,p:Paint) {
  m.bead(p,O,[27,27,24],22,12)
  for(const k of signs) {
    m.bead(ink,[k*12,4,21],[4,6,3],10,6)
    m.bead(milk,[k*6,-8,21],[7,7,5],11,6)
    m.bead(p,[k*9,39,0],[7,28,8],16,9)
    m.bead(pink,[k*9,44,5],[4,20,4],13,7)
  }
  m.bead(coral,[0,-5,26],[4,3,2],12,7)
}

function spectacles(m:Workshop) {
  for(const k of signs)m.at([129*k,0,0],O,()=>{
    for(const [r,w] of [[108,6],[117,2]])bezel(m,brass,O,r,w,54)
    disc(m,sky,O,102,6,51)
    for(let i=0;i<3;i++)m.rod(milk,[(-70+18*i)*k,-49,3],[(7+12*i)*k,80,3],2.6,1.6)
    m.tube(walnut,[[111*k,12,0],[167*k,10,-29],[168*k,1,-123],[175*k,-63,-186],[158*k,-96,-157]],7,12,28)
    m.at([119*k,10,0],O,()=>boss(m,O,15,jade))
    m.bead(boxwood,[-99*k,-29,-12],[8,23,11],18,9)
    radial(20,a=>m.rod(rose,[108*sin(a),108*cos(a),0],[117*sin(a),117*cos(a),0],1.8))
  })
  m.tube(brass,[[-27,27,0],[0,43,0],[27,27,0]],7,10,17)
}

function catchword(m:Workshop) {
  m.bead(sea,O,[166,61,36],36,16)
  for(const k of signs) {
    m.at([0,k*47,0],[0,0,k<0?pi:0],()=>{
      for(let j=0;j<6;j++)m.at([j*10,0,0],[0,0,-.66],()=>m.bead(j%2?jade:sky,[0,16,0],[8,23-j,7]))
    })
    for(let j=0;j<5;j++)m.at([65+14*j,0,k*(32-3*j)],O,()=>{
      m.tube(brass,[[0,-31,0],[9,0,1],[0,31,0]],2,7,13)
    })
    m.at([-121,14,k*23],[0,k<0?pi:0,0],()=>jewel(m,O,12,lemon))
  }
  m.tube(rose,[[-158,-5,10],[-144,-13,18],[-130,-9,22]],3,8,12)
  const ticket=oval(165,53,10,6)
  plate(m,paper,35,6,ticket)
  wire(m,gilt,39,ticket,2)
  // Signwriting in raised strokes so the word can cast its own shadow.
  for(const [i,c] of [...'PETER'].entries())m.at([31*i-62,0,41],O,()=>{
    const p=c==='P'?cherry:ink
    const x=c==='T'?0:-9
    m.rod(p,[x,-17,0],[x,17,0],2.7)
    if(c==='P'||c==='R') {
      m.tube(p,[[-9,17,0],[5,17,0],[10,10,0],[5,3,0],[-9,3,0]],2.7,7,13)
      if(c==='R')m.rod(p,[-3,2,0],[10,-17,0],2.7)
    } else for(const y of c==='E'?[17,1,-17]:[17])m.rod(p,[-11,y,0],[10,y,0],2.7)
  })
}

function mushroom(m:Workshop) {
  m.turn(boxwood,O,[[-75,54],[-63,59],[-13,41],[19,58],[45,64]],32)
  m.turn(milk,O,[[7,45],[14,88],[10,126],[22,147],[28,129]],48,1,false)
  radial(42,(a,i)=>m.at(O,[0,a,0],()=>{
    m.tube(i%3?brass:teak,[[0,6,44],[0,6,81],[0,1,121],[0,22,147]],[3,4,1],6,11)
  }))
  m.turn(cherry,O,[[17,143],[22,154],[37,150],[67,128],[93,88],[109,38],[111,0]],54)
  m.hoop(gilt,[0,23,0],151,3,54)
  for(let j=0;j<3;j++)radial(12-3*j,a=>m.at(O,[0,a+j*.26,0],()=>{
    m.at([0,43+28*j,[145,121,67][j]],[.95-.33*j,0,0],()=>{
      m.bead(paper,O,[11,4,14],16,8)
      m.outline(brass,O,ring(11,18,14),1.15)
    })
  }))
}

function note(m:Workshop,p:Paint) {
  m.bead(p,[-4,0,0],[14,10,8],16,8)
  m.rod(p,[7,0,0],[7,54,0],3)
  m.tube(p,[[7,54,0],[17,45,0],[26,35,0],[20,27,0]],[5,6,1],7,14)
}

function wolf(m:Workshop) {
  m.bead(blueSteel,O,[76,41,32],28,14)
  for(const k of signs)for(const j of signs) {
    m.tube(blueSteel,[[46*k,0,j*17],[55*k,-36,j*19],[42*k,-69,j*17],[49*k,-94,j*17]],[17,12,6,8],9,14)
    m.bead(ink,[49*k-5,-95,j*17],[15,9,10],15,7)
    for(let i=0;i<3;i++)m.bead(nickel,[49*k-17,-99,j*17+4*(i-1)],2.6)
  }
  m.tube(blueSteel,[[-51,0,0],[-65,19,0],[-82,49,0]],[40,36,32],19,13)
  for(let j=0;j<7;j++)m.rod(nickel,[-69,29,12+j*3],[-42+j*5,17-j*6,26],5,1)
  m.bead(blueSteel,[-89,47,0],[37,34,34],22,11)
  m.tube(paper,[[-92,41,0],[-123,35,0],[-148,42,0]],[22,16,10],15,13)
  m.bead(ink,[-149,44,0],[11,10,12],19,9)
  for(const k of signs) {
    m.rod(blueSteel,[-80,71,k*16],[-67,108,k*29],18,2,13)
    m.rod(pink,[-85,75,k*27],[-71,99,k*31],9,1)
    m.at([-104,55,29*k],[0,k>0?0:pi,0],()=>jewel(m,O,8,lemon))
  }
  m.tube(cherry,[[-124,29,0],[-126,14,0],[-119,4,0]],[7,10,7],12,13)
}

function fieldGuide(m:Workshop,k:number) {
  m.at([k*119,-44,0],O,()=>{
    m.block(damson,[0,-11,0],[235,22,245],6,16)
    m.outline(gilt,[0,-12,0],oval(236,245,16,6),2.4)
    for(let j=0;j<11;j++)m.block(j%3?paper:boxwood,[0,2+j*4,0],[217,4,229],1,8)
    for(let j=-5;j<=5;j++)m.rod(ink,[-68,44,j*14],[68-j*j,44,j*14],1.7)
    for(const j of signs)m.at([k*92,-23,92*j],[pi,0,0],()=>m.hoop(brass,O,11,3))
  })
}

export const chapter5={
  cane:[5,'when they fall they roll','A Rolling Coat','Before fastening your bearskin, make quite sure which way is downhill.',6.5,b=>{
    b.base(leaf,735,460)
    const m=b.m
    for(const k of signs) {
      m.block(teak,[0,92,k*52],[549,64,43],4,11)
      m.rod(rose,[-266,125,k*52],[266,125,k*52],6)
      m.at([k*266,60,-108],[0,0,-k*.07],()=>cane(m,434))
      m.block(walnut,[k*278,87,110],[54,54,66],6,14)
      disc(m,brass,[k*278,111,131],14,31)
    }
    const bendAway=signs.map(k=>b.part(`Sugar cane ${k}`,[k*278,111,142],m=>{
      cane(m,341)
      boss(m,[0,0,12],11,leaf)
    }))
    const axle=b.rack('On the trail',[0,251,-92],m=>disc(m,nickel,[0,0,66],8,142),'x',148,42,-159)
    const bear=b.part('A furry wheel',[0,0,92],bearskin,axle)
    return u=>{
      const x=axle.position.x=-148*cos(tau*u)
      bear.rotation.z=-x/120
      bendAway.forEach((g,i)=>g.rotation.z=signs[i]*(.099-.204*wave(u+(1-i)*.5)))
    }
  }],

  chariot:[12,'black candles','The Coach Lights','The barber asked how the captain wished his hair done. “Lightly,” said the captain.',7.3,b=>{
    b.base(damson,671,465,'cushion')
    const m=b.m
    for(const k of signs) {
      m.block(walnut,[0,77,99*k],[488,34,47],5,21)
      m.rod(blueSteel,[-234,95,99*k],[234,95,99*k],4)
    }
    // Two equal throws on the axles give the sedan a lively suspension.
    const wheels=signs.map(k=>{
      const draw=(m:Workshop)=>{
        disc(m,blueSteel,[0,0,-99],8,236)
        for(const j of signs)m.at([0,0,99*j-99],[0,j>0?0:pi,0],()=>spoked(m,94,cherry))
        disc(m,gilt,[0,16,-99],6,195)
      }
      const at:P=[k*103,193,99]
      if(k<0)return b.rock('The first rut',at,draw,67,pi,-171)
      post(m,[103,193,-143],16)
      disc(m,nickel,[103,193,-122],8,53)
      return b.part('The second rut',at,draw)
    })
    const wicks=[160,226,160]
    const chair=b.part('His seat of honour',[0,193,0],m=>{
      m.block(teak,[0,34,0],[332,29,148],5,19)
      for(const k of signs) {
        m.block(walnut,[k*103,12,0],[29,45,96],4)
        m.tube(brass,[[0,29,64*k],[124,30,69*k],[160,69,69*k],[143,88,68*k],[126,76,68*k]],7,10,21)
        scroll(m,[-44,42,67*k],[-113,106,67*k],rose,6)
      }
      m.at([-135,41,0],[0,0,.23],()=>{
        m.block(damson,[0,74,0],[24,155,126],11)
        for(const k of signs)m.rod(gilt,[0,0,60*k],[0,158,k*60],5)
      })
      m.block(cherry,[-2,72,0],[241,47,133],16,33)
      m.outline(gilt,[0,70,0],oval(242,134,33),3)
      for(let j=-6;j<=6;j++)m.bead(paper,[j*16,87,61],[8,12,9],12,6)
      wicks.forEach((h,i)=>m.at([83*(i-1),94,0],O,()=>taper(m,h)))
    })
    const lights=wicks.map((h,i)=>b.part(`Coach light ${i+1}`,[83*(i-1),h+101,0],m=>{
      m.turn(lemon,O,[[0,4],[11,14],[26,12],[53,1]],22)
      m.bead(coral,[0,13,8],[7,14,7],16,8)
    },chair))
    return u=>{
      const a=-2*tau*u+.23*sin(4*tau*u)
      wheels.forEach(g=>g.rotation.z=a)
      chair.position.set(-16*sin(a),193+16*cos(a),0)
      lights.forEach((g,i)=>g.rotation.z=.39*sin(5*tau*u+.35*i)-.17)
    }
  }],

  circle:[18,'the procession must continue indefinitely','The End of the Line','The last in the procession has nearly caught the first. Her tail objects.',8.8,b=>{
    b.base(jade,664,460,'oval')
    const hoop=b.rock('An endless pursuit',[0,337,18],m=>{
      crocodile(m)
      m.at(bend(-.5),O,()=>jaws(m,-1))
      disc(m,brass,bend(-.5),9,57)
    },85,pi,-145)
    const snap=b.part('The last in line',bend(-.5),m=>jaws(m,1),hoop)
    const tail=b.part('The first in line',bend(.88),m=>{
      m.tube(leaf,[[0,0,0],[-22,23,0],[-41,36,0],[-63,41,0]],[18,15,9,1],15,19)
      for(let j=0;j<5;j++)m.bead(jade,[-j*11,j*(12-j),14-j*2],[8-j,9-j,6-j])
      boss(m,[0,0,17],9,lemon)
    },hoop)
    return u=>{
      hoop.rotation.z=-tau*u+.25*sin(2*tau*u)
      snap.rotation.z=.37*stroke(wave(u),.044,.25,.59,.71)
      tail.rotation.z=-.69*stroke(wave(u),.491,.615,.74,.927)
    }
  }],

  seven:[28,'Rabbits could not have disappeared','Room for Two More','Five rabbits below. One out scouting. The seventh hole is for someone who flies.',6.2,b=>{
    b.base(teak,750,466)
    const heights=[302,383,345,361,329,399,286]
    const m=b.m
    heights.forEach((h,i)=>m.at([(i-3)*92,0,0],O,()=>boltHole(m,h,i)))
    const comb=b.rack('Gone to ground',[0,238,-110],m=>{
      m.block(rose,O,[565,15,13],2)
      heights.forEach((h,i)=>{
        if(i===1||i===5)return
        const x=(i-3)*92
        m.rod(nickel,[x,0,0],[x,0,110],5)
        m.rod(rose,[x,0,110],[x,h-277,110],5)
        screw(m,[x,0,-7],5)
      })
    },'y',61,34,-168)
    const heads=[0,2,3,4,6].map(i=>b.part(`Rabbit ${i+1}`,[(i-3)*92,heights[i]-277,110],
      m=>rabbit(m,i%2?boxwood:milk),comb))
    const scout=b.part('One away from home',[-184,440,0],m=>{
      m.disc(brass,[0,-48,0],8,109)
      m.at([0,0,0],front,()=>{
        m.turn(walnut,O,[[-54,14],[-46,17],[-39,11],[24,18],[32,22],[58,22]])
        for(const y of [-49,-22,32,56])m.hoop(gilt,[0,y,0],y<0?15:22,2)
      })
      jewel(m,[0,0,58],19,sky)
    })
    return u=>{
      const hide=stroke(u,.294,.383,.653,.963)
      comb.position.y=299-122*hide
      heads.forEach((g,i)=>g.rotation.y=.39*sin(3*tau*u+.71*i))
      scout.rotation.y=1.3*sin(tau*u)
      scout.position.y=458-43*stroke(u,.34,.48,.73,.873)
    }
  }],

  pistol:[35,'his spectacles he wiped','A Spot of Polish','Johnny Corkscrew is quite silent. It’s the left lens that squeaks.',5.9,b=>{
    b.base(sky,708,483,'cushion')
    const m=b.m
    m.at([0,350,22],O,()=>spectacles(m))
    for(const k of signs) {
      post(m,[129*k,350,-52],19)
      disc(m,brass,[k*129,350,-14],12,94)
    }
    const pads=signs.map(k=>{
      const arm=(m:Workshop)=>{
        m.rod(brass,O,[54,0,0],7)
        disc(m,nickel,[54,0,20],6,76)
        boss(m,[0,0,6],11,plum)
      }
      const at:P=[k*129,350,63]
      if(k>0)disc(m,blueSteel,[129,350,45],8,42)
      const crank=k<0?b.rock('Left crank',at,arm,93,.47,-165):b.part('Right crank',at,arm)
      const rag=b.part(`Clean linen ${k}`,[54,0,-38],m=>{
        m.at(O,front,()=>{
          m.flutes(paper,O,18,[[0,42,4],[8,44,7],[16,34,11],[23,18,3]],.4)
          m.disc(milk,[0,5,0],39,10)
          m.hoop(coral,[0,21,0],20,2.5)
          radial(9,a=>m.rod(rose,[0,21,0],[36*sin(a),10,36*cos(a)],1.5))
        })
      },crank)
      return {crank,rag}
    })
    const bar=b.part('Johnny Corkscrew',[0,350,111],m=>{
      m.rod(brass,[-129,0,0],[129,0,0],4)
      m.at([-105,0,0],[0,0,-pi/2],()=>coil(m,O,15,208,8,4))
      for(const k of signs)boss(m,[129*k,0,6],15,cherry)
    })
    return u=>{
      const a=2*tau*u+.26*sin(6*tau*u)
      for(const {crank,rag} of pads) {
        crank.rotation.z=a
        rag.rotation.z=-3*a
      }
      bar.position.set(54*cos(a),350+54*sin(a),111)
    }
  }],

  confession:[39,'caught the word Peter','A Catch of One','The captain told the story of his life. One word came up on Smee’s line.',7.7,b=>{
    b.base(sea,657,485,'boat')
    const m=b.m
    for(const k of signs)wavelet(m,[0,60,k>0?143:-52],502,k>0?157:242,k>0?sea:jade)
    const reel=b.rock('The long story',[-75,511,42],m=>{
      m.at([0,0,-20],front,()=>coil(m,O,72,40,10,3))
      for(const k of signs)m.at([0,0,k*26],[0,k<0?pi:0,0],()=>spoked(m,84,plum))
      disc(m,walnut,[0,51,43],9,36)
      jewel(m,[0,51,63],9)
    },73,pi)
    const line=b.part('Line paid out',[0,511,42],m=>m.rod(gilt,O,[0,-230,0],2.3))
    const hook=b.part('Just one word',[0,281,42],m=>{
      bezel(m,brass,[0,-6,0],7,2)
      m.tube(nickel,[[0,-9,0],[0,-32,0],[15,-45,0],[29,-36,0],[28,-25,0]],[5,5,4,3,1],10,28)
    })
    const fish=b.part('The name on the line',[15,-53,0],m=>{
      m.at([0,0,0],[0,pi/2,0],()=>bezel(m,brass,O,12,3))
      m.at([0,-69,0],O,()=>catchword(m))
    },hook)
    const tail=b.part('A little protest',[149,-69,0],m=>{
      for(const k of signs)m.at(O,[0,0,-pi/2+.47*k],()=>petal(m,jade,72,18,7*k))
      boss(m,[0,0,9],10,sky)
    },fish)
    return u=>{
      const rise=171*stroke(u,.091,.438,.685,.923)
      reel.rotation.z=rise/75
      line.scale.y=(230-rise)/230
      hook.position.y=281+rise
      fish.rotation.z=.078*sin(3*tau*u)
      tail.rotation.y=.85*sin(8*tau*u)
    }
  }],

  chimney:[54,'children’s voices','The Talking Chimney','The mushroom keeps in all the smoke. The conversation is harder to cork.',6.7,b=>{
    b.base(cherry,618,459,'oval')
    const m=b.m
    for(let j=0;j<6;j++)radial(14,(a,i)=>m.at([0,60+26*j,12],[0,a+j*pi/14,0],()=>{
      m.block((i+j)%3?teak:walnut,[0,13,82],[34,25,24],3,5)
    }))
    m.turn(ebony,[0,216,12],[[0,88],[6,97],[24,97],[29,66],[0,66]],36,1,false)
    m.hoop(gilt,[0,232,12],97,3.3,36)
    const cap=b.rack('The travelling stopper',[0,384,12],mushroom,'y',91,38,-176)
    const smoke=b.part('A cough of smoke',[0,199,12],m=>{
      m.tube(nickel,sequence<P>(77,i=>[36*sin(i*.245),i*2.46,36*cos(i*.245)]),[7,11,3],9)
    })
    const tube=b.part('The speaking tube',[0,60,12],m=>m.disc(brass,[0,150,0],5,300))
    const voices=sequence(3,i=>b.part(`Voice ${i+1}`,[0,165,12],m=>{
      m.rod(gilt,O,[32,0,0],2)
      m.at([32,0,0],O,()=>note(m,[coral,sky,lemon][i]))
    }))
    return u=>{
      const out=stroke(u,.089,.31,.752,.932)
      cap.position.y=293+182*out
      smoke.scale.y=.05+.95*out
      let highest=0
      voices.forEach((g,i)=>{
        g.position.y=160+(96+i*43)*stroke(u,.184+.063*i,.353+.055*i,.693,.872)
        g.rotation.y=2*tau*u+i*tau/3
        highest=Math.max(highest,g.position.y)
      })
      tube.scale.y=(highest-60)/300
    }
  }],

  plot:[63,'one foot in the air','One Foot in Time','The dance stopped on one foot. The tick went on without it.',8,b=>{
    b.base(damson,717,460)
    const m=b.m
    m.block(teak,[0,83,13],[630,46,168],8,24)
    m.block(walnut,[0,388,-65],[581,181,21],8)
    m.block(paper,[0,388,-51],[554,153,9],2)
    for(let i=-2;i<=2;i++)m.rod(blueSteel,[-266,388+21*i,-46],[266,388+21*i,-46],1)
    for(let j=-4;j<=4;j++)m.at([j*59,375+21*sin(j*3),-40],O,()=>note(m,j===0?cherry:ink))
    const beat=b.rock('The interrupted measure',[0,202,96],m=>{
      m.turn(brass,O,[[-63,15],[-48,21],[-29,9],[247,4],[274,11],[306,1]],18)
      m.bead(jade,[0,-61,0],[29,31,19],21,11)
      boss(m,[0,0,13],18,cherry)
    },59,pi,-175)
    const weight=b.part('A change of tempo',[0,204,0],m=>{
      m.turn(cherry,O,[[-26,19],[-19,26],[12,22],[31,13]])
      m.hoop(gilt,[0,-18,0],25,3)
      jewel(m,[0,-2,23],10)
    },beat)
    const shoes=signs.map(k=>{
      post(m,[k*185,285,-17],13)
      m.rod(rose,[k*185,275,-17],[k*185,344,-65],9)
      return b.part(`Dancing boot ${k}`,[k*185,106,44],m=>{
        m.at(O,[0,k<0?pi:0,0],()=>shoe(m,O,196,ink))
        disc(m,brass,[0,24,-32],7,73)
        boss(m,[0,25,34],14,lemon)
      })
    })
    return u=>{
      const listen=stroke(u,.406,.521,.82,.991)
      beat.rotation.z=(.29+.13*listen)*sin(6*tau*u)
      weight.position.y=129+113*listen
      shoes.forEach((g,i)=>{
        const step=wave(5*u+i*.5)*(1-listen)+i*listen
        g.position.y=106+step*133
        g.rotation.z=signs[i]*step*(.32+.059*sin(19*tau*u))
      })
    }
  }],

  wolves:[73,'looked through their legs','The Other Way Up','The wolf took one look and put its tail between its own legs.',6.8,b=>{
    b.base(plum,744,470,'cushion')
    const m=b.m
    m.block(teak,[5,87,0],[639,54,122],6)
    m.rod(brass,[13,117,0],[306,117,0],7)
    for(const k of signs) {
      const x=-151+86*k
      m.tube(sea,[[-151,363,13],[x-14*k,290,14],[x,219,13],[x,111,13]],[22,25,14,16],14,19)
      m.at([x,114,13],[0,k<0?pi:0,0],()=>shoe(m,[22,0,0],94,ebony))
    }
    const lens=b.rock('An upside-down look',[-151,360,93],m=>{
      m.turn(brass,O,[[-18,14],[0,21],[31,10],[106,7],[129,14]])
      boss(m,[0,0,16],13,leaf)
      disc(m,walnut,[0,163,0],55,31)
      bezel(m,gilt,[0,163,16],54,4)
      m.bead(milk,[0,163,14],[48,34,15],21,11)
      jewel(m,[12,161,26],19,sea)
      for(let j=-2;j<=2;j++)m.rod(ink,[15*j,191-2*j*j,23],[19*j,210-4*j*j,24],4,2)
    },72,pi,-155)
    const runner=b.part('The retreat',[132,237,0],m=>{
      wolf(m)
      m.block(jade,[0,-108,0],[158,10,72],3)
      for(const k of signs)boss(m,[k*54,-108,37],6,lemon)
    })
    const brush=b.part('A lowered tail',[69,9,0],m=>{
      m.tube(blueSteel,[[0,0,0],[31,11,0],[64,44,0],[86,43,0]],[11,20,15,2],13,19)
      m.tube(paper,[[67,45,0],[78,44,0],[88,42,0]],[13,9,1],10,13)
      boss(m,[0,0,19],10)
    },runner)
    return u=>{
      lens.rotation.z=-pi*stroke(u,.047,.41,.695,.905)
      runner.position.x=132+64*stroke(u,.465,.624,.882,.997)
      brush.rotation.z=.47-2.55*stroke(u,.415,.492,.759,.946)
    }
  }],

  bird:[79,'birds called Wendies','A First Edition','Slightly’s new bird has two hundred pages of white feathers. It knows one call.',8.5,b=>{
    b.base(sky,657,475,'cushion')
    const m=b.m
    for(const k of signs)post(m,[0,193,137*k],16)
    const left=b.rock('Back board',[0,193,0],m=>fieldGuide(m,-1),76,pi,-175)
    const right=b.part('Front board',[0,193,0],m=>{
      fieldGuide(m,1)
      disc(m,walnut,O,17,285)
      boss(m,[0,0,148],20,coral)
    })
    const bird=b.part('The Wendy in the book',[0,348,0],m=>{
      m.disc(brass,[0,-98,0],7,195)
      m.bead(milk,O,[43,79,52],24,14)
      m.tube(milk,[[0,5,8],[0,56,0],[0,97,12],[26,115,9]],[39,24,18,23],18,21)
      m.bead(paper,[35,117,8],[29,24,24],24,12)
      m.rod(coral,[49,112,8],[85,103,8],11,2,13)
      for(const k of signs)jewel(m,[39,120,8+k*21],6,ink)
      m.at([0,57,30],O,()=>bow(m,36,cherry))
    })
    const wings=signs.map(k=>b.part(`White pages ${k}`,[33*k,0,7],m=>{
      m.at(O,[0,k<0?pi:0,0],()=>fan(m,172,paper,milk,10))
      boss(m,[0,0,19],12,sky)
    },bird))
    return u=>{
      const open=stroke(u,.039,.348,.719,.978)
      left.rotation.z=-1.057*(1-open)
      right.rotation.z=-left.rotation.z
      bird.position.y=346+40*open+8*sin(4*tau*u)
      wings.forEach((g,i)=>g.rotation.z=-signs[i]*(.63+open*(.93+.43*sin(5*tau*u))))
    }
  }],
} satisfies Drawer
