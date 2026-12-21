import {
  O, atan2, bezel, blueSteel, boxwood, brass, cherry, coral, cos, damson, disc, ebony, front, gilt, ink,
  jade, jewel, leaf, lemon, milk, nickel, oval, paper, pi, pink, plate, plum, post, radial, ring,
  rose, screw, sea, sequence, signs, sin, sky, stroke, tau, teak, tone, umber, walnut, wave, wire,
  type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { blossom, bobbin, bow, coil, heart, nurse, petal, shoe, skeleton, spoked, star } from './notions'

function hansom(m:Workshop) {
  const coach:XY[]=[[-74,-32],[-92,68],[-97,168],[-83,176],[54,176],[68,42],[89,-32]]
  const window=oval(96,91,16,7).map<XY>(([x,y])=>[x-9,y+109])
  m.block(walnut,[0,-24,0],[173,23,127],5,12)
  m.block(ink,[-12,178,0],[207,18,159],6,17)
  m.outline(brass,[-12,174,0],oval(204,157,17,8),3)
  m.block(cherry,[-41,18,0],[62,24,114],8)
  m.block(walnut,[-77,59,0],[14,113,121],4)
  disc(m,blueSteel,O,8,196)
  for(const k of signs)m.at([0,0,k*63],O,()=>{
    plate(m,sea,0,9,coach,[window])
    wire(m,gilt,k*5,coach,2.8)
    wire(m,boxwood,k*5,window,3)
    m.rod(brass,[-9,64,0],[-9,154,0],2)
    m.tube(rose,[[82,-15,0],[97,24,0],[133,48,0],[184,52,28*k]],4,9,18)
    m.bead(gilt,[184,52,28*k],4)
    m.turn(brass,[65,63,0],[[0,8],[13,13],[25,9],[26,12],[56,14],[69,5],[74,2]],8)
    m.disc(lemon,[65,103,0],14,25,8)
  })
  // The flowers get a seat. The suitor gets a wheel.
  for(let i=-2;i<=2;i++)m.at([27,40,i*14],[0,0,.24*i],()=>{
    m.rod(leaf,O,[0,79,0],2.8)
    blossom(m,[0,79,0],i%2?pink:cherry,17)
  })
}

function drawer(m:Workshop,p:Paint) {
  m.block(walnut,[0,0,98],[368,90,16],3)
  m.block(p,[0,0,108],[344,74,10],4)
  m.block(teak,[0,-39,0],[357,9,192],2)
  m.block(teak,[0,0,-93],[353,82,10],2)
  for(const k of signs) {
    m.block(walnut,[k*173,0,0],[11,82,189],2)
    disc(m,brass,[k*119,0,114],16,5)
    bezel(m,gilt,[k*119,-7,132],12,2.6,21)
    disc(m,umber,[k*119,6,123],4,23)
    jewel(m,[k*119,5,135],6)
  }
  wire(m,gilt,113,oval(321,60,13),1.6)
}

function flamingo(m:Workshop) {
  m.bead(coral,O,[92,53,47],36,17)
  for(const k of signs)m.at([0,0,36*k],[0,k<0?pi:0,0],()=>{
    for(let j=0;j<10;j++)m.at([(22-j*4)*k,28-j*6,10*cos(j/7)],[0,0,k*(1.4+j*.054)],()=>{
      m.bead(j%2?pink:cherry,[0,35,0],[8,72-j*2,5],16,7)
      m.rod(gilt,[0,-2,5],[0,77,4],1.2,.3)
    })
    m.bead(pink,[18*k,9,9],[29,21,12],20,10)
  })
  m.tube(coral,[[58,1,0],[90,14,0],[104,51,0],[66,91,0],[68,126,0],[105,155,0]],
    [33,28,18,14,15,16],20,36)
  m.bead(pink,[127,157,0],[35,26,26],24,12)
  m.tube(ink,[[141,161,0],[165,162,0],[184,155,0],[193,128,0]],[15,13,10,1],15,15)
  m.rod(paper,[142,162,0],[168,161,0],16,13,13)
  for(const k of signs)m.at([136,163,25*k],[0,k<0?pi:0,0],()=>jewel(m,O,6,ink))
}

// A case of five quite literal types. The counters of the P and R are
// through holes, visible against the rules of the exercise book.
function type(m:Workshop,c:string) {
  const p=c==='P'?cherry:ink
  if(c==='P'||c==='R') {
    const edge:XY[]=[[-31,0],[-14,0],[-14,60],[14,60],[33,68],[41,88],[38,111],[21,125],[-31,125]]
    const hole=oval(37,36,12).map<XY>(([x,y])=>[x+4,y+92])
    plate(m,p,0,13,edge,[hole])
    wire(m,gilt,7,edge,1.8)
    wire(m,rose,7,hole,1.5)
    if(c==='R')m.rod(ink,[0,64,0],[39,0,0],10,13,12)
  } else {
    const x=c==='E'?-27:0
    m.block(p,[x,61,0],[20,122,12],2)
    for(const y of c==='E'?[7,63,118]:[118]) {
      m.block(p,[0,y,0],[y===63?53:76,16,13],1.6)
      m.rod(gilt,[-27,y,7],[26,y,7],1.2)
      for(const k of signs)m.bead(rose,[k*30,y,7],3.2)
    }
  }
  disc(m,brass,O,10,19)
  screw(m,[0,0,10],6)
}

export const chapter1={
  flower:[1,'another flower','The Two-Year Rose','At two it learned to open. Nobody taught it how to stop.',7.6,b=>{
    b.base(jade,526,486,'oval')
    const stalk=b.table('Growing season',[0,206,0],m=>{
      m.turn(jade,O,[[-24,64],[-17,82],[-10,77],[14,43],[35,27],[82,16],[109,31],[121,68]],48)
      for(const [y,r] of [[-15,80],[13,46],[75,17],[103,31],[119,67]])m.hoop(gilt,[0,y,0],r,3,36)
      radial(12,a=>m.at(O,[0,a,0],()=>m.tube(brass,[[0,-10,74],[0,38,27],[0,69,19],[0,97,23]],2,7,18)))
      for(const k of signs)m.at([k*16,48,0],[-.02,0,-k*1.47],()=>skeleton(m,149,35))
    },81,.67)
    const petals=sequence(9,i=>{
      const a=tau*i/9
      const hinge=b.part(`Sepal ${i+1}`,[55*sin(a),121,55*cos(a)],m=>{
        m.rod(rose,[-15,0,0],[15,0,0],5)
        petal(m,i%2?coral:cherry,162,41,19)
      },stalk)
      hinge.rotation.order='YXZ'
      hinge.rotation.y=a
      return hinge
    })
    const bud=b.part('Her hand to her heart',[0,121,0],m=>{
      m.disc(leaf,[0,-76,0],9,155)
      heart(m,O,49)
      m.at(O,[0,pi,0],()=>heart(m,[0,0,13],33,pink))
    },stalk)
    return u=>{
      stalk.rotation.y=tau*u
      petals.forEach((g,i)=>g.rotation.x=-.116+1.63*stroke(u,.03+i*.022,.39+i*.01,.72,.99))
      bud.position.y=158+86*stroke(u,.3,.54,.65,.84)
    }
  }],

  cab:[3,'took a cab','The Winning Fare','The other suitors brought roses. George brought exact change.',5.5,b=>{
    b.base(plum,727,469,'cushion')
    const m=b.m
    for(const k of signs) {
      m.block(teak,[0,79,89*k],[646,37,48],6,13)
      m.rod(blueSteel,[-321,100,89*k],[321,100,89*k],5)
    }
    // A tiny iron front gate and a spring-loaded brass knocker.
    for(const x of [246,313]) {
      post(m,[x,420,53],18)
      m.bead(brass,[x,443,53],[19,33,18],19,11)
    }
    for(let i=0;i<7;i++)m.rod(ebony,[260,133+42*i,53],[304,133+42*i,53],10,10)
    heart(m,[280,331,76],42)
    const bell=b.part('A single ring',[279,321,91],m=>{
      bezel(m,brass,[0,-35,0],34,5)
      m.bead(gilt,[0,-69,0],12)
    })
    const cab=b.rack('The short cut',[-41,200,0],hansom,'x',120,38)
    const wheels=signs.map(k=>b.part(`Rubber tyre ${k}`,[0,0,89*k],m=>spoked(m,95,sea),cab))
    return u=>{
      const x=240*stroke(u,.05,.448,.687,.984)
      cab.position.x=-161+x
      wheels.forEach(g=>g.rotation.z=-x/95)
      bell.rotation.x=-.94*stroke(u,.448,.506,.54,.61)
    }
  }],

  accounts:[9,'dot and carry child','A Sum in Arms','The seven will carry itself. This last little figure prefers to be rocked.',8.2,b=>{
    b.base(cherry,653,439)
    const m=b.m
    for(const k of signs) {
      post(m,[266*k,492,30],26,walnut)
      m.bead(brass,[266*k,536,30],25,24,11)
    }
    for(const y of [195,299,451])m.rod(nickel,[-271,y,30],[271,y,30],5)
    const digits=sequence(7,i=>b.part(`Carry ${i+1}`,[0,195,30],m=>{
      m.at(O,[0,0,pi/2],()=>{
        m.bead(i%2?cherry:sea,O,[32,18,32],26,12)
        m.hoop(gilt,O,32,2)
      })
    }))
    const cradle=b.rack('The eighth bead',[0,299,30],m=>{
      m.at(O,[0,0,pi/2],()=>m.turn(brass,O,[[-26,13],[-21,16],[-17,12],[17,12],[21,16],[26,13]]))
    },'x',124,41)
    const baby=b.part('Mrs Darling’s guess',O,m=>{
      for(const k of signs) {
        m.tube(brass,[[0,0,k*16],[k*44,55,k*19],[k*78,91,0]],4,8,13)
        m.at([0,75,k*37],O,()=>bow(m,24,pink))
      }
      m.turn(teak,[0,52,0],[[0,34],[12,71],[46,91],[49,85],[8,49]],38,.47,false)
      m.outline(gilt,[0,99,0],ring(90,39,43),4)
      m.bead(pink,[-14,100,0],[59,28,31],26,13)
      m.bead(paper,[51,113,0],28,24,12)
      m.bead(milk,[61,116,-5],31,24,11)
    },cradle)
    return u=>{
      digits.forEach((g,i)=>g.position.x=-214+38*i+191*stroke(u,.042*(6-i),.12+.042*(6-i),.84,.985))
      cradle.position.x=-124+248*stroke(u,.36,.61,.75,.979)
      baby.rotation.x=.51*sin(5*tau*u)
    }
  }],

  escort:[13,'butting them back into line','Three Abreast','There are two kinds of weather. Dry, and out of line.',6.7,b=>{
    b.base(sea,713,505)
    const m=b.m
    // The ferrule comes down on the brass button of the last boot, not
    // the floor or the toe. The smallest child gets back into line first.
    const tip=Math.sqrt(164**2+186**2-75**2)
    const bend=atan2(-186,164)-atan2(-75,tip)
    const head=b.rock('The school inspector',[0,351,-42],m=>{
      nurse(m,117)
      m.rod(umber,[-195,-75,95],[tip,-75,95],7)
      m.bead(gilt,[tip,-75,95],8,16,8)
      m.tube(walnut,[[-179,-75,95],[-231,-75,95],[-255,-50,95],[-241,-28,95],[-218,-40,95]],8,9,19)
      m.at([202,-75,95],[0,0,pi/2],()=>{
        m.turn(sea,O,[[0,7],[22,14],[201,32],[239,49],[251,35]],26)
        radial(11,a=>m.at(O,[0,a,0],()=>{
          m.rod(sky,[0,21,14],[0,210,34],1,3)
          m.rod(sky,[0,211,34],[0,249,45],3,5)
          m.bead(brass,[0,249,45],5)
        }))
        m.hoop(brass,[0,155,0],30,3)
      })
    },95,.21,-182)
    for(const x of [-164,0,164]) {
      m.block(boxwood,[x,78,136],[75,35,215],6,12)
      m.rod(brass,[x,98,37],[x,98,231],6)
    }
    const boots=[cherry,ink,jade].map((p,i)=>b.part(`School boot ${i+1}`,[(i-1)*164,100,128],m=>{
      m.at(O,[0,-pi/2,0],()=>shoe(m,O,147-i*18,p))
      if(i===2)m.bead(gilt,[0,51,-16],6,16,8)
    }))
    return u=>{
      const stray=stroke(u,.02,.36,.61,.728)
      head.rotation.z=bend*stroke(u,.46,.607,.61,.82)
      boots.forEach((g,i)=>{
        const z=143+18*sin(4*tau*u+i*pi)
        g.position.z=z-(i===2?(z-69)*stray:0)
      })
    }
  }],

  romp:[16,'pirouette','Catch Me If You Can','A kiss has gone round the room three times without sitting on a single cheek.',6.4,b=>{
    b.base(damson,630,510,'oval')
    const dress=b.table('The flying hem',[0,213,0],m=>{
      m.flutes(milk,O,24,[[-29,167,15],[-10,183,26],[40,146,23],[128,52,7],[154,51,0]],.47)
      for(const [y,r] of [[-29,164],[141,52],[150,52]])m.hoop(gilt,[0,y,0],r,3,54)
      radial(24,(a,i)=>m.at(O,[0,a,0],()=>{
        m.tube(i%3?rose:cherry,[[0,-26,171],[15,38,146],[21,111,72],[0,141,48]],2,6,17)
        m.bead(i%2?gilt:coral,[0,-28,167],[4,12,6])
      }))
      m.turn(pink,O,[[153,45],[206,68],[225,79],[239,57],[249,21]],26,.74)
      m.at([0,147,52],O,()=>bow(m,64))
      m.turn(rose,O,[[244,21],[264,23],[269,14],[308,20]])
      m.hoop(gilt,[0,301,0],32,4)
      radial(4,a=>m.rod(rose,[0,284,0],[32*sin(a),301,32*cos(a)],4))
      heart(m,[38,293,26],24)
      m.tube(brass,[[0,217,0],[79,226,0],[137,221,31],[173,248,55]],9,10,21)
    },72)
    const kiss=b.part('Kiss on tiptoe',[173,248,55],m=>{
      heart(m,O,41)
      for(const k of signs)m.at([k*33,0,0],[0,0,-k*1.19],()=>petal(m,paper,60,14,18))
    },dress)
    return u=>{
      dress.rotation.y=tau*(3*u-.122*sin(tau*u))
      kiss.rotation.y=-dress.rotation.y
      kiss.rotation.z=.44*sin(tau*6*u)
    }
  }],

  tidying:[17,'folded up small','Under the Best Linen','Good thoughts go on top. The others will insist on having the drawer with the spring.',8.5,b=>{
    b.base(leaf,590,483,'cushion')
    const m=b.m
    for(const k of signs) {
      m.block(walnut,[k*203,258,-4],[27,395,229],5,11)
      m.rod(gilt,[k*204,87,110],[k*204,439,110],5)
      m.at([k*161,465,0],[0,0,-k*.68],()=>skeleton(m,99,28))
    }
    for(const y of [77,201,325,449]) {
      m.block(ebony,[0,y,-7],[440,18,239],4)
      m.outline(gilt,[0,y,-7],oval(441,240,7),1.89)
    }
    const drawers=[cherry,plum,sky].map((p,i)=>b.part(`Thought ${i}`,[0,138+i*124,0],m=>drawer(m,p)))
    m.block(walnut,[0,138,-131],[56,119,12],3)
    const spring=b.part('Drawer spring',[0,138,-125],m=>m.at(O,front,()=>coil(m,O,21,179,8,2)))
    const imp=b.part('A little mischief',[0,0,12],m=>{
      m.bead(cherry,O,[48,32,27],24,11)
      for(const k of signs) {
        m.tube(ink,[[k*30,16,0],[k*45,42,0],[k*39,72,0]],[11,7,1],9,15)
        jewel(m,[k*18,6,23],7,lemon)
      }
      m.tube(ink,[[-28,-8,18],[0,-14,24],[28,0,22]],3,6,14)
    },drawers[0])
    const clean=b.part('Washed and aired',[0,0,18],m=>{
      heart(m,O,32,pink)
      for(const k of signs)m.at([k*22,0,0],[0,0,-k*1.36],()=>petal(m,paper,94,24,7))
    },drawers[2])
    const jacks=[0,2].map(i=>b.part(`Jack ${i}`,[0,-34,12+3*i],m=>{
      coil(m,O,14,82,5,2.3)
      m.disc(brass,O,21,5)
    },drawers[i]))
    const handle=b.rock('Folding handle',[-238,279,141],m=>{
      m.rod(brass,O,[0,-72,0],10,6)
      disc(m,walnut,[0,-72,29],11,68)
      jewel(m,[0,-72,64],9)
    },53,pi/2,-153)
    return u=>{
      const tuck=1-stroke(u,.12,.27,.86,.975),air=stroke(u,.39,.58,.74,.859)
      drawers[0].position.z=152*tuck
      spring.scale.z=(27+drawers[0].position.z)/179
      drawers[1].position.z=74*stroke(u,.29,.36,.37,.45)
      drawers[2].position.z=154*air
      imp.rotation.x=1.54*stroke(u,.024,.12,.977,1)
      imp.position.y=62*(1-stroke(u,.012,.095,.972,1))
      clean.rotation.x=1.47*(1-stroke(u,.61,.67,.684,.739))
      clean.position.y=68*stroke(u,.58,.657,.715,.747)
      jacks[0].scale.y=(imp.position.y+16)/82
      jacks[1].scale.y=(clean.position.y+17)/82
      handle.rotation.z=2.18*(tuck-air)
    }
  }],

  maps:[19,'lagoons flying over it','Michael’s Geography','The flamingo stays put. The lagoon goes south for the winter.',9,b=>{
    b.base(sky,665,501,'oval')
    const m=b.m
    m.tube(rose,[[-29,60,0],[-19,104,0],[-28,140,0],[0,191,0]],5,8,15)
    m.tube(rose,[[21,195,0],[14,139,0],[69,162,0],[92,153,0]],6,8,15)
    m.bead(brass,[-27,140,0],8)
    m.at([-23,188,0],O,()=>flamingo(m))
    const fly=b.rock('A travelling pond',[0,481,-87],m=>{
      m.rod(brass,[-195,0,0],[195,0,0],4)
      jewel(m,[0,0,0],20,jade)
      for(const k of signs)disc(m,nickel,[k*192,0,61],5,122)
    },74,pi,-168)
    const lakes=signs.map(k=>b.part(`Lagoon ${k}`,[k*192,0,122],m=>{
      m.bead(sea,O,[84,19,61],26,12)
      for(let j=0;j<4;j++)m.outline(j%2?sky:jade,[0,15-j*3,0],ring(52+j*9,36,37+j*7),3.1)
      for(const j of signs)m.at([j*58,2,0],[0,0,-j*.924],()=>petal(m,paper,99,19,14))
      m.rod(rose,O,[0,36,0],3)
      star(m,[0,45,0],16)
    },fly))
    return u=>{
      fly.rotation.z=.412*sin(tau*u)
      lakes.forEach((g,i)=>{
        g.rotation.z=-fly.rotation.z+.09*sin(7*tau*u+i*pi)
        g.rotation.x=.42*sin(5*tau*u+i*pi)
      })
    }
  }],

  scrawl:[21,'bolder letters','A Capital Offence','The P has put its chest out. Even the full stop thinks itself an exclamation.',5.4,b=>{
    b.base(damson,690,458)
    const m=b.m
    for(const x of [-221,221])m.block(ebony,[x,72,-42],[77,24,86],4)
    m.block(walnut,[0,283,-42],[604,431,26],12,25)
    m.block(paper,[0,290,-25],[571,378,15],5)
    for(let i=0;i<8;i++)m.rod(sky,[-280,129+45*i,-15],[280,129+45*i,-15],1)
    m.rod(coral,[-249,108,-15],[-249,472,-15],1.8)
    const letters=[...'PETER'].map((c,i)=>b.part(`${c} · ${i+1}`,[-216+102*i,224,8],m=>{
      type(m,c)
      disc(m,umber,[0,0,-12],7,24)
    }))
    const pen=b.slide('The offending nib',[0,227,49],m=>{
      m.at(O,[0,0,-.44],()=>{
        m.turn(walnut,O,[[54,10],[78,16],[89,14],[274,9],[301,6],[309,0]],24)
        m.turn(brass,O,[[45,14],[55,16],[82,15],[91,16]],22)
        plate(m,brass,0,5,[[0,0],[-14,32],[-12,52],[12,52],[14,32]],[ring(4,14).map(([x,y])=>[x,y+31])])
        m.rod(ink,[0,0,3],[0,32,3],1)
        for(let i=0;i<6;i++)m.hoop(rose,[0,90+i*6,0],14,2)
      })
    },'x',112,0)
    const stop=b.part('Punctuation',[249,229,8],m=>{
      m.bead(cherry,O,13,22,11)
      m.block(cherry,[0,58,0],[17,63,15],3)
    })
    return u=>{
      pen(tau*(u+.5))
      letters.forEach((g,i)=>g.rotation.z=-.266*stroke(u,.041+i*.086,.138+i*.087,.766,.96))
      stop.rotation.x=1.546*(1-stroke(u,.51,.623,.731,.861))
    }
  }],

  leaves:[33,'wipe his feet','A Scrape at the Sill','The mat is quite clean. It is the tree that ought to wipe its feet.',5.3,b=>{
    b.base(jade,667,467,'cushion')
    const m=b.m
    m.block(teak,[0,89,20],[518,55,228],8,19)
    for(let i=0;i<29;i++) {
      const x=16*(i-14)
      for(const k of signs)m.tube(i%2?brass:boxwood,[[x,115,k*101],[x+3,148,k*87],
        [x-2,161,k*55],[x,162,0]],5.7,8,13)
    }
    const shoeDrive=b.slide('An immaculate boot',[0,168,20],m=>{
      shoe(m,O,228,ink)
      m.at([-76,84,0],[0,0,.34],()=>skeleton(m,187,54))
      m.at([-11,78,0],[0,0,-.64],()=>skeleton(m,114,42))
    },'x',61,0)
    const leaflets=signs.map(k=>b.part(`Footprint ${k}`,[k*158,165,44],m=>{
      m.rod(brass,[-7,0,0],[7,0,0],5)
      skeleton(m,118,32,k<0?leaf:jade)
    }))
    return u=>{
      shoeDrive(2*tau*u)
      leaflets.forEach((g,i)=>g.rotation.z=signs[i]*(-1.38+1.12*wave(u*2+i*.5)))
    }
  }],

  tape:[44,'thirty feet','The Vertical Visitor','Thirty feet down. There ought to be at least one footprint.',7.2,b=>{
    b.base(sea,552,444)
    const m=b.m
    for(let j=0;j<17;j++)for(let i=-2;i<=2;i++) {
      if(j>10 && i>=0 && i<=1)continue
      m.block((i+j)%3?teak:walnut,[78*i+34*(j%2)-36,98+26*j,-56],[76,24,43],2.8)
    }
    for(const x of [-75,116])m.block(milk,[x,457,-29],[16,168,34],2)
    m.block(milk,[20,373,-29],[212,18,66],3)
    m.block(ebony,[-20,80,-17],[482,40,196],5)
    for(let i=0;i<9;i++)m.block(boxwood,[i*52-226,104,50],[49,8,77],2)
    const wheel=b.rock('The measuring wheel',[0,429,93],m=>{
      spoked(m,80,lemon)
      disc(m,walnut,[0,0,-27],76,47)
      bezel(m,brass,[0,0,-50],78,4)
    },66,.12,-172)
    // The feet are rigid 10 mm links. The still-wound portion follows the
    // drum; at the tangent its velocity matches the hanging straight run.
    const tape=sequence(30,i=>b.part(`Foot ${i+1}`,O,m=>{
      m.block(paper,O,[5,10,24])
      m.rod(tone(paper,.06),[2.9,4,11],[2.9,4,i%5?2:-11],.87)
      m.rod(tone(paper,.1),[2.7,4,12],[i%5?0:-2,4,12],.86)
      if(i%5===0)m.rod(tone(paper,.13),[2.9,1,11],[2.9,1,-11],.81)
    }))
    const foot=b.part('The plummet',[79,0,66],m=>{
      m.turn(brass,O,[[0,6],[7,23],[14,20],[21,15],[23,14]],24)
      m.hoop(gilt,[0,7,0],22,2)
    })
    return u=>{
      const l=26+272*stroke(u,.04,.49,.61,.91)
      wheel.rotation.z=-(l-26)/79
      tape.forEach((g,i)=>{
        const offset=10*i+5-l
        const a=Math.max(0,offset/79)
        g.position.set(79*cos(a),429+79*sin(a)+Math.min(0,offset),66)
        g.rotation.z=a
      })
      foot.position.y=429-l-23
    }
  }],

  nightlights:[49,'a fourth night-light','One Wick Short','Three lights for the children. For the seamstress, a spool of moonlight.',7.4,b=>{
    b.base(plum,674,473,'boat')
    const m=b.m
    const lights=[pink,sky,jade].map((p,i)=>{
      const x=(i-1)*191,h=353-35*i
      m.turn(p,[x,60,-12],[[0,57],[8,63],[19,58],[25,33],[54,22],[h-168,16],[h-124,68],[h-108,69]],32)
      for(const [y,r] of [[71,61],[115,22],[h-51,68]])m.hoop(gilt,[x,y,-12],r,3)
      m.turn(paper,[x,h-48,-12],[[0,33],[94,28],[103,22],[99,9],[92,3]],26)
      for(let j=0;j<7;j++)m.bead(milk,[x+28*cos(j),h+34,-12+28*sin(j)],[5,13+(j%3)*4,5])
      return b.part(`Wick ${i+1}`,[x,h+47,-12],m=>{
        m.turn(lemon,O,[[0,4],[14,21],[36,17],[79,1]],23)
        m.bead(coral,[0,26,13],[9,22,9],17,9)
        jewel(m,[0,23,21],6)
      })
    })
    const spool=b.rock('The fourth place',[0,166,119],m=>{
      m.at([0,0,-38],front,()=>bobbin(m,O,62,76,sky))
      m.rod(nickel,[0,0,15],[11,161,15],4,1)
      bezel(m,brass,[0,12,44],9,2)
      m.tube(nickel,[[0,12,44],[44,29,51],[47,-23,47],[21,-26,29]],1.3,6,23)
    },54,pi,-177)
    return u=>{
      spool.rotation.z=-1.84*stroke(u,.24,.61,.78,.984)
      lights.forEach((g,i)=>g.rotation.z=.74*stroke(u,.02+i*.089,.23+i*.09,.68,.93)+.06*sin(8*tau*u+i))
    }
  }],

  through:[52,'gnashed the little pearls','The Tooth Fairy’s Alarm','The tooth fairy counted twenty. All present, and all decidedly awake.',4.6,b=>{
    b.base(ink,581,441,'cushion')
    const m=b.m
    for(const k of signs) {
      m.block(plum,[k*231,311,-14],[45,502,83],8)
      m.rod(gilt,[231*k,110,27],[231*k,500,27],7)
      for(let i=0;i<4;i++)star(m,[231*k,145+108*i,38],19)
    }
    m.block(walnut,[0,538,-9],[491,58,72],4)
    m.block(milk,[0,92,-9],[508,47,73],6)
    const jaws=signs.map(k=>b.part(k>0?'Pearls above':'Pearls below',[0,310,0],m=>{
      const arc=sequence<P>(31,i=>[174*sin((i-15)*.08),k*46,136*cos((i-15)*.08)])
      m.tube(cherry,arc,22,14)
      m.tube(rose,arc.map(([x,y,z])=>[x,y+19*k,z]),5,8)
      for(let i=0;i<10;i++) {
        const a=.249*(i-4.5)
        m.at([174*sin(a),21*k,136*cos(a)],[0,a,0],()=>{
          m.bead(milk,O,[16,21,16],20,12)
          m.bead(paper,[0,6*k,-1],[17,16,16],15,9)
        })
      }
      for(const j of signs)m.rod(brass,[160*j,46*k,53],[227*j,46*k,14],8)
    }))
    const spark=b.rock('The intruding light',[0,310,-63],m=>{
      m.rod(brass,O,[158,0,0],3)
      star(m,[158,0,0],37,lemon,7)
      jewel(m,O,20)
    },88,-.86)
    return u=>{
      const bite=stroke(u,.18,.211,.26,.349)+stroke(u,.4,.439,.49,.62)+stroke(u,.67,.751,.785,.93)
      jaws.forEach((g,i)=>g.position.y=310+signs[i]*53*(1-bite))
      spark.rotation.z=2*tau*u+.37*sin(4*tau*u)
    }
  }],
} satisfies Drawer
