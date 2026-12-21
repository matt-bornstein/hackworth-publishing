import * as T from 'three'
import { Growth, radial, turn } from '../../../world/botany/growth'
import type { Stage } from '../../../world/stage'
import { half, mesh, random } from '../../../world/workshop'
import { patches } from './patches'
import { lagoonGround, pools, rockHeight, sandHeight, shelfHeight } from './soundings'
import { tidalStock, type Field } from './water'

const { sin, cos, abs, max } = Math

/** Close rings around the polished lip, wider ones on the almost flat top.
 * A single vertex closes the centre; there are no collapsed polar quads. */
function maroonersRock() {
  const rock = new Growth(), slices = 276
  const slate = new T.Color(0xefeadf), green = new T.Color(0x9eb9a0), hue = new T.Color()
  let last = 0
  for (let i = 0; i < 146; i++) {
    const r = i < 60 ? 3.55 - i * .0125 : i < 90 ? 2.8 - (i-60)*.015 : (146-i)*2.35/56
    for (let j = 0; j <= slices; j++) {
      const p = radial(j*turn/slices, r)
      const { x,z } = p
      p.y = rockHeight(x,z,r)
      const joint = sin(2.39*x + z + .317*cos(2*z-x) + .093*cos(6*z+3*x))
      const vein = max(0, 1 - 9 * abs(joint))
      const moss = T.MathUtils.smoothstep(r, 2.26, 3.16)*(.66 + .31*sin(4*x-6*z))
      const light = .96 + .11*sin(4*x-2*z) - .32*vein - .2*moss
      last = rock.point(p,hue.lerpColors(slate,green,moss),light,x+.64*p.y,z+.32*p.y)
    }
    if (i) rock.row(slices+1,true)
  }
  const centre = rock.point(new T.Vector3(),slate,.95,0,0)
  for (let j = last-slices; j < last; j++) rock.face(j,j+1,centre)
  return rock.finish('Marooners’ Rock · slate seams')
}

function ground(sand: boolean) {
  const g = (sand ? new T.PlaneGeometry(2,2,368,352) : new T.PlaneGeometry(19.39,7.89,352,148)).rotateX(-half)
  const { position, uv } = g.attributes
  const pigment = new T.BufferAttribute(new Float32Array(position.count * 3), 3)
  const expand = (t: number) => t*16.78 + t**17*10
  for (let i = 0; i < position.count; i++) {
    const u = position.getX(i), v = position.getZ(i)
    const x = sand ? expand(u) : u, z = sand ? expand(v) : v + 7.95
    const y = sand ? sandHeight(x,z) : shelfHeight(x,z)
    position.setXYZ(i,x,y,z)
    uv.setXY(i,x+.23*y,z+.36*y)
    const gain = .96 + .079*sin(x*1.81-z) + .048*cos(4.3*z-2*x)
    if (sand) pigment.setXYZ(i, gain*1.18, gain*1.16, gain*1.16)
    else pigment.setXYZ(i, gain, gain*.868, gain*.74)
  }
  g.setAttribute('color',pigment)
  g.computeVertexNormals()
  return g
}

// Shells on the strand, not a trail of treasure: that belongs with the
// stave. Ribbing continues over the turned edge and into the concave bowl.
function cockle() {
  const shell = new Growth()
  for (let j = 0; j <= 26; j++) {
    const t = j/26, r = .04 + .96*sin(Math.PI*t)
    for (let i = 0; i <= 92; i++) {
      const f = i/92, a = (f-.5)*1.88
      const fold = cos(a*52)
      const p = radial(a, r*(1+.014*fold), .18 + (r-.4)**2*.92 - .18*r + .028*cos(Math.PI*t) + .024*r*fold)
      const ring = cos(r*78+fold*.34)
      shell.point(p, t<.5 ? 0xfff0d4 : 0xe9a888, .92+.13*fold+.055*ring, p.x,t)
    }
    if (j) shell.row(93)
  }
  return shell.finish('Strand · opened cockles')
}

function barnacles() {
  const g = new Growth()
  const profile = [[1,0,1],[.97,.45,.89],[.58,1.19,.89],[.36,1.12,.77],[.33,.57,.25],[.04,.47,.06]]
  profile.forEach(([r,h,b], j) => {
    for (let i = 0; i <= 18; i++) {
      const a = turn*i/18, fluting = sin(6*a)
      const p = radial(a,r*(.94+.12*fluting),h*(1+.124*cos(3*a)))
      p.x -= .16*h
      g.point(p,0xffebc2,b*(.87+.13*fluting),a,h)
    }
    if (j) g.row(19,true)
  })
  return g.finish('Marooners’ Rock · acorn barnacles')
}

function drift(s: Stage) {
  const salt = new T.MeshPhysicalMaterial({
    name: 'ivory · salt and nacre', vertexColors: true, side: T.DoubleSide,
    roughness: .29, clearcoat: .34, iridescence: .22,
  })
  const rng = random(886)
  const up = new T.Vector3(0,1,0), point = new T.Object3D()
  for (const beach of [false,true]) {
    const geo = beach ? cockle() : barnacles()
    const frames: T.Matrix4[] = [], hues: T.Color[] = []
    for (let i = 0; i < (beach ? 184 : 629); i++) {
      const a = (i%23 + rng()**2*.72) * turn/23
      const r = 2.725 + .159*rng() + .06*sin(13*a)
      let x = r*sin(a), z = r*cos(a)
      if (beach) {
        x = rng()*19-6
        z = 10.46 + .4*cos(.87*x) + .76*rng()
        if (i%3 === 0) { z = -8.3 + 7.06*rng(); x = 10.91 + .58*rng() - .23*sin(.9*z) }
      }
      const size = beach ? .023 + rng()**2*.083 : .006 + rng()**2*.021
      const d = size * .32
      const n = new T.Vector3(lagoonGround(x-d,z)-lagoonGround(x+d,z),2*d,
        lagoonGround(x,z-d)-lagoonGround(x,z+d)).normalize()
      point.position.set(x,lagoonGround(x,z)-size*.104,z)
      point.quaternion.setFromUnitVectors(up,n)
      point.rotateY(rng()*turn)
      point.scale.set(size*.86,size,size)
      point.updateMatrix()
      frames.push(point.matrix.clone())
      hues.push(new T.Color().setHSL(.058 + .082*rng(), .13 + rng()*.33, .67 + rng()*.3))
    }
    patches(s.fixed,geo,salt,frames,3.67,hues)
  }
}

// Shape buffers are invariant across all the returns; only the waterline
// treatment is scene-local. Do not build any geometry to read a height.
let bottom: T.BufferGeometry | undefined, bench: T.BufferGeometry | undefined, rock: T.BufferGeometry | undefined

export function shoreline(s: Stage, field: Field) {
  s.bounds = [-14,14,-13,13]
  s.heightAt = lagoonGround
  s.view(0,6.8,0,0,.62)
  s.block(-8.97,0,12.06,4.72)
  s.block(6.37,0,6.86,4.72)
  for (const [x,z] of pools) s.block(x,z,1.38,1.01)
  s.hideaway(-8.4,11.7,Math.PI)
  mesh(s.fixed,bottom ??= ground(true),tidalStock(field,'sand',1.78),0,0,0).name = 'Lagoon · rippled sand'
  mesh(s.fixed,bench ??= ground(false),tidalStock(field,'reef',1.43),0,0,0).name = 'Lagoon · rock pools'
  mesh(s.fixed,rock ??= maroonersRock(),tidalStock(field,'slate',1.23,.49),0,0,0).name = 'Marooners’ Rock'
  drift(s)
}
