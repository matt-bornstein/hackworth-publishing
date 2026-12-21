import { half, random } from '../workshop'
import { ashlar, brick, paint, type Paint } from './finishes'
import { both, Mason, mix, rect, type Point, type XY } from './mason'

// Crops lie entirely on a single face in the original scan. Joints are
// actual recesses in the model, so the scans mustn't add a second bond.
const brickFaces = [
  [.11,.095,.268,.129],[.313,.103,.367,.127],[.031,.226,.194,.265],
  [.613,.167,.771,.197],[.118,.446,.247,.473],[.067,.592,.19,.631],
]
const sandstone = [
  [.016,.027,.246,.072],[.314,.202,.484,.263],[.31,.401,.522,.474],
  [.023,.703,.198,.754],[.541,.021,.701,.067],[.68,.785,.867,.818],
]
const lime = paint('cut',0xa89378)
const bedding = paint('cut',0x887962)

/** A handful of reusable dies in unit coordinates. Each extrusion has
 * clipped corners and a broken arris. On the larger stones the mason left
 * a fine flat draft around the rough, proud centre. */
function voussoir(m: Mason, fired: boolean, variant: number) {
  const rng=random(484+variant*14271)
  const [u,v,r,b]=(fired ? brickFaces : sandstone)[variant]
  const p={ ...(fired ? brick : ashlar), tile: 1 }
  const outline: XY[] = [
    [-.5,-.464],[-.479,-.5],[.462,-.5],[.5,-.432],
    [.5,.457],[.473,.5],[-.466,.5],[-.5,.439],
  ]
  if (!fired) {
    const x=rng()*.39-.21
    outline.splice(6,0,[.282,.492],[x+.062,.5],[x,.461],[x-.066,.495])
    outline.splice(2,0,[-.28,-.494],[-.059,-.5],[.043,-.476],[.128,-.499])
  }
  const bumps = outline.map(() => rng()-.5)
  const point = (i: number, inset: number, z: number, shade: number, warp = 0): Point => {
    const t=bumps[i]
    const x=outline[i][0]*(1-.377*inset), y=outline[i][1]*(1-inset)
    return [x,y,z+t*warp,shade*(1+t*.09),mix(u,r,x+.5),1-mix(v,b,y+.5)]
  }
  const rings = fired
    ? [[0,-.11,.46],[.026,.676,.81,.17],[.104,.987,1,.134]]
    : [[0,-.12,.36],[.02,.385,.7,.06],[.091,.591,.94,.041],
        [.188,.598,.98,.029],[.268,.876,.91,.312],[.431,1.044,1,.173]]
  let prev: Point[] = []
  for (const [inset,z,light,warp] of rings) {
    const row=outline.map((_,i)=>point(i,inset,z,light,warp))
    if (prev.length) for (let i=0;i<row.length;i++) {
      const j=(i+1)%row.length
      m.quad(p,prev[i],prev[j],row[j],row[i])
    }
    prev=row
  }
  const boss: Point=[0,0,.937+.169*rng(),.957+.133*rng(),(u+r)*.5,1-(v+b)*.5]
  for (let i=0;i<prev.length;i++) m.quad(p,prev[i],prev[(i+1)%prev.length],boss)
}

// Project a horizontally clipped convex aperture onto a single bed joint.
// In particular the end stones get longer over the shoulders of an arch.
function span(contour: XY[], bottom: number, top: number): XY | null {
  let low=Infinity, high=-Infinity
  const include=(x: number) => { low=Math.min(low,x); high=Math.max(high,x) }
  for (let i=0;i<contour.length;i++) {
    const [x,y]=contour[i], [u,v]=contour[(i+1)%contour.length]
    if (y>=bottom && y<=top) include(x)
    if ((bottom>y && bottom<v) || (bottom>v && bottom<y)) include(mix(x,u,(bottom-y)/(v-y)))
    if ((top>y && top<v) || (top>v && top<y)) include(mix(x,u,(top-y)/(v-y)))
  }
  return high>low ? [low,high] : null
}

/** Flemish bond with alternating headers and stretchers, or variable-length
 * ashlar. This routine also dresses the gables, little dormers and stacks. */
export function courses(m: Mason, p: Paint, height: number, contour: XY[], holes: XY[][]) {
  const fired=p.skin==='brick'
  const rng=random(height*159+contour[0][0]*377+holes.length*193)
  const top=Math.max(...contour.map(([,y]) => y))
  const count=Math.max(1,Math.round(top/(fired ? .0812 : .274)))
  const step=top/count, joint=fired ? .0083 : .012
  for (let row=0;row<count;row++) {
    const b=step*row+joint*.46, t=b+step-joint
    const bounds=span(contour,t-.024,t)
    if (!bounds) continue
    const cuts: XY[]=[]
    for (const aperture of holes) {
      const opening=span(aperture,b,t)
      if (opening) cuts.push([opening[0]-.028,opening[1]+.028])
    }
    cuts.sort((a,b)=>a[0]-b[0])
    const y=(b+t)*.5
    const light=Math.max(.47,Math.min(1,.56+y*.61,.68+Math.abs(height-y)*.65))
    const lay=(l: number,r: number) => {
      const w=r-l-joint
      if (w<joint) return
      const variant=Math.floor(rng()*6)
      const depth=fired ? .012+rng()*.007 : .029+rng()*.018
      const roll=(rng()-.5)*(fired ? .007 : .004)
      m.at((l+r)/2,y,0,0,roll).stamp(`${fired ? 'brick' : 'ashlar'} ${variant}`,
        [w,t-b,depth],die=>voussoir(die,fired,variant),light*(.88+.224*rng()))
    }
    let a=bounds[0]-(fired ? (row%2)*.1665 : rng()*.427)
    for (let i=0;a<bounds[1];i++) {
      const end=Math.min(bounds[1],a+(fired ? i%2 ? .111 : .222 : .494+.428*rng()))
      let start=Math.max(bounds[0],a)
      for (const [x,u] of cuts) {
        if (u<=start || x>=end) continue
        if (x>start) lay(start,x)
        start=u
      }
      lay(start,end)
      a=end
    }
  }
}

export const mortar = (p: Paint) => p.skin==='brick' ? lime : bedding

/** Carry the same masonry round all four faces of a free-standing stack. */
export function pier(m: Mason, p: Paint, w: number, d: number, h: number) {
  m.block(mortar(p),0,h*.5,0,w,h,d)
  for (let j=0;j<4;j++) {
    const width=j%2 ? d : w, depth=j%2 ? w : d
    courses(m.at(0,0,0,j*half).at(0,0,depth/2),p,h,rect(width+.018,h,0,h/2),[])
  }
}

/** Drafted rustication at the base of a house. The alternating joint makes
 * small changes in depth legible even in the shadow of the porch. */
export function plinth(m: Mason, p: Paint, w: number, h: number) {
  const rows=Math.max(1,Math.round(h/.247))
  const length=w/Math.ceil(w/.709)
  const count=Math.round(w/length)
  for (let j=0;j<rows;j++) for (let i=0;i<count+j%2;i++) {
    const a=Math.max(0,i-.5*(j%2))*length, b=Math.min(w,(i+1-.5*(j%2))*length)
    const x=(a+b-w)*.5, width=b-a-.009
    m.block(p,x,h*(j+.5)/rows,.113,width,h/rows-.007,.043,.016)
    if (p===ashlar && rows>1) for (const s of both) {
      m.block(bedding,x+s*width*.473,h*(j+.5)/rows,.131,.005,h/rows-.045,.007)
    }
  }
}
