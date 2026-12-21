import { CatmullRomCurve3, Vector3 } from 'three'
import { tone, type Paint } from '../../../furniture/finishes'
import { mix, oval, pi, sequence, signs, tau, type P, type XY } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { random } from '../../../world/workshop'
import { ash, flax, indigo, oak, string, zero } from './atelier'

const { cos, max, min, round, sin } = Math
const halfPi = pi/2

/** The two faces pinch to a single wavy gusset. Creases are concentrated
 * where the ticking is pulled taut over the piping, not across the crown. */
export function pillow(m: Detail, p: Paint, at: P, [w,h,d]: P, seed: number, edging = indigo) {
  const point = (a: number,b: number,side: number): P => {
    const x = a*w*(.473+.027*b*b), z = b*d*(.457+.043*a*a)
    const edge = max(0,(1-a*a)*(1-b*b))
    const gather = sin(43*b+seed+4*a)*a**6+cos(37*a-seed-4*b)*b**6
    const tuft = .069*sin(7*a+seed)*sin(5*b)*edge
    const y = .026*sin(5*a+3*b+seed)+side*(.49*edge**.37+.053*gather*edge**.22+tuft)
    return [x,h*y,z]
  }
  m.at(at,zero,()=>{
    for (const k of signs) m.patch(p,29,21,(u,v)=>{
      const [x,y,z] = point(u*2-1,v*2-1,k)
      return [x,y,z,.82+.18*sin(pi*v)*sin(pi*u),x,-z]
    },false,k>0)
    const path: P[] = []
    for (const k of signs) {
      for (let i=0;i<32;i++) path.push(point(k*(1-i/16),k,0))
      for (let i=0;i<24;i++) path.push(point(-k,k*(1-i/12),0))
    }
    m.tube(edging,path,h*.033,7,0,true)
    for (const k of signs) {
      const hem = sequence(42,i=>point(.82*k,i/20.5-1,1))
      m.tube(edging,hem,h*.009,6)
      for (let j=0;j<40;j+=2) m.rod(flax,hem[j],hem[j+1],h*.012,h*.012,5)
    }
  })
}

/** A willow rand. Stakes follow a rounded oblong, sampled by distance so
 * the reeds don't suddenly double in gauge at a corner. Alternate strands
 * pass to opposite sides of each stake. The gap is open through to the lining. */
export function basket(m: Detail, width: number, depth: number, h: number, seed: number) {
  const rand = random(seed), radius = .41*min(width,depth)
  const contour = oval(width,depth,radius,8)
  // The long straight sections get intermediate controls to keep them flat.
  const plan: Vector3[] = []
  contour.forEach(([x,z],i)=>{
    const [u,v] = contour[(i+1)%contour.length], n = Math.ceil(Math.hypot(u-x,v-z)/.04)
    for (let j=0;j<n;j++) plan.push(new Vector3(mix(x,u,j/n),0,mix(z,v,j/n)))
  })
  const curve = new CatmullRomCurve3(plan,true)
  const perimeter = curve.getLength(), n = 2*round(perimeter/.145), cross = 4*n
  const top = curve.getSpacedPoints(cross)
  const normals = sequence(cross+1,i=>{
    const t = top[(i+1)%cross].clone().sub(top[(i+cross-1)%cross]).normalize()
    return [-t.z,t.x]
  })
  const point = (i: number, v: number, offset = 0): P => {
    const {x,z} = top[i], [a,b] = normals[i]
    const swell = .81+.19*v+.023*sin(v*pi)
    return [x*swell+a*offset,h*v,z*swell+b*offset]
  }
  m.mould(tone(oak,.75),zero,[[0,oval(width*.8,depth*.8,radius*.8,8)],
    [.017,oval(width*.82,depth*.82,radius*.82,8)]])
  for (let i=0;i<n;i++) {
    m.tube(tone(ash,.72+.29*rand()),sequence(10,j=>point(i*4,j/9)),[.005,.0065,.0055],8)
  }
  const rows = max(6,round((h-.015)/.016))
  for (let j=0;j<rows;j++) {
    const t = j%2?1:-1, color = tone(ash,.60+.34*rand())
    m.patch(color,cross,8,(u,_v,i,k)=>{
      const dy = [.014,.091,.49,.89,.96,.89,.49,.091,.014][k]
      const v = .031+.954*(j+dy)/rows
      const offset = t*.009*cos(n*pi*u)+.002*sin(k*pi/4)
      const [x,y,z] = point(i,v,offset)
      return [x,y,z,.72+.24*sin(pi*dy),u*perimeter,y]
    },true)
  }
  for (const v of [.04,.99]) for (const k of signs) {
    const path = sequence(cross,i=>{
      const a = tau*i*n/cross
      return point(i,v+.0045/h*k*cos(a),k*.005*sin(a))
    })
    m.tube(k>0?ash:string,path,.0075,8,0,true)
  }
}

// Toe, instep, heel and shaft. The missing heel occupies an actual interval
// in the knit tube; a few loose loops still cling to the edge.
export function stocking(m: Detail, p: Paint, size = 1, hole = true) {
  const rows: [number,number,number,number][] = [
    [-.156,.034,.002,halfPi],[-.146,.034,.024,halfPi],[-.113,.034,.035,halfPi],
    [-.074,.035,.036,1.52],[-.043,.042,.04,1.04],[-.018,.054,.051,.68],
    [-.004,.077,.055,.35],[0,.103,.05,.033],[.002,.128,.04,.04],
    [-.006,.188,.042,0],[-.014,.25,.041,-.08],[-.008,.30,.043,-.14],
    [.005,.354,.045,.04],[.007,.376,.046,.02],[.004,.408,.043,0],[.004,.427,.046,0],
  ]
  const position = (a: number,i: number): P=>{
    const [x,y,r,theta] = rows[i]
    const q = (r+.0013*sin(12*a+i)+.0011*cos(a*21-i))*sin(a)
    return [(x+q*cos(theta))*size,(y-q*sin(theta))*size,r*.93*cos(a)*size]
  }
  function knit(j: number,k: number,a: number,b: number) {
    const color = k===14 ? indigo : k===15 ? flax : p
    m.patch(color,round((b-a)*6),k-j,(u,_v,_i,row)=>{
      const t=mix(a,b,u), i=row+j
      return [...position(t,i),.89+.1*cos(18*t),t*.042*size,(.034*i+rows[i][1]*.38)*size]
    },b-a===tau)
  }
  knit(0,5,0,tau)
  if (hole) {
    knit(5,7,.69,tau-.31)
    const edge: P[] = []
    for (const [i,k] of [[5,1],[7,-1]]) {
      for (let j=0;j<=10;j++) edge.push(position(.19+k*(j/10-.5),i))
      edge.push(position(.19+k*.5,6))
    }
    m.tube(tone(p,.82),edge,.002*size,5,0,true)
    for (const a of [-.27,.61]) {
      const [x,y,z] = position(a,6)
      m.tube(flax,[[x,y,z],[x+.004*size,y-.013*size,z+.006*size],position(a+.062,7)],.00091*size,5,7)
    }
  } else knit(5,7,0,tau)
  knit(7,13,0,tau)
  knit(13,14,0,tau)
  knit(14,15,0,tau)
  m.tube(flax,sequence(38,j=>position(j*tau/38,15)),.003*size,8,0,true)
}
/** A strung cord with a shallow, measurable sag, lowest at midspan. */
export function droop(m: Detail, p: Paint, at: P, width: number, rise: number, r: number) {
  m.tube(p,sequence(74,i=>{
    const t = i/73*2-1
    return [at[0]+width*t/2,at[1]+rise*t*t,at[2]]
  }),r,12,0,false,.057)
}

// Warped blades on a sewing wheel, on basket handles and on the bed-leg eyes.
export function bent(m: Detail, p: Paint, at: P, offsets: XY[], r: number) {
  m.at(at,zero,()=>m.tube(p,offsets.map(([a,b])=>[a,b,0]),r,11,23))
}
