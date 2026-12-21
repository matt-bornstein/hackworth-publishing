import {
  O, beat, blush, brass, cherry, china, coal, cocoa, cos, ebony, enamel, front, gilt,
  ginger, glass, hinge, ink, ivory, jade, leafGreen, lift, lilac, marigold, matt, oval, part,
  pi, radial, rosewood, rosette, sequence, signs, silver, sin, swing, tau, tone, toy, wine,
  type Chapter,
} from './clockwork'
import { book, bow, eye, flower, frond, hat, note, specs, valise } from './notions'
import { owl, owlHead, pup } from './menagerie'
import { saucer, wheel } from './contraptions'

export const party = {
  party: toy('Orange No. 201', 'The juicer’s quota is two hundred. This fellow has dressed for the party.', 4.8, g=>{
    part(g,'Electric citrus press',O,m=>{
      m.turn(jade,O,[[0,17],[2,18],[4,18],[6,15],[12,13],[14,17]],38)
      m.flutes(jade,O,24,[[5,16,0],[7,15,1],[11,14,1],[13,16,0]],.089)
      m.turn(china,O,[[14,17],[18,22],[20,23],[20,21.4],[16,15],[16,9]],43)
      m.hoop(gilt,[0,20,0],22.46,.52,46,8)
      m.at([0,8.3,14],front,()=>{
        m.disc(brass,O,3.7,2.9,30)
        m.disc(cherry,[0,2,0],2.61,2,24)
      })
      m.tube(coal,[[7,7,-12],[19,3,-16],[24,1.19,-4],[28,1.14,9],[19,1.09,16]],.873,9,34)
      m.block(ebony,[18,1.65,17],[6,3.3,4],.79)
      for(const k of signs) m.block(brass,[13,1.61,17+k],[4,.77,.33])
    })
    const cone = part(g,'Reamer',[0,16,0],m=>{
      m.flutes(silver,O,12,[[0,9,1.37],[4,8.6,1.62],[8,6.76,1.76],[12,3,1.18],[14,.079,0]],.334)
    })
    const orange = part(g,'Dressed citrus',[0,43,0],m=>{
      const zest = enamel(0xf37b1d)
      m.bead(zest,O,13,36,18)
      for(let i=1;i<14;i++) radial(21,(a,j)=>{
        const b=pi*i/14, r=12.98*sin(b)
        if(cos(a+i)> .67 && i>3 && i<11) return
        m.bead(tone(zest,j%3?.78:1.314),[r*sin(a+i),13*cos(b),r*cos(a+i)],.298,6,3)
      })
      for(const k of signs) eye(m,[4.29*k,2,11.44],3.37,jade,-.134*k)
      m.at([0,11,0],[0,.17,-.127],()=>hat(m,O,10,true))
      bow(m,[0,-7.7,10.63],15,jade)
    })
    return t=>{
      cone.rotation.y = 5*t
      orange.position.y = 43+11*beat(t)
      orange.rotation.z = .231*sin(t)*lift(t)
      orange.rotation.y = -.54+.757*lift(t*2)
    }
  }),

  library: toy('An Unabridged Surprise', 'Owl Eyes finally opens a real book. Inside is the pocket edition.', 7.3, g=>{
    const scholar = hinge(g,[-16,0,-11.4],.36,.924)
    part(scholar,'Feathered bibliophile',O,m=>owl(m,O,13.66))
    const head = part(scholar,'Owl eyes',[0,31,0],m=>owlHead(m,O,14))
    const folio = hinge(g,[13,0,14],-.155)
    part(folio,'Hollow morocco binding',O,m=>{
      m.block(wine,[0,.876,0],[37,1.752,27],.377)
      m.block(wine,[0,6,-12.59],[37,11.2,2.55],.551)
      for(const k of signs) {
        for(let i=0;i<9;i++) {
          const page = tone(ivory,i%2?.789:.971)
          m.block(page,[k*14.56,2.25+i,0],[5,1,24.46],.093)
          m.block(page,[0,2.25+i,k*10.48],[24.23,1,3.52],.093)
        }
        m.block(gilt,[k*15.37,6,-13],[1.11,11.4,2.83],.242)
      }
      m.rod(brass,[-18.91,11.16,-12.5],[18.91,11.16,-12.5],1.129,1.129,20)
    })
    const cover = part(folio,'Gold-tooled cover',[0,11.16,-12.5],m=>{
      m.block(wine,[0,.56,12.5],[37,1.64,27],.419)
      for(const k of signs) {
        const y = k===1 ? 1.43 : -.288
        for(const w of [31,33.5]) m.outline(gilt,[0,y,12.5],oval(w,w-10,1.875),.222)
        m.at([0,y,12.5],[-k*pi/2,0,0],()=>rosette(m,O,6.1))
      }
    })
    const pocket = part(folio,'Pocket edition',[0,1.89,0],m=>book(m,O,20,6.3,jade))
    return t=>{
      const open = .5+.5*swing(t)
      cover.rotation.x = -1.54*open
      const reveal = open**6
      pocket.position.y = 1.89+13*reveal
      pocket.rotation.x = .436*reveal
      head.rotation.set(.28+.219*reveal,.534+.136*cos(2*t),-.335*beat(t+.83))
    }
  }),

  meeting: toy('A Very Short Flight', 'Gatsby’s hydroplane has just enough champagne for one more takeoff.', 5.3, g=>{
    part(g,'Champagne finger bowl',O,m=>{
      m.turn(glass,O,[[0,14],[1,14],[2,5],[4,2],[16,2],[21,13],[25,21],[33,24],[33,23],[25,20],[20,8]],56)
      m.turn(enamel(0xe5ac48),O,[[18,3.16],[22,13],[25,19],[30,22.46]],42)
      m.flutes(silver,O,10,[[1,4,0],[4,2.44,.61],[16,2.31,.51],[19,4.32,0]])
      for(const [y,r] of [[1,14],[3,3.4],[17,3],[33,23.6]]) m.hoop(gilt,[0,y,0],r,.584,48,8)
      radial(36,(a,i)=>{
        const r = 9+11*lift(i*4)
        m.bead(ivory,[r*sin(a),30.18,r*cos(a)],.493+.44*lift(6*i),9,5)
      })
    })
    const plane = part(g,'Twin float biplane',[0,30,0],m=>{
      for(const k of signs) {
        m.bead(ink,[k*7,2,1],[2.52,2,14.21],24,10)
        for(const z of [-6,7]) {
          m.rod(brass,[k*7,3,z],[k*2,9,z],.65)
          m.rod(silver,[k*19,10,z*.51],[k*19,21,z*.51],.46)
          m.rod(brass,[k*4,10,z*.51],[k*19,21,-z*.51],.214)
        }
        for(const y of [10,21]) m.block(cherry,[k*20,y,0],[5,1.97,11.48],.73)
        for(const z of [-8,0,8]) m.at([k*7,2,z],front,()=>{
          const rad = 1-(z/14.21)**2
          m.outline(brass,O,oval(5.05*Math.sqrt(rad),4*Math.sqrt(rad),2.2),.117,7)
        })
      }
      for(const y of [10,21]) {
        m.block(marigold,[0,y,0],[50,1.92,11.37],.76,3)
        for(let i=-5;i<=5;i++) m.at([i*3.23,y,0],[0,0,pi/2],()=>{
          m.outline(gilt,O,oval(1.92,11.37,.76),.107)
        })
      }
      m.at([0,12,0],front,()=>{
        m.turn(marigold,O,[[-20,1],[-15,2],[-5,4],[4,5],[12,5],[14,4]],29)
        m.disc(brass,[0,14,0],4.4,2.42,24)
        m.hoop(silver,[0,15,0],4,.5,29)
      })
      m.bead(cherry,[0,15,-16],[1.26,6.1,3.9],22,9)
      m.bead(cherry,[0,12,-16],[9,.824,4.08],22,9)
      m.bead(ink,[0,16,-2],[3,1,3.76],18,8)
    },-.49)
    const propeller = part(plane,'Spinning propeller',[0,12,16],m=>{
      m.bead(brass,O,1.96,18,9)
      for(const k of signs) m.bead(rosewood,[k*4.69,0,0],[4.46,1.21,.72],20,9)
    })
    return t=>{
      plane.position.y = 31+17*beat(t)
      plane.rotation.set(-.24*lift(t),-.3+.245*sin(t),-.121*sin(2*t))
      propeller.rotation.z = t*13
    }
  }),

  singing: toy('A Run in B Flat', 'The soprano’s mascara has agreed to supply the sheet music.', 4.6, g=>{
    part(g,'Soprano’s inkstand',[0,0,-6],m=>{
      m.turn(ink,O,[[0,15],[2,16],[16,17],[20,15],[24,10],[28,10],[31,12],[33,11],[33,9],[27,9]],36)
      m.flutes(jade,O,21,[[2,16.51,0],[5,17.84,1.28],[15,17.7,1.34],[18,16.47,0]])
      for(const [y,r] of [[2,16],[19,16],[28,10],[31,11.98]]) m.hoop(gilt,[0,y,0],r,.682,34)
      for(const k of signs) {
        eye(m,[6*k,23,11],5,lilac)
        for(let i=0;i<6;i++) {
          const x = k*(2+i*1.612)
          m.tube(ebony,[[x,25,14],[x+.48*k,28,16],[x+2*k,29+i*.557,18]],[.74,.42,.136],6,11)
        }
      }
      m.tube(rosewood,[[0,29,0],[6,46,0],[14,66,-4]],.592,9,17)
      m.at([4,38,0],[0,0,-.43],()=>frond(m,O,31,6.65,wine,-4))
      bow(m,[0,14,17],18,wine)
      radial(24,a=>m.at(O,[0,a,0],()=>{
        m.bead(gilt,[0,4,17.3],[.87,1.144,.49],11,6)
        m.bead(gilt,[0,27,10],[.432,.656,.47],10,5)
      }))
    })
    part(g,'Lined manuscript',[0,0,18],m=>{
      m.block(ivory,[0,.469,0],[53,.938,21],.33)
      for(let i=-2;i<=2;i++) m.block(ink,[0,.95,i*2.64],[47,.11,.228])
      for(let i=0;i<3;i++) m.at([-20+18*i,1.86,4],[-pi/2,0,0],()=>note(m,O,8))
    })
    const drops = signs.map(k=>part(g,'Inky quaver',[k*6,21,11],m=>note(m,O,7.23)))
    return t=>drops.forEach((drop,i)=>{
      const v = (t/tau+i*.5)%1, size = .039+.953*sin(pi*v)**.48
      drop.position.set((i?1:-1)*(6+6*v),20.7-18*v*v,11.11+10*v)
      drop.scale.setScalar(size)
      drop.rotation.x = -1.39*v**3
    })
  }),

  ditch: toy('Independent Suspension', 'The fourth wheel packed a bag and decided to hitch a ride home.', 4, g=>{
    const wheelie = hinge(g,[-8,0,-2],-.172)
    part(wheelie,'Unattached wheel',[0,21,0],m=>{
      wheel(m,O,21,jade)
      for(const k of signs) {
        eye(m,[k*5,14,3.63],3.7,ink,.246)
        m.tube(ebony,[[k*6,14,0],[k*9,20,0],[k*13,18,0]],.836,8,9)
      }
      m.at([-1,20,0],[0,0,.177],()=>hat(m,O,14,false,jade))
    })
    part(g,'Luggage going separately',[16,0,14],m=>valise(m,O,27),-.113)
    const arm = part(wheelie,'Flagging down a ride',[16,25,0],m=>{
      m.tube(jade,[[0,0,0],[10,4,0],[15,13,1]],1.741,12,17)
      m.hoop(brass,[15,13,1],3.6,1.15,24,7)
      m.bead(ivory,[15,18,1],[4.77,5.64,3.7],24,11)
      for(let i=0;i<3;i++) m.bead(ivory,[15.33,16+2.66*i,3.67],[4,1.627,1.921],16,7)
      m.tube(ivory,[[12,18,1],[10,24,1],[9,27,2]],[2.449,2.07,1.72],12,14)
      m.bead(ivory,[9,27,2],1.75,15,7)
    })
    return t=>{ arm.rotation.z=.046+.235*cos(3*t)*lift(t); wheelie.rotation.y=-.18+.17*sin(t) }
  }),

  bonds: toy('The Daily Deposit', 'At the Probity Trust even the little pig saves part of his lunch money.', 4.6, g=>{
    part(g,'Porcelain savings bank',O,m=>{
      saucer(m,O,29,ivory,ink)
      m.bead(blush,[0,21,0],[19,15,17],38,19)
      m.block(ebony,[0,35.88,0],[13,1,1.1],.442)
      for(const k of signs) {
        m.bead(blush,[k*11,8,2],[5.7,5.47,7],18,9)
        eye(m,[k*6,24,15],3.48,jade,-.21*k)
        m.tube(blush,[[k*11,30,3],[k*16,36,5],[k*17,33,8]],[5.1,3.13,.051],15,12)
        m.bead(cherry,[k*14,33,7],[2.46,3.32,1.593],13,7)
      }
      m.bead(enamel(0xf57364),[0,18,17],[6,4.75,4.33],26,11)
      for(const k of signs) m.bead(cocoa,[k*2.5,18.33,21],[1.17,1.57,.71],14,6)
      specs(m,[0,24,17.35],5.34)
      bow(m,[0,11,15],17,ink)
      m.tube(blush,sequence(41,i=>[16+5*sin(i*.317),22+5*cos(i*.317),-6-.304*i]),1.04,8)
    },-.138)
    const coin = part(g,'A penny saved',[0,52,0],m=>{
      m.at(O,front,()=>{
        m.disc(brass,O,5.7,.939,48)
        m.hoop(gilt,[0,.43,0],5.33,.31,44,6)
        radial(32,a=>m.bead(gilt,[4.7*cos(a),.48,4.7*sin(a)],.214))
      })
      rosette(m,[0,0,.491],3.91)
    },-.138)
    return t=>{
      coin.position.y = 52+6*cos(t)-24*beat(2*t)
      coin.rotation.y = -.138+tau*Math.min(1,lift(2*t)*1.61)
    }
  }),

  club: toy('An Hour of Securities', 'The Yale bulldog’s interest compounds every time his nose hits the page.', 5.8, g=>{
    part(g,'Club library',O,m=>{
      book(m,[0,0,7],49,8,ink)
      m.at([0,8,7],[0,-.197,0],()=>book(m,O,42,7,jade))
      for(const k of signs) {
        m.at([k*13,17.7,9],[0,0,-k*.118],()=>book(m,O,25,4,rosewood))
        m.bead(ginger,[18*k,9,-9],[6,9,7],20,9)
      }
      m.bead(ginger,[0,17,-10],[17,17,12],26,12)
      m.hoop(ink,[0,21,-8],14,2.73,39,9)
    })
    const scholar = part(g,'A conscientious bulldog',[0,35,-3],m=>{
      pup(m,O,16)
      specs(m,[0,3,15.33],5.6,brass)
      m.at([0,13,0],[0,.4,-.099],()=>hat(m,O,14,false,ink))
    })
    return t=>{
      const nap=beat(2*t)
      scholar.position.y=39-5*nap
      scholar.rotation.x=.124+.256*nap
      scholar.rotation.z=-.137*sin(t)
    }
  }),

  avenue: toy('A Light Flirtation', 'Two lonely streetlamps have been seeing each other every evening on Fifth.', 6.3, g=>{
    const pair = signs.map(k=>{
      const x=k*19,h=k>0?33:40
      part(g,'Fluted gas standard',[x,0,0],m=>{
        m.turn(ink,O,[[0,10],[2,11],[4,9],[6,6],[18,5],[21,3],[h,3]],32)
        m.flutes(brass,O,14,[[7,6,0],[9,6,.73],[17,5.25,.697],[19,5,0]],.2)
        for(const [y,r] of [[2,11],[6,6],[20,4],[h,3.9]])m.hoop(gilt,[0,y,0],r,.559,32,6)
        if(k<0) {
          m.tube(leafGreen,[[0,15,0],[12,27,2],[19,24,9],[22,30,11]],.639,9,23)
          flower(m,[22,30,11],7.73,cherry)
          bow(m,[0,23,4],11)
        }
      })
      return part(g,'Shy lamp',[x,h,0],m=>{
        m.bead(brass,O,4.09,18,8)
        m.turn(ink,O,[[0,2.5],[5,3],[8,9],[10,9]],28)
        m.bead(enamel(k<0?0xffcf56:0xffefd6),[0,18,0],[10,11.9,10],30,16)
        m.turn(ink,O,[[25,11],[26,12],[28,10],[30,6],[31,2]],32)
        m.bead(gilt,[0,32,0],2,16,8)
        for(const j of signs) eye(m,[3.46*j,19,8.76],2.43,ink,-k*.316)
        if(k>0) flower(m,[-7,28,6],4.23,lilac)
      },-.54*k)
    })
    return t=>pair.forEach((lamp,i)=>lamp.rotation.z = (i?1:-1)*(.071+.305*lift(t+i*.621)))
  }),

  driving: toy('A Better Lie', 'Jordan’s ball insists it moved itself. It even brought a tee.', 5.1, g=>{
    part(g,'Rough and tee',O,m=>{
      m.turn(cherry,[17,0,0],[[0,9],[2,8],[4,3],[14,1.51],[17,2],[21,6],[21,5],[19,1.52]],32)
      m.hoop(gilt,[17,3,0],4.85,.631)
      for(let i=0;i<33;i++) {
        const a=i*2.4,d=Math.sqrt(i)*2.77
        m.at([-16+d*cos(a),.02,d*sin(a)],[0,i,0],()=>{
          frond(m,O,9+9*lift(i),1.531,tone(leafGreen,.65+.42*lift(i*7)),3)
        })
      }
    })
    const ball = part(g,'Dimpled champion',[-15,18,0],m=>{
      m.bead(china,O,12.01,42,20)
      for(let j=1;j<12;j++) {
        const a=pi*j/12
        radial(Math.round(23*sin(a)),b=>{
          m.at(O,[0,b+j%2*.139,0],()=>m.at(O,[a,0,0],()=>{
            m.hoop(matt(0xd8cdb1),[0,11.98,0],.781,.13,11,5)
          }))
        })
      }
      for(const k of signs) eye(m,[k*4.1,1,11.36],3.18,jade,.331)
      m.at([0,10,0],[0,.076,.123],()=>hat(m,O,12,false,wine))
    })
    return t=>{
      const u=.5+.5*swing(t)
      ball.position.set(-16+33*u,16+16*u+97*u*(1-u),0)
      ball.rotation.z = .239*cos(t)*sin(pi*u)
      ball.rotation.y = .55*cos(t)
    }
  }),
} satisfies Chapter
