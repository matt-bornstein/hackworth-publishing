import {
  O, beat, brass, bronze, cherry, china, cloth, coal, cocoa, cos, ebony, front, garland, gilt,
  ginger, glass, hinge, ink, ivory, jade, lagoon, lift, lilac, marigold, matt, oval, part, pi,
  rosewood, rosette, sequence, signs, silver, sin, straw, swing, toy, wine, type Chapter,
} from './clockwork'
import { basket, watch, wheel } from './contraptions'
import { bird, pup } from './menagerie'
import { bow, cap, eye, flower, hat } from './notions'

export const manhattan = {
  ashes: toy('An Oculist’s Overlook', 'Doctor Eckleburg’s optician has finally prescribed windshield wipers.', 4.7, g=>{
    part(g,'Yellow frames in ash',O,m=>{
      for(let i=0;i<37;i++) {
        const a = i*2.4, d = Math.sqrt(i)*4.38
        m.bead(matt(i%2?0x88858c:0x706966),[d*sin(a),3,d*cos(a)*.74],[6,3,6],12,6)
      }
      for(const k of signs) {
        const x = k*17
        m.tube(marigold,[[x+k*16,30,0],[k*34,29,-6],[k*27,3,-16],[k*21,1.5,-17]],1.37,12,18)
        m.at([x,30,0],front,()=>{
          m.hoop(marigold,O,15.29,1.44,52,12)
          m.hoop(gilt,[0,1,0],14.29,.467,52,7)
          m.hoop(bronze,[0,-1,0],14.46,.46,52,7)
          m.disc(glass,[0,.83,0],14.3,.331,47)
        })
        eye(m,[x,30,-8],12.66,lagoon,-.16*k)
        m.rod(brass,[x,3,0],[x,15,0],1.67)
        rosette(m,[x,16,1],2.53)
      }
      m.tube(marigold,[[-4,36,0],[0,38,0],[4,36,0]],1.47,10,10)
    })
    const wipers = signs.map(k=>part(g,'Lens wiper',[k*17,16,2.36],m=>{
      m.rod(silver,O,[0,15,0],.78)
      m.block(coal,[0,16,0],[1.45,16,1.15],.37)
      m.block(brass,[0,16,.799],[.84,14,.54],.165)
      m.bead(brass,O,1.37,14,7)
    }))
    return t=>wipers.forEach(w=>w.rotation.z=.511*swing(t*2))
  }),

  garage: toy('Delivery Next Week', 'Even Wilson’s fastest tire has taken up with a snail.', 4.5, g=>{
    const snail = hinge(g,[0,0,0],-.19)
    part(snail,'Retreaded shell',[-9,0,0],m=>{
      m.bead(lagoon,[3,5,0],[28,5,10],34,13)
      m.tube(jade,[[-24,6,0],[-9,8,0],[15,9,0],[26,15,0],[28,24,0]],[1.1,7,8.6,7,6],19,38)
      m.bead(lagoon,[28,24,0],[9,8,8],28,13)
      bow(m,[25,16,6],11)
      m.tube(cocoa,[[26,23,7.91],[30,22,7.76],[34,23.8,5.66]],.391,7,12)
      for(let i=0;i<12;i++) m.bead(ginger,[-17+3*i,5,9.29-.019*(i-6)**2],[.757,1.31,.86])
      m.at([0,28,0],front,()=>{
        m.hoop(coal,O,16.11,5.273,49,14)
        m.hoop(coal,[0,-5,0],15.27,3.363,40,10)
      })
    })
    const rim = part(snail,'Pressed steel wheel',[-9,28,5.28],m=>wheel(m,O,18,cherry))
    const stalks = signs.map(k=>part(snail,'Eye stalk',[19+4*k,29,1.6],m=>{
      m.tube(jade,[[0,0,0],[k*1.5,7,0],[k*4,15,2]],[1.64,1.144,.748],10,14)
      m.bead(jade,[k*4,15,2],4.45,20,9)
      eye(m,[k*4,15,4.41],3.24,ink,.159)
    }))
    return t=>{
      snail.position.x = 2.59*sin(t)
      rim.rotation.z = -.14*sin(t)
      stalks.forEach((q,i)=>q.rotation.z = .199*cos(t*3+i))
    }
  }),

  taxi: toy('Fare Setter', 'Myrtle paid ten dollars for the puppy. The ride in his basket is extra.', 4.2, g=>{
    const cab = hinge(g,O,.224)
    part(cab,'Lavender basket cab',O,m=>{
      basket(m,[0,6,0],23,18)
      m.outline(lilac,[0,24,0],oval(50,38,18),1.34,9)
      for(const k of signs) {
        wheel(m,[k*16,7,16],7,lilac)
        wheel(m,[k*16,7,-16],7,lilac)
        m.bead(ivory,[k*8,25,17],[4.85,3.637,4.042],18,8)
        for(let i=-1;i<=1;i++) m.bead(ivory,[k*8+2.64*i,24,20],[1.54,2.29,2],12,6)
      }
      m.bead(ginger,[1,26,0],[12,15,12],23,11)
      m.rod(brass,[22,15,7],[22,36,7],.917)
      m.block(lilac,[22,35,7],[9,8,7],.664)
      watch(m,[22,35,10],3.48,10,0)
    })
    const pilot = part(cab,'Airedale, approximately',[-1,43,1],m=>{
      pup(m,O,13)
      cap(m,[0,9,0],14,lilac)
    })
    const flag = part(cab,'Meter flag',[26,35,7],m=>{
      m.rod(gilt,O,[0,13,0],.61)
      m.block(cherry,[3,10,0],[6,6,.83],.263)
      m.bead(gilt,[0,13,0],.889)
    })
    return t=>{
      flag.rotation.x = pi*.249*(1+swing(t))
      pilot.rotation.z = -.221*sin(2*t)
      pilot.rotation.y = -.199+.38*cos(t)
    }
  }),

  apartment: toy('The Family Sitter', 'An enlargement settles it. The hen in the portrait is wearing Mother’s best bonnet.', 4.8, g=>{
    part(g,'Ornate empty picture frame',O,m=>{
      for(const k of signs) {
        m.block(rosewood,[k*27,31,-3],[7,62,8],1.31)
        m.block(bronze,[k*27,2,0],[9,4,23],1.11)
        m.block(rosewood,[0,31+k*27,-3],[52,7,8],1.31)
        for(const j of signs) rosette(m,[27*k,31+27*j,1.42],3.96)
      }
      m.at([0,31,1.292],front,()=>{
        for(const w of [47.7,50.2,59.7]) m.outline(gilt,O,oval(w,w,3.4,8),.815,8)
      })
      garland(m,[0,56,1],43,gilt)
    })
    const hen = part(g,'Portrait in three dimensions',[0,7.5,-2],m=>{
      bird(m,O,12.21,ivory,ginger)
      m.at([0,35,4],[.091,0,.135],()=>{
        hat(m,O,14,false,lilac)
        flower(m,[-7,5,6],4.96,cherry)
      })
      for(let i=-1;i<=1;i++) m.bead(cherry,[0,41+i*.41,6+3.15*i],[1.417,3.43,2.17],15,7)
      bow(m,[0,20,14],14,wine)
    })
    return t=>{ hen.rotation.y = .703*swing(t); hen.rotation.x = .091*beat(t*4) }
  }),

  lift: toy('Hands Off', 'This elevator lever has appointed itself deputy elevator boy.', 3.9, g=>{
    part(g,'Arched lift quadrant',O,m=>{
      m.block(rosewood,[0,7,0],[51,14,21],1.1,3.2)
      for(const y of [2,12]) m.outline(gilt,[0,y,0],oval(51,21,3.2,8),.48,8)
      for(const k of signs) rosette(m,[k*19,7,10.6],4.59)
      m.at([0,11,0],front,()=>{
        const arc = (r: number) => sequence<[number,number]>(45,i=>[r*cos(pi*i/44),-r*sin(pi*i/44)])
        m.mould(brass,O,[[-4,arc(22)],[2,arc(22)],[3,arc(20)],[3.41,arc(19)]])
        for(const r of [11,14,19]) m.tube(bronze,arc(r).map(([x,z])=>[x,3.49,z]),.57,8)
        m.tube(gilt,arc(21).map(([x,z])=>[x,-4,z]),.73,9)
      })
      m.at([0,13,0],front,()=> {
        // The quadrant is the exposed upper half of a geared drum.
        m.tube(gilt,sequence(49,i=>[29*cos(i*pi/48),0,-29*sin(i*pi/48)]),1.98,12)
        for(let i=0;i<=26;i++) m.at(O,[0,pi*(i/26-.5),0],()=>{
          m.block(i%2?bronze:brass,[0,0,-23],[i%2?1.37:2.06,3,10],.44)
          if(!(i%2)) m.bead(china,[0,2,-25],1.039,12,6)
        })
      })
      rosette(m,[0,13,7],6.3)
    })
    const lever = part(g,'White-gloved reprimand',[0,13,4],m=>{
      m.rod(bronze,O,[0,30,0],2.036,1.289,16)
      m.turn(cherry,O,[[22,2.49],[24,2.87],[29,2.09],[32,2.6]],24)
      m.turn(ivory,O,[[29,5.01],[31,5.4],[35,4.71]],28)
      m.hoop(gilt,[0,31,0],5.32,.72,28)
      rosette(m,[0,31,5.86],1.84)
      m.bead(china,[0,41,0],[7,8,4.11],28,12)
      for(let i=0;i<3;i++) m.bead(china,[5-i*3.79,45,2.96],[2.1,4.8,2.997],16,7)
      m.tube(china,[[5,43,0],[6,53,0],[6,60,2]],[2.4,2.19,1.866],16,16)
      m.bead(china,[6,60,2],1.855,18,9)
      m.tube(china,[[-5,38,0],[-7,41,3],[-4,42,5.5],[0,41,6]],2.39,14,15)
      m.bead(china,[0,41,6],2.37,16,8)
    })
    return t=>{ lever.rotation.z = .391*sin(3*t)*lift(t) }
  }),

  mckee: toy('Watch the Birdie', 'Mr. McKee has spent a fortune on lenses. The bird prefers to come out and look for itself.', 5.9, g=>{
    const camera = hinge(g,O,-.164)
    part(camera,'Plate camera',O,m=>{
      m.block(rosewood,[0,20,-10],[45,40,14],1.93)
      m.block(coal,[0,21,-2],[40,36,3],1.49)
      m.tube(cocoa,[[-12,39,-14],[-10,45,-14],[10,45,-14],[12,39,-14]],1.69,11,18)
      for(const k of signs) {
        m.block(brass,[k*19,20,-3],[3,38,3],.411)
        m.block(brass,[k*15,1.5,10],[3,3,31],.691)
        for(const j of signs) rosette(m,[19*k,20+16*j,0],1.71)
      }
      m.at([0,21,0],front,()=>{
        for(let i=0;i<6;i++) {
          m.mould(i%2?ink:coal,[0,i*2,0],[[0,oval(29,27,2)],[1,oval(34,32,2)],[2,oval(29,27,2)]])
        }
        m.block(rosewood,[0,13,0],[37,3.4,35],.77)
        m.turn(brass,O,[[14,13],[16,14],[18,11],[21,11],[22,12],[23,12],[23,9],[16,9,.31]],44)
        m.disc(ebony,[0,16,0],9,.64,40)
        for(const y of [15,18,22]) m.hoop(gilt,[0,y,0],12,.52,40)
      })
    })
    const birdie = part(camera,'Inspecting the photographer',[0,38,-6],m=>{
      bird(m,O,8,lagoon)
      bow(m,[0,12,10],9)
    })
    return t=>{
      birdie.position.y = 40+9*beat(2*t)
      birdie.rotation.y = -.12+.874*sin(t)
      birdie.position.z = -2
    }
  }),

  penn: toy('The Four O’Clock Sleeper', 'The station clock would like five more minutes.', 6, g=>{
    part(g,'Bench converted to berth',O,m=>{
      const ticking = cloth(0x347287)
      m.block(ticking,[0,10,0],[57,20,39],6,9)
      for(let i=-4;i<=4;i++) m.at([4.676*i,10,0],[0,0,pi/2],()=>{
        m.outline(i%2?china:lagoon,O,oval(19.4,39,6,8),.28,8)
      })
      m.outline(gilt,[0,9.3,0],oval(57,39,9),.62)
      m.block(ivory,[0,21,-3],[53,11,31],4.49,7)
      m.outline(straw,[0,21,-3],oval(53,31,7),.477)
    })
    const clock = part(g,'Sleepy dial',[0,41,-3],m=>{
      watch(m,O,16.64,4,0,ink)
      m.tube(wine,[[0,13,0],[1,21,0],[11,24,0],[19,21,0],[23,14,1]],[12,8.9,6.1,3.64,.87],26,24)
      m.bead(cloth(0xfff6e8),[0,15,0],[14,2.94,11],27,8)
      m.bead(ivory,[23,13,1],3.43,18,8)
      for(const k of signs) m.tube(ink,[[k*3,3,6],[k*6,2.19,6],[k*9,3,6]],.6,7,11)
    })
    return t=>{
      clock.rotation.z = .195*sin(t)
      clock.position.y = 41+1.44*lift(t)
      clock.rotation.x = -.11+.15*beat(t)
    }
  }),
} satisfies Chapter
