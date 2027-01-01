import {
  O, bark, birch, blue, brass, bronze, cos, cream, disc, fawn, gilt, grass, hold, honey, indigo,
  moss, oval, peak, pi, pillar, pin, pine, plate, radial, ring, rose, sage, sequence, signs, sin,
  sky, tau, toast, top, wheat, wheel, wire, type Drawer, type P, type Workshop, type XY,
} from './press'
import { bird, ear, paw, puff, rabbitHead } from './animals'
import { firTip } from './botany'
import { coat, shoe } from './sewing'

/** Each tier has a curled, scalloped paper edge, a solid underside and
 * alternating long and short sprays. The train can be followed from behind. */
function fir(m: Workshop) {
  m.turn(bark,O,[[0,68],[38,46],[212,28],[352,11]],27)
  for (let i=0; i<4; i++) m.at([0,47+i*60,0],[0,.4*i,0],()=>{
    const r = 142-24*i, h = 128-11*i
    const point = (a: number,v: number): P => {
      const t = .5+.5*cos(12*a), w = r*(1-v)**.83*(1-.16*t)
      return [w*sin(a),h*v+24*t*(1-v),w*cos(a)]
    }
    m.patch(i%2 ? sage : pine,96,9,(u,v)=>[...point(tau*u,v),.76+.24*v,tau*r*u,h*v],true)
    m.patch(moss,96,1,(u,v)=>v ? [0,12,0] : point(tau*u,0),true,true)
    m.tube(grass,sequence(96,j=>point(j*tau/96,0)),2.9,6,0,true)
    radial(12,a=>m.tube(i%2 ? pine : sage,sequence(12,j=>point(a+pi/12,j/13)),[3.5,2.4,.4],6))
    for (const k of signs) m.at([k*r*.7,21,22],[.43,.31,-k*2.14],()=>firTip(m,r*.67))
  })
  m.turn(brass,[0,308,0],[[0,17],[11,16],[22,8],[37,9],[41,1]],15)
}

const arch = (): XY[] => [[-48,0],[48,0],...sequence<XY>(23,j=>[48*cos(j*pi/22),44+48*sin(j*pi/22)])]

function carriage(m: Workshop) {
  m.block(bark,[0,44,0],[304,23,142],6,17)
  m.outline(gilt,[0,44,0],oval(303,142,17,8),2.7)
  for (const k of signs) {
    disc(m,brass,[k*87,0,0],8,178)
    m.block(birch,[k*87,16,0],[32,41,134],4)
  }
  const bank: XY[] = [[-142,55],[-126,102],[-81,164],[-40,189],[42,189],[82,159],[129,93],[142,55]]
  const tunnel = arch().map<XY>(([x,y])=>[x,y+62])
  plate(m,wheat,0,122,bank,[tunnel])
  wire(m,bark,62,tunnel,6)
  plate(m,toast,-63,5,tunnel)
  m.block(birch,[0,61,19],[95,8,104],3)
  for (const k of signs) {
    m.tube(bark,[[k*12,224,0],[k*67,164,19],[k*87,124,51],[k*114,56,61]],[28,28,22,11],12,17)
    m.tube(birch,[[k*18,212,29],[k*78,147,51],[k*86,127,75],[k*114,56,71]],3.8,6,19)
    m.at([31*k,96,-48],O,()=>{
      m.turn(rose,O,[[0,9],[8,13],[19,13],[44,8],[55,14]],16)
      m.hoop(cream,[0,13,0],13,2,14)
    })
  }
  m.at([0,173,-7],O,()=>fir(m))
}

/** Counting rods above, one very sleepy customer below. */
function bank(m: Workshop) {
  for (const k of signs) {
    pillar(m,[k*322,521,-105],21,bark)
    m.bead(brass,[322*k,554,-105],[21,24,21],21,11)
  }
  for (const y of [305,505]) {
    m.rod(brass,[-336,y,-105],[336,y,-105],5)
    for (const k of signs) {
      m.at([k*279,y,-105],[0,0,pi/2],()=>m.turn(bronze,O,[[-5,15],[0,17],[5,15]],17))
    }
  }
  m.mould(cream,[0,0,64],[[top,ring(306,62,138)],[86,ring(286,62,135)],
    [101,ring(247,62,122)],[110,ring(182,62,78)]])
  for (let i=0; i<36; i++) {
    const a = i*tau/36
    m.bead(i%2 ? wheat : honey,[261*sin(a),96,64+128*cos(a)],[3+2*cos(5*a),2.8,3])
  }
  m.bead(fawn,[-46,159,54],[144,58,71],30,16)
  m.bead(cream,[-91,136,87],[110,33,51],21,9)
  m.at([-186,163,66],O,()=>puff(m,38))
  for (const k of signs) m.at([75+k*56,124,119],[0,.73*k,0],()=>paw(m,26))
}

export const home = {
  scarecrow: [30,'to frighten the blackbirds','The Scare-crow Café','A perch on each sleeve, and breakfast served in a pair of shoes.',6.74,b=>{
    b.base(blue,765,445,68)
    const m = b.m
    pillar(m,[0,451,-42],21,bark)
    m.rod(birch,[-264,451,-42],[264,451,-42],12)
    for (const k of signs) {
      m.bead(brass,[k*264,451,-42],14,14,8)
      m.tube(moss,[[k*28,64,-37],[k*18,121,-24],[k*29,175,-32],[k*14,224,-29]],4,6,17)
    }
    m.at([0,277,-42],O,()=>coat(m,222,0))
    const diner = b.joint('Sleeve perch',[-199,472,-42],m=>bird(m,32))
    const shoes = signs.map(k=>{
      const g = b.joint(`Breakfast bowl ${k}`,[239*k,451,-42],m=>{
        for (const j of signs) {
          const eyelet: P = [54*j,j===1 ? -264 : -243,-17]
          m.tube(brass,[[0,-5,0],[77*j,-108,-22],[85*j,-171,-25],eyelet],3.6,8,22)
          m.bead(gilt,eyelet,6.5,13,7)
        }
        m.at([0,-286,0],O,()=>shoe(m,172))
        radial(13,(a,i)=>m.bead(i%2 ? cream : wheat,[-41+16*cos(a),-225+sin(3*a),16*sin(a)],[5,7,4],9,5))
        m.bead(wheat,[-41,-223,0],[10,5,12],17,7)
        pin(m,[0,0,13],8)
      })
      g.rotation.order = 'YXZ'
      g.rotation.y = k<0 ? pi : 0
      // The beak lands on the seed in the hollow of its own shoe.
      const r = Math.hypot(78,27)/Math.hypot(1.83,1.56)
      const guest = b.joint(`Blackbird ${k}`,[37,-245,0],m=>bird(m,r,true),g)
      guest.rotation.order = 'YXZ'
      guest.rotation.y = pi
      return {g,guest}
    })
    return u=>{
      diner.rotation.z = -.29*peak(u,.262,.45,.533)-.19*peak(u,.721,.772,.855)
      shoes.forEach(({g,guest},i)=>{
        const t = u-i*.317
        const peck = peak(t,.069,.142,.223)+peak(t,.234,.293,.349)+peak(t,.502,.574,.651)
        g.rotation.z = (i ? -.119 : .119)*sin(3*tau*u)
        guest.rotation.z = (Math.atan2(27,78)-Math.atan2(1.56,1.83))*peck
      })
    }
  }],

  home: [31,'the big fir-tree','The Fir Express','Peter had run such a long way that the fir-tree came out to meet him.',6.41,b=>{
    b.base(grass,782,506,71)
    const m = b.m
    for (let i=-8; i<=8; i++) m.block(i%2 ? birch : bark,[39*i,65,0],[21,10,232],3)
    for (const k of signs) m.rod(brass,[-344,75,85*k],[344,75,85*k],5)
    const house = b.joint('The travelling bank',[0,122,0],carriage)
    const wheels = signs.flatMap(k=>signs.map(j=>b.joint(`Fir wheel ${k} · ${j}`,[87*k,0,85*j],m=>{
      wheel(m,42,rose)
    },house)))
    const door = b.joint('Welcome home',[-47,63,69],m=>{
      const frame = arch().map<XY>(([x,y])=>[x+47,y])
      plate(m,blue,0,9,frame)
      wire(m,sky,5,frame,2)
      for (let j=1; j<5; j++) m.rod(indigo,[j*19,1,5],[j*19,81,5],1.2)
      pin(m,[79,39,6],10)
      for (const y of [13,49]) m.disc(brass,[0,y,0],5,22)
    },house)
    return u=>{
      const distance = 344*hold(u,.024,.371,.681,.96)
      house.position.x = -172+distance
      wheels.forEach(g=>g.rotation.z = -distance/42)
      door.rotation.y = -1.49*hold(u,.38,.502,.568,.66)
    }
  }],

  sand: [32,'the second little jacket','Counting Clothes','Mother counted two jackets and four shoes. Peter fell asleep before the first sheep.',7.11,b=>{
    b.base(wheat,759,493)
    bank(b.m)
    const coats = signs.map(k=>b.joint(`Lost coat ${k}`,[0,505,-105],m=>{
      m.at(O,[0,0,pi/2],()=>m.turn(blue,O,[[-16,9],[-9,17],[9,17],[16,9]]))
      m.rod(brass,O,[0,-27,0],4)
      m.at([0,-139,0],O,()=>coat(m,117,1.205))
    }))
    const slippers = sequence(4,i=>b.joint(`Lost shoe ${i+1}`,[0,305,-105],m=>{
      m.at(O,[0,0,pi/2],()=>m.turn(rose,O,[[-13,9],[-8,15],[8,15],[13,9]]))
      m.rod(brass,O,[-24,-36,0],3)
      m.at([0,-70,0],O,()=>shoe(m,98))
    }))
    const head = b.joint('Beyond counting',[101,177,92],m=>{
      rabbitHead(m,61,honey,true)
      for (const k of signs) m.at([k*23,42,0],[0,0,1.34+k*.2],()=>ear(m,128,21))
    })
    return u=>{
      coats.forEach((g,i)=>g.position.x = -210+177*i+243*hold(u,.412-i*.35,.551-i*.35,.842,.984))
      slippers.forEach((g,i)=>{
        const t = [.713,.592,.351,.227][i]
        g.position.x = -228+111*i+123*hold(u,t,t+.103,.842,.984)
      })
      const doze = hold(u,.182,.364,.814,.96)
      head.position.y = 218-51*doze
      head.rotation.z = -.39*doze
    }
  }],
} satisfies Drawer
