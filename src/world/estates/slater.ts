import { PI, random, type XYZ } from '../workshop'
import { paint, verdigris, type Paint } from './finishes'
import { both, Mason, mix, seq, type Point, type XY } from './mason'

const zinc = paint('bronze',0x66716d)
const samples = [[.025,.102],[.242,.29],[.401,.378],[.617,.713],[.819,.881]]

/** One riven piece. The bottom of a shake curls away from the roof while
 * the head is almost flush, tucked under the next course. Broken corners
 * and split ends show against the sky at a rake or dormer. */
function tile(m: Mason, p: Paint, variation: number) {
  const cedar=p.skin==='timber'
  const mat={...p,tile:1}
  const [s,t]=samples[variation]
  const toe=.044*(variation%2 ? -1 : 1)
  const outline: XY[]=[[-.5,.049],[-.441,.008],[-.156,-.017],[.183,toe],[.451,.021],
    [.5,.068],[.5,1.035],[-.5,1.035]]
  if (cedar) outline.splice(3,0,[-.077,-.003],[-.048,.139],[.007,.014])
  const knot=variation*.97
  function face(x: number, y: number, level: number): Point {
    const light = (level ? 1-.25*y : .46)*(.93+.07*Math.cos(x*9+knot))
    const z = level*(.96-.76*y+.09*Math.sin(knot+x*8+y))
    return cedar
      ? [x,y,z,light,s+y*.15,t+x*.062]
      : [x,y,z,light,s+.016*(x+.5),1-t-.027*(1-y)]
  }
  const bed=outline.map(([x,y])=>face(x,y,0))
  const arris=outline.map(([x,y])=>face(x,y,.73))
  const crown=outline.map(([x,y])=>face(x*.944,.024+.96*y,1))
  const middle=face(.006,.546,1.1)
  for (let i=0;i<outline.length;i++) {
    const j=(i+1)%outline.length
    m.quad(mat,bed[i],bed[j],arris[j],arris[i])
    m.quad(mat,arris[i],arris[j],crown[j],crown[i])
    m.quad(mat,crown[i],crown[j],middle)
  }
}

// Irregular closing tiles meet the hip exactly, instead of a stairstep of
// full-tile corners poking through the flashing.
function edge(m: Mason, p: Paint, x: number, w: number, height: number, depth: number,
  l0: number, l1: number, r0: number, r1: number) {
  let path: XY[]=[[x,0],[x+w,0],[x+w,1],[x,1]]
  for (const dist of [(u: number,v: number)=>u-mix(l0,l1,v), (u: number,v: number)=>mix(r0,r1,v)-u]) {
    const clipped: XY[]=[]
    for (let i=0;i<path.length;i++) {
      const a=path[i], b=path[(i+1)%path.length]
      const da=dist(...a), db=dist(...b)
      if (da>=0) clipped.push(a)
      if (da*db<0) clipped.push([mix(a[0],b[0],da/(da-db)),mix(a[1],b[1],da/(da-db))])
    }
    path=clipped
  }
  if (path.length<3) return
  const inside=path.map(([u,v]):Point=>[u,v*height,0,.41])
  const top=path.map(([u,v]):Point=>[u,v*height,depth*(.96-v*.779),1-.23*v])
  for (let i=0;i<path.length;i++) {
    const j=(i+1)%path.length
    if (Math.hypot(top[i][0]-top[j][0],top[i][1]-top[j][1])>.0005)
      m.quad(p,inside[i],inside[j],top[j],top[i])
    if (i>0 && j>0) {
      const a=path[0], b=path[i], c=path[j]
      if (Math.abs((b[0]-a[0])*(c[1]-a[1])-(b[1]-a[1])*(c[0]-a[0]))>.000006)
        m.quad(p,top[0],top[i],top[j])
    }
  }
}

/** Unfold a trapezoid into metres along the eave and up the fall line.
 * Register the half lap across the entire pitch, including its two cuts. */
export function cover(m: Mason, p: Paint, a: XYZ, b: XYZ, c: XYZ, d: XYZ) {
  if (!m.carved) return
  const dx=b[0]-a[0], dz=b[2]-a[2], width=Math.hypot(dx,dz)
  const u=(q: XYZ)=>((q[0]-a[0])*dx+(q[2]-a[2])*dz)/width
  const run=((d[0]-a[0])*dz-(d[2]-a[2])*dx)/width
  const height=Math.hypot(d[1]-a[1],run), left=u(d), right=u(c)
  const g=m.at(...a,-Math.atan2(dz,dx),0,-Math.atan2(run,d[1]-a[1]))
  if (p.skin==='bronze') {
    const count=Math.max(2,Math.ceil(width/.411))
    for (let i=0;i<=count;i++) {
      const t=i/count
      g.beam(zinc,[width*t,0],[mix(left,right,t),height],.015,.026,.042,.006)
    }
    return
  }
  const cedar=p.skin==='timber'
  const rows=Math.max(1,Math.round(height/(cedar ? .168 : .19)))
  const step=height/rows, rng=random(11901*width+3519*height)
  const unit=cedar ? .189 : .232
  for (let j=0;j<rows;j++) {
    const face=g.at(0,j*step-.006)
    const l0=left*j/rows, l1=left*(j+1)/rows
    const r0=mix(width,right,j/rows), r1=mix(width,right,(j+1)/rows)
    let x=(Math.floor(Math.min(l0,l1)/unit)-(j%2)*.5)*unit
    while (x<Math.max(r0,r1)) {
      const next=x+unit*(cedar ? .668+.673*rng() : 1)
      const w=next-x-.003
      const depth=(cedar ? .022 : .018)*(.79+.375*rng())
      if (x<Math.max(l0,l1) || next>Math.min(r0,r1)) {
        edge(face,p,x,w,step,depth,l0,l1,r0,r1)
      } else {
        const variant=Math.floor(5*rng())
        const grain=(cedar ? .71 : .813)+.344*rng()
        face.at(x+w*.5,(rng()-.5)*.008).stamp(`${cedar ? 'cedar shake' : 'roof slate'} ${variant}`,
          [w,step,depth],master=>tile(master,p,variant),grain)
      }
      x=next
    }
  }
}

/** Rolled lead flashing has crimped collars at the sheet joints. */
export function flashing(m: Mason, a: XYZ, b: XYZ, r: number) {
  const x=b[0]-a[0], y=b[1]-a[1], z=b[2]-a[2]
  const length=Math.hypot(x,y,z)
  const frame=m.at(...a,Math.atan2(x,z),0,Math.atan2(Math.hypot(x,z),y))
  const n=Math.ceil(length/.523)
  for (let i=0;i<n;i++) {
    frame.at(0,(i+.46)*length/n).stamp('rolled flashing',[r,r,r],master=>{
      master.turn(zinc,0,0,0,[[.89,-.611],[1.06,-.502],[1.189,-.407],
        [1.147,-.266],[1.098,-.251],[1.11,.247],[1.169,.291],[1.212,.458],[.91,.537]],12)
    })
  }
}

/** A folded, half-round copper trough. Both the weathered inside and the
 * underside seen from the steps have actual curved cross sections. */
export function eaves(m: Mason, width: number) {
  for (const s of both) {
    const r=s>0 ? .076 : .069
    m.grid(verdigris,1,14,(u,v)=>{
      const a=s*PI*(v-.5)
      return [(u-.5)*width,-r*Math.cos(a),.046+r*Math.sin(a),s>0?1:.58,width*u,.24*v]
    })
    m.tube(zinc,[[-width/2,0,.046+s*.073],[width/2,0,.046+s*.073]],.011,.011,8)
  }
  const n=Math.ceil(width/.774)
  for (let i=0;i<=n;i++) {
    const x=(width-.065)*(i/n-.5)
    m.at(x).stamp('rain gutter bracket',[1,1,1],master=>{
      master.tube(zinc,seq(11,k=>{
        const a=PI*(k/10-.5)
        return [0,-.078*Math.cos(a),.046+.079*Math.sin(a)]
      }),.009,.009,5)
      master.block(zinc,0,-.012,-.073,.047,.063,.102,.006)
    })
  }
}
