import { CatmullRomCurve3, Vector3 } from 'three'
import { tone, type Paint } from '../../../furniture/finishes'
import { mix, radial, sequence, tau, type P, type XY } from '../../../furniture/workshop'
import type { Detail } from '../../../world/boroughs/detail'
import { random } from '../../../world/workshop'
import { ash, bark, oak, zero } from './atelier'

const { abs, cos, floor, max, min, round, sin, sqrt } = Math

/** Parallel transport along the centreline. Carry the bark's V axis along
 * the cambium, rather than projecting knots across a bend in the trunk.
 * Narrow dark grooves separate ridges that fork and twist as they rise. */
export function root(m: Detail, path: P[], radii: number[], seed: number, p: Paint = bark, steps = 32) {
  const spine = new CatmullRomCurve3(path.map(a=>new Vector3(...a)))
  const pts = spine.getSpacedPoints(steps), axes = spine.computeFrenetFrames(steps,false)
  const length = spine.getLength(), girth = max(...radii)
  const lobes = min(24,max(4,round(68*girth)))
  const offset = 3.12*sin(seed*31)
  const radius = sequence(steps+1,i => {
    const t = (radii.length-1)*i/steps, k = min(floor(t),radii.length-2)
    return mix(radii[k],radii[k+1],t-k)
  })
  m.patch(p,lobes*5,steps,(u,v,_i,j) => {
    const a = u*tau, d = length*v
    const bias = offset+.47*sin(a*4+d*3.7)+.61*cos(a*2+v*2.1)+.2*sin(v*19+3*a)
    const groove = (.5+.5*cos(lobes*a+2*bias+v*3))**3
    const burl = sin(a*5+.7*bias-v*2)*cos(d*4.36+offset)
    const r = radius[j]*(1.02+.053*burl+.046*sin(3*a+bias)-.087*groove)
    const n = axes.normals[j], b = axes.binormals[j], t = pts[j]
    const x = r*cos(a), z = r*sin(a)
    return [t.x+n.x*x+b.x*z,t.y+n.y*x+b.y*z,t.z+n.z*x+b.z*z,
      .97-.39*groove+.115*burl,u*tau*girth+offset,d+offset]
  },true)
}

/** Swollen junctions and the wound where a shoot snapped, facing +Z. */
export function knot(m: Detail, at: P, r: number, seed: number) {
  m.at(at,[0,0,.52*sin(seed)],()=>{
    const profile = [[.16,.43,.36],[.32,.5,.52],[.49,.48,.62],[.56,.62,.75],
      [.73,.68,1],[.93,.55,.86],[1,.36,.73],[1.22,-.29,.54]]
    m.patch(bark,39,profile.length-1,(u,_v,_i,j)=>{
      const a = -u*tau, [w,z,light] = profile[j]
      const d = w*r*(1+.085*cos(4*a+seed)+.092*sin(a*3))
      return [d*sin(a),d*cos(a)*1.45,r*(z+.127*cos(3*a)),light,u*tau*r,z*r]
    },true,true)
    m.bead(tone(oak,.64),[0,0,r*.32],[r*.52,r*.62,r*.21],21,9)
  })
}

/** Face of a freshly cut branch, flat side up. Eccentric growth rings
 * follow the pith; fine checks run radially in from the bark. */
export function cut(m: Detail, at: P, r: number, seed: number, p = ash) {
  const rand = random(seed), n = max(8,round(109*r)), segments = max(32,n*3)
  const centre = (u: number, a: number): XY => {
    const q = r*u*(1+.025*cos(5*a+seed)+.018*sin(8*a-u*4))
    return [q*sin(a)+.12*r*(1-u),q*cos(a)-.084*r*(1-u)]
  }
  m.at(at,zero,()=>{
    m.disc(tone(p,.68),[0,-.002,0],r,.0034,segments)
    m.patch(p,segments,n*2,(u,v,_i,j)=>{
      const [x,z] = centre(v,u*tau)
      return [x,-.0006*(j%2),z,(j%2?.64:.97)+.065*cos(16*v),x,-z]
    },true,true)
    radial(6,(angle)=>{
      const a = angle+rand(), start = .23+.63*rand()
      m.patch(tone(oak,.38),3,1,(u,v)=>{
        const [x,z] = centre(mix(start,.985,u),a+.021*u*v+.036*sin(8*u))
        return [x,.00031,z,1,x,z]
      },false,true)
    })
  })
}

/** Peeling scales, cuffs and tertiary rootlets on a timber upright.
 * Ends are sunk into earth (or joined into another root) on both ends. */
export function buttress(m: Detail, seed: number) {
  const rng = random(seed), rise = 3.54
  const axis = (t: number): P => [.064*sin(t*8+seed),t*rise,.064*cos(t*7-seed)]
  root(m,sequence(12,i=>axis(i/11)),[.29,.188,.147,.142,.162,.21,.245],seed,bark,64)
  radial(6,(a,i)=>{
    const b = a+.216*rng(), [x,y,z] = axis(.23+.18*rng())
    const dx = sin(b), dz = cos(b)
    root(m,[[x,y,z],[x+dx*.11,.69,z+dz*.105],[dx*.23,.274,dz*.235],
      [dx*.39,.101,dz*.41],[dx*.63,-.136,dz*.56]],[.061,.089,.108,.075,.023],seed+i,bark,18)
    const v = .62+.18*rng(), head = axis(v)
    root(m,[head,[.145*dx,2.89,.173*dz],[.486*dx,3.21,.471*dz],
      [.85*dx,3.43+rng()*.3,.91*dz]],[.074,.093,.075,.027],seed-i,bark,18)
    // The old roots heave away from the heart, then fuse back into it.
    m.tube(tone(bark,.74+.35*rng()),sequence(19,k=>{
      const t = .06+.05*k, [x,y,z] = axis(t), phase = b+.241*sin(7*t+a)
      const r = .149+.074*abs(.5-t)+.035*sin(12*t+seed)
      return [x+r*sin(phase),y,z+r*cos(phase)]
    }),[.014,.035,.022,.031,.025],10,32)
  })
  for (const h of [.32,.77]) {
    const [x,y,z] = axis(h)
    knot(m,[x,y,z+.146],.052,seed+h)
  }
}

/** Corners of a chipped stone are eased independently, not by squashing
 * a sphere. A flattened top allows a slate or a boot to rest on it. */
export function rock(m: Detail, p: Paint, [x,y,z]: P, [a,b,c]: P, seed: number, segments = 18) {
  const rand = random(seed)
  const plan = sequence(segments,i=>{
    const t = tau*i/segments, r = .9+.178*rand()
    return [r*Math.sign(sin(t))*sqrt(abs(sin(t))),r*Math.sign(cos(t))*sqrt(abs(cos(t)))]
  })
  const profile = [[-1,.49,.56],[-.85,.82,.62],[-.54,1,.72],[.03,1,.89],
    [.63,.95,.94],[.88,.84,1],[.96,.69,1.03],[1,.39,1.04]]
  const cut = profile.map(([h,r]) => plan.map(([x,z]): P =>
    [x*r+.093*(rand()-.5),h-.107*rand()*(1-.84*h),z*r+.097*(rand()-.5)]))
  m.patch(p,segments,cut.length-1,(u,_v,i,j)=>{
    const [dx,dy,dz] = cut[j][i%segments]
    return [x+a*dx,y+b*dy,z+c*dz,profile[j][2],u*(a+c)*3+seed,dy*b+rHeight(j)]
  },true)
  function rHeight(j: number) { return .3*(a+c)*profile[j][1] }
  for (const j of [0,cut.length-1]) {
    const row = cut[j]
    m.patch(p,segments,1,(_u,v,i)=>{
      const [dx,dy,dz] = row[i%segments], px = a*dx*v, pz = c*dz*v
      return [x+px,y+b*mix(profile[j][0],dy,v),z+pz,1,px,-pz]
    },true,j>0)
  }
}
