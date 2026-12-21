import { brass, bronze, tone, type Paint } from '../../../furniture/finishes'
import { front, pi, sequence, signs, tau, type P, type Workshop } from '../../../furniture/workshop'
import { bolt, heart, hemp, iron, oak, shroud, zero } from './yard'

const { cos, sin } = Math

/** Travelling block. Its sheave turns about X. The fall runs in the groove
 * between the two cheeks, not through a solid ball. */
export function block(m: Workshop, p: P, angle: P = zero) {
  m.at(p,angle,()=>{
    for(const k of signs) {
      m.at([.052*k,0,0],[0,0,-k*pi/2],()=>{
        m.turn(heart,zero,[[-.018,.078],[-.013,.082],[.008,.082],[.018,.072]],26,1.17)
        m.block(iron,[0,.021,0],[.041,.011,.176],.003)
        bolt(m,[0,.028,0],.012,bronze)
        for(const z of [-.068,.068]) bolt(m,[0,.026,z],.006)
      })
    }
    m.at(zero,[0,0,pi/2],()=>{
      m.turn(brass,zero,[[-.034,.062],[-.027,.066],[-.017,.066],[-.011,.057],
        [0,.052],[.011,.057],[.017,.066],[.029,.066],[.034,.062]],28)
      m.disc(iron,zero,.014,.157)
    })
    m.tube(shroud,sequence(38,i=>{
      const a=tau*i/38
      return [.071*sin(a),.094*cos(a)+.062*Math.max(0,cos(a))**6,0]
    }),.012,9,0,true,.082)
    for (const h of [.102,.112,.122]) m.hoop(hemp,[0,h,0],.029,.0052,14,6)
    m.at([0,.172,0],front,()=>m.hoop(iron,zero,.026,.0065))
  })
}

/** Whipped end and a short fray, strands laid around Y. */
export function whipping(m: Workshop, [x,y,z]: P, radius: number, pitch: number, paint = hemp) {
  m.tube(paint,sequence(145,i=>{
    const a=tau*i/16
    return [x+radius*sin(a),y+pitch*i/16,z+radius*cos(a)]
  }),pitch*.555,7)
}

/** A Flemish coil starts inside and crosses its own turns only at the tail.
 * The last half hitch comes over the stack on a lifted bight. */
export function coil(m: Workshop, [x,y,z]: P, turns: number, radius: number, paint: Paint = hemp) {
  const count = turns*68
  m.tube(paint,sequence(count+1,i=>{
    const t=i/count, a=tau*turns*t, r=radius*(2.6+t*turns*1.88)
    const lift = i>count-32 ? .012*sin(pi*(i-count+32)/32) : 0
    return [x+r*cos(a),y+radius+lift,z+r*sin(a)]
  }),radius,14,0,false,7.25*radius)
}

export function belayingPin(m: Workshop) {
  m.turn(oak,zero,[[-.23,.013],[-.22,.016],[-.064,.018],[-.037,.024],[-.028,.024],
    [0,.019],[.047,.019],[.095,.029],[.138,.026],[.152,.023],[.163,.014],[.168,0]],18)
  m.hoop(bronze,[0,-.021,0],.021,.003,16,5)
}

export function pinFall(m: Workshop) {
  const cord = tone(hemp,.8)
  const points = sequence<P>(183,i=>{
    const t=i/182,a=t*tau*5.5
    return [.084*sin(a),-.222+.306*cos(a),.046+.086*t+.024*sin(a-.36)]
  })
  m.tube(cord,points,.0094,10,0,false,.067)
  m.tube(hemp,sequence(56,i=>{
    const a=tau*i/18
    return [.081*cos(a),-.118+.00095*i,.082+.074*sin(a)]
  }),.01,10,0,false,.067)
  m.tube(cord,[[0,-.081,.149],[.011,-.145,.184],[.015,-.34,.114],[.041,-.6,.16]],.0094,11,55,false,.067)
  m.tube(cord,[[0,.084,.046],[-.026,.081,.006],[-.01,.082,-.025],[.025,.103,-.029],
    [.032,.119,.026],[0,.102,.051],[-.034,.084,.026]],.01,10,29,false,.067)
}
