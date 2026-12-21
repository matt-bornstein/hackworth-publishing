import {
  O, beat, brass, bronze, cherry, china, coal, cocoa, cos, ebony, front, garland, gilt,
  ginger, glass, hinge, ink, ivory, jade, lagoon, leafGreen, lift, lilac, marigold, oval, part, pearl,
  pi, radial, ring, rosewood, rosette, sequence, signs, silver, sin, straw, tau, tone, toy, wine,
  type Chapter,
} from './clockwork'
import { telephone, receiver, watch, wheel } from './contraptions'
import { bird, owl, owlHead } from './menagerie'
import { book, bow, cap, eye, flower, frond, hat, letter, note, shoe, valise } from './notions'
import { hull, locomotive } from './transport'

export const westward = {
  reporters: toy('Hot off the Keys', 'The rumor has grown wings before the reporter has even finished the first line.', 5.6, g=>{
    const press=hinge(g,O,-.147)
    part(press,'Portable typewriter',O,m=>{
      m.block(ink,[0,5,0],[43,10,31],1.74,3)
      m.block(ebony,[0,12,-8],[43,13,14],1.467)
      for(let i=0;i<4;i++)for(let j=0;j<10;j++){
        const x=(j-4.5)*3.849+.537*(i-1), y=15-i*1.131,z=.99+i*3.81
        m.disc(brass,[x,(y+8)/2,z],.413,y-8,8)
        m.disc(ivory,[x,y,z],1.546,.711,17)
        m.hoop(brass,[x,y+.311,z],1.399,.192,15)
      }
      m.block(ivory,[0,10,15],[25,.867,2.667],.321)
      m.rod(silver,[-22,19,-4],[22,19,-4],.974)
    })
    const carriage=part(press,'Moving platen',[0,22,-7],m=>{
      m.at(O,[0,0,pi/2],()=>{
        m.disc(ebony,O,4,39,27)
        for(const k of signs) {
          m.disc(silver,[0,21*k,0],1.41,4)
          m.disc(ink,[0,24*k,0],3.13,3)
        }
      })
    })
    const copy=part(carriage,'Unconfirmed story',[0,7,0],m=>{
      m.block(ivory,O,[26,18,.379],.154)
      for(let j=0;j<3;j++)m.block(ink,[-j,4.21-2.27*j,.21],[20-j*2,.634,.119])
    })
    const wings=signs.map(k=>part(copy,'Wings of the press',[13*k,0,0],m=>{
      for(let i=0;i<6;i++)m.at([0,i,0],[0,0,-k*(.524+i*.216)],()=>{
        frond(m,O,15-i*.741,2.97,i%2?china:ivory,1.467)
      })
    }))
    return t=>{
      carriage.position.x=3.514*sin(t)
      copy.position.y=9+17*beat(t)
      wings.forEach((w,i)=>w.rotation.z=signs[i]*.441*sin(8*t))
    }
  }),

  calls: toy('No Forwarding Number', 'The Buchanans took their luggage. Their telephone seems to be following it.', 5.8, g=>{
    const cart=part(g,'Baggage trolley',O,m=>{
      for(const k of signs)for(const j of signs)wheel(m,[k*14,6,10*j],6,ink,true)
      m.block(rosewood,[0,11,0],[44,3,21],.657)
      for(const k of signs)m.rod(brass,[-21,12,k*9],[-23,37,k*9],.897)
      m.rod(rosewood,[-23,37,-9],[-23,37,9],1.343)
      valise(m,[-11,12.5,0],16,jade)
      telephone(m,[10,12.5,0],29)
    },-.263)
    const ear=part(cart,'Packed receiver',[-6.24,34.54,0],m=>{
      receiver(m,O,29)
      m.at([0,2.61,0],[0,0,.159],()=>hat(m,O,8.74,false,ink))
    })
    return t=>{
      cart.position.x=7.421*sin(t)
      ear.rotation.z=.32*cos(3*t)
      ear.position.y=34.54+1.731*beat(6*t)
    }
  }),

  father: toy('Return Postage', 'Klipspringer’s shoes are ready to post themselves. Neither packed an excuse.', 4.8, g=>{
    part(g,'Parcel for Greenwich',O,m=>{
      m.block(ginger,[0,10,0],[48,20,34],1.37)
      m.block(ink,[0,19,0],[49,4,35],.774)
      for(const y of [1.7,17.4,20.7])m.outline(wine,[0,y,0],oval(48.9,35,1.32),.333,7)
      for(const k of signs)m.at([k*14,10.88,0],[0,0,pi/2],()=>{
        m.outline(ivory,O,oval(20.713,35.421,1.29),.473)
      })
      letter(m,[0,21,-8],18)
      bow(m,[0,19,18],16)
    },.168)
    const shoes=signs.map(k=>part(g,'Tennis shoe',[9*k,22,0],m=>{
      shoe(m,O,6.48,china)
      m.outline(cherry,[0,2.14,6.39],oval(10.51,23.42,4.7),.31)
      for(let i=0;i<5;i++) {
        for(const j of signs)m.at([2*j,9.79-i*.457,5.3+i*.807],[.468,0,0],()=>m.hoop(gilt,O,.476,.121,14,6))
        m.tube(wine,[[-2,9.79-i*.457,5.3+i*.807],[0,10.227-i*.457,5.3+i*.807],
          [2,9.79-i*.457,5.3+i*.807]],.217,8,7)
      }
      m.tube(ink,[[0,9,-2],[0,13,-3],[1,18,-2]],.417,7,11)
      m.at([0,20,-2],[0,0,-.336],()=>{
        m.block(ivory,O,[9,6,.517],.376)
        m.block(cherry,[2.4,1,.294],[2.7,2.87,.154],.119)
        for(let i=0;i<3;i++)m.block(ink,[-1.487,-1+i*.727,.297],[4.651,.291,.177])
      })
    },.37*k))
    return t=>shoes.forEach((s,i)=>{
      const skip=beat(2*t+i*pi)
      s.position.y=22+5.1*skip
      s.rotation.x=-.141*skip
      s.rotation.y=signs[i]*(.264+.167*sin(2*t))
    })
  }),

  office: toy('A Remarkable Whistle', 'All the way from Chicago, the whistle comes through a keyhole in the next room.', 5.4, g=>{
    part(g,'The inner office',O,m=>{
      m.block(rosewood,[0,3,-6],[43,6,24],1.053)
      for(const k of signs) {
        m.block(rosewood,[k*18,28,-8],[4,48,15],.451)
        m.block(gilt,[k*17.4,26,-.46],[.919,44,.939])
      }
      m.block(rosewood,[0,51,-7],[43,6,17],.932)
      m.block(ink,[0,27,-21],[36,44,3],.887)
      garland(m,[0,51,1.479],38,gilt)
      m.rod(brass,[-17,14,-9],[17,14,-9],1.427,1.427,17)
      for(const k of signs) {
        m.block(rosewood,[k*18,28,-15],[4,47,11],.577)
        m.turn(gilt,[-16,23+k*11,3],[[-4,.867],[-3,1.311],[2,1.311],[3,.768]],22)
        m.bead(brass,[-16,26+k*11,3],1.491,13,6)
      }
      bird(m,[0,15,-9],7.23,marigold)
      bow(m,[0,26,-1],8,wine)
    })
    const door=part(g,'An indiscreet door',[-16,6,5],m=>{
      m.block(jade,[16,20,0],[32,40,2.416],.873)
      for(const y of [9,30])m.at([16,y,1.31],front,()=>{
        for(const s of [0,3])m.outline(brass,O,oval(25-s,15-s,1.07),.41)
      })
      rosette(m,[27,20,1.18],3.471)
      m.bead(brass,[27,20,3.891],2.36,15,8)
      m.bead(ebony,[23,20,1.41],[1.011,1.73,.537],12,6)
    })
    const tune=sequence(3,i=>part(door,'Whistle',O,m=>note(m,O,6+i,gilt)))
    return t=>{
      door.rotation.y=-.716*lift(t)
      tune.forEach((n,i)=>{
        const v=(i/3+t/tau)%1
        n.position.set(23+4*v,20+25*v,2+7*v)
        n.scale.setScalar(.137+.81*sin(pi*v))
        n.rotation.z=.421*sin(7*v)
      })
    }
  }),

  schedule: toy('A Little Self-Improvement', 'Six fifteen. Even Jimmy’s alarm clock has started doing its dumbbell exercises.', 3.2, g=>{
    part(g,'A boyhood resolve',O,m=>{
      book(m,O,51,8,rosewood)
      m.block(ivory,[0,8,6],[42,1.049,22],.334)
      for(let j=0;j<7;j++){
        m.block(ink,[6,8.557,3+j*1.79],[18+5*sin(j),.079,.613])
        m.block(jade,[-11,8.557,3+j*1.79],[7,.089,.577])
      }
      watch(m,[0,26,-3],13.59,6,15,ink)
      for(const k of signs){
        m.bead(ink,[k*7,11,-3],[4.437,3.009,3.64],16,7)
        m.bead(brass,[k*7,38,-3],[6,4.233,6],16,8)
        m.bead(gilt,[k*7,42,-3],1.521,15,7)
      }
    })
    const arms=signs.map(k=>part(g,'Morning exercise',[k*12,27,-3],m=>{
      m.tube(ink,[[0,0,0],[k*7,4,2],[k*9,14,4]],1.48,11,14)
      m.bead(ivory,[k*9,14,4],2.699,15,7)
      m.at([k*9,14,4],front,()=>{
        m.disc(silver,O,1.113,15,16)
        for(const j of signs){
          m.bead(coal,[0,6*j,0],4.677,20,9)
          m.hoop(brass,[0,6*j,0],4.641,.387,26)
        }
      })
    }))
    return t=>arms.forEach((a,i)=>a.rotation.x=1.856*lift(2*t+i*pi))
  }),

  cemetery: toy('Room Under the Umbrella', 'Owl Eyes brought an umbrella just wide enough to keep one small flower dry.', 7.3, g=>{
    const reader=hinge(g,[-4,0,2],.197)
    part(reader,'Last reader',O,m=>{
      owl(m,O,12.67)
      m.rod(leafGreen,[8,5,10],[17,26,8],.821)
      m.at([11,12,9],[0,0,-1.096],()=>frond(m,O,9,2.747))
      flower(m,[17,26,8],7.126,ivory)
    })
    const head=part(reader,'A gentle bow',[0,30,0],m=>owlHead(m,O,12.671))
    const umbrella=part(g,'Black silk brolly',[0,53,0],m=>{
      m.tube(bronze,[[-11,-32,0],[-18,-35,0],[-20,-31,0],[-16,-27,0],[0,4,0]],.956,10,29)
      for(const k of signs)m.patch(k<0?ink:ebony,80,10,(u,v)=>{
        const a=tau*u,r=29*v, rib=sin(10*pi*u)**2
        return [r*sin(a),15-14*v*v-rib*v+k*.162,r*cos(a),.92+.23*rib]
      },true,k>0)
      radial(10,a=>m.at(O,[0,a,0],()=>{
        m.tube(silver,sequence(16,i=>[0,14.79-14*(i/15)**2,29*i/15]),.163,6)
        m.bead(gilt,[0,1,29],.729,11,6)
      }))
      m.rod(brass,O,[0,18,0],1,.47)
      m.bead(gilt,[0,18,0],1.147,12,6)
    })
    return t=>{ head.rotation.x=.166+.261*beat(t);umbrella.rotation.z=-.097+.054*sin(t) }
  }),

  winter: toy('Westbound Snow', 'A snow globe has reserved a whole train to take its flakes home for Christmas.', 8.6, g=>{
    part(g,'Christmas in a globe',O,m=>{
      m.turn(ink,O,[[0,24],[2,26],[4,26],[7,24],[10,25],[12,24]],42)
      for(const [y,r] of [[2,26],[6,25],[10,25]])m.hoop(gilt,[0,y,0],r,.687,43,7)
      m.bead(glass,[0,34,0],[31,32,31],44,22)
      m.bead(ivory,[0,12,0],[22,5,20],24,11)
      m.block(jade,[0,15,0],[36,2.547,15],.757)
      for(const k of signs)m.rod(rosewood,[-18,17,5*k],[18,17,5*k],.412)
      bow(m,[0,6,25],18)
    })
    const train=part(g,'Christmas special',[0,17,0],m=>locomotive(m,marigold),-.214,.621)
    const flakes=sequence(4,j=>part(g,'Returning snow',[0,0,0],m=>{
      for(let i=0;i<15;i++) {
        const r=14+4*cos(i*5+j),a=i*2.41+j
        m.bead(china,[r*cos(a),9*sin(i*3.718),r*sin(a)],.498+.32*lift(i),10,5)
      }
    }))
    return t=>{
      train.position.x=4.76*sin(t)
      flakes.forEach((f,i)=>{
        const v=(t/tau+i/4)%1
        f.position.y=51-28*v
        f.rotation.y=3*t
        f.scale.setScalar(.036+.964*sin(v*pi)**.177)
      })
    }
  }),

  jordan: toy('Two Bad Drivers', 'Jordan’s golf bag has separated the two drivers. Neither would give way.', 5.2, g=>{
    part(g,'A divided golf bag',O,m=>{
      m.turn(rosewood,O,[[0,16],[3,17],[8,15],[30,15],[34,17],[37,17],[37,15],[24,14,.51]],37,.76)
      for(const [y,r] of [[2,17],[8,15],[31,16],[36,17]])m.outline(cocoa,[0,y,0],ring(r,36,r*.76),.977,7)
      m.block(cocoa,[0,15,11],[18,18,6],2.64)
      m.at([0,15,14],front,()=>m.outline(gilt,O,oval(15,14,3.39),.36))
      rosette(m,[0,15,14.41],4)
      m.tube(straw,[[15,7,0],[26,13,0],[26,25,0],[16,34,0]],1.949,12,23,false,7)
      for(const y of [7,34])m.at([16,y,0],front,()=>{
        m.hoop(gilt,O,2.116,.611,26,7)
        m.disc(brass,[0,1.38,0],1.496,1.54,18)
      })
    })
    const drivers=signs.map(k=>part(g,'A bad driver',[k*11,26,0],m=>{
      m.rod(brass,O,[0,30,0],.927)
      m.bead(rosewood,[-k*2,33,0],[7.879,5.868,6.13],23,9)
      eye(m,[-k*2,34,5.414],3.07,jade,-k*.304)
      cap(m,[-k*2,37,0],6.947,k>0?ink:wine)
      m.at([-k*2,23,5],front,()=>{
        m.hoop(ebony,O,6.116,.781,31,7)
        radial(3,a=>m.rod(silver,O,[6*cos(a),0,6*sin(a)],.516))
        m.disc(brass,O,1.482,2)
      })
      m.rod(brass,[0,23,0],[-k*2,23,5],.64)
    }))
    return t=>drivers.forEach((d,i)=>{
      d.rotation.z=-signs[i]*(.03+.213*lift(t))
      d.rotation.y=-signs[i]*(.214+.341*lift(t))
    })
  }),

  october: toy('The Fifth Avenue Setting', 'The jeweler has set a dog biscuit in gold. No other piece in the window caught Tom’s eye.', 6.7, g=>{
    part(g,'Velvet jewel case',O,m=>{
      m.block(ink,[0,6,0],[49,12,32],1.321,4)
      m.block(wine,[0,12,0],[45,4,28],1.614,3.41)
      m.outline(gilt,[0,11.3,0],oval(49,32,4),.54)
      m.block(brass,[0,11,16],[6,4.621,1.566],.58)
      rosette(m,[0,11,17],1.716)
      radial(34,a=>m.bead(pearl,[17.7*sin(a),15,11*cos(a)],1.38,13,7))
    })
    const lid=part(g,'Satin-lined lid',[0,13,-15.566],m=>{
      m.block(ink,[0,3.686,15.6],[49,8,32],1.657,4)
      m.block(lilac,[0,-.574,15.6],[43,1.8,27],.797,3.743)
      m.outline(gilt,[0,-1,15.6],oval(46,29,4),.54)
      m.at([0,-1.657,16],[pi/2,0,0],()=>rosette(m,O,5.499))
      for(const k of signs)m.at([k*14,-1.592,16],[pi/2,0,0],()=>{
        rosette(m,O,3.798)
        m.bead(pearl,[0,0,1.342],2.331,17,9)
        radial(12,a=>m.bead(gilt,[3.71*cos(a),3.71*sin(a),.773],.496,11,6))
      })
    })
    const biscuit=part(g,'Gold-mounted biscuit',[0,17,0],m=>{
      m.block(gilt,O,[20,3,7],.881)
      m.block(ginger,[0,1.3,0],[20,3,6],.78)
      for(const k of signs)for(const j of signs) {
        m.bead(gilt,[k*10,0,j*2.636],[4.718,2.19,4.171],16,8)
        m.bead(ginger,[k*10,1.64,j*2.636],[4.26,1.531,3.682],16,8)
      }
      for(let i=-3;i<=3;i++)m.bead(cocoa,[i*2.17,2.806,0],.467)
    })
    return t=>{
      const open=.869+.536*lift(t)
      lid.rotation.x=-open
      biscuit.rotation.x=.173+.592*lift(t)
      biscuit.position.y=17+8*lift(t)
    }
  }),

  empty: toy('The Very Last Guest', 'He set out the moment he received the invitation. Tortoises have such trouble finding a cab.', 6.5, g=>{
    part(g,'The overgrown steps',O,m=>{
      for(let i=0;i<3;i++)m.block(ivory,[0,2+4*i,-12+2*i],[52,4,14+4*i],.654)
      for(const k of signs)for(let i=0;i<6;i++)m.at([k*25,1,1-i*3],[.11,i*.487,k*.174],()=>{
        frond(m,O,17+10*cos(i),2.66,tone(leafGreen,.85+.07*i),4)
      })
    })
    const turtle=part(g,'A very late arrival',[0,0,12],m=>{
      m.bead(jade,[0,11,0],[16,10,10],30,12)
      m.outline(gilt,[0,10,0],ring(16.44,34,10),.816,8)
      m.bead(leafGreen,[0,19,5],[9,8,8],23,11)
      for(const k of signs){
        eye(m,[k*4,21,11],2.55,ink,-.293*k)
        for(const j of signs)m.bead(leafGreen,[k*10,3,j*5],[4.621,3,3.519],17,8)
      }
      bow(m,[0,13,12],11,cherry)
      hat(m,[0,25,5],9,true)
      m.at([0,6,11],[.899,.439,.129],()=>letter(m,O,14))
    })
    return t=>{turtle.position.x=5*sin(t);turtle.rotation.y=.184*sin(4*t)}
  }),

  beach: toy('Beating the Current', 'One last boat has borrowed both eggbeaters. The tide still has the upper hand.', 7.2, g=>{
    part(g,'Tide lines',O,m=>{
      m.turn(lagoon,O,[[0,27],[1,30],[3,29],[4,24]],47,.782)
      for(let i=-4;i<=4;i++)m.tube(ivory,sequence(31,j=>[(j-15)*(1.617-.041*i*i),
        3.627+.476*cos(.567*j),i*4+1.627*sin(.567*j)]),.367,6)
    })
    const boat=part(g,'An optimistic skiff',[0,4,0],m=>{
      hull(m,rosewood)
      for(const x of [-13,0,13])m.block(ink,[x,13,0],[6.18,1.876,18],.437)
      m.rod(gilt,[19,11,0],[19,26,0],.721)
      m.bead(jade,[19,27,0],3.26,18,9)
      m.hoop(gilt,[19,26,0],3.311,.418)
    },-.224)
    const beaters=signs.map(k=>{
      const stem=part(boat,'Cranked eggbeater',[0,12,10*k],m=>{
        m.rod(brass,[0,-6,0],[0,21,0],.723)
        m.turn(jade,O,[[18,2],[20,3.159],[26,2.7],[29,3.17],[30,2.043]],22)
        m.at([0,13,0],front,()=>m.hoop(brass,O,5,.63,28,7))
      })
      stem.rotation.x=-k*.533
      const wires=part(stem,'Wire whisk',O,m=>{
        radial(7,a=>m.at(O,[0,a,0],()=>m.tube(silver,[[0,1,0],[0,-5,3.617],[0,-10,3.09],[0,-12,0]],.291,8,17)))
      })
      return {stem,wires}
    })
    return t=>{
      boat.position.x=2.49*sin(t)
      boat.position.y=5+.476*sin(4*t)
      beaters.forEach(({stem,wires},i)=>{
        stem.rotation.z=.34*sin(3*t)
        wires.rotation.y=signs[i]*10*t
      })
    }
  }),
} satisfies Chapter
