import { Group, LOD, Object3D, Skeleton, SkinnedMesh, Sphere, type BufferGeometry, type Vector3 } from 'three'
import type { Stage } from '../../../world/stage'
import { Joint, Sheet, spline } from '../../../volumes/peter-pan/fauna/armature'
import { mix, tau, v } from '../../fitting/pattern'
import type { Neighbour, NeighbourModel, NeighbourPose } from '../neighbours'
import { paint, type Paint } from './paint'

// Reuse the animal cutter (packed portrait buffers and translation-only
// joints), not any of the island's species, coats, or motion studies.
export { along, hinge, origin, type Anchor, type Surface, type Section } from '../../../volumes/peter-pan/fauna/armature'
export { bell, blend, clamp, disk, ease, fade, mix, sides, tau, v, type Dye } from '../../fitting/pattern'
export { random } from '../../../world/workshop'
export { spline, type Joint, type Sheet }

type Layer = { geometry: BufferGeometry; paint: Paint; fine: boolean }
const patterns = new WeakMap<Stage, Map<string, Layer[]>>()

/** All the moving pieces in one finish, even individual quills or toes,
 * share a draw until the 16-bit index limit. Only the immutable geometry
 * is reused between performers wearing the same plumage. */
export class Figure {
  readonly root = new Group()
  private stage: Stage
  private key: string
  private joints: Joint[] = []
  private ids: Record<string, number> = {}
  private sheets = new Map<string, Sheet>()
  private layers: Layer[]
  private cached: boolean

  constructor(s: Stage, id: Neighbour, variant = 0) {
    this.stage = s
    this.root.name = id
    this.root.userData = { species:id, variant }
    this.key = `${id} ${variant}`
    let library = patterns.get(s)
    if (!library) patterns.set(s, library = new Map())
    this.cached = library.has(this.key)
    this.layers = library.get(this.key) ?? []
  }

  joint(name: string, at: Vector3, parent?: Joint) {
    const j = new Joint(name,at,parent)
    this.ids[name] = this.joints.length
    this.joints.push(j)
    ;(parent ?? this.root).add(j)
    return j
  }

  socket(name: string, at: Vector3, parent: Joint) {
    const mark = new Object3D()
    mark.name = name
    mark.position.subVectors(at,parent.at)
    parent.add(mark)
    return mark
  }

  draw(name: string, stock: Paint, build: (sheet: Sheet) => void, fine = false) {
    if (this.cached) return
    const key = fine ? `${stock} · filaments` : stock
    let sheet = this.sheets.get(key)
    if (!sheet) {
      sheet = new Sheet((piece,sections) => {
        const geometry = piece.geometry(this.ids)
        geometry.name = `${this.key} · ${key} ${this.layers.length+1}`
        geometry.userData.sections = sections
        this.layers.push({geometry,paint:stock,fine})
      })
      this.sheets.set(key,sheet)
    }
    sheet.name = name
    build(sheet)
  }

  mount(head: Joint, mouth: Object3D, tailTip: Object3D, radius: number,
    pose: (p: NeighbourPose) => void): NeighbourModel {
    for (const sheet of this.sheets.values()) sheet.flush()
    this.sheets.clear()
    const {root,stage} = this
    root.updateMatrixWorld(true)
    const skin = new Skeleton(this.joints)
    stage.cleanup.push(() => skin.dispose())
    const detail = new Group()
    for (const layer of this.layers) {
      const mesh = new SkinnedMesh(layer.geometry,paint(stage,layer.paint))
      mesh.name = layer.geometry.name
      mesh.bind(skin,root.matrixWorld)
      mesh.castShadow = mesh.receiveShadow = true
      // The first rendered pose need not be the widest one.
      mesh.boundingSphere = new Sphere(v(),radius)
      ;(layer.fine ? detail : root).add(mesh)
    }
    if (detail.children.length) {
      const lod = new LOD()
      lod.name = 'Individual filaments'
      lod.addLevel(detail,0).addLevel(new Group(),6,.12)
      root.add(lod)
    }
    if (!this.cached) patterns.get(stage)!.set(this.key,this.layers)
    stage.live.add(root)
    return {root,head,mouth,tailTip,pose}
  }
}

/** Elliptical sections cut at non-uniform stations. For an upright study
 * give [height, half-width, back, front]; for a horizontal one substitute
 * [lengthwise position, half-width, underside, top]. */
type Station = [number, number, number, number]
export function profile(axis: 'y'|'z', stations: Station[], base = v()) {
  const [height,width,back,front] = [0,1,2,3].map(i => stations.map(row => row[i]))
  return (u: number, t: number) => {
    const a = u*tau, x = spline(width,t)*Math.sin(a), y = spline(height,t)
    const z = mix(spline(back,t),spline(front,t),.5+.5*Math.cos(a))
    return base.clone().add(axis==='y' ? v(x,y,z) : v(x,z,y))
  }
}

/** Cancel the director's forward travel exactly on the planted portion.
 * The lifting foot spends its whole recovery clear of the floor. */
export function step(cycles: number) {
  const f = cycles-Math.floor(cycles), stance = .56
  const swing = Math.max(0,(f-stance)/(1-stance))
  return {
    travel:f<stance ? stance/2-f : -stance/2*Math.cos(Math.PI*swing),
    lift:Math.sin(Math.PI*swing)**2,
  }
}
