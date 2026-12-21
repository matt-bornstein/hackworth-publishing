import {
  O, beat, blush, brass, bronze, cherry, china, cloth, coal, cocoa, cos, ebony, front, gilt,
  ginger, glass, hinge, ink, ivory, jade, lagoon, leafGreen, lift, lilac, marigold, oval, part, pi,
  radial, ring, rosewood, rosette, sequence, signs, silver, sin, straw, tau, tone, toy, wine,
  type Chapter, type Workshop,
} from './clockwork'
import { watch } from './contraptions'
import { book, bow, cap, eye, frond, hat, note, shoe, specs } from './notions'
import { hull, locomotive, roadster, sail } from './transport'

/** A pleated hand fan, including the retaining pin and the fabric's hem. */
function fan(m: Workshop,h: number) {
  const at = (u: number, v: number):[number,number,number]=>{
    const a = (u-.5)*1.87
    return [h*v*sin(a),h*v*cos(a),.044*h*v*cos(30*pi*u)]
  }
  for(const k of signs)m.patch(k>0?wine:blush,30,4,(u,v)=>at(u,.39+.61*v),false,k<0)
  for(let i=0;i<=15;i++) m.rod(brass,O,at(i/15,1),h*.015,h*.009)
  for(const r of [.4,.877,.997])m.tube(gilt,sequence(31,i=>at(i/30,r)),h*.014)
  rosette(m,[0,0,.022*h],h*.093)
}

export const summer = {
  silent: toy('Lights Out at Last', 'After a whole summer of parties the last lamp has put itself to bed.', 6.7, g=>{
    part(g,'Off-duty lamp',O,m=>{
      m.turn(brass,O,[[0,14],[2,16],[4,13],[5,8],[8,5],[13,3],[32,3],[38,7],[41,6]],35)
      m.flutes(jade,O,14,[[6,7,0],[10,9,.671],[18,6,.639],[25,3.29,0]])
      for(const [y,r] of [[1,15],[5,9],[9,8.66],[25,3.84],[30,3.62]])m.hoop(gilt,[0,y,0],r,.666,33,7)
      bow(m,[0,26,5],16)
    })
    const shade=part(g,'Scalloped nightshade',[0,39,0],m=>{
      m.flutes(lilac,O,26,[[-5,20,0],[-3,20.42,1.75],[13,13,1.3],[14,13,0]])
      m.turn(cloth(0xb57f9f),O,[[14,12.94],[13,11.57],[-3,18.471],[-5,19.97]],52,1,false)
      m.hoop(gilt,[0,-5,0],20,.7,42,7)
      for(const k of signs) {
        m.tube(ink,[[k*3,4,15.82],[k*7,2,14.7],[k*11,4,11.876]],.697,8,15)
        for(let j=0;j<3;j++)m.rod(ink,[k*(8+j),3,14-j],[k*(9+j),1,15-j],.33,.123)
      }
      radial(26,a=>m.at(O,[0,a,0],()=>{
        m.tube(gilt,[[0,14,13],[0,-3,20.42],[0,-5,20]],.156,6,6)
        m.rod(gilt,[0,-4,20],[0,-9,20],.246)
        m.bead(blush,[0,-9,20],[.819,1.53,.819],13,6)
      }))
      m.tube(ink,[[0,13,0],[0,21,0],[8,23,0],[15,20,0],[18,13,1]],[13.23,9,6,4,.533],29,22)
      m.hoop(china,[0,14,0],12.51,1.67,33,9)
      m.bead(ivory,[18,13,1],3.37,18,8)
    })
    const chain=part(shade,'Pull cord',[12,-4,5],m=>{
      for(let i=0;i<13;i++)m.bead(brass,[0,-1.33*i,0],.75,10,5)
      m.turn(bronze,O,[[-22,2],[-21,2],[-19,1.25],[-16,1]],17)
    })
    return t=>{ shade.rotation.z=.167+.135*lift(t); chain.rotation.z=-shade.rotation.z+.154*sin(3*t) }
  }),

  train: toy('The Biscuit Local', 'The conductor on the noon train is already half baked.', 4.6, g=>{
    const engine=hinge(g,O,-.278)
    part(engine,'Overheated commuter train',O,m=>locomotive(m,ink))
    const biscuit=part(engine,'Cracker in uniform',[-11,39,0],m=>{
      m.at(O,front,()=>{
        m.disc(ginger,O,11,5,31)
        m.hoop(straw,[0,2.48,0],9.4,.519,36,7)
        radial(19,a=>m.bead(ginger,[10.58*sin(a),0,10.58*cos(a)],[1.93,2.39,1.941],14,7))
        radial(8,a=>m.bead(cocoa,[7.93*sin(a),2.518,7.93*cos(a)],.487))
      })
      for(const k of signs)eye(m,[k*3.86,1,2.8],2.866,ink,-.17*k)
      cap(m,[0,8,0],11.9)
      bow(m,[0,-8,3],11.58,cherry)
      m.bead(marigold,[0,-4,3],[1.47,1.71,1.77],16,7)
    },.321)
    const ticket=part(engine,'Punched ticket',[0,26,8],m=>{
      m.block(ivory,[5,7,0],[8,17,.464],.186)
      for(let i=0;i<4;i++)m.bead(ink,[2,3*i+1,.22],.64)
      for(let i=0;i<7;i++)m.block(cherry,[6,5+1.293*i,.264],[4,.419,.041])
      m.bead(ginger,[1,3,0],[3.265,3.31,2.648],14,7)
    })
    return t=>{
      ticket.rotation.z=-.639+.493*sin(5*t)
      biscuit.rotation.z=.112*sin(2*t)
      biscuit.position.y=39+1.191*lift(5*t)
    }
  }),

  salon: toy('A Fan of Its Own', 'The electric fan has requested a small hand fan. The heat is quite unreasonable.', 3.8, g=>{
    const desk=hinge(g,[-6,0,-3],.178)
    part(desk,'Desk fan cage',O,m=>{
      m.turn(jade,O,[[0,13],[2,16],[5,14],[8,7],[11,4],[30,4],[38,6]],31)
      m.hoop(brass,[0,3,0],15,.79,33)
      m.at([0,39,0],front,()=>{
        m.disc(jade,[0,-6,0],11,15,30)
        m.hoop(gilt,[0,4,0],23,.919,49,8)
        for(const r of [7,16,20])m.hoop(brass,[0,14-r*.29,0],r,.347,41)
        radial(28,a=>m.at(O,[0,a,0],()=>{
          m.tube(brass,[[0,12,4],[0,10,14],[0,7,21],[0,4,23],[0,-2,22],[0,-4,10]],.389,7,14)
          m.bead(silver,[0,4,23],.959,10,5)
        }))
      })
      rosette(m,[0,39,12],5.6)
      m.tube(ink,[[7,6,0],[22,8,6],[23,19,11]],1.49,9,14)
      m.bead(ivory,[23,19,11],2.99,12,7)
    })
    const blades=part(desk,'Slow propeller',[0,39,4],m=>{
      radial(4,a=>m.at(O,[0,0,a],()=>m.at([3,10,0],[0,.341,-.36],()=>{
        m.bead(jade,O,[5.63,10.08,1.093],20,9)
      })))
    })
    const hand=part(desk,'The relief shift',[23,19,12],m=>fan(m,19.571))
    return t=>{blades.rotation.z=2*t;hand.rotation.z=.334+.478*sin(t*5)}
  }),

  sound: toy('Not a Breath of Wind', 'There’s no breeze on the Sound. The sail has decided to flap.', 4.3, g=>{
    const boat=part(g,'Becalmed cutter',O,m=>{
      hull(m,ink)
      m.rod(gilt,O,[0,57,0],.983)
      sail(m,[0,17,0],-21,35,ivory)
      sail(m,[0,17,0],24,27,lagoon)
      m.tube(cherry,[[0,55,0],[5,56,-1],[13,53,1]],[2.437,2.132,.19],10,11)
      for(const x of [-17,17])m.at([x,11,9.1],front,()=>{
        m.hoop(china,O,4.96,1.23,28,8)
        radial(4,a=>m.at(O,[0,a,0],()=>m.block(cherry,[0,0,4.94],[2.31,2.59,2.658],.788)))
      })
    },-.199)
    const wings=signs.map(k=>part(boat,'Borrowed plumage',[0,15,k*8],m=>{
      for(let i=0;i<6;i++) m.at([i-4,0,0],[k*(.44+i*.053),0,i*.101+.49],()=>{
        frond(m,O,17+i*1.25,3.41,tone(china,1-i*.051),k*1.88)
      })
    }))
    return t=>{
      wings.forEach((q,i)=>q.rotation.x=signs[i]*(-.13+.464*sin(3*t)))
      boat.position.y = 5*beat(3*t+pi/2)
      boat.rotation.y = -.191+.091*sin(t)
    }
  }),

  lunch: toy('One Horsepower', 'Tom made a stable out of a garage. His motor is still getting used to the saddle.', 5.2, g=>{
    const auto=hinge(g,O,-.534)
    part(auto,'Saddled coupé',O,m=>{
      roadster(m,ink,cocoa)
      m.tube(cocoa,[[-14,24,0],[-7,21,0],[1,22,0],[4,26,0]],[4.64,5.433,4.44,2.88],14,14)
      for(const k of signs) {
        m.bead(cocoa,[-6,18,k*7],[8,8,3.94],18,9)
        m.rod(rosewood,[-6,21,k*11],[-6,11,k*11],.676)
        m.at([-6,10,k*11],front,()=>m.outline(brass,O,oval(5.51,6.88,2.2),.606))
      }
      m.rod(brass,[3,21,0],[5,29,0],.753)
      m.bead(brass,[5,29,0],1.73,12,6)
    })
    const tail=part(auto,'Horsehair accessory',[-23,13,0],m=>{
      for(let i=-3;i<=3;i++)m.tube(i%2?ginger:cocoa,
        [[0,0,.667*i],[-6,2,.6*i],[-9,-5,i],[-8,-10,.8*i]],[1.36,1.22,.929,.093],9,16)
    })
    return t=>{tail.rotation.x=.496*sin(4*t);tail.rotation.z=-.451*beat(t)}
  }),

  cars: toy('The Golden Voice', 'A change purse gives a recital. Every high note is legal tender.', 5.6, g=>{
    part(g,'Beaded evening purse',O,m=>{
      m.mould(wine,[0,0,0],[[0,oval(32,13,6)],[3,oval(42,18,8)],[18,oval(47,22,9)],[27,oval(34,13,6)]])
      for(const k of signs){
        m.tube(gilt,[[k*18,19,0],[k*25,42,0],[k*18,58,-4],[0,65,-4]],1.07,11,39,false,8)
        m.at([0,28,k*6],[0,0,0],()=>m.outline(gilt,O,oval(36,3,1.4),1.53,9))
        m.bead(gilt,[k*2.54,30,k*6],2.57,15,7)
        eye(m,[k*6,18,10.191],4.49,jade,-.091*k)
      }
      for(let i=-5;i<=5;i++)for(let j=0;j<6;j++)
        m.bead(j%2?gilt:blush,[i*3.27,4+j*1.256+.008*i*i,9+j*.141],.719,10,6)
      m.bead(ebony,[0,12,10],[1.78,2.581,1.62],13,6)
    },-.134)
    const coins=sequence(4,i=>part(g,'Gilt note',O,m=>{
      note(m,O,8.431,brass)
      m.at(O,front,()=>{
        m.disc(gilt,O,2.967,.751,26)
        m.hoop(brass,[0,.429,0],2.629,.247,26)
      })
      rosette(m,[0,0,.417],1.894)
    },i*.2))
    return t=>coins.forEach((coin,i)=>{
      const v=(i/4+t/tau)%1
      coin.position.set(-3+11*sin(7*v),13+54*v,14+7*v)
      coin.rotation.y=.857*sin(t*2+i)
      coin.scale.setScalar(.036+1.053*sin(pi*v)**.424)
    })
  }),

  pursuit: toy('A Perfectly Proper Oxford', 'Tom has his doubts, but this pink Oxford graduated with honors.', 5, g=>{
    part(g,'Scholarly foundation',O,m=>{
      book(m,O,47,8,ink)
      m.at([0,8,0],[0,.181,0],()=>book(m,O,43,7,wine))
    })
    const oxford=part(g,'Pink Oxford',[0,15,-6],m=>{
      shoe(m,O,9.33,blush)
      for(const k of signs)eye(m,[k*3.49,10.987,10.43],2.46,ink,-.118*k)
      specs(m,[0,10.9,12.69],3.19,brass)
      m.turn(ink,O,[[14,7],[19,8.49],[20,8]],23)
      m.block(ink,[0,21,0],[24,2,24],.647)
      m.tube(gilt,[[0,22,0],[10,22.76,3],[13,21,4],[13,13,4]],.579,8,19)
      m.flutes(marigold,[13,12,4],9,[[-3,1.812,.447],[0,1.28,.413],[2,.692,.177]])
      m.bead(gilt,[0,22,0],1.29)
      rosette(m,[0,19,8.18],1.611)
    },.754)
    return t=>{
      oxford.position.y=15+7*beat(2*t)
      oxford.rotation.y=.757+.362*sin(2*t)
      oxford.rotation.z=.184*beat(t*2)
    }
  }),

  fuel: toy('Self Service', 'At a dollar twenty a stop, the pump reckons it can afford its own lemonade.', 4.7, g=>{
    part(g,'Thirsty pump',[-11,0,-3],m=>{
      m.turn(cherry,O,[[0,14],[2,15],[5,13],[7,10],[9,11],[35,11],[37,13],[41,13],[43,9]],34)
      m.flutes(cherry,O,22,[[8,11.39,0],[10,11.79,.732],[30,11.79,.732],[32,11.13,0]])
      for(const [y,r] of [[2,15],[6,11],[9,11.6],[32,11],[37,13],[42,12]]) m.hoop(silver,[0,y,0],r,.543,33,7)
      m.bead(ivory,[0,51,0],10,28,13)
      for(const k of signs)eye(m,[4*k,52,8],2.893,jade,.32)
      watch(m,[0,26,11],7.94,1,20)
      m.tube(coal,[[4,48,8],[20,42,8],[26,29,9],[30,25,10],[30,14,11]],1.277,12,28)
      m.rod(gilt,[30,21,10.6],[30,15,11],1.573)
      m.turn(glass,[30,0,11],[[0,6],[1,7],[18,8],[18,7.46],[2,6]],29)
      m.hoop(gilt,[30,18,11],7.81,.461)
    })
    const lemonade=part(g,'A gallon of lemonade',[19,1,8],m=>{
      m.turn(marigold,O,[[0,6],[14,7.33]],32)
      for(let i=0;i<4;i++)m.at([3*cos(2*i),14,4*sin(2*i)],[i*.429,.622,i],()=>m.block(ivory,O,[3,3,3],.612))
    })
    return t=>{lemonade.scale.y=.84+.281*lift(t)}
  }),

  astoria: toy('An Elevated Profession', 'One of Astoria’s spiders has gone into business directing traffic beneath the girders.', 5.2, g=>{
    part(g,'Riveted span',O,m=>{
      for(const k of signs) {
        m.block(bronze,[k*25,2,0],[11,4,16],.657)
        m.block(ink,[k*25,30,0],[4,56,6],.441)
        for(let i=0;i<6;i++)m.bead(brass,[25*k,6+9*i,3],1.011,10,6)
        for(const j of signs)m.block(bronze,[k*25,29,3.56*j],[6,52,1.06],.274)
        m.rod(ink,[k*24,40,0],[k*8,56,0],1.143)
      }
      m.block(ink,[0,56,0],[62,5,8],.546)
      for(let i=-9;i<=9;i++)m.bead(silver,[3*i,56,4],.534)
      for(let j=0;j<4;j++) m.at([0,35,0],front,()=>m.outline(silver,O,ring(5+4*j,10),.189))
      radial(10,a=>m.at([0,35,0],[0,0,a],()=>{
        const span = Math.min(25/Math.abs(cos(a)),20/Math.abs(sin(a)))
        m.rod(silver,O,[span,0,0],.163)
        for(let i=1;i<=4;i++)m.bead(silver,[4*i,0,0],.511,10,5)
      }))
    })
    const constable=part(g,'Eight-armed traffic detail',[0,34,5],m=>{
      m.bead(ink,O,[11.13,9,8],24,12)
      for(const k of signs){
        eye(m,[k*4.33,2,7],3.46,marigold,-.16*k)
        for(let i=0;i<4;i++)m.tube(ink,[[8*k,6-4*i,0],[k*(15+3*sin(i)),13-7*i,2],[k*20,7-7*i,0]],
          [1.147,.813,.447],9,12)
      }
      cap(m,[0,7,0],9)
      bow(m,[0,-5,7],9)
    })
    const signal=part(constable,'Stop and go',[14,6,4],m=>{
      m.rod(brass,O,[0,11,0],.847)
      for(const k of signs)m.at([0,14,.46*k],front,()=>m.disc(k>0?cherry:leafGreen,O,4.56,.841))
      m.at([0,14,0],front,()=>m.hoop(gilt,O,4.51,.62))
    })
    return t=>{ signal.rotation.y=pi*lift(t);constable.position.y=33+1.74*beat(2*t) }
  }),

  plaza: toy('A Suite with a Bath', 'Five cold baths were requested. One duck has checked into the mint julep.', 5.1, g=>{
    part(g,'Frosted julep cup',O,m=>{
      m.turn(silver,O,[[0,14],[1,16],[3,13],[6,12],[28,17],[30,18],[30,17],[26,16]],44)
      m.flutes(silver,O,31,[[4,12.9,0],[6,13,.573],[25,16.84,.593],[27,17,0]])
      for(const [y,r] of [[1,16],[4,13],[27,17],[30,18]])m.hoop(gilt,[0,y,0],r,.512,41)
      radial(18,(a,i)=>m.at([13.66*cos(a),30+.651*sin(i),13.66*sin(a)],[.374,i,.251],()=>{
        m.block(i%2?china:lagoon,O,[4.421,3.15,4.12],.927)
      }))
      m.tube(jade,[[-9,28,-5],[-14,44,-7],[-12,56,-7]],.912,9,15)
      for(let i=0;i<5;i++)m.at([-14,36+i*4,-7],[0,.073*i,i%2?1.033:-.627],()=>frond(m,O,13,5.26,leafGreen))
    })
    const duck=part(g,'Bathing duck',[1,34,2],m=>{
      m.bead(marigold,O,[11,8,12],24,11)
      m.bead(marigold,[0,10,6],8.49,26,13)
      for(const k of signs){
        m.bead(ginger,[k*9,2,0],[3.588,4.31,7.48],19,7)
        eye(m,[k*3.51,11,13],1.91,ink)
      }
      m.bead(cherry,[0,8,15],[5.177,1.443,4.763],20,8)
      m.at([0,16,5],[0,0,.143],()=>hat(m,O,8.99,false,jade))
    })
    return t=>{duck.rotation.y=.546+.317*sin(t);duck.position.y=35+1.811*cos(3*t)}
  }),
} satisfies Chapter
