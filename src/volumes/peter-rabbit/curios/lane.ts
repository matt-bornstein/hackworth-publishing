import {
  O, bark, berry, bezel, birch, blue, blush, brass, bronze, coil, cos, cream, cycle, disc, ease,
  fawn, gilt, grass, hold, honey, indigo, ink, moss, oval, paper, peak, pi, pillar, pin, pine,
  plate, radial, rose, sage, sepia, sequence, signs, sin, sky, tau, toast, top, wheat, wire,
  type Drawer, type P, type Workshop, type XY,
} from './press'
import { bird, ear, paw, puff, rabbitHead } from './animals'
import { blackberry, daisy, firTip, leaf, root } from './botany'
import { button, coat } from './sewing'

function monogram(m: Workshop, i: number) {
  disc(m,i===3 ? blue : rose,O,39,12,32)
  bezel(m,gilt,[0,0,6],36,2.8)
  const letters: XY[][][] = [
    [[[-11,-22],[-11,22],[14,22]],[[-11,3],[9,3]]],
    [[[-18,-21],[-18,21],[0,-3],[18,21],[18,-21]]],
    [sequence(21,j=>[19*cos(.73+j*.243),22*sin(.73+j*.243)])],
    [[[-11,-22],[-11,22],[6,22],[16,16],[16,7],[9,1],[-11,1]]],
  ]
  for (const stroke of letters[i]) {
    m.tube(cream,stroke.map(([x,y])=>[x,y,8]),3.5,8)
    for (const end of [stroke[0],stroke.at(-1)!]) m.bead(paper,[...end,8],3.8)
  }
}

function bun(m: Workshop) {
  m.turn(honey,O,[[-22,25],[-18,38],[-9,41],[7,40],[19,34],[26,22],[29,9],[30,0]],32)
  m.hoop(wheat,[0,-9,0],40,1.45,32)
  radial(9,(a,i)=>m.at(O,[0,a,0],()=>{
    const [y,z] = i%2 ? [23,27] : [12,37]
    m.bead(i%3 ? sepia : ink,[0,y,z],[4.8,5.2,4.7],12,6)
    m.bead(cream,[7,20,31],[1.61,1.33,2.2])
  }))
  for (const k of signs) m.bead(sepia,[k*12,28,3],[6,3,5],12,7)
}

export const lane = {
  family: [2,'Flopsy, Mopsy','Roll Call at the Fir','Three little noses answered. Peter answered with the other end.',6.7,b=>{
    b.base(sage,766,436)
    const m = b.m, names = ['Flopsy','Mopsy','Cotton-tail','Peter']
    const holes = names.map((_,i)=>oval(138,142,28,7).map<XY>(([x,z])=>[x+(i-1.5)*154,z+10]))
    const rim = oval(672,202,47,8)
    m.mould(wheat,O,[[top,oval(712,251,64,8)],[119,oval(706,233,61,8)],[238,rim],[270,rim]],false)
    m.face(cream,[0,270,0],rim,false,undefined,holes)
    for (const hole of holes) {
      m.mould(sepia,O,[[top,[...hole].reverse()],[270,[...hole].reverse()]],false)
      m.face(ink,[0,top+1,0],hole)
      m.outline(brass,[0,270,0],hole,3.1,7)
    }
    // The four name boards stand proud of the sloping sand-bank.
    m.block(bark,[0,168,111],[624,78,16],4,12)
    for (const k of signs) {
      m.tube(bark,[[0,228,-126],[112*k,194,-115],[294*k,154,-105],[337*k,67,22]],[42,38,32,12],14,17)
      m.tube(bark,[[0,436,-129],[114*k,466,-125],[216*k,453,-91],[299*k,482,-54]],[24,22,12,4],12,21)
      for (let i=0; i<3; i++) m.at([k*(169+47*i),457+5*i,-106+17*i],[0,0,-k*(1.05+.42*i)],()=>{
        firTip(m,89-i*7)
      })
    }
    m.turn(bark,[0,top,-128],[[0,86],[199,69],[259,44],[426,42],[460,36]],32,.68)
    for (let j=0; j<11; j++) {
      const x = 6*(j-5)
      m.tube(j%2 ? birch : sepia,[[x*1.4,268,-90],[x,350,-103],[x*.82,438,-105],[x,517,-114]],
        [3,1,3.5,.61],5,19)
    }
    const answers = names.map((name,i)=>{
      const x = (i-1.5)*154
      m.at([x,168,122],O,()=>monogram(m,i))
      return b.joint(name,[x,0,10],m=>{
        if (i===3) {
          m.bead(fawn,O,[53,59,49],24,13)
          m.at([0,23,35],O,()=>puff(m,26))
          for (const k of signs) m.at([k*34,44,-12],[-1.39,0,-k*.24],()=>paw(m,17))
        } else {
          const fur = [fawn,toast,honey][i]
          m.bead(i===1 ? rose : blush,[0,-40,0],[43,31,34],21,9)
          rabbitHead(m,39,fur)
          for (const k of signs) m.at([k*16,28,0],[.04*i,.23*k,-k*(.29-.067*i)],()=>{
            ear(m,74+6*k-4*i,14,fur)
          })
        }
      })
    })
    return u=>{
      answers.forEach((g,i)=>{
        const t = cycle(u+.11-i*.141)
        g.position.y = 142 + (181-i*4)*hold(t,0,.108,.839-i*.111,.946-i*.111)
        g.rotation.y = (i===3 ? .39 : .13)*sin(4*tau*t)*hold(t,.089,.19,.397,.467)
      })
    }
  }],

  warning: [5,'mischief','Buttoned Up','Mrs. Rabbit fastened every button. Mischief came out of the pocket.',5.85,b=>{
    b.base(blue,667,437,80)
    const m = b.m
    pillar(m,[0,435,-112],25,bark)
    m.tube(brass,[[-149,359,-70],[0,427,-70],[149,359,-70]],9,10,16)
    m.tube(brass,[[0,427,-70],[0,474,-70],[-21,503,-70],[2,525,-94],[23,501,-121],[0,434,-126]],8,10,27)
    m.at([0,112,-72],O,()=>coat(m,333,1.16))
    // Mrs. Rabbit's bobbin, loose button and last length of blue cotton.
    m.at([-167,top,99],O,()=>{
      m.turn(birch,O,[[0,49],[6,52],[12,50],[15,33],[104,33],[106,50],[113,52],[119,49]],32)
      m.disc(indigo,[0,59,0],42,90,32)
      m.tube(blue,sequence<P>(361,i=>[42*sin(tau*i/18),15+i*.245,42*cos(tau*i/18)]),2.27,6)
      m.tube(blue,[[0,15,42],[37,3,62],[102,2,23],[139,2,35],[183,2,27]],1.64,6,27)
      m.at([116,6,9],[-pi/2,0,.25],()=>button(m,32,false))
    })
    m.block(indigo,[82,154,39],[122,8,132],3)
    m.block(blue,[82,218,104],[122,126,8],3)
    for (const k of signs) {
      m.block(blue,[82+57*k,218,39],[8,126,129],2)
      m.rod(indigo,[82+58*k,159,107],[82+58*k,279,107],2.2)
      for (let i=0; i<9; i++) m.rod(cream,[82+52*k,166+i*12,108],[82+52*k,172+i*12,108],1.2)
    }
    m.tube(sky,[[23,279,107],[82,275,108],[141,279,107]],3,7,15)
    const lid = b.joint('Pocket flap',[82,284,-5],m=>{
      m.block(blue,[0,0,55],[125,7,116],3,9)
      m.outline(indigo,[0,1,55],oval(124,116,8),2)
      m.rod(brass,[-65,0,0],[65,0,0],4)
    })
    const clasp = b.joint('Last button',[82,257,116],m=>{
      m.rod(bronze,O,[0,31,0],5.6)
      m.bead(gilt,[0,31,0],[6,6,5])
      button(m,18)
    })
    const spring = b.joint('Pocket spring',[82,158,52],m=>{
      coil(m,18,180,9)
      // The little white root pokes through the hole in its brass seat.
      m.turn(brass,[0,180,0],[[-2,19],[1,23],[6,21],[6,13],[0,10],[-2,19]],24,1,false)
    })
    const surprise = b.joint('Mischief',[82,0,52],m=>root(m,26))
    return u=>{
      clasp.rotation.z = -1.48*hold(u,.07,.156,.86,.96)
      lid.rotation.x = -1.52*hold(u,.156,.262,.746,.86)
      const up = hold(u,.265,.373,.577,.746)
      surprise.position.y = 209+177*up+30*peak(u,.292,.35,.41)-11*peak(u,.41,.453,.51)
      surprise.rotation.z = .24*sin(5*tau*u)*peak(u,.351,.475,.611)
      spring.scale.y = (surprise.position.y-191)/180
    }
  }],

  baker: [6,'five currant buns','Five Little Risers','The loaf took the buns for a turn. Each one rose to the occasion.',9.5,b=>{
    b.base(rose,644,442,76)
    const m = b.m
    for (const k of signs) {
      m.rod(bark,[k*165,top,-145],[0,339,-145],21,14,18)
      m.block(birch,[k*165,72,-145],[102,24,76],6)
    }
    disc(m,brass,[0,339,-51],17,224)
    const wheel = b.joint('Baker’s round',[0,339,-99],m=>{
      for (const radius of [149,184]) bezel(m,radius===149 ? rose : brass,O,radius,7,72)
      radial(5,a=>m.at(O,[0,0,-a],()=>{
        for (const k of signs) m.tube(birch,[[k*12,12,0],[k*35,77,0],[k*18,128,0],[0,184,0]],6,8,21)
        disc(m,bronze,[0,184,58],6,139)
        bezel(m,gilt,[0,184,0],14,4)
      }))
      disc(m,rose,O,35,15)
    })
    // The brown loaf is fixed to the end of the spindle, not the wheel.
    m.at([0,309,75],O,()=>{
      m.mould(toast,O,[[0,oval(157,74,24,9)],[12,oval(183,91,25,9)],[55,oval(193,101,35,9)],
        [80,oval(171,86,32,9)],[93,oval(146,49,20,9)],[98,oval(105,21,8,9)]])
      for (let j=-2; j<=2; j++) m.tube(wheat,[[32*j-8,67,-49],[30*j-4,92,-23],
        [26*j,98,0],[30*j+6,90,33],[33*j+9,62,49]],[1,4,6,5,1],8,14)
    })
    const seats = sequence(5,i=>{
      const a = tau*i/5
      const cup = b.joint(`Bun tin ${i+1}`,[184*sin(a),184*cos(a),130],m=>{
        m.turn(i%2 ? blue : rose,[0,0,36],[[-56,38],[-53,42],[-30,54],[-27,53],[-29,49],[-48,37]],32)
        m.hoop(gilt,[0,-28,36],52,2.6,34)
        radial(16,t=>m.at([0,0,36],[0,t,0],()=>{
          m.tube(cream,[[0,-52,42],[0,-41,49],[0,-31,53]],[1,2,1],6,6)
        }))
        for (const k of signs) m.tube(brass,[O,[k*46,-5,3],[k*49,-24,26],[k*48,-36,36]],3.1,8,13)
        pin(m,O,9)
      },wheel)
      return {cup, bun:b.joint(`Currant bun ${i+1}`,[0,-26,36],bun,cup)}
    })
    return u=>{
      const i = Math.floor(5*u), t = cycle(5*u)
      wheel.rotation.z = (i+ease(t,.36,.958))*tau/5
      seats.forEach((s,j)=>{
        s.cup.rotation.z = -wheel.rotation.z
        s.bun.position.y = -26+(i===j ? 53*peak(t,.02,.178,.348) : 0)
      })
    }
  }],

  berries: [7,'gather blackberries','Blackberry Jam','The blackberries keep time. The blackbird gets the pick of the tunes.',3.45,b=>{
    b.base(pine,786,424,67)
    const m = b.m
    for (const k of signs) {
      m.rod(bark,[-348,465,77*k],[348,465,77*k],12,10,14)
      pillar(m,[k*348,465,0],16)
      disc(m,brass,[348*k,465,0],9,182)
      pin(m,[k*348,465,94],13)
      m.tube(moss,sequence<P>(65,i=>[k*348+19*sin(i*pi/9),top+6.38*i,20*cos(i*pi/9)]),6,8)
      for (let j=0; j<3; j++) m.at([k*338,122+119*j,14],[.64,.27,-.51*k],()=>{
        leaf(m,j%2 ? pine : grass,88,27,13)
      })
      m.at([k*243,461,82],[0,0,k*.47],()=>leaf(m,moss,118,31,14))
      daisy(m,[k*274,465,91],32,blush,6)
    }
    disc(m,birch,[0,465,0],12,158)
    const conductor = b.joint('Blackbird conductor',[0,477,0],m=>{
      bird(m,47,true)
      m.rod(birch,[74,81,0],[165,57,0],3.9,1.6)
      m.bead(rose,[165,57,0],5)
    })
    const fruit = sequence(3,i=>b.joint(`Bramble ${i+1}`,[(i-1)*126,465,0],m=>{
      for (const k of signs) {
        m.rod(sage,[0,0,k*77],[0,-198,0],2.7)
        disc(m,bronze,[0,0,k*77],9,29)
        m.bead(berry,[58*k,-250,0],5,12,6)
      }
      m.at([0,-250,0],O,()=>blackberry(m,58))
    }))
    return u=>{
      const beat = sin(tau*u)
      fruit[0].rotation.z = -.58*Math.max(0,beat)
      fruit[2].rotation.z = .58*Math.max(0,-beat)
      conductor.rotation.z = -.19*cos(2*tau*u)
    }
  }],

  gate: [8,'squeezed under the gate','The Low Road','Mr. McGregor locked the gate. Even the key went underneath.',5.92,b=>{
    b.base(sage,684,556)
    const m = b.m
    for (const k of signs) {
      m.block(bark,[k*262,280,0],[64,440,79],6)
      m.turn(cream,[k*262,493,0],[[0,45],[13,47],[23,32],[32,24],[41,28],[68,0]],12)
      m.block(sage,[0,307+k*108,-26],[478,54,33],3)
      m.rod(brass,[k*31,67,-250],[k*31,67,135],6)
      m.at([-229,307+k*108,45],O,()=>{
        m.turn(bronze,O,[[-43,9],[-34,13],[34,13],[43,9]],21)
        for (const y of [-32,0,32]) m.hoop(gilt,[0,y,0],13,2)
        m.block(bronze,[-24,0,0],[37,32,12],2)
        m.block(bronze,[65,0,-25],[132,22,11],2)
        for (const j of signs) {
          m.tube(bronze,[[0,0,0],[26,0,-19],[68,6*j,-25],[98,31*j,-25],[80,39*j,-25],[79,29*j,-25]],
            [5,5,4,3],7,28)
          pin(m,[79,29*j,-22],6)
        }
      })
    }
    for (let i=-3; i<=3; i++) {
      const x = 64*i, h = 485-4*i*i
      m.block(i%2 ? cream : paper,[x,(148+h)/2,0],[54,h-148,24],3)
      m.mould(cream,[x,h,0],[[0,oval(54,24,4)],[39,oval(7,20,2)]])
      for (const k of signs) pin(m,[x,307+k*108,12],6)
    }
    for (const k of signs) {
      m.tube(pine,[[k*265,62,56],[k*287,182,54],[k*285,237,-22],[k*278,370,-67]],5,7,26)
      for (let j=0; j<4; j++) m.at([k*277,88+46*j,55-j*j*5],[.27,0,k*(j%2 ? .68 : -.44)],()=>{
        leaf(m,j%2 ? grass : moss,84,24,12)
      })
      daisy(m,[k*278,180,75],31,paper,8)
    }
    disc(m,bronze,[0,363,29],8,54)
    pin(m,[0,363,56],12)
    const lock = b.joint('Baffled padlock',[0,363,42],m=>{
      m.tube(brass,[[-27,-45,0],[-27,-15,0],[0,9,0],[27,-15,0],[27,-45,0]],9,11,21)
      const hole: XY[] = [[-5,-83],[-3,-69],[-9,-62],[-8,-53],[0,-49],[8,-53],[9,-62],[3,-69],[5,-83]]
      const body = oval(94,73,14,6).map<XY>(([x,y])=>[x,y-65])
      plate(m,bronze,0,19,body,[hole])
      wire(m,gilt,10,body,3)
      wire(m,gilt,10,hole,1.5)
    })
    const key = b.joint('Runaway key',[0,82,-234],m=>{
      m.rod(brass,[-43,0,0],[43,0,0],9)
      m.turn(gilt,O,[[0,11],[39,9],[47,12],[53,9],[78,9],[84,14],[93,12],[98,8]],24)
      plate(m,brass,0,12,[[0,12],[38,12],[38,22],[28,22],[28,32],[38,32],[38,43],[0,43]])
      bezel(m,brass,[0,131,0],41,9,42)
      bezel(m,gilt,[0,131,0],30,3,37)
      for (const k of signs) pin(m,[k*21,166,7],7)
    })
    const ears = signs.map(k=>b.joint(`Key bow ${k}`,[k*21,166,0],m=>{
      wire(m,gilt,0,oval(22,62,11,8).map(([x,y])=>[x,y+28]),4)
    },key))
    return u=>{
      const through = hold(u,.206,.415,.664,.827), show = hold(u,.42,.535,.582,.66)
      key.position.z = -234+272*through+80*show
      key.rotation.x = pi/2*(hold(u,.032,.2,.831,.977)-show)
      ears.forEach((ear,i)=>ear.rotation.z = -signs[i]*(.21+.61*peak(u,.477,.551,.624)))
      lock.rotation.z = .36*sin(6*tau*u)*hold(u,.305,.442,.505,.72)
    }
  }],
} satisfies Drawer
