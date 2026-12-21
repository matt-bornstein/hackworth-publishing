import type { Vector3 } from 'three'
import { blend, ease, fade, random, tau, v, type Rig, type Surface } from './armature'

export interface Pelt {
  section: Surface
  // The same parameterisation cuts the skin and seats the follicles.
  resolution: [number, number]
  locks: number
  comb(u: number, t: number, p: Vector3):
    [out: Vector3, fall: Vector3, length: number, halfWidth: number] | undefined
}

const { sin, cos, PI } = Math

/** A directional undercoat, clumps of long, crimped hair, and single strays
 * lifting away from those clumps. Only the very fine shafts are distance
 * culled. There are no alpha-card edges, even on a running leg. */
export function groom(rig: Rig, name: string, fields: Pelt[], seed: number, full=false) {
  rig.draw(name,'guard hair',m => {
    for (const {section,resolution} of fields) m.patch(...resolution,(u,t) => {
      const [p,ink,bind] = section(u,t)
      return [p,fade(ink,.83),bind]
    })
  })
  for (const fine of [false,true]) rig.draw(`${name} · ${fine ? 'guard hairs' : 'locks'}`,'guard hair',m => {
    const rng = random(seed + (fine ? 831 : 0))
    for (const {section,comb,locks} of fields) {
      const count = Math.round(locks*(fine ? full ? 1.46 : .76 : 1))
      for (let i=0; i<count; i++) {
        const u = (i*.618033989 + .034*rng())%1, t = (i+rng())/count
        const [p,ink,bind] = section(u,t)
        const direction = comb(u,t,p)
        if (!direction) continue
        const [normal,flow,length,width] = direction
        normal.normalize()
        // Project the comb onto the hide before adding loft and weight.
        flow.addScaledVector(normal,-flow.dot(normal))
        if (flow.lengthSq() < .0001) flow.copy(v(1).cross(normal))
        flow.normalize()
        const across = normal.clone().cross(flow).normalize()
        const reach = length * (.72+.49*rng()) * (fine ? 1.14 : 1)
        const lift = length * (.19+.25*rng()) * (fine ? 1.26 : 1)
        const width0 = fine ? .000048+rng()**2*.000125 : width*(.64+.74*rng())
        const sway = reach*(rng()-.5)*.39, phase = tau*rng()
        const silver = rng() < (fine ? .091 : .024)
        const shade = fade(ink,.71 + .72*rng()**1.5)
        const strand = silver ? blend(shade,0xc4b398,fine ? .29 : .074) : shade
        const wave = (fine ? .047 : .034)*reach
        const steps = full ? 8 : 6
        m.patch(steps,fine ? 1 : 2,(q,f) => {
          const w = 2*f-1, rise = ease(0,.23,q), thinning = 1-.951*q**2
          const ripple = sin(phase+9*q)+.32*cos(phase+17*q)
          const s = w*width0*thinning + sway*q + wave*rise*ripple
          const tuft = (1-w*w)*width0*.46
          const h = -.00054 + lift*(1.12*q-.37*q*q) + rise*(tuft+.83*wave*cos(phase+11*q))
          const point = p.clone().addScaledVector(flow,q*reach)
            .addScaledVector(across,s).addScaledVector(normal,h)
          point.y -= q*q*reach*.17
          return [point,fade(strand,.66+.46*q+.12*(1-w*w)+.075*sin(PI*q+phase)),bind]
        })
      }
    }
  },fine)
}
