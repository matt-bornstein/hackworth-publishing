import {
  O, bezel, blueSteel, boxwood, brass, cherry, coral, cos, damson, disc, ebony, front, gilt, ink,
  jade, jewel, leaf, lemon, milk, nickel, oval, paper, pi, pink, plate, plum, post, radial, ring,
  rose, screw, sea, sequence, signs, sin, sky, sqrt, stroke, tau, teak, walnut, wave, wire,
  type Drawer, type P, type Paint, type Workshop, type XY,
} from './bench'
import { blossom, bow, clock, heart, petal, pointer, scroll, spoked, star, wavelet } from './notions'
import { boss, fan, knuckle } from './journey-parts'

// Four open arches leave the horizontal winding train visible from the street.
function steeple(m:Workshop) {
  for(const k of signs)for(const j of signs) {
    m.block(walnut,[k*70,122,j*70],[26,124,26],3)
    m.block(boxwood,[k*70,70,j*70],[38,20,38],2)
    m.turn(teak,[k*70,308,j*70],[[0,14],[20,12],[66,2]],8)
    m.bead(gilt,[k*70,375,j*70],5)
  }
  m.block(teak,[0,249,0],[157,136,157],4)
  for(const y of [184,313]) {
    m.block(walnut,[0,y,0],[184,17,184],4)
    m.outline(gilt,[0,y,0],oval(184,184,7),2)
  }
  radial(4,(a,i)=>m.at([0,0,0],[0,a,0],()=>{
    m.tube(rose,[[-60,119,70],[-41,154,70],[0,174,70],[41,154,70],[60,119,70]],5,8,19)
    if(i===0) {
      clock(m,[0,249,88],54)
      m.at([0,249,111],[0,0,-1.02],()=>pointer(m,41,ink))
      m.at([0,249,118],[0,0,2.1],()=>pointer(m,32,cherry))
    } else for(const k of signs)m.at([k*30,200,80],O,()=>{
      const arch:XY[]=[[-22,0],[-22,72],[-16,89],[0,103],[16,89],[22,72],[22,0]]
      plate(m,ink,0,5,arch)
      wire(m,boxwood,3,arch,3)
      for(let j=0;j<7;j++)m.block(sea,[0,10+10*j,6],[39,5,9],1.2)
      bezel(m,gilt,[0,86,4],7,1.6,14)
    })
  }))
  m.turn(sea,[0,322,0],[[0,93],[12,87],[75,40],[112,10]],12)
  for(let j=0;j<8;j++)m.outline(j%2?blueSteel:brass,[0,326+j*14,0],ring(92-j*10.3,12),2.2)
  m.bead(gilt,[0,435,0],12,18,9)
}

function courier(m:Workshop) {
  for(const k of signs) {
    m.tube(rose,[[-8,-5,9*k],[-13,-29,9*k],[2,-47,k*8],[15,-47,k*8]],3,7,10)
    m.at([-29,0,k*8],[0,.1*k,1.28],()=>petal(m,sea,56,11,3))
  }
  m.bead(sea,O,[46,29,26],30,15)
  m.bead(coral,[17,-8,1],[27,23,25],24,12)
  m.bead(ink,[36,24,0],[25,22,23],24,12)
  for(const k of signs)m.at([43,28,20*k],[0,k<0?pi:0,0],()=>jewel(m,O,6,sky))
  m.rod(brass,[52,21,0],[77,19,0],10,1,12)
}

function toast(m:Workshop) {
  const rim=(s:number)=>[[-81,-90],[-88,-81],[-88,37],[-101,55],[-104,76],[-98,93],[-82,105],
    [-51,109],[0,105],[51,109],[82,105],[98,93],[104,76],[101,55],[88,37],[88,-81],[81,-90]]
    .map<XY>(([x,y])=>[x*s,y*s])
  plate(m,teak,0,31,rim(1))
  for(const k of signs) {
    plate(m,boxwood,16*k,4,rim(.9))
    wire(m,gilt,16*k,rim(.936),2)
    for(let i=0;i<44;i++) {
      const x=58*sin(i*11)+16*cos(i*8.5), y=-70+(i*47)%153
      m.bead(i%3?walnut:paper,[x,y,18*k],[2+i%4,1.3+i%3,1],10,5)
    }
  }
}

function tail(m:Workshop,p:Paint) {
  const fin:XY[]=[[-13,0],[-10,42],[-23,72],[-29,91],[-27,113],[-15,95],[-7,91],[1,98],
    [9,111],[17,119],[24,126],[21,105],[25,81],[9,45],[13,0]]
  plate(m,p,0,14,fin)
  for(const k of signs) {
    wire(m,gilt,k*7,fin,1.6)
    for(let j=0;j<4;j++)m.tube(sky,[[j*3-5,37,k*8],[6+j*4,82,k*8],[14+j*1.3,113,k*8]],1,6,9)
  }
  m.tube(brass,[[15,108,0],[3,118,0],[0,136,0],[0,149,0]],3,8,12)
  m.bead(nickel,[0,149,0],7,20,10)
  m.disc(rose,[0,-27,0],6,65,12)
}

function initial(m:Workshop,p:Paint) {
  const edge=oval(31,197,13,6).map<XY>(([x,y])=>[x,y-98.5])
  plate(m,p,0,10,edge)
  for(const k of signs) {
    wire(m,gilt,k*5,edge,2.1)
    for(let i=1;i<=9;i++) {
      const y=-19*i
      m.tube(i%2?rose:brass,[[-10,y-4,5*k],[0,y+2,6*k],[10,y-4,5*k]],1.32,6,8)
    }
  }
}

function kettle(m:Workshop) {
  // The last turn of the spout is the trunnion; no sliding stream.
  m.tube(jade,[[-116,-78,0],[-74,-75,0],[-45,-45,0],[-27,-12,0],[0,0,0]],
    [35,26,17,14,17],22,36)
  m.bead(brass,O,18,20,12)
  m.tube(walnut,[[-239,-87,0],[-292,-96,0],[-326,-42,0],[-303,12,0],[-238,3,0]],14,16,36)
  m.at([-174,-55,0],O,()=>{
    m.turn(jade,O,[[-92,56],[-87,65],[-78,53],[-62,79],[-36,96],[0,104],[35,91],
      [56,77],[64,61],[73,64]],48)
    for(const [y,r] of [[-87,63],[-76,55],[56,77],[70,63]])m.hoop(gilt,[0,y,0],r,3,44)
    radial(12,(a,i)=>m.at(O,[0,a,0],()=>{
      m.tube(i%2?sky:brass,[[0,-61,80],[15,-20,100],[10,20,98],[0,56,78]],2.4,7,18)
      jewel(m,[-14,-7,102],9,i%2?cherry:sky)
    }))
    m.turn(coral,O,[[72,62],[77,67],[83,60],[101,22],[103,12]],36)
    m.hoop(gilt,[0,77,0],64,3,33)
    m.bead(brass,[0,111,0],[21,16,21],24,11)
  })
}

function yacht(m:Workshop) {
  m.bead(teak,[0,-24,0],[29,21,14],20,9)
  m.turn(cherry,O,[[-10,31],[5,51],[10,52]],32,.5)
  m.outline(gilt,[0,10,0],ring(52,32,26),2)
  m.rod(walnut,O,[0,112,0],3,2)
  for(const k of signs) {
    const sail:XY[]=[[5*k,17],[k*41,20],[5*k,k>0?99:82]]
    plate(m,paper,0,3,sail)
    wire(m,brass,2,sail,1.17)
  }
  plate(m,sea,0,3,[[0,112],[25,106],[0,99]])
}

function porthole(m:Workshop,k:number) {
  post(m,[0,350,-51],24)
  m.at([0,350,-51],front,()=>{
    m.turn(walnut,O,[[-16,80],[7,106],[18,99],[70,95],[81,103],[89,101]],40)
    for(const [y,r] of [[5,106],[21,97],[67,96],[82,103]])m.hoop(brass,[0,y,0],r,4,40)
    m.turn(ink,O,[[16,99],[73,97]],44,1,false)
  })
  radial(12,a=>screw(m,[93*cos(a),350+93*sin(a),39],5))
  m.bead(milk,[0,350,37],[83,83,40],36,16)
  disc(m,blueSteel,[104*k,350,68],10,114)
}

function echo(m:Workshop,r:number) {
  m.at(O,front,()=>{
    m.turn(brass,O,[[-42,13],[-10,15],[16,18],[38,.53*r],[51,.87*r],[53,r],
      [58,r],[54,.83*r],[41,.47*r],[28,16],[13,7]],36,1,false)
    m.hoop(gilt,[0,55,0],r,3.2,36,7)
    m.hoop(rose,[0,21,0],20,3)
    m.disc(ink,[0,17,0],10,2,21)
    radial(10,(a,i)=>m.at(O,[0,a,0],()=>{
      m.tube(i%2?coral:rose,[[0,21,20],[0,39,r*.55],[0,54,r*.95]],1.9,6,11)
    }))
  })
}

export const chapter4={
  spires:[2,'consulting them at windy corners','A Windy Corner','The bird has got its bearings. The map is still going round.',8.4,b=>{
    b.base(sea,610,478,'cushion')
    b.m.at([0,0,16],O,()=>steeple(b.m))
    const vane=b.table('The map reader',[0,458,16],m=>{
      m.rod(brass,[0,0,-176],[0,0,179],5)
      m.bead(brass,O,14,20,10)
      m.at([0,0,-171],[0,-pi/2,0],()=>{
        plate(m,cherry,0,7,[[0,24],[0,-24],[69,-9],[69,9]])
        for(let j=0;j<5;j++)m.rod(gilt,[7+j*12,-19+2*j,4],[7+j*12,19-2*j,4],2)
      })
      m.at([0,47,149],O,()=>courier(m))
    },69)
    const wings=signs.map(k=>b.part(`Windward wing ${k}`,[0,48,149+k*21],m=>fan(m,67,sky,sea),vane))
    const chart=b.part('Three stubborn folds',[73,66,149],m=>{
      for(let i=0;i<4;i++)m.at([15*i,-26,i%2?4:-4],[0,0,0],()=>{
        const k=i%2?1:-1
        m.at([0,0,-4*k],[0,.46*k,0],()=>{
          m.block(paper,O,[17,59,2],.6)
          for(const j of signs) {
            m.rod(rose,[-8,24,j],[8,24,j],1)
            m.tube(sea,[[-8,4*k,j],[1,7*k,j],[8,-4*k,j]],1.6,6,10)
            m.bead(jade,[3,-19*k,j],[4,7,1.1])
          }
        })
      })
      star(m,[44,-13,5],8,cherry)
    },vane)
    return u=>{
      vane.rotation.y=tau*u+.29*sin(3*tau*u)
      wings.forEach((w,i)=>w.rotation.x=signs[i]*(1.21+.49*sin(11*tau*u)))
      chart.rotation.z=.21+.7*wave(3*u)+.095*sin(14*tau*u)
    }
  }],

  plunge:[7,'bread and butter','Saved by a Knife','The butter has had a fright. It was quite sure it would land first.',5.9,b=>{
    b.base(coral,714,473,'boat')
    const m=b.m
    for(const k of signs)wavelet(m,[0,60,k*102],524,k>0?95:139,k>0?sea:jade)
    post(m,[-239,160,-11],19)
    const blade=b.part('The last moment',[-239,160,28],m=>{
      disc(m,blueSteel,[0,0,-18],8,50)
      m.at([104,0,0],[0,0,pi/2],()=>{
        m.turn(ebony,O,[[0,12],[18,18],[28,13],[87,19],[159,16],[178,22],[188,12]],22)
        for(const y of [9,17,38,155,170,181])m.hoop(gilt,[0,y,0],y<159?16:21,2.4)
      })
      m.block(nickel,[249,11,0],[298,20,53],4,26)
      for(const k of signs)m.tube(brass,[[112,12,k*26],[147,8,k*26],[309,8,k*26],[371,12,k*26]],1.84,7,14)
      boss(m,[0,0,18],14,coral)
    })
    const slice=b.rack('Butter side out',[38,375,28],toast,'y',104,42,-163)
    const pat=b.part('A slippery customer',[0,0,28],m=>{
      m.block(lemon,O,[87,57,18],5,9)
      for(let j=-3;j<=3;j++)m.tube(paper,[[j*10-5,-21,9],[j*10,6,9],[j*10+3,23,9]],1.15,6,9)
    },slice)
    return u=>{
      slice.position.y=479-208*stroke(u,.082,.338,.54,.925)
      blade.rotation.z=-.207*(1-stroke(u,.237,.338,.651,.86))
      pat.position.y=57-96*stroke(u,.272,.417,.72,.96)
    }
  }],

  fins:[14,'each shark’s tail','Scales in Passing','The railings in the park play nearly the same tune. They seldom play it back.',6.6,b=>{
    b.base(sky,697,455,'boat')
    const m=b.m
    for(const k of signs) {
      post(m,[k*241,383,8],17)
      m.bead(brass,[k*241,416,8],[14,25,14],18,9)
      wavelet(m,[0,60,76*k],431,k>0?91:123,k>0?sea:sky)
    }
    for(const y of [111,383])m.rod(blueSteel,[-241,y,8],[241,y,8],6)
    const fins=[sea,jade,plum,jade,sea].map((p,i)=>{
      const x=68*(i-2)
      m.turn(brass,[x,83,8],[[0,16],[8,14],[34,10],[42,15],[52,13]])
      return b.part(`Shark ${i+1}`,[x,153,8],m=>tail(m,p))
    })
    const pass=b.rack('Over the rail',[0,383,8],m=>{
      m.at(O,[0,0,pi/2],()=>m.turn(cherry,O,[[-38,15],[-29,18],[29,18],[38,15]],24))
      for(const k of signs)m.rod(brass,[0,0,14*k],[0,-76,k*13],6,4)
      boss(m,[0,0,19],13,lemon)
    },'x',160,40)
    const roll=b.part('A fingertip',[0,-76,0],m=>{
      disc(m,rose,O,22,18)
      boss(m,[0,0,13],11,cherry)
    },pass)
    return u=>{
      const x=pass.position.x=-160*cos(tau*u)
      roll.rotation.z=-x/22
      // Two tangent circles, r=22 and r=7, with five millimetres of rise.
      for(const g of fins)g.position.y=153-Math.max(0,sqrt(Math.max(0,29**2-(x-g.position.x)**2))-5)
    }
  }],

  remember:[29,'I’m Wendy','A Capital Memory','When the W folds itself into an I, it has to be told who I am.',7.7,b=>{
    b.base(damson,729,455)
    const m=b.m
    for(const k of signs) {
      post(m,[k*322,465,-45],15)
      blossom(m,[k*322,508,-43],sky,29,5)
    }
    m.rod(nickel,[-324,465,-45],[324,465,-45],6)
    const arms=signs.map(k=>{
      const draw=(m:Workshop)=>{
        initial(m,k<0?cherry:damson)
        disc(m,brass,[0,-197,9],10,27)
        if(k>0)blossom(m,[0,0,10],sky,31,5)
      }
      const at:P=[0,465,k*29]
      const inner=k>0?b.rock('W · first upstroke',at,draw,79,.42):b.part('W · first downstroke',at,draw)
      const outer=b.part(`W · return ${k}`,[0,-197,17],m=>{
        m.at(O,[0,0,pi],()=>initial(m,cherry))
        disc(m,brass,[0,197,-(62+k*29)/2],7,62+k*29)
        blossom(m,[0,197,11],sky,33,5)
        boss(m,[0,0,8],13,lemon)
      },inner)
      return {inner,outer,k}
    })
    const knot=b.part('The name tied on',[0,233,82],m=>{
      m.rod(brass,O,[0,232,0],4)
      m.rod(brass,[0,232,0],[0,232,-56],6)
      bow(m,74,coral)
      for(const k of signs)m.at([k*9,-2,-7],[0,0,pi+k*.38],()=>petal(m,cherry,92,14,6))
    })
    return u=>{
      const open=stroke(u,.125,.449,.747,.957),angle=.104+.731*open
      for(const {inner,outer,k} of arms) {
        inner.rotation.z=k*angle
        outer.rotation.z=-2*k*angle
      }
      knot.rotation.z=.061*sin(4*tau*u)
      knot.position.x=232*sin(knot.rotation.z)
      knot.position.y=465-232*cos(knot.rotation.z)
    }
  }],

  arrows:[35,'a million golden arrows','By Order of the Sun','The sun asked for a show of hands. The vote for the island was unanimous.',8.6,b=>{
    b.base(lemon,661,476,'oval')
    const m=b.m
    post(m,[0,334,45],18)
    m.at([0,334,80],O,()=>{
      disc(m,sea,O,90,47,48)
      bezel(m,brass,[0,0,21],88,4,48)
      m.bead(boxwood,[0,-21,29],[68,17,34],26,12)
      for(let j=-2;j<=2;j++)m.tube(sky,[[-36,-38+j*4,31],[-12,-43+j*4,39],[32,-42+j*4,31]],1.7,6,13)
      m.turn(leaf,[-10,-19,36],[[0,47],[14,39],[21,24],[47,7]],22,.45)
      m.tube(teak,[[32,-13,50],[23,19,48],[34,48,47]],[8,4],8,12)
      radial(6,a=>m.at([34,48,47],[0,a,1.41],()=>petal(m,jade,36,7,4)))
    })
    const dial=b.rock('The sun’s instruction',[0,334,-76],m=>{
      for(const r of [203,225])bezel(m,brass,O,r,6,72)
      radial(10,a=>m.at(O,[0,0,a],()=>{
        m.rod(rose,O,[0,224,0],5)
        disc(m,blueSteel,[0,213,27],7,61)
        jewel(m,[0,227,6],6,coral)
      }))
    },91,pi,-172)
    const rays=sequence(10,i=>{
      const a=i*tau/10
      return b.part(`Golden arrow ${i+1}`,[-213*sin(a),213*cos(a),61],m=>{
        const edge:XY[]=[[-6,8],[-6,-76],[-19,-72],[0,-115],[19,-72],[6,-76],[6,8]]
        plate(m,gilt,0,7,edge)
        wire(m,rose,4,edge,1.47)
        m.rod(brass,[0,0,5],[0,-106,5],3,.5)
        for(const k of signs)m.at([0,0,0],[0,0,k*.39],()=>petal(m,lemon,41,8,4))
        boss(m,[0,0,7],10,cherry)
      },dial)
    })
    return u=>{
      dial.rotation.z=tau*wave(u)
      rays.forEach((g,i)=>g.rotation.z=i*tau/10+1.13*(1-stroke(u,.05+.019*i,.286+.019*i,.65,.965)))
    }
  }],

  resistance:[59,'tea first','A Storm Before Tea','The captain allows one storm in a teacup. Milk goes in afterwards.',7.4,b=>{
    b.base(jade,715,465,'cushion')
    const m=b.m
    m.at([50,60,14],O,()=>{
      m.turn(sky,O,[[0,94],[7,131],[21,151],[25,146],[13,82]],42)
      m.hoop(gilt,[0,22,0],149,3,42)
      m.turn(paper,O,[[13,65],[23,71],[27,63],[45,88],[90,111],[138,121],
        [149,128],[146,118],[114,109]],44,1,false)
      m.disc(teak,[0,115,0],110,5,40)
      m.tube(paper,[[112,131,0],[166,132,0],[179,96,0],[150,61,0],[92,58,0]],12,14,26)
      for(const [y,r] of [[24,70],[120,118],[148,126]])m.hoop(gilt,[0,y,0],r,3.5,44)
      radial(10,a=>m.at(O,[0,a,0],()=>{
        for(const k of signs)scroll(m,[0,38,84],[k*29,102,111],sea,2.7)
        m.bead(coral,[0,91,111],[7,12,5],14,8)
      }))
    })
    const pot=b.rock('Hold the milk',[50,385,14],kettle,82,0,-180)
    const tea=b.part('A full spout',[50,383,14],m=>{
      m.tube(rose,[[0,0,0],[-4,-65,0],[2,-160,0],[0,-207,0]],[10,6,4,10],14,23)
      m.tube(gilt,[[5,0,5],[0,-70,5],[5,-166,3],[6,-205,3]],1.3,6,19)
    })
    const ship=b.part('The tea clipper',[104,186,38],yacht)
    return u=>{
      pot.rotation.z=-.812*stroke(u,.034,.34,.655,.937)
      tea.scale.y=.003+.997*stroke(u,.232,.325,.698,.79)
      ship.rotation.z=.07*sin(3*tau*u)+.48*tea.scale.y*sin(5*tau*u)
      ship.position.y=186+tea.scale.y*(12+9*sin(5*tau*u+.94))
    }
  }],

  promise:[94,'Ay, ay, sir','A Pair of Ayes','One aye is for the captain. The other keeps a lookout for the hook.',7.1,b=>{
    b.base(ink,708,474)
    const m=b.m
    m.rod(walnut,[-141,350,-61],[141,350,-61],14)
    const watchers=signs.map(k=>{
      const x=k*117
      m.at([x,0,0],O,()=>porthole(m,k))
      const iris=b.part(`Lookout ${k}`,[x,350,40],m=>{
        m.bead(sea,[0,0,37],[39,39,11],26,13)
        bezel(m,sky,[0,0,42],34,2.6)
        m.bead(ink,[0,0,47],[22,22,6],22,10)
        m.bead(milk,[-8,9,53],6,12,6)
      })
      const wink=b.part(`Answer ${k}`,[x+104*k,350,118],m=>{
        m.rod(rose,O,[-47*k,0,0],10)
        boss(m,[0,0,7],13,sky)
        m.at([-104*k,0,0],O,()=>{
          disc(m,jade,O,94,11,46)
          bezel(m,gilt,[0,0,6],89,4,44)
          m.tube(ink,[[-63,7,6],[-25,-11,6],[25,-11,6],[63,7,6]],6,11,17)
          for(let j=-2;j<=2;j++)m.rod(brass,[j*20,-11+j*j*2,6],[j*26,-28+3*j*j,6],3,1)
        })
      })
      return {iris,wink,k}
    })
    const hook=b.rock('Under observation',[0,521,170],m=>{
      m.turn(damson,O,[[-142,18],[-132,28],[-101,21],[-42,18],[-31,26],[-12,12]])
      for(const y of [-135,-123,-32])m.hoop(gilt,[0,y,0],24,3)
      m.tube(nickel,[[0,-140,0],[0,-237,0],[32,-266,0],[71,-253,0],[76,-218,0],[61,-196,0]],
        [15,14,12,9,6,1],16,43)
      boss(m,[0,0,4],24,cherry)
    },68,pi)
    return u=>{
      hook.rotation.z=.97*sin(tau*u)
      for(const {iris,wink,k} of watchers) {
        iris.position.x=108*k+27*sin(tau*u)
        iris.position.y=350-12*cos(2*tau*u)
        wink.rotation.z=-k*2.03*(1-stroke(u,.38+k*.071,.469+k*.071,.499+k*.071,.612+k*.071))
      }
    }
  }],

  halo:[117,'travel by hat','A Pocket Overhead','Four travellers searched for a pocket. Fortunately John was wearing one on his head.',8.3,b=>{
    b.base(plum,683,471,'oval')
    const orbit=b.table('Halo',[0,188,0],m=>{
      m.rod(rose,O,[76,0,0],6)
      m.disc(brass,[76,4,0],9,19)
    },65)
    const elbow=b.part('Fold the halo',[76,12,0],m=>{
      m.rod(gilt,O,[76,0,0],5)
      m.disc(brass,[76,42,0],4,89)
      m.hoop(gilt,[0,5,0],9,2)
    },orbit)
    const light=b.part('Frightened light',[76,84,0],m=>{
      star(m,O,41,lemon,7)
      for(const k of signs)m.at([k*19,6,0],[0,0,-k*.86],()=>petal(m,sky,44,9,6))
    },elbow)
    // The crown is hollow. The two links double back before the brim drops.
    const shade=b.rack('The black topper',[0,309,-134],m=>m.at([0,0,134],O,()=>{
      m.turn(ink,O,[[0,96],[0,155],[6,161],[12,155],[14,108],[96,99],[178,111],[198,108],
        [198,0]],52,1,false)
      m.turn(ebony,O,[[190,0],[190,102],[92,92],[1,96]],52,1,false)
      m.turn(damson,O,[[17,109],[49,105]],48,1,false)
      for(const [y,r] of [[7,159],[18,109],[48,106],[192,110]])m.hoop(gilt,[0,y,0],r,2.3,52)
      radial(26,a=>m.at(O,[0,a,0],()=>m.bead(rose,[0,32,107],[3,6,2])))
      m.at([0,33,109],O,()=>bow(m,52,cherry))
    }),'y',104,38,-186)
    return u=>{
      orbit.rotation.y=3*tau*u
      elbow.rotation.y=pi*stroke(u,.26,.398,.755,.89)
      light.rotation.y=-orbit.rotation.y-elbow.rotation.y
      light.rotation.z=.4*sin(6*tau*u)
      shade.position.y=413-208*stroke(u,.413,.532,.643,.744)
    }
  }],

  longTom:[121,'echoed through the mountains','The Echo Committee','Long Tom asked once. The mountains put the question three more times.',6.5,b=>{
    b.base(sea,733,475)
    const m=b.m
    m.block(teak,[-162,80,114],[357,40,158],6,14)
    for(const k of signs)m.rod(blueSteel,[-337,102,114+k*61],[13,102,114+k*61],5)
    const peaks=sequence(3,i=>{
      const x=(i-1)*191,y=451-i*48
      m.at([x,0,-162],O,()=>{
        m.turn(i%2?plum:sea,O,[[60,117],[216,89],[y-34,66],[y+51,49],[y+126,4]],11,.68)
        m.turn(milk,O,[[y+52,52],[y+92,31],[y+134,3]],11,.68)
        for(let j=-2;j<=2;j++)m.rod(sky,[j*36,63,52-6*j*j],[j*23,y-43,44-5*j*j],4,2)
        disc(m,blueSteel,[0,y,59],34,71)
        bezel(m,rose,[0,y,93],33,4)
      })
      return b.part(`Where are they · ${i+1}`,[x,y,-69],m=>echo(m,61-i*8))
    })
    const carriage=b.rack('The report',[-167,207,114],m=>{
      m.block(walnut,[0,-44,0],[210,23,99],3)
      for(const k of signs)m.block(cherry,[0,-26,k*39],[171,55,16],5)
      m.at([0,7,0],[0,0,-1.36],()=>{
        m.turn(blueSteel,O,[[-106,7],[-97,17],[-91,12],[-83,35],[-67,41],[-29,38],
          [106,27],[119,36],[140,35],[140,25],[106,21],[72,20]],30,1,false)
        for(const [y,r] of [[-67,41],[-31,39],[46,33],[116,34],[126,36]])m.hoop(brass,[0,y,0],r,3)
      })
      boss(m,[0,0,47],19,lemon)
    },'x',38,38,-18)
    const wheels=signs.map(k=>b.part(`Truck ${k}`,[56*k,-45,0],m=>{
      disc(m,ebony,O,7,134)
      for(const j of signs)m.at([0,0,j*61],[0,j<0?pi:0,0],()=>spoked(m,55,coral,8))
    },carriage))
    return u=>{
      const recoil=76*stroke(u,.093,.17,.512,.855)
      carriage.position.x=-129-recoil
      wheels.forEach(w=>w.rotation.z=recoil/55)
      peaks.forEach((g,i)=>{
        const t=u-.181*i
        g.position.z=-67+36*stroke(t,.177,.256,.314,.48)
      })
    }
  }],

  lure:[129,'one feeling only','Single Occupancy','Kindness and jealousy have the same key. Only one gets the room.',8.7,b=>{
    b.base(cherry,571,477,'cushion')
    const m=b.m
    for(const k of signs)for(const j of signs)post(m,[k*181,461,133*j],13,walnut)
    m.block(damson,[0,474,0],[398,26,319],6,24)
    for(const j of signs)m.at([0,486,j*130],O,()=>{
      m.tube(gilt,[[-185,0,0],[-117,21,0],[0,97,0],[117,21,0],[185,0,0]],6,9,29)
      for(const k of signs)scroll(m,[k*144,-26,0],[k*39,36,0],rose,4)
      bezel(m,brass,[0,121,0],25,5)
    })
    const room=b.table('A complete change',[0,313,-14],m=>{
      disc(m,walnut,O,136,17,64)
      for(const k of signs)m.at([0,0,10*k],[0,k<0?pi:0,0],()=>{
        bezel(m,gilt,O,131,4,57)
        heart(m,[0,13,4],85,k<0?jade:cherry)
        for(const j of signs) {
          if(k>0)m.at([j*76,4,8],[0,0,-j*.42],()=>petal(m,paper,67,15,11))
          else for(let i=0;i<4;i++)m.rod(brass,[j*(34+12*i),-41+18*i,15],[j*(71+14*i),-83+29*i,19],9,1)
        }
        if(k<0)m.tube(jade,[[0,0,16],[9,66,19],[-12,85,18],[0,109,16]],[6,4,1],8,12)
        else blossom(m,[0,86,12],pink,29)
      })
    },71)
    for(const k of signs)for(const j of signs)m.rod(rose,[k*158,313+j*103,144],[k*181,313+j*103,133],6)
    const doors=signs.map(k=>b.part(`Lock ${k}`,[k*158,313,144],m=>{
      knuckle(m,O,213)
      m.at([-k*78,0,0],O,()=>{
        m.block(plum,O,[153,277,14],3)
        wire(m,brass,8,oval(136,259,24,7),3)
        for(const j of signs)scroll(m,[0,j*122,9],[0,27*j,10],rose,4)
        jewel(m,[-50*k,0,8],13,lemon)
        star(m,[0,0,8],31,pink,6)
      })
    }))
    return u=>{
      room.rotation.y=pi*stroke(u,.202,.342,.726,.852)
      const shut=stroke(u,.041,.191,.353,.48)+stroke(u,.55,.699,.861,.983)
      doors.forEach((g,i)=>g.rotation.y=signs[i]*1.55*(1-shut))
    }
  }],
} satisfies Drawer
