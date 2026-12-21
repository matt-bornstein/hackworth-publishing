import { Box3, Group, Matrix4, Mesh, Vector3 } from 'three'
import { paint } from '../../../furniture/finishes'
import { Workshop, type P } from '../../../furniture/workshop'
import { group } from '../../../world/workshop'
import { cast, master, type Detail } from './carving'
import { cranium } from './cranium'
import { mandible } from './dentition'
import { costa, femur, tibia } from './long-bones'
import { patina } from './patina'

export type Bone = 'skull' | 'femur' | 'rib' | 'tibia'
export const size: Record<Bone,P> = {
  skull: [.17,.21,.20], femur: [.44,.092,.073], rib: [.22,.029,.089], tibia: [.303,.067,.049],
}
const joint: P = [0,-20,5]
const bone = paint('satin')

/** The same drawings make the loose studies and the wall. The hinge is
 * baked into a single impression for the wall and retained on the loose
 * model, so that the lower arcade can move without taking the upper with it. */
function study(kind: Bone, age: number, detail: Detail, loose: boolean) {
  const material = patina('ivory')
  const hinge = loose && kind==='skull'
  return master(material,`${kind}:${age}:${detail}:${hinge}`,()=>{
    const m = new Workshop(), jaw = hinge ? new Workshop() : m
    switch (kind) {
      case 'skull': {
        cranium(m,age,detail)
        const angle = [.017,.062,.119,.028][age]
        jaw.at(joint,[angle,0,0],()=>jaw.at([0,20,-5],[0,0,0],()=>mandible(jaw,age,detail)))
        break
      }
      case 'femur': femur(m,age,detail); break
      case 'rib': costa(m,age,detail); break
      case 'tibia': tibia(m,detail); break
    }
    const pieces = [cast(m,bone,`Ossuary · ${kind} ${age+1}`,.001)]
    if (hinge) pieces.push(cast(jaw,bone,'Ossuary · mandible and lower arcade',.001))
    const bounds = new Box3()
    for (const g of pieces) {
      g.computeBoundingBox()
      bounds.union(g.boundingBox!)
    }
    // A single mount and envelope for every level, including an open jaw.
    const center = bounds.getCenter(new Vector3())
    const scale = new Vector3(...size[kind]).divide(bounds.getSize(new Vector3()))
    const fit = new Matrix4().makeScale(scale.x,scale.y,scale.z).setPosition(center.multiply(scale).negate())
    pieces.forEach(g=>g.applyMatrix4(fit))
    if (hinge) {
      const pivot = new Vector3(...joint).multiplyScalar(.001).applyMatrix4(fit)
      pieces[1].userData.hinge = pivot.toArray()
      pieces[1].translate(-pivot.x,-pivot.y,-pivot.z)
    }
    return pieces.map(geometry=>({geometry,material}))
  })
}

export function impression(kind: Bone, age: number, detail: Detail) {
  return study(kind,age,detail,false)[0]
}

export function looseBone(parent: Group, kind: Exclude<Bone,'tibia'>, seed: number) {
  const age = Math.abs(Math.trunc(seed))%4
  for (const {geometry,material} of study(kind,age,0,true)) {
    const mesh = new Mesh(geometry,material)
    mesh.castShadow = mesh.receiveShadow = true
    mesh.name = geometry.name
    const pivot = geometry.userData.hinge as P | undefined
    if (pivot) {
      const hinge = group(parent,...pivot)
      hinge.name = 'Ossuary · mandibular hinge'
      hinge.add(mesh)
    } else parent.add(mesh)
  }
}
