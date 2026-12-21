import {
  O, atan2, bezel, blueSteel, boxwood, brass, cherry, coral, cos, damson, disc, ease, ebony,
  gilt, ink, jade, jewel, leaf, lemon, milk, nickel, oval, paper, pi, pink, plate, plum, post,
  radial, ring, rose, screw, sea, sequence, signs, sin, sky, stroke, tau, teak, umber, walnut, wire,
  type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { acorn, blossom, coil, hat, heart, petal, scroll, shoe, skeleton, star } from './notions'
import { boss, knuckle } from './journey-parts'

function cap(m:Workshop,p:Paint) {
  m.turn(p,O,[[0,31],[5,36],[16,40],[28,34],[35,20],[38,0]],24,.93,false)
  m.bead(p,[0,2,23],[32,5,26],20,8)
  m.outline(gilt,[0,5,0],ring(36,30,34),1.6)
  radial(6,a=>m.at(O,[0,a,0],()=>{
    m.tube(brass,[[0,6,34],[0,20,37],[0,34,20],[0,39,0]],1.13,6,9)
  }))
  m.bead(brass,[0,39,0],6,12,6)
}

function bugle(m:Workshop) {
  m.at(O,[0,0,-pi/2],()=>{
    m.turn(brass,O,[[-15,27],[9,30],[14,18],[96,19],[146,29],[198,56],[220,90],[225,101],
      [232,102],[218,78],[195,47],[145,21],[87,11]],39,1,false)
    for(const [y,r] of [[7,30],[38,19],[106,21],[148,29],[228,101]])m.hoop(gilt,[0,y,0],r,4,41)
    radial(14,(a,i)=>m.at(O,[0,a,0],()=>{
      m.tube(i%2?rose:cherry,[[0,119,24],[0,157,34],[1,191,54],[3,219,87]],1.7,6,13)
    }))
    m.disc(ink,[0,129,0],17,1)
  })
  m.tube(rose,[[32,-14,0],[76,-41,0],[116,-35,0],[125,-65,0],[63,-81,0],[35,-59,0],
    [83,-9,0]],8,11,43)
  for(let i=0;i<3;i++) {
    const x=42+23*i
    m.turn(nickel,[x,0,0],[[-54,6],[-49,9],[26,10],[31,7],[34,4],[51,3],[52,9],[58,10]])
    m.hoop(gilt,[x,24,0],9,2)
  }
  boss(m,[0,0,30],18,cherry)
}

function arrow(m:Workshop) {
  m.rod(teak,[-116,0,0],[348,0,0],11)
  for(const x of [-110,-49,296,302,308,322])m.at([x,0,0],[0,0,pi/2],()=>m.hoop(brass,O,11,2))
  for(const k of signs)m.at([-84,0,0],[k<0?pi:0,0,0],()=>{
    for(let i=0;i<8;i++)m.at([i*10,0,0],[0,0,.54],()=>{
      m.bead(i%2?leaf:jade,[0,23,0],[7,20,5],13,7)
      m.rod(gilt,[0,5,4],[0,42,3],1.1)
    })
  })
  const point:XY[]=[[311,27],[324,0],[311,-27],[394,-5],[400,0],[394,5]]
  plate(m,nickel,0,11,point)
  for(const k of signs) {
    wire(m,brass,k*6,point,1.4)
    m.rod(blueSteel,[320,0,6*k],[394,0,6*k],5,1)
  }
  boss(m,[0,0,16],23,leaf)
}

function glove(m:Workshop) {
  m.turn(sky,O,[[-97,31],[-64,35],[-49,48],[-37,48],[-30,27]],26)
  for(const y of [-44,-49])m.hoop(brass,[0,y,0],48,2)
  radial(21,a=>m.bead(paper,[45*sin(a),-37,45*cos(a)],[7,9,7],11,5))
  m.bead(milk,[17,-21,0],[49,21,34],23,12)
  for(let i=0;i<4;i++) {
    const z=i*16-24,l=36-3*(i-1)**2
    m.bead(paper,[57,-10,z],[l,10,9],18,9)
    m.rod(gilt,[48,-4,z],[56+l,-9,z],1,.42)
  }
  m.tube(milk,[[-11,-26,17],[6,-19,33],[22,-13,40],[39,-10,43]],[17,13,11,8],12,18)
  blossom(m,[0,-63,36],pink,14,5)
}

function shield(m:Workshop) {
  for(let j=0;j<8;j++)m.at([0,-8-14*j,0],[0,j%2?pi/2:0,0],()=>wire(m,brass,0,oval(16,24,8),3))
  const shape:XY[]=[[0,-94],[-63,-116],[-119,-122],[-114,-220],[-96,-267],[-55,-316],[0,-353],
    [55,-316],[96,-267],[114,-220],[119,-122],[63,-116]]
  plate(m,blueSteel,0,23,shape)
  for(const k of signs) {
    wire(m,gilt,12*k,shape,4)
    for(let j=0;j<7;j++)screw(m,[k*103,-129-j*16,12],5)
    scroll(m,[k*88,-128,13],[k*54,-175,15],rose,4)
    m.at([k*15,-315,15],[0,0,-k*.62],()=>skeleton(m,123,16,brass))
  }
  m.at([0,-216,56],O,()=>acorn(m,48))
  bezel(m,brass,[0,-141,51],12,4)
  disc(m,gilt,[0,-133,33],6,48)
  jewel(m,[0,-327,15],11,cherry)
  boss(m,[0,0,12],16,coral)
}

function day(m:Workshop) {
  disc(m,brass,O,48,12,34)
  for(const k of signs)m.at([0,0,6*k],[0,k<0?pi:0,0],()=>{
    disc(m,k>0?ink:sky,O,44,3,32)
    bezel(m,gilt,O,45,2.5,32)
    if(k>0) {
      disc(m,milk,[-5,1,3],26,3)
      disc(m,ink,[6,8,6],23,4)
      star(m,[19,2,10],12,lemon)
    } else {
      m.bead(lemon,[0,0,3],[21,21,9],21,9)
      radial(12,a=>m.at(O,[0,0,a],()=>m.rod(gilt,[0,22,4],[0,38,4],4,.5)))
    }
  })
}

function armchair(m:Workshop) {
  for(const k of signs)for(const j of signs) {
    m.turn(walnut,[k*63,0,j*55],[[0,9],[4,11],[9,8],[19,7],[48,9],[57,13],[66,9],[78,12]],14)
    m.hoop(brass,[63*k,9,j*55],9,1.8,14)
  }
  m.block(teak,[0,71,0],[157,19,138],4)
  m.block(damson,[0,96,0],[139,35,121],14,27)
  m.outline(gilt,[0,99,0],oval(139,121,26,7),2.6)
  for(const k of signs) {
    m.tube(walnut,[[68*k,73,51],[68*k,123,59],[68*k,141,35],[68*k,139,-56]],9,10,17)
    m.rod(teak,[67*k,82,-59],[67*k,210,-73],8)
    jewel(m,[k*68,131,62],7)
  }
  m.at([0,110,-64],[-.11,0,0],()=>{
    m.block(cherry,[0,54,0],[122,113,20],9)
    for(let j=0;j<4;j++)for(let i=-1;i<=1;i++)m.bead(brass,[i*32+(j%2?8:-8),19+24*j,11],5)
    m.tube(teak,[[-69,95,0],[-34,114,0],[0,121,0],[34,114,0],[69,95,0]],10,11,21)
  })
}

// The left slope carries the ridge roll over the joint at (0, 492).
function halfHouse(m:Workshop,k:number) {
  for(const j of signs) {
    m.rod(walnut,[0,0,j*92],[0,255,j*92],10)
    m.rod(boxwood,[0,251,j*92],[-k*160,349,j*92],9)
  }
  for(let i=0;i<12;i++) {
    if(i>=5&&i<10) {
      for(const j of signs)m.block(cherry,[0,10+i*21,67*j],[16,19,44],2)
    } else m.block(i%2?cherry:coral,[0,10+i*21,0],[16,19,172],2)
  }
  m.rod(gilt,[0,102,0],[0,213,0],3)
  m.rod(gilt,[0,156,-54],[0,156,54],3)
  m.at([0,251,0],[0,0,-k*.55],()=>{
    for(let i=0;i<7;i++) {
      const x=-k*(12+26*i)
      m.block(i%2?jade:leaf,[x,4,0],[29,14,221],3,7)
      for(const j of signs)m.bead(brass,[x,5,j*110],4)
    }
  })
  if(k<0) {
    disc(m,teak,[163,355,0],14,232)
    boss(m,[163,355,116],13,leaf)
  }
  disc(m,brass,O,12,239)
  boss(m,[0,0,121],15,leaf)
}

function thermometer(m:Workshop,h:number) {
  m.turn(walnut,O,[[60,91],[69,94],[76,89],[85,59],[99,51],[107,28],[h-17,24],[h,32]],30)
  for(const y of [66,76])m.hoop(gilt,[0,y,0],90,2)
  const board=oval(110,h-102,38,10)
  m.at([0,(h+93)/2,29],O,()=>{
    plate(m,boxwood,0,18,board)
    wire(m,brass,9,board,3)
  })
  m.bead(cherry,[0,149,48],[32,33,28],26,13)
  bezel(m,rose,[0,149,63],31,4)
  m.block(milk,[0,267,43],[19,215,10],4)
  for(let j=0;j<20;j++) {
    const y=182+10*j
    for(const k of signs)m.rod(j%5?blueSteel:cherry,[13*k,y,39],[k*(j%5?23:37),y,39],j%5?1.35:2.4)
  }
}

function rosebud(m:Workshop) {
  m.bead(cherry,O,[38,38,29],26,13)
  for(let j=0;j<3;j++)radial(6-j,a=>m.at([0,0,18*j-19],[.12,0,a+.71*j],()=>{
    m.at(O,[.19+.21*j,0,0],()=>petal(m,[damson,cherry,pink][j],61-j*13,19-j*2,11))
  }))
  jewel(m,[0,0,36],12,lemon)
}

function leafBlind(m:Workshop,k:number) {
  knuckle(m,O,176,7)
  m.at([-68*k,0,0],O,()=>{
    const shape:XY[]=sequence(56,j=>{
      const a=j*tau/56
      return [57*sin(a)*(.94-.19*cos(2*a)),130*cos(a)]
    })
    plate(m,lemon,0,6,shape)
    wire(m,gilt,4,shape,2.4)
    for(const j of signs) {
      m.rod(rose,[0,-116,4*j],[0,124,4*j],3,1)
      for(const side of signs)for(let i=-3;i<=3;i++) {
        const y=28*i,w=side*63*cos(y/103)
        m.tube(brass,[[0,y-17,4*j],[w*.66,y,5*j],[w,y+16,j*4]],2,6,9)
      }
    }
    m.rod(teak,[0,-130,0],[68*k,-98,0],5)
    m.rod(teak,[0,130,0],[68*k,98,0],4)
  })
}

function sole(m:Workshop) {
  const cut=sequence<XY>(64,i=>{
    const a=tau*i/64
    return [sin(a)*(53-7*cos(a)+11*cos(3*a)),107*cos(a)-89]
  })
  plate(m,walnut,0,22,cut)
  wire(m,brass,11,cut,2.8)
  for(const [x,y] of cut)m.bead(boxwood,[.88*x,y*.93-6,11],2.4)
  const heel=oval(65,55,14).map<XY>(([x,y])=>[x,y-23])
  plate(m,ebony,15,9,heel)
  for(const k of signs)for(let j=0;j<4;j++)screw(m,[21*k,-10-9*j,20],3)
  for(let j=0;j<6;j++)for(const k of signs) {
    const y=-90-j*12
    m.rod(umber,[0,y-6,12],[k*(j<3?30:37),y+3,12],3)
  }
  m.at(O,[0,0,pi/2],()=>knuckle(m,O,126,10))
}

function cottage(m:Workshop) {
  const gable:XY[]=[[-148,-110],[-148,111],[0,210],[148,111],[148,-110]]
  plate(m,teak,0,159,gable)
  for(const j of signs)m.at([0,0,j*81],[0,j<0?pi:0,0],()=>{
    for(let i=0;i<10;i++)m.block(i%2?coral:cherry,[0,-100+i*22,0],[293,21,9],3)
    m.block(walnut,[0,-58,8],[57,101,12],3)
    jewel(m,[16,-63,16],6)
    heart(m,[0,144,4],26,pink)
    for(const k of signs) {
      m.block(lemon,[k*78,39,8],[77,72,10],2)
      m.rod(ink,[k*78,7,15],[k*78,74,15],4)
      for(const y of [0,39,78])m.block(boxwood,[k*78,y,16],[89,7,7],1.4)
      for(const x of [37,119])m.block(boxwood,[k*x,39,16],[7,84,7],1.4)
    }
  })
  for(const k of signs)m.at([0,208,0],[0,0,-k*.595],()=>{
    for(let i=0;i<8;i++) {
      m.block(i%2?leaf:jade,[k*(i*27+12),8,0],[29,17,224],3,8)
      m.bead(gilt,[k*(i*27+12),6,111],4)
    }
  })
  for(const k of signs) {
    const runner=sequence<P>(36,i=>[185*sin(i*.054-.945),-185*cos(i*.054-.945),k*107])
    m.tube(walnut,runner,11,12)
    m.tube(gilt,runner.map(([x,y,z])=>[x,y,z+k*11]),2)
    for(const i of [8,27])m.rod(brass,runner[i],[runner[i][0],-99,68*k],7)
  }
}

function moon(m:Workshop) {
  m.bead(lemon,O,[118,112,54],36,18)
  bezel(m,gilt,[0,0,0],114,6,51)
  m.tube(coral,[[72,3,34],[101,-5,16],[132,0,0],[150,0,0]],[21,15,11,14],14,19)
  m.bead(rose,[150,0,0],18,24,12)
  m.tube(ink,[[3,17,55],[26,8,51],[57,21,46]],4.7,8,12)
  for(let j=0;j<4;j++)m.rod(ink,[22+9*j,10+j*2,54],[27+10*j,1+j*2,55],2,1)
  m.tube(damson,[[29,-49,48],[54,-54,41],[68,-45,35]],3,7,12)
  m.tube(plum,[[-14,68,0],[-29,107,0],[-87,144,0],[-143,104,0],[-146,62,0]],[79,68,37,22,6],23,27)
  m.bead(paper,[-147,54,0],19,18,9)
  m.outline(milk,[-12,78,0],ring(85,37,64),10)
  for(let i=0;i<6;i++)star(m,[-69+20*i,96+i%2*11,60],8,lemon)
}

export const chapter6={
  victory:[7,'whipped off their caps','A Silence in Felt','Six caps know how to make a bow. The smallest has to try twice.',7.8,b=>{
    b.base(damson,699,462,'cushion')
    const m=b.m,heights=[373,329,282,282,329,373]
    heights.forEach((h,i)=>{
      const x=(i-2.5)*102
      m.turn(walnut,[x,60,22],[[0,42],[8,43],[16,32],[34,17],[h-98,11],[h-84,19],[h-69,14]],22)
      for(const y of [67,h-24])m.hoop(gilt,[x,y,22],y===67?42:18,2)
      m.bead(boxwood,[x,h,22],21,18,9)
    })
    const rail=b.rack('Off with the caps',[0,340,-76],m=>{
      m.block(rose,O,[540,18,15],3)
      heights.forEach((h,i)=>{
        const x=(i-2.5)*102
        m.tube(brass,[[x,0,0],[x,h-253,8],[x,h-253,70],[x,h-266,98]],4,8,16)
      })
    },'y',37,39,-161)
    const caps=[cherry,jade,sky,plum,leaf,leaf].map((p,i)=>
      b.part(`Felt ${i+1}`,[(i-2.5)*102,heights[i]-303,98],m=>cap(m,p),rail))
    caps[2].scale.setScalar(.91)
    m.turn(jade,[0,60,132],[[0,43],[9,46],[32,21],[56,31],[81,12],[88,17]],22)
    m.rod(leaf,[0,144,132],[0,189,132],4)
    blossom(m,[0,200,132],paper,43,8)
    return u=>{
      rail.position.y=303+74*stroke(u,.071,.263,.763,.973)
      caps.forEach((g,i)=>{
        const bow=i===2?stroke(u,.26,.332,.37,.449)+stroke(u,.462,.549,.644,.748):stroke(u,.25,.458,.632,.757)
        g.rotation.x=.886*bow
        g.position.z=98-37*sin(g.rotation.x)
        g.position.y=heights[i]-266-37*cos(g.rotation.x)
      })
    }
  }],

  salute:[22,'the cheers would not come','A Very Small Fanfare','The bellows gave it all the breath they had. Out came a sigh.',6.8,b=>{
    b.base(plum,710,465,'boat')
    const m=b.m
    for(const k of signs) {
      post(m,[-33,311,105*k],18)
      m.rod(nickel,[-34,317,105*k],[-275,317,105*k],6)
    }
    m.block(walnut,[-54,318,0],[24,227,195],9)
    disc(m,nickel,[-23,320,0],10,226)
    const press=b.rack('A deep breath',[-187,320,0],m=>{
      m.block(teak,O,[28,229,229],8,24)
      for(const j of signs)m.rod(gilt,[0,219/2,j*104],[0,-107,j*104],4)
      boss(m,[0,0,116],14,lemon)
    },'x',66,34,-166)
    const lungs=b.part('Nine pleats',[-66,320,0],m=>m.at(O,[0,0,pi/2],()=>{
      m.turn(damson,O,sequence(19,i=>[10*i,i%2?97:67]),33)
      for(let i=0;i<9;i++)m.hoop(brass,[0,10+20*i,0],96,2.4,33)
    }))
    const bell=b.part('The unspoken hurrah',[-23,320,0],bugle)
    const feather=b.part('A single breath',[225,97,0],m=>{
      petal(m,paper,107,16,8)
      for(let j=0;j<9;j++)for(const k of signs)m.rod(rose,[0,9+9*j,6],[k*14,24+9*j,6],1.1,.42)
    },bell)
    return u=>{
      const blow=stroke(u,.23,.475,.721,.94)
      press.position.x=-253+132*blow
      lungs.scale.x=(-press.position.x-80)/180
      bell.rotation.z=.19-.61*stroke(u,.351,.608,.759,.959)
      feather.rotation.z=-.08-.74*stroke(u,.238,.44,.487,.65)+.092*sin(6*tau*u)
    }
  }],

  arrow:[36,'Twice did Peter raise the arrow','The Staying Hand','Twice the arrow comes down. Each time a smaller hand has the last word.',8.1,b=>{
    b.base(leaf,716,464)
    const m=b.m
    m.turn(rose,[19,60,0],[[0,84],[9,87],[20,75],[40,48],[53,31],[151,22]],28)
    m.hoop(gilt,[19,69,0],87,3,32)
    const spring=b.part('A little courage',[19,105,0],m=>coil(m,O,41,100,6,4))
    const hand=b.part('A smaller hand',[19,253,0],glove)
    const shaft=b.rock('Twice raised',[-164,314,0],arrow,81,pi,-160)
    return u=>{
      shaft.rotation.z=.15+.55*stroke(u,.04,.202,.251,.393)-.15*stroke(u,.25,.393,.815,.971)+
        .72*stroke(u,.456,.568,.604,.746)
      // The flat of the arrow (11 mm below the axis) rests at Y=303.
      hand.position.y=251+52*stroke(u,.191,.366,.819,.984)
      spring.scale.y=(hand.position.y-196)/100
    }
  }],

  acorn:[43,'the kiss I gave her','The Smallest Armour','One button, worn over the heart, has done the work of a suit of armour.',8.4,b=>{
    b.base(cherry,694,456,'cushion')
    const m=b.m
    post(m,[0,294,-69],23)
    disc(m,walnut,[0,294,-52],124,38,46)
    bezel(m,gilt,[0,294,-30],117,6,54)
    disc(m,brass,[0,298,-21],11,27)
    m.at([0,294,-29],O,()=>{
      disc(m,plum,O,107,7,40)
      radial(24,(a,i)=>jewel(m,[97*sin(a),97*cos(a),3],6,i%2?pink:lemon))
    })
    const guard=b.rock('The kiss on its chain',[0,521,64],shield,74,pi,-160)
    const pulse=b.part('Still beating',[0,298,-7],m=>heart(m,O,80))
    return u=>{
      const swing=stroke(u,.15,.409,.63,.91)
      guard.rotation.z=.875*swing+.032*sin(5*tau*u)
      const beat=(1-cos(tau*8*u))*.5
      pulse.scale.setScalar(.89+.195*beat**4)
    }
  }],

  sentence:[49,'for a whole week','Forever, Revised','Forever used to be a very long time. Now it has a Sunday.',9.1,b=>{
    b.base(sky,638,474,'oval')
    const m=b.m
    disc(m,blueSteel,[0,337,0],9,174)
    disc(m,ink,[0,337,54],103,23,48)
    bezel(m,gilt,[0,337,68],98,4,40)
    m.tube(rose,sequence<P>(82,i=>{
      const a=i*tau/82
      return [74*sin(a),337+39*sin(2*a),76+7*cos(a)]
    }),7,11,0,true)
    const week=b.rock('Seven stops',[0,337,-79],m=>{
      for(const r of [178,205])bezel(m,brass,O,r,6,63)
      radial(7,a=>m.at(O,[0,0,-a],()=>{
        m.rod(brass,O,[0,206,0],6)
        disc(m,rose,[0,184,8],9,23)
        for(const k of signs)scroll(m,[0,136,0],[36*k,193,0],rose,3)
      }))
    },93,pi,-164)
    const days=sequence(7,i=>{
      const a=tau*(i+1)/7
      const fork=b.part(`Calendar fork ${i+1}`,[184*sin(a),184*cos(a),78],m=>{
        for(const k of signs)m.tube(brass,[[0,0,-60],[0,k*52,-60],[0,54*k,0],[0,44*k,0]],4,8)
      },week)
      return {fork,coin:b.part(`Day ${i+1}`,O,day,fork)}
    })
    return u=>{
      let steps=0
      for(let i=0;i<7;i++)steps+=ease(u,.05+.11*i,.106+.11*i)
      week.rotation.z=tau*steps/7
      days.forEach(({fork,coin},i)=>{
        fork.rotation.z=-week.rotation.z
        coin.rotation.y=pi*stroke(u,.109+.11*i,.16+.11*i,.883,.987)
      })
    }
  }],

  measure:[65,'measuring Wendy with his feet','Room by the Foot','Allow four feet for the house and one for a chair. Mind you don’t count the same foot twice.',8.2,b=>{
    b.base(lemon,728,451)
    const m=b.m
    m.block(boxwood,[0,82,0],[618,44,176],3,9)
    for(let i=-26;i<=26;i++) {
      const long=i%12===0
      m.rod(long?cherry:ink,[11*i,104,88],[11*i,long?67:i%3?94:84,88],long?2.7:1.1)
      if(long)m.rod(rose,[11*i,104,-82],[11*i,104,88],1.5)
    }
    for(const k of signs)post(m,[k*285,390,-80],15)
    m.rod(nickel,[-285,390,-80],[285,390,-80],6)
    const hinge=b.rack('The surveyor',[0,390,-80],m=>{
      disc(m,brass,[0,0,79],11,159)
      boss(m,[0,0,162],26,coral)
      m.rod(brass,O,[0,74,0],9)
      bezel(m,rose,[0,96,0],26,5)
    },'x',132,37,-159)
    const legs=signs.map(k=>{
      const sleeve=b.part(`Divider ${k}`,[0,0,80+38*k],m=>{
        m.turn(k<0?sea:jade,O,[[-155,18],[-146,21],[-138,14],[-42,19],[-15,12],[0,13]],20)
        for(const y of [-149,-144,-49])m.hoop(gilt,[0,y,0],19,3)
        for(let j=0;j<8;j++)m.rod(rose,[-5,-62-9*j,16],[6,-62-9*j,16],1.5)
      },hinge)
      const piston=b.part(`Ankle ${k}`,[0,-240,0],m=>{
        m.disc(nickel,[0,65,0],8,130)
        boss(m,[0,0,24],12,lemon)
      },sleeve)
      const foot=b.part(`Foot ${k}`,O,m=>shoe(m,[28,-42,0],127,k<0?cherry:ink),piston)
      return {sleeve,piston,foot}
    })
    return u=>{
      const a=stroke(u,.031,.255,.737,.973),d=stroke(u,.268,.479,.524,.72)
      hinge.position.x=-132+132*(a+d)
      legs.forEach(({sleeve,piston,foot},i)=>{
        const p=i?d:a
        const dx=-198+132*i+264*p-hinge.position.x,dy=244-64*sin(pi*p)
        sleeve.rotation.z=atan2(dx,dy)
        piston.position.y=-Math.hypot(dx,dy)
        foot.rotation.z=-sleeve.rotation.z
      })
    }
  }],

  builders:[77,'Chairs and a fender first','Furniture First','The chair is in. Do leave a door in case it wants to go out again.',8.9,b=>{
    b.base(jade,737,496,'cushion')
    const m=b.m
    m.block(walnut,[0,90,0],[373,60,329],7)
    for(let i=-4;i<=4;i++)m.block(i%2?teak:boxwood,[i*39,128,0],[38,16,303],2)
    // A pierced nursery fender with turned knobs on the front rail.
    for(const k of signs) {
      m.rod(rose,[-104,173+k*31,128],[104,173+k*31,128],5)
      m.rod(brass,[k*101,136,128],[k*101,220,128],6)
      m.bead(gilt,[k*101,219,128],11,17,9)
      disc(m,umber,[k*163,137,-136],15,43)
    }
    for(let i=-5;i<=5;i++) {
      m.rod(brass,[17*i,139,128],[17*i,207,128],3)
      m.bead(rose,[17*i,172,128],[7,13,7])
    }
    const chair=b.part('First the chair',[0,136,0],armchair)
    const left=b.rock('Then the walls',[-163,137,0],m=>halfHouse(m,-1),57,.68*pi,-176)
    const right=b.part('And the roof',[163,137,0],m=>halfHouse(m,1))
    return u=>{
      chair.position.z=-63+94*stroke(u,.015,.275,.84,.991)
      const angle=.57*(1-stroke(u,.291,.528,.646,.847))
      left.rotation.z=angle
      right.rotation.z=-angle
    }
  }],

  doctor:[91,'this has cured her','A Medical Degree','The temperature came down the moment the doctor gave the hat back.',7.5,b=>{
    b.base(cherry,667,467,'oval')
    const m=b.m,span=180*cos(pi/4),h=275+span
    m.at([-span,0,0],O,()=>thermometer(m,h))
    m.turn(walnut,[span,60,0],[[0,78],[8,82],[19,52],[34,42],[64,24],[h-118,17],[h-83,31],[h-60,36]],26)
    for(const [y,r] of [[68,82],[95,42],[h-27,29],[h-4,36]])m.hoop(brass,[span,y,0],r,3)
    const swing=b.rock('Transfer of qualifications',[0,275,-102],m=>{
      m.rod(rose,O,[0,180,0],12,8)
      disc(m,blueSteel,[0,180,51],7,109)
      boss(m,[0,0,11],23,cherry)
    },82,pi,-169)
    const topper=b.part('The entire medical faculty',[0,180,102],m=>hat(m,O,86),swing)
    const mercury=b.part('The glass thing',[-span,158,52],m=>{
      m.rod(cherry,O,[0,207,0],7)
      m.bead(coral,[0,206,0],7,12,7)
    })
    return u=>{
      const home=stroke(u,.276,.573,.778,.98)
      swing.rotation.z=pi*(.25-.5*home)
      topper.rotation.z=-swing.rotation.z
      mercury.scale.y=1-.79*stroke(u,.564,.688,.806,.985)
    }
  }],

  roses:[104,'roses peeping in','A Bud at the Sill','The roses were asked to peep in. One took it for an invitation to tea.',8.6,b=>{
    b.base(leaf,618,468,'cushion')
    const m=b.m
    for(const k of signs) {
      m.block(cherry,[k*166,273,0],[59,426,64],7)
      m.rod(gilt,[k*166,103,34],[k*166,452,34],5)
      for(let j=0;j<3;j++)blossom(m,[k*166,157+j*108,39],paper,16,5)
    }
    for(const y of [201,489])m.block(boxwood,[0,y,0],[457,26,99],5,12)
    for(const k of signs)m.at([k*58,505,0],[0,0,-k*.81],()=>skeleton(m,110,26))
    const leaves=signs.map(k=>b.part(`Yellow blind ${k}`,[k*137,345,36],m=>leafBlind(m,k)))
    const stalk=b.rack('Make-believe growth',[0,252,-65],m=>{
      m.turn(jade,O,[[-112,10],[-104,14],[-90,9],[-29,11],[0,8]],14)
      for(const k of signs)m.at([0,-56,0],[0,0,.98*k],()=>petal(m,leaf,89,19,12))
    },'y',55,38,-172)
    const bud=b.part('A very long peep',O,m=>m.rod(jade,O,[0,108,0],8,5),stalk)
    const flower=b.part('A face at the window',[0,108,0],rosebud,bud)
    return u=>{
      leaves.forEach((g,i)=>g.rotation.y=signs[i]*1.62*stroke(u,.066,.244,.802,.966))
      stalk.position.y=197+110*stroke(u,.102,.345,.748,.873)
      bud.rotation.x=1.03*stroke(u,.35,.499,.631,.77)
      bud.rotation.z=.24*sin(4*tau*u)
      flower.rotation.x=-1.18*bud.rotation.x
    }
  }],

  knocker:[113,'sole of his shoe','Sole of the House','The shoe was told to wait outside. It has been knocking ever since.',6.9,b=>{
    b.base(teak,576,456)
    const m=b.m
    for(let i=-3;i<=3;i++)m.block(i%2?cherry:damson,[44*i,241,0],[43,362,35],3)
    for(const k of signs) {
      m.block(walnut,[k*173,245,0],[34,370,69],4)
      for(const y of [113,341]) {
        m.block(blueSteel,[k*122,y,26],[67,26,9],4)
        screw(m,[k*118,y,31],8)
      }
      m.rod(brass,[k*61,366,12],[k*61,366,60],8)
    }
    m.block(boxwood,[0,425,0],[407,19,89],5,16)
    m.disc(walnut,[0,440,0],48,14)
    disc(m,brass,[0,191,33],38,32)
    bezel(m,gilt,[0,191,45],37,3)
    const knock=b.part('The only sole',[0,366,60],sole)
    const chimney=b.rock('A capital chimney',[0,447,0],m=>{
      m.turn(ink,O,[[0,88],[7,94],[13,91],[14,58],[48,51],[84,57],[91,59],[91,47],[0,46]],34,1,false)
      for(const y of [7,25,90])m.hoop(gilt,[0,y,0],y===7?92:57,2.5)
      boss(m,[0,24,56],13,coral)
    },64,pi,-165)
    const puff=b.part('Thank you',[0,61,0],m=>{
      for(const k of signs)m.tube(milk,sequence<P>(41,i=>[k*22*sin(i*.19),i*2.19,k*19*cos(i*.19)]),[9,7,3],9)
      heart(m,[0,89,0],22,pink)
    },chimney)
    return u=>{
      knock.rotation.x=-.956*(stroke(u,.082,.198,.235,.286)+stroke(u,.31,.389,.43,.492))
      chimney.rotation.z=.104*sin(6*tau*u)*stroke(u,.275,.337,.556,.733)
      puff.scale.y=.12+.88*stroke(u,.483,.68,.78,.969)
    }
  }],

  answer:[127,'Lovely, darling house','A Blush in Brick','At the word “darling” the house blushed all the way to its eaves.',7.5,b=>{
    b.base(coral,672,481,'boat')
    const m=b.m
    for(const k of signs) {
      m.block(teak,[0,72,107*k],[368,24,39],5)
      m.rod(gilt,[-179,87,107*k],[179,87,107*k],3)
    }
    const home=b.rock('A curtsey in brick',[0,286,0],cottage,82,pi,-171)
    const cheeks=signs.map(k=>b.part(`Blush ${k}`,[k*82,-44,116],m=>{
      disc(m,rose,[0,0,-15],6,37)
      blossom(m,O,pink,39,8)
    },home))
    const blinds=signs.map(k=>b.part(`Shy window ${k}`,[k*78,74,101],m=>{
      for(let j=0;j<6;j++)m.block(j%2?jade:leaf,[0,-6-11*j,0],[76,11,6],2)
      for(const j of signs)m.rod(gilt,[j*31,0,4],[j*31,-64,4],1.5)
    },home))
    return u=>{
      const blush=stroke(u,.23,.433,.649,.856)
      home.rotation.z=.24*sin(2*tau*u)*(.45+.55*blush)
      cheeks.forEach(g=>g.scale.set(.13+.87*blush,.13+.87*blush,1))
      blinds.forEach(g=>g.rotation.x=-1.48*(1-stroke(u,.267,.414,.51,.696)))
    }
  }],

  watch:[135,'tweaked Peter’s nose','A Toll in Kind','On the fairy road, one little tweak pays for the whole party.',8.2,b=>{
    b.base(ink,719,474)
    const m=b.m
    for(const k of signs) {
      post(m,[k*281,186,16],16)
      star(m,[k*281,216,16],23,sky)
    }
    m.rod(nickel,[-281,186,16],[281,186,16],7)
    const sleeper=b.rock('The sleeping moon',[-150,410,16],moon,77,.34,-184)
    const road=b.rack('On the way home',[0,186,16],m=>{
      m.rod(brass,[-101,0,0],[89,0,0],11)
      for(const k of signs) {
        m.rod(gilt,[k*84,0,0],[k*84,41,0],3)
        star(m,[k*84,43,0],21,k<0?pink:sky)
      }
      boss(m,[0,0,13],16,lemon)
    },'x',148,39,-101)
    const climb=b.part('Climb over',[0,0,0],m=>m.rod(brass,O,[0,100,0],4),road)
    const fairy=b.part('A tweak for passage',[0,70,0],m=>{
      star(m,O,35,lemon,6)
      m.bead(gilt,[0,35,0],4,14,8)
      for(const k of signs)m.at([k*12,0,0],[0,0,-k*1.06],()=>petal(m,milk,42,11,7))
    },road)
    return u=>{
      const tilt=sleeper.rotation.z=.34*stroke(u,.352,.414,.455,.518)
      const travel=-148+148*ease(u,.037,.259)+148*ease(u,.613,.845)-296*ease(u,.88,.998)
      // Follow the very tip of the brass nose, not just its vertical rise.
      road.position.x=travel+150*(cos(tilt)-1)
      fairy.position.y=51+116*stroke(u,.265,.344,.531,.602)+150*sin(tilt)
      climb.scale.y=fairy.position.y/100
    }
  }],
} satisfies Drawer
