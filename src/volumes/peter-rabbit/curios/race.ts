import {
  O, bark, berry, birch, blue, blush, brass, bronze, cream, disc, ease, fawn, gilt, grass, hold,
  honey, indigo, ink, moss, paper, peak, pi, pillar, pin, pine, plate, radial, rose, sage,
  signs, sin, sky, tau, tin, tone, top, wheat, wheel, type Drawer, type Workshop,
} from './press'
import { ear, eye, paw, puff, rabbitHead } from './animals'
import { leaf } from './botany'

function barrow(m: Workshop) {
  m.block(bark,[0,172,36],[471,23,147],4)
  for (const k of signs) {
    m.at([-232,134,36+64*k],[0,k<0 ? pi : 0,0],()=>wheel(m,74,blue))
    m.rod(birch,[-232,134,36+41*k],[352,192,36+41*k],12,8,13)
    m.rod(brass,[313,188,36+41*k],[354,193,36+41*k],10)
    m.rod(bark,[214,top,36+41*k],[176,163,36+41*k],14)
    m.block(sage,[0,207,36+k*84],[493,76,15],5)
    m.block(sage,[238*k,207,36],[15,76,162],5)
    m.rod(cream,[-246,238,36+k*91],[246,238,36+k*91],3)
    for (const j of signs) pin(m,[k*226,205+j*15,128],8)
  }
  disc(m,bronze,[-232,134,36],9,138)
}

function onion(m: Workshop, i: number) {
  const p = [honey,blush,cream,wheat][i]
  m.turn(p,O,[[0,9],[12,31],[29,43],[51,46],[69,41],[78,31],[91,14],[99,12]],26)
  radial(13,(a,j)=>m.at(O,[0,a,0],()=>{
    m.tube(j%2 ? cream : tone(p,.69),[[0,7,21],[0,31,44],[0,51,46],[0,72,38],[0,96,12]],
      [.6,2,1.4,.78],5,12)
  }))
  for (const k of signs) {
    m.at([0,80,-12],[-.4,0,k*.34],()=>leaf(m,k<0 ? grass : pine,67+i*7,12,-13,1))
    eye(m,[17*k,51,41],6.3)
  }
  m.bead(ink,[0,34,45],[6.2,8.4,2],13,7)
  m.turn(brass,[0,0,7],[[89,10],[98,18],[106,15],[110,11]],20)
}

function currantCane(m: Workshop, side: number) {
  m.tube(bark,[[0,0,0],[side*34,121,10],[0,236,0],[-51*side,289,-11],[-128*side,351,32]],
    [13,8,7,5,2],9,23)
  for (let i=0; i<5; i++) {
    const x = side*[24,31,12,-21,-95][i]
    m.at([x,75+i*61,10],[.25,0,(i%2 ? 1 : -1)*.81*side],()=>{
      leaf(m,i%2 ? sage : moss,98,33,23)
    })
    if (i%2===0) m.at([x,85+i*61,9],O,()=>{
      m.tube(pine,[O,[11,-22,19],[-7,-56,36],[1,-87,53]],2.8,7,17)
      for (let j=0; j<6; j++) {
        const k = j%2 ? 1 : -1
        const z = 26+j*6, u = 12-3*j+13*k, y = -22-j*12
        m.rod(moss,[u-13*k,y+3,z-2],[u,y,z],1.7)
        m.bead(berry,[u,y,z],13-j*.46,14,7)
        m.bead(sky,[u-3,y+6,z+9],2.7)
      }
    })
  }
}

function finishLine(m: Workshop) {
  // The hinge post is behind the track. All the palings end above it,
  // leaving a clear run at floor level even at the crest of each bound.
  m.at([0,0,-10],[0,-.49,0],()=>{
    m.block(bark,[-228,269,0],[45,418,51],5)
    m.bead(brass,[-228,480,0],28,21,11)
    for (const k of signs) {
      m.block(birch,[0,364+k*64,-20],[445,38,26],4)
      m.block(bronze,[-181,364+k*64,27],[138,19,9],2)
      m.disc(brass,[-207,364+k*64,27],9,51)
    }
    for (let j=-3; j<=3; j++) {
      const x = 57*j, h = 232-j*j*4
      m.block(j%2 ? cream : paper,[x,251+h/2,5],[49,h,24],6)
      for (const k of signs) pin(m,[x,364+k*64,18],6)
    }
    for (let i=-6; i<=6; i++) for (let j=0; j<2; j++)
      m.block((i+j)%2 ? indigo : paper,[i*27,270+j*27,18],[27,27,6],.6)
  })
  for (const k of signs) {
    m.block(birch,[0,66,44*k],[694,12,28],3)
    m.rod(brass,[-346,76,44*k],[346,76,44*k],6)
    m.at([k*288,top,-129],O,()=>currantCane(m,k))
  }
}

function runner(m: Workshop) {
  m.bead(fawn,O,[76,41,35],26,12)
  m.bead(cream,[1,-13,0],[64,30,36],21,10)
  m.bead(fawn,[-38,-4,0],[39,39,38],17,10)
  m.at([61,12,0],[.13,pi/2,0],()=>rabbitHead(m,36))
  for (const k of signs) m.at([55,35,13*k],[0,0,1.43],()=>ear(m,81,14,k<0 ? honey : fawn))
}

export const race = {
  hoe: [27,'scr-r-ritch, scratch','A Peal of Onions','The hoe knew four notes. The onions knew them by heart.',4.8,b=>{
    b.base(pine,772,463)
    const m = b.m, beats = [.112,.354,.508,.735]
    barrow(m)
    for (const k of signs) pillar(m,[k*224,408,-113],16,bark)
    m.rod(brass,[-239,408,-113],[239,408,-113],6)
    const keys = beats.map((_,i)=>b.joint(`Note ${i+1}`,[116*i-174,220,36],m=>onion(m,i)))
    const slider = b.joint('Bridge',[0,408,-113],m=>{
      m.block(bronze,O,[49,32,34],5)
      disc(m,brass,[0,0,69],6,159)
      m.turn(tin,[0,0,156],[[-14,13],[-9,17],[9,17],[14,13]],18)
    })
    const mallet = b.joint('Hoe edge',[0,0,43],m=>{
      m.turn(birch,O,[[30,9],[61,11],[165,9],[194,14],[205,13],[211,6]],24)
      for (let i=0; i<6; i++) m.hoop(i%2 ? gilt : bark,[0,158+6*i,0],9+i*.88,1.74)
      plate(m,tin,0,9,[[-37,0],[37,0],[33,28],[7,48],[-7,48],[-33,28]])
      m.rod(bronze,[-34,5,5],[34,5,5],2.4)
      pin(m,[0,31,5],7)
    })
    return u=>{
      let x = -174, y = 390
      keys.forEach((g,i)=>{
        const t = u-beats[i], strike = hold(t,-.055,-.018,.018,.051)
        const touch = peak(t,-.018,0,.018)
        g.position.y = 220-16*touch
        y -= 60*strike+16*touch
        if (i) x += 116*ease(u,beats[i-1]+.051,beats[i]-.055)
      })
      slider.position.x = mallet.position.x = x-348*ease(u,.802,.979)
      mallet.position.y = y
    }
  }],

  dash: [29,'slipped underneath','A Little Behind','Peter was safely through. His tail came hurrying after him.',5.51,b=>{
    b.base(rose,778,467)
    finishLine(b.m)
    const sprint = b.joint('First across',O,runner)
    const legs = signs.flatMap(k=>signs.map(j=>b.joint(`Leg ${k} · ${j}`,[35*k,-6,44*j],m=>{
      m.rod(brass,[0,0,-24*j],[0,0,9*j],6)
      m.tube(fawn,[O,[-14*k,-21,0],[11*k,-40,0]],[14,12,7],10,12)
      m.at([11*k,-40,0],[0,pi/2,0],()=>paw(m,10))
      pin(m,[0,0,9*j],6)
    },sprint)))
    const axle = b.joint('Second across',O,m=>{
      m.rod(brass,[0,0,-48],[0,0,48],5)
      m.turn(bronze,O,[[0,8],[29,4],[47,8]],16)
      m.at([0,52,0],O,()=>puff(m,24))
    })
    const rollers = signs.map(k=>b.joint(`Tail wheel ${k}`,[0,0,44*k],m=>wheel(m,21,rose),axle))
    return u=>{
      const lead = hold(u,.014,.486,.795,.987), lag = hold(u,.258,.694,.718,.923)
      const stride = sin(5*tau*lead)
      // Both paws return to the 82 mm rail at the end of each bound.
      sprint.position.set(-182+431*lead,135+13*sin(5*pi*lead)**2+8*Math.abs(stride),0)
      legs.forEach((g,i)=>g.rotation.z = (i===1 || i===2 ? -.42 : .42)*stride)
      axle.position.set(-271+431*lag,103,0)
      rollers.forEach(g=>g.rotation.z = -431*lag/21)
    }
  }],
} satisfies Drawer
