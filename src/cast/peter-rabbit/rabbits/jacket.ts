import type { Vector3 } from 'three'
import type { RabbitPose } from '../rabbits'
import { girth } from './body'
import type { Arm } from './limbs'
import { hangingSleeve, sleeve } from './sleeve'
import {
  bell, blend, disk, ease, fade, mark, mix, sides, spline, tau, v,
  type Anchor, type Joint, type Side, type Studio, type Surface,
} from './studio'

const { cos, sin, abs, PI } = Math
const blue = 0x699dca, reverse = 0x48739c, pen = 0x354d68, thread = 0xafd1e2

/** Raised wire rims and a chased, slightly convex face. The shank stands
 * proud of the coat: the mesh of the gooseberry net can really catch it. */
function button(rig: Studio, flap: Joint, p: Vector3, number: number) {
  const axis = v(-.148,.081,1).normalize()
  const right = v(axis.z,0,-axis.x).normalize(), up = axis.clone().cross(right)
  const at = (r: number,a: number,h: number) => p.clone()
    .addScaledVector(right,r*cos(a)).addScaledVector(up,r*sin(a)).addScaledVector(axis,h)
  const brass = 0xf0b95c, burnish = 0xffedaa, shade = 0xaa6d2b
  rig.draw('Brass buttons',`Gilt shank and face ${number+1}`,m => {
    m.pipe(shade,flap,.0041,t => at(0,0,.011*t-.001),8,10)
    m.patch(48,10,(u,t) => {
      const h = spline([.007,.008,.011,.014,.0142,.0125],t)
      const r = spline([.0021,.012,.0168,.0176,.016,.0138],t)
      const dye = blend(shade,brass,.28+t*.67+.12*cos(u*tau*5))
      return [at(r,tau*u,h),dye,flap]
    })
    m.patch(12,12,(u,t) => {
      const {r,a} = disk(u,t)
      const gleam = bell(r,.47,.23)*bell(sin(a),.81,.27)
      return [at(.0138*r,a,.0125+.0053*(1-r*r)),blend(brass,burnish,.13+.86*gleam),flap]
    })
    m.pipe(burnish,flap,.00109,t => at(.01588,t*tau,.01433),52,6)
    m.pipe(shade,flap,.00053,t => at(.01254,t*tau,.01361),42,5)
    for (let i=0; i<14; i++) {
      const phase = tau*i/14
      m.pipe(blend(brass,burnish,.56),flap,.00047,t =>
        at(.0106+.00038*sin(t*PI),phase+.187*t,.01488),5,4)
    }
  })
  return at(0,0,.0178)
}

export function jacket(rig: Studio, spine: Joint, arms?: Arm[]) {
  const hanging = !arms
  const flaps = sides.map(side => rig.joint(`placket${mark(side)}`,v(0,.574,.01),spine))
  const flap = (side: Side) => flaps[side > 0 ? 0 : 1]
  const fastening = (side: Side, a: number): Anchor => [spine,flap(side),ease(1.74,.536,abs(a))]
  const start = (t: number) => .063+.224*ease(.23,.02,t)+.213*ease(.81,1,t)+(hanging ? .066 : 0)
  // The finished left facing crosses the right just at the three shanks.
  // Below the last button the skirts still fall open over the ivory bib.
  const cross = (t: number) => hanging ? 0 : ease(.094,.266,t)*ease(.961,.787,t)
  const left = (t: number, f: number) => .193-.38*cross(t)+f
  const panel = (a: number, t: number, lift=0) => {
    const lower = .345+.014*cos(3*a)+.035*bell(abs(a),0,.453)
    const y = mix(lower,.73-.026*cos(a),t)+.0041*sin(a*9+t*3)*(1-t)
    const tuck = .0036*cos(13*a+3*t)+.00166*sin(21*a-5*t)
    const side = bell(abs(a),1.43,.53)
    const crease = .00531*sin(36*t+2*sin(a*3))*side*bell(t,.572,.212)
    const easeOut = .0188+.012*(1-t)**3+tuck*(.33+.84*(1-t))+crease
    const p = girth(rig.d,a,y,easeOut+lift)
    if (hanging) {
      p.x *= 1+.11*t
      p.z *= .44
    }
    return p
  }
  const colour = (a: number,t: number) =>
    fade(blue,.95+.071*cos(a*13+t*3)+.045*sin(26*t+3*cos(a))-.14*bell(abs(a),1.37,.58))

  for (const side of sides) {
    const edge = (t: number) => side*start(t)-(side>0 ? .38*cross(t) : 0)
    const angle = (u: number,t: number) => mix(edge(t),side*PI,u)
    const facing = (a: number,t: number,h=0) =>
      panel(a,t,h+(side>0 ? .0039*cross(t)*ease(.3,0,a) : 0))
    rig.draw('Blue jacket',`Flared panel ${mark(side)}`,m => {
      // In the empty garment the rod must pass through the whole cut,
      // not just the cuffs. Split both lining and shell at the armhole.
      const cut = (draw: Surface) => {
        if (!hanging) return m.patch(72,42,draw)
        for (const k of sides) for (const band of [-1,0,1]) {
          m.patch(band ? 23 : 32,k>0 ? 10 : 32,(x,y) => {
            const u = band===0 ? .5-.179*cos(PI*x) : (band>0 ? .679 : 0)+.321*x
            const edge = .783+(band ? 0 : k*.112*sin(PI*x))
            return draw(u,k>0 ? mix(edge,1,y) : y*edge)
          })
        }
      }
      cut((u,t) => {
        const a = angle(u,t)
        return [facing(a,t),colour(a,t),fastening(side,a)]
      })
      if (hanging) cut((u,t) => {
        const a = angle(u,t)
        return [panel(a,t,-.004),fade(reverse,.62+.29*t),spine]
      })
      // A folded facing and the worked-in edge thread.
      m.patch(7,45,(u,t) => {
        const a = edge(t)+side*u*.146
        return [facing(a,t,.001+.0022*sin(PI*u)),blend(reverse,blue,.48+.41*u),flap(side)]
      })
      m.pipe(pen,flap(side),.0026,t => facing(edge(t),t),46,6)
      m.pipe(pen,u => fastening(side,angle(u,0)),.00219,u => panel(angle(u,0),0),74,6)
      m.pipe(reverse,fastening(side,1.72),.00193,t => panel(side*1.72,t*(hanging ? .672 : 1)),42,7)
      for (let i=0; i<51; i++) {
        m.pipe(thread,flap(side),.00064,u => {
          const t = (i+.61*u)/51
          return facing(edge(t)+side*.074,t,.00356)
        },3,4)
        m.pipe(thread,u => fastening(side,angle((i+.62*u)/51,.031)),.00067,u =>
          panel(angle((i+.62*u)/51,.031),.031,.00121),3,4)
      }
      // A little inset pocket with a separate curved welt and bar tacks.
      const pocket = (u: number,t: number) => {
        const f = .21+.042*t+.031*u-.021*sin(u*PI)
        return panel(side*(.737+.62*u),f,.003+.0036*sin(PI*t))
      }
      const seat = (t: number) => fastening(side,.737+.62*t)
      m.patch(21,6,(u,t) => [pocket(u,t),blend(reverse,blue,t),seat(u)])
      m.pipe(pen,seat,.00139,t => pocket(t,.13),26,5)
      for (const x of [0,1]) m.pipe(reverse,seat(x),.00134,t => pocket(x,t),6)
    })
    rig.draw('Blue jacket',`Turned collar ${mark(side)}`,m => {
      const lapel = (u: number,t: number) => {
        const a = side*mix(.273-.07*t,PI,u)
        const fold = .121*t+.036*sin(PI*t)*bell(u,.12,.14)
        const p = panel(a,1-fold,.001+.013*sin(t*PI*.76))
        p.y += .016*(1-t)-.017*bell(u,.07,.085)*t
        return p
      }
      const seat = (t: number) => fastening(side,mix(.25,PI,t))
      m.patch(44,9,(u,t) => [lapel(u,t),blend(blue,thread,.18*sin(PI*t)),seat(u)])
      m.pipe(pen,seat,.00188,u => lapel(u,1),45)
      m.pipe(reverse,flap(side),.00186,t => lapel(0,t),11)
    })
    const arm = arms?.find(a => a.side===side) ?? hangingSleeve(spine,side)
    sleeve(rig,arm,'Blue jacket',blue,hanging)
  }
  const holes = [.774,.518,.279]
  const studs = holes.map((t,i) => button(rig,flap(-1),panel(-.187,t,.0026),i))
  rig.draw('Blue jacket','Hand-worked buttonholes',m => {
    for (const t of holes) {
      const h = .00399+.0039*cross(t)
      m.pipe(pen,flap(1),.00113,q => panel(left(t,.161*(q-.5)),t,h),9,6)
      m.pipe(thread,flap(1),.00053,q => panel(left(t,.086*cos(q*tau)),t+.0061*sin(q*tau),h),20,5)
    }
  })
  return {
    button:rig.socket('button',studs[0],flap(-1)),
    adjust({fasten=1}: RabbitPose) {
      sides.forEach(side => flap(side).rotation.y = side*.587*(1-fasten))
    },
  }
}
