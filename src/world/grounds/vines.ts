import * as T from 'three'
import { Vector3 as V } from 'three'
import { atlas, Growth, leaves, plant } from '../botany/growth'
import { group, half, PI, random } from '../workshop'

const { sin, cos } = Math

// Local -Y follows the midrib away from the stem. Vary the outline along
// each side of the blade; unlike a leaf card the notches are in silhouette
// in both the color and shadow passes, including from below the eaves.
function blade(kind: 'ivy' | 'oak' | 'petal') {
  const ivy = kind === 'ivy', petal = kind === 'petal'
  const g = new Growth(p => ivy ? Math.max(0,-p.y)*.12 : 0)
  const widths = ivy ? [.048,.326,.46,.322,.382,.506,.248,.172,.157,.088,.012]
    : petal ? [.028,.133,.254,.291,.336,.381,.369,.292,.082]
      : [.032,.206,.191,.124,.308,.381,.147,.367,.441,.378,.198,.333,.341,.227,.146,.016]
  const at = (u: number, i: number) => {
    const t = i/(widths.length-1)
    const x = u*widths[i]
    const folding = .074 * Math.abs(u)**.67 * sin(PI*t)
    const twist = x*sin(t*3.73)*.195
    const length = t - .15*x*x*(ivy ? 2.33 : .5)
    const curl = ivy ? -.22*t*t + twist : .168*t**4 + .19*x*x + .046*sin(4*t+3*x)
    return new V(x,-length,.11*sin(4.84*t) + curl - folding).multiplyScalar(.15)
  }
  for(let i=0;i<widths.length;i++) {
    const v=i/(widths.length-1)
    for(let j=0;j<=6;j++) {
      const u=1-j/3
      const light=.694+.406*v+.192*(j===3 ? 1 : 0)-.095*Math.abs(u)
      g.point(at(u,i),0xffffff,light,...atlas(petal ? 1 : 0,.5+u*widths[i]*.96,v))
    }
    if (i) g.row(7)
  }
  if (!petal) {
    const rib = widths.map((_,i)=>at(0,i))
    if (!ivy) rib.unshift(new V(0,.026,0))
    g.sweep(rib, rib.map((_,i)=>.0016-.00132*i/rib.length),5,0xf1ecb2)
  }
  return g.finish(ivy ? 'Folded ivy and veins' : petal ? 'Cupped petals' : 'Curled oak leaves')
}

const ivy = blade('ivy'), oak = blade('oak'), petal = blade('petal')

/** Actual branching stems and paired shoots. Both the tendrils and the
 * leaf stalks originate on the same interpolated woody runners. */
export function vine(parent: T.Group, x: number, y: number, z: number, span: number, seed: number) {
  const g = group(parent,x,y,z)
  const rand = random(seed), n = Math.ceil(span*5.4)
  const growth = new Growth()
  const blades: T.Matrix4[] = []
  const size = new V()
  const branch = (u: number) => new V(u*span, .04*sin(14*u), .035+.022*cos(19*u))
  const spine = Array.from({length:n+1},(_,i)=>branch(i/n))
  growth.sweep(spine,spine.map((_,i)=>.014-.007*i/n),8,0x594324)
  for (let i=0;i<n;i++) {
    const a=spine[i], wave=sin(13*i/n)
    const drop=.27+rand()*(.91+.41*wave)
    const line = new T.CatmullRomCurve3([a, a.clone().add(new V(-.092,-drop*.33,.118)),
      a.clone().add(new V(.157*wave,-drop*.719,.043)), a.clone().add(new V(.053,-drop,.082))])
    const stems = line.getPoints(Math.ceil(drop*14)+3)
    growth.sweep(stems,stems.map((_,j)=>.009-.006*j/stems.length),7,0x685731)
    for (const [j,b] of stems.entries()) {
      const sign=j%2 ? 1 : -1
      const node=b.clone().add(new V(sign*(.04+.077*rand()),.04*(rand()-.5),rand()*.071))
      growth.sweep([b,node],[.0032,.0016],5,0x759035)
      for (let k=0; k<(j%4===0 ? 3 : 1); k++) {
        const scale=(.8+.54*rand())*(1-.33*j/stems.length)
        const turn = new T.Euler(-.21-.73*rand(),2*rand()-1,sign*(.44+.89*rand())+k*2.42,'YXZ')
        blades.push(new T.Matrix4().makeRotationFromEuler(turn).scale(size.setScalar(scale)).setPosition(node))
      }
    }
    if(i%3===0) {
      const tip = stems[stems.length-1]
      const curl = Array.from({length:29},(_,j)=>{
        const a=j*PI/6
        return tip.clone().add(new V(.026*sin(a),-.005*j,.026*(1-cos(a))))
      })
      growth.sweep(curl,curl.map((_,j)=>.0028-.000064*j),5,0x739345)
    }
  }
  plant(g,growth.finish('Woody runners and tendrils'),leaves())
  const cuttings = plant(g,ivy,leaves(),blades.length)
  const dark = new T.Color(0x35542d), light = new T.Color(0x9caa4f)
  blades.forEach((frame,i)=>{
    cuttings.setMatrixAt(i,frame)
    cuttings.setColorAt(i,dark.clone().lerp(light,rand()**1.7))
  })
}

export function litter(parent: T.Object3D, x: number, z: number, w: number, d: number, count: number, autumn = false, y = .022) {
  const rng = random((x*1256 + z*89 + 322) | 0)
  const colors = autumn ? [0xd6a048,0x98512c,0xa37634,0x73582a] : [0xe8af8d,0xb48a57,0xd6aa72,0xde7771]
  const drift = plant(parent,autumn ? oak : petal,leaves(),count,false)
  const matrix = new T.Matrix4(), size = new V()
  for (let i=0;i<count;i++) {
    const scale = (.26+.52*rng())*(autumn ? 1 : .73)
    const angle = new T.Euler(-half+.19*(rng()-.5),2*PI*rng(),.25*(rng()-.5),'YXZ')
    matrix.makeRotationFromEuler(angle).scale(size.setScalar(scale))
    matrix.setPosition(x+(rng()-.5)*w,y,z+(rng()-.5)*d)
    drift.setMatrixAt(i,matrix)
    drift.setColorAt(i,new T.Color(colors[i%4]).multiplyScalar(.69+.33*rng()))
  }
}
