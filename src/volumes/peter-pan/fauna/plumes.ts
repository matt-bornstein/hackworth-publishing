import type { Vector3 } from 'three'
import { bell, blend, ease, fade, mix, sides, tau, v, type Anchor, type Dye, type Sheet } from './armature'

const { PI, abs, sin, cos, min, max } = Math

interface Feather {
  origin: Vector3
  end: Vector3
  out: Vector3
  width: number
  arch: number
  ink: Dye
  trim?: Dye
  bind: Anchor
  id: number
}

/** One cut primary or covert. The shaft has unequal vanes: one taut leading
 * edge and a softer trailing edge broken by missing groups of barbs. */
export function feather(m: Sheet, f: Feather, rank: 'primary' | 'covert' | 'down', fringe=false) {
  const {origin,end,width,arch,bind,id,ink,trim} = f
  const axis = end.clone().sub(origin), length = axis.length()
  const across = axis.clone().cross(f.out).normalize()
  const out = across.clone().cross(axis).normalize()
  const phase = id*7.67
  const split = .62+.241*cos(phase+4.7), parting = .781+.136*sin(phase)
  const primary = rank === 'primary', down = rank === 'down'
  const vane = (t: number,w: number) => {
    const tip = 1-.83*ease(.831,1,t)
    const notch = w < 0 ? bell(t,split,.024) + .65*bell(t,parting,.022) : .14*bell(t,parting,.029)
    const margin = 1-.54*notch*w**4
    const cut = .044+.956*sin(PI*t)**(down ? .376 : .519)
    const arc = width*w*cut*(1-.19*w)*margin
    const cup = arch*sin(PI*t)-width*.121*w*w*tip
    return origin.clone().addScaledVector(axis,t).addScaledVector(across,arc+.118*width*t*t*sin(phase))
      .addScaledVector(out,cup+width*.021*sin(phase+t*6.47))
  }
  if (fringe) {
    // A few individual pale, free barb tips lift off the vane, but keep
    // their roots in it. The denser pennaceous grain lives in the UV map.
    const n = primary ? 61 : 11
    for (const side of sides) for (let j=0; j<n; j++) {
      const start = .151+.734*(j+.42)/n, flick = .5+.5*cos(j*15.6+phase)
      const thin = (.000043+.000114*flick)/length
      m.patch(4,1,(u,t) => {
        const along = start+.079*u+(t-.5)*thin*(1-.89*u)
        const point = vane(along,side*(.38+u*(.607+.089*flick)))
        point.addScaledVector(out,width*(.013+.071*u**3*flick))
        return [point,fade(ink,.84+.31*flick),bind]
      })
    }
    return
  }
  const rows = primary ? 23 : down ? 5 : 10
  m.patch(rows,primary ? 8 : down ? 2 : 4,(t,u) => {
    const w = u*2-1
    const trimLine = ease(.786,.874,t+.072*w*w)
    const shade = trim ? blend(ink,trim,trimLine) : ink
    const line = .95+.076*cos(phase+14*t+3*w)+.14*bell(w,0,.12)-.14*w*w
    return [vane(t,w),fade(shade,line),bind]
  })
  if (!down) m.pipe(t => blend(ink,0xffe6bd,.43*(1-t)),bind,
    t => width*(primary ? .056 : .043)*(1-.94*t),
    t => vane(t,0),primary ? 16 : 8,5)
}

/** Overlapping small contour feathers, combed to follow the body instead
 * of pointing straight out from it. The root is the actual cut surface. */
export function mantle(m: Sheet, p: Vector3, normal: Vector3, flow: Vector3, width: number,
  length: number, ink: Dye, bind: Anchor, id: number) {
  normal.normalize()
  flow.addScaledVector(normal,-normal.dot(flow))
  if (flow.lengthSq()<.0001) flow.set(0,-1,0)
  const origin = p.clone().addScaledVector(normal,-.035*width)
  const end = p.clone().addScaledVector(flow.normalize(),length).addScaledVector(normal,.31*length)
  feather(m,{origin,end,out:normal,width,arch:length*.094,ink,bind,id},'down')
}

export function train(m: Sheet, colours: [number,number], tail: Anchor,
  pivot: Vector3, length: number, fork: boolean, fan: number) {
  const [dorsal,trim] = colours
  for (let i=0; i<12; i++) {
    const k = (i-5.5)/5.5, angle = k*fan
    const span = length*(fork ? mix(.38,1,abs(k)**4) : 1-.198*k*k)
    const origin = pivot.clone().add(v(.107*k*length,.013*length*cos(i*tau*.34),0))
    const end = origin.clone().add(v(sin(angle),.08*cos(angle),-cos(angle)).multiplyScalar(span))
    const w = max(.07,min(.131,.25*fan))
    feather(m,{origin,end,out:v(0,1),width:length*w,arch:length*.067,
      ink:fade(dorsal,1+.13*cos(i)),trim,bind:tail,id:455+i},'covert')
  }
}
