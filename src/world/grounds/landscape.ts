import * as T from 'three'
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js'
import type { Point, Stage } from '../stage'
import { group, material, mesh, PI, random, surface, texture, type Finish } from '../workshop'
import { Aggregate, shellBank } from './aggregate'
import { pave, radialPaving } from './paving'

export { litter } from './vines'

const { smoothstep, lerp } = T.MathUtils
const { cos, sin, abs, hypot } = Math
export const circle = PI * 2

// Distant crowns are a keyed photographic layer behind the modeled trees,
// following the curve of the estate so that a step sideways gives parallax.
function crowns(s: Stage, radius: number, z: number, h: number, arc: number, yaw: number, tint: number) {
  const foliage = material('canopy' + tint, () => new T.MeshLambertMaterial({
    color: tint, map: texture('windbreak'), side: T.DoubleSide, alphaTest: .427,
    emissive: 0x030504, depthWrite: true,
  }))
  const ring = new T.CylinderGeometry(radius, radius, h, 160, 1, true, -arc * .5, arc)
  const { position, uv } = ring.attributes
  const repeats = Math.max(1, Math.round(arc * radius / (h * 4.8)))
  // Cut windows into the former continuous wall of trees. Let distant roofs
  // peek above the low sections and retain taller clumps as foreground wings.
  for (let i = 0; i < uv.count; i++) {
    const t = uv.getX(i), a = t * arc
    const height = .641 + .219 * sin(a*5 + radius) + .147 * cos(a*9 - radius)
    const margin = arc === circle ? 1 : smoothstep(Math.min(t,1-t),0,.095)
    const length = radius + 1.7 * sin(7*a) + .715 * cos(12*a)
    // Sink the ends instead of pinching the last column to a zero-area face.
    const y = h*((uv.getY(i) + margin - 1)*height - .08)
    position.setXYZ(i,length*sin(a-arc*.5),y,length*cos(a-arc*.5))
    uv.setX(i, repeats * t)
  }
  ring.computeVertexNormals()
  const row = mesh(s.fixed, ring, foliage, 0, 0, z)
  row.rotation.y = yaw
  row.castShadow = false
}

export function windbreak(s: Stage, edge: number) {
  const waterfront = edge > -26
  const arc = waterfront ? PI * 1.021 : circle
  const z = waterfront ? edge - .71 : 0
  // Keep every photographic tree beyond the farthest corner of the walks.
  const r = s.id === 'pool' ? 32 : waterfront || s.id === 'cemetery' ? 57 : 46
  crowns(s, r+21, z, 14.1, arc, .008, 0xaaa995)
  crowns(s, r+6, z, 8.2, arc, -.043, 0xadb699)
  crowns(s, r, z, 4.61, arc, .01, 0x738055)
}

export function farShore(parent: T.Object3D) {
  const rng = random(2708)
  const wood = material('headland', () => new T.MeshLambertMaterial({
    map: texture('windbreak'), alphaTest: .39, color: 0x78866a, side: T.DoubleSide,
  }))
  // Islands of trees in front of the far hills, with irregular gaps for villas.
  for (let i = -4; i <= 4; i++) {
    const h = 5.18 + rng() * 5.4
    const copse = mesh(parent, new T.PlaneGeometry(4.74 * h, h), wood,
      29 * i, h * .399, -77 - rng() * 5.7)
    copse.rotation.y = .18 - .38 * rng()
    copse.castShadow = false
  }
}

const sandRidge = (x: number, z: number) =>
  sin(x * .73 + z * .18) * cos(z * .55) * .53 + sin(x * .33 - z * .22) * .27 +
  cos(x * .203 + z * .234) * .48 + sin(z * 2.59 - x * 1.374) * .086

export function beachLine(x: number, edge: number) {
  return edge - .99 + .53 * sin(x * .696) + .265 * cos(.393 * x + .5) + .092 * sin(4.85 * x)
}

// Compress heel and forefoot separately and roll a low ridge up around the
// outside of the print. One lookup into the stride is enough per vertex.
function footprint(x: number, z: number) {
  if (z < .78 || z > 1.73) return 0
  const i = Math.round((x+9.13)/.463)
  if (i<0 || i>=38) return 0
  const center = -9.13+i*.463
  const u = x-center, v = z-1.135-sin(center*.87)*.196-.183*(i%2) - u*(i%2 ? .14 : -.14)
  const heel = hypot((u+.072)/.055,v/.043)
  const ball = hypot((u-.041)/.097,v/.058)
  const d = Math.min(heel,ball)
  return .0046*(1-smoothstep(abs(d-1.12),.03,.41)) - .024*(1-smoothstep(d,.524,1.11))
}

function groundRelief(x: number, z: number, sandy: boolean) {
  const ridges = sin(24*z + 2.6*sin(x*1.54)+cos(3*x+z)) + .47*cos(39*z-5*x)
  if (sandy) return .0064*ridges
  return .0039*sin(8.1*x+6.23*z)*cos(9.72*z-2.73*x) + .0016*ridges
}

/** Increase mesh sampling around the walker and the intertidal strip, then
 * spend progressively fewer vertices on the rolls of lawn in the distance. */
export function terrain(s: Stage, edge: number, sandy: boolean) {
  const count = sandy ? 1032 : 548
  const coast = edge > -26
  const subdivisions = coast ? 364 : 409
  const rise = s.id === 'cemetery' ? 39 : 32
  const geo = new T.PlaneGeometry(1, 1, count, subdivisions)
  const { position: p, uv } = geo.attributes
  const tint = new Float32Array(p.count * 3)
  const noise = random(16555)
  const color = new T.Color()
  const sample = (x: number, z: number, depression = 0) => {
    const surf = coast ? beachLine(x, edge) : -100
    const margin = z - surf
    const wave = sandRidge(x, z)
    // Keep the ridges and low spots of the old lawn, but terrace the actual
    // paths and foundations. The higher banks now roll up beyond the walks.
    const hollow = smoothstep(Math.max(abs(x),abs(z)), rise, rise+12)
    const relief = groundRelief(x,z,sandy) + depression
    const grade = -.006 + .009*wave + hollow*(1.52+wave*1.16) + relief*(1-hollow)
    return coast ? lerp(-.795 + wave * .103, grade, smoothstep(margin, -1.45, .95)) : grade
  }
  for (let j = 0; j <= subdivisions; j++) {
    const v = j / subdivisions
    let z = coast ? edge - 2.75 + v*10 + v**2*41 + v**7*57 : (v-.5)*51 + (v-.5)**3*267
    if (sandy) {
      const a = (v-.47)/.53
      z = edge + (v < .216 ? lerp(-2.75,.775,v/.216) : v < .47 ?
        lerp(.775,1.74,(v-.216)/.254) : 1.74+12*a+31*a**3+59*a**8)
    }
    for (let i = 0; i <= count; i++) {
      const u = i / count - .5
      const x = sandy ? 25*u+11*(2*u)**5+42*(2*u)**11 : 40*u+363*u**3
      const print = sandy ? footprint(x,z-edge) : 0
      const y = sample(x,z,print)
      const n = j * (count+1) + i
      const wave = sandRidge(x * 1.1, z * .6)
      const shade = .958 + noise() * .08 + wave * .091 + print*14
      const tidal = coast ? 1 - smoothstep(z - beachLine(x, edge), -.15, 1.2) : 0
      if (sandy) color.setRGB(2.12, 1.953, 1.8).multiplyScalar(1 - .65 * tidal)
      else color.setRGB(.845 + .056 * wave, 1 + .133 * wave, .773 - .083 * wave).multiplyScalar(1 - .49 * tidal)
      color.multiplyScalar(shade).toArray(tint, n * 3)
      p.setXYZ(n, x, y, z)
      uv.setXY(n, x / 4.83 + .009 * wave, z / 4.83 + .017 * sin(x))
    }
  }
  geo.setAttribute('color', new T.BufferAttribute(tint, 3))
  geo.computeVertexNormals()
  const soil = surface(sandy ? 'beach' : 'turf', sandy ? 0xfffdeb : 0xeef7d5)
  soil.vertexColors = true
  const land = mesh(s.fixed, geo, soil, 0, 0, 0)
  land.castShadow = false
  land.name = 'Shore and rolling lawn'
  s.heightAt = (x, z) => Math.max(0, sample(x,z))
  windbreak(s, edge)
}

const fillets = new Map<string,T.BufferGeometry>()
export function dressed(parent: T.Object3D, finish: Finish, w: number, h: number, d: number,
  x: number, y: number, z: number, bevel = .012, segments = 2) {
  const key = [w,h,d,bevel,segments].join(',')
  let geo = fillets.get(key)
  if (!geo) {
    geo = new RoundedBoxGeometry(w,h,d,segments,bevel)
    fillets.set(key, geo)
  }
  return mesh(parent, geo, finish, x, y, z)
}

export function inset(parent: T.Object3D, x: number, z: number, r: number, rim: number, y = .023) {
  const path = new T.RingGeometry(r - rim, r, 96)
  const stone = mesh(parent, path, surface('pavers'), x, y, z)
  stone.rotation.x = -PI/2
  const uv = path.getAttribute('uv')
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i)*r, uv.getY(i)*r)
  radialPaving(parent,x,y,z,r-rim,r-.078)
  const count = Math.floor(2*PI*r/.32)
  for (let i = 0; i < count; i++) {
    const a = circle * i / count
    const brick = dressed(parent, i%7 ? 0xbeb191 : 0xa19375, circle*r/count-.009, .079, .158,
      r*sin(a), y-.009, r*cos(a), .009, 1)
    brick.position.x += x
    brick.position.z += z
    brick.rotation.y = a
  }
}

// Rounded curbs, compression marks along the wheel tracks, dark damp edges
// and individual pieces of loose aggregate break up the drive's outline.
export function path(s: Stage, route: Point[], width: number, kind: 'stone'|'drive'|'sand', edging = true) {
  const rng = random(367)
  const line = new T.CatmullRomCurve3(route.map(([x,z]) => new T.Vector3(x, .014, z)))
  const length = line.getLength()
  const n = Math.ceil(length / .3)
  const across = Math.max(12,Math.ceil(width/.061))
  const along = 4*n
  const geo = new T.PlaneGeometry(1, 1, across, along)
  const { position, uv } = geo.attributes
  const tint = new Float32Array(position.count * 3)
  const soil = surface(kind === 'stone' ? 'pavers' : kind === 'sand' ? 'beach' : 'drive',
    kind === 'stone' ? 0x827d71 : kind === 'sand' ? 0xffecbd : 0xf8e8d6)
  soil.vertexColors = true
  const g = group(s.fixed)
  const gravel = new Aggregate()
  if(kind==='stone') pave(g,'flagstone',width-.153,length,.026,line)
  for (let i = 0; i <= along; i++) {
    const t = i/along
    const p = line.getPointAt(t)
    const forward = line.getTangentAt(t)
    const right = new T.Vector3(forward.z,0,-forward.x)
    for (let j = 0; j <= across; j++) {
      const lateral = width * (j / across - .5)
      const k = i*(across+1)+j
      const margin = Math.min(across-j,j)
      const shade = (1 + rng() * .104) * (margin === 0 ? .47 : margin === 1 ? .815 : 1)
      const rut = width>2 && kind==='drive' ? 1-smoothstep(abs(abs(lateral)-.74),.031,.216) : 0
      const crown = kind==='stone' ? 0 : .006*cos(PI*lateral/width)-.009*rut + .003*(rng()-.5)
      tint.fill(shade*(1-.213*rut), 3*k, 3*k+3)
      const v = lateral + (!edging ? (.056*sin(41*t)+.027*(rng()-.5))/(1+margin) : 0)
      position.setXYZ(k, p.x + right.x*v, p.y+crown, p.z + right.z*v)
      uv.setXY(k, t * length / 2.81, lateral / 2.81)
    }
    for (const side of [-1,1]) {
      const u = p.clone().addScaledVector(right,side*width*.5)
      if (edging && i%4===2) {
        const curb = dressed(g, i%5 ? 0xb9a081 : 0xa88b6f, length/n - .006, .087, .173, u.x,
          .007 + rng()*.008, u.z, .009, 1)
        curb.rotation.y = -Math.atan2(forward.z, forward.x)
      }
      if (kind === 'stone' || i%2) continue
      for (let j = 0; j < 6; j++) {
        const loose = j<4
        const lateral = loose ? (rng()-.5)*.736 : -side*width*.5*rng()
        const q = u.clone().addScaledVector(right,lateral).addScaledVector(forward,rng()*.19)
        const r = (.008+.025*rng())*(loose ? 1 : .41)
        gravel.add(q.x,loose ? .013 : .018,q.z,r,rng()*PI,j%2 ? 0x937755 : 0xc1ab88,j%4)
      }
    }
  }
  geo.setAttribute('color',new T.BufferAttribute(tint,3))
  geo.computeVertexNormals()
  const strip = mesh(g, geo, soil, 0,0,0)
  strip.castShadow = false
  gravel.place(g)
  return g
}

export function stones(s: Stage, edge: number, openings: number[], sandy: boolean) {
  const g = s.fixed
  const rng = random(6299)
  const rocks = new Aggregate()
  for (let i = 0; i < 674; i++) {
    const x = (rng() - .5) * 65
    const delta = Math.min(...openings.map(center => abs(x-center)))
    if (delta < 1.53) continue
    const size = (i%6 === 0 && delta > 2.9 ? .43 : .11) * (.16+rng())
    const z = beachLine(x,edge) + (rng() - .6) * .902
    const y = lerp(-.783,0,smoothstep(z-beachLine(x,edge),-1.45,.95))-.037
    rocks.add(x,y,z,size,rng()*PI,[0x807d6c,0x6d6351,0x584e47,0x998976][i%4],Math.floor(i/3)%4)
    if (size>.169 && z+size>edge+.34) s.block(x,z,2.54*size,2*size)
  }
  rocks.place(g)
  if (sandy) shellBank(g,edge,(x,z)=>-.006+.011*sandRidge(x,z)+groundRelief(x,z,true)+footprint(x,z-edge))
}
