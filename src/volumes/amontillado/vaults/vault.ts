import { brass, tone } from '../../../furniture/finishes'
import { mix, pi, sequence, signs, type P } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { rosette } from '../../../world/boroughs/relief'
import { half, random } from '../../../world/workshop'
import { bed, cotto, ivory, lime, place, verde, zero, type Yard } from './yard'

const { abs, atan2, cos, hypot, max, min, round, sin } = Math

// An elliptical barrel along Z. In a cross vault the two barrels intersect
// along the diagonals: cut EACH course to the groin, including the bedding.
function sail(m: Detail, r: number, rise: number, length: number, cross: boolean, slope = 0) {
  const rand = random(round(823*r+length*2479))
  const rows = 2*round(pi*(r+rise)/.586)
  const limit = (a: number) => cross ? length*abs(sin(a)) : -length
  const arc = (r+rise)*.5
  // Lap the mortar over the diagonal ribs and into the wall cores. Only
  // the masonry faces stop at the surveyed springing lines; a zero-thickness
  // join here admits sky light through chipped edges and vertical joints.
  m.patch(bed,rows*3,3,(u,_v,_i,j)=>{
    const a = pi*(u-.5), lo = limit(a)
    const z = [lo-.074,lo,length+.001,length+.081][j]
    const pack = j===0 || j===3 ? .023 : 0
    return [(r+pack)*sin(a),(rise+pack)*cos(a)+slope*z,z,.77,arc*a,z]
  })
  // Irregular salmon reds, occasional fire-black headers. Preserve the
  // broken running bond where a course ends obliquely against the rib.
  const rim = [0,.045,.137,.523,.886,.96,1], lift = [-.007,.012,.022,.025,.022,.016,-.007]
  const across = [0,1,3,5,6]
  for (let j=0;j<rows;j++) {
    const a0 = pi*(j/rows-.5), a1 = a0+pi/rows
    const l = max(limit(a0),limit(a1))
    if (length-l < .05) continue
    const count = max(1,round((length-l)/.322)), odd = j%2 && count>1 ? 1 : 0
    let from = l
    for (let k=0;k<count+odd;k++) {
      const to = k===count+odd-1 ? length : mix(l,length,(k+1-.5*odd+.203*(rand()-.5))/count)
      const p = tone(cotto,(rand()<.086?.48:.74)+.31*rand())
      const u0 = 3.41*rand(), v0 = 2.47*rand()
      const dent = rand()**4
      // Rows run in Z, unlike the backing shell. Wind towards the cellar.
      m.patch(p,6,4,(_u,_v,i,b)=>{
        const a = mix(a0+.003/arc,a1-.003/arc,rim[across[b]])
        const z = mix((k ? from : limit(a))+.004,to-.004,rim[i])
        const wear = min(lift[i],lift[across[b]])-.006*rand()-(i===2 && b===1 ? dent*.017 : 0)
        return [(r-wear)*sin(a),(rise-wear)*cos(a)+slope*z,z,.68+11*wear,arc*a+u0,z+v0]
      },false,true)
      from = to
    }
  }
}

// A full transverse arch and a narrower diagonal rib share this stone
// cutter. Section: signed half-depth, distance inwards, cavity shade.
const halfArch: P[] = [
  [-.293,-.064,.36],[-.312,.016,.79],[-.336,.022,.9],[-.349,.038,1.07],[-.344,.054,1.02],
  [-.328,.064,.91],[-.309,.066,.68],[-.303,.083,.77],[-.303,.188,.98],[-.296,.22,.91],
  [-.287,.236,.76],[-.279,.235,.67],[-.277,.222,.62],[-.267,.224,.76],[-.26,.261,.93],
  [-.245,.278,1.06],[-.228,.283,.99],[-.205,.277,.94],[-.19,.263,.87],[-.185,.242,.58],
  [-.174,.24,.62],[-.17,.251,.78],[-.075,.251,.89],
]
const halfRib: P[] = [
  [-.149,-.028,.5],[-.144,.054,.76],[-.125,.084,1],[-.101,.091,.94],
  [-.088,.08,.7],[-.076,.059,.57],[-.067,.062,.7],[-.063,.092,.81],
  [-.058,.127,.96],[-.051,.144,1.04],[-.034,.159,1.02],[-.013,.167,.94],
]

function voussoirs(m: Detail, r: number, rise: number, rib: boolean) {
  const rand = random(round(149*r+296*rise))
  const side = rib ? halfRib : halfArch
  const section: P[] = [...side,...side.slice().reverse().map(([z,t,s]): P => [-z,t,s])]
  const along = [0]
  for (let i=1;i<section.length;i++) {
    const [z,t] = section[i], [b,h] = section[i-1]
    along.push(along[i-1]+hypot(z-b,t-h))
  }
  const n = 2*round((r+rise)*pi/.995)+1
  const frame = (a: number, o: number, z: number): P => [(r-o)*sin(a),(rise-o)*cos(a),z]
  const joint = rib ? .115 : .26, h = rib ? .074 : .161
  const cement: P[] = [[-joint,-.008,.5],[-joint,h,.72],[joint,h,.7],[joint,-.008,.4]]
  m.patch(bed,n*4,3,(u,_v,_i,j)=>{
    const [z,t,b] = cement[j], a = pi*(u-.5)
    return [...frame(a,t,z),b,r*a,z+t]
  })
  for (let j=0;j<n;j++) {
    const key = j*2===n-1
    const shade = .745+.29*rand()
    const stone = key ? ivory : tone(j%7 || rib ? lime : verde,shade)
    const a0 = pi*(j/n-.5), step = pi/n
    const reach = key ? .033 : .012*(rand()-.56)
    const bruises = sequence(section.length,()=>rand()**5)
    const cuts = [0,.022,.054,.127,.363,.641,.887,.963,.985,1]
    const notch = [.015,.006,.001,0,0,0,0,.002,.007,.017]
    const phase = rand()*2
    m.patch(stone,cuts.length-1,section.length-1,(_u,_v,k,b)=>{
      const [z,t,light] = section[b]
      const spall = notch[k]*(.613+1.62*bruises[b])+.0015*rand()
      const a = a0+step*mix(.013,.987,cuts[k])
      const o = t+reach-spall
      const v = z+Math.sign(z)*(reach*.74-spall)
      return [...frame(a,o,v),light*(1-spall*10),phase+a*(r+rise)*.5,along[b]]
    })
    // The end arrises turn all the way back to the recessed bed joints.
    for (const k of signs) {
      const a = a0+step*(k<0?.013:.987)
      m.patch(tone(lime,shade*.57),1,section.length-1,(u,_v,_i,b)=>{
        const [z,t] = section[b], spall = (k<0?.015:.017)*(.613+1.62*bruises[b])
        const o = mix(min(t-.025,h-.012),t+reach-spall,u)
        const v = z+Math.sign(z)*mix(-.087,reach*.74-spall,u)
        return [...frame(a+step*k*(1-u)*.021,o,v),.7+.18*u,z,o]
      },false,k>0)
    }
  }
}

/** Transverse arch in XY. The ends are seated on the abaci of the piers. */
export function arch(yard: Yard, [x,y,z]: P, yaw: number, span: number, spring: number, rise: number) {
  yard.stamp(`Dressed voussoirs · ${span}/${rise}`,place([x,y+spring,z],yaw),
    m=>voussoirs(m,span/2,rise,false),.949+.057*sin(x*3.7-z*7))
}

export function vault(yard: Yard, [x,y,z]: P, w: number, d: number, spring: number, rise: number) {
  const at: P = [x,y+spring,z]
  for (let i=0;i<4;i++) {
    const span = i%2 ? d : w, run = i%2 ? w : d
    yard.stamp(`Brick sail · ${span}/${run}/${rise}`,place(at,i*half),
      m=>sail(m,span/2,rise,run/2,true),.915+.126*cos(2*x+z+4*i))
  }
  for (const k of signs) {
    const radius = hypot(w,d)/2
    yard.stamp(`Groin rib · ${radius}/${rise}`,place(at,k*atan2(d,w)),
      m=>voussoirs(m,radius,rise,true))
  }
  // Stone pendant, viewed from below. Its gilded pin has oxidised to green.
  yard.stamp('Waterleaf crossing boss',place([x,y+spring+rise,z]),m=>{
    m.turn(lime,zero,[[-.187,.129],[-.175,.178],[-.166,.195],[-.147,.19],[-.126,.168],
      [-.093,.174],[-.077,.182],[-.072,.223],[-.062,.238],[-.041,.24],[.015,.211]],36)
    m.hoop(verde,[0,-.129,0],.177,.009,42,8)
    m.at([0,-.188,0],[half,0,0],()=>rosette(m,verde,zero,.136,12))
    m.bead(brass,[0,-.244,0],[.018,.009,.018])
  })
}

/** The stair soffit descends with each flight, not with each riser. */
export function barrel(yard: Yard, at: P, w: number, d: number, rise: number, slope: number) {
  yard.stamp(`Barrel vault · ${w}/${d}/${rise}/${slope}`,place(at),m=>sail(m,w/2,rise,d/2,false,slope))
}
