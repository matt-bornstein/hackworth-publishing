import {
  O, bark, bezel, birch, blue, brass, bronze, cos, cream, cycle, disc, ease, fawn, front, gilt,
  grass, hold, honey, indigo, moss, pea, peak, pi, pillar, pin, pine, pool, radial, ramp, ring,
  rose, sage, sepia, sequence, signs, sin, sky, tau, tin, top, wheat,
  type Drawer, type P, type Paint, type Workshop, type XY,
} from './press'
import { bird, ear, eye, wing } from './animals'
import { cabbage, daisy, leaf, root } from './botany'
import { button, shoe } from './sewing'

function pan(m: Workshop) {
  for (const k of signs) {
    m.tube(brass,[O,[k*65,-29,0],[k*112,-88,0],[k*116,-197,0]],4,8,24)
    pin(m,[k*116,-197,4],7)
  }
  pin(m,O,13)
  m.turn(bronze,[0,-228,0],[[-5,72],[1,86],[14,109],[28,118],[34,118],[34,111],[18,102],[3,65]],42)
  m.hoop(gilt,[0,-196,0],116,4,42,7)
  m.hoop(brass,[0,-227,0],85,3,42,6)
}

function bean(m: Workshop, p: Paint) {
  const line = sequence<P>(25,i=>[6.58*(i-12),22*sin(i*pi/24),12*sin(i*pi/24)])
  m.tube(p,line,line.map((_,i)=>1+sin(pi*i/24)**.45*(9+1.5*cos(i*pi/2))),12)
  m.tube(pea,line.map(([x,y,z],i)=>[x,y,z+9*sin(pi*i/24)**.45]),1.29,6)
  m.tube(pine,[line[0],[-86,-3,-1],[-89,2,0]],[2,3,1],6,8)
}

function potato(m: Workshop) {
  m.at([0,62,0],[0,0,-.36],()=>{
    m.bead(fawn,O,[57,76,51],28,16)
    m.bead(wheat,[14,18,0],[48,64,45],24,12)
    radial(12,(a,i)=>m.at([0,42*sin(3*a+.4),0],[0,a,0],()=>{
      const z = (i%3 ? 48 : 43)
      m.bead(sepia,[0,0,z],[4,3,1.9],10,5)
      m.bead(honey,[0,-3,z],[6,3,2.8],10,5)
    }))
    for (const k of signs) {
      m.at([k*19,23,45],[0,.27*k,0],()=>eye(m,O,7))
      m.tube(grass,[[14,73,0],[k*14+7,95,3],[k*28+8,112,10]],4,8,12)
      m.at([k*24+7,104,8],[.08,0,-k*.83],()=>leaf(m,moss,59,21,-6))
    }
    m.tube(sepia,[[-7,4,51],[0,-1,52],[13,3,50]],1.65,6,12)
  })
}

function gooseberries(m: Workshop, x: number) {
  m.at([x,238,135],O,()=>{
    m.tube(pine,[[0,36,0],[0,12,21],[-8,-21,27],[3,-68,45]],3,7,17)
    for (const k of signs) {
      m.at([0,12,19],[.07,0,.95*k],()=>leaf(m,grass,88,24,19))
      m.at([23*k,-22,27],[0,0,.31*k],()=>{
        m.bead(k<0 ? pea : honey,O,[19,24,19],19,11)
        radial(9,a=>m.at(O,[0,a,0],()=>{
          m.tube(cream,sequence(13,i=>[0,-24*cos(i*pi/12),19*sin(i*pi/12)]),.85,5)
        }))
        m.rod(sepia,[0,23,0],[0,35,0],1.8)
        m.bead(sepia,[0,-24,0],3.4)
      })
    }
  })
}

function rake(m: Workshop) {
  m.turn(birch,O,[[-26,0],[-23,14],[-12,16],[19,13],[302,9],[369,13]],19)
  m.turn(brass,O,[[315,12],[329,16],[372,16],[381,29]],22)
  m.block(pine,[0,380,0],[242,21,27],4)
  for (const k of signs) {
    m.tube(tin,[[0,318,5],[k*41,331,11],[k*87,376,12]],5,8,12)
    pin(m,[k*87,380,14],7)
  }
  for (let i=-6; i<=6; i++) {
    const x = 18*i
    m.tube(tin,[[x,386,0],[x,413,1],[x,442,19],[x,459,38]],[6,5,4,1],9,14)
    m.tube(sky,[[x,389,5],[x,414,6],[x,453,32]],[1,1.45,.31],5,9)
  }
  pin(m,[0,0,17],13)
}

function wateringCan(m: Workshop) {
  m.turn(sage,[-79,top,0],[[0,108],[5,128],[12,128],[25,121],[204,116],[217,121],[227,119],
    [230,112],[221,109],[26,114],[15,95]],52)
  for (const [y,r] of [[70,128],[92,121],[256,116],[280,119]]) m.hoop(pine,[-79,y,0],r,3.2,52,7)
  m.disc(pool,[-79,237,0],111,5,46)
  m.tube(sage,[[-186,125,0],[-269,129,0],[-301,190,0],[-265,245,0],[-188,233,0]],12,13,29)
  m.tube(sage,[[-196,265,-33],[-208,395,-43],[-171,488,-54],[-70,515,-54],
    [26,466,-54],[43,365,-34],[30,258,-33]],15,16,39)
  m.tube(pine,[[-187,277,-27],[-199,390,-37],[-164,478,-44],[-70,506,-41],
    [19,455,-44],[33,364,-26],[22,271,-26]],3.2,7,39)
  m.tube(brass,[[10,256,-4],[113,243,0],[137,271,0]],5,10,12)
  // Riveted seam on the back and a little spray of meadow flowers in front.
  for (let i=0; i<8; i++) m.bead(tin,[-80,108+18*i,-121+i*.64],4.1)
  for (let i=-1; i<=1; i++) m.at([-79+52*i,182-16*i*i,116-12*i*i],[0,.472*i,0],()=>{
    daisy(m,O,i===0 ? 32 : 19,cream,8)
  })
}

export const garden = {
  feast: [10,'some parsley','A Heavy Lunch','The lettuces, beans and radishes balanced perfectly. It was the parsley that did it.',6.2,b=>{
    b.base(moss,751,419)
    const m = b.m
    pillar(m,[0,429,-72],28)
    disc(m,brass,[0,429,-25],16,112)
    disc(m,blue,[0,429,-37],121,14,56)
    disc(m,cream,[0,429,-29],111,8,56)
    bezel(m,gilt,[0,429,-23],108,3,54)
    for (let j=-12; j<=12; j++) m.at([0,429,-24],[0,0,j*.049],()=>{
      m.rod(j===0 ? rose : indigo,[0,j%3 ? 91 : 78,0],[0,102,0],1.9)
    })
    const beam = b.joint('Grocer’s beam',[0,429,-7],m=>{
      m.block(bark,O,[386,18,21],5)
      for (const k of signs) {
        m.tube(brass,[O,[k*37,47,0],[k*117,19,0],[k*189,0,0]],4,7,19)
        disc(m,bronze,[k*189,0,16],11,42)
      }
      m.rod(rose,[0,0,-13],[0,102,-13],5,1)
      pin(m,[0,0,11],18)
    })
    const greens = b.joint('Greens',[-189,0,34],m=>{
      pan(m)
      m.at([0,-223,-13],O,()=>cabbage(m,79,11))
      for (let i=0; i<3; i++) m.at([0,-201+18*i,72],[-.134,0,.13*(i-1)],()=>bean(m,i===1 ? moss : grass))
    },beam)
    const reds = b.joint('Radishes',[189,0,34],m=>{
      pan(m)
      for (const k of signs) m.at([k*41,-151,-14],[.05,0,k*.159],()=>root(m,41))
    },beam)
    const parsley = b.joint('Last sprig',[0,-215,57],m=>{
      m.tube(moss,[O,[-9,62,2],[3,119,2],[0,149,0]],5,8,16)
      for (let i=-2; i<=2; i++) m.at([0,141-17*Math.abs(i),1],[0,0,i*.53],()=>{
        leaf(m,i%2 ? pine : moss,46,19,9)
      })
    },reds)
    return u=>{
      parsley.scale.y = .152+.848*hold(u,.115,.379,.704,.89)
      const lean = -.375*hold(u,.368,.498,.762,.941)+.063*peak(u,.498,.54,.6)
      beam.rotation.z = lean
      greens.rotation.z = reds.rotation.z = -lean
    }
  }],

  rake: [12,'Stop thief!','At Attention!','“Stop thief!” cried the rake. Every cabbage put its hands up.',5.16,b=>{
    b.base(honey,779,439)
    const m = b.m
    pillar(m,[0,138,-149],21,bark)
    disc(m,brass,[0,138,-126],11,72)
    const command = b.joint('Stop thief',[0,138,-99],rake)
    const leaves = sequence(3,i=>{
      const x = (i-1)*214
      m.turn(bark,[x,top,51],[[0,68],[9,74],[59,88],[67,96],[84,98],[88,88],[77,84]],32)
      for (const y of [73,125,140]) m.hoop(wheat,[x,y,51],y===73 ? 76 : 96,3,32)
      m.at([x,132,50],O,()=>cabbage(m,65))
      m.bead(pea,[x,199,108],[39,26,21],19,10)
      for (const k of signs) eye(m,[x+17*k,202,126],7)
      m.bead(pine,[x,188,126],[4,6,3],12,7)
      return signs.map(k=>{
        const g = b.joint(`Cabbage ${i+1} · hand ${k}`,[x+54*k,190,115],m=>{
          leaf(m,i===1 ? grass : sage,119,29,15,5)
          pin(m,[0,0,4],8)
        })
        g.rotation.order = 'ZXY'
        g.rotation.z = -k*.318
        return g
      })
    })
    return u=>{
      command.rotation.z = .734-1.45*hold(u,.065,.425,.564,.912)+.055*sin(3*tau*u)
      leaves.forEach((pair,i)=>{
        const t = u-i*.084
        pair.forEach((g,j)=>g.rotation.x = 1.72-1.73*hold(t,.147+.018*j,.239+.018*j,.593,.756)
          -.21*peak(t,.218,.27,.328))
      })
    }
  }],

  shoes: [14,'the other shoe','Sole Mates','The cabbage learnt the left step. The potato learnt the right.',4.56,b=>{
    b.base(bark,748,476,67)
    const m = b.m
    const pair = signs.map(k=>{
      const x = k*157
      m.turn(k<0 ? sage : honey,[x,top,0],[[0,126],[5,139],[14,139],[24,124],[34,124]],40,.82)
      m.outline(gilt,[x,74,0],ring(138,42,113),2.5)
      m.outline(cream,[x,94,0],ring(112,42,93),2.1)
      const stem = b.joint(`Riser ${k}`,[x,94,0],m=>{
        m.turn(brass,O,[[0,17],[12,11],[67,11],[76,17]],22)
      })
      const boot = b.joint(k<0 ? 'Left step' : 'Right step',[x,94,0],m=>shoe(m,216))
      boot.rotation.order = 'YXZ'
      const crop = b.joint(k<0 ? 'Cabbage' : 'Potato',[-51.624,72,0],m=>{
        if (k<0) cabbage(m,71)
        else potato(m)
      },boot)
      return {boot,crop,stem}
    })
    return u=>pair.forEach(({boot,crop,stem},i)=>{
      const t = cycle(u+i*.5)
      const heel = peak(t,.018,.106,.196), toe = peak(t,.195,.301,.409)
      const jump = 71*peak(t,.076,.189,.34) + 25*peak(t,.702,.781,.872)
      boot.rotation.y = (i ? -pi+.37 : -.37)+.16*(toe-heel)
      boot.rotation.z = .36*heel-.3*toe
      const lift = 108*Math.abs(sin(boot.rotation.z))+jump
      stem.scale.y = (lift+3)/76
      boot.position.y = 94+lift
      crop.rotation.y = (i ? pi : 0)+.24*sin(tau*t)
      crop.rotation.z = (i ? 1 : -1)*.13*sin(4*tau*t)
    })
  }],

  net: [16,'friendly sparrows','Flying Lessons','The sparrows showed him how. His brass button tried it first.',3.84,b=>{
    b.base(pine,772,457)
    const m = b.m, height = 263
    for (const k of signs) {
      for (const j of signs) {
        pillar(m,[k*246,height,j*136],13)
        m.bead(brass,[k*246,height+17,j*136],12)
      }
      m.rod(bark,[-248,height,136*k],[248,height,136*k],7)
      m.rod(bark,[246*k,height,-141],[246*k,height,141],7)
      gooseberries(m,k*246)
    }
    // A square landing patch under the rim keeps the button level.
    // The four slopes around it bow under the impact, then spring back.
    const net = b.joint('Gooseberry trampoline',[0,height,0],m=>{
      const sag = (x: number, span: number) => 1-(Math.max(0,Math.abs(x)-77)/(span-77))**2
      const point = (x: number,z: number): P => [x,-120*sag(x,246)*sag(z,136),z]
      for (let i=-5; i<=5; i++) m.tube(birch,sequence(37,j=>point((j-18)*246/18,i*24)),2.6,6)
      for (let i=-9; i<=9; i++) m.tube(sage,sequence(25,j=>point(i*25,(j-12)*136/12)),2.6,6)
    })
    const flyer = b.joint('First flight',[0,0,0],m=>m.at(O,front,()=>button(m,76,false)))
    const teachers = signs.map(k=>{
      pillar(m,[k*305,301,0],21,bark)
      const perch = b.joint(`Flight master ${k}`,[305*k,323,0],m=>bird(m,38,false,false))
      perch.rotation.y = k<0 ? 0 : pi
      perch.rotation.order = 'YXZ'
      const wings = signs.map(j=>b.joint(`Sparrow ${k} · wing ${j}`,[9,47,j*21],m=>wing(m,38,j,false),perch))
      return {perch,wings}
    })
    return u=>{
      const t = ramp(u,.309,.782), toss = 4*t*(1-t)
      const load = peak(u,.025,.182,.309)+peak(u,.782,.86,.987)
      const sag = 19+101*load
      net.scale.y = sag/120
      flyer.position.y = height-sag+2.6*net.scale.y+.192*76+223*toss
      flyer.rotation.x = tau*ease(t,0,1)
      teachers.forEach(({perch,wings})=>{
        perch.rotation.z = -.37*load+.13*toss
        wings.forEach(g=>g.rotation.z = -.52*toss*(1-cos(tau*4*u)))
      })
    }
  }],

  can: [20,'Kertyschoo','The Can Has a Cold','One sneeze, and it came out in daisies.',5.38,b=>{
    b.base(blue,766,434,68)
    const m = b.m, angle = .665
    wateringCan(m)
    const holes = [-1,0,1].map(k=>ring(8,16).map<XY>(([x,z])=>[x+32*k,z]))
    m.at([0,121,0],[0,0,-angle],()=>{
      m.turn(sage,O,[[0,48],[46,54],[150,35],[273,19],[285,23],[298,21],[338,66],[344,65]],32,1,false)
      for (const [y,r] of [[55,52],[280,22],[342,65]]) m.hoop(pine,[0,y,0],r,3.2,34)
      m.face(brass,[0,344,0],ring(65,32),false,undefined,holes)
      for (const hole of holes) {
        m.mould(bronze,O,[[337,[...hole].reverse()],[344,[...hole].reverse()]],false)
        m.outline(gilt,[0,344,0],hole,1.25)
      }
      radial(12,a=>m.disc(pine,[53*sin(a),344,53*cos(a)],3,2,12))
    })
    const crown = b.joint('A wet crown',[-79,231,15],m=>m.bead(fawn,[0,-28,0],[73,36,56],24,12))
    const ears = signs.map(k=>b.joint(`Wet ear ${k}`,[k*33,0,0],m=>ear(m,171,27),crown))
    const stems = [-1,0,1].map(k=>{
      const at: P = [344*sin(angle)+k*32*cos(angle),121+344*cos(angle)-k*32*sin(angle),0]
      const stalk = b.joint(`Spray ${k}`,at,m=>{
        m.rod(moss,O,[0,124,0],3.7,2.8)
        m.at([0,36,0],[0,0,k<0 ? .51 : -.41],()=>leaf(m,grass,42,12,-4,2))
      })
      stalk.rotation.z = -angle-k*.475
      const flower = b.joint(`Flower ${k}`,[0,124,0],m=>daisy(m,O,k===0 ? 41 : 33),stalk)
      return {stalk,flower}
    })
    return u=>{
      const sneeze = peak(u,.12,.288,.369)
      crown.position.y = 231-91*sneeze+51*peak(u,.302,.381,.552)
      ears.forEach((g,i)=>{
        g.rotation.z = signs[i]*(-.168+.14*sneeze-.24*peak(u,.332,.424,.593))
      })
      stems.forEach(({stalk,flower},i)=>{
        const t = u-i*.026
        const open = hold(t,.33,.466,.713,.899)
        stalk.scale.y = .062+(i===1 ? 1.24 : .842)*open
        flower.scale.setScalar(.136+.864*open)
        flower.scale.y /= stalk.scale.y
        flower.rotation.z = .49*open
      })
    }
  }],
} satisfies Drawer
