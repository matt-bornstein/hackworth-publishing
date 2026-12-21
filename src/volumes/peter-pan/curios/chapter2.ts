import {
  O, bezel, blueSteel, boxwood, brass, cherry, coral, cos, damson, disc, ebony, gilt, ink, jade,
  jewel, lemon, milk, nickel, oval, paper, pi, pink, plate, plum, post, radial, ring, rose, screw,
  sea, sequence, signs, sin, sky, stroke, tau, teak, tone, umber, walnut, wire,
  type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { bow, heart, nurse, spoked, star } from './notions'

function duck(m:Workshop,r:number,p:Paint) {
  m.bead(p,O,[r,r*.56,r*.56],26,12)
  m.bead(p,[r*.62,r*.66,0],[r*.48,r*.51,r*.46],19,11)
  m.bead(coral,[r*1.12,r*.586,0],[r*.29,r*.12,r*.29],17,8)
  m.bead(rose,[r*1.12,r*.546,0],[r*.29,r*.077,r*.29],12,7)
  for(const k of signs)m.at([0,0,r*.399*k],[0,k<0?pi:0,0],()=>{
    jewel(m,[r*.72*k,r*.76,0],r*.096,ink)
    for(let i=0;i<5;i++)m.at([-.11*k*r,(.21-i*.1)*r,.108*r],[0,0,i*k*.053-.2*k],()=>{
      m.bead(tone(p,i%2?.91:1.26),O,[r*(.66-.048*i),.112*r,.092*r],14,6)
      m.rod(gilt,O,[k*r*.49,0,.049*r],r*.021,.4)
    })
  })
}

function pony(m:Workshop,l:number,p:Paint) {
  m.bead(p,O,[l*.38,l*.18,l*.137],32,13)
  m.tube(p,[[.19*l,0,0],[.269*l,.164*l,0],[.32*l,.383*l,0]],[.17*l,.12*l,.082*l],20,14)
  m.bead(p,[.38*l,.39*l,0],[.169*l,.094*l,.086*l],22,11)
  for(const k of signs) {
    const z=.087*l*k
    m.at([.332*l,.411*l,z],[0,k<0?pi:0,0],()=>jewel(m,O,.024*l,ink))
    m.rod(p,[.29*l,.45*l,z*.61],[.276*l,.551*l,z*.72],.037*l,.1)
    m.bead(ebony,[.51*l,.41*l,z*.48],.018*l)
    m.tube(cherry,[[.45*l,.31*l,z*.75],[.173*l,.18*l,z*1.43],[.058*l,.213*l,z]],.015*l,7,14)
    for(const j of signs) {
      m.rod(p,[j*.22*l,-.058*l,z],[j*.334*l,-.314*l,z],.062*l,.03*l)
      m.disc(ebony,[j*.331*l,-.33*l,z],.054*l,.05*l,15)
    }
    for(let i=0;i<9;i++)m.bead(walnut,[(.098+.014*i)*l,(.137+.037*i)*l,z*.19],
      [l*.05,l*.038,l*.05],12,6)
    m.tube(ebony,[[-.31*l,0,z*.13],[-.45*l,-.044*l,z*.19],[-.51*l,-.199*l,z*.27]],
      [.024*l,.056*l,.004*l],9,15)
  }
}

function shadow(m:Workshop) {
  const edge:XY[]=[[-45,40],[-23,17],[26,29],[78,49],[95,28],[50,-12],[22,-17],[35,-86],
    [21,-90],[41,-174],[0,-178],[-3,-102],[-25,-170],[-64,-164],[-42,-82],[-53,-78],
    [-32,-14],[-71,22],[-79,64],[-61,68]]
  plate(m,ink,0,7,edge)
  wire(m,plum,3.5,edge,2)
  disc(m,ink,[0,38,0],32,8)
  for(let i=0;i<7;i++)m.bead(ink,[(i-3)*9,60+9*cos(i),0],10)
}

function apothecary(m:Workshop) {
  m.turn(jade,O,[[0,44],[5,55],[13,57],[122,57],[137,52],[156,27],[193,24],[196,31],
    [204,31],[209,24]],36)
  for(const [y,r] of [[9,56],[26,57],[112,57],[187,24],[202,31]])m.hoop(gilt,[0,y,0],r,2.6,36)
  m.flutes(teak,[0,201,0],14,[[0,18,0],[24,26,2],[34,27,1]])
  m.at([0,65,57],O,()=>{
    disc(m,paper,O,38,12,32)
    bezel(m,brass,[0,0,7],36,3.5)
    for(let i=-1;i<=1;i++)star(m,[i*18,9-19*(i%2)**2,9],10,cherry)
  })
}

export const chapter2={
  severed:[2,'snapped it off','A Parting of Ways','One shooting star went home considerably lighter than when it came.',6.2,b=>{
    b.base(plum,621,481)
    const m=b.m
    for(const k of signs) {
      m.block(teak,[k*184,318,0],[38,510,65],5)
      m.rod(gilt,[k*164,106,12],[k*164,557,12],4)
      m.block(boxwood,[0,k>0?563:159,0],[426,31,81],4)
      for(let j=0;j<5;j++)screw(m,[k*185,118+105*j,34],6)
    }
    // The frame has a four millimetre stop: exactly room for the trail.
    m.block(ink,[0,176.5,25],[23,4,131])
    const shade=b.part('The last two feet',[0,176.5,89],m=>{
      m.at([0,-178,0],[0,0,pi],()=>shadow(m))
      disc(m,gilt,O,8,16)
    })
    shade.scale.setScalar(.43)
    const sash=b.rack('Closing rail',[0,274,9],m=>{
      for(const y of [0,173])m.block(walnut,[0,y,0],[321,24,35],4)
      for(const x of [-149,0,149])m.block(teak,[x,86,0],[x===0?11:21,161,23],2)
      m.block(gilt,[0,87,0],[303,8,14],1.6)
      m.tube(brass,[[-37,0,16],[-28,12,39],[28,12,39],[37,0,16]],5,8,19)
    },'y',83)
    const meteor=b.part('The unencumbered star',[0,242,-70],m=>{
      star(m,O,48)
      for(let j=-2;j<=2;j++)m.tube(j%2?rose:gilt,[[-9,0,j*7],[-57,-33+j*4,0],[-96,-91+j*8,0]],
        [3,2,.35],6,12)
    })
    return u=>{
      const leave=stroke(u,.13,.387,.672,.924)
      sash.position.y=357-166.5*stroke(u,.195,.264,.59,.684)
      shade.rotation.x=-.81*sin(4*pi*stroke(u,.264,.578,.657,.938))*leave
      meteor.position.set(244*leave,263+245*leave+55*sin(pi*leave),-70)
      meteor.rotation.z=-.32*leave
    }
  }],

  washing:[4,'hung it out','The Shady Side','The washing has dried on both sides. Its shadow is still quite black.',8.8,b=>{
    b.base(sky,611,487,'oval')
    const rotor=b.table('Washday wind',[0,247,0],m=>{
      m.turn(blueSteel,O,[[-114,21],[-87,19],[-73,10],[228,10],[237,25],[249,18]],24)
      for(let i=0;i<3;i++)m.at(O,[0,i*tau/3,0],()=>{
        m.rod(brass,[0,194,0],[0,194,227],6,5)
        m.rod(rose,[0,110,0],[0,193,213],5,2)
        m.bead(cherry,[0,194,227],10)
        m.rod(nickel,[-93,194,203],[96,194,203],3.5)
      })
      star(m,[0,270,0],41)
    },88)
    const laundry=sequence(3,i=>{
      const a=i*tau/3
      const g=b.part(['Unusual washing','Office arithmetic','Winter coat'][i],
        [203*sin(a),194,203*cos(a)],m=>{
          if(!i)m.at([-4,-79,0],O,()=>shadow(m))
          else {
            const edge:XY[]=i===1?[[-66,0],[66,0],[66,-203],[-66,-203]]:
              [[-52,0],[52,0],[106,-115],[78,-126],[47,-68],[77,-207],[-76,-207],[-44,-68],[-79,-129],[-108,-118]]
            plate(m,i===1?paper:cherry,0,9,edge)
            wire(m,i===1?jade:brass,5,edge,2)
            if(i===1)for(let j=0;j<9;j++)m.rod(j%2?sea:sky,[-65,-143-j*6,6],[65,-143-j*6,6],1.8)
            else for(let j=0;j<5;j++)jewel(m,[0,-26-26*j,6],6)
          }
          for(const k of signs) {
            m.block(boxwood,[k*(i?34:13),-9,3],[12,43,16],3)
            screw(m,[k*(i?34:13),-9,12])
          }
        },rotor)
      g.rotation.order='YXZ'
      g.rotation.y=a
      return g
    })
    return u=>{
      rotor.rotation.y=tau*u
      laundry.forEach((g,i)=>g.rotation.x=.14*sin(tau*(u*4+i/3)))
    }
  }],

  regrets:[10,'bad coinage','Two Heads, No Tails','Whichever way the coin falls, somebody wants to take Friday back.',9.1,b=>{
    b.base(ebony,571,431,'cushion')
    const m=b.m
    for(const k of signs)post(m,[k*183,499,-62],24)
    m.block(walnut,[0,522,-43],[442,45,131],8)
    m.disc(blueSteel,[0,95,10],12,70)
    const coin=b.rock('Friday’s farthing',[0,307,10],m=>{
      disc(m,rose,O,126,15,73)
      for(const k of signs)m.at([0,0,8*k],[0,k<0?pi:0,0],()=>{
        bezel(m,gilt,O,119,4,64)
        radial(38,a=>m.bead(brass,[106*cos(a),106*sin(a),1],4.5))
        heart(m,O,68,damson)
        for(const j of signs)m.bead(paper,[j*36,15,22],7)
        m.tube(gilt,[[-26,-27,12],[0,-14,17],[26,-27,12]],4,8,14)
      })
    },89,pi)
    const stamps=signs.map(k=>b.part(`Second thought ${k}`,[0,0,10],m=>{
      m.block(blueSteel,O,[109,18,90],4)
      m.disc(brass,[0,k*21,0],34,25)
      m.flutes(umber,[0,k*34,0],12,k>0?[[0,24,3],[38,23,1]]:[[-43,22,1],[0,24,3]],.53)
      m.outline(gilt,O,oval(109,90,6),2)
    }))
    return u=>{
      const press=stroke(u,.21,.297,.32,.46)+stroke(u,.71,.797,.82,.96)
      coin.rotation.z=pi*(stroke(u,.025,.205,.52,.698))
      stamps.forEach((g,i)=>g.position.y=307+signs[i]*(163-28*press))
    }
  }],

  bath:[27,'a third child','One More for the Bath','Two ducks made a rule against further ducks. Mother turned on the tap.',6.5,b=>{
    b.base(jade,671,506,'cushion')
    const m=b.m
    for(const k of signs)for(const j of signs)m.turn(brass,[k*137,60,j*72],[[0,21],[12,23],[32,11],[52,17]])
    m.mould(milk,[0,108,0],[[0,oval(382,213,90)],[27,oval(428,239,107)],[142,oval(546,303,135)],
      [152,oval(563,316,139)],[162,oval(552,314,133)],[156,oval(529,299,130)],[31,oval(401,219,87)]],false)
    m.face(paper,[0,108,0],oval(382,213,90),true)
    m.outline(gilt,[0,266,0],oval(554,316,139,9),5)
    m.mould(sky,[0,232,0],[[0,oval(510,270,113)],[5,oval(510,270,113)]])
    for(let i=-7;i<=7;i++)m.bead(i%2?milk:sky,[i*27,239+11*cos(i*13),95+18*sin(i)],[17,22,18],15,8)
    m.tube(brass,[[-223,243,-82],[-248,396,-82],[-183,421,-82],[-153,373,-82]],11,14,37)
    const tap=b.rock('The casting vote',[-228,383,-50],m=>spoked(m,44,jade,6),43,pi/2,-191)
    const birds=[lemon,coral,pink].map((p,i)=>b.part(`Duck ${i+1}`,[(i-1)*144,284,19],m=>duck(m,i===1?44:54,p)))
    return u=>{
      const up=stroke(u,.29,.534,.714,.907)
      tap.rotation.z=pi*stroke(u,.08,.294,.66,.824)
      birds[1].position.y=163+151*up
      birds[1].rotation.z=.26*sin(4*tau*u)*up
      for(const i of [0,2]) {
        birds[i].rotation.y=i*pi/2+(i-1)*(.33*up)
        birds[i].rotation.z=.144*sin(3*tau*u+i)
      }
    }
  }],

  tie:[36,'bed-post','The Ties of Office','The bedpost has been quite ready for dinner since half past five.',6.2,b=>{
    b.base(cherry,697,459)
    const m=b.m
    post(m,[179,281,0],36,walnut)
    m.turn(boxwood,[179,264,0],[[0,52],[17,72],[27,49],[35,32],[146,32],[153,44],[166,42],[181,31]],34)
    m.bead(teak,[179,474,0],56,34,16)
    m.hoop(gilt,[179,271,0],66,4)
    m.turn(walnut,[-139,60,0],[[0,92],[16,83],[26,39],[93,26],[117,82],[161,115],[260,102],[301,64],[343,61]],38)
    m.turn(paper,[-139,352,0],[[0,106],[28,96],[64,87],[68,93],[75,91]],40)
    for(const k of signs)m.at([-139,347,98],[0,0,.52*k],()=>{
      m.block(milk,[k*39,-12,0],[79,61,15],3)
      jewel(m,[k*42,-34,9],6,ink)
    })
    const runner=b.rack('The little brute',[20,181,175],m=>{
      m.rod(brass,O,[0,127,0],5)
      disc(m,rose,[0,127,-24],9,58)
      bezel(m,gilt,[0,127,5],7,2)
    },'x',159,35,145)
    const knot=b.part('Self-tying knot',[0,172,-54],m=>{
      m.bead(cherry,O,[26,32,21],26,13)
      jewel(m,[0,0,22],13)
      m.rod(brass,[0,-20,0],[0,-45,0],4)
      disc(m,brass,[0,-45,46],4,93)
    },runner)
    const loops=signs.map(k=>b.part(`Ear ${k}`,[k*19,0,-9],m=>{
      const loop:XY[]=[[0,5],[k*71,55],[k*94,41],[k*97,-41],[k*81,-54],[0,-7]]
      plate(m,damson,0,21,loop)
      for(const j of signs)wire(m,rose,11*j,loop,2)
      for(let i=-2;i<=2;i++)m.tube(cherry,[[0,4*i,8],[k*42,8*i,18],[k*90,17*i,11]],[3,6,4],8,15)
    },knot))
    return u=>{
      const tied=stroke(u,.455,.58,.735,.81)
      runner.position.x=-139+318*stroke(u,.216,.452,.814,.99)
      knot.position.z=-54-64*tied
      loops.forEach((g,i)=>g.rotation.z=signs[i]*(-1.24+.12*sin(6*tau*u))*(1-tied))
    }
  }],

  lastRomp:[39,'How wildly we romped','A Memory on Rockers','The little horse has been put to bed. The big horse would like just one more ride.',6.7,b=>{
    b.base(teak,672,446,'boat')
    const pair=b.rock('The last gallop',[0,280,12],m=>{
      pony(m,341,boxwood)
      for(const k of signs) {
        m.tube(walnut,sequence<P>(33,i=>{
          const u=i/16-1
          return [252*u,40*u*u-132,k*31]
        }),14,12)
        m.tube(gilt,sequence<P>(33,i=>{
          const u=i/16-1
          return [252*u,40*u*u-132,k*44]
        }),3)
        m.bead(rose,[252*k,-92,k*31],18)
      }
      m.block(jade,[0,63,0],[125,25,91],8)
      m.outline(gilt,[0,69,0],oval(124,91,14),2.6)
      for(const k of signs)m.disc(brass,[0,86,k*41],8,26)
      disc(m,brass,[0,98,0],11,121)
    },88,-.97)
    const colt=b.part('Piggyback',[0,98,0],m=>{
      m.at([0,47,0],O,()=>pony(m,137,milk))
      jewel(m,[0,0,63],9)
    },pair)
    return u=>{
      pair.rotation.z=.344*sin(2*tau*u)
      colt.rotation.z=.19*sin(4*tau*u-.82)
    }
  }],

  braid:[45,'trousers with hairs','The Last Hair','The braid is from the tailor. The little black flourish is by Nana.',5.2,b=>{
    b.base(sea,545,447)
    const m=b.m
    for(const k of signs) {
      m.mould(ink,[k*84,61,0],[[0,oval(134,137,29)],[11,oval(150,147,37)],[47,oval(147,141,31)],
        [216,oval(112,115,34)],[348,oval(167,144,54)],[395,oval(162,143,37)]])
      m.outline(plum,[84*k,77,0],oval(146,142,34),6)
      for(const side of signs)m.tube(gilt,sequence<P>(134,i=>[84*k+side*4.4*cos(.43*i),
        75+i*2.73,77-15*sin(pi*i/134)+side*3*sin(.43*i)]),2.63,7)
    }
    m.block(walnut,[0,467,0],[339,35,153],9,32)
    m.outline(rose,[0,475,0],oval(339,151,24),3)
    const brush=b.slide('Thirty-one rows of bristle',[0,271,139],m=>{
      m.block(teak,O,[289,63,34],10,24)
      m.tube(walnut,[[-97,0,17],[-78,0,64],[65,0,65],[99,0,11]],12,10,24)
      for(let i=-15;i<=15;i++)for(let j=-2;j<=2;j++)m.rod(i%2?paper:boxwood,
        [i*9,j*10,-16],[i*9+sin(i*3)*4,j*11,-57],2.8,2.1,7)
      for(const k of signs)jewel(m,[k*122,0,18],10,sea)
    },'y',99,0,-172)
    const hair=b.part('The last hair',[84,254,72],m=>{
      m.tube(ebony,[[-4,-16,0],[2,17,0],[-6,45,0],[24,62,0],[34,29,0],[9,12,1]],3.2,9,37)
    })
    return u=>{
      const y=brush(tau*2*u)
      hair.position.y=254+(y-271)*.4
      hair.rotation.z=-1.01*sin(tau*2*u)
    }
  }],

  bottle:[57,'top of the wardrobe','The Lost Property Office','A particularly faithful tonic. Climb down one side and it comes up the other.',8,b=>{
    b.base(jade,678,442)
    const m=b.m
    m.block(walnut,[-135,223,26],[267,326,141],8,16)
    for(const x of [-199,-71]) {
      m.block(teak,[x,223,99],[121,299,17],5)
      wire(m,brass,108,oval(100,266,16).map(([u,v])=>[x+u,223+v]),2.3)
      jewel(m,[x,213,109],11)
    }
    m.block(ebony,[-135,381,26],[301,15,164],4)
    for(const k of signs)post(m,[155+92*k,173,24],17,boxwood)
    m.block(paper,[155,184,22],[246,22,179],4,14)
    m.turn(sea,[155,194,35],[[0,47],[6,52],[17,46],[49,91],[54,86],[13,33]],34)
    m.hoop(gilt,[155,243,35],89,3)
    const radius=Math.hypot(114,134)
    const courier=b.rock('Liza’s long reach',[-21,255,-100],m=>{
      m.rod(gilt,O,[0,radius,0],11,6)
      disc(m,nickel,[0,radius,54],8,108)
      jewel(m,O,22)
    },66,.2,-183)
    const remedy=b.part('Returned to sender',[0,radius,108],apothecary,courier)
    remedy.scale.setScalar(.83)
    return u=>{
      const start=Math.atan2(114,134)
      courier.rotation.z=start-(start+pi/2+.022)*stroke(u,.193,.442,.627,.966)
      remedy.rotation.z=-courier.rotation.z
    }
  }],

  first:[77,'at the same time','A Brave Example','On three, the spoon goes down. The glass makes a dash for the door.',6.1,b=>{
    b.base(ink,671,466)
    const m=b.m
    for(const k of signs)post(m,[k*233,322,-21],17)
    const spoon=b.rock('Michael first',[-135,259,58],m=>{
      m.tube(nickel,[[-94,-16,0],[-47,-21,0],[64,0,0],[78,0,0]],[15,9,6,9],13,19)
      m.bead(nickel,[103,0,0],[51,15,31],26,14)
      m.bead(coral,[103,9,0],[43,9,24],21,9)
      jewel(m,[-94,-16,14],9)
    },65,pi)
    const glass=b.part('George first',[156,264,47],m=>{
      m.turn(paper,O,[[-80,39],[-20,52],[59,57],[73,59],[79,54],[76,51],[-23,41]],34,1,false)
      m.disc(milk,[0,38,0],52,7)
      for(const [y,r] of [[-73,41],[49,56],[71,59]])m.hoop(gilt,[0,y,0],r,3)
      jewel(m,[0,4,54],17,cherry)
    })
    m.block(sea,[153,262,0],[187,383,28],9)
    m.at([153,274,14],O,()=>bow(m,63))
    const count=sequence(3,i=>b.part(`Count ${i+1}`,[-66+66*i,103,147],m=>{
      disc(m,brass,O,28,15)
      for(let j=0;j<=i;j++)jewel(m,[(j-i/2)*11,0,8],5,jade)
    }))
    return u=>{
      count.forEach((g,i)=>g.rotation.y=pi*(1-stroke(u,.143*i,.107+.143*i,.77,.92)))
      spoon.rotation.z=1.196*stroke(u,.395,.532,.668,.83)
      const a=pi*stroke(u,.391,.542,.752,.928)
      glass.position.set(153+149*sin(a),264,110*cos(a))
    }
  }],

  bowl:[85,'great red tear','No Milk Today','She would have minded the taste much less if he had taken his share.',8.5,b=>{
    b.base(coral,637,501,'oval')
    const m=b.m
    m.turn(ink,[0,60,-45],[[0,121],[38,146],[166,83],[216,78]],34)
    m.hoop(cherry,[0,251,-45],91,14,39)
    for(const k of signs)m.bead(ebony,[k*136,96,56],[68,38,96],25,14)
    m.turn(sea,[0,60,159],[[0,106],[9,103],[67,88],[73,75],[28,64]],34,.77)
    m.outline(gilt,[0,132,159],ring(82,36,62),4)
    m.bead(milk,[0,119,159],[71,8,54],26,7)
    const face=b.part('A very patient nurse',[0,326,-33],m=>nurse(m,126))
    const tongue=b.part('The first taste',[0,-57,140],m=>{
      m.tube(coral,[[0,2,-6],[0,-7,8],[0,-16,15]],[8,12,9],13,10)
      m.bead(pink,[0,-15,15],[13,8,9],18,10)
    },face)
    const tear=b.part('A red tear',[-48,19,106],m=>{
      m.tube(cherry,[[5,19,-27],[2,8,-7],[0,-8,0]],[1.5,7,13],16,12)
      m.bead(cherry,[0,-11,0],[14,16,13],20,11)
      m.bead(paper,[-6,-10,11],[3,5,2])
    },face)
    const tail=b.rock('One last wag',[-112,137,-82],m=>{
      for(let i=0;i<7;i++)m.tube(i%2?ink:ebony,[[0,0,0],[-76,12+i*4,i*4],
        [-115,61+i*5,i*4],[-100-i*8,120+i*7,0]],[6,17,12,1],9,14)
    },55,pi,-177)
    return u=>{
      const lap=stroke(u,.04,.216,.384,.59)
      face.position.set(0,326-53*lap,-33+86*lap)
      face.rotation.x=.087+.533*lap
      tongue.scale.setScalar(.11+lap*(.67+.22*cos(tau*12*u)))
      face.rotation.z=.175*stroke(u,.45,.62,.831,.964)
      tail.rotation.z=.44*sin(tau*4*u)*(1-stroke(u,.23,.371,.85,1))
      const drop=stroke(u,.467,.66,.826,.94)
      tear.position.set(-48-12*drop,19-31*drop,106+52*drop)
      tear.scale.setScalar(.18+.82*drop)
    }
  }],

  banished:[93,'knuckles to his eyes','The Shorter Chain','One end keeps Nana in the yard. The other keeps George in the passage.',7.8,b=>{
    b.base(sea,708,449)
    const m=b.m
    post(m,[-222,337,-4],26,walnut)
    m.bead(brass,[-222,378,-4],36,21,13)
    const spool=b.rock('The yard windlass',[-222,302,0],m=>{
      spoked(m,91,damson,8)
      disc(m,teak,[0,0,37],51,65,36)
      bezel(m,gilt,[0,0,74],55,5)
      for(let i=0;i<5;i++)bezel(m,blueSteel,[0,0,14+12*i],56,5)
    },72,.24)
    const collar=b.part('The yard end',[0,244,44],m=>{
      bezel(m,cherry,[59,0,0],64,15)
      for(const k of signs)bezel(m,gilt,[59,0,11*k],65,6)
      heart(m,[63,-91,0],33,brass)
      for(let j=0;j<7;j++)screw(m,[59+64*cos(j*.94),64*sin(j*.94),15],6)
    })
    const links=sequence(12,i=>b.part(`Tether ${i}`,O,m=>{
      m.at(O,[i%2?pi/2:0,0,0],()=>wire(m,i%2?blueSteel:nickel,0,oval(45,26,13,7),5.6))
    }))
    return u=>{
      const t=stroke(u,.03,.42,.637,.91)
      spool.rotation.z=1.6*t
      const a=1.25-1.18*t
      let x=-222,y=245
      links.forEach((g,i)=>{
        const turn=a*((i-5.5)/5.5)
        const dx=32*cos(turn),dy=32*sin(turn)
        g.position.set(x+dx/2,y+dy/2,44)
        g.rotation.z=turn
        x+=dx;y+=dy
      })
      collar.position.set(x,y,44)
      collar.rotation.z=-.472*(1-t)
    }
  }],

  danger:[95,'smells danger','The Watch Light','The wick went to sleep. The little black nose underneath it never did.',6,b=>{
    b.base(ink,501,438,'cushion')
    const m=b.m
    m.turn(blueSteel,[0,60,24],[[0,132],[14,151],[32,128],[54,77],[77,93],[99,80]],38)
    m.hoop(gilt,[0,76,24],151,5)
    m.bead(ebony,[0,189,64],[121,60,101],28,12)
    m.turn(lemon,[0,350,-22],[[-129,52],[-97,107],[22,125],[99,83],[157,26],[171,12]],35)
    for(const y of [262,406])m.hoop(brass,[0,y,-22],117,7,39)
    const nose=b.rock('Danger under the wick',[0,209,154],m=>{
      m.bead(ink,O,[71,49,45],26,11)
      for(const k of signs)m.bead(blueSteel,[31*k,8,37],[16,24,10],19,9)
      jewel(m,[0,-25,39],8)
    },60,0,-173)
    const eyes=signs.map(k=>{
      const pt:P=[k*49,350,97]
      disc(m,paper,pt,43,22)
      bezel(m,rose,[k*49,350,109],42,5)
      return b.part(`Watch ${k}`,pt,m=>{
        disc(m,sea,[0,0,14],24,6)
        jewel(m,[0,0,18],18,ink)
        m.bead(milk,[-5,9,32],4)
      })
    })
    return u=>{
      const sniff=stroke(u,.04,.191,.24,.316)+stroke(u,.37,.46,.533,.94)
      nose.rotation.z=.23*sin(tau*5*u)*sniff
      eyes.forEach((g,i)=>{
        g.position.x=49*signs[i]+17*(stroke(u,.18,.22,.31,.4)-stroke(u,.48,.55,.87,.97))
        g.scale.y=1-.88*stroke(u,.038,.084,.106,.16)
      })
    }
  }],

  stars:[103,'winking is the star language','An Accomplice at 27','The smallest witness has agreed to turn a blind eye.',6.7,b=>{
    b.base(plum,659,463,'cushion')
    const m=b.m
    for(const k of signs) {
      post(m,[k*118,358,-33],25,boxwood)
      m.block(milk,[0,k<0?89:376,-38],[323,41,113],6)
    }
    m.block(ink,[0,228,-80],[207,282,17],7)
    const door=b.part('The last guest',[-98,225,-27],m=>{
      m.block(jade,[98,0,0],[194,253,19],4)
      for(const k of signs)wire(m,brass,10,oval(148,77,6).map(([x,y])=>[x+99,y+61*k]),3.4)
      for(const path of [
        [[65,76],[81,86],[91,83],[96,70],[70,39],[100,39]],
        [[110,84],[140,84],[121,39]],
      ])m.tube(gilt,path.map(([x,y])=>[x,y,13]),4,8)
      jewel(m,[155,0,11],10)
    })
    const milky=b.rock('Winking language',[0,480,-42],m=>{
      for(let i=-2;i<=2;i++) {
        const x=i*111,y=45-22*i*i
        m.rod(rose,O,[x,y,0],4)
        star(m,[x,y,0],i===2?34:60,lemon)
      }
    },66,pi,-151)
    const eye=b.part('The smallest witness',[222,-43,8],m=>{
      m.bead(milk,O,[15,15,5],17,11)
      jewel(m,[0,0,5],8,ink)
    },milky)
    return u=>{
      const shut=stroke(u,.081,.288,.811,.95)
      door.rotation.y=-1.39*(1-shut)
      milky.rotation.z=.246*sin(tau*u)
      eye.scale.y=1-.89*(stroke(u,.37,.422,.47,.514)+stroke(u,.59,.64,.668,.722))
    }
  }],
} satisfies Drawer
