import type { Vector3 } from 'three'
import { blend, fade, random, tau, type Studio, type Surface } from './studio'

type Comb = (u: number, t: number, point: Vector3) =>
  [flow: Vector3, length: number, width: number] | undefined

/** All pelts wind from the bottom up and from +Z round to +X. Cut the nap
 * from the derivatives of the *finished* skin, including the recess at an
 * eye and the hollow of an ear. No billboard edges or alpha sorting. */
export function fleece(rig: Studio, layer: 'Face' | 'Pelt', name: string, surface: Surface,
  [width,height]: [number,number], count: number, seed: number, comb: Comb) {
  rig.draw(layer,name,m => m.patch(width,height,surface))
  const rng = random(rig.d.seed + seed)
  for (const fine of [false,true]) {
    const roots = fine ? Math.round(count*1.36) : count
    rig.draw(fine ? 'Strays' : 'Tufts',`${name} · ${fine ? 'guard hairs' : 'pencil locks'}`,m => {
      for (let i=0; i<roots; i++) {
        const u = (.61803399*i+rng()*.043)%1, t = .001+.998*(i+rng())/roots
        const [p, ink, bind] = surface(u,t)
        const direction = comb(u,t,p)
        if (!direction) continue
        const [flow, long, broad] = direction
        const du = surface(u+.00009,t)[0].sub(p), dt = surface(u,t+.00009)[0].sub(p)
        const n = du.cross(dt).normalize()
        flow.addScaledVector(n,-flow.dot(n))
        if (n.lengthSq() < .9 || flow.lengthSq() < .000001) continue
        flow.normalize()
        const across = n.clone().cross(flow)
        const length = long*(.62+.65*rng())*(fine ? 1.17 : 1)
        const lift = length*(.103+.181*rng()**2)*(fine ? 1.36 : 1)
        const span = fine ? .000066+.000244*rng()**2 : broad*(.61+.66*rng())
        const bend = length*(rng()-.5)*.48, wave = tau*rng()
        const stain = rng(), fleck = rng() < .17
        const wash = stain < .094 ? blend(ink,rig.d.saddle,.47) :
          stain > .841 ? blend(ink,0xfff5db,.27) : fade(ink,.71+.52*stain)
        const dark = (fine ? .53 : .77) + .28*rng()
        m.patch(6,fine ? 1 : 2,(q,w) => {
          const edge = 2*w-1, tip = 1-.971*q**1.64
          const curl = .033*length*q*Math.sin(q*8+wave)
          const loft = lift*(1.4*q-.42*q*q) + span*(1-edge*edge)*tip*.33
          const pt = p.clone().addScaledVector(flow,length*q)
            .addScaledVector(across,edge*span*tip+bend*q*q+curl)
            .addScaledVector(n,loft-.00043)
          const value = dark + .19*q + .089*(1-edge*edge) - (fleck ? .38*q*q : 0)
          return [pt,fade(wash,value),bind]
        })
      }
    })
  }
}
