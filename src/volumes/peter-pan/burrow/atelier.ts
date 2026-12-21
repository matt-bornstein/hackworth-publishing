import {
  Color, DoubleSide, Euler, Group, InstancedMesh, Matrix4, Mesh, MeshPhysicalMaterial,
  MeshStandardMaterial, Vector3, type Object3D,
} from 'three'
import { paint, tone, type Paint } from '../../../furniture/finishes'
import { sequence, tau, type P } from '../../../furniture/workshop'
import { Detail } from '../../../world/boroughs/detail'
import type { Rect, Stage } from '../../../world/stage'
import { group } from '../../../world/workshop'
import { stock } from '../materials'

export const zero: P = [0,0,0]
export const clamp = (t: number) => Math.max(0, Math.min(1,t))
export const soil = paint('satin',0xffe7c8), loam = paint('satin',0xd9b8a2)
export const bark = paint('lotus',0xffefdc), moss = paint('damask',0xe2f4ac)
export const stone = paint('alabaster',0xe2dad0), shale = paint('lacquer',0xd1ccc9)
export const ash = paint('veneer',0xffd59d), oak = paint('veneer',0xd69b6c)
export const board = paint('bindings',0xf4d5a0), iron = paint('enamel',0xab9b8c)
export const brass = paint('metal',0xf5bd60), bronze = paint('metal',0xb36837)
export const string = paint('batiste',0xc9a273), flax = paint('batiste',0xfff7e5)
export const scarlet = paint('batiste',0xb93e34), indigo = paint('batiste',0x46797c)
export const china = paint('prism',0xffecd1), glass = paint('glass',0xc9ebee)

type Draw = (m: Detail) => void
type Rotation = number | P
type Placement = { frame: Matrix4; stain: Color }
type Edition = { mold: Group; cells: Map<number, Placement[]> }

// Give the workshop's finish batches the island stocks. Each scan remains
// shared, but curl, fibre direction and stains travel with the moving parts.
function surfaces() {
  const dye = (kind: Parameters<typeof stock>[0], size: number, wet: number, both = false) => {
    const m = stock(kind,0xffffff,size,wet).clone()
    m.vertexColors = true
    if (both) m.side = DoubleSide
    return m
  }
  return {
    satin:dye('earth',1.83,.19), lotus:dye('bark',1.03,.23),
    damask:dye('moss',.84,.59,true), alabaster:dye('limestone',1.21,.54),
    lacquer:dye('slate',1.21,.47), veneer:dye('timber',1.12,.14),
    bindings:dye('plank',1.19,.34), enamel:dye('iron',.44,.29),
    batiste:dye('linen',.26,.06,true),
    metal:new MeshStandardMaterial({ name:'Burnished brass', vertexColors:true, metalness:.82, roughness:.33 }),
    prism:new MeshPhysicalMaterial({
      name:'Fired enamel', vertexColors:true, roughness:.51, clearcoat:.44, clearcoatRoughness:.21,
    }),
    glass:new MeshPhysicalMaterial({
      name:'Sea glass', vertexColors:true, roughness:.114, metalness:.22, ior:1.48, envMapIntensity:1.8,
      transparent:true, opacity:.33, side:DoubleSide, depthWrite:false, forceSinglePass:true,
    }),
  }
}

export function joint(parent: Object3D, name: string, at: P = zero, yaw = 0) {
  const root = group(parent,...at,yaw)
  root.name = name
  return root
}

/** Allocate once; seek and rewind alter the same obstacle, never the order
 * of the floor plan. Offstage bodies must leave even the clearance radius. */
export function moving(s: Stage) {
  const wall: Rect = [0,0,0,0]
  s.walls.push(wall)
  return (x: number, z: number, width: number, depth: number, active = true) => {
    if (!active) wall.fill(-1000)
    else {
      wall[0] = x-width/2; wall[1] = x+width/2
      wall[2] = z-depth/2; wall[3] = z+depth/2
    }
  }
}

/** Per-set templates. Large static runs of the same carving keep a
 * single buffer, but are culled by cave, including in the shadow pass. */
export class Lodge {
  readonly s: Stage
  private readonly finishes = surfaces()
  private readonly patterns = new Map<string, Group>()
  private readonly editions = new Map<string, Edition>()

  constructor(s: Stage) { this.s = s }

  draw(parent: Object3D, name: string, draw: Draw, at: P = zero, yaw = 0) {
    const root = joint(parent,name,at,yaw)
    const m = new Detail()
    draw(m)
    m.mount(root,name,this.finishes)
    for (const o of root.children) if (o instanceof Mesh) {
      o.name = o.geometry.name = name
      o.castShadow = !o.material.transparent
      o.receiveShadow = true
    }
    return root
  }

  // A mounted arrangement survives Stage.prepare() as a named landmark.
  piece(name: string, at: P, yaw: number, draw: Draw, w = 0, d = 0) {
    if (w && d) {
      const c = Math.abs(Math.cos(yaw)), k = Math.abs(Math.sin(yaw))
      this.s.block(at[0],at[2],w*c+d*k,w*k+d*c)
    }
    return this.draw(joint(this.s.fixed,name,at,yaw),name,draw)
  }

  private pattern(name: string, draw: Draw) {
    let mold = this.patterns.get(name)
    if (!mold) {
      mold = this.draw(new Group(),name,draw)
      this.patterns.set(name,mold)
    }
    return mold
  }

  copy(parent: Object3D, name: string, draw: Draw, at: P, yaw = 0) {
    const root = this.pattern(name,draw).clone()
    root.position.set(...at)
    root.rotation.y = yaw
    parent.add(root)
    return root
  }

  stamp(name: string, draw: Draw, at: P, rotation: Rotation = 0, scale: P | number = 1, shade: Color | number = 1) {
    let edition = this.editions.get(name)
    if (!edition) {
      edition = { mold:this.pattern(name,draw), cells:new Map() }
      this.editions.set(name,edition)
    }
    const frame = typeof rotation === 'number' ? new Matrix4().makeRotationY(rotation)
      : new Matrix4().makeRotationFromEuler(new Euler(...rotation,'YXZ'))
    frame.setPosition(...at).scale(typeof scale === 'number' ? new Vector3().setScalar(scale) : new Vector3(...scale))
    const key = Math.floor((at[0]+4.75)/9.5) + 8*Math.floor((at[2]+4.5)/10.5)
    let cell = edition.cells.get(key)
    if (!cell) edition.cells.set(key,cell = [])
    cell.push({ frame, stain:typeof shade === 'number' ? new Color(shade,shade,shade) : shade })
  }

  finish() {
    for (const [name,{ mold, cells }] of this.editions) {
      const count = mold.children.reduce((n,o) => n+(o instanceof Mesh ? o.geometry.index.count : 0),0)
      const sites = [...cells.values()]
      const batches = count * sites.reduce((n,a)=>n+a.length,0) > 280000 ? sites : [sites.flat()]
      for (const placements of batches) for (const part of mold.children) if (part instanceof Mesh) {
        const run = new InstancedMesh(part.geometry,part.material,placements.length)
        run.name = name
        run.castShadow = part.castShadow
        run.receiveShadow = true
        placements.forEach(({frame,stain},i) => {
          run.setMatrixAt(i,frame)
          run.setColorAt(i,stain)
        })
        this.s.fixed.add(run)
      }
    }
    this.patterns.clear()
    this.editions.clear()
  }
}

/** Hand-whipped stops. Axis Y; the crossing tuck is outside the coils. */
export function whipping(m: Detail, [x,y,z]: P, r: number, gauge: number, n = 5, p = string) {
  m.tube(p,sequence(n*14+1,i => {
    const a = tau*i/14
    return [x+r*Math.sin(a),y+gauge*(i/7-n),z+r*Math.cos(a)]
  }),gauge,6)
  m.tube(tone(p,.83),[[x-.3*r,y-gauge*n,z+r*.88],[x,y,z+r+gauge*1.8],
    [x+.3*r,y+gauge*n,z+r*.88]],gauge,7,8)
}

/** A real split pin through the leather or plank, head towards +Y. */
export function nail(m: Detail, at: P, r = .009, p: Paint = iron) {
  m.turn(p,at,[[-.28*r,r,.5],[.1*r,1.09*r,.78],[.42*r,r],[.57*r,.64*r]],10)
}
