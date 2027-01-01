import type { Arm } from './limbs'
import { bell, disk, fade, mark, tau, v, type Joint, type Layer, type Side, type Studio } from './studio'

const { cos, sin, PI, sqrt } = Math

type Sleeve = Pick<Arm, 'side' | 'point' | 'bind'>
export function hangingSleeve(shoulder: Joint, side: Side): Sleeve {
  return {
    side,
    bind: () => shoulder,
    point(a,t,extra=0) {
      // The hazel bar's centreline is .112 below the collar. Leave room
      // for the thick end of the taper inside the lining at both cuffs.
      const width = .031+.013*sin(PI*t)+extra
      return v(side*(.096+.341*(1-t)),.647-.005*sin(PI*t)+width*sin(a),.002+.85*width*cos(a))
    },
  }
}

/** The turned cuff, forearm seam and stitches follow the very same
 * weighted stations as the fur beneath. Only the empty jacket has no cap. */
export function sleeve(rig: Studio, arm: Sleeve, layer: Layer, cloth: number, hanging=false) {
  const {side,bind} = arm
  const mother = rig.id === 'Mrs. Rabbit', cape = layer === 'Red cloak'
  const puff = mother ? .026 : cape ? .018 : .009
  const offset = (a: number,t: number) => {
    const crease = .0039*sin(56*t+2.7*cos(a))*(bell(t,.18,.074)+bell(t,.51,.143))
    const gather = .0038*cos(11*a+t*5)*bell(t,.174,.1)
    return .011+crease+gather+puff*(.4+.63*sin(PI*t))
  }
  const edge = (a: number,t: number,h=0) => arm.point(a,t,offset(a,t)+h)
  rig.draw(layer,`Set-in sleeves and turned cuffs ${mark(side)}`,m => {
    m.patch(44,34,(u,t) => {
      const a = tau*u, shade = .94+5*(offset(a,t)-.014)+.048*cos(13*a+7*t)
      return [edge(a,t),fade(cloth,shade),bind(t)]
    })
    const cap = arm.point(0,1,-.046)
    if (!hanging) m.patch(14,14,(u,t) => {
      const {r,a} = disk(u,t)
      const p = edge(a,1).lerp(cap,1-r)
      p.y += .052*sqrt(Math.max(0,1-r*r))
      return [p,fade(cloth,.94+.11*r),bind(1)]
    })
    m.patch(44,6,(u,t) => {
      const a = tau*u, f = .094*t
      return [edge(a,f,.002+.0022*sin(PI*t)),fade(cloth,.79+.244*t),bind(f)]
    })
    for (const t of [0,.094]) m.pipe(fade(cloth,.518),bind(t),.00177,u => edge(tau*u,t,.0022),52,6)
    m.pipe(fade(cloth,.644),bind,.0014,t => edge(-side*(1.97+.186*sin(PI*t)),t,.00045),31)
    for (let i=0; i<38; i++) m.pipe(fade(cloth,1.46),bind(.071),.00065,t =>
      edge(tau*(i+.61*t)/38,.071,.00414),3,4)
    if (hanging) m.patch(32,11,(u,t) => [edge(tau*u,.4*t,-.0024),fade(cloth,.56-.24*t),bind(t*.4)])
  })
}
