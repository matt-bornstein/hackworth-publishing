import { PI, random } from '../workshop'
import { chalk, iron, paint, type Paint } from './finishes'
import { Wall } from './joinery'
import { both, Mason, seq, type Point, type XY } from './mason'
import { pitch } from './roof'

function weatherboard(master: Mason, pattern: number) {
  // A little warp along the length, eased lower edge, bevelled end grain.
  const section=[[0,.02,.46],[0,.825,.61],[.012,.957,.97],[.044,1,1.03],
    [.15,.923,.96],[.37,.678,.98],[.773,.331,.84],[1,.166,.61],[1.081,.093,.47]]
  const low=(pattern*3+.12)/13
  const point=(x: number,j: number):Point=>{
    const [h,z,b]=section[j]
    const curl=.066*Math.sin(x*8+pattern)*Math.sin(PI*x)
    return [x-.5,h+.012*curl,(1+curl)*z,b,x+pattern*.247,low+.061*h]
  }
  const p=paint('chalk')
  master.grid(p,6,section.length-1,(u,_v,_i,j)=>point(u,j))
  for (let j=1;j<section.length;j++) for (const x of [0,1]) {
    const a=point(x,j-1), b=point(x,j)
    if (b[1]===a[1]) continue
    const c:Point=[a[0],a[1],-.04,.54], d:Point=[b[0],b[1],-.04,.54]
    if (x) master.quad(p,a,c,d,b)
    else master.quad(p,c,a,b,d)
  }
}

function tack(master: Mason) {
  master.turn(iron,0,0,0,[[.003,0],[.005,.002],[.005,.003],[0,.005]],7)
}

/** Stop at each punched aperture and stagger butt joints across courses.
 * Eased board edges and nail heads catch light under the gallery roofs. */
export function clapboard(wall: Wall, p: Paint, base = .264) {
  const m=wall.frame, half=wall.w/2
  wall.close(p)
  const holes = wall.holes.map(path => {
    const xs=path.map(a=>a[0]), ys=path.map(a=>a[1])
    return [Math.min(...xs)-.028,Math.max(...xs)+.028,Math.min(...ys),Math.max(...ys)]
  }).sort((a,b)=>a[0]-b[0])
  const count=Math.round((wall.h-base)/.147), rise=(wall.h-base)/count
  const rnd=random(wall.w*415)
  for (let i=0;i<count;i++) {
    const b=base+i*rise, t=b+rise
    let x=-half
    const board=(l: number,r: number) => {
      while (l<r-.023) {
        const end=r-l<3.09 ? r : l+1.481+1.242*rnd()
        const w=end-l, d=.026+.007*rnd(), pattern=Math.floor(rnd()*4)
        const face=m.at((l+end)/2,b)
        face.stamp(`clapboard ${pattern}`,[w-.005,rise,d],master=>weatherboard(master,pattern),
          p.color.clone().multiplyScalar(.884+.155*rnd()))
        if (w>.241) for (const s of both) {
          face.at(s*(w/2-.061),rise*.138,.911*d,0,0,PI/2).stamp('siding tack',[1,1,1],tack)
        }
        l=end
      }
    }
    for (const [l,r,lo,hi] of holes) {
      if (b>=hi || t<=lo) continue
      board(x,l)
      x=r
    }
    board(x,half)
  }
  for (const s of both) m.block(chalk,s*(half-.051),wall.h/2,.04,.129,wall.h,.104,.007)
}

/** The scalloped butt of each shingle casts its own shadow on the next row. */
export function fishScale(m: Mason, width: number, rise: number, palette: Paint[]) {
  const rnd=random(width*6167)
  const count=Math.ceil(rise/(m.fine ? .142 : .223)), step=rise/(count+1), size=.68*step
  for (let j=0;j<count;j++) {
    const n=Math.floor((count-j)*step/rise*width/(2*size)), y=j*step
    for (let i=0;i<n;i++) {
      const x=(i-(n-1)/2)*size*2
      const path:XY[] = seq(m.fine ? 7 : 4,k => {
        const t=PI*k/(m.fine ? 6 : 3)
        return [x-size*.992*Math.cos(t),y-size*.872*Math.sin(t)]
      })
      path.push([x+size,y+step],[x-size,y+step])
      const face=m.at(0,y,.031,0,0,-.133)
      face.panel(palette[Math.floor(palette.length*rnd())],path.map(([u,v])=>[u,v-y]),-.024,.009,.004)
      face.at(x,step*.24,.008,0,0,PI/2).stamp('siding tack',[1,1,1],tack)
    }
  }
}

/** Use split cedar instead of cut slate, right down to the rain hood. */
export function shakes(m: Mason, width: number, run: number, rise: number) {
  pitch(m,width,run,rise,paint('timber',0x625949,1.82),chalk)
}

/** Tapered carpenter's bracket with bolts through both shoulders. */
export function knee(m: Mason, length: number, r: number, p: Paint) {
  const g=m.at(0,-.03)
  g.block(p,0,-length/2,0,.099,length+.16,.153,.012)
  g.beam(p,[0,-length],[r,0],0,.114,.119,.009)
  g.block(p,r*.52,0,0,Math.abs(r)+.207,.091,.144,.011)
  for (const x of [0,r*.871]) g.bead(iron,x,x ? -.063 : -length+.071,.08,.021,.021,.013,7)
}
