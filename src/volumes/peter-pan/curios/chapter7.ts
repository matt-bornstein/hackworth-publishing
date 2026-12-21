import {
  O, atan2, bezel, blueSteel, boxwood, brass, cherry, coral, cos, damson, disc, ease, ebony, front,
  gilt, ink, jade, jewel, leaf, lemon, milk, nickel, oval, paper, pi, pink, plate, post,
  radial, ring, rose, screw, sea, sequence, signs, sin, sky, stroke, tau, teak, walnut,
  wave, wire, type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { blossom, bobbin, bow, clock, coil, heart, petal, pointer, skeleton, star, wavelet } from './notions'
import { boss } from './journey-parts'

function oak(m:Workshop) {
  // A 206 mm bore with a slender slot for the crosshead at the back.
  const point=(u:number,y:number,r:number):P=>{
    const a=(u-.5)*(tau-.41)
    return [r*sin(a),y,r*cos(a)]
  }
  m.patch(walnut,114,14,(u,v)=>{
    const r=129+33*(1-v)**6+4*cos(17*u*tau+sin(v*7))
    return [...point(u,60+224*v,r),.92+.08*sin(24*u*tau),760*u,224*v]
  })
  m.patch(ebony,54,1,(u,v)=>[...point(u,60+224*v,103),.72,650*u,224*v],false,true)
  for(const j of [0,1])m.patch(teak,1,14,(u,v)=>
    [...point(j,60+224*v,103+u*(26+33*(1-v)**6+4*cos(sin(v*7)))),1,62*u,224*v],false,j===1)
  m.patch(boxwood,114,1,(u,v)=>[...point(u,284,103+(1-v)*(26+4*cos(17*u*tau+sin(7)))),1])
  for(let i=0;i<5;i++)m.tube(i===0?gilt:teak,
    sequence<P>(73,j=>point(j/72,284,104+4.7*i+1.4*sin(3*j+i))),1.1,6)
  for(let j=-3;j<=3;j++)m.at(O,[0,j*.67,0],()=>{
    m.tube(teak,[[0,246,121],[11,152,126],[7,96,138],[0,67,193]],[5,14,25,8],9,17)
    if(j%2)for(const k of signs)m.at([0,78,167],[.44,0,.49*k],()=>petal(m,leaf,62,13,12))
  })
  for(const k of signs)m.at([k*102,185,0],[0,0,-k*.89],()=>{
    m.tube(walnut,[O,[0,74,0],[23*k,114,0],[31*k,165,0]],[26,18,11,4],12,17)
    m.at([17*k,103,0],[0,0,.92*k],()=>skeleton(m,108,24))
    m.at([30*k,163,0],O,()=>petal(m,jade,67,16,9))
  })
}

function jacket(m:Workshop) {
  m.turn(sea,O,[[-150,65],[-143,69],[-61,52],[-19,62],[0,53],[9,27]],36,.63)
  m.outline(gilt,[0,-144,0],ring(69,40,44),3)
  for(let i=0;i<5;i++)boss(m,[4,-45-i*21,i>2?37:34],5,coral)
  for(const k of signs) {
    m.tube(boxwood,[[0,37,0],[26*k,24,0],[55*k,0,0]],6,8,13)
    const lapel:XY[]=[[0,-51],[32*k,-19],[19*k,-16],[43*k,0],[24*k,9],[0,-6]]
    plate(m,paper,34,5,lapel)
    wire(m,gilt,38,lapel,1.3)
    m.block(jade,[32*k,-104,29],[28,22,6],2)
    m.rod(gilt,[19*k,-95,34],[45*k,-95,29],2)
  }
  m.at([0,-9,44],O,()=>bow(m,26,cherry))
  m.tube(brass,[[0,26,0],[0,53,0],[11,65,0],[0,73,0],[-13,66,0]],3,8,17)
}

function sardine(m:Workshop,p:Paint) {
  m.bead(nickel,O,[23,93,17],20,13)
  m.bead(p,[0,9,-7],[21,82,13],18,10)
  for(const k of signs) {
    m.at([0,-73,0],[0,0,pi+.44*k],()=>petal(m,p,48,9,3))
    m.at([0,60,k*13],[0,k<0?pi:0,0],()=>jewel(m,O,6,ink))
    m.tube(gilt,[[-16,47,6*k],[0,35,16*k],[16,47,6*k]],2,6,9)
    for(let j=-3;j<=3;j++) {
      const h=j*10-14
      m.tube(blueSteel,[[-9,h,14*k],[0,h-4,17*k],[9,h,14*k]],.82,5,6)
    }
  }
  m.rod(brass,[0,-155,0],[0,124,0],2.4)
}

function tin(m:Workshop) {
  m.block(blueSteel,[0,147,0],[526,294,29],9,33)
  m.at([0,147,22],O,()=>{
    const edge=oval(523,292,35,9),inside=oval(498,267,30,9)
    plate(m,brass,19,55,edge,[inside])
    wire(m,rose,48,edge,4)
    wire(m,gilt,47,inside,3)
    m.block(paper,[0,5,0],[488,252,14],4,31)
    for(let i=-3;i<=3;i++)m.rod(pink,[62*i,-106,6],[62*i,113,6],4)
  })
  m.rod(blueSteel,[-294,0,0],[294,0,0],8)
  for(const j of signs)for(const k of signs)screw(m,[228*k,147+137*j,71],5)
}

function stocking(m:Workshop) {
  const edge:XY[]=[[-85,266],[84,266],[78,18],[129,-6],[223,-9],[281,-23],[304,-52],[298,-91],
    [270,-121],[227,-131],[21,-131],[-49,-118],[-86,-84],[-95,-43],[-91,108]]
  plate(m,cherry,0,24,edge,[ring(55,56)])
  for(const k of signs) {
    wire(m,brass,12*k,edge,3)
    bezel(m,gilt,[0,0,13*k],55,3,56)
    radial(28,a=>m.rod(paper,[57*sin(a),57*cos(a),12*k],[67*sin(a+.06),67*cos(a+.06),12*k],1.9))
    for(let j=0;j<3;j++)m.tube(paper,[[216+16*j,-10,13*k],[187+19*j,-78,13*k],[214+16*j,-131,13*k]],4,7,13)
    for(let j=-5;j<=5;j++)for(let i=0;i<7;i++) {
      const x=j*13,y=87+18*i
      m.tube(i%3?damson:coral,[[x-5,y,12*k],[x,y-8,13*k],[x+5,y,12*k]],1.8,5,5)
    }
  }
  m.block(milk,[0,244,0],[191,54,45],8,18)
  for(let j=-8;j<=8;j++)m.rod(paper,[j*10,223,22],[j*10,264,22],4)
}

function slate(m:Workshop,i:number) {
  m.block(walnut,O,[128,201,18],5)
  for(const k of signs)m.at([0,0,k*11],[k<0?pi:0,0,0],()=>{
    m.block(ink,O,[109,185,6],2)
    wire(m,brass,2,oval(113,189,9),2)
    for(const j of signs)screw(m,[j*58,j*92,0],4)
    if(k<0) {
      for(const j of signs)m.rod(i<2?milk:coral,[-34*j,-46,4],[34*j,46,4],6,5,10)
      if(i>=2)heart(m,[0,64,5],15,pink)
      return
    }
    m.tube(milk,[[-28,12,3],[-15,28,3],[15,29,3],[28,11,3],[16,-6,3],[1,-19,3],[0,-37,3]],4,8,21)
    m.bead(milk,[0,-57,4],6,14,7)
    // The eyes, the two heights, the party dress and Nana's kennel.
    if(i===0)for(const j of signs) {
      m.bead(paper,[j*23,65,4],[17,10,5],15,8)
      jewel(m,[j*23,65,9],7,j<0?sea:jade)
    }
    if(i===1)for(const j of signs) {
      m.block(lemon,[j*13,62+4*j,4],[13,31+8*j,3])
      for(let n=0;n<4+j;n++)m.rod(ink,[j*13,51+n*6,6],[j*13+6,51+n*6,6],1)
    }
    if(i===2) {
      plate(m,pink,4,3,[[-29,45],[29,45],[11,69],[18,83],[-18,83],[-11,69]])
      m.at([0,69,7],O,()=>bow(m,12,cherry))
    }
    if(i===3) {
      plate(m,coral,4,3,[[-21,44],[21,44],[21,67],[0,84],[-21,67]])
      disc(m,ink,[0,55,7],10,4)
    }
  })
}

function stool(m:Workshop) {
  m.turn(teak,O,[[-23,98],[-15,119],[0,123],[13,119],[19,108]],36)
  m.turn(jade,O,[[15,100],[21,113],[41,109],[54,81],[58,42],[57,1]],36)
  for(const [y,r] of [[-11,121],[8,120],[28,113]])m.hoop(gilt,[0,y,0],r,3,36)
  radial(16,a=>m.at(O,[0,a,0],()=>{
    m.bead(brass,[0,21,111],4,12,7)
    m.tube(sky,[[0,21,111],[0,39,110],[0,54,79],[0,57,37]],1.8,6,12)
  }))
  m.bead(cherry,[0,106,0],50,32,16)
  for(const j of signs)m.at([0,106,0],[.63*j,0,0],()=>m.hoop(gilt,O,50,2.6,33))
  m.tube(walnut,[[-89,71,94],[-108,95,99],[-138,79,102],[-117,-43,102],[-97,-143,102]],8,12,23)
  m.rod(brass,[-97,-134,102],[-95,-154,102],9,6)
  m.rod(brass,[-92,0,63],[-127,0,102],5)
  m.hoop(brass,[-127,0,102],12,3)
}

function pennant(m:Workshop) {
  const shape:XY[]=[[-30,50],[30,50],[30,-32],[11,-24],[0,-51],[-11,-24],[-30,-32]]
  for(const k of signs)m.at([0,0,k*3],[0,k<0?pi:0,0],()=>{
    plate(m,k>0?sea:cherry,0,6,shape)
    wire(m,gilt,3,shape,1.7)
    if(k>0)star(m,[0,8,5],22,lemon)
    else blossom(m,[0,8,5],paper,23,6)
    for(let i=-2;i<=2;i++)m.bead(brass,[11*i,43,4],2.5)
  })
  m.disc(brass,O,4,133,12)
  m.bead(gilt,[0,70,0],8,14,7)
}

function confection(m:Workshop) {
  m.turn(milk,O,[[60,91],[69,97],[79,85],[92,39],[116,31],[136,107],[144,153],[151,166],[163,169]],48)
  for(const [y,r] of [[68,96],[86,56],[149,163],[159,169]])m.hoop(gilt,[0,y,0],r,3.3,48)
  m.turn(teak,O,[[163,123],[168,131],[254,131],[260,126]],54)
  m.turn(jade,O,[[248,134],[266,139],[278,122]],54)
  for(const y of [173,211,225,246])m.hoop(y===211?cherry:paper,[0,y,0],130,6,54,9)
  radial(28,(a,i)=>m.at(O,[0,a,0],()=>{
    m.bead(leaf,[0,252,130],[13,12+6*(i%3),9],13,7)
    m.tube(gilt,[[-15,199,131],[0,188,133],[15,199,131]],1.8,6,8)
    for(let j=0;j<3;j++)m.at([0,278,74+17*j],[.32*sin(i),i*2.1,.24*j],()=>{
      m.block((i+j)%2?leaf:jade,O,[11,8,11],2)
    })
    if(i%4===0)m.at([0,282,105],O,()=>{
      m.bead(cherry,[0,6,0],14,16,9)
      m.tube(leaf,[[0,16,0],[1,25,1],[11,32,1]],2.1,6,8)
    })
  }))
}

function halfpenny(m:Workshop) {
  disc(m,rose,O,97,15,68)
  radial(65,a=>m.at(O,[0,0,a],()=>disc(m,brass,[0,97,0],2,15,9)))
  for(const k of signs)m.at([0,0,8*k],[0,k<0?pi:0,0],()=>{
    disc(m,k>0?jade:sea,O,89,2,62)
    bezel(m,gilt,O,91,4,62)
    radial(31,a=>m.bead(rose,[80*sin(a),80*cos(a),2],3))
    if(k>0)m.at([0,-68,4],O,()=>skeleton(m,134,48,gilt))
    else {
      m.bead(boxwood,[0,-12,4],[58,17,9],18,10)
      m.tube(brass,[[-19,-11,9],[-7,17,10],[-12,34,11]],5,8,13)
      for(let i=-2;i<=2;i++)m.at([-12,35,11],[0,0,.88*i],()=>petal(m,leaf,31,8,7))
      wavelet(m,[0,-44,13],103,34,sky)
    }
  })
  m.rod(nickel,[-115,0,0],[115,0,0],6)
}

function duck(m:Workshop) {
  m.bead(lemon,O,[69,48,48],24,13)
  m.bead(lemon,[45,53,0],37,26,14)
  m.bead(coral,[79,42,0],[29,10,23],19,10)
  m.rod(lemon,[-46,5,0],[-89,38,0],22,2)
  for(const k of signs)m.at([0,0,k*31],[0,k<0?pi:0,0],()=>{
    jewel(m,[k*58,62,0],8,ink)
    m.bead(lemon,[-13*k,-3,9],[37,24,12],19,9)
    for(let i=0;i<4;i++)m.tube(gilt,[[-36*k,9*i-15,16],[-2*k,9*i-21,20],[15*k,9*i-12,14]],1.6,5,8)
  })
}

export const chapter7={
  fitting:[3,'John had to be altered','The Tree’s Tailor','The tailor took a little off the sleeves. The oak would not hear of alterations.',7.5,b=>{
    b.base(jade,643,487,'oval')
    oak(b.m)
    const coat=b.rack('A coat to measure',[0,350,0],jacket,'y',105,36,-172)
    const sleeves=signs.map(k=>b.part(`Alteration ${k}`,[65*k,-4,0],m=>{
      m.turn(sea,O,[[-119,22],[-79,17],[-17,22],[-10,22],[2,16],[8,7]],22)
      for(const y of [-111,-104])m.hoop(gilt,[0,y,0],22,2)
      for(let i=0;i<3;i++)jewel(m,[0,-97+9*i,19],3,coral)
      boss(m,[0,-7,22],11,sky)
    },coat))
    return u=>{
      const tuck=stroke(u,.12,.287,.801,.952)
      sleeves.forEach((g,i)=>g.rotation.z=signs[i]*(1.22-1.153*tuck))
      coat.position.y=455-210*stroke(u,.301,.469,.559,.799)
    }
  }],

  furniture:[4,'sardines in a tin','Half Past Sardine','Eight sardines turn over at the signal. The smallest has a private basket.',9.6,b=>{
    b.base(blueSteel,749,493,'cushion')
    const m=b.m
    for(const k of signs)post(m,[k*280,164,143],15)
    m.tube(rose,[[-302,60,-95],[-311,295,-95],[-316,413,-95],[-322,446,-58]],6,8,18)
    disc(m,brass,[-322,446,-49],7,24)
    const bed=b.part('The folding tin',[0,164,143],tin)
    const fish=sequence(8,i=>b.part(`Sardine ${i+1}`,[(i-3.5)*62,163,55],
      m=>sardine(m,i%2?jade:sea),bed))
    const basket=b.part('A tin for one',[-322,446,-37],m=>{
      for(const k of signs)m.rod(brass,O,[k*32,-100,0],2)
      m.turn(teak,[0,-151,0],[[0,25],[5,28],[45,33],[52,35]],21,.78)
      for(let j=0;j<8;j++)m.outline(boxwood,[0,-147+6*j,0],ring(28+j,24,22+.77*j),1.7)
      m.bead(nickel,[3,-99,0],[20,32,13],17,10)
      jewel(m,[9,-85,11],5,ink)
    })
    clock(m,[0,527,-135],71)
    const hand=b.rock('Six thirty',[0,527,-107],m=>pointer(m,62,cherry),61,0,-177)
    const hour=b.part('Hours',[0,527,-99],m=>pointer(m,39,ink))
    return u=>{
      const time=stroke(u,.018,.204,.901,.99)
      hand.rotation.z=-(.63+.37*time)*pi
      hour.rotation.z=-pi+hand.rotation.z/12
      bed.rotation.x=-.09-1.075*stroke(u,.205,.383,.705,.895)
      const roll=stroke(u,.46,.518,.637,.683)
      fish.forEach(g=>g.rotation.y=-1.18+2.36*roll)
      basket.rotation.z=.097*sin(4*tau*u)
    }
  }],

  mending:[8,'every heel with a hole','A Hole Night’s Work','The heels make holes all day. Wendy has the night shift.',9.3,b=>{
    b.base(damson,693,467)
    const m=b.m
    m.at([-75,255,0],O,()=>stocking(m))
    for(const k of signs) {
      post(m,[k<0?-266:65,544,-48],17)
      m.tube(brass,[[-75+58*k,547,-48],[-75+58*k,523,-21],[-75+58*k,502,19]],4,7,11)
    }
    m.rod(walnut,[-281,544,-48],[78,544,-48],8)
    // The warp changes side at each pick. The eye lays one straight pass,
    // changes height at the selvedge and draws the next pass back.
    for(let j=-3;j<=3;j++)m.tube(paper,sequence<P>(45,i=>
      [-75+12*j,200+2.5*i,21+5*cos(pi*((2.5*i-20)/14+j))]),2.28,7)
    const picks=sequence(6,i=>b.part(`Darn ${i+1}`,[-75+(i%2?56:-56),220+14*i,21],m=>{
      m.rod(i%2?sky:jade,O,[i%2?-112:112,0,0],2)
    }))
    const turns=sequence(5,i=>b.part(`Selvedge ${i+1}`,[-75+(i%2?-56:56),220+14*i,21],
      m=>m.rod(sky,O,[0,14,0],2)))
    const guide=b.rack('The shuttle',[166,255,51],m=>{
      m.disc(brass,O,7,119)
      for(const k of signs)m.bead(rose,[0,55*k,0],11,15,7)
    },'x',56,37,-147)
    const needle=b.part('The silver eye',[-241,0,0],m=>{
      const edge:XY[]=[[-24,0],[-18,7],[-5,10],[27,5],[231,5],[241,0],[231,-5],[27,-5],[-5,-10],[-18,-7]]
      plate(m,nickel,0,6,edge,[oval(24,9,4)])
      wire(m,brass,3,oval(26,11,5),1)
      disc(m,sky,[0,0,-10.5],2,39,9)
      boss(m,[241,0,8],12,sea)
    },guide)
    const reel=b.rock('Thread for six passes',[226,418,60],m=>{
      m.at([0,0,-48],front,()=>bobbin(m,O,76,96,sky))
      boss(m,[0,0,51],18,cherry)
    },59,pi,-166)
    bezel(m,brass,[226,356,60],7,2,17)
    const thread=b.part('Through the eye',[226,356,60],m=>m.rod(sky,O,[1,0,0],2))
    const startingLength=Math.hypot(357,136)
    return u=>{
      const progress=6*stroke(u,.023,.703,.776,.992)
      const row=Math.min(5,Math.floor(progress)),next=ease(progress,row+.79,row+1)
      const pick=ease(progress,row,row+.79),travel=(row%2?-1:1)*(112*pick-56)
      picks.forEach((g,i)=>g.scale.x=Math.max(.001,ease(progress,i,i+.79)))
      turns.forEach((g,i)=>g.scale.y=Math.max(.001,ease(progress,i+.79,i+1)))
      guide.position.x=166+travel
      needle.position.y=-35+14*(row+(row<5?next:0))
      const dx=travel-301,dy=needle.position.y-101
      thread.rotation.z=atan2(dy,dx)
      thread.scale.x=Math.hypot(dx,dy)
      const laid=112*(row+pick)+35+needle.position.y
      reel.rotation.z=(laid+thread.scale.x-startingLength)/62
    }
  }],

  slates:[12,'make a cross','Marks for Mother','John could not remember the answers. The last two crosses are kisses.',8.7,b=>{
    b.base(ink,716,460,'cushion')
    const m=b.m
    for(const k of signs) {
      post(m,[k*309,481,0],19,walnut)
      m.bead(gilt,[k*309,521,0],[15,23,15],17,9)
      m.rod(brass,[303*k,66,0],[245*k,166,0],5)
    }
    for(const y of [142,481])m.rod(teak,[-309,y,0],[309,y,0],9)
    m.rod(brass,[-311,335,0],[311,335,0],6)
    const boards=sequence(4,i=>b.part(`Everyday question ${i+1}`,[(i-1.5)*143,335,0],m=>slate(m,i)))
    const dial=b.rock('The examiner',[0,161,71],m=>{
      m.at(O,[0,0,-.4],()=>{
        m.turn(lemon,O,[[-75,8],[-58,11],[50,11],[67,4]],6)
        m.rod(ink,[0,66,0],[0,78,0],4,1)
        for(const y of [-67,-61])m.hoop(rose,[0,y,0],10,2)
      })
      boss(m,[0,0,13],17,sky)
    },61,pi)
    return u=>{
      let count=0
      boards.forEach((g,i)=>{
        const turn=stroke(u,.069+.14*i,.189+.14*i,.794,.971)
        count+=turn
        g.rotation.x=pi*turn
      })
      dial.rotation.z=-pi*count/2
    }
  }],

  ordinary:[15,'doing nothing on a stool','A Constitutional','The stool has gone out for a walk. Sitting still was wearing it out.',7.6,b=>{
    b.base(jade,699,480)
    const m=b.m
    m.block(walnut,[0,82,0],[543,44,217],6)
    for(let j=-6;j<=6;j++)m.block(j%2?teak:boxwood,[40*j,109,0],[38,10,199],2)
    const seat=b.slide('For the good of its health',[0,331,0],stool,'x',93,pi,-179)
    // Diagonally opposite feet move together. Between steps both pairs
    // stay planted, even while the Scotch yoke is crossing mid-stroke.
    const feet=signs.flatMap(k=>signs.map(j=>{
      const at:P=[k*83,308,j*60]
      const leg=b.part(`Club leg ${k} ${j}`,at,m=>{
        m.turn(walnut,O,[[-194,9],[-174,14],[-155,9],[-80,14],[-65,21],[-52,18],[-46,12],[-14,17],[0,13]],18)
        for(const y of [-178,-65,-54,-26])m.hoop(gilt,[0,y,0],y===-65?21:15,2)
        boss(m,[0,0,14],13,coral)
      })
      const pad=b.part(`Foot pad ${k} ${j}`,[0,114,j*60],m=>{
        m.turn(ink,O,[[0,19],[5,22],[15,21],[19,14],[25,9]],18)
        m.hoop(brass,[0,6,0],22,2)
      })
      return {k,j,leg,pad}
    }))
    return u=>{
      const x=seat(tau*(u+.5))
      const a=stroke(u,.01,.126,.751,.874)+stroke(u,.251,.374,.513,.625)
      const d=stroke(u,.127,.249,.875,.994)+stroke(u,.375,.491,.626,.75)
      for(const {k,j,leg,pad} of feet) {
        const p=k===j?a:d
        pad.position.x=83*k+93*(p-1)
        pad.position.y=114+43*sin(pi*p)**2
        leg.position.x=83*k+x
        const dx=pad.position.x-leg.position.x,dy=308-pad.position.y-18
        leg.rotation.z=atan2(dx,dy)
        leg.scale.y=Math.hypot(dx,dy)/194
      }
    }
  }],

  sides:[16,'suddenly change sides','All on One Side','For an instant the score was six to nobody. Then nobody changed sides too.',8.3,b=>{
    b.base(coral,731,460,'cushion')
    const m=b.m
    for(const k of signs)m.at([k*239,60,-15],O,()=>{
      m.turn(walnut,O,[[0,101],[17,106],[42,79],[72,87],[94,54],[114,47]],9,.85)
      m.turn(leaf,O,[[112,48],[126,59],[136,43]],9,.85)
      for(let j=-2;j<=2;j++)m.rod(boxwood,[32*j,7,76-6*j*j],[16*j,117,39-4*j*j],3)
    })
    const balance=b.rock('Victory in the balance',[0,302,27],m=>{
      m.block(teak,O,[434,28,32],6,11)
      for(const k of signs) {
        disc(m,brass,[k*179,0,17],12,49)
        m.tube(gilt,[[0,-19,0],[80*k,-39,0],[163*k,-4,0]],6,8,16)
      }
      boss(m,[0,0,23],24,cherry)
    },81,pi,-153)
    const teams=signs.map(k=>{
      const team=b.part(`Bank ${k}`,[k*179,0,46],m=>{
        m.block(blueSteel,O,[241,25,52],5)
        for(let i=-1;i<=1;i++)m.turn(brass,[i*81,9,0],[[0,24],[13,18],[28,8],[47,9]],14)
        boss(m,[0,0,27],11,lemon)
      },balance)
      const flags=sequence(3,i=>b.part(`Standard ${k} ${i+1}`,[(i-1)*81,112,0],pennant,team))
      return {team,flags,k}
    })
    return u=>{
      const first=stroke(u,.058,.313,.816,.978),other=stroke(u,.447,.731,.816,.978)
      balance.rotation.z=.29*(1-first-other)
      for(const {team,flags,k} of teams) {
        team.rotation.z=-balance.rotation.z
        flags.forEach((g,i)=>{
          const start=(k<0?.071:.476)+.072*i
          const change=stroke(u,start,start+.099,.835,.978)
          g.rotation.y=pi*(k<0?change:1-change)
        })
      }
    }
  }],

  cake:[18,'as hard as a stone','A Rock Cake','The fork is in the repair shop. The cake has not a scratch.',5.6,b=>{
    b.base(leaf,616,482,'oval')
    confection(b.m)
    const handle=b.slide('A last try',[0,448,14],m=>{
      m.turn(ebony,O,[[0,14],[9,21],[19,16],[54,18],[87,25],[97,23],[109,15]],25,.68)
      for(const [y,r] of [[10,21],[22,16],[83,24],[97,23]])m.outline(brass,[0,y,0],ring(r,23,r*.69),2)
      disc(m,brass,O,8,34)
      boss(m,[0,0,15],15,cherry)
    },'y',58,pi,-175)
    const springs=signs.map(k=>{
      const upper=b.part(`Upper knuckle ${k}`,[0,448,14+11*k],m=>{
        m.rod(nickel,O,[0,-47,0],6)
        m.at([0,-47,k*7],[0,k<0?pi:0,0],()=>boss(m,O,9,lemon))
      })
      const lower=b.part(`Lower knuckle ${k}`,[0,-47,0],m=>m.rod(blueSteel,O,[0,-47,0],6),upper)
      return {upper,lower,k}
    })
    const teeth=b.part('Four blunt tines',[0,354,14],m=>{
      disc(m,brass,O,8,34)
      m.tube(nickel,[[-32,-22,0],[-21,-10,0],[0,0,0],[21,-10,0],[32,-22,0]],7,11,19)
      for(let j=0;j<4;j++) {
        const x=21*(j-1.5)
        m.turn(nickel,[x,0,0],[[-76,2],[-61,4],[-25,5],[j===1||j===2?-5:-19,6]],12)
      }
      boss(m,[0,0,18],9,jade)
    })
    return u=>{
      const h=handle(pi/2+2*tau*u-.54*sin(2*tau*u))
      // Once the tips reach the flat icing at 278, the two 47 mm
      // links on each side must take up *all* the remaining travel.
      teeth.position.y=Math.max(354,h-94)
      const angle=Math.acos(Math.min(1,(h-teeth.position.y)/94))
      for(const {upper,lower,k} of springs) {
        upper.position.y=h
        upper.rotation.z=k*angle
        lower.rotation.z=-2*k*angle
      }
    }
  }],

  leaf:[19,'thinking it was bath-time','Heads, a Swim','Heads, the lagoon. Tails, a bath. The duck is agreeable either way.',8.1,b=>{
    b.base(sea,714,504)
    const m=b.m
    wavelet(m,[0,60,133],501,137,sea)
    wavelet(m,[-95,60,226],267,78,sky)
    m.turn(jade,[0,60,30],[[0,125],[31,90],[62,48]],28,.72)
    m.disc(brass,[-140,65,175],22,10)
    const toss=b.slide('The toss',[0,355,-85],m=>{
      for(const k of signs)m.tube(brass,[O,[108*k,0,0],[114*k,0,21],[114*k,0,124]],5,9)
    },'y',133,pi,-181)
    const coin=b.part('Leaf or lagoon',[0,222,39],halfpenny)
    const bath=b.part('The bather',[-140,159,175],duck)
    const ripple=b.part('A spring tide',[-140,66,175],m=>coil(m,O,14,100,5,3))
    return u=>{
      const first=ease(u,.066,.401),second=ease(u,.629,.961)
      coin.position.y=toss(tau*(first+second)-pi/2)
      coin.rotation.x=3*pi*(first+second)
      const splash=wave(first)+wave(second)
      bath.position.y=158+41*splash+7*sin(5*tau*u)
      bath.rotation.z=.08*sin(4*tau*u)+splash*.39
      ripple.scale.y=(bath.position.y-66)/100
    }
  }],
} satisfies Drawer
