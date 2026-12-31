import {
  O, berry, blush, cos, cream, grass, honey, ink, moss, paper, pea, pi, pine, radial,
  radish, sage, sequence, signs, sin, sky, tau, tone, wheat, type P, type Paint, type Workshop,
} from './press'

/** A pressed leaf, stalk at the origin, tip along +Y. Both faces follow
 * the same crease. Draw the lighter veins back onto the *bent* surface. */
export function leaf(m: Workshop, pigment: Paint, l: number, w: number, curl = 0, pairs = 3) {
  function point(x: number, t: number, side: number): P {
    const span = t===1 ? 0 : w*sin(pi*t)**.71
    const ribs = .17*(1-Math.abs(x)) + .083*cos(5*pi*t)*x*x
    const edge = 1 + .12*sin(8*pi*t)*x*x
    return [span*x*edge, l*t, curl*t*t + span*(ribs+.112*side)]
  }
  m.patch(pigment,16,16,(u,v)=>{
    const x = sin(tau*u), side = cos(tau*u)
    return [...point(x,v,side),.69+.28*v+.18*side,2*w*x,l*v]
  },true)
  const inkWidth = Math.min(w*.043,1.95)
  for (const k of signs) {
    m.tube(tone(pigment,.59),sequence(17,i=>point(k,i/16,0)),inkWidth*.62,5)
    for (let j=0; j<pairs; j++) {
      const s = .11+j*.61/pairs
      m.tube(cream,sequence(6,i=>{
        const x = .17*i
        return point(k*x,s+.17*x+.04*x*x,Math.sqrt(1-x*x))
      }),[inkWidth*.59,inkWidth*.19],5)
    }
  }
  m.tube(pea,sequence(17,i=>point(0,i/16,1)),[inkWidth*1.34,inkWidth*.34],6)
}

export function daisy(m: Workshop, at: P, r: number, paint = paper, n = 12) {
  m.at(at,O,()=>{
    radial(n,(a,i)=>m.at(O,[0,0,a],()=>{
      m.at([0,.24*r,0],[.09*sin(5*a),0,0],()=>{
        m.bead(i%2 ? paint : tone(paint,.93),[0,.37*r,0],[.153*r,.396*r,.085*r],12,6)
        m.tube(cream,[[0,.07*r,.046*r],[0,.36*r,.08*r],[-.02*r,.728*r,.038*r]],.019*r,5,6)
      })
    }))
    m.bead(honey,O,[.33*r,.33*r,.234*r],19,9)
    radial(12,(a,i)=>m.bead(i%2 ? cream : wheat,[r*.23*cos(a),r*.23*sin(a),.173*r],r*.066))
  })
}

/** Young cabbages have closely furled hearts and looser outer fans. */
export function cabbage(m: Workshop, r: number, count = 9) {
  m.bead(pea,[0,.97*r,0],[r*.75,r*.77,r*.75],24,12)
  radial(count,(a,i)=>m.at([0,.11*r,0],[0,a,0],()=>{
    const outer = i%2 === 0
    m.at([0,0,.31*r],[outer ? .71 : .42,0,.111*sin(a)],()=>{
      leaf(m,outer ? sage : grass,r*(outer ? 1.24 : 1.54),r*.57,r*(outer ? -.26 : -.63))
    })
  }))
  radial(3,a=>m.at([0,1.56*r,0],[0,a,0],()=>{
    m.at(O,[1.31,0,0],()=>leaf(m,pea,.6*r,.3*r,-.14*r,1))
  }))
}

/** The little white tip and the papery streaks follow the red bulb. */
export function root(m: Workshop, r: number, leaves = 3) {
  m.turn(radish,O,[[-1.33*r,0],[-1.13*r,.41*r],[-.65*r,.77*r],[0,r],[.45*r,.88*r],
    [.71*r,.57*r],[.82*r,.24*r],[.76*r,0]],32)
  m.tube(paper,[[r*.38,-1.83*r,0],[0,-1.62*r,0],[0,-1.36*r,0],[0,-1.12*r,0]],
    [r*.017,r*.066,r*.14,r*.4],12,15)
  for (const k of signs) m.at(O,[0,k*.49,0],()=>{
    m.tube(blush,[[0,-.6*r,.785*r],[k*.04*r,0,r],[0,.4*r,.899*r]],
      [r*.014,r*.059,r*.016],6,9)
  })
  for (let i=0; i<leaves; i++) m.at([0,.74*r,0],[0,0,(i-(leaves-1)/2)*.59],()=>{
    leaf(m,i%2 ? grass : moss,(i%2 ? 1.55 : 1.21)*r,.35*r,.22*r)
  })
}

/** Each drupelet has its own little dried style and a dab of reflected sky. */
export function blackberry(m: Workshop, r: number) {
  const counts = [4,7,9,8,5]
  counts.forEach((count,j)=>radial(count,(a,i)=>{
    const t = tau*(j-2)*.086, size = r*(.308+.028*sin(17*i+j))
    m.at([0,r*.87*sin(t),0],[0,a+.4*j,0],()=>{
      m.at([0,0,.69*r*cos(t)],[-t,0,0],()=>{
        m.bead(tone(berry,.89+.22*cos(11*a+5*j)),O,[size,size*1.11,size],12,6)
        m.bead(sky,[-.34*size,.46*size,.84*size],[.152*size,.12*size,.059*size])
        m.rod(ink,[0,0,.97*size],[.09*size,-.045*size,1.16*size],.067*size,.021*size,5)
      })
    })
  }))
  radial(5,a=>m.at([0,1.03*r,0],[0,a,0],()=>{
    m.at(O,[1.72,0,0],()=>{
      m.bead(pine,[0,.32*r,0],[.19*r,.4*r,.084*r],13,5)
      m.rod(grass,[0,0,.07*r],[0,.7*r,.02*r],.026*r,.011*r)
    })
  }))
}

/** Paired needles in alternating fans, rather than a flat green triangle. */
export function firTip(m: Workshop, l: number) {
  m.tube(pine,[O,[.04*l,.5*l,0],[0,l,.06*l]],[.034*l,.02*l,.008*l],8,12)
  for (let i=0; i<15; i++) for (const k of signs) {
    const t = i/18, w = (1-.72*t)*l*.23
    const x = .04*l*sin(t*pi)
    m.tube(i%3 ? sage : pine,[[x,t*l,0],[x+k*.59*w,t*l+.21*w,.055*l],
      [x+k*w,t*l+.86*w,.07*l+.04*l*sin(5*i)]],[.012*l,.025*l,.003*l],6,7)
  }
}
