import * as T from 'three'
import { paint, type Paint } from '../../furniture/finishes'
import { Workshop, tau, type P } from '../../furniture/workshop'
import { half, material, mesh, texture } from '../workshop'

export const iron = (color: number) => paint('enamel', color)
export const matte = (color: number) => paint('satin', color)
export const brass = paint('metal', 0xe6b05d)
export const nickel = paint('metal', 0xc4c2ac)
export const black = matte(0x171817)
export const lamp = paint('filament', 0xffdf99)
export const glass = paint('prism', 0xd3e6eb)
export const ink = paint('bindings')
export const trim = matte(0xdac7a6)
export type Rect = [x: number, y: number, width: number, height: number]

// The atlas is on a 16-unit grid. These are original miniature lithographs,
// enamel dials and handbills; type rasterized in Liberation and Noto Serif.
export const plates = {
  wilson: [0,0,8,1], repairs: [0,1,4,1], used: [4,1,4,1], diner: [0,2,6,1], rent: [6,2,2,1],
  penn: [0,3,6,1], office: [6,3,2,1], island: [0,4,6,1], open: [6,4,2,1],
  station: [0,5,6,1], four: [6,5,2,1], west: [0,6,6,1], seven: [6,6,2,1],
  road: [0,7,6,1], cross: [6,7,2,1], gas: [0,8,2,2], gauge: [2,8,2,2], clock: [4,8,2,2],
  monogram: [6,8,2,2], fifth: [8,8,4,1], subway: [8,9,4,1], smoking: [12,8,4,1], show: [12,9,4,1],
  tattle: [0,10,2,3], paper: [2,10,2,3], follies: [4,10,2,3], hour: [6,10,2,3],
  rose: [8,10,2,3], tire: [10,10,2,3], calendar: [12,10,2,3], oil: [14,10,2,3],
  bill: [0,13,2,3], menu: [2,13,2,3], board: [4,13,2,3], advert: [6,13,2,3], yale: [8,13,2,3],
  ticket: [10,13,2,3], theatre: [12,13,2,3], service: [14,13,2,3],
} satisfies Record<string, Rect>

// Pigment, hand-painted shading and relief all travel in indexed buffers.
// Reuse the furniture lathe, loft and tube tools; swap three finishes for
// chipped enamel, printed ephemera and lightly reflective sheet glass.
type Refinish = Partial<Record<Paint['finish'], T.Material>>
function coating(key: Paint['finish']) {
  if (key === 'bindings') return material('city-type', () => {
    const map = texture('city-plates')
    return new T.MeshStandardMaterial({ map, emissiveMap: map, emissive: 0x5a4835, roughness: .53, vertexColors: true })
  })
  if (key === 'enamel') return material('chipped enamel', () => new T.MeshStandardMaterial({
    map: texture('city-iron'), normalMap: texture('metal-n', true), normalScale: new T.Vector2(.39,.39),
    metalness: .29, roughness: .52, vertexColors: true,
  }))
  if (key === 'prism') return material('storefront-glass', () => new T.MeshStandardMaterial({
    transparent: true, opacity: .18, metalness: .51, roughness: .095, envMapIntensity: 1.65,
    vertexColors: true, depthWrite: false, side: T.DoubleSide, forceSinglePass: true,
  }))
}

const up = new T.Vector3(0,1,0)

export class Detail extends Workshop {
  /** Square or rectangular cross section between two points. */
  beam(p: Paint, a: P, b: P, w: number, d = w, bevel = 0) {
    const v = new T.Vector3(...b).sub(new T.Vector3(...a)), length = v.length()
    const q = new T.Quaternion().setFromUnitVectors(up, v.normalize())
    const {x,y,z} = new T.Euler().setFromQuaternion(q)
    this.at([(a[0]+b[0])/2,(a[1]+b[1])/2,(a[2]+b[2])/2], [x,y,z],
      () => this.block(p, [0,0,0], [w,length,d], bevel))
  }

  panel(p: Paint, [x,y,z]: P, w: number, h: number, area: Rect = [0,0,16,16]) {
    const [i,j,a,b] = area
    this.patch(p, 1, 1, (u,v) => [
      x+w*(u-.5), y+h*(v-.5), z, 1,
      (i+.018+(a-.036)*u)/16, 1-(j+.018+(b-.036)*(1-v))/16,
    ])
  }

  print(area: Rect, at: P, w: number, h: number) {
    this.panel(ink, at, w, h, area)
  }

  dial([i,j,a,b]: Rect, [x,y,z]: P, radius: number) {
    this.patch(ink, 40, 1, (u,v) => {
      const dx = Math.cos(u*tau)*v, dy = -Math.sin(u*tau)*v
      return [x+radius*dx,y+radius*dy,z,1,(i+a*(.5+.49*dx))/16,1-(j+b*(.5-.49*dy))/16]
    }, true)
  }

  /** Construct the few finished meshes once. Repeated spans, coaches, etc.
   * are instanced explicitly so unrelated scenery can't flatten the copies. */
  mount(parent: T.Object3D, name: string, replacements: Refinish = {}, instances?: P[]) {
    for (const [key,b] of this.batches) {
      const mat = replacements[key] ?? coating(key)
      let obj: T.Mesh<T.BufferGeometry,T.Material>
      if (mat) {
        const g = new T.BufferGeometry()
        g.setAttribute('position', new T.Float32BufferAttribute(b.xyz,3))
        g.setAttribute('normal', new T.Float32BufferAttribute(b.normal,3))
        g.setAttribute('uv', new T.Float32BufferAttribute(b.uv,2))
        g.setAttribute('color', new T.Float32BufferAttribute(b.color,3))
        g.setIndex(b.indices)
        obj = new T.Mesh(g, mat)
      } else obj = b.mesh(key)
      if (instances) {
        const copies = new T.InstancedMesh(obj.geometry, obj.material, instances.length)
        const matrix = new T.Matrix4()
        instances.forEach((v,i) => copies.setMatrixAt(i, matrix.makeTranslation(...v)))
        obj = copies
      }
      obj.name = `Boroughs · ${name} · ${key}`
      obj.castShadow = !obj.material.transparent && key !== 'filament' && key !== 'bindings'
      obj.receiveShadow = !obj.material.transparent
      parent.add(obj)
    }
    this.batches.clear()
  }
}

export function card(w: number, h: number, [x,y,a,b]: Rect) {
  const geo = new T.PlaneGeometry(w,h)
  const uv = geo.getAttribute('uv')
  for (let i=0;i<4;i++) uv.setXY(i, (x+.018+uv.getX(i)*(a-.036))/16, 1-(y+.018+(1-uv.getY(i))*(b-.036))/16)
  return geo
}

export function sash(parent: T.Object3D, [x,y,z]: P, w: number, h: number, light: boolean, variation: number) {
  const mat = material('bay'+light, () => {
    const map = texture('city-windows')
    return light ? new T.MeshBasicMaterial({ map, color: new T.Color(1.94,1.6,1.2) }) :
      new T.MeshStandardMaterial({ map, metalness: .29, roughness: .22 })
  })
  const pane = mesh(parent, card(w,h,[4*(variation%4),light ? 8 : 0,4,8]), mat,x,y,z)
  pane.castShadow = false
  return pane
}

// One alpha atlas and vertex opacity for all road, apron and wall decals.
export function stain(parent: T.Object3D, at: P, w: number, h: number,
  kind: 'oil' | 'dust' | 'drip' | 'ruts', opacity: number, angle = 0) {
  const col = kind === 'oil' || kind === 'ruts' ? 8 : 0
  const row = kind === 'drip' || kind === 'ruts' ? 8 : 0
  const g = card(w,h,[col,row,8,8])
  const colors = Array(4).fill([1,1,1,opacity]).flat()
  g.setAttribute('color', new T.Float32BufferAttribute(colors,4))
  const mat = material('grease and soot', () => new T.MeshStandardMaterial({
    color: 0x20170e, alphaMap: texture('city-grime',true), vertexColors: true,
    roughness: .29, metalness: .34, transparent: true, depthWrite: false, polygonOffset: true,
    polygonOffsetFactor: -1, polygonOffsetUnits: -1,
  }))
  const blot = mesh(parent,g,mat,...at)
  if (kind !== 'drip') blot.rotation.x = -half
  blot.rotation.z = angle
  return blot
}
