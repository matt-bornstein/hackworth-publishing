import {
  O, beat, brass, bronze, cherry, china, cocoa, cos, ebony, front, gilt, hinge,
  ink, ivory, jade, lagoon, leafGreen, lift, marigold, oval, part, pearl, pi, radial,
  rosewood, rosette, sequence, signs, silver, sin, swing, tau, tone, toy, wine,
  type Chapter,
} from './clockwork'
import { basket, cup, saucer, spoon, wheel } from './contraptions'
import { bow, eye, flower, frond, hat, letter } from './notions'
import { horn, locomotive, roadster } from './transport'

export const memories = {
  guests: toy('The West Egg Express', 'Nick’s timetable is so full of guests that three hats have to ride on the roof.', 5.4, g=>{
    part(g,'Folded summer timetable',O,m=>{
      for(const k of signs) {
        m.at([k*16,1.82,0],[0,0,-k*.058],()=>{
          m.block(ivory,O,[32,1.63,37],.352)
          for(let i=-6;i<=6;i++) m.block(ink,[0,.822,2.54*i],[29,.051,.143])
          for(let i=-2;i<=2;i++) m.block(ink,[i*6,.821,0],[.183,.079,31])
        })
        m.block(brass,[0,4,8*k],[65,1.577,1.76],.29)
      }
    })
    const pullman = part(g,'Extra accommodation',[0,4.789,0],m=>locomotive(m))
    const hats = sequence(3,i=>part(pullman,'Standing room only',[-14,27+i*7,0],m=>hat(m,O,11,i===2,[ink,wine,jade][i])))
    return t=>{
      pullman.position.x = 7*sin(t)
      hats.forEach((h,i)=>{
        h.rotation.z = .102*sin(t*5+i)
        h.position.y = 27.5+i*7+(i+1)*1.56*beat(t*4-i*.337)
      })
    }
  }),

  rolls: toy('The Honk Section', 'The cream motor’s three-note horn takes a surprising amount of bread to run.', 4, g=>{
    part(g,'Nickel radiator',O,m=>{
      m.block(ebony,[0,14,0],[45,28,12],2)
      m.block(ivory,[0,14,-5],[54,28,10],2.7)
      for(let i=-10;i<=10;i++) m.block(silver,[i*1.897,14,6.2],[.64,24,1.16],.246)
      m.at([0,14,6.499],front,()=>m.outline(silver,O,oval(43,25.5,2),1.19,9))
      rosette(m,[0,17,7],5.82)
      for(const k of signs) m.at([26*k,13,0],front,()=>{
        m.turn(brass,O,[[-5,3],[0,7],[4,7]],22)
        m.bead(china,[0,4,0],[6,2,6],18,8)
        m.hoop(gilt,[0,4,0],6.69,.713,29)
      })
      for(let i=-1;i<=1;i++) {
        const h = 36+8*(1-i*i)
        m.tube(silver,[[i*9,25,-4],[i*16,30,-3],[i*19,h,-4]],2.14,13,19)
        m.at([i*19,h,-4],[.699,0,-.221*i],()=>horn(m,O,9.08))
      }
    })
    const flock = [-1,0,1].map(i=>part(g,'A single honk',[i*22,47+8*(1-i*i),6],m=>{
      m.tube(china,[[0,-3,-4],[0,1,0],[0,6,0],[0,10,2]],3.64,15,16)
      m.bead(china,[0,10,2],6.456,23,11)
      for(const k of signs) eye(m,[k*2.96,11,7],1.774,ink,-.19*k)
      m.bead(marigold,[0,8,10],[3.86,1.49,4.43],18,8)
      m.bead(cherry,[0,7.1,11],[3,.5,3.53],16,6)
    },.221*i))
    return t=>flock.forEach((q,i)=>{
      const call=beat(t*2-i*1.67)
      q.position.y = 46+(i===1?8:0)+4*call
      q.rotation.x = -.343*call
    })
  }),

  ride: toy('A Slightly Western Midwest', 'Gatsby says San Francisco is in the Middle West. His compass is considering it.', 6, g=>{
    part(g,'Brass pocket compass',O,m=>{
      m.turn(brass,O,[[0,24],[1,25],[7,25],[8,24],[8,21],[6,21]],56)
      m.flutes(bronze,O,62,[[1,25.1,0],[2,25.48,.456],[6,25.48,.456],[7,25.1,0]])
      radial(35,a=>m.bead(silver,[24.09*cos(a),8,24.09*sin(a)],.429,10,5))
      m.disc(ivory,[0,6,0],21.83,.933,56)
      m.hoop(gilt,[0,8,0],23,.91,58,9)
      radial(64,(a,i)=>m.at(O,[0,a,0],()=>{
        m.block(ink,[0,6.497,19],[i%4?.263:.677,.218,i%4?1.198:2.69])
        if(i%8===0)m.rod(i%16?brass:ink,[0,6.78,0],[0,6.78,16],1.491,.067)
      }))
      for(const k of signs) m.hoop(bronze,[0,6.58,0],14+2*k,.152,48)
      m.at([0,4,-21],[.079,.173,0],()=>{
        m.block(cherry,[0,12,0],[32,10,11],.744)
        for(let i=-3;i<=3;i++) for(const k of signs)m.block(brass,[4.27*i,21,k*5],[.847,9,.829],.131)
        m.block(ink,[0,26,0],[35,2.594,14],.642)
        for(const k of signs) {
          wheel(m,[k*10,6,4],4,brass,true)
          m.rod(bronze,[k*15,25,0],[k*10,36,0],.633)
        }
        m.rod(bronze,[-19,36,0],[19,36,0],.539)
      })
    })
    const needle = part(g,'Highly impressionable needle',[0,9,0],m=>{
      for(const k of signs) m.tube(k>0?cherry:ink,[[0,0,0],[0,0,k*4],[0,0,k*13]],[1.5,2.207,.029],9)
      m.disc(gilt,O,2.87,5.16,26)
      m.bead(jade,[0,2,0],1.581,16,7)
    })
    return t=>{ needle.rotation.y = .164+tau*lift(t)+.446*sin(9*t)*beat(t) }
  }),

  bridge: toy('Two Lumps of Manhattan', 'The skyline was built one lump at a time. The tongs are adding a penthouse.', 5.5, g=>{
    part(g,'Sugar-bowl city',O,m=>{
      saucer(m,O,30,lagoon,gilt)
      for(const [x,z,n] of [[-17,-5,3],[-6,-10,4],[6,-9,5],[16,-5,3],[0,8,2],[-11,8,1],[11,8,1]]) {
        for(let i=0;i<n;i++) m.at([x,7.6+9.57*i,z],[0,.059*sin(i+x),0],()=>{
          m.block(i%2?ivory:china,O,[9.64,9.61,9.69],.951,1.34)
          for(const k of signs) for(const j of signs) {
            m.block(k*j*i===1?marigold:ink,[k*2,1.73*j,4.854],[1.667,2.27,.306],.177)
            m.block(gilt,[k*4.836,1.73*j,0],[.446,2.31,1.79],.157)
          }
          m.outline(china,[0,4.2,0],oval(10,10,1),.321)
        })
      }
    })
    const tongs = part(g,'Penthouse delivery',[6,56,-9],m=>{
      m.block(ivory,O,[9.6,9.6,9.6],1.17)
      for(const k of signs) {
        m.tube(silver,[[0,13,0],[k*6,12,0],[k*8,8,0],[k*6.36,0,0]],.994,11,21)
        m.bead(silver,[k*6,0,0],[1.35,3.681,3.067],16,8)
        m.block(gilt,[k*1.932,0,4.84],[1.751,3,.219],.11)
      }
    })
    return t=>{
      tongs.position.y=56+10*lift(t)
      tongs.rotation.y=.59*beat(t)
    }
  }),

  cellar: toy('A Fixed Ball', 'Wolfshiem says the Series is fixed. The baseball has the stitches to prove it.', 5.6, g=>{
    part(g,'A tailor’s workbasket',O,m=>{
      basket(m,O,23,16)
      for(const k of signs) m.at([k*21,0,12],[0,0,0],()=>{
        m.disc(rosewood,[0,8,0],4,16,24)
        for(const y of [1,15]) m.disc(brass,[0,y,0],6,2,24)
        for(let i=0;i<13;i++)m.hoop(wine,[0,2+i*.968,0],4.78,.675,24)
      })
    })
    const ball = part(g,'Hand-sewn baseball',[0,29,0],m=>{
      m.bead(ivory,O,17,40,20)
      const seam = (a: number,dt: number) => {
        const b=.691*sin(2*a)+dt
        return [17.03*cos(a)*cos(b),17.03*sin(a)*cos(b),17.03*sin(b)] as [number,number,number]
      }
      m.tube(cocoa,sequence(93,i=>seam(i*tau/93,0)),.236,6,0,true)
      radial(54,a=>m.tube(cherry,[seam(a-.049,-.106),seam(a,0),seam(a-.049,.106)],.277,6,5))
      for(const k of signs) eye(m,[k*5,2,16],3.1,ink,.14)
      bow(m,[0,-7,15.4],14,ink)
      m.at([0,15,0],[0,.5,.117],()=>hat(m,O,14,true))
    })
    return t=>{ ball.rotation.y = .69*swing(t); ball.rotation.z = .106*sin(3*t) }
  }),

  plazaTea: toy('Posture at the Plaza', 'Jordan sits up so straight that even the teaspoon corrects its posture.', 4.9, g=>{
    const chair=hinge(g,O,-.226)
    part(chair,'Very straight chair',O,m=>{
      m.block(rosewood,[0,14,0],[37,5,33],.94,2)
      m.block(wine,[0,17,0],[35,4,31],1.27,3)
      for(const j of signs) for(const k of signs) {
        const x=j*15, z=k*13
        m.turn(rosewood,[x,0,z],[[0,1.54],[2,1.91],[4,1.26],[10,2],[12,2.42],[14,2]],18)
        if(k>0) continue
        m.disc(rosewood,[x,38,z],1.77,48,22)
        m.bead(gilt,[x,62,z],2.59,16,7)
      }
      m.block(rosewood,[0,58,-13],[29,5,3],.8)
      for(let i=-3;i<=3;i++) m.turn(brass,[i*3.53,17,-13],[[0,1],[7,.66],[13,1.16],[22,.713],[37,.83],[40,1.3]],14)
      saucer(m,[0,19,2],15)
      cup(m,[0,20.35,2],11,china,lagoon,cocoa)
    })
    const guest = part(chair,'Best manners',[0,29,2],m=>{
      spoon(m,O,37)
      bow(m,[0,21,0],10,ink)
      for(const k of signs) eye(m,[1.354*k,31,.26],.913,jade)
    })
    return t=>{ guest.rotation.z = .314*(1-swing(t))+.054*sin(7*t)*beat(t) }
  }),

  roadster: toy('A Roadside Attraction', 'Two daisies in a white roadster. Neither has noticed the light change.', 6, g=>{
    const auto = hinge(g,O,-.524)
    part(auto,'White runabout',O,m=>roadster(m,china,jade))
    const riders = signs.map(k=>part(auto,'Daisy and admirer',[-6+6*k,17,1],m=>{
      m.tube(leafGreen,[[0,0,0],[k*5,12,0],[k*5,23,0]],1.069,10,14)
      m.at([k*3,8,0],[0,0,-k*.894],()=>frond(m,O,11,3.36,jade,2.11))
      flower(m,[k*5,24,0],7.391,k<0?china:marigold,k<0?marigold:cocoa)
    },.486-k*.389))
    return t=>riders.forEach((f,i)=>{ f.rotation.z = (i?1:-1)*(.122+.05*lift(t-.32*i)) })
  }),

  bridal: toy('Cold Feet by the Dozen', 'The pearls have voted. They are going back downstairs under their own power.', 5.4, g=>{
    part(g,'Returned to sender',[0,0,-8],m=>{
      basket(m,O,21,21)
      m.at([-5,26,1],[1.048,.11,.293],()=>letter(m,O,27))
      for(let i=0;i<11;i++) {
        const a=.22*i
        m.bead(pearl,[10+6*sin(a),19+5*sin(2*a),4+4.45*a],2.34,16,7)
      }
    })
    const chain = sequence(11,i=>part(g,'A string of runaways',[-26+4.18*i,5,18],m=>{
      const r = i===0?4.29:2.559
      m.bead(pearl,O,r,21,10)
      for(const k of signs) {
        m.rod(gilt,[0,-1,0],[0,-4.14,k*2],.493)
        m.bead(cherry,[-.67,-4.32,k*2],[1.502,.691,1.12],12,6)
        if(i===0) eye(m,[k*1.77,1,3.36],1.397,jade,-.22)
      }
      if(i===0) bow(m,[0,4,0],8,wine)
    }))
    return t=>chain.forEach((bead,i)=>{
      bead.position.set(-26+4.18*i+3*sin(t),5.02+1.553*lift(6*t+i*pi),18+2.11*sin(3*t-i*.54))
    })
  }),

  coast: toy('Shell Service', 'A Santa Barbara guest has rung three times for a room with a better tide.', 4.7, g=>{
    part(g,'Seaside hotel bell',[0,0,6],m=>{
      m.turn(rosewood,O,[[0,18],[2,19],[5,18],[6,16]],40)
      m.turn(brass,O,[[5,15],[7,16],[9,15],[10,13],[15,12],[19,9],[21,5],[21,2]],43)
      for(const [y,r] of [[2,19],[7,16],[10,13],[21,5]])m.hoop(gilt,[0,y,0],r,.473,39)
    })
    const bell = part(g,'Spring button',[0,25,6],m=>{
      m.disc(silver,[0,-2,0],1.47,5)
      m.bead(gilt,O,[4.5,1.44,4.49],19,7)
    })
    part(g,'Crab in residence',[0,17,-8],m=>{
      m.bead(cherry,[0,9,0],[17,10,9],30,13)
      for(const k of signs) {
        for(let j=0;j<4;j++) m.tube(cherry,[[k*10,10,0],[k*(20+2*j),8,-11+6*j],[k*(28+2*j),-8,-13+6*j],
          [k*(25+2*j),-16.9,-13+6*j]],[2.314,1.46,1.13,.046],11,20)
        m.rod(cherry,[k*7,14,1],[k*9,24,3],1.68)
        eye(m,[k*9,24,4],4.51,jade,-.164*k)
        if(k<0) m.tube(cherry,[[-12,8,0],[-23,14,3],[-26,26,7]],2.44,12,18)
      }
      for(const j of signs) m.tube(cherry,[[-26,24,6],[-26+j*4,29,7],[-26+j*2,35,7]],[2.41,2.7,.22],13,11)
      m.at([0,18,-1],[0,0,.112],()=>hat(m,O,8,false,ink))
    })
    const claw = part(g,'Impatient claw',[13,27,-6],m=>{
      m.tube(cherry,[[0,0,0],[6,9,2],[-3,10,11],[-9,6,12]],2.514,12,17)
      for(const k of signs)m.tube(cherry,[[-8,7,12],[-12,5,12+k*3],[-13,0,12+k*2]],[2.87,2.19,.17],12,16)
    })
    return t=>{
      const press=beat(3*t)
      claw.rotation.z=.291*press-.187
      bell.position.y=25-1.64*press
    }
  }),

  park: toy('Twilight Soloist', 'The Central Park crickets hired a banjo player. He works for grass tips.', 3.5, g=>{
    const fiddle = hinge(g,O,.089)
    part(fiddle,'Cricket with banjo',O,m=>{
      for(let i=0;i<15;i++) {
        m.at([3.3*(i-7),.18,-9-2*sin(i)],[0,i*.784,.057*cos(i)],()=>{
          frond(m,O,10+12*lift(i*2.16),2.72,tone(leafGreen,.647+.448*lift(i)),6)
        })
      }
      m.bead(jade,[-7,24,0],[11.51,16,9],28,12)
      for(const k of signs) {
        m.tube(leafGreen,[[-7,21,0],[-7+k*17,25,0],[-7+k*11,2,0]],[4.26,2.94,1.078],13,17)
        m.bead(jade,[-7+11*k,2,3],[3.43,2,7.16],17,8)
        m.tube(bronze,[[-7+k*3,48,0],[-7+k*6,57,0],[-7+k*15,63,2]],.611,8,18)
        m.bead(gilt,[-7+k*15,63,2],1.47,14,5)
      }
      m.bead(leafGreen,[-7,44,0],[12,11,9],26,11)
      for(const k of signs)eye(m,[-7+5*k,46,7],4.19,ink,-k*.121)
      bow(m,[-7,33.96,7],13)
      m.at([-5,17,12],[0,0,-.823],()=>{
        m.block(rosewood,[0,19,0],[5,36,3],.556)
        m.at(O,front,()=>{
          m.disc(rosewood,O,12,6,33)
          m.disc(ivory,[0,3,0],11,.691,35)
          m.hoop(gilt,[0,3.43,0],11.54,.742,32,8)
          radial(16,a=>m.bead(silver,[11.37*sin(a),4.11,11.37*cos(a)],.642,9,5))
        })
        for(let j=0;j<4;j++) m.rod(gilt,[j-1.5,-9,4],[j-1.5,36,2],.104)
        for(let j=0;j<9;j++) m.block(brass,[0,14+j*2,1.7],[5,.451,.726])
      })
      m.tube(jade,[[1,28,0],[17,25,2],[14,34,11]],2.066,13,14)
      m.bead(leafGreen,[14,34,13],[3.18,4.49,2.71],17,7)
    })
    const strum=part(fiddle,'Syncopation',[-16,28,4],m=>{
      m.tube(jade,[[0,0,0],[-8,-7,9],[6,-12,14]],2.16,12,14)
      m.bead(leafGreen,[7,-12,14],3.72,16,8)
    })
    return t=>{ strum.rotation.z=.374*sin(7*t); fiddle.rotation.y=.116*cos(t) }
  }),
} satisfies Chapter
