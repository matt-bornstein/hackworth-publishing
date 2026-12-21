import {
  O, bezel, blueSteel, boxwood, brass, cherry, coral, cos, damson, disc, ease, ebony,
  gilt, ink, jade, jewel, leaf, lemon, lilac, milk, nickel, oval, paper, pi, pink, plate, plum, post,
  radial, ring, rose, screw, sea, sequence, signs, sin, sky, stroke, tau, teak, umber,
  walnut, wire, type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { acorn, blossom, bow, clock, coil, heart, petal, pointer, skeleton, star, thimble } from './notions'
import { drop, glove, pivot } from './tide-parts'

function rat(m:Workshop,p:Paint) {
  m.bead(paper,O,[58,38,32],25,13)
  m.tube(pink,[[-51,-9,0],[-83,1,0],[-76,46,0],[-47,57,0],[-43,40,0]],
    [5,4,3,2,1],8,24)
  m.bead(milk,[47,17,0],[34,32,29],24,12)
  m.rod(milk,[59,19,0],[91,7,0],27,7,17)
  m.bead(pink,[91,7,0],7,15,8)
  for(const k of signs)m.at([0,0,22*k],[0,k<0?pi:0,0],()=>{
    m.bead(milk,[k*31,44,0],[16,18,8],17,9)
    m.bead(pink,[k*32,46,5],[11,13,6],15,7)
    jewel(m,[61*k,25,5],6,ink)
    for(let i=-1;i<=1;i++)m.rod(nickel,[80*k,9,-9],[k*(92-i*5),11+9*i,28],1,.4)
    for(const x of [-28,24])m.bead(pink,[x*k,-28,0],[14,8,6],12,6)
    m.bead(p,[26*k,0,8],6,13,7)
  })
  m.at([24,0,0],[0,0,pi/2],()=>m.hoop(p,O,32,4,30))
  m.at([24,-20,22],[0,0,.22],()=>bow(m,19,p))
}

function pages(m:Workshop,k:number) {
  disc(m,brass,O,13,235)
  m.block(damson,[124*k,0,0],[248,15,234],4,11)
  m.outline(gilt,[124*k,-4,0],oval(242,226,10),2)
  m.block(paper,[124*k,19,0],[229,25,219],5)
  for(let i=0;i<5;i++)m.outline(boxwood,[124*k,10+i*4,0],oval(230,218,6),1.2)
  for(let j=-5;j<=5;j++) {
    const z=17*j
    m.rod(j===-5?cherry:blueSteel,[37*k,32,z],[k*(211-(j%3)*9),32,z],1.4)
  }
  m.at([204*k,34,81],[-pi/2,0,.14],()=>star(m,O,19,lemon))
}

function trunk(m:Workshop) {
  m.block(teak,O,[211,128,131],14,23)
  m.block(walnut,[0,47,0],[216,38,132],11)
  m.outline(umber,[0,28,0],oval(215,132,14),3)
  for(const k of signs) {
    m.block(ebony,[65*k,2,0],[23,135,139],6)
    for(const j of signs) {
      m.rod(brass,[65*k+j*9,-58,69],[65*k+j*9,58,69],1.5)
      m.block(brass,[96*k,51*j,60],[23,26,14],4)
      screw(m,[96*k,51*j,68],5)
    }
    m.at([65*k,23,72],O,()=>{
      wire(m,gilt,0,oval(25,31,4),2.6)
      m.rod(rose,O,[0,16,0],2)
    })
    for(let j=0;j<5;j++)m.bead(rose,[65*k,-51+11*j,69],2.8)
  }
  m.block(brass,[0,20,69],[44,32,9],3)
  jewel(m,[0,19,74],9)
  m.tube(walnut,[[-33,65,0],[-29,89,0],[29,89,0],[33,65,0]],7,10,21)
  m.tube(paper,[[-27,84,0],[-44,75,38],[-36,45,72],[-25,33,79]],2,6,17)
  m.at([-22,19,83],[0,0,.322],()=>{
    m.block(milk,[0,-15,0],[31,66,4],1)
    bezel(m,brass,[0,7,2],5,1.8,16)
    for(let i=0;i<4;i++)m.rod(ink,[-10,-7-i*8,2],[10-i*2,-7-i*8,2],1)
  })
}

// Broken along the same jagged saw cut. The halves really part when
// the needle arrives, so the white dial is visible through the split.
function halfHeart(m:Workshop,k:number) {
  const edge=sequence<XY>(31,i=>{
    const a=pi*i/30
    return [k*51*(.91*sin(a)**3+.09*sin(a)),3*(13*cos(a)-5*cos(2*a)-2*cos(3*a)-cos(4*a))]
  })
  edge.push([4,-25],[-6,-15],[3,-7],[-4,4])
  plate(m,cherry,0,9,edge)
  wire(m,gilt,5,edge,1.6)
  m.bead(coral,[26*k,16,4],[17,13,4],20,10)
}

function moon(m:Workshop,i:number) {
  if(i===0) {
    const outline=sequence<XY>(37,j=>{
      const a=.285*pi+j*1.43*pi/36
      return [52*cos(a),52*sin(a)]
    })
    for(let j=1;j<27;j++) {
      const a=pi*j/27
      outline.push([32-47*sin(a),-40*cos(a)])
    }
    plate(m,lemon,0,13,outline)
    wire(m,gilt,7,outline,2)
    star(m,[24,3,0],14)
  } else {
    m.bead(milk,O,[51,51,17],30,13)
    bezel(m,brass,O,51,3,38)
    for(const [x,y,r] of [[-23,17,8],[7,-19,13],[25,14,6],[-13,-11,4]])
      bezel(m,boxwood,[x,y,14],r,1.5,17)
    if(i===1)m.at([0,0,22],O,()=>plate(m,ink,0,5,
      sequence(27,j=>[51*sin(pi*j/26),51*cos(pi*j/26)])))
  }
}

// Split one walnut lengthwise. The brass vein at the lip is also the
// cut profile of the inner bowl, not a line painted onto a solid nut.
function shell(m:Workshop,k:number) {
  const point=(u:number,v:number,d:number):P=>{
    const a=pi*u,b=pi*v,q=(49+2.7*sin(14*a+sin(7*b))+d)*sin(b)
    return [k*q*sin(a),58*(1-cos(b)),q*cos(a)]
  }
  for(const j of signs)m.patch(j>0?walnut:boxwood,32,20,(u,v)=>
    [...point(u,v,j*2),.86+.13*cos(14*pi*u),153*u,182*v],false,k!==j)
  for(const a of [0,1])m.tube(gilt,sequence(25,i=>point(a,i/24,0)),3,7)
  for(let i=1;i<7;i++)m.tube(rose,sequence(19,j=>point(i/7,.05+.05*j,2)),1.3,6)
  pivot(m,O,8)
}

/** A narrow hanger, knobbed pommel and a pierced half-basket guard. */
function hanger(m:Workshop) {
  const edge:XY[]=[[-14,14],[-8,154],[6,207],[24,235],[14,162],[13,14]]
  plate(m,nickel,0,8,edge)
  wire(m,blueSteel,4,edge,1.5)
  m.tube(gilt,[[3,15,5],[3,141,5],[15,213,5]],1.6,7,15)
  m.turn(ebony,O,[[-79,14],[-64,9],[-7,11],[5,16]],18)
  for(let i=0;i<9;i++)m.hoop(brass,[0,-64+7*i,0],11,2)
  m.rod(rose,[-49,6,0],[49,6,0],6,9,14)
  for(const j of [-1,0,1])m.tube(brass,[[-6,-68,0],[34,-57,j*12],[49,-25,j*18],[37,5,0]],4,7,18)
  m.bead(gilt,[0,-80,0],16,17,9)
  jewel(m,[0,3,14],13,sea)
}

function luggage(m:Workshop) {
  m.block(jade,[0,14,0],[224,27,157],8,21)
  for(const k of signs) {
    m.block(sea,[0,89,72*k],[229,142,15],5,12)
    m.block(jade,[108*k,89,0],[14,144,148],4)
    for(const j of signs) {
      m.block(walnut,[68*k,91,j*79],[22,145,9],2)
      for(let i=0;i<7;i++)m.bead(brass,[k*68,30+i*20,j*84],3)
      m.bead(rose,[105*k,19,j*69],13,14,7)
    }
    m.at([44*k,0,0],O,()=>m.disc(ebony,O,17,13))
  }
  m.outline(gilt,[0,159,0],oval(229,153,19),4)
  m.block(brass,[0,132,85],[56,46,13],5)
  bezel(m,umber,[0,132,93],12,3)
  screw(m,[0,132,94],7)
}

function screen(m:Workshop,i:number) {
  m.block(walnut,[44,0,0],[85,255,13],4)
  m.block(i%2?jade:sea,[44,0,7],[73,239,4],2)
  wire(m,gilt,9,oval(69,235,14,6).map(([x,y])=>[x+44,y]),1.5)
  for(const k of signs) {
    m.disc(rose,[0,k*81,0],6,43)
    m.bead(brass,[0,k*106,0],7)
    m.tube(gilt,[[44,-105,12],[44+19*k,-66,12],[42,-24,13],[48+19*k,24,12],
      [44,67,12],[44+13*k,88,12]],2,6,23)
  }
  const colors=[coral,pink,lemon,milk,cherry,lilac]
  blossom(m,[44,67,13],colors[i],25,5+i%3)
  for(const k of signs)m.at([40,-75,13],[0,0,.37*k],()=>petal(m,k<0?leaf:sky,53,8))
  m.disc(blueSteel,[87,0,0],4,216,12)
}

function guest(m:Workshop,p:Paint) {
  m.block(walnut,[0,45,0],[76,23,192],4)
  m.block(milk,[0,61,0],[76,19,188],7)
  m.block(p,[0,74,18],[73,11,137],4)
  m.bead(paper,[0,77,-69],[34,15,24],19,9)
  for(const j of signs) {
    const h=j<0?136:78
    for(const k of signs) {
      m.disc(teak,[31*k,h/2,91*j],6,h)
      m.bead(gilt,[31*k,h,91*j],9,13,7)
      if(j>0) {
        m.bead(p,[k*11,6,197],[10,6,22],15,8)
        m.bead(milk,[k*11,11,208],[9,8,11],16,7)
      }
    }
    m.rod(brass,[-31,h-9,91*j],[31,h-9,91*j],4)
    for(let i=-2;i<=2;i++)m.rod(boxwood,[11*i,43,j*91],[11*i,h-9,j*91],2.8)
  }
}

export const chapter11={
  descendants:[19,'White rats','Nibs’s Family Tree','Three descendants, just as Wendy promised. Nibs has seen to the tails.',7.6,b=>{
    b.base(leaf,711,450,'cushion')
    const m=b.m
    post(m,[0,257,-84],23,walnut)
    for(const k of signs) {
      m.disc(brass,[k*39,63,-66],9,6)
      m.at([k*39,66,-66],[0,0,-.955*k],()=>skeleton(m,206,41))
    }
    const tree=b.rock('A matter of ancestry',[0,257,-56],m=>{
      m.rod(teak,O,[0,254,0],18,6)
      for(const k of signs) {
        m.tube(walnut,[[0,36,0],[49*k,88,0],[126*k,76,0],[179*k,121,0]],[16,13,9,5],10,23)
        m.at([72*k,86,0],[0,0,-k*.451],()=>petal(m,leaf,105,26))
        m.at([0,182,0],[0,0,-k*.684],()=>petal(m,jade,102,23))
      }
      for(const [x,y] of [[-179,121],[0,247],[179,121]])disc(m,brass,[x,y,53],6,112)
      blossom(m,[0,0,18],cherry,31)
    },84,pi)
    const litter=[sky,cherry,jade].map((p,i)=>b.part(`Descendant ${i+1}`,[(i-1)*179,i===1?247:121,108],m=>{
      pivot(m,O)
      m.rod(brass,O,[0,-69,0],4)
      m.at([0,-82,0],[0,i===2?pi:0,0],()=>rat(m,p))
    },tree))
    return u=>{
      tree.rotation.z=.263*sin(tau*u)
      litter.forEach((g,i)=>g.rotation.z=-tree.rotation.z+.244*sin(tau*2*u+i)+.088*sin(tau*4*u))
    }
  }],

  hurray:[33,'I am in a story','A Capital Promotion','Tootles was quite resigned to being nobody. Now he is a capital letter.',7.2,b=>{
    b.base(damson,667,493)
    const m=b.m
    m.turn(teak,[0,60,0],[[0,125],[13,146],[23,114],[34,74],[72,58],[98,81]],39)
    for(const y of [81,146])m.hoop(gilt,[0,y,0],y===81?122:72,3)
    disc(m,walnut,[0,173,0],49,233)
    const left=b.rock('Once upon a time',[-56,172,0],m=>pages(m,-1),75,pi,-182)
    const right=b.part('Happily ever after',[56,172,0],m=>pages(m,1))
    const initial=b.part('T for Tootles',[0,224,0],m=>{
      const type:XY[]=[[-41,0],[41,0],[41,15],[17,18],[17,148],[68,148],[78,120],[93,120],
        [93,176],[-93,176],[-93,120],[-78,120],[-68,148],[-17,148],[-17,18],[-41,15]]
      plate(m,cherry,0,26,type)
      for(const k of signs)wire(m,gilt,13*k,type,2.5)
      m.disc(brass,[0,-47,0],9,94)
      m.at([0,86,16],O,()=>bow(m,48,lemon))
      star(m,[0,162,13],19)
    })
    return u=>{
      const open=stroke(u,.046,.322,.77,.961)
      left.rotation.z=-1.491*(1-open)
      right.rotation.z=-left.rotation.z
      initial.rotation.y=pi*.5*(1-stroke(u,.274,.425,.697,.783))
      initial.position.y=224+64*stroke(u,.311,.501,.537,.743)
    }
  }],

  future:[46,'London Station','The Up Train','Next stop, the nursery window. Passengers are requested to mind their wings.',8.1,b=>{
    b.base(sea,718,483)
    const m=b.m
    for(const k of signs) {
      post(m,[266*k,482,-44],24)
      m.tube(blueSteel,[[266*k,329,-44],[224*k,431,-44],[121*k,508,-44],[0,521,-44]],8,10,21)
      m.tube(rose,[[266*k,414,-44],[202*k,503,-44],[99*k,546,-44],[0,554,-44]],4,8,21)
      m.rod(gilt,[-299,87,112*k],[299,87,112*k],7)
      for(let i=0;i<8;i++)m.rod(brass,[i*31*k,524-i*i*1.67,-44],[i*31*k,552-i*i*1.45,-44],3)
    }
    for(let i=-6;i<=6;i++)m.block(teak,[i*46,73,0],[27,24,270],4)
    clock(m,[0,501,-32],66)
    m.at([0,501,-9],[0,0,.95],()=>pointer(m,36,cherry))
    const minute=b.part('Right on time',[0,501,-1],m=>pointer(m,50,blueSteel))
    const bags=b.rack('Flying luggage',[-24,257,45],trunk,'y',78,34,-184)
    const wings=signs.map(k=>b.part(`Checked wing ${k}`,[101*k,17,22],m=>{
      for(let j=-2;j<=2;j++)m.at(O,[0,0,.133*j],()=>petal(m,j%2?sky:milk,116-j*j*12,13,8))
      pivot(m,O,13)
    },bags))
    return u=>{
      const up=stroke(u,.224,.591,.773,.985)
      minute.rotation.z=-tau*ease(u,.028,.236)
      bags.position.y=179+156*up
      wings.forEach((g,i)=>g.rotation.z=-signs[i]*(1.75-.63*up+.395*sin(tau*7*u)*stroke(u,.146,.232,.768,.97)))
    }
  }],

  groan:[57,'kind of pain','A Pain Elsewhere','The needle passes the stomach without hesitation. At the heart it begins to tremble.',7.8,b=>{
    b.base(plum,581,439,'cushion')
    const m=b.m
    for(const k of signs)post(m,[k*113,193,-29],23,walnut)
    disc(m,ebony,[0,312,0],216,59,66)
    disc(m,paper,[0,312,31],199,7,63)
    for(const r of [181,198,209])bezel(m,brass,[0,312,34],r,r===198?5:3,62)
    for(let i=-20;i<=20;i++)m.at([0,312,35],[0,0,i*pi/36],()=>{
      m.rod(i%4?ink:cherry,[0,i%4?166:155,0],[0,176,0],i%4?1.3:2.8)
    })
    // A currant bun marks the more usual kind of pain.
    m.at([-97,317,34],O,()=>{
      m.bead(boxwood,O,[43,36,21],27,12)
      for(let j=0;j<12;j++)m.bead(walnut,[29*cos(2.4*j),23*sin(2.4*j),14],4)
      for(const k of signs)m.tube(milk,[[-33,k*18,9],[0,0,21],[33,-18*k,9]],3,7,13)
    })
    const hands=signs.map(k=>b.part(`A catch ${k}`,[95,324,40],m=>halfHeart(m,k)))
    const needle=b.rock('Where is it?',[0,312,69],m=>{
      pointer(m,158,sea)
      bezel(m,gilt,[0,92,0],16,3)
      m.bead(coral,[0,-39,0],18,17,9)
    },85,pi)
    return u=>{
      const pain=stroke(u,.16,.432,.803,.942)
      const tremor=sin(tau*11*u)*stroke(u,.437,.488,.726,.803)
      needle.rotation.z=1.56-3.01*pain+.091*tremor
      hands.forEach((g,i)=>g.position.x=95+signs[i]*(13*stroke(u,.414,.537,.71,.88)+tremor))
    }
  }],

  barred:[61,'moons and moons and moons','Three Moons Late','The moons all came back. The little window had forgotten how to open.',10.5,b=>{
    b.base(ink,573,458)
    const m=b.m
    const frame=oval(419,511,27,8).map<XY>(([x,y])=>[x,y+320])
    const opening=oval(219,167,15).map<XY>(([x,y])=>[x,y+454])
    plate(m,walnut,14,29,frame,[opening])
    wire(m,brass,29,frame,4)
    wire(m,milk,30,opening,6)
    for(const k of signs) {
      m.rod(rose,[k*108,105,-13],[k*108,552,-13],6)
      m.block(teak,[k*147,455,43],[56,172,28],5)
      for(let i=0;i<11;i++)m.at([k*147,385+14*i,63],[.331,0,0],()=>m.block(leaf,O,[41,10,17],2))
      m.at([k*109,204,34],[0,0,-k*.216],()=>skeleton(m,123,28))
    }
    m.block(milk,[0,354,33],[283,22,71],6)
    const night=b.rock('Moons away',[0,299,-86],m=>{
      disc(m,ink,O,216,15,56)
      bezel(m,gilt,[0,0,8],210,3,54)
      radial(3,(a,i)=>m.at(O,[0,0,a],()=>{
        m.at([0,155,10],O,()=>moon(m,i))
        star(m,[64,141,9],13)
        star(m,[-67,178,9],9)
      }))
    },83,pi,-172)
    // The bars run behind the wall. The sill masks the lower traverse
    // while the last moon rises, and the child only sees the grille.
    const bars=b.part('A remembered window',[0,260,-12],m=>{
      for(let i=-2;i<=2;i++) {
        m.rod(blueSteel,[i*43,-112,0],[i*43,108,0],5)
        m.bead(brass,[i*43,0,0],[10,18,10],16,9)
      }
      for(const y of [-93,49,97])m.rod(blueSteel,[-106,y,0],[106,y,0],5)
    })
    return u=>{
      night.rotation.z=-tau*(ease(u,.141,.29)+ease(u,.43,.571)+ease(u,.799,.941))/3
      bars.position.y=253+201*stroke(u,.571,.659,.844,.992)
    }
  }],

  arrangements:[71,'pass the nuts','An Easy Thing to Pass','The dish goes across quite coolly. One small nut gives the whole secret away.',7.6,b=>{
    b.base(walnut,741,488,'cushion')
    const m=b.m
    for(const k of signs) {
      m.block(teak,[0,83,77*k],[579,46,56],7)
      m.rod(brass,[-297,108,77*k],[297,108,77*k],5)
    }
    const dish=b.rack('With perfect indifference',[0,180,0],m=>{
      m.turn(jade,O,[[-67,113],[-57,115],[-50,86],[-41,68],[-21,132],[9,172],[15,166],
        [-9,121],[-15,79]],46,.77)
      for(const [y,r] of [[-59,113],[7,171],[14,166]])m.outline(gilt,[0,y,0],ring(r,48,.77*r),3)
      for(let i=-3;i<=3;i++) {
        const a=i*.42
        m.at([115*sin(a),17,-79*cos(a)],[.75,a,.43*a],()=>{
          if(i===-2 || i===1)acorn(m,19)
          else {
            m.flutes(teak,O,11,[[-24,6,0],[-15,17,3],[4,20,3],[11,14,1],[19,2,0]],.11)
            m.bead(boxwood,[0,-19,0],[14,8,14],16,8)
            m.bead(walnut,[0,19,0],3)
          }
        })
      }
    },'x',130,35,-174)
    const halves=signs.map(k=>b.part(`Walnut ${k}`,[0,2,37],m=>shell(m,k),dish))
    const secret=b.part('Very much indeed',[0,46,37],m=>{
      m.rod(brass,[0,-109,0],O,4)
      heart(m,O,33)
    },dish)
    return u=>{
      dish.position.x=-130+260*stroke(u,.011,.361,.717,.979)
      halves.forEach((g,i)=>g.rotation.z=-signs[i]*1.18*stroke(u,.302,.455,.634,.764))
      secret.position.y=54+74*stroke(u,.398,.526,.598,.69)
    }
  }],

  defender:[84,'his sun was at noon','One Minute at Noon','For one splendid minute even the sundial stands to attention for Tootles.',8.5,b=>{
    b.base(lemon,711,475,'oval')
    const m=b.m
    const day=b.rock('His own meridian',[0,343,-68],m=>{
      m.rod(rose,O,[0,183,0],6)
      disc(m,lemon,[0,183,0],54,22,32)
      bezel(m,gilt,[0,183,12],51,4)
      radial(16,(a,i)=>m.at([0,183,0],[0,0,a],()=>{
        m.rod(i%2?lemon:coral,[0,52,0],[0,i%2?77:91,0],7,.7,11)
        m.bead(gilt,[0,52,10],4)
      }))
      for(const k of signs)jewel(m,[19*k,195,12],6,ink)
      m.tube(rose,[[-17,175,13],[0,165,13],[17,175,13]],3,7,17)
    },77,pi,-166)
    const horizon:XY[]=[[-301,63],[-301,199],[-219,246],[-169,231],[-88,257],[0,281],[114,229],[233,247],[301,208],[301,63]]
    plate(m,jade,0,36,horizon)
    wire(m,gilt,18,horizon,3)
    for(let i=-6;i<=6;i++)m.at([0,192,24],[0,0,.154*i],()=>{
      m.rod(gilt,[0,64,0],[0,105,0],2)
      m.bead(i===0?cherry:milk,[0,108,0],6)
    })
    for(const k of signs)m.at([167*k,92,18],[0,0,-k*.32],()=>skeleton(m,129,26))
    const blade=b.part('The upright hanger',[0,241,57],m=>{
      disc(m,brass,[0,0,-21],9,48)
      hanger(m)
    })
    return u=>{
      const noon=stroke(u,.252,.433,.644,.774)
      day.rotation.z=pi*(1-ease(u,.035,.433)-ease(u,.644,.971))
      blade.rotation.z=1.27*(1-noon)+.043*sin(4*tau*u)*(1-noon)
    }
  }],

  courier:[88,'knock twice','Second Post','The first knock wakes the luggage. The second wakes the fairy who was never asleep.',6.8,b=>{
    b.base(sky,688,454)
    const m=b.m
    m.at([108,67,34],O,()=>luggage(m))
    m.turn(walnut,[-145,60,0],[[0,79],[14,84],[30,37],[112,18],[136,27],[143,66]],34)
    m.turn(brass,[-145,203,0],[[0,87],[11,91],[21,82],[48,76],[69,61],[88,41],[92,8]],32)
    for(const [y,r] of [[79,69],[202,85],[220,87]])m.hoop(gilt,[-145,y,0],r,4,31)
    m.disc(cherry,[-145,302,0],21,14)
    const hammer=b.rock('Twice before an answer',[-267,327,0],m=>{
      m.rod(teak,O,[122,0,0],10,6)
      m.bead(rose,[122,0,0],18,23,12)
      pivot(m,O)
    },64,pi/2)
    const lid=b.part('Awake at the first knock',[108,228,-42],m=>{
      m.block(jade,[0,12,76],[228,24,162],8,19)
      m.outline(gilt,[0,19,76],oval(226,164,18),2)
      for(const k of signs)m.block(walnut,[k*68,26,76],[22,6,154],2)
      m.tube(rose,[[-44,21,77],[-39,48,77],[39,48,77],[44,21,77]],7,8,21)
    })
    const spring=b.part('Express delivery',[108,92,52],m=>coil(m,O,23,331,12,3.6))
    const courier=b.part('The reluctant guide',[108,144,52],m=>{
      star(m,O,51,lemon,7)
      for(const k of signs)m.at([37*k,13,0],[0,0,-k*.93],()=>petal(m,paper,59,17))
      m.block(milk,[0,-43,13],[57,31,9],3)
      for(const k of signs)m.rod(rose,[k*28,-29,18],[0,-45,18],1.4)
      jewel(m,[0,-46,19],5)
    })
    return u=>{
      const first=stroke(u,.066,.15,.166,.226),second=stroke(u,.274,.358,.374,.446)
      hammer.rotation.z=.76*(1-first-second)
      const up=stroke(u,.444,.581,.733,.826)
      lid.rotation.x=-.17*stroke(u,.148,.189,.223,.282)-1.63*stroke(u,.353,.451,.832,.966)
      courier.position.y=157+266*up
      courier.rotation.z=.217*sin(tau*5*u)*up
      spring.scale.y=(courier.position.y-92)/331
    }
  }],

  invitation:[100,'behind the screens','First Thursdays','Not a bed in sight. How does the hostess account for six pairs of slippers?',8,b=>{
    b.base(jade,691,499)
    const m=b.m
    const quilts=[cherry,lemon,sea,leaf,plum,coral]
    quilts.forEach((p,i)=>m.at([(i-2.5)*82,60,-21],O,()=>guest(m,p)))
    const leaves=[b.table('First Thursday',[-262,237,123],m=>screen(m,0),43,0)]
    for(let i=1;i<6;i++)leaves.push(b.part(`Folding screen ${i+1}`,[87,0,0],m=>screen(m,i),leaves[i-1]))
    return u=>{
      // The leaves are pinned edge to edge. The angle at each return
      // is twice the opening angle at the first, windable post.
      const a=1.32-1.21*stroke(u,.136,.458,.715,.939)
      leaves.forEach((g,i)=>g.rotation.y=i===0?-a:i%2?2*a:-2*a)
    }
  }],

  medicine:[103,'counted the drops','A Dose of Arithmetic','Count the drops very carefully. Otherwise it tastes exactly like water.',8.8,b=>{
    b.base(sea,643,450,'cushion')
    const m=b.m
    const x=-124
    post(m,[x,394,-101],22,walnut)
    disc(m,brass,[x,393,-57],12,113)
    m.turn(jade,[x,255,0],[[0,11],[12,13],[17,21],[47,23],[66,51],[81,67],
      [161,66],[177,71],[191,67],[199,54],[191,49],[142,49,.34]],34,1,false)
    for(const [y,r] of [[269,16],[302,24],[339,68],[442,70]])m.hoop(gilt,[x,y,0],r,3)
    for(let j=0;j<8;j++)m.rod(milk,[x-15,349+9*j,66],[x+(j%2?3:15),349+9*j,66],1.6)
    m.at([x,60,0],O,()=>{
      m.turn(paper,O,[[0,57],[5,64],[10,48],[44,52],[88,68],[91,61],[21,45]],37)
      m.hoop(gilt,[0,88,0],67,3,36)
      m.disc(sky,[0,51,0],51,6,32)
    })
    const plunger=b.rack('The dispenser',[x,477,0],m=>{
      m.disc(blueSteel,[0,-28,0],19,113,27)
      m.turn(cherry,O,[[0,38],[7,43],[24,35],[49,46],[69,41],[87,12]],32)
      for(const y of [4,11])m.hoop(brass,[0,y,0],42,3)
    },'y',19,36)
    const water=b.part('Only water',[x,242,0],m=>drop(m,14))
    for(const a of [31,242])post(m,[a,429,0],16)
    const beads=sequence(4,i=>{
      const y=152+i*75
      m.rod(brass,[31,y,0],[243,y,0],6)
      return b.part(`Count ${i+1}`,[83,y,0],m=>{
        m.at(O,[0,0,pi/2],()=>{
          m.bead(i%2?sky:sea,O,[29,23,29],23,12)
          m.hoop(gilt,O,29,2.5,26)
        })
      })
    })
    return u=>{
      const t=u*5
      let press=0
      beads.forEach((g,i)=>{
        press+=stroke(t-i,.03,.246,.497,.738)
        g.position.x=78+119*stroke(t,i+.49,i+.791,4.19,4.88)
      })
      plunger.position.y=496-38*press
      const fall=t<4?t%1:0
      water.position.y=252-143*stroke(fall,.208,.51,.699,.985)
      water.scale.setScalar(.003+.997*stroke(fall,.093,.235,.447,.57))
    }
  }],

  parting:[120,'prefer a thimble','The Awkward Pause','The handshake arrives punctually. The thimble has missed its chance.',7.9,b=>{
    b.base(coral,714,477)
    const m=b.m
    for(const k of signs) {
      post(m,[254*k,276,9],21,teak)
      m.rod(brass,[k*271,276,9],[k*128,276,9],10)
      m.rod(walnut,[k*254,282,9],[k*129,501,-39],8)
      m.bead(brass,[k*129,501,-39],14,18,8)
    }
    m.rod(rose,[-129,501,-39],[129,501,-39],7)
    const sleeve=(m:Workshop,k:number)=>{
      m.at(O,[0,0,k*pi/2],()=>{
        m.turn(k>0?sky:leaf,O,[[-95,42],[-91,48],[-19,34],[-12,43],[0,42]],27,.83)
        for(const h of [-87,-23,-9])m.outline(gilt,[0,h,0],ring(h===-87?46:39,26,h===-87?37:32),2)
        glove(m,k>0?paper:boxwood,k)
      })
    }
    const a=b.rack('Offered instead',[-163,276,-5],m=>sleeve(m,-1),'x',63,38)
    const bide=b.part('Taken',[163,276,23],m=>sleeve(m,1))
    const kiss=b.part('Unasked for',[0,306,34],m=>{
      thimble(m,34)
      m.at([0,46,31],O,()=>heart(m,O,13))
      bezel(m,rose,[0,85,0],8,3)
    })
    const chain=b.part('Still waiting',[0,501,-39],m=>{
      m.tube(brass,[[0,0,0],[0,-35,59],[0,-111,73]],3,12,28,false,14)
    })
    return u=>{
      const offered=stroke(u,.293,.518,.624,.784)
      const bob=5*sin(tau*6*u)*offered
      a.position.x=-226+126*offered
      bide.position.x=-a.position.x
      bide.position.y=276+bob
      kiss.position.y=257+141*stroke(u,.174,.327,.747,.965)
      chain.scale.y=(501-kiss.position.y-85)/111
    }
  }],

  clang:[128,'All arms were extended','A Sudden North','One clash of steel. Every compass in the room points to the same boy.',6.3,b=>{
    b.base(ink,624,463,'cushion')
    const m=b.m
    disc(m,walnut,[0,316,-24],236,43,73)
    for(const r of [219,234])bezel(m,gilt,[0,316,0],r,3.7,67)
    for(const k of signs)post(m,[103*k,138,-46],24)
    const needles=sequence(8,i=>{
      const a=tau*i/8,x=161*sin(a),y=316+161*cos(a)
      disc(m,paper,[x,y,7],54,23,34)
      bezel(m,brass,[x,y,19],53,4)
      radial(16,(t,j)=>m.at([x,y,19],[0,0,t],()=>{
        m.rod(j%4?rose:ink,[0,j%4?41:33,0],[0,48,0],j%4?1.1:2)
      }))
      return b.part(`An appeal ${i+1}`,[x,y,28],m=>{
        for(const k of signs)plate(m,k>0?cherry:sea,0,5,[[0,46*k],[-9,0],[9,0]])
        jewel(m,[0,0,3],8)
      })
    })
    const north=b.rock('A new pole',[0,316,40],m=>{
      bezel(m,jade,O,92,8)
      for(let i=-2;i<=2;i++) {
        const h=103+i*16
        m.turn(boxwood,[i*22,51-h,0],[[0,9],[h-8,10],[h,11],[h,7],[h-13,7,.43]],16,1,false)
      }
      for(const h of [5,27])m.rod(brass,[-57,h,9],[57,h,9],4)
      jewel(m,[0,6,12],14,cherry)
    },97,.61,-155)
    return u=>{
      const clang=stroke(u,.221,.319,.744,.987)
      north.rotation.z=.34*sin(2*tau*u)*(1-clang)
      needles.forEach((needle,i)=>{
        const a=pi-i*tau/8
        needle.rotation.z=a+(1-clang)*(2.32*sin(tau*u+i*2.31)+1.62)+.113*stroke(u,.311,.351,.362,.497)
      })
    }
  }],
} satisfies Drawer
