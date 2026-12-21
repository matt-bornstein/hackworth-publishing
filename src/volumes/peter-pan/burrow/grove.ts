import { paint, tone } from '../../../furniture/finishes'
import { pi, radial, sequence, signs, tau, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { half, random } from '../../../world/workshop'
import { ash, bark, glass, loam, moss, oak, shale, stone, zero, type Lodge } from './atelier'
import { rock, root } from './bark'

const { abs, cos, floor, max, round, sin } = Math

/** Pendants from a wet seam. The finer root hairs subdivide as they
 * leave the cambium. Droplets collect at the low tips of just a few. */
function fringe(m: Detail, variant: number) {
  const rng=random(7041+variant)
  root(m,[[-.53,.16,-.064],[-.241,.007,.086],[.039,.052,.127],[.26,-.022,.061],
    [.528,.179,.034]],[.034,.052,.061,.05,.021],variant,bark,20)
  for(let j=0;j<18;j++) {
    const x=(j-8.5)*.043,y=.11*x-.032*sin(11*x),h=.087+.344*rng()
    const at=(t:number):P=>[x+.018*sin(6*t+j),y-h*t,.07+.03*cos(5*t+4*j)]
    m.tube(tone(rng()>.42?moss:ash,.58+.44*rng()),sequence(13,i=>at(i/12)),
      [.009,.004,.002,.00084],6)
    for(let i=0;i<3;i++) {
      const p = at(.51+.09*i)
      m.tube(tone(oak,.76),[p,[p[0]+.023*sin(i+3*j),p[1]-.036,p[2]+.032],
        [p[0]+.037*sin(i+3*j),p[1]-.093,p[2]+.03]],[.002,.001,.00046],5,6)
    }
    if (j%6===2) m.bead(glass,at(1),[.004,.008,.004],10,7)
  }
}

/** Concentric zones of growing tissue run right over a curled bracket.
 * The apricot margin turns underneath into combs of pale fin tissue. */
function lichen(m: Detail, variant: number) {
  const rng=random(3341+variant)
  for(let j=0;j<4;j++) m.at([.094*cos(j*4.8),.069*j,.03],[.11*sin(j),.32*sin(3*j),.26*sin(j)],()=>{
    const color = [0xd3a464,0xb07249,0xf1d9a9][(j+variant)%3]
    const upper = paint('prism',color)
    const phase = rng()*tau
    const point = (u:number,v:number):P=>{
      const a=(u-.5)*pi
      const ripple = sin(11*a+phase)+.38*cos(23*a)
      const r = v*(.133+.029*cos(5*a+phase)+.015*ripple)
      return [r*sin(a),.012*ripple*v+.062*(1-v)**2+.017*sin(a)*v+.008*cos(a*3),r*cos(a)]
    }
    m.patch(upper,48,13,(u,v)=>{
      const t=.016+.984*v, [x,y,z]=point(u,t),grain=.19*cos(29*v+sin(u*6))
      return [x,y,z,.74+grain+.32*v,x,z]
    },false,true)
    m.tube(tone(ash,1.38),sequence(49,i=>point(i/48,1)),.0033,6)
    m.patch(tone(ash,1.17),62,9,(u,v)=>{
      const t=.041+.959*v,[x,y,z]=point(u,t)
      const pore=.5+.5*sin(u*tau*21)
      return [x,y-.015*(1-t)-.005*pore,z,.63+.27*pore,x,z]
    })
  })
}

/** A rosette of polypody. Each pinna is folded about a central vein,
 * then narrows, curls and turns over separately at the tip. */
export function fern(m: Detail) {
  const rand=random(101)
  radial(7,(a,i)=>m.at(zero,[0,a,0],()=>{
    const length=.248+.107*rand(), h=.116+.19*rand()
    const at=(v:number):P=>[.036*sin(v*5+i),h*(1.4*sin(v*1.97)-.73*v*v),length*v]
    m.tube(tone(moss,1.13),sequence(22,j=>at(j/21)),[.005,.0027,.0011],6)
    for(let j=1;j<10;j++) for (const k of signs) {
      const v=.097*j, [x,y,z]=at(v)
      const reach=(.017+.063*sin(pi*v)**.77)
      const p=tone(moss,.85+.61*rand())
      m.patch(p,4,7,(u,t)=>{
        const w=u*2-1, d=.016*w*(.048+sin(pi*t)**.76)
        const tip = .024*t+.013*sin(t*pi)-.017*t*t
        return [x+k*(reach*t-d*.36),y+tip+.0031*abs(w)-.009*w*t,z+.047*t+d,
          .85+.24*abs(w),u*.03,t*reach]
      })
      m.tube(tone(moss,1.58),[[x,y,z],[x+k*reach*.47,y+.018,z+.022],
        [x+k*reach*.91,y+.011,z+.043]],[.0013,.0007,.0002],5,5)
    }
    const q=at(1)
    m.tube(moss,sequence(14,j=>{
      const t=tau*j/13, r=.009*(1-.71*j/13)
      return [q[0],q[1]+.009-r*cos(t),q[2]+r*sin(t)]
    }),.001,5)
  }))
}

function outcrop(m: Detail, i: number) {
  const rand=random(8477+i)
  rock(m,i%2?shale:stone,zero,[.242,.116,.093],i+13)
  for (let j=0;j<4;j++) {
    const x=.32*(rand()-.5), y=.081+.013*rand()
    rock(m,j%2?moss:loam,[x,y,.034+rand()*.029],[.084,.029,.047],i*13+j,9)
  }
}

type Edge = [x:number,z:number,yaw:number,width:number]

function stratification(lodge:Lodge, [x,z,yaw,width]:Edge) {
  const rng = random(round(6119*x+9137*z))
  const at = (t:number,y:number,inset=0):P=>[
    x+width*(t-.5)*cos(yaw)+inset*sin(yaw), y, z-width*(t-.5)*sin(yaw)+inset*cos(yaw),
  ]
  // A change in the water level leaves two interrupted lines of shale.
  for(let j=0;j<3;j++) {
    const n=round(width*(j===0?2.71:1.82))
    for(let i=0;i<n;i++) {
      const t=(i+.5+.32*(rng()-.5))/n
      const y=[.076,.316,1.25][j]+.112*j*sin(t*width*.79+j)+.061*rng()
      if(j>0 && (sin(t*width*1.53)<-.37 || rng()<.25)) continue
      const variant=floor(4*rng())
      lodge.stamp(`Layer of shale · ${variant}`,m=>outcrop(m,variant),at(t,y,.012),
        [.135*rng(),yaw+.15*(rng()-.5),.24*(rng()-.5)],
        [.67+.65*rng(),.74+.48*rng(),.82+.57*rng()],.52+.37*rng())
    }
  }
  for(let i=0;i<width/1.83;i++) {
    const p=floor(rng()*3), t=(i+.13+.57*rng())/max(1,Math.ceil(width/1.83))
    lodge.stamp(`Rootlets and dew · ${p}`,m=>fringe(m,p),at(t,2.56+.26*rng(),.031),
      yaw,.71+.56*rng(),.74+.51*rng())
    if (rng()<.71) lodge.stamp(`Apricot bracket · ${p}`,m=>lichen(m,p),
      at(t,.39+rng()*1.37,-.009),yaw,.67+.43*rng())
    if (rng()<.68) lodge.stamp('Hart’s-tongue',fern,at(t,.015,.089),yaw+tau*rng(),
      .63+.34*rng(),.63+.27*rng())
  }
  // Fine trailing lines interrupt the horizontal strata. The anchor
  // and the lower attachment are buried in the earth, not floating.
  lodge.draw(lodge.s.fixed,'A lattice of root veins',m=>{
    for(let i=0;i<width*1.36;i++) {
      const t=(i+.5)/(width*1.36), phase=rng()*tau
      m.tube(tone(bark,.62+rng()*.3),sequence(18,j=>{
        const v=j/17
        return at(t+(.161*sin(v*7+phase)+.104*cos(v*11))/width,3.39*v-.128,.056+.049*sin(j*.65))
      }),[.029,.019,.031,.022,.041],9,28)
    }
  })
}

/** The larger roots do not repeat the plan of the doors. Several have
 * grown back over an entrance; the boys have notched them just clear. */
function canopy(lodge:Lodge) {
  const rows: [P,number,number][] = [
    [[-3.758,.528,-3.883],0,1], [[-3.763,.876,-3.86],0,.82],
    [[-2.974,1.633,-3.88],0,.96],[[3.84,.282,-3.886],0,1.13],
    [[3.66,1.455,-3.872],0,1], [[2.5,1.116,-3.89],0,.8],
    [[-4.54,1.383,-3.027],half,.97],[[-4.48,.513,-2.882],half,.91],
    [[4.364,2.089,1.588],-half,.79], [[4.359,1.19,2.921],-half,.84],
  ]
  rows.forEach(([at,yaw,scale],i)=>{
    const variant=i%3
    lodge.stamp(`Apricot bracket · ${variant}`,m=>lichen(m,variant),at,yaw,scale)
  })
  const rng=random(173)
  for(let j=0;j<7;j++) {
    const p=j%3
    lodge.stamp(`Rootlets and dew · ${p}`,m=>fringe(m,p),
      [-3.76+1.22*j,2.86+.26*rng(),-3.71],0,.78+.39*rng())
    lodge.stamp(`Rootlets and dew · ${p}`,m=>fringe(m,p),
      [-3.61+1.18*j,2.56+.27*rng(),5.79],pi,.54+.47*rng())
  }
  for(const [k,z] of [[1,-.862],[-1,2.824],[1,1.461],[-1,-2.23]]) {
    lodge.stamp('Rootlets and dew · 2',m=>fringe(m,2),[k*4.248,2.85,z],-k*half,.91)
  }
  // Leave the headroom above the detective's sight line and the little
  // apartment entirely clear. Its jamb is just inside the fork of the tree.
  lodge.piece('Roots around the bird-cage',[3.04,0,-3.953],0,m=>{
    for(const k of signs) {
      root(m,[[k*.529,-.227,-.017],[k*.54,.363,.031],[k*.43,.864,.034],
        [k*.452,1.238,.049],[k*.261,1.523,.044],[k*.056,1.903,.057],
        [k*.537,2.883,.066]],[.146,.11,.073,.096,.112,.12,.151],k,bark,54)
      root(m,[[k*.51,.512,.055],[k*.55,1.197,.049],[k*.368,1.472,.076],
        [k*.204,1.527,.092],[k*.051,1.731,.038]],[.022,.033,.026,.017,.029],9+k,bark,22)
    }
  })
  lodge.piece('The trunk above the tilted bed',[-.25,0,-3.83],0,m=>{
    root(m,[[-2.877,2.713,-.046],[-2.2,2.586,.054],[-1.36,2.713,.042],
      [-.26,2.637,.019],[1.171,2.722,.084],[2.14,2.524,.061],[2.82,2.78,-.017]],
    [.204,.132,.151,.126,.116,.122,.132],4,bark,61)
  })
}

export function grove(lodge:Lodge) {
  for(const k of signs) {
    stratification(lodge,[12.422*k,2.531,-k*half,16.86])
    stratification(lodge,[9.231*k,-5.921,0,6.5])
    stratification(lodge,[6.017*k,-1.472,k*half,8.894])
    stratification(lodge,[6.023*k,6.407,k*half,1.53])
  }
  stratification(lodge,[0,7.266,0,11.885])
  stratification(lodge,[0,10.98,pi,24.65])
  canopy(lodge)
}
