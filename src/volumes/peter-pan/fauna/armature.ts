import {
  Bone, Group, LOD, Object3D, Skeleton, SkinnedMesh, Sphere, type BufferGeometry, type Vector3,
} from 'three'
import { clamp, disk, Piece, tau, v, type Dye } from '../../../cast/fitting/pattern'
import type { Stage } from '../../../world/stage'
import type { Animal, Pose, Species } from './index'
import { finish, type Stock } from './stock'

export { bell, blend, clamp, ease, fade, mix, sides, tau, v, type Dye } from '../../../cast/fitting/pattern'
export { random } from '../../../world/workshop'
const { cos, sin, abs, max, floor } = Math

/** Cut in one translation-only bind space, including the grip points. */
export class Joint extends Bone {
  readonly at: Vector3
  readonly rest: Vector3

  constructor(name: string, point: Vector3, parent?: Joint) {
    super()
    this.name = name
    this.at = point
    this.rest = parent ? point.clone().sub(parent.at) : point.clone()
    this.position.copy(this.rest)
  }
}

export type Anchor = Joint | [Joint, Joint, number]
export type Surface = (u: number, t: number) => [point: Vector3, ink: Dye, bind: Anchor]
type Path = (t: number) => Vector3
type Along<T> = T | ((t: number) => T)
type Plate = { name: string; geometry: BufferGeometry; stock: Stock; fine: boolean }
export type Section = { name: string; start: number; end: number }

// Cubic interpolation at equally spaced *stations*, not necessarily equal
// distances. The close stations at a wrist or muzzle model the change of slope.
export function spline(a: readonly number[], t: number) {
  const last = a.length-1, x = clamp(t)*last, i = Math.min(last-1, floor(x)), f = x-i
  const b = a[i], c = a[i+1]
  const d0 = (c - a[max(0,i-1)])*.5, d1 = (a[Math.min(last,i+2)] - b)*.5
  return b + f*(d0 + f*(3*(c-b)-2*d0-d1 + f*(2*(b-c)+d0+d1)))
}

export function along(bones: Joint[], t: number): Anchor {
  const x = clamp(t)*(bones.length-1), i = Math.min(bones.length-2, floor(x))
  if (bones[i]===bones[i+1]) return bones[i]
  return [bones[i], bones[i+1], x-i]
}

// The body has already been posed. Sample a shoulder in puppet space, without
// inheriting the director’s world scale, yaw or the translation of a vehicle.
export function origin(parent: Joint, point: Vector3) {
  const p = point.clone().sub(parent.at)
  for (let b: Joint | null = parent; b; b = b.parent instanceof Joint ? b.parent : null)
    p.multiply(b.scale).applyQuaternion(b.quaternion).add(b.position)
  return p
}

// Solve the bend in the plane selected by the pole. At full extension retain
// a sliver of bend so a retreating limb doesn't invert at the top of its arc.
export function hinge(upper: Joint, lower: Joint, wrist: Joint, shoulder: Vector3, target: Vector3, pole: Vector3) {
  const a = lower.at.distanceTo(upper.at), b = lower.at.distanceTo(wrist.at)
  const axis = target.clone().sub(shoulder), length = max(.001,axis.length())
  const reach = Math.min(a+b-.0001,max(abs(a-b)+.0001,length))
  const x = (a*a-b*b+reach*reach)/(2*reach)
  axis.normalize()
  pole.addScaledVector(axis,-pole.dot(axis)).normalize()
  upper.position.copy(shoulder)
  lower.position.copy(shoulder).addScaledVector(axis,x*length/reach)
    .addScaledVector(pole,Math.sqrt(max(0,a*a-x*x)))
  wrist.position.copy(target)
  for (const [from,to] of [[upper,lower],[lower,wrist]]) {
    from.quaternion.setFromUnitVectors(to.at.clone().sub(from.at).normalize(),
      to.position.clone().sub(from.position).normalize())
  }
}

/** A section of one skin. Use the portrait cutter's packed normal, weight,
 * colour and metre-scaled UV streams. Split only *between* complete patches;
 * individual hairs, stitches, quills and scutes are never draw calls. */
export class Sheet {
  name = ''
  private piece = new Piece()
  private sections: Section[] = []
  private send: (cut: Piece, sections: Section[]) => void

  constructor(send: (cut: Piece, sections: Section[]) => void) { this.send = send }

  flush() {
    if (this.piece.count) this.send(this.piece,this.sections)
    this.piece = new Piece()
    this.sections = []
  }

  patch(nx: number, ny: number, draw: Surface) {
    if (this.piece.count + (nx+1)*(ny+1) >= 65535) this.flush()
    const start = this.piece.count
    this.piece.patch(nx,ny,(u,t) => {
      const [p, dye, b] = draw(u,t)
      return [{p, bind: b instanceof Joint ? b.name : [b[0].name, b[1].name, b[2]]}, dye]
    })
    const last = this.sections.at(-1)
    if (last?.name === this.name) last.end = this.piece.count
    else this.sections.push({name:this.name,start,end:this.piece.count})
  }

  /** Two concentric-square hemispheres: no collapsed rings at either pole. */
  oval(ink: Dye, bind: Anchor, centre: Vector3, radii: Vector3, n=10) {
    for (const side of [-1,1]) this.patch(n,n,(u,t) => {
      const {a,r} = disk(u,side > 0 ? 1-t : t)
      const pitch = r*Math.PI*.5, w = sin(pitch)
      const p = v(w*sin(a), w*cos(a), side*cos(pitch)).multiply(radii).add(centre)
      return [p,ink,bind]
    })
  }

  /** A tapered Frenet sweep without knot flips, sampled at the same stations
   * as the underlying bones. Keep a finite last ring even on a whisker. */
  pipe(ink: Along<Dye>, bone: Along<Anchor>, radius: Along<number>, path: Path, steps=12, sides=7) {
    const line = Array.from({length: steps+1}, (_,i) => path(i/steps))
    const loop = steps > 2 && line[0].distanceToSquared(line[steps]) < 1e-16
    let normal = v()
    const frames = line.map((_, i) => {
      const end = i < steps ? i+1 : loop ? 1 : steps, start = i ? i-1 : loop ? steps-1 : 0
      const tangent = line[end].clone().sub(line[start]).normalize()
      if (!i || abs(normal.dot(tangent)) > .999) normal = abs(tangent.x) < .91 ? v(1) : v(0,1)
      const across = tangent.clone().cross(normal).normalize()
      normal = across.clone().cross(tangent)
      return {normal,across}
    })
    const last = frames[steps], n = frames[0].normal
    const twist = loop ? Math.atan2(n.dot(last.across),n.dot(last.normal)) : 0
    this.patch(sides,steps,(u,t) => {
      const j = Math.round(t*steps), {normal,across} = frames[j], a = tau*u + twist*t
      const r = typeof radius === 'number' ? radius : radius(t)
      const p = line[j].clone().addScaledVector(normal,r*cos(a)).addScaledVector(across,r*sin(a))
      return [p,typeof ink === 'function' ? ink(t) : ink,typeof bone === 'function' ? bone(t) : bone]
    })
  }
}

// A whole pack can share the immutable cuts. Never share bones, sockets or a
// skeleton texture. The Stage owns the buffers, so concurrent loads are safe.
const templates = new WeakMap<Stage, Map<Species, Plate[]>>()

export class Rig {
  readonly root = new Group()
  private bones: Joint[] = []
  private ids: Record<string, number> = {}
  private sheets = new Map<string, Sheet>()
  private plates: Plate[]
  private cached: boolean
  private s: Stage
  private kind: Species

  constructor(s: Stage, kind: Species) {
    this.s = s
    this.kind = kind
    this.root.name = kind
    this.root.userData.species = kind
    let cache = templates.get(s)
    if (!cache) templates.set(s, cache = new Map())
    this.cached = cache.has(kind)
    this.plates = cache.get(kind) ?? []
  }

  joint(name: string, at: Vector3, parent?: Joint) {
    const j = new Joint(name,at,parent)
    this.ids[name] = this.bones.length
    this.bones.push(j)
    ;(parent ?? this.root).add(j)
    return j
  }

  socket(name: string, at: Vector3, parent: Joint) {
    const o = new Object3D()
    o.name = name
    o.position.subVectors(at,parent.at)
    parent.add(o)
    return o
  }

  draw(name: string, stock: Stock, build: (m: Sheet) => void, fine=false) {
    if (this.cached) return
    // A shared skeleton lets even the two separately blinking eyes and
    // distant moving paws go through the same draw as their opposite number.
    const key = fine ? `${stock} · fine` : stock
    let sheet = this.sheets.get(key)
    if (!sheet) {
      let n = 0
      sheet = new Sheet((cut,sections) => {
        const geometry = cut.geometry(this.ids)
        geometry.name = `${this.kind} · ${key} ${++n}`
        geometry.userData.sections = sections
        this.plates.push({ name: geometry.name, geometry, stock, fine })
      })
      this.sheets.set(key,sheet)
    }
    sheet.name = name
    build(sheet)
  }

  mount(jaw: Object3D, radius: number, sample: (pose: Pose) => void): Animal {
    const {s,root} = this
    for (const sheet of this.sheets.values()) sheet.flush()
    this.sheets.clear()
    root.updateMatrixWorld(true)
    const skeleton = new Skeleton(this.bones)
    s.cleanup.push(() => skeleton.dispose())
    const fine = new Group()
    for (const {geometry,stock,name,fine: close} of this.plates) {
      const mesh = new SkinnedMesh(geometry, finish(s,stock))
      mesh.name = name
      mesh.bind(skeleton,root.matrixWorld)
      mesh.castShadow = mesh.receiveShadow = true
      // Enclose all poses, including a raised head or a banking wing. Three
      // would otherwise retain the bound from the *first* frame rendered.
      mesh.boundingSphere = new Sphere(v(),radius)
      ;(close ? fine : root).add(mesh)
    }
    if (fine.children.length) {
      const detail = new LOD()
      detail.addLevel(fine,0).addLevel(new Group(),8,.12)
      detail.name = 'Loose fibres'
      root.add(detail)
    }
    if (!this.cached) templates.get(s)!.set(this.kind,this.plates)
    s.live.add(root)
    return {root,jaw,sample}
  }
}
