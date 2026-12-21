import {
  O, bezel, blueSteel, boxwood, brass, cherry, cos, damson, disc, ebony, gilt, ink, jade, jewel,
  leaf, lemon, milk, nickel, oval, paper, pi, pink, plate, plum, post, radial, rose, screw, sea,
  signs, sin, stroke, tau, teak, umber, walnut, type Drawer, type P, type Workshop, type XY,
} from './bench'
import { heart, petal, skeleton, star } from './notions'
import { crag, crook, horn, pivot } from './tide-parts'

function coyote(m:Workshop) {
  m.bead(teak,O,[86,79,73],34,17)
  m.tube(boxwood,[[21,3,0],[82,11,0],[111,10,0],[164,4,0]],[53,36,27,17],21,34)
  m.bead(ink,[164,7,0],[21,18,24],23,12)
  m.tube(ebony,[[39,-33,0],[104,-18,0],[167,-9,0]],[20,19,11],13,19)
  for(const k of signs)m.at([0,0,55*k],[0,k<0?pi:0,0],()=>{
    // High, pricked ears and a white-edged brush of cheek hair.
    const ear:XY[]=[[-59,38],[-77,151],[-70,157],[6,63]]
    plate(m,walnut,0,16,ear.map(([x,y])=>[x*k,y]))
    plate(m,boxwood,10,4,[[-54*k,52],[-67*k,133],[-7*k,63]])
    for(let i=0;i<6;i++)m.tube(i%2?milk:boxwood,[[0,-8*i,8],[-42*k,-8*i-4,6],
      [(-96+6*i)*k,-14*i,-17]],[13,14,1],8,12)
    m.at([39*k,26,7],[0,k*.47,.17*k],()=>{
      m.bead(ebony,O,[21,13,8],21,10)
      jewel(m,[3*k,1,6],9,lemon)
      m.bead(ink,[4*k,1,13],[3,6,2],12,7)
      m.tube(paper,[[-23*k,17,1],[0,23,4],[16*k,15,0]],[3,7,1],7,11)
    })
    for(let i=-1;i<=1;i++)m.rod(nickel,[126*k,1+i*7,-34],[159*k,12*i,8],1,.34)
  })
}

function envelope(m:Workshop) {
  m.block(milk,O,[214,9,154],2)
  for(const k of signs) {
    m.rod(boxwood,[106*k,5,74],[0,5,-6],1.6)
    m.rod(boxwood,[106*k,5,-74],[0,5,29],1.6)
    m.rod(rose,[106*k,-6,75],[106*k,-6,-75],1.2)
  }
  m.face(paper,[0,6,0],[[0,31],[105,-76],[-105,-76]])
  m.disc(cherry,[0,9,26],25,9,26)
  m.hoop(rose,[0,13,26],23,2)
  m.at([0,15,26],[-pi/2,0,0],()=>star(m,O,16))
  m.at([-79,5,0],[0,pi/2,0],()=>bezel(m,brass,[0,29,0],30,5))
}

/** The pillar box faces left. A real gap, not a painted mouth, between
 * the hood and the foot. Its two side columns leave the letter a clear run. */
function pillar(m:Workshop) {
  m.turn(ink,O,[[0,122],[9,127],[22,114],[101,99],[112,101]],42)
  m.turn(cherry,O,[[108,96],[115,105],[127,96],[220,96],[235,106],[244,106]],44)
  for(const k of signs) {
    m.block(cherry,[89*k,264,0],[21,52,105],5)
    m.hoop(brass,[0,k<0?243:285,0],106,3,41)
  }
  m.turn(cherry,O,[[285,108],[314,107],[328,129],[339,132],[349,119],[369,87],[383,35],[395,13]],46)
  m.bead(gilt,[0,402,0],15,21,11)
  for(const [y,r] of [[27,114],[110,101],[127,96],[221,97],[318,114],[339,133]])
    m.hoop(rose,[0,y,0],r,3.6,44)
  radial(22,a=>m.at(O,[0,a,0],()=>{
    m.rod(brass,[0,343,121],[0,375,56],3,1)
    m.bead(umber,[0,111,104],5)
  }))
  m.at([0,178,95],O,()=>{
    m.block(ink,O,[102,79,14],4)
    m.block(milk,[0,0,8],[91,68,5],2)
    for(let i=-2;i<=2;i++)m.rod(i===2?cherry:ink,[-31,11*i,11],[30-i*4,11*i,11],1.6)
    for(const k of signs)screw(m,[40*k,29,11],3.5)
  })
}

function lion(m:Workshop) {
  m.bead(walnut,O,[144,143,77],32,16)
  radial(25,(a,i)=>m.at(O,[0,0,a],()=>{
    const r=138+9*cos(a*8)
    m.bead(i%2?teak:umber,[0,107,40],[23,r-84,32],16,10)
    m.tube(i%2?brass:boxwood,[[-2,66,69],[9,106,74],[4,r,64],[-5,r+17,45]],
      [4,6,3,.32],7,12)
  }))
  m.bead(boxwood,O,[100,106,74],34,15)
  for(const k of signs) {
    m.bead(teak,[73*k,75,53],[32,35,17],21,12)
    m.bead(pink,[77*k,76,63],[19,21,12],16,9)
    m.bead(milk,[31*k,-8,78],[44,36,41],23,13)
    for(let j=-1;j<=1;j++)m.tube(nickel,[[44*k,-8,114],[73*k,j*9-10,113],[119*k,j*22-8,98]],1.45,6,10)
    m.at([37*k,47,65],[0,.33*k,-.22*k],()=>{
      m.bead(paper,O,[21,17,11],20,10)
      jewel(m,[0,1,9],12,jade)
      m.bead(ink,[0,-3,17],[6,8,3],15,8)
      m.tube(ebony,[[-27*k,13,0],[0,21,4],[29*k,21,-1]],[3,8,1],8,13)
    })
    m.tube(ebony,[[0,-10,114],[19*k,-28,117],[46*k,-31,105]],[4,3,1],7,13)
  }
  m.bead(ink,[0,10,137],[26,19,16],23,12)
  m.bead(ebony,[0,8,113],[34,18,19],24,12)
  m.bead(milk,[0,-46,75],[36,21,18],21,10)
}

function sparrow(m:Workshop) {
  m.bead(paper,O,[32,21,21],23,11)
  m.bead(walnut,[-4,7,0],[33,17,20],21,10)
  m.bead(teak,[23,18,0],18,18,10)
  m.rod(brass,[33,16,0],[54,15,0],9,1,12)
  m.at([-26,0,0],[0,0,-.31],()=>{
    for(let j=-2;j<=2;j++)m.bead(j%2?walnut:teak,[-21,0,j*4],[27,4,3],11,6)
  })
  for(const k of signs) {
    m.bead(milk,[27,19,k*14],[12,5,3],15,8)
    m.at([28,19,k*17],[0,k<0?pi:0,0],()=>jewel(m,O,4,ink))
    m.rod(brass,[0,-13,7*k],[3,-20,7*k],2)
    for(let j=-1;j<=1;j++)m.rod(brass,[3,-20,7*k],[13,-20,7*k+j*4],1)
  }
}

function listener(m:Workshop,k:number) {
  m.tube(rose,[[0,-13,0],[23*k,34,0],[73*k,63,0],[93*k,109,0],[84*k,143,0]],[12,15,12,11,9],12,28)
  m.at([84*k,138,0],[.36,0,k*.73],()=>horn(m,85,56,jade))
  m.at([60*k,64,0],[.35,0,-k*.91],()=>horn(m,104,51,brass))
  m.at([30*k,34,0],[0,0,-k*1.46],()=>petal(m,leaf,105,22,11))
  pivot(m,O,19,52)
}

function drum(m:Workshop) {
  m.turn(ebony,O,[[0,109],[8,118],[24,106],[47,69],[60,83]],39)
  m.turn(walnut,O,[[55,86],[64,126],[92,131],[161,144],[205,146],[217,141]],48)
  m.disc(paper,[0,218,0],141,8,54)
  for(const [y,r] of [[68,132],[196,152],[213,149]]) {
    m.hoop(umber,[0,y,0],r,6,49,9)
    for(const k of signs)m.hoop(gilt,[0,y+k*4,0],r+4,2,49)
  }
  radial(22,(a,i)=>m.at(O,[0,a,0],()=>{
    const p=[jade,sea,plum][i%3]
    for(const k of signs)m.tube(paper,[[0,197,153],[12*k,126,145],[18*k,68,131]],3,9,18,false,19)
    m.bead(p,[0,163,150],[9,16,6],14,8)
    m.bead(brass,[0,195,155],6)
    m.rod(rose,[-7,120,146],[7,120,146],5)
    m.rod(boxwood,[0,223,116],[0,223,130],2)
  }))
  m.hoop(teak,[0,222,0],111,1.3,44)
}

export const chapter12={
  hillock:[2,'better than the coyotes','An Ear for Music','The coyote has heard a very good imitation of himself. He goes home to practise.',7.4,b=>{
    b.base(leaf,713,472,'cushion')
    const m=b.m
    crag(m,[-139,60,0],153,173)
    for(const k of signs)m.at([-131+86*k,62,49],[0,0,-k*.566],()=>skeleton(m,168,38))
    const pupil=b.rock('The original singer',[-138,297,0],coyote,82,pi)
    const jaw=b.part('Trying the note',[46,-36,0],m=>{
      m.tube(boxwood,[O,[41,-9,0],[85,-3,0],[112,9,0]],[32,21,15,11],16,21)
      m.rod(pink,[25,0,0],[107,16,0],13,6,14)
      pivot(m,[0,0,28],10)
    },pupil)
    m.turn(teak,[188,60,0],[[0,75],[9,81],[18,72],[43,23],[106,12],[115,23]],27)
    m.tube(nickel,[[143,226,0],[152,186,0],[188,169,0],[224,186,0],[233,226,0]],12,13,24)
    for(const k of signs)m.at([188+45*k,226,0],O,()=>pivot(m,O))
    const forks=signs.map(k=>b.part(`A tuning fork · tine ${k}`,[188+45*k,226,0],m=>{
      m.turn(nickel,O,[[0,11],[146,12],[171,17],[191,16],[196,12]],18)
      m.hoop(gilt,[0,163,0],16,2.2)
      m.rod(brass,[0,195,0],[0,233,0],3)
      m.bead(ink,[0,245,0],[19,14,8],17,9)
      m.rod(ink,[17,245,0],[17,311,0],3)
      m.tube(ink,[[17,310,0],[31,295,0],[39,274,0]],[6,8,1],7,12)
    }))
    return u=>{
      const echo=stroke(u,.461,.628,.729,.92)
      const note=stroke(u,.036,.126,.255,.39)+echo
      pupil.rotation.z=.047+.794*echo-.13*stroke(u,.167,.3,.367,.493)
      jaw.rotation.z=-.394*echo
      forks.forEach((g,i)=>g.rotation.z=signs[i]*(.078*sin(tau*u*17)*note+.064*note))
    }
  }],

  surprise:[8,'proposed to follow a new method','Due Notice','The warning is written, folded and sealed. Posting it would have spoilt the surprise.',7.8,b=>{
    b.base(cherry,716,486)
    const m=b.m
    m.at([203,60,0],[0,-pi/2,0],()=>pillar(m))
    const warning=b.rack('Notice of surprise',[-118,324,0],envelope,'x',104,38,-183)
    // The socket follows the centre of the envelope's raised eye.
    // The iron arrives at the top of the eye before drawing it back.
    const hook=b.part('On second thoughts',[-79,124,0],m=>{
      crook(m,37)
      m.turn(damson,O,[[0,26],[9,31],[16,25],[78,33],[86,38]],27)
      for(const h of [6,12,72,79])m.hoop(gilt,[0,h,0],h<18?30:34,2)
    },warning)
    const flap=b.part('Nothing collected',[94,349,0],m=>{
      m.rod(rose,[0,0,-86],[0,0,86],5)
      m.block(brass,[0,-22,0],[8,43,161],3)
      for(let j=-3;j<=3;j++)m.rod(gilt,[-5,-13,j*18],[-5,-33,j*18],1.7)
    })
    return u=>{
      const near=stroke(u,.023,.432,.592,.888)
      warning.position.x=-222+208*near
      flap.rotation.z=1.28*stroke(u,.301,.403,.619,.728)
      hook.position.y=130+34*stroke(u,.451,.573,.814,.952)
    }
  }],

  silence:[12,'a lion in a cage','A Free Lodger','It is not the size of the sparrow. It is the way he comes and goes.',8.9,b=>{
    b.base(ink,621,506,'cushion')
    const m=b.m
    for(const y of [77,445]) {
      m.block(ebony,[0,y,13],[488,33,313],7,25)
      m.outline(gilt,[0,y,13],oval(489,315,26),3)
    }
    for(const k of signs) {
      for(let i=-4;i<=4;i++) {
        if(k>0 && i===0)continue
        m.rod(brass,[54*i,86,13+k*136],[54*i,435,13+k*136],5)
      }
      for(let j=-2;j<=2;j++)m.rod(rose,[k*224,76,13+46*j],[k*224,445,13+46*j],6)
      m.tube(gilt,[[k*208,456,10],[k*141,486,10],[k*32,519,10],[0,540,10]],7,9,23)
    }
    bezel(m,brass,[0,560,10],31,7)
    const king=b.rock('The prisoner',[0,261,-36],lion,85,.39,-190)
    // The gap is 98 mm wide. Fold the wings to go through the bars;
    // set the throw from the height of the lion's nose and the bird's toes.
    const reach=Math.hypot(125,10)
    m.rod(nickel,[-56,435,111],[56,435,111],8)
    const stay=b.part('Between the bars',[0,435,111],m=>{
      m.rod(blueSteel,O,[0,-reach,0],3)
      m.rod(gilt,[-26,0,0],[26,0,0],9)
    })
    const guest=b.part('Only visiting',[0,-reach,0],m=>sparrow(m),stay)
    const wings=signs.map(k=>b.part(`A quick wing ${k}`,[0,4,14*k],m=>{
      for(let j=-2;j<=2;j++)m.at(O,[0,.25*j,.72+.18*j],()=>{
        m.bead(j%2?teak:walnut,[0,22,0],[6,29,5],14,9)
        m.rod(brass,[0,4,5],[0,44,3],1)
      })
    },guest))
    return u=>{
      const perch=stroke(u,.077,.373,.635,.829)
      king.rotation.z=.24*sin(tau*u*3)*(1-perch)
      stay.rotation.x=-1.04+(1.04+Math.asin(10/reach))*perch
      guest.rotation.set(-stay.rotation.x,1.39,0)
      wings.forEach((g,i)=>g.rotation.x=signs[i]*(.11+.86*(1-perch)**3*(1+.51*sin(12*tau*u))))
    }
  }],

  signal:[15,'Which side had won','The Listening Tree','One question goes up the trunk. There is a pair of ears waiting at every fork.',7.3,b=>{
    b.base(jade,695,492,'cushion')
    const m=b.m
    m.turn(walnut,[0,60,-37],[[0,136],[24,97],[57,78],[176,50],[289,61],[351,44],[383,67]],34,.76)
    for(let i=-5;i<=5;i++)m.at([0,60,-37],[0,i*.515,0],()=>{
      m.tube(i%2?boxwood:teak,[[0,7,114],[12,42,74],[-8,128,45],[0,223,45],[11,299,53],[0,374,47]],
        [7,6,3,5],7,23)
    })
    for(const k of signs) {
      m.tube(teak,[[0,191,-37],[97*k,232,-37],[131*k,269,-37],[134*k,327,-37]],[55,33,21,27],14,22)
      disc(m,rose,[134*k,327,0],13,83)
      m.at([134*k,304,-45],[0,0,-k*1.07],()=>skeleton(m,137,36))
    }
    const ears=signs.map(k=>b.part(`Eavesdropping ${k}`,[134*k,327,45],m=>listener(m,k)))
    const ask=b.rack('Which side?',[0,305,131],m=>{
      const line:P[]=[[0,30,0],[1,55,0],[32,75,0],[42,108,0],[26,137,0],[-15,145,0],[-47,118,0]]
      m.tube(lemon,line,14,15,44)
      m.tube(gilt,line.map(([x,y])=>[x,y,14]),2,7,38)
      m.bead(cherry,[-47,118,0],17,19,9)
      m.bead(lemon,O,15,20,10)
      m.rod(brass,O,[0,38,0],3)
    },'y',92,37,-179)
    m.at([0,128,99],[.43,0,0],()=>{
      for(const k of signs)m.bead(damson,[0,26*k,0],[71,24,25],25,12)
      m.bead(ink,O,[68,18,17],21,11)
    })
    return u=>{
      const heard=stroke(u,.302,.583,.781,.944)
      ask.position.y=213+184*stroke(u,.036,.437,.66,.949)
      ears.forEach((g,i)=>g.rotation.z=signs[i]*(-.261+.79*heard+.046*sin(tau*4*u+i)))
    }
  }],

  drum:[19,'Twice Smee beat','The False Tattoo','The drum gives the right answer twice. It cannot say whose hand is on the stick.',7.1,b=>{
    b.base(ink,661,499)
    const m=b.m
    m.at([25,82,37],O,()=>drum(m))
    m.disc(walnut,[25,71,37],133,22,42)
    for(const k of signs) {
      post(m,[25+k*161,471,-114],18,teak)
      m.bead(gilt,[25+k*161,502,-114],17,19,10)
    }
    m.rod(rose,[-148,434,-114],[198,434,-114],7)
    const stick=b.rock('Two strokes and silence',[-213,328,37],m=>{
      m.rod(teak,[-59,0,0],[187,0,0],14,8,16)
      for(let j=0;j<9;j++)m.at([6*j-55,0,0],[0,0,pi/2],()=>m.hoop(ebony,O,14,2.5,19))
      pivot(m,O,18,32)
      m.bead(paper,[187,0,0],24,24,14)
      m.at([187,0,0],[0,0,pi/2],()=>m.hoop(rose,O,23,1,23))
    },78,pi/2,-190)
    const replies=signs.map(k=>b.part(`A black heart ${k}`,[25+72*k,434,-114],m=>{
      disc(m,brass,O,62,16,43)
      bezel(m,gilt,[0,0,9],55,2)
      star(m,[0,0,11],43,lemon,8)
      m.at([0,0,-11],[pi,0,0],()=>heart(m,O,45,ink))
    }))
    return u=>{
      const first=stroke(u,.082,.226,.24,.341),second=stroke(u,.388,.494,.51,.642)
      stick.rotation.z=.917*(1-first-second)
      replies.forEach((g,i)=>g.rotation.x=pi*stroke(u,.226+.268*i,.353+.268*i,.803,.973))
    }
  }],
} satisfies Drawer
