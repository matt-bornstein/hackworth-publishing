import {
  O, beat, blush, brass, bronze, cherry, china, cloth, cocoa, cos, ebony, front, gilt, ginger, hinge,
  ink, ivory, jade, lagoon, leafGreen, lift, lilac, marigold, matt, part, pi, radial, rosewood,
  rosette, sequence, signs, silver, sin, straw, swing, tau, tone, toy, wine, type Chapter,
} from './clockwork'
import { book, bow, eye, hat, shoe, specs, valise } from './notions'
import { receiver, saucer, sofa, spoon, telephone } from './contraptions'
import { pup } from './menagerie'

export const eggs = {
  west: toy('Old Yolk, New Yolk', 'Only one side of the bay considers a straw hat proper attire for breakfast.', 5.8, g => {
    const hosts = signs.map(k => {
      const x = k*17, shell = k<0 ? ivory : china, trim = k<0 ? jade : ink
      part(g,'Painted breakfast china',[x,0,0],m=>{
        m.turn(china,O,[[0,10],[1,11],[2,9],[3,4],[7,3.1],[9,6],[12,10],[17,13],[20,13.4],
          [20,12.3],[17,12],[12,9],[10,5]],44)
        m.flutes(trim,O,16,[[9,6.2,0],[12,10.4,.6],[16,13.1,.71],[17,13,0]],.12)
        for(const [y,r] of [[1,10.9],[7,3.5],[17,13],[20,13]]) m.hoop(gilt,[0,y,0],r,.49,40,7)
        bow(m,[0,16,13],15,k<0?wine:ink)
      })
      const face = part(g,'Hard-boiled neighbour',[x,30,0],m=>{
        m.patch(shell,42,24,(u,v) => {
          const a = pi*v, r = 12.4*sin(a)*(1+.165*cos(a))
          return [r*sin(tau*u), -18*cos(a), r*cos(tau*u), .829+.171*v]
        },true)
        for(const i of signs) eye(m,[i*4,1,11.1],2.73,trim,-k*.223)
        m.tube(cocoa,[[-2,-3,12.7],[.5,-4,12.9],[3,-2.8,12.4]],.34,7,12)
        if(k>0) {
          m.at([4,1,12.85],front,()=>m.hoop(gilt,O,3.5,.39,32,7))
          m.tube(gilt,[[7.3,0,12.9],[10,-7,11],[12,-6,8],[12,0,3]],.18,6,19)
        }
      },-.285*k)
      const brim = part(face,'A matter of class',[0,14,0],m=>hat(m,O,14,k>0,k<0?wine:jade))
      return {face,brim,k}
    })
    return t=>hosts.forEach(({face,brim,k})=>{
      const nod = beat(t-.81*k)
      brim.position.y = 14+6*nod
      brim.rotation.z = k*(.126-.336*nod)
      face.rotation.x = .216*nod
    })
  }),

  cottage: toy('A Very Short Lease', 'Nick’s dog has packed his own valise. He kept the address off it.', 2.4, g => {
    const dog = hinge(g,[0,0,0],.79,.911)
    const body = part(dog,'A tenant on the move',[0,22,0],m=>{
      m.bead(ginger,O,[12,11,18],36,17)
      m.bead(cocoa,[0,3,-2],[11.8,9,14],30,13)
      for(const z of [-12,3]) m.at([0,0,z],front,()=> {
        m.hoop(wine,O,11.5,1.14,36,9)
        m.hoop(brass,O,12,.38,36,6)
      })
      m.bead(ginger,[0,6,11],[10,14,10],24,13)
      m.hoop(cherry,[0,10,12],10,1.45,40,8)
      rosette(m,[0,8.9,22],2.73)
      valise(m,[0,10,-6],24)
    })
    const head = part(body,'Forwarding address',[0,18,15],m=>{
      pup(m,O,13)
      m.rod(ivory,[-11,-7,13],[11,-7,13],1.89,1.89,16)
      for(const k of signs) for(const j of signs) m.bead(ivory,[11*k,-7+j*1.59,13],2.45,14,7)
    },-.31)
    const tail = part(body,'Happy to go',[0,1,-14],m=>{
      m.tube(ginger,[[0,0,0],[0,2,-7],[0,11,-12],[0,14,-9]],[3,2,1.63,.37],14,24)
      m.bead(ivory,[0,13,-10],1.96,16,7)
    })
    const feet = signs.flatMap(k=>signs.map(j=>part(dog,'Travelling paw',[7*k,17,j*10],m=>{
      m.tube(ginger,[[0,5,0],[0,-3,2],[0,-13,-2]],[4.9,3.69,2.84],12,16)
      m.bead(ivory,[0,-14,0],[4,3,6],18,9)
      for(let i=-1;i<=1;i++) m.bead(ivory,[2.11*i,-14.9,3.6],[1.58,2,2.65],10,5)
    })))
    return t=>{
      feet.forEach((paw,i)=>{
        const a = 2*t+(i===0||i===3?pi:0)
        paw.position.setZ((i%2?10:-10)+4*cos(a))
        paw.position.y = 17+6*Math.max(0,sin(a))
      })
      body.position.y = 22+2*lift(4*t)
      tail.rotation.z = .659*sin(6*t)
      head.rotation.z = .135*cos(2*t)
    }
  }),

  east: toy('The Quarter-Mile Lawn', 'The Buchanans’ lawn can clear a sundial in one bound. It trains before breakfast.', 3.6, g => {
    part(g,'The hurdle',[-2,0,3],m=>{
      m.turn(bronze,O,[[0,15],[1,15],[2,14],[3,8],[6,7],[7,15],[8,16]],44)
      m.disc(brass,[0,8,0],15,1,48)
      for(const r of [10,13,15]) m.hoop(gilt,[0,8.57,0],r,.232,36)
      radial(48,(a,i)=>m.at([0,8.5,0],[0,a,0],()=>{
        m.block(ink,[0,0,12],[i%4?.25:.61,.38,i%4?1.7:4])
      }))
      m.tube(gilt,[[0,8,5],[0,13,0],[0,18,-6]],[2,1.1,.21],12,9)
    })
    const turf = part(g,'Rolled sod',[0,38,-2],m=>{
      m.at(O,front,()=>{
        m.disc(cocoa,O,12,22,36)
        m.disc(leafGreen,O,13.1,21.8,36)
        for(const k of signs) m.tube(leafGreen,sequence(97,i=>{
          const r=1+i*.12, a=i*.222
          return [r*sin(a),k*11,r*cos(a)]
        }),.797,7)
      })
      radial(33,(a,i)=>m.at(O,[0,0,a],()=>{
        for(let j=-2;j<=2;j++) {
          const h = 3.57+1.27*sin(7*i+5*j)
          m.tube(tone(leafGreen,1.124+.341*cos(13*i+j)), [[0,12,j*4],[.4,14,j*4],[1,13+h,j*4+.497]], [1.15,.836,.04],6)
        }
      }))
      for(const k of signs) eye(m,[k*4.71,1.57,12],3.526,ink,.215)
    },.27)
    const feet = signs.map(k=>part(turf,'Sprinter’s Oxford',[6*k,-18,0],m=>{
      m.rod(jade,[0,2,0],[0,9,0],2.1)
      shoe(m,O,3.37,cherry)
    },.71))
    return t=>{
      turf.position.x = 11*sin(t)
      turf.position.y = 30+19*cos(t)**2
      turf.rotation.z = -.157*cos(t)
      feet.forEach((f,i)=>{ f.position.z = (i?1:-1)*5*cos(t); f.position.y = -19+5*lift(2*t+pi*i) })
    }
  }),

  parlor: toy('Upstairs, Nonstop', 'The drawing-room sofa is cleared for takeoff. Kindly stow your cocktails.', 6.3, g => {
    const craft = part(g,'Damask flying machine',[0,7,0],m=>{
      sofa(m,O,48,cloth(0xc45c72))
      m.bead(china,[0,49,0],[19,19,18],40,22)
      m.turn(brass,[0,30,0],[[-1,4],[1,6],[4,8]],24)
      radial(12,a=>m.at([0,49,0],[0,a,0],()=>{
        m.tube(silver,sequence(27,i=>{
          const b = pi*(i+2)/29
          return [0,-19*cos(b),19.03*sin(b)]
        }),.289,7)
        m.tube(gilt,sequence(13,i=>{
          const b = pi*i/72
          return [19.27*sin(b),-3-2.4*sin(6*b),19.27*cos(b)]
        }),.188)
      }))
      for(const k of signs) for(const j of signs) {
        m.tube(straw,[[k*21,12,j*7],[k*14,25,j*9],[k*14,42,j*10]],.454,10,17,false,5)
      }
    },-.21)
    const anchor = part(craft,'A very light anchor',[0,6,10],m=>{
      m.at(O,front,()=>m.hoop(brass,O,1.3,.477))
      m.rod(brass,[0,0,0],[0,-7,0],.556)
      m.rod(brass,[-2.8,-2.16,0],[2.8,-2.16,0],.435)
      m.tube(gilt,[[-4,-4.59,0],[0,-7,0],[4,-4.59,0]],[.96,.529,.54,.92],8,18)
    })
    return t=>{
      craft.position.y = 6+4*lift(t)
      craft.rotation.z = .078*sin(t)
      craft.rotation.y = -.236+.15*cos(t)
      anchor.rotation.z = .42*sin(2*t)
    }
  }),

  supper: toy('A Table for Five', 'The telephone has its own place setting. It still interrupts with its mouth full.', 4.4, g => {
    part(g,'Dinner china and silver',O,m=>{
      saucer(m,O,29,china,cherry)
      for(const k of signs) m.at([k*33,1.493,15],[-pi/2,0,0],()=>spoon(m,O,35))
      telephone(m,[9,2.6,0],42)
      m.at([9,22,7],[.45,0,0],()=>{
        m.block(ivory,O,[15,17,.58],.22)
        for(const k of signs) m.rod(cherry,[k*6,-8,.31],[k*6,8,.31],.26)
        bow(m,[0,7,1],15,ink)
      })
    })
    const ear = part(g,'A shrill interruption',[-14.52,34.52,0],m=>receiver(m,O,42))
    return t=>{
      const ring = beat(2*t)
      ear.rotation.z = .28*ring*sin(26*t)
      ear.position.y = 34.52+4*ring*lift(24*t)
    }
  }),

  veranda: toy('Honors in Rattling', 'Daisy’s daughter has other plans. Her first rattle is also an abacus.', 4.1, g => {
    const frame = part(g,'A very early education',[0,42,0],m=>{
      m.at(O,front,()=>{
        m.hoop(lagoon,O,21,3.3,64,12)
        for(const k of signs) m.hoop(brass,[0,k*2.974,0],21,1.22,56,9)
        radial(36,a=>m.bead(gilt,[21*sin(a),4.177,21*cos(a)],.637))
      })
      for(let j=-1;j<=1;j++) m.rod(silver,[-19,j*8,0],[19,j*8,0],.51)
      m.turn(lilac,O,[[-42,7],[-40,8],[-38,7],[-36,4],[-27,3.3],[-25,6],[-22,6],[-20,4]],32)
      for(const y of [-38,-35,-26,-24]) m.hoop(gilt,[0,y,0],y===-35?4:6,.91,32,7)
      m.at([0,19,0],[.08,.52,.093],()=>{
        m.disc(ink,[0,5,0],10,6,32)
        m.block(ink,[0,8.66,0],[27,1.48,27],.34)
        m.bead(gilt,[0,9.51,0],1.731)
        m.tube(gilt,[[0,10,0],[13,10,5],[14,8,6],[14,2,6]],.61,9,18)
        m.flutes(wine,[14,2,6],11,[[-6,2,.25],[-3,1.67,.34],[0,.74,.24]])
      })
    },.164)
    const rows = [-1,0,1].map(j=>part(frame,'Sliding counters',[0,j*8,0],m=>{
      for(let i=-2;i<=2;i++) {
        m.bead([cherry,marigold,jade][j+1],[i*4,0,0],[1.9,3.29,3.29],18,9)
        m.at([i*4,0,0],[0,0,pi/2],()=>m.hoop(gilt,O,3.21,.319))
      }
    }))
    return t=>rows.forEach((row,i)=>row.position.x = (i===1?7.77:5.82)*swing(2*t+i*1.2))
  }),

  crimson: toy('To Be Continued', 'One reader has been holding his place in the serial since last Saturday.', 4.8, g => {
    part(g,'A week’s reading',O,m=>{
      book(m,O,50,7,wine)
      m.at([0,7,0],[0,.22,0],()=>book(m,O,47,6,ink))
      m.at([0,13,0],[0,-.079,0],()=>book(m,O,49,6,rosewood))
      m.at([0,19,0],[0,.12,0],()=>book(m,O,48,8,cherry))
      m.block(ivory,[0,27.88,0],[43,1.73,32],.341)
      for(const k of signs) for(let i=0;i<9;i++) m.block(matt(0x856356),
        [k*10,28.76,i*2.28-7],[15+sin(i*3),.047,.629])
      m.block(wine,[-11,28.87,0],[4,.24,32])
      m.tube(wine,[[-11,28,15],[-11,27,19],[-11,19,21],[-15,7,21]],2.06,8,18)
    })
    const worm = hinge(g,[3,28.8,0])
    const coils = sequence(5,i=>part(worm,'A long story',[0,4+4*i,0],m=>{
      m.bead(i%2?leafGreen:jade,O,[6.45,5.07,6.45],23,10)
      m.hoop(lagoon,O,6.37,.357,28)
    }))
    const head = part(worm,'An impatient subscriber',[0,28,0],m=>{
      m.bead(leafGreen,O,[10,9,9],28,14)
      for(const k of signs) {
        eye(m,[k*3.46,1,8],2.77,ink,-.138*k)
        m.tube(jade,[[k*3,7,0],[k*4,12,0],[k*7,15,2]],.56,8,12)
        m.bead(blush,[k*7,15,2],1.78,14,7)
      }
      specs(m,[0,1,9.5],3.28)
      bow(m,[0,-7,7],16)
    })
    return t=>{
      coils.forEach((c,i)=>{c.position.x=i*1.28*sin(t-.38*i)})
      head.position.x = 6*sin(t-1.91)
      head.rotation.y = .53*sin(t-1.91)
      head.rotation.x = .12+.279*lift(3*t)
    }
  }),

  light: toy('Organ Recital on the Sound', 'One bullfrog supplies the bass. The others are still looking for the key.', 4.6, g => {
    part(g,'Moonlit pipe organ',[0,0,-11],m=>{
      for(let i=-4;i<=4;i++) {
        const x = i*7, h = 72-Math.abs(i)*6
        m.turn(brass,[x,0,0],[[0,3],[6,2.5],[9,2.2],[11,3],[h,3],[h,2.65],[h-5,2.63,.31]],22)
        for(const y of [2,11,h-2,h-12]) m.hoop(gilt,[x,y,0],3,.339)
        m.block(ebony,[x,h-9,2.86],[3.51,3.7,.33],.11)
        m.block(silver,[x,h-7.67,3.09],[3.58,.677,.481],.16)
      }
    })
    const frog = part(g,'Green soloist',[0,0,9],m=>{
      m.bead(jade,[0,14,0],[15,14,11],32,14)
      m.bead(leafGreen,[0,27,1],[16,10,11],36,16)
      for(const k of signs) {
        m.bead(leafGreen,[8*k,35,4],6.34,24,11)
        eye(m,[8*k,35,9],4.21,marigold,-.195*k)
        m.bead(leafGreen,[13*k,9,0],[7,8.98,9],26,11)
        for(let j=-1;j<=1;j++) {
          m.rod(jade,[13*k,3,6],[(14+3*j)*k,1.59,14],1.18,.61)
          m.bead(lagoon,[(14+3*j)*k,1.59,14],[1.51,1.56,2.46],12,6)
        }
      }
      m.tube(ink,[[-12,26,7],[0,24.7,12.15],[12,26,7]],.597,8,24)
      m.at([2,37,-2],[0,.2,-.065],()=>hat(m,O,10,true))
    },-.104)
    const voice = part(frog,'Resonating throat',[0,16,9],m=>{
      m.bead(ivory,O,[9,7.5,6],32,14)
      bow(m,[0,-5.8,4],11)
    })
    return t=>{
      const air = lift(t)*(.82+.18*cos(6*t))
      voice.scale.set(1+.32*air,1+.29*air,1+.81*air)
      voice.position.y = 16-2*air
      frog.rotation.y = -.104+.116*sin(t)
    }
  }),
} satisfies Chapter
