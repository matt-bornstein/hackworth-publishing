import { tone } from '../../../furniture/finishes'
import { mix, sequence, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { random } from '../../../world/workshop'
import { place, salt, type Yard } from './yard'

const { cos, sin, abs, min } = Math

// A broken rosette of needle crystals over a chalky, botryoidal root.
// The fronds come out of the face, not edge-on transparent cutouts.
function bloom(m: Detail, rand: ()=>number, [x,y,z]: P, r: number) {
  const gray = tone(salt,.73+.29*rand())
  m.bead(gray,[x,y,z-.486*r],[1.33*r,r,.79*r],8,4)
  for (let j=0;j<5;j++) {
    const a = tau*(j+rand()*.47)/5
    m.at([x+.57*r*sin(a),y+.56*r*cos(a),z],[.51+rand()*.92,.89-rand()*1.68,-a],()=>{
      const h = (.81+1.31*rand())*r
      m.turn(tone(salt,.813+.16*rand()),[0,0,0],[
        [-.54*r,.31*r,.57],[.37*r,.39*r,.82],[h*.807,.26*r,1],[h,0,1.13],
      ],5,.77,false)
    })
  }
}

function lace(m: Detail, variant: number) {
  const rand = random(1163+variant*32991)
  const ledge = random(4901+variant*94)
  function crust([x,y,z]: P) {
    // Broken, scaly lips remain firmly rooted even where a deposit bridges
    // the depression between two stones. The thinner hairs cross on top.
    const r = .036+.063*ledge(), h = .023+.034*ledge(), phase = tau*ledge()
    m.patch(tone(salt,.64+.213*ledge()),23,5,(u,_v,_i,j)=>{
      const a = tau*u
      const radius = [1,.94,.79,.563,.367,0][j]
      const b = radius*(.79+.196*cos(3*a+phase)+.119*sin(7*a)+.089*cos(13*a))
      const lip = [.042,.008,.001,-.002,-.003,-.005][j]
      const pit = .003*cos(8*a+phase)*radius
      return [x+r*b*cos(a),y+h*b*sin(a),z-lip+pit,.87-.27*radius+11*pit,r*b*cos(a),h*b*sin(a)]
    },true)
  }
  const vein = (line: P[], size: number) => {
    const p = tone(salt,.8+.23*rand())
    m.tube(p,line,[size,.72*size,.183*size],5)
    for (const point of line) if (rand()<.38) bloom(m,rand,point,size*(.54+1.35*rand()))
  }
  // Growth follows the damp bed joints first. Fine secondary veins
  // fork upwards or downwards and rejoin their neighbours.
  const beds: P[][] = []
  for (let j=0;j<4;j++) {
    const phase = 3.61*rand()
    const roots = sequence<P>(20,i=>{
      const x = (i-9.5)*.049, y = (j-1.5)*.204
      return [x,y+.052*(rand()-.5)+.04*sin(18*x+phase),-.002+.008*rand()]
    })
    beds.push(roots)
    for (let i=1;i<19;i+=2) if (ledge()>.23) crust(roots[i])
    vein(roots,.006+rand()*.009)
    for (let i=1;i<roots.length-2;i+=2) {
      const [x,y,z] = roots[i]
      const a = (rand()-.5)*2.33, b = rand()-.51, lift = (.094+rand()*.083)*(rand()<.46?1:-1)
      const stem = sequence<P>(8,k=>{
        const t = k/7
        return [x+t*lift*sin(a)+.012*sin(13*t),y+t*lift+.012*sin(t*9+b)-.012*sin(b),
          z+.012*sin(4*t)*rand()]
      })
      vein(stem,.0035+.004*rand())
      for (let u=2;u<6;u+=2) {
        const [dx,dy,dz] = stem[u], side = rand()<.5?1:-1
        m.tube(salt,[stem[u],[dx+side*.027,dy+lift*.094,dz+.006],
          [dx+side*.049,dy+lift*.209,dz-.002]], [.0026,.002,.0008],4)
      }
    }
    if (!j) continue
    for (let i=1;i<18;i+=3) {
      const from = beds[j-1][i], to = roots[i+1]
      vein(sequence<P>(8,k=>{
        const t = k/7
        return [mix(from[0],to[0],t)+.018*sin(2.5*tau*t),mix(from[1],to[1],t),
          mix(from[2],to[2],t)+.018*sin(tau*.5*t)]
      }),.0035)
    }
  }
}

/** Centre a patch on a vertical face with the surface normal in local +Z. */
export function web(yard: Yard, at: P, yaw: number, w: number, h: number, cut = 0, thickness = 1) {
  const variant = cut%3
  yard.stamp(`Nitre · white web-work ${variant}`,place(at,yaw),m=>lace(m,variant),1,[w,h,thickness])
}

/** Fibrous, drooping deposits over a rough seam. Dense calcified sections
 * have longitudinal ridges on the ice-like tips. Use lengths in metres. */
function curtain(m: Detail, seed: number) {
  const rand = random(seed*791+213)
  const tooth = (x: number, z: number, r: number, h: number, lean: number) => {
    const phase = rand()*tau, tooth = tone(salt,.69+.32*rand())
    const taper = [0,.112,.208,.336,.604,.493,.664,.918,1.1]
    const heights = [0,.094,.231,.337,.449,.612,.778,.879,1.062]
    m.patch(tooth,9,8,(u,_v,_i,j)=>{
      const a = tau*u, v = heights[j]
      const radius = r*taper[j]*(1+.14*cos(4*a+phase)+.097*sin(3*a-v))
      return [x+lean*(1-v)+radius*sin(a),h*(v-1),z+radius*.816*cos(a),
        .68+.41*(1-v)+.067*sin(3*a+phase),a*r,h*v]
    },true)
  }
  const roots = sequence<P>(41,i=>[(i-20)/40,.008*rand(),.012*sin(i*.473)])
  m.tube(tone(salt,.72),roots,[.008,.036,.021,.042,.018,.027,.006],9)
  for (let i=1;i<40;i++) {
    const [x,y,z] = roots[i]
    const h = (.14+.76*rand()**2)*(1-abs(x))
    const width = .008+.016*rand()
    tooth(x,z,width,h,.031*(rand()-.5))
    for (let j=0;j<3;j++) {
      const v = (.27+.74*rand())*h
      const point: P = [x+.027*(rand()-.5),y-.08*h,z+.018*(rand()-.43)]
      bloom(m,rand,point,min(.013,width*.716))
      tooth(point[0],point[2],.006,v,.039*(rand()-.5))
    }
  }
  // A bead of water forms on the longest tip, always at local (0,-1,0).
  tooth(0,0,.023,1,0)
}

export function beard(yard: Yard, at: P, yaw: number, w: number, drop: number, variant = 0) {
  yard.stamp(`Nitre · hanging seam ${variant}`,place(at,yaw),m=>curtain(m,variant),1,[w,drop,1])
}
