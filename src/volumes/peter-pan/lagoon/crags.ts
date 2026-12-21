import * as T from 'three'
import { Growth, radial, turn } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { random } from '../../../world/workshop'
import { patches } from './patches'
import { lagoonGround } from './soundings'
import { tidalStock, type Field } from './water'

const { sin, cos, abs, exp, PI } = Math
const { smoothstep: ease } = T.MathUtils

// A wave-cut notch below projecting strata, runnels under each lip and a
// turf cap. The undercut is physical: the upper layers project into the
// light, and there is clear water under the overhang.
function stack(seed: number, sides: number, layers: number) {
  const g = new Growth()
  const salt = new T.Color(0xffecd1), iron = new T.Color(0xd19871), turf = new T.Color(0x809854)
  const hue = new T.Color()
  let last = 0
  for (let j = 0; j < layers; j++) {
    const t = j/layers
    const h = -.44 + 1.44 * t
    for (let i = 0; i <= sides; i++) {
      const u = i/sides, a = turn*u
      const flutes = .48*sin(a*5+seed) + .34*cos(a*11 + .98*sin(2*a+h)) + .18*sin(23*a+seed+3*h)
      const y = h + .05 * sin(2*a+seed) + .017 * flutes
      const vein = sin(31*y + .67*sin(3*a+seed) + sin(13*y))
      const lip = .078*vein + .026*cos(76*y+sin(7*a)) - .306*exp(-135*(y+.025)**2)
      const r = (.847 + .156*flutes + .09*sin(3*a+seed+1.74*y) + lip)
        * (1-ease(t,.796,1)) ** .43
      const p = radial(a,r,h - .037*flutes*(1 - t))
      p.x += .126 * sin(3.8*t+seed)
      p.z += .057 * sin(5*t)
      hue.lerpColors(iron,salt,.87-.52*exp(-4*abs(vein)))
      hue.lerp(turf,ease(t-.06*flutes,.79,.91) * .91)
      last = g.point(p,hue,(.85+.14*flutes+.08*vein)*(.69+.31*ease(h,.04,.14)),turn*u*1.68,h*2.3)
    }
    if (j) g.row(sides+1,true)
  }
  const summit = g.point(new T.Vector3(.126*sin(3.8+seed),1,.057*sin(5)),turf,.91,0,2.3)
  for (let i = last-sides; i < last; i++) g.face(i,i+1,summit)
  return g.finish('Lagoon · stacks and wave-cut notches')
}

// [centre X, centre Z, base half-width, height, half-depth]
type Outcrop = [number,number,number,number,number]
const ridges: Outcrop[] = [
  [-24,-24,6,12,4],[-12,-19,4.2,7.4,3.78],[-6,-17.7,3.3,4.9,2.7],
  [.57,-18.6,4.1,4.4,3.27],[8,-19.3,4.4,7.72,3.04],[16.8,-20.4,5.12,10.05,5.16],
  [25.9,-6.17,4.4,7.52,8.71],[22.6,7.6,4,5.3,6.18],[14.2,20.81,5.65,6.92,5.2],
  [2,22.66,7.08,4.05,3.97],[-8.6,22.7,7.04,6.2,4.62],[-17,19.8,4.79,4.6,4.25],
]

function distant() {
  const rng = random(8789)
  const out: Outcrop[] = []
  // Leave an uninterrupted seaway to the west and a second glimpse of
  // the open water between the sea stacks at the northern end.
  for (let i = 0; i < 43; i++) {
    const a = i*turn/43
    if (sin(a) < -.84 || abs(a-PI) < .29) continue
    const p = radial(a, 43 + rng()*37)
    out.push([p.x,p.z,5+rng()*6,5+rng()**2*19,6+rng()*5])
  }
  return out
}

const ledges: Outcrop[] = [
  [-11.75,5.78,1.32,2.66,1.15],[-12.72,-7.52,.94,2.45,1.16],
  [12.52,7.83,.84,1.97,1.04],[11.84,-8.71,.8,1.5,.91],
]

const casts = new Map<number,T.BufferGeometry>()
function karst(detail: number) {
  if (!casts.has(detail)) {
    const sides = [27,48,78,91][detail], rows = [19,44,58,67][detail]
    casts.set(detail,stack(2.39 + 4 * detail,sides,rows))
  }
  return casts.get(detail)!
}

export function crags(s: Stage, field: Field) {
  const rng = random(14387)
  const summits: T.Vector3[] = []
  const large = tidalStock(field,'reef',.39)
  const middle = tidalStock(field,'reef',.77)
  const small = tidalStock(field,'reef',1.47,.31)
  function cliff(sites: Outcrop[], y: number | undefined, detail: number) {
    const material = [large,middle,small,small][detail]
    const geo = karst(detail)
    const frames: T.Matrix4[] = [], colors: T.Color[] = []
    for (const [x,z,r,h,d] of sites) {
      const m = new T.Matrix4().makeRotationY(rng()*turn)
      m.scale(new T.Vector3(r,h,d)).setPosition(x,y ?? lagoonGround(x,z)-.16,z)
      frames.push(m)
      colors.push(new T.Color().setHSL(.062+rng()*.064,.21+.31*rng(),.76+.21*rng()))
      if (detail === 0 || sites === ridges) {
        const p = geo.attributes.position
        summits.push(new T.Vector3().fromBufferAttribute(p,p.count-1).applyMatrix4(m))
      }
    }
    patches(s.fixed,geo,material,frames,detail === 0 ? 37 : 16,colors)
  }
  cliff(distant(),-1.7,0)
  cliff(ridges,-.32,1)
  const toes: Outcrop[] = []
  for (const [x,z,r,h,d] of ridges) {
    for (let i = 0; i < 6; i++) {
      const a = turn*(i+rng()*.5)/6
      const u = x+.78*r*sin(a), v = z+.75*d*cos(a)
      const w = .75 + rng()*1.67
      if (Math.max(abs(u)-14,abs(v)-13) < 1.76*w) continue
      toes.push([u,v,w, .65+h*(.18+rng()*.31), w*(.74+rng()*.52)])
    }
  }
  cliff(toes,-.57,1)
  const surf: Outcrop[] = [], gravel: Outcrop[] = []
  for (const z of [-10.2,-7.4,-5.74,4.5,6.87,9.2]) {
    const x = -19.3-1.45*sin(.4*z)
    surf.push([x,z,.84,.82+rng()*.87,.78])
    for (let j = 0; j < 4; j++) {
      const a = j*PI*.5 + rng()
      surf.push([x+sin(a),z+cos(a),.48,.6+rng()*.5,.39])
    }
  }
  cliff(surf,-.66,1)
  cliff(ledges,undefined,3)
  for (const [x,z,w,,d] of ledges) {
    const radius = Math.max(w,d)
    s.block(x,z,radius*2.42,radius*2.42)
    for (let j = 0; j < 13; j++) {
      const a = j*turn/13
      const u = x+sin(a)*.83*w, v = z+cos(a)*.84*d
      gravel.push([u,v,.14+rng()*.19, .33+rng()*.46, .19+rng()*.18])
    }
  }
  cliff(gravel,undefined,2)
  return summits
}
