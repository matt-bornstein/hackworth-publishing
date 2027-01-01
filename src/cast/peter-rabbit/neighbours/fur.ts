import type { Vector3 } from 'three'
import { bell, blend, disk, ease, fade, mix, random, sides, spline, tau, v,
  type Figure, type Joint, type Surface } from './figure'

const { abs, cos, sin, PI } = Math

type Comb = (u: number,t: number,p: Vector3) =>
  [normal: Vector3, direction: Vector3, length: number] | undefined

/** Short, curved brush marks, laid into the contour and lifted at the
 * point. The finer hairs are a second, independently combed pass over the
 * same surface; both passes take their weights from the follicle. */
export function pelt(fig: Figure, name: string, surface: Surface, count: number, comb: Comb,
  resolution: [number,number] = [48,48]) {
  fig.draw(name,'fur',m => m.patch(...resolution,(t,u) => surface(u,t)))
  for (const fine of [false,true]) fig.draw(`${name} · ${fine ? 'hairs' : 'locks'}`,'fur',m => {
    const rng = random(7907+count*17+(fine ? 173 : 0))
    const n = fine ? Math.floor(count*1.76) : count
    for (let i=0; i<n; i++) {
      const u = (i*.61803398875+.079*rng())%1, t = (i+rng())/n
      const [start,dye,bind] = surface(u,t)
      const spec = comb(u,t,start)
      if (!spec) continue
      const [normal,flow,length] = spec
      normal.normalize()
      flow.addScaledVector(normal,-flow.dot(normal))
      if (flow.lengthSq()<1e-7) continue
      flow.normalize()
      const across = normal.clone().cross(flow)
      const h = length*(.69+.54*rng())*(fine ? 1.29 : 1)
      const w = h*(fine ? .003+.007*rng() : .089+.08*rng())
      const lift = h*(.073+.154*rng()), lean = h*(rng()-.5)*.28, wave = rng()*tau
      const dry = rng()
      const wash = fade(dye,.78+.343*rng())
      const brush = dry<.073 ? blend(wash,0xfff8e6,fine ? .71 : .37) :
        dry>.94 ? blend(wash,0x80644e,fine ? .68 : .25) : wash
      m.patch(7,fine ? 1 : 3,(f,x) => {
        const a = 2*x-1
        const width = w*(.74+.32*sin(f*PI))*(1-.965*f**2)
        const sweep = f*f*lean+f*h*.041*sin(wave+f*4.3)
        const height = lift*(f+.22*sin(PI*f))+.33*width*(1-a*a)-.016*h
        const p = start.clone().addScaledVector(flow,h*f).addScaledVector(across,width*a+sweep)
          .addScaledVector(normal,height)
        return [p,fade(brush,.86+.21*f-.064*a+.06*sin(wave+3*f)),bind]
      })
    }
  },fine)
}

/** A painted round section on a curved centreline. Choose a reference
 * vector transverse to the whole curve, including its two ends. */
export function sweep(stations: Vector3[], axis: Vector3) {
  const [x,y,z] = [0,1,2].map(k => stations.map(p => p.getComponent(k)))
  const line = (t: number) => v(spline(x,t),spline(y,t),spline(z,t))
  return (u: number,t: number) => {
    const along = line(t+.001).sub(line(t-.001)).normalize()
    const right = along.clone().cross(axis).normalize()
    const normal = right.clone().cross(along).multiplyScalar(cos(tau*u)).addScaledVector(right,sin(tau*u))
    return {centre:line(t),normal,along}
  }
}

/** The round end of the mouse's long muzzle and the much broader, heart-
 * shaped pink leather of the cat share a raised rim and paired inlets. */
export function nose(fig: Figure, head: Joint, centre: Vector3, size: Vector3, cat: boolean) {
  const pigment = cat ? 0xd68b82 : 0xa96351
  const at = (x: number,y: number) => {
    const h = Math.sqrt(Math.max(0,1-x*x-y*y))
    const groove = bell(x,0,.079)*ease(.39,-.64,y)
    const line = y+.147-.411*abs(x)
    const inlet = bell(line,0,.224)*bell(abs(x),.556,.252)
    const bulb = h-.243*inlet-.083*groove+.13*bell(line,.25,.11)
    const p = v(x*(cat ? .81+.38*y : 1),y,bulb).multiply(size).add(centre)
    return {p,ink:blend(pigment,0x3b2222,1.79*inlet+.31*groove)}
  }
  fig.socket('nose',at(0,0).p,head)
  fig.draw('Nose leather','horn',m => {
    m.patch(42,42,(u,t) => {
      const {r,a} = disk(u,t), {p,ink} = at(r*sin(a),r*cos(a))
      return [p,ink,head]
    })
    for (const k of sides) {
      m.pipe(0x472121,head,t => size.y*(.036+.051*sin(t*PI)),t => {
        const x = .36+.437*t
        return at(k*x,-.11+.441*x-.151*sin(PI*t)).p
      },15,7)
    }
  })
}

/** The sockets form staggered rows on the whisker pads. Give each fan a
 * few sepia lines as well as the white points that pick up the sky. */
export function whiskers(fig: Figure, head: Joint, side: number, length: number,
  pad: (row: number, column: number) => Vector3) {
  fig.draw('Whisker fans','fur',m => {
    const rng = random(892+side)
    for (let row=0; row<4; row++) for (let j=0; j<6; j++) {
      const p = pad(row,j), r = length*.0077
      const reach = length*(.7+.41*rng())*(1-.033*j)
      const bend = .29+.27*rng(), rise = .167*(row-1.5)+.082*rng()
      const tint = j%3 ? 0xfff5d8 : 0x674735
      m.oval(0x7a5c4e,head,p,v(.83,.82,1).multiplyScalar(r),5)
      m.pipe(t => blend(0x6c4b3c,tint,ease(.04,.56,t)),head,
        t => r*mix(.392,.026,t),t => p.clone().add(v(side*t,rise*t-.21*t*t,t*(bend-.39*t))
          .multiplyScalar(reach)),21,5)
    }
  })
}
