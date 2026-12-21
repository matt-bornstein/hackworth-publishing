import * as T from 'three'
import { Vector3 as V } from 'three'
import { Growth, leaves, levels, plant, pose, radial, spiral, turn } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { ball, mesh, random, spark, type XYZ } from '../../../world/workshop'
import { stock } from '../materials'
import type { Visit } from '../story'
import { at } from '../time'
import { patches } from './patches'

const { sin, cos, PI } = Math
const asV = (p: XYZ) => new V(...p)

// The last two springy, salt-bleached twigs part under the nest. At the
// later returns the broken fork is still visible, although the nest is gone.
function cradle(s: Stage, v: Visit, fork: XYZ, wood: Growth) {
  const [x,y,z] = fork
  const hinge = new V(x+.69,y+.03,z)
  const bough = [[11.58,3.64,-3.92],[10.88,3.41,-3.72],[10.06,3.32,-3.33],[9.14,2.98,-3.03],
    [8.28,2.86,-2.28],[7.47,2.85,-1.82],[7.14,2.68,-1.52], hinge.toArray()] as XYZ[]
  wood.sweep(bough.map(asV),[.33,.298,.234,.184,.159,.139,.133,.105],22,0xc1a884,.077)
  const bark = stock('bark',0xf3dbc5,.66,.17).clone()
  bark.vertexColors = true
  const loose = at(7,19,'the nest fell'), fall = at(7,19,'fell')
  for (const side of [-1,1]) {
    const arm = new Growth()
    const path = [
      new V(), new V(-.158,-.033,side*.124), new V(-.306,-.091,side*.18),
      new V(-.453,-.109,side*.243), new V(-.695,-.104,side*.258), new V(-.848,-.081,side*.325),
    ]
    arm.sweep(path,[.086,.077,.067,.048,.037,.014],16,0xe7cb9e,.093)
    for (let i = 1; i <= 4; i++) {
      const p = path[i]
      arm.sweep([p,p.clone().add(new V(.017,.031,.094*side)),p.clone().add(new V(-.03,.118,.213*side))],
        [.018,.012,.004],8,0xdec481,.08)
    }
    const twig = mesh(s.live,arm.finish('Dry fork'),bark,hinge.x,hinge.y,hinge.z)
    twig.name = 'Never bird · yielding branch'
    s.script!.details.push((_t,line) => {
      const p = line - v.chapter*10000
      const split = v.chapter === 7 ? T.MathUtils.smoothstep(p,loose,fall) : 1
      twig.rotation.y = side*1.14*split
      twig.rotation.z = .32*split
    })
  }
}

function ficus(detailed: boolean) {
  const g = new Growth(p => .089*p.length()), rng = random(9722)
  for (let i = 0; i < 9; i++) {
    const a = i*spiral
    const tip = radial(a,.28+.57*rng(),.35+.54*rng())
    const path = [new V(),tip.clone().multiplyScalar(.41),tip.clone().multiplyScalar(.68),tip]
    path[1].y *= 1.31
    g.sweep(path,[.024,.018,.013,.003],detailed?7:4,0x725334)
    for (let j = 0; j < (detailed?14:6); j++) {
      const side = j%2 ? 1 : -1
      const p = path[1].clone().lerp(path[3],(j+.43)/(detailed?14:6))
      const d = radial(a+side*(.61 + rng()), .18+.19*rng(), .07-rng()*.22)
      g.blade(p,d,(detailed ? .064 : .101)+rng()*.025,.079,rng()>.47 ? 0xb8c660 : 0x80ad54,detailed ? 5 : 2,0,side*.6)
    }
  }
  return g.finish('Lagoon · sea-fig foliage')
}

function canopy(wood: Growth, s: Stage, x: number, z: number, fronds: T.BufferGeometry[]) {
  const floor = s.heightAt(x,z), rng = random(Math.floor(34225+z*84))
  const root = new V(x,floor,z), shoots: T.Matrix4[] = []
  s.block(x,z,2.61,2.61)
  const stem = Array.from({length:24},(_,i) => {
    const t = i/23
    return root.clone().add(new V(.17*sin(t*11)-.47*t, t*7.13-.32, .31*sin(t*5)))
  })
  const width = stem.map((_,i) => .45-.33*i/23 + .41*Math.exp(-.68*i))
  wood.sweep(stem,width,29,0xffefd5,.11)
  for (let i = 0; i < 14; i++) {
    const a = turn*i/14 + rng()*.33, start = root.clone().add(radial(a,.16,1.5))
    const run = [start,root.clone().add(radial(a,.43,.67)),root.clone().add(radial(a,.63,.35)),
      root.clone().add(radial(a+.128,.78,.13)),root.clone().add(radial(a+.25,1.05,-.031)),
      root.clone().add(radial(a+.35,1.32,-.21))]
    wood.sweep(run,[.18,.193,.129,.121,.086,.037],13,0xd3c083,.091)
  }
  // Branchlets fork from the same joints at either level of foliage.
  for (let i = 0; i < 13; i++) {
    const a = i*spiral+rng(), o = stem[11+i], span = 3.24-i*.108
    const path = [o,o.clone().add(radial(a,.43,.65)),o.clone().add(radial(a+.14,span*.47,1.04)),
      o.clone().add(radial(a-.11,span*.81,1.53)),o.clone().add(radial(a,span,1.67))]
    wood.sweep(path,[.209,.157,.107,.083,.052],14,0xeddbbe,.07)
    for (let j = 0; j < 6; j++) {
      const b = a+(j%2 ? 1:-1)*(.54+.67*rng()), start = path[2+Math.floor(j/2)]
      const tip = start.clone().add(radial(b,.78+rng()*.64,.43+rng()*.92))
      const knee = start.clone().lerp(tip,.62).add(radial(a,.21,rng()*.24))
      wood.sweep([start,knee,tip],[.058,.038,.016],7,0xeedec0,.046)
      shoots.push(pose(tip,b,.36+rng()*.84,1.1+rng()*.63),pose(knee,b-.3,1.27,.93))
      if (j === 3 && i%2 === 0) {
        // Free rootlets, always above eye height.
        const path = Array.from({length:31},(_,k)=>knee.clone().add(radial(k*.44,.06,-k*.087)))
        wood.sweep(path,path.map((_,k)=>.024-k*.00067),6,0x889055,.088)
      }
    }
  }
  levels(s.fixed,x,z,13).forEach((part,level) => {
    const frond = plant(part,fronds[level],leaves(),shoots.length)
    frond.position.set(-x,0,-z)
    shoots.forEach((matrix,i) => {
      frond.setMatrixAt(i,matrix)
      frond.setColorAt(i,new T.Color().setHSL(.24+.051*sin(23*i),.43,.52+.19*cos(i*2.1)))
    })
  })
}

// The luminous pendant is a flower, not a street light in the middle of
// Neverland. Its pendant stamens reach just below the warm, fluted calyx.
function flower(s: Stage, wood: Growth) {
  const bulb: XYZ = [3.9,4.85,4.65]
  const branch: XYZ[] = [[11.83,4.09,5.17],[10.6,4.84,5.59],[9.38,5.59,5.76],[7.92,5.66,5.8],
    [6.54,5.88,5.44],[5.54,5.71,4.99],[4.72,5.69,4.94],[3.91,5.91,4.65],[3.29,6.32,4.34]]
  wood.sweep(branch.map(asV),[.34,.293,.251,.19,.163,.118,.104,.079,.025],23,0xe1b98c,.097)
  const stem = new Growth(), petals = new Growth(), centre = asV(bulb)
  const tip = new V(3.91,5.91,4.65)
  for (let i = 0; i < 4; i++) {
    const path = Array.from({length:36},(_,j) => tip.clone().add(radial(i*1.57+j*.23,.032,-j*.0229)))
    stem.sweep(path,path.map((_,j) => .01+.003*sin(j)),7,0x5e843a)
  }
  for (let i = 0; i < 42; i++) {
    const a = i*spiral, p = new V(...branch[4+i%5])
    const q = radial(a,.354+.164*sin(4*a),.24*cos(a*2))
    stem.blade(p,q,.105,.14,0x98c656,8)
  }
  for (let i = 0; i < 17; i++) {
    const a = i*spiral
    const base = centre.clone().add(radial(a,.017,.259))
    const side = i%2 ? .205 : .358
    petals.blade(base,radial(a,side,-.214+.03*cos(5*a)),.115,.074,i%2 ? 0xffcf77 : 0xfff8cb,13,1)
    const foot = centre.clone().add(radial(a,.124,-.025))
    petals.sweep([base,base.clone().add(radial(a,.127,-.148)),foot],[.009,.006,.005],7,0xffeda9)
  }
  plant(s.fixed,stem.finish('Lagoon · climbing vine'),leaves())
  const glow = new T.MeshPhysicalMaterial({
    name:'Lagoon · pendant calyx', vertexColors:true, side:T.DoubleSide,
    roughness:.46, emissive:0xff902e, emissiveIntensity:.48,
  })
  mesh(s.fixed,petals.finish('Bellflower'),glow,0,0,0)
  const nectar = new T.MeshPhysicalMaterial({ color:0xffdf85, emissive:0xffcc6d, emissiveIntensity:3.72 })
  ball(s.fixed,nectar,.089,.123,.089,...bulb).name = 'Lagoon · luminous nectar'
  spark(s.live,...bulb,0xffc566,1.42,.32)
  return s.practical('Lagoon · the hanging moonflower', {
    at:bulb, aim:[0,.33,0], color:0xffdda2, range:27, intensity:38, near:.391, angle:1.28,
  })
}

function palm() {
  const stem = new Growth(), blades = new Growth(p => .056*Math.max(0,p.y-3.3))
  const path = Array.from({length:74},(_,j) => {
    const v = j/73
    return new V(.74*v*v+.22*sin(v*4),4.97*v-.32,.047*sin(v*7))
  })
  const radii = path.map((_,i) => .132+.11*Math.exp(-i/17)+.021*cos(i*2.08))
  stem.sweep(path,radii,19,0xffeed1,.052)
  const crown = path.at(-1)!
  for (let i = 0; i < 14; i++) {
    const a = i*spiral, length = 2.62-i*.097, rise = .18*i-.87
    const rib = Array.from({length:22},(_,j) => {
      const t = j/21
      return crown.clone().add(radial(a+.11*sin(t*PI),length*t,rise*t+1.076*sin(PI*t)))
    })
    blades.sweep(rib,rib.map((_,i) => .039-.00161*i),6,0x9b962e)
    for (let j = 1; j <= 20; j++) {
      const depth = .096+.405*sin(j*.143)
      for (const k of [-1,1]) {
        const d = radial(a+k*1.21,depth,-depth*(.56+.26*cos(a*4)))
        blades.blade(rib[j],d,.058,.086,i%3 ? 0x5c9144 : 0xa2b33c,3,2,k*.48)
      }
    }
  }
  return [stem.finish('Lagoon · ringed fan-palm trunks'),blades.finish('Lagoon · split palm fronds')]
}

function islands(s: Stage, summits: V[], bark: T.MeshStandardMaterial) {
  const rng = random(2631)
  const sites = summits.map(p => pose(p,rng()*turn,0,.65+rng()*1.22))
  for (let i = 0; i < 28; i++) {
    const x = -14+rng()*29, z = 15.26+rng()*1.57
    sites.push(pose(new V(x,s.heightAt(x,z),z),rng()*turn,0,.71+.95*rng()))
  }
  for (let i = 0; i < 14; i++) {
    const x = 15.52+rng()*.84, z = -12+rng()*24
    sites.push(pose(new V(x,s.heightAt(x,z),z),rng()*turn,0,.75+.66*rng()))
  }
  const [stem,fan] = palm()
  const hues: T.Color[] = []
  const dew = new T.MeshBasicMaterial({color:0xfff3ba})
  const glow = new T.InstancedMesh(new T.SphereGeometry(.042,8,6),dew,sites.length*7)
  glow.name = 'Lagoon · fairy lights among the fronds'
  s.live.add(glow)
  sites.forEach((m,i) => {
    hues.push(new T.Color().setHSL(.23,.29,.59+rng()*.24))
    for (let j = 0; j < 7; j++) {
      const light = radial(turn*rng(),rng()*1.66,4.64+rng())
      glow.setMatrixAt(i*7+j,new T.Matrix4().makeTranslation(light.x+.56,light.y,light.z).premultiply(m))
    }
  })
  patches(s.fixed,stem,bark,sites,29)
  patches(s.fixed,fan,leaves(),sites,29,hues)
  // Points of light run down a frond and then pass to the next palm.
  const hue = new T.Color()
  s.script!.details.push(t => {
    for (let i = 0; i < glow.count; i++) {
      const wave = .5 + .5*cos(1.19*t - i*.63 + 2.4*sin(t*.33 + Math.floor(i/7)))
      const pulse = .094 + (s.late ? 4.7 : 2.3)*wave**6
      glow.setColorAt(i,hue.setRGB(pulse,pulse*(.76+.24*sin(i)),pulse*(.64+.36*cos(i))))
    }
    glow.instanceColor!.needsUpdate = true
  })
}

export function grove(s: Stage, v: Visit, summits: V[], fork: XYZ) {
  const wood = new Growth(), sprays = [ficus(true),ficus(false)]
  const bark = stock('bark',0xfffcef,1.09,.26).clone()
  bark.vertexColors = true
  canopy(wood,s,11.61,-3.96,sprays)
  canopy(wood,s,11.85,5.18,sprays)
  cradle(s,v,fork,wood)
  const lamp = flower(s,wood)
  const trunks = wood.finish('Lagoon · fig roots, trunks and overhanging boughs')
  mesh(s.fixed,trunks,bark,0,0,0).name = trunks.name
  islands(s,summits,bark)
  return lamp
}
