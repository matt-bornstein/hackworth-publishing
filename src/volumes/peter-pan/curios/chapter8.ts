import {
  O, atan2, bezel, blueSteel, boxwood, brass, cherry, coral, cos, damson, disc, ease,
  ebony, front, gilt, ink, jade, jewel, leaf, lemon, lilac, milk, nickel, oval, paper, pi, pink,
  plate, plum, post, radial, ring, rose, sea, sequence, signs, sin, sky, stroke, tau,
  teak, umber, walnut, wave, wire, type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { bow, heart, petal, scroll, shoe, spoked, star, wavelet } from './notions'
import { birdBody, birdHead, crag, crook, drop, egg, glove, horn, nest, pivot } from './tide-parts'

function fluke(m:Workshop,k:number,length:number) {
  m.tube(jade,[O,[16*k,37,0],[9*k,65,0],[0,90,0],[0,length,0]],[31,27,14,9,3],15,28)
  for(let i=0;i<6;i++)m.at([k*(6+9*sin(i*.6)),14+i*10,0],[0,0,.18*k*(i-3)],()=>{
    m.outline(i%2?gilt:sky,O,ring(31-2*i,23,29-2*i),2)
  })
  for(const j of signs)m.at([j*6,75,0],[0,0,-j*.95],()=>{
    petal(m,j>0?sky:sea,66,21,3)
    for(const s of signs)m.tube(gilt,[O,[s*9,31,7],[0,61,3]],1,6,11)
  })
  pivot(m,O,12,65)
  m.bead(gilt,[0,length,0],6,16,9)
}

// An honest spoon bowl, concave on the front, with the same shell
// chased into the handle as on the shorter fork.
function cutlery(m:Workshop,fork:boolean) {
  const l=fork?79:114
  plate(m,nickel,0,6,[[-5,l],[-7,25],[-13,3],[-11,-28],[0,-45],[11,-28],[13,3],[7,25],[5,l]])
  for(const k of signs)m.tube(brass,[[0,-39,3],[k*9,-24,3],[k*7,10,3],[k*3,23,3],[k*3,l,3]],1.4,6,13)
  if(fork) {
    for(let i=-3;i<=3;i+=2)
      m.tube(nickel,[[0,l,0],[i*4,l+10,-6],[i*5,l+25,-5],[i*5,l+57,4]],[5,5,3,1],10,12)
  } else {
    const edge=ring(23,39,33)
    m.at([0,l+28,0],O,()=>{
      for(const k of signs)m.patch(nickel,39,9,(u,v)=>
        [23*v*sin(tau*u),33*v*cos(tau*u),13*(v*v-1)+1.6*k],true,k<0)
      wire(m,gilt,0,edge,2.1)
    })
  }
  jewel(m,[0,0,5],9,fork?cherry:sea)
}

function stocking(m:Workshop,p:Paint) {
  m.turn(p,O,[[0,14],[14,21],[34,22],[67,15],[79,15]],23,.91)
  for(let i=0;i<5;i++)m.hoop(i%2?paper:gilt,[0,10+i*9,0],20.7-i*.246,2.4,24)
  m.bead(p,[0,83,0],[17,22,17],20,12)
  m.at([9,85,0],[0,0,-.5],()=>{
    m.bead(milk,O,[33,14,17],24,12)
    m.bead(p,[23,1,0],[14,12,15],18,8)
    m.outline(brass,[0,6,0],ring(33,31,16),2)
  })
}

function clinker(m:Workshop) {
  const plank=(t:number,k:number):P=>[t*(133+32*k),-12+48*k+16*t*t,k*(68-65*t*t)]
  for(let i=0;i<5;i++) {
    const low=i/5,high=low+.22
    for(const k of signs) {
      const seam=(t:number,v:number,offset=4):P=>{
        const [x,y,z]=plank(t,v)
        return [x,y,k*(z+offset)]
      }
      m.patch(i%2?walnut:teak,28,2,(u,v)=>seam(2*u-1,low+.22*v),false,k<0)
      m.patch(umber,28,2,(u,v)=>seam(2*u-1,low+.22*v,0),false,k>0)
      m.tube(i===4?gilt:boxwood,sequence(27,j=>seam(j/13-1,high)),i===4?5:2.4,7)
      for(let j=-5;j<=5;j++)m.bead(brass,seam(j*.177,low+.116),1.92)
    }
  }
  for(const k of signs)m.rod(walnut,plank(k,0),plank(k,1),7,8,12)
  for(const i of [-1,0,1]) {
    const w=103-18*i*i
    m.block(teak,[i*78,30,0],[33,8,w],2)
    for(const k of signs)m.bead(brass,[i*78,34,k*(w*.5-6)],3)
  }
  for(const k of signs) {
    m.rod(brass,[-7,31,69*k],[-7,48,69*k],4)
    bezel(m,brass,[-7,48,69*k],10,3)
  }
  m.bead(ebony,[165,52,0],[9,12,10],16,9)
}

function shears(m:Workshop,p:Paint) {
  const blade:XY[]=[[-40,-12],[125,-10],[167,-8],[195,8],[-8,10]]
  plate(m,nickel,0,5,blade)
  m.rod(gilt,[12,6,3],[183,6,3],2,.6)
  m.tube(brass,[[0,0,0],[-34,-6,0],[-55,-23,0],[-69,-35,0]],11,10,16)
  m.at([-96,-47,0],[0,0,.32],()=>{
    wire(m,p,0,ring(43,38,26),8)
    for(const k of signs)wire(m,gilt,k*6,ring(42,38,25),2)
  })
  pivot(m,O,13,10)
}

function pipe(m:Workshop,h:number,p:Paint) {
  m.turn(p,O,[[0,36],[12,37],[27,29],[h-29,26],[h-9,34],[h,36],[h,28],[h*.7,20,.54]],27,1,false)
  for(const [y,r] of [[8,38],[30,30],[h-31,27],[h-6,36]])m.hoop(gilt,[0,y,0],r,2.6,29)
  radial(12,a=>m.at(O,[0,a,0],()=>{
    m.rod(brass,[0,32,29],[0,h-30,25],2.6,1.2)
    m.bead(rose,[0,h-18,31],4)
  }))
  m.block(ink,[0,45,28],[25,8,6],1)
  m.block(nickel,[0,53,29],[28,8,9],2)
}

function admiral(m:Workshop) {
  m.bead(jade,O,[143,78,66],37,19)
  m.bead(milk,[9,-34,0],[120,47,57],33,12)
  for(const k of signs)m.at([0,0,k*56],[0,k<0?pi:0,0],()=>{
    for(let i=0;i<7;i++)for(let j=-2;j<=2;j++) {
      const x=-98+i*20,y=j*18+6*(i%2)
      const z=65*Math.sqrt(1-(x/143)**2-(y/78)**2)-56
      m.at([k*x,y,z],[0,-k*x/218,0],()=>{
        m.bead((i+j)%2?jade:sky,O,[16,11,5],12,6)
        m.tube(brass,[[-7,9,2],[-14,0,4],[-7,-9,2]],1,5,7)
      })
    }
    jewel(m,[94*k,18,-8],17,ink)
    m.bead(milk,[92*k,22,5],3)
    m.tube(gilt,[[67*k,40,-11],[58*k,0,3],[70*k,-32,0]],2.6,7,14)
  })
  for(let i=-3;i<=3;i++)m.at([i*14-38,58,0],[0,0,.26],()=>{
    m.rod(sea,O,[0,44-4*i*i,0],10,1)
  })
  m.bead(pink,[130,-13,0],[24,11,43],24,11)
  m.tube(rose,[[116,-33,0],[128,-61,0],[135,-82,0]],[5,2,1],8,12)
  m.at([66,64,0],[0,0,-.094],()=>{
    const felt:XY[]=[[-94,2],[-69,32],[-30,59],[-18,64],[18,64],[30,59],[69,32],[94,2]]
    m.bead(ink,[0,18,0],[75,28,43],26,14)
    for(const k of signs)m.at([0,0,k*35],[.38*k,0,0],()=>{
      plate(m,ink,0,9,felt)
      wire(m,gilt,5*k,felt,3)
    })
    star(m,[21,25,53],17,cherry)
  })
}

// The fourth exhibit is the answer the examiner didn't ask for.
function exhibit(m:Workshop,i:number) {
  m.turn(walnut,O,[[0,48],[8,57],[15,51],[20,49]],28)
  m.hoop(gilt,[0,12,0],54,2)
  if(i===0)m.at([-18,19,0],[0,0,-.23],()=>{
    m.turn(coral,O,[[0,4],[23,11],[68,27],[101,29],[112,23],[120,10]],23)
    for(let j=0;j<7;j++)m.rod(rose,[-9,33+11*j,15+2*j],[3+j,34+j*11,16+2*j],1)
    for(let j=-2;j<=2;j++)m.at([0,111,0],[0,j*.74,j*.391],()=>petal(m,leaf,68,11,14))
  })
  if(i===1)for(let j=-1;j<=1;j++)m.at([20*j,18,j*j*11],[0,.3*j,-j*.322],()=>{
    const h=131-44*j*j
    m.turn(j?sky:lilac,O,[[0,19],[h,27],[h+36,0]],6)
    radial(6,a=>m.rod(nickel,[19*sin(a),0,19*cos(a)],[27*sin(a),h,27*cos(a)],1))
  })
  if(i===2) {
    m.bead(paper,[0,65,0],[39,57,35],24,11)
    m.bead(milk,[0,108,6],36,23,12)
    for(const k of signs)m.at([k*15,127,7],[0,0,-k*.19],()=>{
      m.bead(milk,[0,24,0],[11,39,11],19,9)
      m.bead(pink,[0,26,6],[8,32,6],16,7)
      jewel(m,[0,-16,31],5,ink)
    })
    m.bead(pink,[0,98,43],5)
  }
  if(i===3) {
    for(const k of signs)m.rod(brass,[k*11,15,0],[k*11,58,0],4)
    m.bead(sea,[0,81,0],[45,37,36],22,12)
    m.bead(lemon,[24,114,0],29,24,12)
    m.rod(boxwood,[47,116,0],[72,109,0],11,1)
    for(let j=-1;j<=1;j++) {
      m.bead(cherry,[13*j+19,143-j*j*5,0],[10,15,6],16,9)
      m.at([-29,81,0],[0,0,.29*j+.6],()=>petal(m,j?jade:cherry,69,14,0))
    }
    for(const k of signs)jewel(m,[35,121,24*k],5,ink)
  }
}

function bottle(m:Workshop) {
  m.turn(jade,[0,60,0],[[0,57],[5,68],[18,72],[104,71],[121,63],[141,35],[154,32],
    [206,32],[212,39],[226,39],[229,28],[168,28,.58],[140,25,.21]],40,1,false)
  for(const [y,r] of [[72,72],[168,71],[214,32],[282,39]])m.hoop(gilt,[0,y,0],r,3,35)
  m.turn(paper,O,[[85,73],[156,73]],38,1,false)
  for(const y of [92,149])m.hoop(damson,[0,y,0],73,1.2,32)
  for(const k of signs)m.at([0,121,k*73],[0,k<0?pi:0,0],()=>star(m,O,23,sea,7))
}

function sailcloth(m:Workshop) {
  const points:P[]=[[0,115,0],[112,24,0],[0,-131,0],[-112,24,0]]
  points.forEach((p,i)=>{
    const q=points[(i+1)%4]
    for(const k of signs)m.patch(i%2?paper:cherry,10,10,(u,v)=>{
      const x=v*(p[0]*(1-u)+q[0]*u),y=v*(p[1]*(1-u)+q[1]*u)
      return [x,y,2*k+31*sin(pi*u)*sin(pi*v),.87+.13*v,x,y]
    },false,k<0)
    m.rod(brass,O,p,3.7)
    m.rod(gilt,p,q,2.3)
    m.bead(rose,p,6)
  })
  jewel(m,[0,0,4],13,jade)
}

export const chapter8={
  bubbles:[4,'rainbow water','A Draw in Seven Colours','The keepers dispute the last goal. The only witness has burst.',5.7,b=>{
    b.base(sea,720,461,'cushion')
    const m=b.m
    for(const k of signs) {
      for(let j=0;j<8;j++)m.rod(brass,[k*(227+13*j),62,-62],[k*(227+13*j),178,-62],2)
      for(let j=0;j<7;j++)m.rod(rose,[227*k,73+j*16,-62],[318*k,73+j*16,-62],2)
      post(m,[264*k,119,24],12)
      disc(m,nickel,[264*k,119,46],7,50)
    }
    const arch=(r:number,z:number)=>sequence<P>(61,j=>[r*cos(pi*j/60),178+r*sin(pi*j/60),z])
    const rainbow=[plum,lilac,sea,jade,lemon,coral,cherry]
    rainbow.forEach((p,i)=>{
      m.tube(p,arch(233+i*13,-62),7.6,11)
      m.tube(gilt,arch(226+i*13,-58),1.4,6)
    })
    const arm=b.rock('From goal to goal',[0,178,-9],m=>{
      m.rod(brass,O,[0,238,0],7,3)
      disc(m,nickel,[0,238,33],4,66)
      star(m,[0,0,0],29,lemon)
    },73)
    const ball=b.part('A bubble in play',[0,238,66],m=>{
      m.bead(sky,O,35,32,18)
      for(let i=-2;i<=2;i++)m.hoop([lilac,jade,lemon,pink,milk][i+2],[0,i*10,0],Math.sqrt(1225-100*i*i),1.3,32)
      m.bead(milk,[-14,19,25],[7,9,4],17,9)
    },arm)
    // At either extreme the pearl on a fluke meets the ball on the line
    // of centres. The flukes take turns; neither is a goalkeeper's hand.
    const dx=264-238*sin(1.12),dy=59+238*cos(1.12)
    const tails=signs.map(k=>b.part(`Outside fin ${k}`,[264*k,119,57],
      m=>fluke(m,k,Math.hypot(dx,dy)-41)))
    wavelet(m,[0,60,122],540,93,jade)
    return u=>{
      arm.rotation.z=1.12*cos(tau*u)
      ball.rotation.z=-4*arm.rotation.z
      tails.forEach((g,i)=>g.rotation.z=signs[i]*(-.38+(.38+atan2(dx,dy))*wave(u+.5*(1-i))**4))
    }
  }],

  siesta:[6,'a real rest','The Half-Hour Plate','Dinner lasted no time at all. Digesting it takes exactly thirty minutes.',8.7,b=>{
    b.base(coral,599,474,'oval')
    const m=b.m
    for(const k of signs) {
      m.disc(umber,[k*161,66,-73],21,12)
      m.disc(umber,[k*148,66,119],16,12)
      m.rod(walnut,[k*161,68,-73],[k*99,251,-23],15,11)
      m.tube(brass,[[k*148,68,119],[k*142,93,91],[k*107,130,56],[k*96,182,39]],8,9,20)
      m.bead(gilt,[k*96,182,39],12)
    }
    m.at([0,319,0],front,()=>{
      m.turn(milk,O,[[-21,118],[-14,127],[-9,144],[16,205],[21,213],[27,210],
        [29,199],[21,179],[1,139],[-1,123]],58)
      for(const [y,r] of [[26,211],[22,184],[5,149]])m.hoop(gilt,[0,y,0],r,2.4,58)
    })
    radial(60,(a,i)=>m.at([0,319,0],[0,0,-a],()=>{
      m.bead(i<=30?coral:sky,[0,189,26],[5,i%5?6:11,5],12,7)
      m.rod(i%5?blueSteel:ink,[0,149,7],[0,i%5?158:172,i%5?11:19],1.7)
    }))
    const spoon=b.rock('The slow spoon',[0,319,42],m=>cutlery(m,false),94,.58)
    const fork=b.part('No seconds',[0,319,62],m=>{
      cutlery(m,true)
      pivot(m,[0,0,-11],7,19)
    })
    m.at([0,96,151],[0,.12,pi/2],()=>{
      m.disc(paper,O,29,247,32)
      m.tube(pink,sequence(78,i=>[29*cos(i*.3),-122+i*3.16,29*sin(i*.3)]),1.4)
      m.disc(brass,O,34,33,29)
      for(const k of signs)m.hoop(gilt,[0,15*k,0],34,2)
    })
    return u=>{
      const t=stroke(u,.008,.782,.855,.99)
      spoon.rotation.z=-pi*t
      fork.rotation.z=pi*.67-.26*t+.12*stroke(u,.78,.804,.81,.84)
    }
  }],

  dive:[16,'gleam of legs','Roll Call by Heels','Four feet present. Four feet absent. The rock is excused from diving.',6.1,b=>{
    b.base(sky,684,475,'cushion')
    const m=b.m
    const axle=b.rock('On the word dive',[0,292,0],m=>{
      m.rod(brass,[-84,90,0],[84,90,0],7)
      for(const k of signs)m.rod(brass,O,[k*72,90,0],8,5)
      jewel(m,O,16)
    },88,pi)
    const kicks=signs.map(k=>b.part(`Two heels ${k}`,[k*72,90,0],m=>{
      pivot(m,O,13,45)
      for(const j of signs)m.at([23*j,0,0],[0,j<0?pi:0,-.08],()=>stocking(m,k<0?cherry:lemon))
    },axle))
    const foam=sequence(57,i=>[i*10-280,311+11*sin(i*.337)+6*cos(i*.89)] as XY)
    plate(m,sea,76,14,[[-280,60],...foam,[280,60]])
    m.tube(milk,foam.map(([x,y])=>[x,y,83]),5,8)
    for(let i=-3;i<=3;i++)scroll(m,[80*i-31,239,87],[80*i,248,87],sky,4)
    crag(m,[42,60,146],92,144)
    wavelet(m,[0,60,204],429,148,jade)
    const splash=signs.map(k=>b.part(`Spray ${k}`,[k*206,290,91],m=>{
      for(let j=-1;j<=1;j++)m.at(O,[0,0,j*.461],()=>{
        const h=99-j*j*26
        m.rod(nickel,O,[0,h,0],2.6,1.1)
        m.at([0,h,0],[0,0,pi],()=>drop(m,11))
      })
    }))
    return u=>{
      axle.rotation.z=pi*(ease(u,.168,.414)+ease(u,.748,.985))
      kicks.forEach((g,i)=>g.rotation.z=signs[i]*.28*sin(tau*5*u))
      splash.forEach((g,i)=>g.rotation.z=signs[i]*(2.15-1.94*stroke(u,.26,.359,.394,.56)))
    }
  }],

  dinghy:[19,'crashed into it','A Knock at Sea','They remembered to muffle the oars. Nobody thought to muffle the rock.',5.1,b=>{
    b.base(jade,722,498)
    const m=b.m
    crag(m,[248,60,51],97,137)
    post(m,[236,316,-81])
    disc(m,brass,[236,316,-15],7,144)
    const bell=b.part('The offended rock',[236,316,51],m=>{
      pivot(m,O)
      m.turn(brass,O,[[-77,44],[-74,48],[-68,47],[-51,33],[-28,29],[-15,23],[-9,11],[0,7]],34)
      for(const [y,r] of [[-73,47],[-28,29],[-19,25]])m.hoop(gilt,[0,y,0],r,2)
      m.bead(blueSteel,[0,-82,0],13,19,9)
    })
    const boat=b.rack('A blind approach',[-65,191,51],clinker,'x',79,38,-190)
    const oars=signs.map(k=>b.part(`Muffled blade ${k}`,[-7,48,69*k],m=>{
      m.rod(boxwood,[0,38,-53*k],[0,-81,113*k],5,7,12)
      m.tube(paper,sequence(73,i=>[8*sin(i*pi/6),17-i*.42+6*cos(i*pi/6),k*(-24+i*.59+4.4*cos(i*pi/6))]),2,7)
      m.at([0,-82,114*k],[-k*.942,0,0],()=>{
        m.bead(teak,O,[19,56,6],22,11)
        m.rod(brass,[0,-48,2],[0,52,2],3,2)
      })
    },boat))
    wavelet(m,[-60,60,229],427,73,sea)
    return u=>{
      const hit=stroke(u,.021,.434,.443,.61)
      boat.position.x=-144+158*hit
      oars.forEach((g,i)=>g.rotation.y=signs[i]*.68*sin(tau*u*3))
      bell.rotation.z=.68*sin(7*tau*(u-.434))*stroke(u,.433,.461,.477,.78)
    }
  }],

  imitation:[30,'cut her bonds','A Cutting Remark','It was only a borrowed voice. It went through the rope just as well.',6.3,b=>{
    b.base(leaf,629,448,'cushion')
    const m=b.m
    post(m,[0,504,-57],19)
    disc(m,nickel,[0,504,0],7,122)
    m.at([0,60,55],O,()=>horn(m,92,96,jade))
    disc(m,brass,[0,149,55],4,192)
    for(const k of signs)m.at([k*35,115,55],[0,0,-k*.84],()=>petal(m,leaf,111,31,20))
    const lower=b.rock('A borrowed order',[-101,306,48],m=>shears(m,cherry),65,pi)
    const upper=b.part('The answering blade',[-101,306,61],m=>{
      m.at(O,[pi,0,0],()=>shears(m,sea))
      pivot(m,O,15,24)
    })
    const ends=signs.map(k=>b.part(`End of the rope ${k}`,[0,k<0?149:504,55],m=>{
      const l=k<0?157:198
      pivot(m,O)
      m.tube(boxwood,sequence(41,i=>[2*sin(i*.6),-k*(l-10)*i/40,0]),10,15,0,false,27)
      for(let j=-2;j<=2;j++)m.tube(j%2?brass:paper,[[0,(16-l)*k,0],[j*3,(7-l)*k,j],[j*6,-l*k,1]],2,6,8)
      for(let j=0;j<4;j++)m.hoop(rose,[0,-k*(l-34+4*j),0],9,2)
    }))
    return u=>{
      const snip=stroke(u,.264,.397,.756,.949)
      lower.rotation.z=-.405+.41*snip
      upper.rotation.z=-lower.rotation.z
      ends.forEach(g=>g.rotation.z=.86*stroke(u,.37,.51,.683,.806))
    }
  }],

  aboard:[46,'third time he sighs','The Organ of Regret','Two sighs in the treble. The third requires the entire wind chest.',8.1,b=>{
    b.base(damson,625,472)
    const m=b.m
    for(const k of signs) {
      post(m,[233*k,286,30],22,walnut)
      m.bead(brass,[233*k,322,30],25,18,9)
      scroll(m,[233*k,305,36],[205*k,362,36])
    }
    m.block(walnut,[0,284,30],[471,39,171],8,16)
    m.outline(gilt,[0,300,30],oval(468,169,19),3)
    const board=b.slide('The lungs',[0,188,30],m=>{
      m.block(teak,O,[385,19,156],4,17)
      m.outline(brass,O,oval(387,157,18),3)
    },'y',39,pi,-171)
    const folds=b.part('Concertina',[0,265,30],m=>{
      for(let i=0;i<7;i++)m.mould(i%2?damson:cherry,[0,-14*(i+1),0],
        [[0,oval(329,111,8),.56],[7,oval(361,139,13)],[14,oval(329,111,8),.56]])
    })
    const sobs=[sea,jade,plum].map((p,i)=>{
      const y=304+123+i*34,x=125*(i-1)
      m.at([x,304,30],O,()=>pipe(m,y-304,p))
      return b.part(`Sigh ${i+1}`,[x,y,30],m=>{
        m.disc(nickel,[0,-46,0],4,95)
        m.disc(gilt,O,38,6,30)
        m.at([0,27,0],O,()=>drop(m,16+3*i,sky))
      })
    })
    return u=>{
      const phase=3*u
      const y=board(tau*(phase-.25))
      folds.scale.y=(265-y-9)/98
      sobs.forEach((g,i)=>g.position.y=431+i*34+(33+12*i)*stroke(phase,i+.17,i+.5,i+.567,i+.96))
    }
  }],

  mother:[54,'floating on the lagoon','A Steady Berth','The sea may turn over if it likes. The eggs have only just gone to sleep.',8.9,b=>{
    b.base(sky,649,484,'cushion')
    const gimbal=b.rock('Cross sea',[0,307,-66],m=>{
      bezel(m,sea,O,216,12,66)
      for(const r of [203,228])bezel(m,gilt,O,r,3,66)
      radial(16,a=>m.at(O,[0,0,a],()=>jewel(m,[0,216,11],7,jade)))
      m.rod(brass,[0,-215,0],[0,216,0],7)
      disc(m,blueSteel,[0,97,63],6,138)
      pivot(m,O,15)
    },98,pi,-168)
    const cradle=b.part('A level nest',[0,97,126],m=>{
      pivot(m,O,15)
      for(const k of signs)m.tube(brass,[O,[k*119,-29,0],[k*153,-108,0],[k*111,-163,0],[0,-219,0]],5,10,29)
      m.at([0,-222,0],O,()=>nest(m,137))
      m.at([0,-127,-17],O,()=>birdBody(m,83))
      for(const k of signs)m.at([26*k,-146,45],O,()=>egg(m,0,0,23))
    },gimbal)
    const head=b.part('Counting twice',[60,-64,-10],m=>birdHead(m,40),cradle)
    wavelet(b.m,[0,60,178],493,108,sea)
    return u=>{
      gimbal.rotation.z=.77*sin(tau*u)
      cradle.rotation.z=-gimbal.rotation.z
      head.rotation.y=-.4-1.05*wave(2*u)
      head.rotation.x=.63*wave(4*u)
    }
  }],

  oath:[67,'there is my hook','A Binding Agreement','Two hands on the bargain. One hook to pick the whole thing up.',6.6,b=>{
    b.base(plum,656,470)
    const m=b.m
    m.block(paper,[0,76,35],[385,31,228],6)
    for(const k of signs)m.at([186*k,102,35],front,()=>{
      m.disc(paper,O,32,229,30)
      for(const j of signs) {
        m.disc(walnut,[0,j*119,0],35,12,29)
        m.hoop(gilt,[0,j*127,0],31,3)
      }
    })
    m.disc(cherry,[0,94,113],31,7,24)
    m.at([0,99,113],[-pi/2,0,0],()=>star(m,O,19))
    const hook=b.rack('Third witness',[0,392,56],m=>{
      crook(m,51)
      m.turn(damson,O,[[0,27],[6,34],[12,31],[95,44],[103,41]],28)
      for(let i=0;i<4;i++)m.hoop(brass,[0,12+6*i,0],33+i,2)
    },'y',72,39,-162)
    const yoke=b.part('Both signatures',[0,-137,0],m=>{
      disc(m,brass,[0,0,25],7,88)
      m.rod(rose,[-106,0,63],[106,0,63],7)
      pivot(m,[0,0,64])
      for(const k of signs)pivot(m,[106*k,0,66],11,20)
    },hook)
    const hands=signs.map(k=>b.part(`Sworn hand ${k}`,[106*k,0,82],m=>glove(m,k<0?milk:boxwood,k),yoke))
    return u=>{
      const lift=stroke(u,.28,.557,.67,.964)
      hook.position.y=320+144*lift
      hands.forEach((g,i)=>g.rotation.z=-signs[i]*(1.49-1.39*stroke(u,.02+.11*i,.17+.11*i,.781,.991)))
    }
  }],

  codfish:[86,'only a codfish','A Fish of Rank','The captain keeps a steady hand on the helm. It is news to him that it is a fin.',5.4,b=>{
    b.base(sea,711,466,'cushion')
    const m=b.m
    post(m,[-94,307,-76],19)
    m.at([-94,336,0],O,()=>admiral(m))
    disc(m,blueSteel,[-30,312,92],10,100)
    const tail=b.part('A fish in command',[-216,336,0],m=>{
      for(const k of signs)m.at(O,[0,0,pi/2+k*.46],()=>petal(m,k>0?sky:jade,119,26,6))
      pivot(m,O,24,62)
    })
    const wheel=b.rock('Hard to port',[156,236,118],m=>{
      spoked(m,99,cherry)
      radial(8,a=>m.at(O,[0,0,a],()=>{
        m.rod(teak,[0,89,0],[0,126,0],6)
        m.bead(brass,[0,125,0],8)
      }))
      disc(m,brass,[-99,0,16],6,38)
    },75,.51)
    // Two rigid fin rays meet at the elbow. The outer one stays pinned
    // to a particular spoke, even at full rudder.
    const upper=b.part('Shoulder',[-30,312,138],m=>{
      m.bead(jade,[52,0,0],[58,28,10],26,10)
      pivot(m,O,13,27)
      for(let j=-2;j<=2;j++)m.tube(gilt,[O,[53,10*j,9],[105,0,0]],1.6,6,10)
    })
    const lower=b.part('Fin on the helm',[105,0,10],m=>{
      m.bead(sky,[52,0,0],[59,16,8],23,9)
      for(const x of [0,105])pivot(m,[x,0,0],11,19)
    },upper)
    wavelet(m,[0,60,176],565,102,sky)
    return u=>{
      const a=.85*sin(tau*u)
      wheel.rotation.z=a
      const x=186-99*cos(a),y=-76-99*sin(a),elbow=Math.acos(Math.hypot(x,y)/210)
      upper.rotation.z=atan2(y,x)-elbow
      lower.rotation.z=2*elbow
      tail.rotation.y=.46*sin(4*tau*u)
    }
  }],

  questions:[107,'Wonderful boy','A Fourth Kingdom','Vegetable, mineral, animal. The fourth specimen insists on identifying himself.',9.6,b=>{
    b.base(leaf,648,500,'oval')
    const m=b.m
    for(const k of signs) {
      post(m,[k*269,493,0],15)
      m.tube(brass,[[269*k,493,0],[221*k,529,50],[69*k,537,142],[0,537,158]],7,9,22)
    }
    m.rod(gilt,[0,537,158],[0,488,158],5)
    m.at([0,493,158],O,()=>plate(m,cherry,0,15,[[-25,12],[25,12],[0,-28]]))
    const table=b.table('A guessing game',[0,195,0],m=>{
      m.turn(ebony,O,[[-25,178],[-17,222],[-11,224],[12,224],[17,207]],56)
      for(const y of [-11,12])m.hoop(brass,[0,y,0],224,3.4,56)
      radial(32,a=>m.at(O,[0,a,0],()=>m.bead(rose,[0,0,224],[7,9,5])))
      m.turn(jade,[0,17,0],[[0,54],[13,39],[27,24],[157,14],[168,31],[179,27]],27)
      m.bead(lemon,[0,211,0],33,26,13)
    },84,.75)
    const tests=sequence(4,i=>{
      const a=i*pi/2
      const g=b.part(['Vegetable','Mineral','Animal','Wonderful'][i],[149*sin(a),17,149*cos(a)],m=>{
        m.disc(rose,[0,-14,0],11,33)
        exhibit(m,i)
      },table)
      g.rotation.y=a
      return g
    })
    const lift=b.part('The fourth plunger',[0,-30,0],m=>m.disc(brass,[0,-26,0],8,54),tests[3])
    return u=>{
      let angle=0
      tests.forEach((g,i)=>{
        const t=u*4-i
        angle-=pi/2*ease(t,.59,.993)
        g.position.y=17+(i===3?73:26)*stroke(t,.021,.27,.36,.58)
        if(i===3)g.rotation.y=i*pi/2+tau*ease(t,.091,.513)
      })
      lift.scale.y=Math.max(.05,(tests[3].position.y-41)/52)
      table.rotation.y=angle
    }
  }],

  skirmish:[127,'corkscrew of Smee','A Prisoner of Smee','One cork taken alive. It had been lying low all through the engagement.',8,b=>{
    b.base(jade,565,468,'oval')
    const m=b.m
    bottle(m)
    for(const k of signs) {
      m.disc(brass,[134*k,64,0],10,8)
      m.at([134*k,66,0],[0,0,-k*.31],()=>petal(m,k<0?sky:sea,199,38,12))
    }
    wavelet(m,[0,60,112],427,93,sea)
    const slide=b.rack('The boarding party',[0,394,0],m=>{
      m.turn(blueSteel,O,[[-8,19],[-5,22],[0,19],[10,21]],23)
      m.hoop(gilt,[0,5,0],21,2)
    },'y',65,35)
    const screw=b.part('Smee’s corkscrew',O,m=>{
      m.disc(nickel,[0,18,0],8,70)
      m.tube(nickel,sequence<P>(121,i=>{
        const a=tau*i/24
        return [14*cos(a),-11-i*.7,14*sin(a)]
      }),[3.6,3.6,3.6,3.4,.18],9)
      m.rod(nickel,[0,-12,0],[14,-11,0],4)
      m.at([0,47,0],[0,0,pi/2],()=>{
        m.turn(walnut,O,[[-110,0],[-104,18],[-96,22],[-42,14],[-19,18],[19,18],[42,14],[96,22],[104,18],[110,0]],28)
        for(const k of signs)for(let j=0;j<3;j++)m.hoop(brass,[0,k*(24+j*7),0],18-j,2)
      })
    },slide)
    const cork=b.part('A small surrender',[0,307,0],m=>{
      m.turn(boxwood,O,[[-75,24],[-72,27],[-6,27],[-2,30],[0,27]],25)
      for(let i=0;i<51;i++)m.at([0,-8-(i*19%62),0],[0,2.4*i,0],()=>m.bead(umber,[0,0,27],[2,1,1]))
    })
    return u=>{
      const down=stroke(u,.047,.353,.737,.981)
      const up=107*stroke(u,.37,.49,.574,.705)
      slide.position.y=459-130*down+up
      screw.rotation.y=-tau*Math.max(0,130*down-57)/16.8
      cork.position.y=307+up
    }
  }],

  fairness:[132,'fighting fair','An Equal Footing','The little hand helps the other side up. The other side lets it down.',8.4,b=>{
    b.base(nickel,695,461)
    const beam=b.rock('Two sides of the rock',[0,248,-38],m=>{
      m.rod(ebony,[-154,0,0],[154,0,0],14)
      for(const k of signs) {
        m.tube(rose,[[0,32*k,0],[86,26*k,0],[154,0,0]],4,8,11)
        m.tube(rose,[[0,32*k,0],[-86,26*k,0],[-154,0,0]],4,8,11)
        disc(m,brass,[k*154,0,48],7,97)
      }
      star(m,[0,0,17],39)
    },84,pi)
    const steps=signs.map(k=>b.part(`Ledge ${k}`,[k*154,0,92],m=>{
      for(let j=0;j<3;j++) {
        const p=oval(211-42*j,138-16*j,22)
        m.mould(j%2?sea:blueSteel,[k*j*21,-63+j*29,0],[[0,p],[26,p]])
        m.outline(nickel,[k*j*21,-38+j*29,0],p,2.6)
      }
      pivot(m,[k*24,0,61])
      const x=k<0?-12:49
      post(m,[x,k<0?105:192,0])
      m.disc(umber,[x,40,0],16,42)
      if(k>0) {
        m.rod(walnut,[49,192,0],[-100,192,0],8)
        m.at([-100,192,0],O,()=>crook(m,36))
      }
    },beam))
    const hand=b.part('Offered without a catch',[-12,105,0],m=>{
      m.rod(rose,O,[0,42,0],12)
      m.at([0,40,0],O,()=>glove(m,paper,-1))
    },steps[0])
    wavelet(b.m,[0,60,151],506,91,jade)
    return u=>{
      beam.rotation.z=-.46+.46*stroke(u,.216,.51,.81,.97)+.44*stroke(u,.529,.58,.731,.966)
      steps.forEach(g=>g.rotation.z=-beam.rotation.z)
      hand.rotation.z=-.91-.69*stroke(u,.04,.269,.51,.702)
    }
  }],

  tide:[141,'growing smaller','The Shortening Rule','The rock has not shrunk an inch. It is the inches that have gone swimming.',8.1,b=>{
    b.base(plum,697,476,'cushion')
    const m=b.m
    crag(m,[0,60,12],138,326)
    m.block(boxwood,[250,257,0],[34,395,15],3)
    for(let i=0;i<31;i++)m.rod(i%5?ink:cherry,[234,88+i*11,8],[i%5?247:263,88+i*11,8],1.6)
    for(const k of signs)m.bead(cherry,[250,265+k*179,0],20,19,10)
    // An open annulus runs *around* the island. Its highest crest and
    // the index on the rule travel together, including on the ebb.
    const seaLevel=b.rack('The rising inches',[0,253,-101],m=>{
      m.at([0,0,113],O,()=>{
        m.turn(sea,O,[[-15,106],[-17,197],[-5,219],[1,194],[9,159],[14,117],[7,106],[-15,106]],64,.75,false)
        for(let j=0;j<4;j++) {
          const r=113+j*26
          m.tube(j%2?jade:sky,sequence<P>(96,i=>{
            const a=tau*i/96
            return [r*sin(a),11-4*j+7*sin(6*a+j),.75*r*cos(a)]
          }),8,9,0,true)
        }
        m.rod(brass,[191,0,12],[224,0,12],5)
        m.at([217,0,13],O,()=>plate(m,cherry,0,6,[[0,-13],[27,0],[0,13]]))
      })
    },'y',72,38,-181)
    const buoy=b.part('A stray life belt',[-152,23,132],m=>{
      m.hoop(milk,O,37,12,39,10)
      radial(4,a=>m.at(O,[0,a,0],()=>{
        m.tube(cherry,sequence(9,i=>[37*sin((i-4)*.071),0,37*cos((i-4)*.071)]),12.7,12)
      }))
      m.hoop(gilt,O,53,2)
    },seaLevel)
    return u=>{
      seaLevel.position.y=181+144*wave(u)
      buoy.rotation.x=.21*sin(6*tau*u)
      buoy.rotation.y=2*tau*u
    }
  }],

  kite:[159,'can’t lift two','Single Fare','Only one seat on the kite. The wind, of course, stands all the way.',7.4,b=>{
    b.base(ink,675,493,'boat')
    const m=b.m
    crag(m,[-99,60,0],144,94)
    m.at([-103,154,0],O,()=>shoe(m,O,156,leaf))
    wavelet(m,[0,60,137],410,111,sea)
    const lift=b.rack('One place only',[74,401,0],m=>pivot(m,O),'y',68,34)
    const sail=b.part('Michael’s kite',O,m=>{
      sailcloth(m)
      m.tube(brass,[[0,-131,0],[11,-155,12],[-5,-180,13],[0,-210,23]],3,7,24)
      for(let j=0;j<3;j++)m.at([j===0?10:-2,-151-22*j,17],[0,0,.24*(j%2?1:-1)],()=>bow(m,24,j%2?sky:lemon))
    },lift)
    const slipper=b.part('The passenger',[0,-210,23],m=>{
      shoe(m,[-7,-36,0],117,coral)
      m.tube(gilt,[[0,0,0],[31,-4,23],[15,-33,25],[5,-37,0],[-4,-24,-27],[0,0,0]],2,7,24)
    },sail)
    return u=>{
      const air=stroke(u,.154,.554,.713,.98)
      lift.position.y=333+136*air
      sail.rotation.z=.11+.154*sin(tau*u)
      slipper.rotation.z=-sail.rotation.z+.26*sin(3*tau*u)
    }
  }],

  alone:[163,'drum beating within him','A Band of One','For one beat the little drummer is afraid. Then he plays for the whole sea.',6.8,b=>{
    b.base(damson,608,488,'oval')
    const m=b.m
    post(m,[0,359,-71],21)
    m.at([0,357,0],front,()=>{
      m.disc(ink,O,153,113,52)
      for(const k of signs) {
        m.disc(paper,[0,k*59,0],158,7,56)
        m.hoop(brass,[0,k*59,0],157,8,51)
        m.hoop(gilt,[0,k*51,0],156,3,51)
      }
      radial(16,a=>m.at(O,[0,a,0],()=>{
        for(const k of signs)m.rod(rose,[0,50,156],[k*31,-50,153],3)
        m.bead(gilt,[0,48,157],6)
      }))
    })
    const beat=b.rock('A brave little pendulum',[0,357,79],m=>{
      m.rod(brass,O,[0,-220,0],6)
      m.rod(rose,O,[0,139,0],5)
      disc(m,blueSteel,[0,-212,0],42,18)
      bezel(m,gilt,[0,-212,10],38,3)
      star(m,[0,-212,10],27,lemon)
      m.bead(nickel,[0,139,0],15,20,9)
    },103,.84,-161)
    const pulse=b.part('The adventure',[0,357,112],m=>{
      disc(m,brass,[0,0,-19],15,39)
      heart(m,O,102)
    })
    const rays=signs.map(k=>b.part(`Drum roll ${k}`,[k*83,355,89],m=>{
      for(let i=-2;i<=2;i++)m.at(O,[0,0,k*(.32*i-pi/2)],()=>petal(m,i%2?lemon:gilt,88-7*i*i,11))
    }))
    return u=>{
      const roll=ease(u,.14,.27)*(1-ease(u,.908,1)),a=tau*5*u
      beat.rotation.z=.47*sin(a)*roll+.093*sin(3*a)*stroke(u,.016,.049,.074,.14)
      const strike=roll*wave(u*10)
      pulse.scale.set(1+.15*strike,1+.15*strike,1)
      rays.forEach(g=>g.scale.setScalar(.31+.91*strike))
    }
  }],
} satisfies Drawer
