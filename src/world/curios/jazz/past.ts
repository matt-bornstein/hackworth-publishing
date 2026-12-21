import {
  O, beat, blush, brass, cherry, china, cocoa, cos, ebony, front, gilt, ginger,
  hinge, ink, ivory, jade, lagoon, leafGreen, lift, lilac, marigold, oval, part, pi, radial, ring, rosewood,
  rosette, sequence, signs, silver, sin, swing, tau, toy, wine, type Chapter, type P, type Paint, type Workshop,
} from './clockwork'
import { cup, saucer } from './contraptions'
import { fish } from './menagerie'
import { bow, eye, flower, frond, hat, letter, note, shoe } from './notions'
import { disc, gramophone, hull, sail } from './transport'

/** A folding scallop. Both valves have the same radial ribs, with a
 * waved rim; the upper half mirrors about the hinge at the back. */
function valve(m: Workshop,k: number) {
  const point = (u: number,v: number,inner: number): P=>{
    const a=(u-.5)*1.898, fluting = .5+.5*cos(28*pi*u)
    const r=3+v*(41-9*a*a+1.95*fluting)
    return [r*sin(a),k*(2.119*fluting-7.262*sin(v*pi))*(1-.78*a*a)+inner*k,r*cos(a)]
  }
  for(const j of [0,1]) {
    m.patch(j?ivory:blush,84,14,(u,v)=>point(u,v,1.417*j),false,k===(j?1:-1))
  }
  m.tube(gilt,sequence(85,i=>point(i/84,1,.7)),.91,7)
}

function foxHead(m: Workshop,coat: Paint) {
  m.bead(coat,O,[11,10,9],28,12)
  for(const k of signs) {
    m.tube(coat,[[k*6,5,0],[k*9,10,0],[k*11,16,-2]],[5,3.1,.08],15,10)
    m.tube(cocoa,[[k*6,6,4],[k*9,10,2],[k*11,15,-1]],[2.37,1.87,.031],11,7)
    m.bead(ivory,[k*4,-2,6],[6,4.61,3.66],20,8)
    eye(m,[k*4,2.46,8],2.43,ink,-.1*k)
  }
  m.tube(ivory,[[0,-3,5],[0,-3,10],[0,-2,13]],[5,3.41,2],16,9)
  m.bead(ebony,[0,-2,13.41],[2.38,1.68,1.91],16,7)
}

export const past = {
  reporter: toy('The Traveling Mansion', 'A reporter has finally located Gatsby’s house. It was making six knots toward New York.', 5.7, g=>{
    part(g,'Bow wave',O,m=>{
      m.turn(lagoon,O,[[0,21],[1,28],[2,31],[3.47,20]],44,.647)
      for(let i=0;i<4;i++)m.outline(china,[0,2.37+i*.397,0],ring(30-i*3,55,19-i*2),.47,8)
    })
    const vessel=part(g,'Rumor under way',[0,3,0],m=>{
      hull(m,ink)
      m.block(ivory,[0,21,0],[33,18,14],.527)
      for(const k of signs) {
        m.at([0,33,k*5],[k*.726,0,0],()=>{
          m.block(jade,O,[38,1.64,14.4],.36)
          for(let i=-8;i<=8;i++)m.rod(gilt,[2.1*i,.812,-7],[2.1*i,.812,7],.11)
        })
        for(let i=-2;i<=2;i++) {
          const x=i*6.66
          m.block(rosewood,[x,22,k*7],[5,10,.927],.132)
          for(const j of signs)for(const l of signs)m.block(marigold,[x+1.128*j,22+2.221*l,k*7.49],[1.83,3.99,.353])
        }
      }
      m.block(cherry,[-11,37,-3],[6,11,6],.251)
      m.block(brass,[-11,43,-3],[7.39,1.73,7.39],.419)
      m.rod(brass,[17,12,0],[17,47,0],.527)
      m.tube(cherry,[[17,46,0],[12,47,-2],[6,44,0]],[2.56,2,.01],8,10)
      for(const k of signs)rosette(m,[13*k,15,7.33],1.99)
    },-.219)
    const smoke=sequence(3,i=>part(vessel,'A puff of gossip',[-11,47+6*i,-3],m=>{
      for(let j=0;j<5;j++)m.bead(ivory,[2.6*cos(j*1.33),1.87*sin(j*1.33),cos(j)],[3,3.1,2.7],13,7)
    }))
    return t=>{
      vessel.position.x=3*sin(t)
      vessel.rotation.z=.069*sin(t*2)
      smoke.forEach((q,i)=>{
        const a=(t/pi+i/3)%1
        q.position.set(-11-12*a,44+a*25,-3)
        q.scale.setScalar(.028+.951*sin(a*pi))
      })
    }
  }),

  cody: toy('A Self-Made Pearl', 'The last clam James Gatz opened on Lake Superior contained a little yacht.', 7.4, g=>{
    const shell=hinge(g,[0,7.25,-21])
    part(shell,'Lower shell',O,m=>valve(m,1))
    const lid=part(shell,'Iridescent lid',[0,1,0],m=>valve(m,-1))
    const yacht=part(shell,'The pearl',[0,4,24],m=>{
      hull(m,china)
      m.rod(brass,[0,12,0],[0,55,0],1)
      sail(m,[0,16,0],23,35,ivory)
      sail(m,[0,17,0],-19,29,jade)
      m.tube(cherry,[[0,53,0],[-6,54,-1],[-14,52,1]],[2,1.91,.032],9,9)
    },-.131,.56)
    return t=>{
      const open=.5+.5*swing(t)
      lid.rotation.x=-1.409*open
      lid.position.y=6.14-4.14*open
      yacht.scale.setScalar(.079+.523*open**3)
      yacht.position.y=1+5*open
      yacht.rotation.y=-.133-.174*sin(t)
    }
  }),

  riders: toy('The Only Taker', 'The Sloanes decline the lemonade. Their horse has been nodding for some time.', 4.8, g=>{
    part(g,'The unclaimed lemonade',[11,0,11],m=>{
      saucer(m,O,18)
      cup(m,[0,1.62,0],13,lagoon,ink,marigold)
      m.at([5,13,8],[pi/2,.217,0],()=>{
        m.disc(marigold,O,4.31,.941)
        m.hoop(ivory,[0,.486,0],3.84,.216)
        radial(8,a=>m.rod(ivory,[0,.484,0],[3.72*cos(a),.483,3.72*sin(a)],.126))
      })
    })
    part(g,'Dappled wooden pony',[-13,0,-7],m=>{
      m.turn(rosewood,O,[[0,13],[2,14],[4,13],[7,10],[9,9]],31)
      m.tube(ginger,[[0,7,0],[-2,20,0],[0,29,2],[2,34,2]],[9.24,8.37,7.6,7.29],22,18)
      for(let i=0;i<11;i++) m.bead(cocoa,[-5,10+2.53*i,-5],[4.37,2.36,4.21],14,6)
      bow(m,[0,15,9],17,ink)
    })
    const head=part(g,'An enthusiastic yes',[-11,36,-4],m=>{
      m.bead(ginger,O,[10,12,10],28,12)
      m.tube(ginger,[[0,0,4],[0,-3,11],[0,-6,19]],[9,7.4,6.11],18,13)
      m.bead(ivory,[0,-6,19],[7,6.33,6],20,9)
      for(const k of signs) {
        m.bead(cocoa,[k*3,-5,24],[1.11,1.71,.94],13,6)
        eye(m,[k*6,3,7],2.91,jade,-.223*k)
        m.tube(ginger,[[k*5,7,0],[k*7,12,1],[k*8,17,0]],[3.681,2.79,.12],13,13)
      }
      m.at([0,-2,12],front,()=>m.hoop(cherry,O,7.89,.876,28,8))
    },.759)
    return t=>{head.rotation.x=.091+.4*beat(3*t); head.rotation.z=-.167*sin(t)}
  }),

  steps: toy('An Invitation Out of Water', 'One of Tom’s strange fish has come dressed for supper. It missed the horses too.', 5.2, g=>{
    part(g,'Engraved invitation',[0,0,1],m=>{
      letter(m,O,42)
      m.turn(lagoon,[0,1.7,-3],[[0,20],[1,24],[3,23],[4,19]],40,.616)
      m.outline(china,[0,5.691,-3],ring(16,42,9),.334)
    },-.21)
    const guest=part(g,'A fish in tails',[0,21,0],m=>{
      fish(m,O,12,lagoon,cherry)
      m.at([6,11,0],[0,.17,-.088],()=>hat(m,O,10,true))
      bow(m,[10,-4,6],10,ink)
      m.at([13,3,6.91],front,()=>m.hoop(gilt,O,3.61,.474,31,7))
      m.tube(brass,[[16,3,7],[17,-4,8],[13,-7,6],[8,-4,7]],.284,7,13)
    })
    return t=>{
      guest.position.y=21+13*beat(t)
      guest.rotation.z=.115*sin(t)*lift(t)
      guest.rotation.y=.134*sin(3*t)
    }
  }),

  dance: toy('A Conservative Foxtrot', 'The fox knows only two steps, but he’s terribly proper about both.', 3.7, g=>{
    const dancer=hinge(g,[0,0,-1],-.28)
    const torso=part(dancer,'Black tie fox',[0,24,0],m=>{
      m.bead(ink,O,[10,13,8],25,13)
      m.bead(ivory,[0,2,3],[6,10,6],20,9)
      bow(m,[0,9,8],13,wine)
      for(let i=0;i<3;i++)m.bead(gilt,[0,5-3*i,8.97],.786)
      for(const k of signs) {
        m.tube(ink,[[k*6,8,0],[k*14,5,0],[k*21,10,3]],[4.11,3.39,2.22],13,14)
        m.bead(ivory,[k*22,11,3],3.147,15,7)
      }
      m.at([0,21,1],[.116,.072,.079],()=>foxHead(m,ginger))
    })
    const tail=part(torso,'Brush',[0,-5,-4],m=>{
      m.tube(ginger,[[0,0,0],[10,-1,-6],[17,5,-10],[22,16,-12]],[2.34,5.49,6.13,4.9],19,19)
      m.tube(ivory,[[21,15,-12],[24,21,-12],[24,28,-13]],[5.01,3.38,.046],16,10)
    })
    const shoes=signs.map(k=>part(dancer,'A dancing shoe',[k*6,0,0],m=>{
      shoe(m,O,3.79)
      m.rod(ink,[0,5,0],[0,17,-1],2.38,3.19)
    },k*.229))
    return t=>{
      dancer.rotation.y=-.716+.397*sin(t)
      torso.rotation.z=.093*sin(t*2)
      tail.rotation.z=.193*cos(4*t)
      shoes.forEach((s,i)=>s.position.set(6*signs[i],4*beat(2*t+i*pi),5*sin(t*2+i*pi)))
    }
  }),

  departure: toy('A Bootleg Menagerie', 'Tom suspects a bootlegger. His first search has turned up a rabbit.', 5.6, g=>{
    part(g,'A tall riding boot',[0,0,-6],m=>{
      shoe(m,O,9.59,cocoa)
      m.turn(rosewood,O,[[12,6.87],[22,9.22],[31,11.41],[37,12.29],[39,12],[39,10.88],[20,7,.22]],32)
      m.flutes(cocoa,O,18,[[14,7.14,0],[24,10.531,.39],[34,12.127,.421],[37,12.341,0]])
      for(const [y,r] of [[31,11.96],[36,12.477],[39,11.46]]) m.hoop(brass,[0,y,0],r,.727)
      rosette(m,[0,34,12.072],2.69)
      m.at([-10,32,7],[0,-.61,-.175],()=>{
        bow(m,[0,-2,1],17,jade)
        flower(m,O,6.21,lilac)
      })
    },.474)
    const rabbit = part(g,'A nervous stowaway',[0,44,-6],m=>{
      m.bead(ivory,O,[10.26,10,9],27,12)
      for(const k of signs) {
        m.at([k*4,10,0],[.153,0,-k*.258],()=>{
          m.bead(ivory,[0,5,0],[3.167,10.37,2.73],17,9)
          m.bead(blush,[0,6,1.55],[2.217,7.94,1.61],17,8)
        })
        eye(m,[k*4,1.59,7.78],2.493,ink,-.184*k)
        m.bead(china,[k*2.139,-2.83,8],[3.38,2.74,3.13],14,7)
        for(let j=-1;j<=1;j++) m.rod(cocoa,[k*3,-3,10.47],[k*13,-3+j*2.73,10],.154,.057)
      }
      m.bead(blush,[0,-1,10.5],[1.71,1.29,1.07],15,7)
    })
    return t=>{
      rabbit.position.y=24+24*lift(t)
      rabbit.rotation.y=.546*sin(3*t)*lift(t)
      rabbit.scale.setScalar(.69+.31*lift(t))
    }
  }),

  past: toy('Yesterday, Take Two', 'Gatsby wound the record backward. Even the notes went back into the horn.', 6.8, g=>{
    part(g,'The garden gramophone',O,m=>{
      gramophone(m)
      for(const k of signs)rosette(m,[k*16,8,17.11],3.461)
    })
    const record=part(g,'A record of the past',[0,17.48,0],m=>disc(m))
    const notes=sequence(4,i=>part(g,'Recalled note',[0,0,0],m=>note(m,O,9+i*.57,i%2?ink:cherry)))
    return t=>{
      record.rotation.y=-3*t
      notes.forEach((q,i)=>{
        const u=1-(t/tau+i/4)%1
        q.position.set(-7+28*u,49+14*u+3*sin(pi*u),10+16*u)
        q.rotation.z=-.37+.51*sin(u*tau)
        q.scale.setScalar(.073+.897*sin(u*pi)**.51)
      })
    }
  }),

  kiss: toy('Concert Pitch', 'Someone had to climb the moonlit ladder and tune the stars before the kiss.', 5.1, g=>{
    part(g,'Steps of moonlight',O,m=>{
      for(const k of signs)m.tube(brass,[[k*16,1,12],[k*14,31,0],[k*11,57,-8]],1.04,13,14)
      for(let i=0;i<7;i++){
        const y=1.33+i*8,z=12-3*i,w=34-1.117*i
        m.block(i%2?china:ivory,[0,y,z],[w,2.66,7],.81)
        m.outline(gilt,[0,y,z],oval(w,7,1.09),.299)
      }
      m.tube(cocoa,[[-11,2,13],[-20,17,4],[-14,27,2],[-15,44,-3]],.371,9,29)
      for(let i=0;i<12;i++) {
        const y=5+i*3.21
        m.at([-14-5*sin(pi*i/10),y,14-.42*y],[0,.246,i%2?1.66:-1.31],()=>{
          frond(m,O,8.66,2.49,[marigold,cherry,ginger][i%3])
        })
      }
      m.rod(leafGreen,[4,3,9],[16,24,8],1.29)
      flower(m,[18,23,10],9,blush)
      m.at([10,12,9],[.213,0,-1.02],()=>frond(m,O,17,4.64,jade))
    },.221)
    const star=part(g,'Celestial tuning fork',[0,47,-7],m=>{
      m.rod(silver,O,[0,10,0],1.15)
      m.tube(silver,[[-6,23,0],[-6,13,0],[0,9,0],[6,13,0],[6,23,0]],1.179,10,21)
      for(const k of signs)m.bead(gilt,[k*6,23,0],1.61,12,7)
      m.at([0,17,4],front,()=>{
        const star=ring(9.61,10).map(([x,z],i):[number,number]=>i%2?[x*.521,z*.521]:[x,z])
        m.mould(marigold,O,[[-1,star],[1,star]])
        m.outline(gilt,[0,1,0],star,.56,9)
      })
      for(const k of signs)eye(m,[k*2.05,17,5.27],1.36,ink)
    })
    return t=>{star.rotation.z=.157*sin(13*t)*beat(t); star.position.y=47+3.554*lift(2*t)}
  }),
} satisfies Chapter
