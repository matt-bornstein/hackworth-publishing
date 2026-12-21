import { Color, Matrix4 } from 'three'
import { tone, type Paint } from '../../../furniture/finishes'
import { oval, sequence, signs, type P, type XY } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { rivet } from '../../../world/boroughs/relief'
import { half, PI, random } from '../../../world/workshop'
import { ash, bed, cotto, flag, footprint, iron, lime, place, verde, zero, type Yard } from './yard'

const { abs, cos, exp, floor, max, min, round, sin } = Math
const seed = (x: number, z: number) => round(3701*x + 9937*z)

// Section of a slab running up from the bed, round the arris and onto
// the tooled margin. Extra samples are concentrated at the worn edge.
function draft(n: number, span: number, depth: number) {
  const edge = [[0,1.29],[.034,.42],[.134,.185],[.352,.068],[.762,.013]]
  return sequence(n+1,i => {
    const k = min(i,n-i)
    const [a,b] = edge[k] ?? [1+(k-5)/(n-10)*(span/depth-2),0]
    return [(i<n/2?-1:1)*(.5*span-a*depth),-depth*b]
  })
}

/** Local +Z is the face. Plan distortion, lost corners and bruises extend
 * through the bevel; they aren't dark marks printed over a perfect block. */
function slab(m: Detail, p: Paint, w: number, h: number, depth: number, cut: number) {
  const rand = random(cut*16633+598), ox = rand()*3.8, oy = rand()*5.3
  const nx = 18, ny = 14, xs = draft(nx,w,depth), ys = draft(ny,h,depth)
  const flaws = sequence(4,i => {
    const j = rand()>.5 ? 1 : -1
    return [i%2 ? j*.48 : .8*rand()-.4,i%2 ? .83*rand()-.415 : j*.48,.154+.81*rand()]
  })
  m.patch(p,nx,ny,(_u,_v,i,j) => {
    const [x,dx] = xs[i], [y,dy] = ys[j]
    const a = x/w, b = y/h
    const corner = (2*abs(a))**14 * (2*abs(b))**9
    let chip = 0
    for (const [u,v,k] of flaws) {
      chip += k*exp(-((a-u)**2*285+(b-v)**2*123))
    }
    const pit = rand()**7
    const tool = sin(13*x + oy)*cos(9*y-8*x+ox)
    const harm = chip*(.65+.35*pit) + .39*corner
    const z = dx+dy-depth*(.105-.055*tool+.055*pit+.61*harm)
    return [
      x-.41*a*depth*(harm+.033*pit), y-.64*b*depth*(harm+.042*pit), z,
      max(.29,1+.43*z/depth+.042*tool-.063*pit), ox+x,oy+y,
    ]
  })
}

// Recessed lime bed remains visible through lost corners and open joints.
// Use scale only for short closures, not one stretched course across a wall.
type Rock = 'ashlar' | 'brick' | 'granite'
const sizes = {
  ashlar: { w:.65, h:.305, d:.044, p:lime },
  brick: { w:.32, h:.121, d:.026, p:cotto },
  granite: { w:.91, h:.404, d:.036, p:ash },
}

export function wall(yard: Yard, [x,y,z]: P, yaw: number, width: number, height: number,
  rock: Rock = 'ashlar', depth = .28) {
  const { w,h,d,p } = sizes[rock]
  const rows = max(1,round(height/h)), step = height/rows
  const rand = random(seed(x,z)), frame = place([x,y,z],yaw)
  const joint = rock==='brick' ? .009 : .012
  const stain = rand()*8
  // Recess the bedding behind the faces but carry the core through the
  // perpendicular wall's recessed joint, including just above the spring.
  yard.stamp('Lime bed between the courses',place([0,-.037,-d*.72]).premultiply(frame),
    m => m.block(bed,[0,.5,-.5],[1,1,1]),.84,[width+.092,height+.092,depth-d*.72])
  const reverse = new Matrix4().makeRotationZ(PI)
  for (let j=0; j<rows; j++) {
    const b = step*(j+.5), n = max(1,round(width/w))
    const odd = j%2 && n>1 ? 1 : 0
    let start = -width/2
    for (let i=0; i<n+odd; i++) {
      const end = i===n+odd-1 ? width/2 : ((i+1-odd*.5+.24*(rand()-.5))/n-.5)*width
      const a = (start+end)*.5, variant = floor(rand()*7)
      const damp = exp(-b*1.44) * (.74+.33*cos(2.6*a+stain))
      const color = new Color().setRGB(1-damp*.55, .985-damp*.422,.957-damp*.48)
        .multiplyScalar(.72+.32*rand()+.081*cos(stain+a*2.4+b))
      const tr = place([a,b,-d*rand()*.19])
      if (rand()>.5) tr.multiply(reverse)
      yard.stamp(`Chipped ${rock} · ${variant}`,tr.premultiply(frame),
        m => slab(m,p,w,h,d,variant),color,[(end-start-joint)/w,(step-joint)/h,1])
      start = end
    }
  }
  footprint(yard.s,x-depth*.5*sin(yaw),z-depth*.5*cos(yaw),yaw,width,depth)
}

/** Staggered, broken courses of trachyte. A centre track of paler stone
 * marks the old route of the cellar sledges. Nominal walking surface y. */
export function paving(yard: Yard, [x,y,z]: P, w: number, d: number) {
  const rand = random(seed(x+9,z))
  const rows = max(1,round(d/.424)), cols = max(1,round(w/.706))
  const gap = .0065
  // Sloping shoulders overlap the foot of the wall and the next floor
  // without two coplanar surfaces at the joint between adjacent bays.
  yard.stamp(`Packed mould under the flags · ${w}/${d}`,place([x,y,z]),m=>{
    m.mould(tone(bed,.74),zero,[[-.172,oval(w+.12,d+.12,.009)],[-.036,oval(w+.12,d+.12,.009)],
      [-.021,oval(w,d,.009)]])
  })
  let back = -d/2
  for (let j=0;j<rows;j++) {
    const front = j===rows-1 ? d/2 : (-.5+(j+1+.22*(rand()-.5))/rows)*d
    const odd = j%2 && cols>1 ? 1 : 0
    let left = -w/2
    for (let i=0;i<cols+odd;i++) {
      const right = i===cols+odd-1 ? w/2 : (-.5+(i+1-.5*odd+.28*(rand()-.5))/cols)*w
      const cut = floor(rand()*9), px = x+(left+right)/2, pz = z+(front+back)/2
      const colour = new Color(rand()>.62?0xd4d1c0:0xe3dcd0)
        .multiplyScalar(.72+.297*rand()+.146*exp(-px*px*.63))
      const at = place([px,y+.0023-.0032*rand(),pz],rand()>.5?PI:0,-half)
      yard.stamp(`Trampled flags · ${cut}`,at,m => slab(m,flag,.706,.424,.021,cut),
        colour,[(right-left-gap)/.706,(front-back-gap)/.424,1])
      left = right
    }
    back = front
  }
}

/** Edge profile of a water table or archivolt springer. The projecting
 * lip rolls into a re-entrant groove so even the underside catches light. */
export function table(m: Detail, stone: Paint, at: P, w: number, d: number, profile: XY[]) {
  m.mould(stone,at,profile.map(([h,p],j) => [
    h,oval(w+2*p,d+2*p,.018+.16*abs(p),3),j && p<profile[j-1][1] ? 1.02 : .84,
  ]))
}

const base: XY[] = [
  [-.037,.038],[.051,.057],[.108,.058],[.134,.04],[.147,.012],[.16,.016],[.172,.032],
  [.193,.039],[.222,.035],[.245,.012],[.251,-.004],[.27,-.013],[.281,.011],[.297,.008],[.302,-.016],
]
const cap: XY[] = [
  [-.341,-.021],[-.329,.011],[-.311,.019],[-.296,.009],[-.29,-.009],[-.271,-.012],[-.247,.007],
  [-.207,.029],[-.197,.058],[-.185,.056],[-.177,.02],[-.093,.021],[-.088,.069],[-.076,.085],
  [-.057,.091],[-.036,.085],[-.023,.074],[-.021,.102],[-.005,.1],[.004,.07],
]

function drum(m: Detail, w: number, d: number, h: number) {
  const rand = random(seed(w,d)+190)
  m.block(tone(bed,.74),[0,h/2,0],[w-.079,h,d-.079])
  table(m,tone(ash,.86),[0,0,0],w,d,base)
  const count = max(3,round((h-.624)/.275)), step = (h-.624)/count
  for (let i=0;i<count;i++) {
    const t = .292+step*i, off = rand()*.009
    const b = oval(w-off,d-off,.035+rand()*.021,3)
    const edge = b.map(([x,z]): XY => [x*(.951+rand()*.018),z*(.938+rand()*.03)])
    const chip = floor(rand()*b.length)
    m.mould(tone(lime,(.69+.24*rand())*(i?.99:.72)),[0,t,0],[
      [.006,edge,.56],[.021,b,.89],[.036,b,.97],
      [step-.044,b,1],[step-.018,b.map(([x,z],k) => k===chip ? [x*.93,z*.939] : [x,z]),.93],
      [step-.005,edge,.63],
    ])
  }
  table(m,lime,[0,h,0],w,d,cap)
  for (let i=0;i<4;i++) {
    const length = i%2?d:w, side = i%2?w:d, n = max(4,round(length/.113))
    m.at([0,h,0],[0,half*i,0],()=>{
      for (let j=0;j<n;j++) {
        const u = ((j+.5)/n-.5)*length, face = side*.5+.044
        if (rand()<.03) continue
        m.block(tone(lime,.83+.19*rand()),[u,-.135,face],[length*.56/n,.079,.056],.007)
      }
      // The thin Verona red line survives in the joints between dentils.
      m.block(tone(cotto,.79),[0,-.194,side*.5+.054],[length,.019,.016],.004)
    })
  }
}

export function pier(yard: Yard, at: P, h: number, w = .78, d = .78) {
  yard.stamp(`Corniced pier · ${w} × ${d} × ${h}`,place(at),
    m => drum(m,w,d,h),.932+.084*sin(8*at[0]+5*at[2]))
  yard.s.block(at[0],at[2],w+.116,d+.116)
}

/** A dovetailed repair with hammered pegs and oxidised washers. */
export function cramp(m: Detail, at: P, angle: number) {
  m.at(at,[0,0,angle],()=>{
    const bar = (r: number): XY[] => [
      [.144+r,.078+r],[.193+r,.051+r],[.137+r,.019+r],[.151+r,-.058-r],
      [.097+r,-.051-r],[.073+r,-.026-r],[-.077-r,-.026-r],[-.105-r,-.059-r],
      [-.161-r,-.06-r],[-.146-r,.047+r],[-.104-r,.057+r],[-.073-r,.028+r],[.062+r,.028+r],
    ]
    m.at([0,0,0],[half,0,0],()=>m.mould(iron,[0,0,0],[[-.021,bar(.005)],[.008,bar(.004)],[.013,bar(0)]]))
    for (const k of signs) {
      const pt: P = [k*.115,0,.012]
      m.at(pt,[half,0,0],()=>m.hoop(tone(verde,.61),[0,.001,0],.015,.004,18,7))
      rivet(m,tone(iron,1.42),pt,.014,13)
    }
  })
}
