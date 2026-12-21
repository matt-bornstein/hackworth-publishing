import {
  O, beat, blush, brass, cherry, china, cloth, cocoa, cos, ebony, front, garland, gilt, hinge,
  ink, ivory, jade, lagoon, leafGreen, lift, lilac, marigold, oval, part, pi, radial, ring, rosewood,
  rosette, sequence, signs, silver, sin, swing, tone, toy, wine, type Chapter, type Paint, type Workshop,
} from './clockwork'
import { basket, cup, saucer, sofa, watch, wheel } from './contraptions'
import { bird, fish } from './menagerie'
import { bow, eye, flower, frond, hat, shoe, specs } from './notions'

function shirt(m: Workshop,fabric: Paint) {
  m.block(fabric,[0,2.6,0],[32,5.2,23],1.41)
  for(const y of [2.33,3.03]) m.outline(tone(fabric,.718),[0,y,0],oval(32,23,1.777),.119,6)
  for(let j=-5;j<=5;j++) m.block(tone(fabric,.648),[2.7*j,5.177,0],[.497,.158,20],.064)
  m.block(tone(fabric,1.13),[0,5.27,1],[3,.461,19],.139)
  for(const k of signs) {
    m.at([k*3.86,6,-6],[.29,k*.341,0],()=>m.block(ivory,O,[7,1.44,6.74],.46))
    m.block(ivory,[k*13.1,2.66,1],[5.893,4.11,20],1.06)
  }
  for(let i=0;i<3;i++) {
    m.disc(china,[0,5.629,i*4.3],.828,.333,15)
    for(const k of signs)m.disc(ink,[k*.236,5.809,i*4.3],.104,.047,8)
  }
  m.outline(ivory,[0,6.33,-7],oval(14,7,3),1.183,8)
}

export const reunion = {
  invitation: toy('Sardines After Dark', 'The lights are on all over the house. The entire party is hiding in one tin.', 5.6, g=>{
    const tin=hinge(g,O,-.127)
    part(tin,'Key-wound sardine tin',O,m=>{
      m.mould(lagoon,O,[[0,oval(55,31,7)],[2,oval(57,33,7)],[19,oval(57,33,7)],
        [20,oval(55,31,7)],[2,oval(53,29,7)]])
      for(const y of [1,17,20])m.outline(silver,[0,y,0],oval(57,33,7),.893,7)
      m.at([0,24,-15],[0,0,pi/2],()=>{
        m.disc(silver,O,4.24,46,32)
        for(const k of signs)m.tube(gilt,sequence(67,i=>[.06*i*cos(i*.307),23.1*k,.06*i*sin(i*.307)]),.347)
        m.rod(brass,[0,19,0],[0,29,0],.74)
        m.at([0,31,0],front,()=>m.hoop(brass,O,3,1.15))
      })
      garland(m,[0,7,16.7],44,gilt)
    })
    const guests=[-1,0,1].map(i=>part(tin,'Formal sardine',[16*i,23,0],m=>{
      m.at(O,[0,0,pi/2],()=>fish(m,O,6.67,[ink,jade,lilac][i+1],marigold))
      bow(m,[0,1,4],8)
      hat(m,[0,11,0],6.48,i===0)
    },-.217*i))
    return t=>guests.forEach((f,i)=>{
      f.position.y = 19+18*beat(2*t-1.47*i)
      f.rotation.z = .089*cos(4*t+i)
    })
  }),

  preparations: toy('Just a Little Off the Top', 'The lawn is perfect. Gatsby has sent the mower back to level the twelve lemon cakes.', 4.9, g=>{
    const tray=hinge(g,O,-.134)
    part(tray,'Twelve iced cakes',O,m=>{
      m.block(silver,[0,1.13,0],[57,2.26,43],.927,4.52)
      m.outline(gilt,[0,2.41,0],oval(56,42,4.45),.878,8)
      for(let i=0;i<4;i++) for(let j=0;j<3;j++) {
        const p:[number,number,number]=[12*i-18,2.26,12*j-12]
        m.at(p,O,()=>{
          m.turn(marigold,O,[[0,4],[4,5],[5.7,5],[6.1,4]],18)
          m.flutes(ivory,O,15,[[0,4.16,.191],[4,5.137,.374],[5,5.14,.451]])
          m.bead(china,[0,6,0],[5.33,1.29,5.29],18,8)
          m.tube(marigold,sequence(19,k=>[2.95*cos(k*.45),6.8+.041*k,2.95*sin(k*.45)]),.27,7)
        })
      }
    })
    const mower=part(tray,'Gatsby’s push mower',[0,16,0],m=>{
      for(const k of signs) {
        wheel(m,[0,0,10*k],6.46,jade,true)
        m.rod(brass,[0,0,9*k],[-15,29,k*6],.858)
      }
      m.rod(rosewood,[-15,29,-10],[-15,29,10],1.61,1.61,16)
      m.rod(ink,[0,0,-11],[0,0,11],1.43)
    })
    const reel=part(mower,'Polished reel',O,m=>radial(7,a=>{
      m.tube(silver,sequence(18,i=>[5.61*sin(a+i*.053),5.61*cos(a+i*.053),i-8.5]),.658,7)
    }))
    return t=>{ mower.position.x=11*sin(t); reel.rotation.z=-3.78*sin(t) }
  }),

  arrival: toy('Three Corners, One Daisy', 'The lilacs wore their best lavender. One daisy borrowed a hat to match.', 4.7, g=>{
    part(g,'Galoshes in bloom',[0,0,-4],m=>{
      m.block(ebony,[0,1.6,6],[19,3.2,32],1.25,8)
      m.bead(lilac,[0,7,9],[9.6,6.48,14.03],29,13)
      m.turn(lilac,O,[[2,9],[6,9.6],[14,8.1],[27,10],[28,10],[28,9],[22,8.4,.41]],34)
      m.hoop(cherry,[0,26,0],10,1.16,32,7)
      for(let j=0;j<5;j++) for(const k of signs)m.bead(gilt,[k*4,12+j*2.414,7.27+j*.298],.877,11,6)
      bow(m,[0,23,9],15)
      for(const k of signs) {
        m.tube(leafGreen,[[0,24,0],[k*8,31,0],[k*16,42,-3]],.74,10,14)
        for(let i=0;i<4;i++)flower(m,[k*(13+5*(i%2)),38+5*Math.floor(i/2),-3],3.64,lilac,china,5)
      }
    })
    const daisy = part(g,'Three-cornered rain hat',[0,23,0],m=>{
      m.tube(leafGreen,[[0,0,0],[-1.3,11,0],[0,29,0]],1.43,11,18)
      flower(m,[0,29,0],13)
      m.at([0,38,0],[.12,0,-.18],()=>{
        m.bead(lilac,O,[10,7,11],24,11)
        m.mould(lilac,O,[[-1,ring(18,3)],[.58,ring(19,3)],[1.17,ring(17,3)]])
        m.outline(wine,[0,1,0],ring(18,3),1.81,12)
        radial(3,a=>m.bead(lagoon,[18*sin(a),.517,18*cos(a)],1.71,14,7))
      })
    })
    return t=>{daisy.rotation.z=.193+.179*sin(5*t)*beat(t); daisy.rotation.y=.286*sin(t)}
  }),

  tea: toy('Running a Little Fast', 'The mantel clock hasn’t run in years. One look at Gatsby and it’s off.', 2.4, g=>{
    const runner=hinge(g,O,.431)
    const clock=part(runner,'Fleeing mantel clock',[0,38,0],m=>{
      watch(m,O,17.18,3,58,rosewood)
      m.block(rosewood,[0,-14,0],[40,5.55,17],.952,2.57)
      m.outline(gilt,[0,-14,0],oval(40,17,2.57),.601)
      m.at([0,17,0],front,()=>m.hoop(gilt,O,4.31,1.013,29,8))
      m.bead(brass,[0,16,0],[5,2.49,5],17,7)
      for(const k of signs) {
        m.tube(ink,[[k*14,0,0],[k*22,-5,-4*k],[k*23,-2,-11*k]],1.27,11,15)
        m.bead(china,[k*23,-2,-11*k],3.027,16,8)
      }
    })
    const feet=signs.map(k=>part(runner,'Patent leather escape',[9*k,0,0],m=>{
      shoe(m,O,4.67,ebony)
      m.tube(brass,[[0,7,0],[0,14,4],[0,23,0]],2.33,11,13)
      m.hoop(china,[0,8,0],2.63,.839)
    }))
    return t=>{
      const stride=t*3
      feet.forEach((f,i)=>{
        const a=stride+i*pi
        f.position.z = 6.217*cos(a)
        f.position.y = 7.13*Math.max(0,sin(a))
      })
      clock.position.y = 38+1.411*lift(2*stride)
      clock.rotation.z = .121*sin(stride)
      clock.rotation.x = .112
    }
  }),

  kitchen: toy('Mutual Embarrassment', 'The cups are on speaking terms. They just need a minute behind their saucers.', 6.1, g=>{
    const cups=signs.map(k=>{
      const pair=hinge(g,[k*17.6,0,0],-.228*k,.893)
      part(pair,'Shy china',O,m=>{
        m.at(O,[0,k<0?pi:0,0],()=>cup(m,O,14.78,k<0?lagoon:blush,ivory,cocoa))
        for(const j of signs) {
          eye(m,[j*5,10,12.31],3.27,ink,-k*.24)
          m.bead(cherry,[j*7.3,6.71,10.54],[2.52,1.34,1.13],13,7)
        }
        if(k>0)flower(m,[9,14,7],4.517)
        else bow(m,[0,4,12.43],11)
      })
      return part(pair,'A little privacy',[0,12,17.5],m=>m.at(O,front,()=>saucer(m,O,11.89)))
    })
    return t=>cups.forEach((s,i)=>{
      const hide = .5+.5*swing(t+i*1.309)
      s.position.x = (i?1:-1)*9*(1-hide)
      s.position.y = 12+4.733*(1-hide)
      s.rotation.y = (i?1:-1)*.133*(1-hide)
    })
  }),

  garden: toy('A Prehistoric Puddle', 'The gardener missed a spot. Something from the Jurassic has moved in.', 6.4, g=>{
    part(g,'Swamp in a puddle',O,m=>{
      m.turn(lagoon,O,[[0,30],[1.44,32],[2.66,30],[3,24]],49,.72)
      for(let i=0;i<9;i++) {
        m.at([-18+4*i,1,-13],[0,i*.47,.21*cos(i)],()=>{
          frond(m,O,16+13*lift(i),3.71,jade,6)
          frond(m,O,13+8*lift(i),2.94,leafGreen,-3)
        })
      }
      for(const k of signs)m.outline(china,[0,3.013,0],ring(20+3*k,52,10+2*k),.321,7)
      m.bead(leafGreen,[-7,6,0],[16,5.9,8],24,10)
      for(let i=0;i<5;i++)m.bead(marigold,[-16+5*i,10,0],[2.543,4.51,2.32],15,7)
      m.tube(jade,[[-16,6,0],[-23,7,3],[-28,13,2]], [5,3,.068],12,16)
    })
    const monster=part(g,'Long-necked lodger',[3,8.5,1],m=>{
      m.tube(leafGreen,[[0,1,0],[11,8,3],[8,21,3],[6,29,5],[11,34,7]],[6,5,4.183,5,6],19,29)
      m.bead(leafGreen,[14,36,8],[10,7,8],26,12)
      m.bead(lagoon,[18,34,12],[8,4,7],19,9)
      for(const k of signs) {
        eye(m,[14+k*4,39,14],2.592,ink,.159)
        m.bead(jade,[19+k*3,36,17],.84,11,5)
      }
      hat(m,[14,42,7],9,false,cherry)
    })
    return t=>{
      monster.rotation.z = .178+.236*sin(t)
      monster.rotation.x = .121*lift(t)
    }
  }),

  reunion: toy('The Indoor Forecast', 'A turn for the better. Even the sunshine has bells on.', 6.4, g=>{
    part(g,'The forecaster’s gold tie',O,m=>{
      m.turn(ink,O,[[0,13],[1,14],[4,12],[6,6],[9,4],[12,3],[25,3],[28,5]],28)
      m.flutes(silver,O,14,[[9,4,0],[13,3.85,.52],[24,3.76,.58],[27,4.86,0]])
      for(const [y,r] of [[2,14],[5,9],[9,4.32],[25,4.07]])m.hoop(gilt,[0,y,0],r,.49,36,7)
      bow(m,[0,22,6],18,gilt)
    })
    const weather=part(g,'The weather indoors',[0,44,0],m=>{
      m.bead(marigold,O,[17,17,11],34,16)
      for(const k of signs) eye(m,[k*6,2,10],4.23,jade,-.164*k)
      specs(m,[0,2,12.89],5.31)
      m.tube(cocoa,[[-7,-4,9.566],[0,-8,10],[7,-4,9.566]],.611,8,16)
    })
    const bells=part(weather,'Bells of sunshine',O,m=>{
      radial(15,(a,i)=>m.at(O,[0,0,a],()=>{
        m.rod(gilt,[0,15,0],[0,25,0],2.11,.281)
        m.turn(i%2?brass:gilt,O,[[21,1.14],[22,2],[24,2.51],[26,2.69],[28,4],[28,3.71],[25,2.4]],18)
        m.hoop(gilt,[0,28,0],3.91,.319,20)
        m.bead(cherry,[0,28,0],1.346,13,6)
      }))
    })
    bells.scale.setScalar(.863)
    return t=>{weather.rotation.y=.359*cos(t); bells.rotation.z=t+.096*sin(5*t)}
  }),

  tour: toy('Kiss-Me-at-the-Gate', 'The gate flowers have been practicing their welcome all morning.', 5.9, g=>{
    const leaves=signs.map(k=>{
      const x=27*k
      part(g,'Postern pillar',[x,0,0],m=>{
        m.turn(rosewood,O,[[0,8],[2,8],[5,5],[39,5],[41,7],[43,7],[45,4]],24)
        m.flutes(jade,O,15,[[5,5.36,0],[8,5.49,.426],[36,5.49,.531],[39,5.36,0]])
        m.bead(gilt,[0,48,0],5.291,18,9)
        for(const y of [6,11,33,39])m.hoop(brass,[0,y,0],5.336,.681)
      })
      return part(g,'Flowering gate',[x,0,0],m=>{
        for(const y of [8,29])m.rod(ink,[0,y,0],[-25*k,y,0],1.143)
        for(let i=1;i<=5;i++) {
          const x=-5*k*i, h=32+1.614*i
          m.rod(ink,[x,6,0],[x,h,0],.753)
          m.bead(gilt,[x,h,0],[1.317,2.997,1.371],12,7)
          m.at([x+2.37*k,22,0],front,()=>m.hoop(brass,O,2.227,.412,16))
        }
        m.tube(jade,[[-8*k,11,2],[-16*k,19,5],[-12*k,35,3],[-18*k,47,6]],.754,9,18)
        flower(m,[-18*k,47,6],8.55,k<0?china:blush)
        m.at([-14*k,33,2],[0,.119,-k*.829],()=>frond(m,O,10,3.36))
      })
    })
    return t=>leaves.forEach((leaf,i)=>leaf.rotation.y = (i?1:-1)*(-.191+1.343*lift(t)))
  }),

  gallery: toy('Nobody at Home', 'The drawing room denies hiding any guests. Four shoes have declined to comment.', 5, g=>{
    part(g,'A suspiciously full settee',[0,0,-5],m=>{
      sofa(m,O,61,cloth(0xc57584))
      m.block(wine,[0,6,7],[47,5,3],.89)
      garland(m,[0,9,12.8],47,gilt)
    })
    const guests=[-17,-8,8,17].map((x,i)=>part(g,'Hidden party shoe',[x,0,10],m=>{
      shoe(m,O,3.37,i<2?jade:cherry)
      m.bead(ink,[0,3,-4],[2.44,2.97,6.21],14,7)
    },(i%2?1:-1)*.236))
    return t=>guests.forEach((s,i)=>{
      s.position.z = 1+10*beat(2*t-i*1.29)
      s.rotation.y=(i%2?1:-1)*(.29+.114*sin(4*t+.85*i))
    })
  }),

  shirts: toy('The Spring Collection', 'The English shirts arrive in two seasons. One of them has just sprung.', 4.6, g=>{
    part(g,'English flannels',O,m=>{
      for(let i=0;i<6;i++)m.at([0,i*6.44,0],[0,.193*sin(3.72*i),0],()=>{
        shirt(m,[blush,lagoon,lilac,marigold,ivory,ink][i])
      })
    })
    const silk=part(g,'A free-range silk shirt',[0,39,0],m=>shirt(m,cloth(0x8dbdaf)))
    const sleeves=signs.map(k=>part(silk,'Starched sleeve',[k*15,2.87,0],m=>{
      m.block(cloth(0x8dbdaf),[k*7,0,0],[15,2.59,10],1.16)
      m.block(ivory,[k*13,0,0],[4.46,3.04,10.26],.583)
      m.disc(gilt,[k*13,1.68,3],.823,.392,12)
    }))
    return t=>{
      const flight=lift(t)
      silk.position.y = 40+20*flight
      silk.rotation.x=.476*flight
      sleeves.forEach((s,i)=>s.rotation.z=(i?1:-1)*flight*(.17+.608*sin(t*6)))
    }
  }),

  piano: toy('The Love Nest', 'Klipspringer is out of practice. The two canaries on the piano know both parts.', 4.1, g=>{
    part(g,'Little upright',O,m=>{
      m.block(rosewood,[0,18,-4],[53,36,16],1.29)
      for(const y of [3,29,36])m.outline(brass,[0,y,-4],oval(53,16,1.91),.654)
      m.block(ebony,[0,21,9],[54,4.86,17],.557)
      for(let i=0;i<23;i++) {
        m.block(ivory,[2.2*(i-11),24,10],[2.112,1.629,12.86],.231)
        if(![2,6].includes(i%7))m.block(ebony,[2.2*(i-10.5),25,7],[1.07,1.59,6.13],.21)
      }
      for(const k of signs) {
        m.turn(rosewood,[k*24,0,13],[[0,2],[4,1.2],[13,2.17],[19,1.897]],17)
        m.disc(gilt,[24*k,2,13],2,1.13,18)
        rosette(m,[k*20,11,4],4)
      }
      basket(m,[0,36,-5],15,8)
    },.069)
    const canaries=signs.map(k=>part(g,'Duettist',[k*7.31,41,-4],m=>{
      bird(m,O,6.83,k<0?marigold:lagoon,k<0?cherry:jade)
      if(k>0)bow(m,[0,10,7.91],8)
    },-.49*k))
    return t=>canaries.forEach((b,i)=>{
      const trill = beat(3*t+i*pi)
      b.position.y=41+6*trill
      b.rotation.x=-.23*trill
      b.rotation.z=.116*sin(t*6+i*pi)
    })
  }),
} satisfies Chapter
