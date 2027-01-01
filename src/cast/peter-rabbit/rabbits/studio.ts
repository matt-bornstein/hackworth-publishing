import { Group, LOD, Matrix4, Mesh, Object3D, Skeleton, SkinnedMesh, Sphere, type Vector3 } from 'three'
import { Joint, Sheet, v } from '../../../volumes/peter-pan/fauna/armature'
import type { Stage } from '../../../world/stage'
import type { Bunny, RabbitPose } from '../rabbits'
import { studies } from './studies'
import { paints, type Finish } from './washes'

// Use the same small indexed panel cutter as the Never birds, not their art,
// skins or actions. Each rabbit has one skeleton, including all changes of dress.
export { Joint, along, origin, spline, type Anchor, type Surface } from '../../../volumes/peter-pan/fauna/armature'
export { v, tau, ease, mix, blend, bell, fade, disk } from '../../fitting/pattern'
export { random } from '../../../world/workshop'
export const sides = [1,-1] as const
export type Side = typeof sides[number]
export const mark = (side: Side) => side === 1 ? 'L' : 'R'

const finishes = {
  Face: 'sable', Eyes: 'cornea', Muzzle: 'kid', Pelt: 'sable', Tufts: 'sable', Strays: 'sable',
  'Blue jacket': 'twill', 'Brass buttons': 'brass', 'Red cloak': 'twill',
  'House dress': 'twill', 'Outing': 'twill', 'Apron': 'twill',
  'Shoe L': 'kid', 'Shoe R': 'kid',
} satisfies Record<string,Finish>
export type Layer = keyof typeof finishes

function wearing(layer: Layer, {coat, shoes=0}: RabbitPose) {
  switch (layer) {
    case 'Shoe L': return !!(shoes & 1)
    case 'Shoe R': return !!(shoes & 2)
    case 'Blue jacket': case 'Brass buttons': return coat === 'blue'
    case 'Red cloak': return coat === 'red'
    case 'House dress': return coat === 'apron'
    case 'Outing': return coat === 'outing'
    case 'Apron': return coat === 'apron' || coat === 'outing'
    default: return true
  }
}

export class Studio {
  readonly id: Bunny
  readonly d: typeof studies[Bunny]
  private figure = new Group()
  private joints: Joint[] = []
  private drops: Joint[] = []
  private ids: Record<string,number> = {}
  private panels = new Map<Layer, Sheet>()
  private cuts: {layer: Layer; mesh: Mesh}[] = []
  private paint: ReturnType<typeof paints>
  private prop: boolean

  constructor(id: Bunny, anchor: Object3D, prop=false) {
    this.id = id
    this.d = studies[id]
    this.paint = paints(anchor)
    this.prop = prop
  }

  joint(name: string, point: Vector3, parent?: Joint) {
    const bone = new Joint(name,point,parent)
    this.ids[name] = this.joints.length
    this.joints.push(bone)
    ;(parent ?? this.figure).add(bone)
    return bone
  }

  drop(name: string, point: Vector3, parent: Joint) {
    const drop = this.joint(name,point,parent)
    this.drops.push(drop)
    return drop
  }

  socket(name: string, point: Vector3, parent: Joint) {
    const grip = new Object3D()
    grip.name = name
    grip.position.subVectors(point,parent.at)
    // A cup stays the same size in a child's paw and in Mother's.
    grip.scale.setScalar(1/this.d.size)
    parent.add(grip)
    return grip
  }

  draw(layer: Layer, name: string, draw: (sheet: Sheet) => void) {
    let m = this.panels.get(layer)
    if (!m) {
      let n = 0
      m = new Sheet((piece,sections) => {
        const g = piece.geometry(this.ids)
        g.name = `${this.id} · ${layer} ${++n}`
        g.userData.sections = sections
        const stock = this.paint.stock(finishes[layer])
        if (this.prop) {
          g.deleteAttribute('skinIndex')
          g.deleteAttribute('skinWeight')
        }
        const mesh = this.prop ? new Mesh(g,stock) : new SkinnedMesh(g,stock)
        mesh.name = n === 1 ? layer : `${layer} ${n}`
        mesh.castShadow = mesh.receiveShadow = true
        this.cuts.push({layer, mesh})
      })
      this.panels.set(layer,m)
    }
    m.name = name
    draw(m)
  }

  private finish() {
    for (const m of this.panels.values()) m.flush()
    this.panels.clear()
  }

  hang(parent: Object3D, name: string) {
    this.finish()
    const root = new Group()
    root.name = name
    for (const {mesh} of this.cuts) root.add(mesh)
    parent.add(root)
    return root
  }

  mount(s: Stage) {
    this.finish()
    const root = new Group(), fine = new Group()
    root.name = this.id
    root.userData.rabbit = this.id
    const {figure, d, cuts, paint, drops} = this
    const frame = new Matrix4()
    figure.updateMatrixWorld(true)
    const skeleton = new Skeleton(this.joints)
    s.cleanup.push(() => skeleton.dispose())
    for (const {layer,mesh} of cuts) {
      if (!(mesh instanceof SkinnedMesh)) throw new Error('A loose garment cannot be posed')
      mesh.bind(skeleton,figure.matrixWorld)
      mesh.boundingSphere = new Sphere(v(0,.46,0),1.26)
      ;(layer === 'Strays' ? fine : figure).add(mesh)
    }
    const hairs = new LOD()
    hairs.name = 'Loose guard hairs'
    hairs.addLevel(fine,0).addLevel(new Group(),7,.12)
    figure.add(hairs)
    figure.name = `${this.id} · armature`
    figure.scale.setScalar(d.size)
    root.add(figure)
    s.live.add(root)
    return {
      root,
      dress(p: RabbitPose) {
        for (const {mesh,layer} of cuts) mesh.visible = wearing(layer,p)
        paint.damp(p.wet ?? 0)
        // updateWorldMatrix alone doesn't refresh Three's attached bind inverse.
        root.updateWorldMatrix(true,false)
        root.updateMatrixWorld(true)
        // Even upside down in the net, the tear starts on the moving
        // lower lid and hangs towards the ground, not towards the chin.
        for (const drop of drops) {
          drop.quaternion.setFromRotationMatrix(frame.extractRotation(drop.parent!.matrixWorld)).invert()
          drop.updateMatrixWorld(true)
        }
        skeleton.update()
      },
    }
  }
}
